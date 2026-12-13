package app.web.woojun_family.twa;

import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.LinearGradient;
import android.graphics.Paint;
import android.graphics.Shader;
import android.text.TextPaint;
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
    private static final int TODAY = Color.parseColor("#A98BF0") /* 오늘 준비물 글씨: 그라데이션 가운데 보라 */, MUTED = Color.parseColor("#B3A8C4");

    // 오늘 칸 글씨: 밑줄(bar_grad)과 같은 노랑→보라→분홍 그라데이션. 위젯 글자칸은 그라데이션을 못 써서 그림으로 그림
    private static final int[] GRAD = {Color.parseColor("#F2B84B"), Color.parseColor("#A98BF0"), Color.parseColor("#F08AB8")};
    static TextPaint gradPaint(Context c) {
        TextPaint p = new TextPaint(Paint.ANTI_ALIAS_FLAG);
        p.setTextSize(12f * c.getResources().getDisplayMetrics().density);
        p.setTypeface(Typeface.DEFAULT_BOLD);
        return p;
    }
    /** off: 전체 글줄에서 이 조각이 시작하는 위치, total: 전체 글줄 너비 (요일 글자와 옷 글자가 한 줄로 이어진 그라데이션이 되게) */
    static Bitmap gradText(Context c, String t, float off, float total) {
        TextPaint p = gradPaint(c);
        Paint.FontMetrics fm = p.getFontMetrics();
        int w = Math.max(1, (int) Math.ceil(p.measureText(t)) + 2), h = Math.max(1, (int) Math.ceil(fm.descent - fm.ascent));
        p.setShader(new LinearGradient(-off, 0, Math.max(1f, total) - off, 0, GRAD, null, Shader.TileMode.CLAMP));
        Bitmap b = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888);
        new Canvas(b).drawText(t, 1, -fm.ascent, p);
        return b;
    }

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
                boolean weekPrep = false;
                for (int k = 0; k < n; k++) {
                    JSONArray kd = kids.optJSONArray(k), pp = kd == null ? null : kd.optJSONArray(2);
                    if (pp != null) for (int i = 0; i < 5; i++) if (pp.optString(i, "").trim().length() > 0) weekPrep = true;
                }
                // 아이가 둘 이상이고 준비물까지 있으면 제목 줄을 숨겨 4x1 안에 다 들어가게
                rv.setViewVisibility(R.id.chead, (weekPrep && n >= 2) ? View.GONE : View.VISIBLE);
                for (int k = 0; k < n; k++) {
                    JSONArray kid = kids.optJSONArray(k);
                    if (kid == null) continue;
                    RemoteViews row = new RemoteViews(c.getPackageName(), R.layout.widget_clothes_row);
                    if (kids.length() > 1) {
                        row.setViewVisibility(R.id.cname, View.VISIBLE);
                        row.setTextViewText(R.id.cname, kid.optString(0));
                    }
                    JSONArray vals = kid.optJSONArray(1);
                    JSONArray prep = kid.optJSONArray(2);
                    boolean anyPrep = false;
                    if (prep != null) for (int i = 0; i < 5; i++) if (prep.optString(i, "").trim().length() > 0) anyPrep = true;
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
                        // 준비물을 적은 주에는 같은 칸 아래에 준비물을 작게 (줄을 따로 늘리지 않아 4x1 그대로)
                        RemoteViews cell = new RemoteViews(c.getPackageName(), anyPrep ? R.layout.widget_clothes_day2 : R.layout.widget_clothes_day);
                        if (anyPrep) {
                            // 요일은 왼쪽 칸(dl)에 따로, 등원복(dt)과 준비물(dp)은 같은 줄에서 시작
                            cell.setTextViewText(R.id.dl, DAYS[i]);
                            if (today) cell.setTextColor(R.id.dl, TODAY);
                            cell.setTextViewText(R.id.dt, sb.subSequence(st, sb.length()));
                        } else cell.setTextViewText(R.id.dt, sb);
                        if (anyPrep) {
                            String pv = prep.optString(i, "").trim();
                            pv = pv.replaceAll(",\\s*", ", "); // 길면 칸 안에서 저절로 줄바꿈·글씨 줄임 (잘리지 않게)
                            cell.setTextViewText(R.id.dp, pv);
                            if (today && !pv.isEmpty()) cell.setTextColor(R.id.dp, TODAY);
                        }
                        cell.setViewVisibility(R.id.dbar, today ? View.VISIBLE : View.INVISIBLE);
                        if (today) {
                            String body = v.isEmpty() ? "미입력" : v;
                            TextPaint gp = gradPaint(c);
                            if (anyPrep) {
                                float dw = gp.measureText(DAYS[i]), total = dw + gp.measureText(" " + body);
                                cell.setImageViewBitmap(R.id.dli, gradText(c, DAYS[i], 0, total));
                                cell.setViewVisibility(R.id.dli, View.VISIBLE);
                                cell.setViewVisibility(R.id.dl, View.GONE);
                                cell.setImageViewBitmap(R.id.dti, gradText(c, body, dw + gp.measureText(" "), total));
                            } else {
                                String all = DAYS[i] + " " + body;
                                cell.setImageViewBitmap(R.id.dti, gradText(c, all, 0, gp.measureText(all)));
                            }
                            cell.setViewVisibility(R.id.dti, View.VISIBLE);
                            cell.setViewVisibility(R.id.dt, View.GONE);
                        }
                        row.addView(R.id.crow, cell);
                    }
                    rv.addView(R.id.crows, row);
                }
            }
            rv.setOnClickPendingIntent(R.id.root, WidgetData.openApp(c, "clothes=1", 21)); // 누르면 등원복 입력 화면으로
            m.updateAppWidget(id, rv);
        }
    }
}
