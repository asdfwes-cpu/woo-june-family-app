package app.web.woojun_family.twa;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.net.Uri;
import android.os.Build;
import android.os.Handler;
import android.os.Looper;
import android.os.SystemClock;

import org.json.JSONObject;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.net.HttpURLConnection;
import java.net.URL;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Locale;

/** 위젯 데이터: 알람 서버 /widget 에서 받아 폰에 저장해 두고 위젯 3개를 다시 그림 */
public final class WidgetData {
    static final String BASE = "https://woojun-family.web.app/";
    private static final String PREFS = "widget";

    private WidgetData() {}

    static SharedPreferences prefs(Context c) {
        return c.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
    }

    static void saveLink(Context c, String server, String fam, String key) {
        prefs(c).edit().putString("s", server).putString("f", fam).putString("k", key).apply();
    }

    static boolean linked(Context c) {
        SharedPreferences p = prefs(c);
        return p.getString("f", null) != null && p.getString("k", null) != null && p.getString("s", null) != null;
    }

    static JSONObject data(Context c) {
        try { return new JSONObject(prefs(c).getString("json", "{}")); }
        catch (Exception e) { return new JSONObject(); }
    }

    static String ymd(Calendar cal) {
        return new SimpleDateFormat("yyyy-MM-dd", Locale.US).format(cal.getTime());
    }

    /** 서버에서 새로 받기 (백그라운드). done은 끝나면 불림 (위젯 브로드캐스트의 goAsync 마무리용) */
    static void refresh(Context ctx, Runnable done) {
        final Context c = ctx.getApplicationContext();
        if (!linked(c)) {
            updateAll(c);
            if (done != null) done.run();
            return;
        }
        new Thread(() -> {
            HttpURLConnection h = null;
            try {
                SharedPreferences p = prefs(c);
                String u = p.getString("s", "") + "/widget?f=" + URLEncoder.encode(p.getString("f", ""), "UTF-8")
                        + "&k=" + URLEncoder.encode(p.getString("k", ""), "UTF-8");
                h = (HttpURLConnection) new URL(u).openConnection();
                h.setConnectTimeout(8000);
                h.setReadTimeout(8000);
                int code = h.getResponseCode();
                if (code == 200) {
                    StringBuilder sb = new StringBuilder();
                    try (BufferedReader r = new BufferedReader(new InputStreamReader(h.getInputStream(), StandardCharsets.UTF_8))) {
                        String line;
                        while ((line = r.readLine()) != null) sb.append(line);
                    }
                    String body = sb.toString();
                    new JSONObject(body); // 형식 확인
                    p.edit().putString("json", body).putLong("at", System.currentTimeMillis()).putString("err", "").apply();
                    PhoneAlarms.schedule(c); // 앱이 꺼져 있어도 울리는 알람 다시 예약
                    PhoneAlarms.news(c); // 가족이 올린 새 일정·장보기·할 일 → 배너
                } else {
                    p.edit().putString("err", "code " + code).apply();
                }
            } catch (Exception e) {
                prefs(c).edit().putString("err", String.valueOf(e.getMessage())).apply();
            } finally {
                if (h != null) h.disconnect();
                new Handler(Looper.getMainLooper()).post(() -> {
                    try { updateAll(c); } finally { if (done != null) done.run(); }
                });
            }
        }).start();
    }

    static void updateAll(Context c) {
        AppWidgetManager m = AppWidgetManager.getInstance(c);
        CalendarWidget.updateAll(c, m);
        ClothesWidget.updateAll(c, m);
        VoiceWidget.updateAll(c, m);
    }

    /** 위젯 바탕 불투명도 0~255 (앱 설정에서 0~100%로 고름, 기본 100%) */
    static int alpha(Context c) {
        int pct = Math.max(30, Math.min(100, prefs(c).getInt("alphaPct", 100)));
        return Math.round(pct * 255f / 100f);
    }

    static int flags(boolean mutable) {
        int f = PendingIntent.FLAG_UPDATE_CURRENT;
        if (Build.VERSION.SDK_INT >= 31) f |= mutable ? PendingIntent.FLAG_MUTABLE : PendingIntent.FLAG_IMMUTABLE;
        else if (Build.VERSION.SDK_INT >= 23 && !mutable) f |= PendingIntent.FLAG_IMMUTABLE;
        return f;
    }

    /** 앱 열기 (query 예: "date=2026-12-02", "voice=1") */
    static PendingIntent openApp(Context c, String query, int req) {
        Intent i = new Intent(c, MainActivity.class);
        i.setAction(Intent.ACTION_VIEW);
        i.setData(Uri.parse(BASE + (query == null ? "" : "?" + query)));
        i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        return PendingIntent.getActivity(c, req, i, flags(false));
    }

    /** 위젯 자신에게 보내는 버튼 신호 (이전/다음 달, 새로고침) */
    static PendingIntent self(Context c, Class<?> cls, String action, int req) {
        Intent i = new Intent(c, cls);
        i.setAction(action);
        return PendingIntent.getBroadcast(c, req, i, flags(false));
    }

    /** 앱을 열면 그 뒤 약 15분 동안 위젯을 자주 새로고침 → 앱에서 바꾼 일정이 1분 안팎으로 위젯에 반영됨
     *  (앱이 바뀐 내용을 서버에 올리는 데 몇 초 걸리므로, 20초 뒤부터 시작) */
    static void scheduleBurst(Context ctx) {
        try {
            Context c = ctx.getApplicationContext();
            AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
            if (am == null) return;
            long[] at = {20, 45, 75, 120, 180, 240, 300, 420, 540, 720, 900};
            for (int k = 0; k < at.length; k++) {
                Intent i = new Intent(c, CalendarWidget.class);
                i.setAction(CalendarWidget.SYNC);
                PendingIntent pi = PendingIntent.getBroadcast(c, 400 + k, i, flags(false));
                am.set(AlarmManager.ELAPSED_REALTIME, SystemClock.elapsedRealtime() + at[k] * 1000L, pi);
            }
        } catch (Exception ignored) {}
    }
}
