package app.web.woojun_family.twa;

import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.widget.RemoteViews;

import org.json.JSONArray;
import org.json.JSONObject;

import java.util.Calendar;

/** 등원복 위젯 (4×1): 오늘(저녁 6시부터는 내일) 아이별 등원복 */
public class ClothesWidget extends AppWidgetProvider {
    private static final String[] WD = {"일", "월", "화", "수", "목", "금", "토"};

    @Override
    public void onUpdate(Context c, AppWidgetManager m, int[] ids) {
        updateAll(c, m);
        final PendingResult r = goAsync();
        WidgetData.refresh(c, r::finish);
    }

    static void updateAll(Context c, AppWidgetManager m) {
        int[] ids = m.getAppWidgetIds(new ComponentName(c, ClothesWidget.class));
        if (ids == null || ids.length == 0) return;
        Calendar day = Calendar.getInstance();
        boolean tomorrow = day.get(Calendar.HOUR_OF_DAY) >= 18;
        if (tomorrow) day.add(Calendar.DAY_OF_MONTH, 1);
        String ds = WidgetData.ymd(day);
        String label = (tomorrow ? "내일 등원복 · " : "오늘 등원복 · ") + (day.get(Calendar.MONTH) + 1) + "." + day.get(Calendar.DAY_OF_MONTH)
                + "(" + WD[day.get(Calendar.DAY_OF_WEEK) - 1] + ")";
        String text;
        if (!WidgetData.linked(c)) {
            text = "앱 설정에서 ‘홈 화면 위젯 연결’을 눌러 주세요";
        } else {
            JSONObject clothes = WidgetData.data(c).optJSONObject("clothes");
            JSONArray rows = clothes == null ? null : clothes.optJSONArray(ds);
            if (rows == null || rows.length() == 0) {
                text = "등원복 기록이 없어요";
            } else {
                StringBuilder sb = new StringBuilder();
                for (int i = 0; i < rows.length(); i++) {
                    JSONArray r = rows.optJSONArray(i);
                    if (r == null) continue;
                    if (sb.length() > 0) sb.append(" · ");
                    String kid = r.optString(0);
                    if (rows.length() > 1 && !kid.isEmpty()) sb.append(kid).append(' ');
                    sb.append(r.optString(1));
                }
                text = sb.toString();
            }
        }
        for (int id : ids) {
            RemoteViews rv = new RemoteViews(c.getPackageName(), R.layout.widget_clothes);
            rv.setTextViewText(R.id.ctitle, label);
            rv.setTextViewText(R.id.ctext, text);
            rv.setOnClickPendingIntent(R.id.root, WidgetData.openApp(c, "date=" + ds, 21));
            m.updateAppWidget(id, rv);
        }
    }
}
