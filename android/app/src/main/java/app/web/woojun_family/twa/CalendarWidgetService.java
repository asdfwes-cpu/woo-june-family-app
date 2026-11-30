package app.web.woojun_family.twa;

import android.content.Context;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.view.View;
import android.widget.RemoteViews;
import android.widget.RemoteViewsService;

import org.json.JSONArray;
import org.json.JSONObject;

import java.util.ArrayList;
import java.util.Calendar;
import java.util.List;

/** 캘린더 위젯의 날짜 칸들 */
public class CalendarWidgetService extends RemoteViewsService {
    @Override
    public RemoteViewsFactory onGetViewFactory(Intent intent) {
        return new Factory(getApplicationContext());
    }

    static class Cell {
        String ds; int day; int dow; boolean today;
    }

    static class Factory implements RemoteViewsFactory {
        private final Context c;
        private final List<Cell> cells = new ArrayList<>();
        private JSONObject cal = new JSONObject();
        private static final int INK = Color.parseColor("#5D4A78"), SUN = Color.parseColor("#D65A5A"),
                SAT = Color.parseColor("#829FB8"), MUTED = Color.parseColor("#B3A8C4");

        Factory(Context c) { this.c = c; }

        @Override public void onCreate() {}
        @Override public void onDestroy() { cells.clear(); }

        @Override
        public void onDataSetChanged() {
            cells.clear();
            JSONObject d = WidgetData.data(c);
            cal = d.optJSONObject("cal");
            if (cal == null) cal = new JSONObject();
            Calendar mon = CalendarWidget.shownMonth(c);
            String today = WidgetData.ymd(Calendar.getInstance());
            int lead = mon.get(Calendar.DAY_OF_WEEK) - 1, days = mon.getActualMaximum(Calendar.DAY_OF_MONTH);
            int total = ((lead + days + 6) / 7) * 7;
            for (int i = 0; i < total; i++) {
                Cell x = new Cell();
                x.dow = i % 7;
                int dnum = i - lead + 1;
                if (dnum >= 1 && dnum <= days) {
                    Calendar t = (Calendar) mon.clone();
                    t.set(Calendar.DAY_OF_MONTH, dnum);
                    x.day = dnum; x.ds = WidgetData.ymd(t); x.today = today.equals(x.ds);
                }
                cells.add(x);
            }
        }

        @Override public int getCount() { return cells.size(); }

        private static int color(String hex) {
            try { return Color.parseColor(hex); } catch (Exception e) { return Color.parseColor("#829FB8"); }
        }

        @Override
        public RemoteViews getViewAt(int pos) {
            RemoteViews rv = new RemoteViews(c.getPackageName(), R.layout.widget_calendar_cell);
            if (pos < 0 || pos >= cells.size()) return rv;
            Cell x = cells.get(pos);
            rv.setViewVisibility(R.id.r1, View.GONE);
            rv.setViewVisibility(R.id.r2, View.GONE);
            rv.setViewVisibility(R.id.more, View.GONE);
            if (x.ds == null) {
                rv.setTextViewText(R.id.day, "");
                rv.setInt(R.id.cell, "setBackgroundResource", R.drawable.cell_none);
                return rv;
            }
            rv.setTextViewText(R.id.day, String.valueOf(x.day));
            rv.setTextColor(R.id.day, x.dow == 0 ? SUN : x.dow == 6 ? SAT : INK);
            rv.setInt(R.id.cell, "setBackgroundResource", x.today ? R.drawable.cell_today : R.drawable.cell_none);

            JSONArray list = cal.optJSONArray(x.ds);
            int n = list == null ? 0 : list.length();
            if (n >= 1) {
                JSONArray e = list.optJSONArray(0);
                rv.setViewVisibility(R.id.r1, View.VISIBLE);
                rv.setTextViewText(R.id.t1, e == null ? "" : e.optString(0));
                rv.setInt(R.id.b1, "setBackgroundColor", color(e == null ? "" : e.optString(1)));
                rv.setInt(R.id.t1, "setMaxLines", n == 1 ? 2 : 1); // 일정이 하나면 두 줄까지 보여 줌
            }
            if (n >= 2) {
                JSONArray e = list.optJSONArray(1);
                rv.setViewVisibility(R.id.r2, View.VISIBLE);
                rv.setTextViewText(R.id.t2, e == null ? "" : e.optString(0));
                rv.setInt(R.id.b2, "setBackgroundColor", color(e == null ? "" : e.optString(1)));
            }
            if (n >= 3) {
                rv.setViewVisibility(R.id.more, View.VISIBLE);
                rv.setTextViewText(R.id.more, "+" + (n - 2));
                rv.setTextColor(R.id.more, MUTED);
            }
            Intent fill = new Intent();
            fill.setData(Uri.parse(WidgetData.BASE + "?date=" + x.ds));
            rv.setOnClickFillInIntent(R.id.cell, fill);
            return rv;
        }

        @Override public RemoteViews getLoadingView() { return null; }
        @Override public int getViewTypeCount() { return 1; }
        @Override public long getItemId(int pos) { return pos; }
        @Override public boolean hasStableIds() { return true; }
    }
}
