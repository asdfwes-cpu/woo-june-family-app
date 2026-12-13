package app.web.woojun_family.twa;

import android.Manifest;
import android.app.AlarmManager;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.media.AudioAttributes;
import android.media.RingtoneManager;
import android.os.Build;

import org.json.JSONArray;
import org.json.JSONObject;

import java.util.HashSet;
import java.util.Set;

/** 앱이 꺼져 있어도 울리는 폰 알람 (복약·새벽배송).
 *  웹앱이 위젯 데이터(JSON)의 "al" 목록에 앞으로 3일 치 알람 시각을 넣어 두면,
 *  위젯이 새로고침될 때마다 여기서 폰 AlarmManager에 예약함. 서버·앱 실행 없이 폰이 직접 울림. */
public class PhoneAlarms extends BroadcastReceiver {
    static final String FIRE = "app.web.woojun_family.twa.ALARM_FIRE";
    static final String POLL = "app.web.woojun_family.twa.NEWS_POLL"; // 가족 소식 확인 (15분마다)
    static final String CH = "family_notice"; // 짧은 알림음 채널 (예전 family_alarm은 알람음이라 지움)
    private static final String PREFS = "alarms";

    /** 위젯 JSON의 al 목록대로 알람을 다시 예약 (없어진 알람은 취소) */
    static void schedule(Context ctx) {
        try {
            Context c = ctx.getApplicationContext();
            AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
            if (am == null) return;
            SharedPreferences sp = c.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
            Set<String> old = new HashSet<>(sp.getStringSet("ids", new HashSet<>()));
            Set<String> now = new HashSet<>();
            JSONArray al = WidgetData.data(c).optJSONArray("al");
            long t0 = System.currentTimeMillis();
            if (al != null) for (int i = 0; i < al.length(); i++) {
                JSONObject a = al.optJSONObject(i);
                if (a == null) continue;
                String id = a.optString("id", "");
                long t = a.optLong("t", 0);
                if (id.isEmpty() || t <= t0) continue;
                if (sp.getBoolean("shown_" + id, false)) continue; // 이미 울린 알람
                now.add(id);
                PendingIntent pi = pending(c, id, a.optString("ti", "알람"), a.optString("b", ""), a.optString("q", ""));
                boolean exact = Build.VERSION.SDK_INT < 31 || am.canScheduleExactAlarms();
                if (exact && Build.VERSION.SDK_INT >= 23) am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, t, pi);
                else if (Build.VERSION.SDK_INT >= 23) am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, t, pi); // 정확한 알람 권한이 없으면 몇 분 늦을 수 있음
                else am.set(AlarmManager.RTC_WAKEUP, t, pi);
            }
            old.removeAll(now);
            for (String id : old) { // 앱에서 지우거나 '먹었어요'로 체크한 알람은 취소
                long d = sp.getLong("direct_" + id, 0);
                if (d > 0 && t0 - d < 180_000L) { now.add(id); continue; } // 앱에서 방금 바로 맞춘 알람(TV 타이머)은 서버 자료가 늦어도 지우지 않음
                am.cancel(pending(c, id, "", "", ""));
            }
            sp.edit().putStringSet("ids", now).apply();
            schedulePoll(c);
        } catch (Exception ignored) {}
    }

    /** 가족 소식(일정·장보기·할 일 등록)을 앱이 꺼져 있어도 확인: 15분쯤마다 위젯 데이터를 새로 받음 */
    static void schedulePoll(Context c) {
        try {
            Intent i = new Intent(c, PhoneAlarms.class).setAction(POLL);
            if (PendingIntent.getBroadcast(c, 900, i, PendingIntent.FLAG_NO_CREATE | (Build.VERSION.SDK_INT >= 23 ? PendingIntent.FLAG_IMMUTABLE : 0)) != null) return;
            AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
            if (am == null) return;
            am.setInexactRepeating(AlarmManager.ELAPSED_REALTIME_WAKEUP, android.os.SystemClock.elapsedRealtime() + 5 * 60_000L,
                    AlarmManager.INTERVAL_FIFTEEN_MINUTES, PendingIntent.getBroadcast(c, 900, i, WidgetData.flags(false)));
        } catch (Exception ignored) {}
    }

    /** 위젯 데이터의 "ac"(가족 소식)에서 새로 생긴 것 중 다른 가족이 올린 것만 배너로 */
    static void news(Context ctx) {
        try {
            Context c = ctx.getApplicationContext();
            SharedPreferences sp = c.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
            SharedPreferences wp = WidgetData.prefs(c);
            JSONArray ac = WidgetData.data(c).optJSONArray("ac");
            if (ac == null) return;
            long seen = sp.getLong("acSeen", -1), top = seen, now = System.currentTimeMillis();
            String me = wp.getString("dev", "");
            boolean off = wp.getBoolean("newsOff", false);
            for (int i = 0; i < ac.length(); i++) {
                JSONObject a = ac.optJSONObject(i);
                if (a == null) continue;
                long at = a.optLong("at", 0);
                if (at > top) top = at;
                if (seen < 0 || at <= seen || off || now - at > 6 * 3600_000L) continue; // 처음 한 번은 지난 소식은 건너뜀
                if (!me.isEmpty() && me.equals(a.optString("d", ""))) continue; // 내가 올린 건 빼기
                String who = a.optString("r", ""); if (who.isEmpty()) who = "가족";
                JSONArray it = a.optJSONArray("it");
                StringBuilder b = new StringBuilder();
                int n = 0;
                if (it != null) for (int k = 0; k < it.length(); k++) {
                    JSONObject x = it.optJSONObject(k); if (x == null) continue;
                    String key = x.optString("k", ""), t = x.optString("t", "");
                    String lb = "shopping".equals(key) ? "장보기" : "tasks".equals(key) ? "할 일" : "일정";
                    String line = "shopping".equals(key) && !t.isEmpty() ? ga(who) + " 장보기에 “" + t + "”" + (fin(t) ? "을" : "를") + " 담았어요"
                            : ga(who) + " " + (t.isEmpty() ? lb + (fin(lb) ? "을" : "를") : lb + " “" + t + "”" + (fin(t) ? "을" : "를")) + " 등록했어요";
                    if (n < 3) { if (b.length() > 0) b.append("\n"); b.append(line); }
                    n++;
                }
                if (n == 0) continue;
                if (n > 3) b.append("\n외 ").append(n - 3).append("건");
                show(c, "act_" + at, "👨‍👩‍👧 가족 소식", b.toString(), "");
            }
            sp.edit().putLong("acSeen", Math.max(top, seen < 0 ? now : top)).apply();
        } catch (Exception ignored) {}
    }

    private static boolean fin(String w) {
        String s = w.replaceAll("[”\"')\\s]+$", "");
        if (s.isEmpty()) return false;
        char ch = s.charAt(s.length() - 1);
        return ch >= 0xAC00 && ch <= 0xD7A3 && (ch - 0xAC00) % 28 != 0;
    }
    private static String ga(String w) { return w + (fin(w) ? "이" : "가"); }

    private static void show(Context c, String id, String ti, String b, String q) {
        if (Build.VERSION.SDK_INT >= 33 && c.checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) return;
        channel(c);
        android.app.Notification.Builder nb = Build.VERSION.SDK_INT >= 26
                ? new android.app.Notification.Builder(c, CH) : new android.app.Notification.Builder(c);
        nb.setSmallIcon(R.drawable.ic_notification).setContentTitle(ti).setContentText(b)
                .setStyle(new android.app.Notification.BigTextStyle().bigText(b))
                .setAutoCancel(true).setCategory(android.app.Notification.CATEGORY_SOCIAL)
                .setContentIntent(WidgetData.openApp(c, q == null || q.isEmpty() ? null : q, 700 + (id.hashCode() & 0xff)));
        if (Build.VERSION.SDK_INT < 26) nb.setPriority(android.app.Notification.PRIORITY_HIGH).setDefaults(android.app.Notification.DEFAULT_ALL);
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm != null) nm.notify(id.hashCode(), nb.build());
    }

    private static PendingIntent pending(Context c, String id, String ti, String b, String q) {
        Intent i = new Intent(c, PhoneAlarms.class);
        i.setAction(FIRE);
        i.setData(android.net.Uri.parse("woojunalarm://" + id)); // id마다 다른 PendingIntent
        i.putExtra("id", id).putExtra("ti", ti).putExtra("b", b).putExtra("q", q);
        return PendingIntent.getBroadcast(c, 0, i, WidgetData.flags(false));
    }

    /** 1분 뒤 테스트 알람 + 점검 결과 문구 (권한·예약 개수·다음 알람·위젯 치수) */
    static String test(Context ctx) {
        Context c = ctx.getApplicationContext();
        channel(c);
        long t = System.currentTimeMillis() + 60_000L;
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        String id = "test_" + t;
        boolean exact = Build.VERSION.SDK_INT < 31 || (am != null && am.canScheduleExactAlarms());
        if (am != null) {
            PendingIntent pi = pending(c, id, "⏰ 테스트 알람", "앱이 꺼져 있어도 이렇게 울려요", "");
            if (exact && Build.VERSION.SDK_INT >= 23) am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, t, pi);
            else if (Build.VERSION.SDK_INT >= 23) am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, t, pi);
            else am.set(AlarmManager.RTC_WAKEUP, t, pi);
        }
        boolean notif = Build.VERSION.SDK_INT < 33 || c.checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) == PackageManager.PERMISSION_GRANTED;
        boolean chOn = true;
        if (Build.VERSION.SDK_INT >= 26) {
            NotificationManager nm = c.getSystemService(NotificationManager.class);
            NotificationChannel ch = nm == null ? null : nm.getNotificationChannel(CH);
            chOn = ch == null || ch.getImportance() != NotificationManager.IMPORTANCE_NONE;
            if (nm != null && !nm.areNotificationsEnabled()) notif = false;
        }
        boolean batt = true;
        if (Build.VERSION.SDK_INT >= 23) {
            android.os.PowerManager pm = (android.os.PowerManager) c.getSystemService(Context.POWER_SERVICE);
            batt = pm != null && pm.isIgnoringBatteryOptimizations(c.getPackageName());
        }
        JSONArray al = WidgetData.data(c).optJSONArray("al");
        int cnt = 0; long next = 0, now = System.currentTimeMillis();
        if (al != null) for (int i = 0; i < al.length(); i++) { JSONObject a = al.optJSONObject(i); long x = a == null ? 0 : a.optLong("t", 0); if (x > now) { cnt++; if (next == 0 || x < next) next = x; } }
        java.text.SimpleDateFormat f = new java.text.SimpleDateFormat("M/d HH:mm", java.util.Locale.KOREA);
        long at = WidgetData.prefs(c).getLong("at", 0);
        String err = WidgetData.prefs(c).getString("err", "");
        return "1분 뒤 테스트 알람이 울려요. 앱을 닫고 기다려 보세요.\n"
                + "알림 권한 " + (notif && chOn ? "O" : "X") + " · 정확한 알람 " + (exact ? "O" : "X") + " · 배터리 제한없음 " + (batt ? "O" : "X") + "\n"
                + "예약할 알람 " + (al == null ? "없음(데이터에 알람 목록 없음)" : cnt + "개" + (next > 0 ? " · 다음 " + f.format(new java.util.Date(next)) : "")) + "\n"
                + "위젯 데이터 받은 시각 " + (at > 0 ? f.format(new java.util.Date(at)) : "없음") + (err == null || err.isEmpty() ? "" : " (오류: " + err + ")") + "\n"
                + WidgetData.prefs(c).getString("dbg", "");
    }

    /** 앱에서 바로 맞추는 알람 (TV 타이머 등): 서버를 거치지 않고 즉시 예약 */
    static void scheduleOne(Context ctx, String id, long t, String ti, String b, String q) {
        try {
            Context c = ctx.getApplicationContext();
            AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
            if (am == null || id == null || id.isEmpty() || t <= System.currentTimeMillis()) return;
            SharedPreferences sp = c.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
            Set<String> ids = new HashSet<>(sp.getStringSet("ids", new HashSet<>()));
            ids.add(id);
            sp.edit().putStringSet("ids", ids).putLong("direct_" + id, System.currentTimeMillis()).remove("shown_" + id).apply();
            PendingIntent pi = pending(c, id, ti, b, q == null ? "" : q);
            boolean exact = Build.VERSION.SDK_INT < 31 || am.canScheduleExactAlarms();
            if (exact && Build.VERSION.SDK_INT >= 23) am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, t, pi);
            else if (Build.VERSION.SDK_INT >= 23) am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, t, pi);
            else am.set(AlarmManager.RTC_WAKEUP, t, pi);
        } catch (Exception ignored) {}
    }

    static void cancelOne(Context ctx, String id) {
        try {
            Context c = ctx.getApplicationContext();
            AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
            if (am == null || id == null) return;
            am.cancel(pending(c, id, "", "", ""));
            SharedPreferences sp = c.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
            Set<String> ids = new HashSet<>(sp.getStringSet("ids", new HashSet<>()));
            ids.remove(id);
            sp.edit().putStringSet("ids", ids).remove("direct_" + id).putBoolean("shown_" + id, true).apply();
        } catch (Exception ignored) {}
    }

    static void channel(Context c) {
        if (Build.VERSION.SDK_INT < 26) return;
        NotificationManager nm = c.getSystemService(NotificationManager.class);
        if (nm == null) return;
        try { if (nm.getNotificationChannel("family_alarm") != null) nm.deleteNotificationChannel("family_alarm"); } catch (Exception ignored) {}
        if (nm.getNotificationChannel(CH) != null) return;
        NotificationChannel ch = new NotificationChannel(CH, "가족 알림 (복약·새벽배송·TV)", NotificationManager.IMPORTANCE_HIGH);
        ch.setDescription("앱이 꺼져 있어도 오는 알림 · 짧은 알림음");
        ch.enableVibration(true);
        ch.setVibrationPattern(new long[]{0, 300, 150, 300});
        ch.setSound(RingtoneManager.getDefaultUri(RingtoneManager.TYPE_NOTIFICATION),
                new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_NOTIFICATION).setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION).build());
        nm.createNotificationChannel(ch);
    }

    @Override
    public void onReceive(Context ctx, Intent in) {
        Context c = ctx.getApplicationContext();
        String act = in.getAction();
        if (FIRE.equals(act)) {
            String id = in.getStringExtra("id");
            SharedPreferences sp = c.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
            if (id == null || sp.getBoolean("shown_" + id, false)) return;
            sp.edit().putBoolean("shown_" + id, true).apply();
            if (Build.VERSION.SDK_INT >= 33 && c.checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) return;
            channel(c);
            String q = in.getStringExtra("q");
            android.app.Notification.Builder nb = Build.VERSION.SDK_INT >= 26
                    ? new android.app.Notification.Builder(c, CH) : new android.app.Notification.Builder(c);
            nb.setSmallIcon(R.drawable.ic_notification)
                    .setContentTitle(in.getStringExtra("ti"))
                    .setContentText(in.getStringExtra("b"))
                    .setAutoCancel(true)
                    .setCategory(android.app.Notification.CATEGORY_REMINDER)
                    .setContentIntent(WidgetData.openApp(c, q == null || q.isEmpty() ? null : q, 700 + (id.hashCode() & 0xff)));
            if (Build.VERSION.SDK_INT < 26) nb.setPriority(android.app.Notification.PRIORITY_HIGH).setDefaults(android.app.Notification.DEFAULT_ALL);
            NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
            if (nm != null) nm.notify(id.hashCode(), nb.build());
            if (id.startsWith("tv_")) speak(c, String.valueOf(in.getStringExtra("ti")).replaceAll("[^\\p{L}\\p{N}\\s,.!?]", "").trim(), goAsync()); // "연우야, TV 끌 시간이야"를 소리 내어 읽어 줌
            // 오래된 '울림' 표시 정리 (7일 지나면 지움)
            cleanup(sp);
        } else if (POLL.equals(act)) {
            final PendingResult pr = goAsync();
            WidgetData.refresh(c, pr::finish);
        } else {
            // 폰 재부팅·앱 업데이트·시간 변경 뒤: 위젯 데이터 새로 받고 다시 예약
            schedule(c);
            WidgetData.refresh(c, null);
        }
    }

    /** 알림과 함께 목소리로 읽어 주기 (앱이 꺼져 있어도) */
    private static void speak(Context c, String text, PendingResult pr) {
        final android.speech.tts.TextToSpeech[] tts = new android.speech.tts.TextToSpeech[1];
        final android.os.Handler h = new android.os.Handler(android.os.Looper.getMainLooper());
        final Runnable done = () -> { try { if (tts[0] != null) tts[0].shutdown(); } catch (Exception ignored) {} try { pr.finish(); } catch (Exception ignored) {} };
        h.postDelayed(done, 9000);
        try {
            tts[0] = new android.speech.tts.TextToSpeech(c, st -> {
                if (st != android.speech.tts.TextToSpeech.SUCCESS) return;
                try {
                    tts[0].setLanguage(java.util.Locale.KOREAN);
                    tts[0].setSpeechRate(0.95f);
                    android.os.Bundle p = new android.os.Bundle();
                    p.putInt(android.speech.tts.TextToSpeech.Engine.KEY_PARAM_STREAM, android.media.AudioManager.STREAM_ALARM);
                    tts[0].speak(text, android.speech.tts.TextToSpeech.QUEUE_FLUSH, p, "tv");
                    tts[0].speak(text, android.speech.tts.TextToSpeech.QUEUE_ADD, p, "tv2");
                } catch (Exception ignored) {}
            });
        } catch (Exception e) { done.run(); }
    }

    private static void cleanup(SharedPreferences sp) {
        try {
            if (sp.getAll().size() < 300) return;
            SharedPreferences.Editor e = sp.edit();
            for (String k : sp.getAll().keySet()) if (k.startsWith("shown_")) e.remove(k);
            e.apply();
        } catch (Exception ignored) {}
    }
}
