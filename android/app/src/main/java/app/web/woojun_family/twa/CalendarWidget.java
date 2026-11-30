package app.web.woojun_family.twa;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.view.View;
import android.widget.RemoteViews;

import java.util.Calendar;

/** 캘린더 위젯 (4×6): 날짜를 누르면 앱이 그 날짜로 열림 */
public class CalendarWidget extends AppWidgetProvider {
    static final String PREV = "app.web.woojun_family.twa.CAL_PREV";
    static final String NEXT = "app.web.woojun_family.twa.CAL_NEXT";
    static final String REFRESH = "app.web.woojun_family.twa.CAL_REFRESH";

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
        } else if (REFRESH.equals(a)) {
            WidgetData.prefs(c).edit().putInt("calOffset", 0).apply();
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
            rv.setTextViewText(R.id.title, title);
            rv.setTextViewText(R.id.month, (mon.get(Calendar.MONTH) + 1) + "월");
            rv.setOnClickPendingIntent(R.id.prev, WidgetData.self(c, CalendarWidget.class, PREV, 11));
            rv.setOnClickPendingIntent(R.id.next, WidgetData.self(c, CalendarWidget.class, NEXT, 12));
            rv.setOnClickPendingIntent(R.id.refresh, WidgetData.self(c, CalendarWidget.class, REFRESH, 13));
            rv.setOnClickPendingIntent(R.id.title, WidgetData.openApp(c, null, 14));
            rv.setViewVisibility(R.id.hint, linked ? View.GONE : View.VISIBLE);
            rv.setViewVisibility(R.id.grid, linked ? View.VISIBLE : View.GONE);

            Intent svc = new Intent(c, CalendarWidgetService.class);
            svc.putExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, id);
            svc.setData(Uri.parse(svc.toUri(Intent.URI_INTENT_SCHEME)));
            rv.setRemoteAdapter(R.id.grid, svc);

            Intent tpl = new Intent(c, MainActivity.class);
            tpl.setAction(Intent.ACTION_VIEW);
            tpl.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            PendingIntent pi = PendingIntent.getActivity(c, 15, tpl, WidgetData.flags(true));
            rv.setPendingIntentTemplate(R.id.grid, pi);

            m.updateAppWidget(id, rv);
            m.notifyAppWidgetViewDataChanged(id, R.id.grid);
        }
    }
}
