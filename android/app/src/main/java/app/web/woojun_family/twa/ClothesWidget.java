package app.web.woojun_family.twa;

import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.graphics.Color;
import android.graphics.Typeface;
import android.text.SpannableStringBuilder;
import android.text.Spanned;
import android.text.style.ForegroundColorSpan;
import android.text.style.StyleSpan;
import android.view.View;
import android.widget.RemoteViews;

import org.json.JSONArray;
import org.json.JSONObject;

import java.util.Calendar;

/** 등원복 위젯: 앱 홈의 '이번 주 등원복'과 같은 모양 (아이별 월~금, 오늘 칸 강조) */
public class ClothesWidget extends AppWidgetProvider {
    private static final String[] DAYS = {"월", "화", "수", "목", "금"};
    private static final int TODAY = Color.parseColor("#7560A5"), MUTED = Color.parseColor("#B3A8C4");

    @Override
    public void onUpdate(Context c, AppWidgetManager m, int[] ids) {
        updateAll(c, m);
        final PendingResult r = goAsync();
        WidgetData.refresh(c, r::finish);
    }

    @Override
    public void onAppWidgetOptionsChanged(Context c, AppWidgetManager m, int id, android.os.Bundle o) {
        updateAll(c, m);
    }

    static void updateAll(Context c, AppWidgetManager m) {
        int[] ids = m.getAppWidgetIds(new ComponentName(c, ClothesWidget.class));
        if (ids == null || ids.length == 0) return;
        // 앱과 같은 기준: 저녁 8시부터는 내일을 '오늘'로, 주는 일요일 시작
        Calendar day = Calendar.getInstance();
        if (day.get(Calendar.HOUR_OF_DAY) >= 20) day.add(Calendar.DAY_OF_MONTH, 1);
        int dow = day.get(Calendar.DAY_OF_WEEK); // 1=일 … 7=토
        Calendar sun = (Calendar) day.clone();
        sun.add(Calendar.DAY_OF_MONTH, -(dow - 1));
        String wk = WidgetData.ymd(sun);
        int todayIdx = dow - 2; // 월=0 … 금=4, 주말이면 범위 밖

        boolean linked = WidgetData.linked(c);
        JSONArray kids = null;
        if (linked) {
            JSONObject cw = WidgetData.data(c).optJSONObject("cw");
            kids = cw == null ? null : cw.optJSONArray(wk);
        }
        for (int id : ids) {
            RemoteViews rv = new RemoteViews(c.getPackageName(), R.layout.widget_clothes);
            rv.setInt(R.id.wbg, "setImageAlpha", WidgetData.alpha(c));
            rv.removeAllViews(R.id.crows);
            String hint = !linked ? "앱 설정에서 ‘홈 화면 위젯 연결’을 눌러 주세요"
                    : (kids == null || kids.length() == 0) ? "앱에서 이번 주 등원복을 적어 주세요" : null;
            rv.setViewVisibility(R.id.chint, hint == null ? View.GONE : View.VISIBLE);
            rv.setViewVisibility(R.id.crows, hint == null ? View.VISIBLE : View.GONE);
            if (hint != null) rv.setTextViewText(R.id.chint, hint);
            else {
                int n = Math.min(kids.length(), 3);
                for (int k = 0; k < n; k++) {
                    JSONArray kid = kids.optJSONArray(k);
                    if (kid == null) continue;
                    RemoteViews row = new RemoteViews(c.getPackageName(), R.layout.widget_clothes_row);
                    if (kids.length() > 1) {
                        row.setViewVisibility(R.id.cname, View.VISIBLE);
                        row.setTextViewText(R.id.cname, kid.optString(0));
                    }
                    JSONArray vals = kid.optJSONArray(1);
                    for (int i = 0; i < 5; i++) {
                        String v = vals == null ? "" : vals.optString(i, "").trim();
                        boolean today = i == todayIdx;
                        SpannableStringBuilder sb = new SpannableStringBuilder();
                        sb.append(DAYS[i]);
                        sb.setSpan(new StyleSpan(Typeface.BOLD), 0, 1, Spanned.SPAN_EXCLUSIVE_EXCLUSIVE);
                        sb.append(' ');
                        int st = sb.length();
                        sb.append(v.isEmpty() ? "미입력" : v);
                        if (v.isEmpty() && !today)
                            sb.setSpan(new ForegroundColorSpan(MUTED), st, sb.length(), Spanned.SPAN_EXCLUSIVE_EXCLUSIVE);
                        if (today) {
                            sb.setSpan(new ForegroundColorSpan(TODAY), 0, sb.length(), Spanned.SPAN_EXCLUSIVE_EXCLUSIVE);
                            sb.setSpan(new StyleSpan(Typeface.BOLD), st, sb.length(), Spanned.SPAN_EXCLUSIVE_EXCLUSIVE);
                        }
                        RemoteViews cell = new RemoteViews(c.getPackageName(), R.layout.widget_clothes_day);
                        cell.setTextViewText(R.id.dt, sb);
                        cell.setViewVisibility(R.id.dbar, today ? View.VISIBLE : View.INVISIBLE);
                        row.addView(R.id.crow, cell);
                    }
                    rv.addView(R.id.crows, row);
                    // 준비물 줄: 준비물을 적은 주에만. 적은 날만 "요일 준비물"(최대 4글자), 안 적은 날은 칸 자리만 남겨 위 줄과 맞춤
                    JSONArray prep = kid.optJSONArray(2);
                    boolean anyPrep = false;
                    if (prep != null) for (int i = 0; i < 5; i++) if (prep.optString(i, "").trim().length() > 0) anyPrep = true;
                    if (anyPrep) {
                        RemoteViews prow = new RemoteViews(c.getPackageName(), R.layout.widget_clothes_row);
                        if (kids.length() > 1) {
                            prow.setViewVisibility(R.id.cname, View.INVISIBLE); // 이름 폭만큼 자리 맞춤
                            prow.setTextViewText(R.id.cname, kid.optString(0));
                        }
                        for (int i = 0; i < 5; i++) {
                            String pv = prep.optString(i, "").trim();
                            if (pv.codePointCount(0, pv.length()) > 4) pv = pv.substring(0, pv.offsetByCodePoints(0, 4));
                            boolean today = i == todayIdx;
                            RemoteViews cell = new RemoteViews(c.getPackageName(), R.layout.widget_clothes_day);
                            if (pv.isEmpty()) {
                                cell.setTextViewText(R.id.dt, DAYS[i] + " 　");
                                cell.setViewVisibility(R.id.dt, View.INVISIBLE);
                            } else {
                                SpannableStringBuilder sb = new SpannableStringBuilder();
                                sb.append(DAYS[i]);
                                sb.setSpan(new StyleSpan(Typeface.BOLD), 0, 1, Spanned.SPAN_EXCLUSIVE_EXCLUSIVE);
                                sb.append(' ').append(pv);
                                if (today) sb.setSpan(new ForegroundColorSpan(TODAY), 0, sb.length(), Spanned.SPAN_EXCLUSIVE_EXCLUSIVE);
                                cell.setTextViewText(R.id.dt, sb);
                            }
                            cell.setViewVisibility(R.id.dbar, View.INVISIBLE);
                            prow.addView(R.id.crow, cell);
                        }
                        rv.addView(R.id.crows, prow);
                    }
                }
            }
            rv.setOnClickPendingIntent(R.id.root, WidgetData.openApp(c, null, 21));
            m.updateAppWidget(id, rv);
        }
    }
}
