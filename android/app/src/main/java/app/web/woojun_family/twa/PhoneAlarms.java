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
    static final String CH = "family_alarm";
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
                am.cancel(pending(c, id, "", "", ""));
            }
            sp.edit().putStringSet("ids", now).apply();
        } catch (Exception ignored) {}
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

    static void channel(Context c) {
        if (Build.VERSION.SDK_INT < 26) return;
        NotificationManager nm = c.getSystemService(NotificationManager.class);
        if (nm == null || nm.getNotificationChannel(CH) != null) return;
        NotificationChannel ch = new NotificationChannel(CH, "가족 알람 (복약·새벽배송)", NotificationManager.IMPORTANCE_HIGH);
        ch.setDescription("앱이 꺼져 있어도 울리는 알람");
        ch.enableVibration(true);
        ch.setVibrationPattern(new long[]{0, 400, 200, 400});
        ch.setSound(RingtoneManager.getDefaultUri(RingtoneManager.TYPE_ALARM),
                new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_ALARM).build());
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
                    .setCategory(android.app.Notification.CATEGORY_ALARM)
                    .setContentIntent(WidgetData.openApp(c, q == null || q.isEmpty() ? null : q, 700 + (id.hashCode() & 0xff)));
            if (Build.VERSION.SDK_INT < 26) nb.setPriority(android.app.Notification.PRIORITY_HIGH).setDefaults(android.app.Notification.DEFAULT_ALL);
            NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
            if (nm != null) nm.notify(id.hashCode(), nb.build());
            // 오래된 '울림' 표시 정리 (7일 지나면 지움)
            cleanup(sp);
        } else {
            // 폰 재부팅·앱 업데이트·시간 변경 뒤: 위젯 데이터 새로 받고 다시 예약
            schedule(c);
            WidgetData.refresh(c, null);
        }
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
