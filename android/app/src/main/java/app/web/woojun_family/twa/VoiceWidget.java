package app.web.woojun_family.twa;

import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.widget.RemoteViews;

/** 음성명령 위젯 (1×1): 누르면 앱이 열리며 바로 듣기 */
public class VoiceWidget extends AppWidgetProvider {
    @Override
    public void onUpdate(Context c, AppWidgetManager m, int[] ids) {
        updateAll(c, m);
    }

    static void updateAll(Context c, AppWidgetManager m) {
        int[] ids = m.getAppWidgetIds(new ComponentName(c, VoiceWidget.class));
        if (ids == null) return;
        for (int id : ids) {
            RemoteViews rv = new RemoteViews(c.getPackageName(), R.layout.widget_voice);
            rv.setInt(R.id.wbg, "setImageAlpha", WidgetData.alpha(c));
            rv.setOnClickPendingIntent(R.id.root, WidgetData.openApp(c, "voice=1", 31));
            m.updateAppWidget(id, rv);
        }
    }
}
