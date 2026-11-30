package app.web.woojun_family.twa;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.view.View;
import android.widget.RemoteViews;

import org.json.JSONArray;
import org.json.JSONObject;

import java.util.Calendar;

/** 캘린더 위젯 (4×6): 날짜를 누르면 앱이 그 날짜로 열림 */
public class CalendarWidget extends AppWidgetProvider {
    static final String PREV = "app.web.woojun_family.twa.CAL_PREV";
    static final String NEXT = "app.web.woojun_family.twa.CAL_NEXT";
    static final String REFRESH = "app.web.woojun_family.twa.CAL_REFRESH";
    static final String SELECT = "app.web.woojun_family.twa.CAL_SELECT";

    @Override
    public void onUpdate(Context c, AppWidgetManager m, int[] ids) {
        updateAll(c, m);
        final PendingResult r = goAsync();
        WidgetData.refresh(c, r::finish);
    }

    @Override
    public void onReceive(Context c, Intent intent) {
        String a = intent.getAction();
        if (PREV.equals(a) || NEXT.equals(a)) {
            int off = WidgetData.prefs(c).getInt("calOffset", 0) + (PREV.equals(a) ? -1 : 1);
            off = Math.max(-1, Math.min(1, off)); // 받아 둔 데이터: 지난달~다음 달
            WidgetData.prefs(c).edit().putInt("calOffset", off).apply();
            updateAll(c, AppWidgetManager.getInstance(c));
        } else if (SELECT.equals(a)) {
            // 한 번 누르면 위젯 안에서 날짜만 고름. 고른 칸은 다시 누르면 앱이 그 날짜로 열림
            String ds = intent.getData() == null ? null : intent.getData().getLastPathSegment();
            if (ds != null) WidgetData.prefs(c).edit().putString("calSel", ds).apply();
            updateAll(c, AppWidgetManager.getInstance(c));
        } else if (REFRESH.equals(a)) {
            WidgetData.prefs(c).edit().putInt("calOffset", 0).remove("calSel").apply();
            final PendingResult r = goAsync();
            WidgetData.refresh(c, r::finish);
        } else {
            super.onReceive(c, intent);
        }
    }

    static Calendar shownMonth(Context c) {
        Calendar cal = Calendar.getInstance();
        cal.set(Calendar.DAY_OF_MONTH, 1);
        cal.add(Calendar.MONTH, WidgetData.prefs(c).getInt("calOffset", 0));
        return cal;
    }

    static void updateAll(Context c, AppWidgetManager m) {
        int[] ids = m.getAppWidgetIds(new ComponentName(c, CalendarWidget.class));
        if (ids == null || ids.length == 0) return;
        Calendar mon = shownMonth(c);
        String title = WidgetData.data(c).optString("title", "우리가족 캘린더");
        boolean linked = WidgetData.linked(c);
        for (int id : ids) {
            RemoteViews rv = new RemoteViews(c.getPackageName(), R.layout.widget_calendar);
            rv.setInt(R.id.wbg, "setImageAlpha", WidgetData.alpha(c));
            rv.setTextViewText(R.id.title, title);
            rv.setTextViewText(R.id.month, (mon.get(Calendar.MONTH) + 1) + "월");
            rv.setOnClickPendingIntent(R.id.prev, WidgetData.self(c, CalendarWidget.class, PREV, 11));
            rv.setOnClickPendingIntent(R.id.next, WidgetData.self(c, CalendarWidget.class, NEXT, 12));
            rv.setOnClickPendingIntent(R.id.refresh, WidgetData.self(c, CalendarWidget.class, REFRESH, 13));
            rv.setOnClickPendingIntent(R.id.title, WidgetData.openApp(c, null, 14));
            // + : 고른 날짜(없으면 오늘)에 일정 추가
            String sel = WidgetData.prefs(c).getString("calSel", null);
            String addDay = sel != null ? sel : WidgetData.ymd(Calendar.getInstance());
            rv.setOnClickPendingIntent(R.id.add, WidgetData.openApp(c, "add=" + addDay, 16));
            rv.setViewVisibility(R.id.hint, linked ? View.GONE : View.VISIBLE);
            rv.setViewVisibility(R.id.weeks, linked ? View.VISIBLE : View.GONE);
            rv.removeAllViews(R.id.weeks);
            if (linked) fillWeeks(c, rv, mon);

            m.updateAppWidget(id, rv);
        }
    }

    private static final int INK = Color.parseColor("#5D4A78"), SUN = Color.parseColor("#D65A5A"),
            SAT = Color.parseColor("#829FB8");
    private static final int[] R_ROW = {R.id.r1, R.id.r2, R.id.r3, R.id.r4}, R_BAR = {R.id.b1, R.id.b2, R.id.b3, R.id.b4}, R_TXT = {R.id.t1, R.id.t2, R.id.t3, R.id.t4};

    private static int color(String hex) {
        try { return Color.parseColor(hex); } catch (Exception e) { return SAT; }
    }

    /** 이번 달 주(週) 줄을 만들어 넣음. 줄마다 같은 높이로 위젯을 꽉 채움 */
    static void fillWeeks(Context c, RemoteViews rv, Calendar mon) {
        JSONObject all = WidgetData.data(c);
        JSONObject lun = all.optJSONObject("lun"); // 음력을 끄면 앱이 보내지 않음
        JSONObject cal = all.optJSONObject("cal");
        if (cal == null) cal = new JSONObject();
        String today = WidgetData.ymd(Calendar.getInstance());
        String sel = WidgetData.prefs(c).getString("calSel", null);
        int lead = mon.get(Calendar.DAY_OF_WEEK) - 1, days = mon.getActualMaximum(Calendar.DAY_OF_MONTH);
        int weeks = (lead + days + 6) / 7;
        for (int w = 0; w < weeks; w++) {
            RemoteViews row = new RemoteViews(c.getPackageName(), R.layout.widget_calendar_week);
            for (int dow = 0; dow < 7; dow++) {
                RemoteViews cell = new RemoteViews(c.getPackageName(), R.layout.widget_calendar_cell);
                int dnum = w * 7 + dow - lead + 1;
                if (dnum >= 1 && dnum <= days) {
                    Calendar t = (Calendar) mon.clone();
                    t.set(Calendar.DAY_OF_MONTH, dnum);
                    String ds = WidgetData.ymd(t);
                    cell.setTextViewText(R.id.day, String.valueOf(dnum));
                    cell.setTextColor(R.id.day, dow == 0 ? SUN : dow == 6 ? SAT : INK);
                    String l = lun == null ? "" : lun.optString(ds, "");
                    if (!l.isEmpty()) {
                        cell.setViewVisibility(R.id.lun, View.VISIBLE);
                        cell.setTextViewText(R.id.lun, l);
                    }
                    boolean isToday = today.equals(ds), isSel = ds.equals(sel);
                    if (isToday) { // 오늘: 숫자에 분홍·라벤더 동그라미
                        cell.setInt(R.id.day, "setBackgroundResource", R.drawable.day_today);
                        cell.setTextColor(R.id.day, Color.WHITE);
                    }
                    if (isSel) cell.setInt(R.id.cell, "setBackgroundResource", R.drawable.cell_sel);
                    JSONArray list = cal.optJSONArray(ds);
                    int n = list == null ? 0 : list.length();
                    int show = n > 4 ? 3 : n; // 한 칸에 4줄: 5개 이상이면 3개 + "+나머지"
                    for (int i = 0; i < show; i++) {
                        JSONArray e = list.optJSONArray(i);
                        cell.setViewVisibility(R_ROW[i], View.VISIBLE);
                        cell.setTextViewText(R_TXT[i], e == null ? "" : e.optString(0));
                        cell.setInt(R_BAR[i], "setBackgroundColor", color(e == null ? "" : e.optString(1)));
                    }
                    // 글자가 잘리지 않게 줄바꿈: 일정 1개면 3줄, 2개면 2줄씩, 3개 이상이면 1줄씩
                    // 한 칸에 4줄: 1개면 4줄, 2개면 2줄씩, 3개면 2·1·1줄, 4개 이상이면 1줄씩
                    int[] lines = n == 1 ? new int[]{4} : n == 2 ? new int[]{2, 2} : n == 3 ? new int[]{2, 1, 1} : new int[]{1, 1, 1, 1};
                    for (int i = 0; i < show; i++) cell.setInt(R_TXT[i], "setMaxLines", lines[i]);
                    if (n > 4) {
                        cell.setViewVisibility(R.id.more, View.VISIBLE);
                        cell.setTextViewText(R.id.more, "+" + (n - 3));
                    }
                    if (isSel) cell.setOnClickPendingIntent(R.id.cell, WidgetData.openApp(c, "date=" + ds, 100 + dnum));
                    else {
                        Intent pick = new Intent(c, CalendarWidget.class);
                        pick.setAction(SELECT);
                        pick.setData(Uri.parse("woojunwidget://sel/" + ds));
                        cell.setOnClickPendingIntent(R.id.cell, PendingIntent.getBroadcast(c, 200 + dnum, pick, WidgetData.flags(false)));
                    }
                }
                row.addView(R.id.row, cell);
            }
            rv.addView(R.id.weeks, row);
        }
    }
}
