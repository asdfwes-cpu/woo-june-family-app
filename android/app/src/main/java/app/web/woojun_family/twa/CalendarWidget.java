package app.web.woojun_family.twa;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.res.ColorStateList;
import android.graphics.Color;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Typeface;
import android.graphics.Paint;
import android.text.Layout;
import android.text.SpannableStringBuilder;
import android.text.Spanned;
import android.text.style.ForegroundColorSpan;
import android.text.style.StrikethroughSpan;
import android.text.style.StyleSpan;
import android.text.StaticLayout;
import android.text.TextPaint;
import android.os.Build;
import android.util.Base64;
import android.net.Uri;
import android.view.View;
import android.widget.RemoteViews;

import org.json.JSONArray;
import org.json.JSONObject;

import java.util.ArrayList;
import java.util.Calendar;
import java.util.Collections;
import java.util.List;

/** 캘린더 위젯 (4×6): 날짜를 한 번 누르면 고르고, 한 번 더 누르면 앱이 그 날짜로 열림 */
public class CalendarWidget extends AppWidgetProvider {
    static final String PREV = "app.web.woojun_family.twa.CAL_PREV";
    static final String NEXT = "app.web.woojun_family.twa.CAL_NEXT";
    static final String REFRESH = "app.web.woojun_family.twa.CAL_REFRESH";
    static final String SELECT = "app.web.woojun_family.twa.CAL_SELECT";
    static final String TODAY = "app.web.woojun_family.twa.CAL_TODAY";
    static final String SYNC = "app.web.woojun_family.twa.CAL_SYNC"; // 보던 달·고른 날은 그대로 두고 내용만 새로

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
            off = Math.max(-6, Math.min(12, off)); // 받아 둔 데이터: 6달 전~12달 뒤
            WidgetData.prefs(c).edit().putInt("calOffset", off).apply();
            updateAll(c, AppWidgetManager.getInstance(c));
        } else if (SELECT.equals(a)) {
            // 한 번 누르면 위젯 안에서 날짜만 고름. 고른 칸을 다시 누르면 그 날짜 일정 등록 화면이 열림
            String ds = intent.getData() == null ? null : intent.getData().getLastPathSegment();
            if (ds != null) WidgetData.prefs(c).edit().putString("calSel", ds).apply();
            updateAll(c, AppWidgetManager.getInstance(c));
        } else if (TODAY.equals(a)) {
            WidgetData.prefs(c).edit().putInt("calOffset", 0).putString("calSel", WidgetData.ymd(Calendar.getInstance())).apply();
            updateAll(c, AppWidgetManager.getInstance(c));
        } else if (SYNC.equals(a)) {
            final PendingResult r = goAsync();
            WidgetData.refresh(c, r::finish);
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

    @Override
    public void onAppWidgetOptionsChanged(Context c, AppWidgetManager m, int id, android.os.Bundle o) {
        updateAll(c, m); // 위젯 크기를 바꾸면 글자 수·줄 수를 다시 계산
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
            rv.setOnClickPendingIntent(R.id.today, WidgetData.self(c, CalendarWidget.class, TODAY, 17)); // 오늘 칩: 이번 달로
            rv.setOnClickPendingIntent(R.id.title, WidgetData.openApp(c, null, 14));
            // + : 고른 날짜(없으면 오늘)에 일정 추가
            String sel = WidgetData.prefs(c).getString("calSel", null);
            String addDay = sel != null ? sel : WidgetData.ymd(Calendar.getInstance());
            rv.setOnClickPendingIntent(R.id.add, WidgetData.openApp(c, "add=" + addDay, 16));
            rv.setViewVisibility(R.id.hint, linked ? View.GONE : View.VISIBLE);
            rv.setViewVisibility(R.id.weeks, linked ? View.VISIBLE : View.GONE);
            rv.removeAllViews(R.id.weeks);
            if (linked) {
                try { android.os.Bundle op = m.getAppWidgetOptions(id); int hdp = op == null ? 0 : Math.max(op.getInt(AppWidgetManager.OPTION_APPWIDGET_MAX_HEIGHT, 0), op.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_HEIGHT, 0)); WDP = op == null ? 0 : op.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH, 0); fillWeeks(c, rv, mon, hdp); }
                catch (Throwable t) { // 그리다 문제가 생겨도 위젯이 통째로 사라지지 않게
                    rv.removeAllViews(R.id.weeks);
                    rv.setViewVisibility(R.id.hint, View.VISIBLE);
                    rv.setTextViewText(R.id.hint, "캘린더를 그리지 못했어요. 새로고침을 눌러 주세요.");
                }
            }

            m.updateAppWidget(id, rv);
        }
    }

    private static final int INK = Color.parseColor("#5D4A78"), SUN = Color.parseColor("#D65A5A"),
            SAT = Color.parseColor("#4A7FC9");
    private static final int[] R_ROW = {R.id.r1, R.id.r2, R.id.r3, R.id.r4}, R_BAR = {R.id.b1, R.id.b2, R.id.b3, R.id.b4}, R_TXT = {R.id.t1, R.id.t2, R.id.t3, R.id.t4};
    private static final int[] BAR = {0, R.layout.widget_bar_1, R.layout.widget_bar_2, R.layout.widget_bar_3,
            R.layout.widget_bar_4, R.layout.widget_bar_5, R.layout.widget_bar_6, R.layout.widget_bar_7};

    private static int color(String hex) {
        try { return Color.parseColor(hex); } catch (Exception e) { return Color.parseColor("#829FB8"); }
    }

    private static boolean dark(int c) {
        return (Color.red(c) * 299 + Color.green(c) * 587 + Color.blue(c) * 114) / 1000 < 150;
    }

    /** 한 줄에 글자 n개까지, 최대 max줄. 띄어쓰기가 있으면 단어 단위로 줄을 바꿈 (예: "호랭둥이 천안" → 호랭둥이 / 천안) */
    // ---- 폰마다 맞추기: 위젯 폭·폰 글꼴로 한 줄 글자 수와 줄 높이를 직접 잼 ----
    static int WDP = 0;            // 위젯 폭(dp, 세로 화면 기준)
    static int BAR_CPL = 4, PILL_CPL = 5;
    static float LINE_DP = 11f;
    static void measure(Context c) {
        float dens = c.getResources().getDisplayMetrics().density;
        TextPaint tp = new TextPaint(TextPaint.ANTI_ALIAS_FLAG);
        tp.setTypeface(Typeface.DEFAULT);
        tp.setTextSize(10.5f * dens);
        float charW = tp.measureText("가나다라마바사아") / 8f / dens;   // 한글 한 글자 폭(dp)
        float line = 11f;
        try {
            if (Build.VERSION.SDK_INT >= 23) {
                StaticLayout.Builder b = StaticLayout.Builder.obtain("가나\n가나\n가나", 0, 8, tp, 2000)
                        .setAlignment(Layout.Alignment.ALIGN_NORMAL).setIncludePad(false).setLineSpacing(1.5f * dens, 1f);
                if (Build.VERSION.SDK_INT >= 28) b.setUseLineSpacingFromFallbacks(true);
                StaticLayout sl = b.build();
                line = (sl.getLineTop(2) - sl.getLineTop(1)) / dens;   // 실제로 그려지는 한 줄 높이
            } else { Paint.FontMetrics fm = tp.getFontMetrics(); line = (fm.descent - fm.ascent) / dens + 1.5f; }
        } catch (Throwable ignore) {}
        LINE_DP = Math.max(10f, Math.min(18f, line));
        if (WDP >= 200) {
            float cell = (WDP - 16f) / 7f;                 // 위젯 좌우 여백 8+8dp
            BAR_CPL = Math.max(3, Math.min(8, (int) Math.floor((cell - 11f) / charW)));
            PILL_CPL = Math.max(3, Math.min(9, (int) Math.floor((cell - 9f) / charW)));
        } else { BAR_CPL = 4; PILL_CPL = 5; }
    }

    static List<String> chunk(String t, int n, int max) {
        List<String> out = new ArrayList<>();
        StringBuilder cur = new StringBuilder();
        int letters = 0;
        for (String w : t.trim().split("\\s+")) {
            if (w.isEmpty()) continue;
            int wl = w.codePointCount(0, w.length());
            if (letters > 0 && letters + wl <= n) { cur.append(' ').append(w); letters += wl; continue; }
            if (letters > 0) { out.add(cur.toString()); cur.setLength(0); letters = 0; }
            // 한 단어가 한 줄보다 길면 n글자씩 자름
            for (int i = 0; i < w.length(); ) {
                int cp = w.codePointAt(i);
                i += Character.charCount(cp);
                if (letters == n) { out.add(cur.toString()); cur.setLength(0); letters = 0; }
                cur.appendCodePoint(cp);
                letters++;
            }
        }
        if (cur.length() > 0) out.add(cur.toString());
        if (out.size() <= max) return out;
        // 다 못 보여 주면 마지막 줄 끝에 … (예: 다솔유치원 설명회 → 다솔유…) — 잘린 걸 알 수 있게
        List<String> cut = new ArrayList<>(out.subList(0, max));
        String last = cut.get(max - 1);
        int ll = last.codePointCount(0, last.length());
        if (ll >= n) last = last.substring(0, last.offsetByCodePoints(0, ll - 1));
        cut.set(max - 1, last + "…");
        return cut;
    }

    private static String join(List<String> l) {
        StringBuilder b = new StringBuilder();
        for (String x : l) { if (b.length() > 0) b.append('\n'); b.append(x); }
        return b.toString();
    }

    /** 색 막대 배경: 끝이 둥근 모양 + 일정 색 (Android 12 미만은 색만) */
    private static void paint(RemoteViews v, int id, int shape, int col) {
        if (Build.VERSION.SDK_INT >= 31) {
            v.setInt(id, "setBackgroundResource", shape);
            v.setColorStateList(id, "setBackgroundTintList", ColorStateList.valueOf(col));
        } else v.setInt(id, "setBackgroundColor", col);
    }

    private static int band(JSONObject pd, boolean[] other, String[] wd, int i) {
        return pd == null || other[i] ? 0 : pd.optInt(wd[i], 0);
    }

    /** 생리(1)끼리, 가임기·배란일(2·3)끼리 한 덩어리 */
    private static int grp(int p) { return p == 1 ? 1 : p >= 2 ? 2 : 0; }

    static class Seg { String t; int col, s, e; boolean first, last; int lines; }

    /** 달력 칸: 이번 달 앞뒤 날짜까지 일~토로 채우고, 주마다 여러 날 일정 막대를 위에 겹쳐 그림 */
    static void fillWeeks(Context c, RemoteViews rv, Calendar mon, int hdp) {
        JSONObject all = WidgetData.data(c);
        JSONObject lun = all.optJSONObject("lun");
        JSONObject hol = all.optJSONObject("hol");
        JSONObject cal = all.optJSONObject("cal");
        if (cal == null) cal = new JSONObject();
        JSONObject pd = all.optJSONObject("pd");
        JSONArray mb = all.optJSONArray("mb");
        JSONObject sd = all.optJSONObject("sd");
        JSONArray stk = all.optJSONArray("stk");
        JSONObject md = all.optJSONObject("md");   // 날짜 → 기분 그림 번호 (일기에서 고른 표정)
        JSONArray mi = all.optJSONArray("mi");
        Bitmap[] moodBmp = new Bitmap[mi == null ? 0 : mi.length()];
        JSONObject tk = all.optJSONObject("tk");   // 날짜 → 할 일 [글, 색, 끝냄]
        Bitmap[] stkBmp = new Bitmap[stk == null ? 0 : stk.length()];
        int stkUsed = 0;
        measure(c);
        float dens = c.getResources().getDisplayMetrics().density;
        int px21 = Math.round(21 * dens);
        String today = WidgetData.ymd(Calendar.getInstance());
        String sel = WidgetData.prefs(c).getString("calSel", null);
        int lead = mon.get(Calendar.DAY_OF_WEEK) - 1, days = mon.getActualMaximum(Calendar.DAY_OF_MONTH);
        int weeks = (lead + days + 6) / 7;
        Calendar start = (Calendar) mon.clone();
        start.add(Calendar.DAY_OF_MONTH, -lead);
        int curMonth = mon.get(Calendar.MONTH);

        // 한 주 줄 높이(dp): 위젯 높이에서 머리(제목·요일 약 80dp)를 빼고 주 수로 나눔. 모르면 100dp로 봄
        // 런처가 알려 주는 높이는 실제 화면보다 약 1.2배 큼 (두 폰에서 잰 값: 706→588dp, 652→541dp). 머리(제목·요일) 약 75dp
        float rowDp = hdp >= 250 ? Math.max(60f, (hdp * 0.83f - 75f) / weeks) : 100f;
        try { // 알람 점검 화면에서 보여 줄 위젯 치수 (폰마다 맞출 때 씀)
            WidgetData.prefs(c).edit().putString("dbg", "높이 " + hdp + " · 폭 " + WDP + " · 주 " + weeks + " · 칸높이 " + Math.round(rowDp)
                    + " · 줄 " + Math.round(LINE_DP * 10) / 10f + " · 글자 " + BAR_CPL + "/" + PILL_CPL + " · 밀도 " + dens).apply();
        } catch (Exception ignored) {}
        for (int w = 0; w < weeks; w++) {
            String[] wd = new String[7];
            int[] dnum = new int[7];
            boolean[] other = new boolean[7];
            for (int i = 0; i < 7; i++) {
                Calendar t = (Calendar) start.clone();
                t.add(Calendar.DAY_OF_MONTH, w * 7 + i);
                wd[i] = WidgetData.ymd(t);
                dnum[i] = t.get(Calendar.DAY_OF_MONTH);
                other[i] = t.get(Calendar.MONTH) != curMonth;
            }
            // 이번 주에 걸친 여러 날 일정 → 줄(lane) 최대 2개, 넘치면 그 날 칸에 색 상자로
            List<Seg> segs = new ArrayList<>();
            if (mb != null) for (int k = 0; k < mb.length(); k++) {
                JSONArray m = mb.optJSONArray(k);
                if (m == null) continue;
                String s0 = m.optString(0), e0 = m.optString(1);
                if (e0.compareTo(wd[0]) < 0 || s0.compareTo(wd[6]) > 0) continue;
                Seg g = new Seg();
                g.t = m.optString(2); g.col = color(m.optString(3));
                String s1 = s0.compareTo(wd[0]) < 0 ? wd[0] : s0, e1 = e0.compareTo(wd[6]) > 0 ? wd[6] : e0;
                for (int i = 0; i < 7; i++) { if (wd[i].equals(s1)) g.s = i; if (wd[i].equals(e1)) g.e = i; }
                g.first = s1.equals(s0); g.last = e1.equals(e0);
                g.lines = g.s == g.e ? Math.max(1, chunk(g.t, PILL_CPL, 2).size()) : 1; // 한 칸 조각만 2줄까지
                segs.add(g);
            }
            Collections.sort(segs, (x, y) -> x.s != y.s ? x.s - y.s : (y.e - y.s) - (x.e - x.s));
            List<List<Seg>> lanes = new ArrayList<>();
            List<Seg> overflow = new ArrayList<>();
            for (Seg g : segs) {
                boolean placed = false;
                for (List<Seg> ln : lanes) {
                    boolean free = true;
                    for (Seg o : ln) if (!(g.e < o.s || g.s > o.e)) { free = false; break; }
                    if (free) { ln.add(g); placed = true; break; }
                }
                if (!placed) {
                    if (lanes.size() < 2) { List<Seg> ln = new ArrayList<>(); ln.add(g); lanes.add(ln); }
                    else overflow.add(g);
                }
            }
            // 칸마다: 몇 번째 줄까지 막대가 있는지, 그 줄의 높이(1줄/2줄)
            int[][] laneLines = new int[2][7];
            for (int l = 0; l < lanes.size(); l++) for (Seg g : lanes.get(l)) for (int i = g.s; i <= g.e; i++) laneLines[l][i] = g.lines;
            int[] laneH = new int[2];
            for (int l = 0; l < lanes.size(); l++) for (int i = 0; i < 7; i++) laneH[l] = Math.max(laneH[l], laneLines[l][i]);

            RemoteViews week = new RemoteViews(c.getPackageName(), R.layout.widget_calendar_week);
            // 이 주에 공휴일이 있으면 모든 칸에 이름 줄(10dp)을 두고, 여러 날 막대도 그만큼 아래로 — 막대가 공휴일 이름을 가리지 않게
            // 공휴일 이름 줄: 공휴일 칸만 한 줄을 쓰고, 다른 날은 첫 줄부터 씀.
            // 단, 여러 날 막대가 공휴일 칸을 지나가면 막대가 이름을 가리지 않게 그 주 전체를 한 줄 내림
            boolean[] isHol = new boolean[7];
            boolean anyHol = false;
            if (hol != null) for (int i = 0; i < 7; i++) if (!other[i] && hol.optString(wd[i], "").length() > 0) { isHol[i] = true; anyHol = true; }
            boolean barOverHol = false;
            if (anyHol) for (List<Seg> ln : lanes) for (Seg g : ln) for (int i = g.s; i <= g.e; i++) if (isHol[i]) barOverHol = true;
            boolean weekHol = anyHol && barOverHol;
            if (weekHol) week.setViewPadding(R.id.lanes, 0, Math.round(34 * dens), 0, 0);
            for (int i = 0; i < 7; i++) {
                String ds = wd[i];
                RemoteViews cell = new RemoteViews(c.getPackageName(), R.layout.widget_calendar_cell);
                cell.setTextViewText(R.id.day, String.valueOf(dnum[i]));
                String hn = hol == null ? "" : hol.optString(ds, "");
                int dayCol = (i == 0 || !hn.isEmpty()) ? SUN : i == 6 ? SAT : INK; // 일요일·공휴일은 빨간 숫자
                boolean holLine = weekHol || isHol[i];
                if (holLine) {
                    boolean hShow = isHol[i];
                    cell.setViewVisibility(R.id.hol, hShow ? View.VISIBLE : View.INVISIBLE);
                    if (hShow) cell.setTextViewText(R.id.hol, hn);
                }
                // 일기 기분 표정 (날짜 옆)
                if (md != null && md.has(ds) && !other[i]) {
                    int mk = md.optInt(ds, -1);
                    if (mk >= 0 && mk < moodBmp.length) {
                        if (moodBmp[mk] == null) try { byte[] b = Base64.decode(mi.optString(mk), Base64.DEFAULT); moodBmp[mk] = BitmapFactory.decodeByteArray(b, 0, b.length); } catch (Exception ignored) {}
                        if (moodBmp[mk] != null) { cell.setViewVisibility(R.id.mood, View.VISIBLE); cell.setImageViewBitmap(R.id.mood, moodBmp[mk]); }
                    }
                }
                // 지난달·다음 달 날짜는 옅게 (setAlpha는 위젯에서 쓸 수 없어서 글자색을 옅게 함 — 쓰면 위젯 전체가 안 보임)
                cell.setTextColor(R.id.day, other[i] ? ((dayCol & 0x00FFFFFF) | 0x61000000) : dayCol);
                String l = lun == null || other[i] ? "" : lun.optString(ds, "");
                if (!l.isEmpty()) { cell.setViewVisibility(R.id.lun, View.VISIBLE); cell.setTextViewText(R.id.lun, l); }
                boolean isToday = today.equals(ds), isSel = ds.equals(sel);
                if (isToday) {
                    cell.setInt(R.id.day, "setMinWidth", px21);
                    cell.setInt(R.id.day, "setBackgroundResource", R.drawable.day_today);
                    cell.setTextColor(R.id.day, Color.WHITE);
                }
                if (isSel) cell.setInt(R.id.cell, "setBackgroundResource", R.drawable.cell_sel);
                int p = band(pd, other, wd, i);
                if (p > 0) { // 생리 분홍, 가임기 민트, 배란일 진한 민트 — 앱처럼 이어지는 날은 끊기지 않게
                    int g = grp(p), gp = i > 0 ? grp(band(pd, other, wd, i - 1)) : 0, gn = i < 6 ? grp(band(pd, other, wd, i + 1)) : 0;
                    boolean joinL = gp == g, joinR = gn == g;
                    int shape = joinL && joinR ? R.drawable.band_m : joinL ? R.drawable.band_r : joinR ? R.drawable.band_l : R.drawable.band_lr;
                    cell.setViewVisibility(R.id.pband, View.VISIBLE);
                    paint(cell, R.id.pband, shape, Color.parseColor(p == 1 ? "#73F29BBD" : p == 3 ? "#804FB391" : "#809DD5C0") /* 형광펜처럼 반투명 */);
                }
                // 막대 자리: 이 칸을 지나는 막대가 있는 줄까지만 비워 둠 (이유 없이 내려가지 않게)
                int depth = 0;
                for (int ln = 0; ln < lanes.size(); ln++) if (laneLines[ln][i] > 0) depth = ln + 1;
                if (depth >= 1) cell.setViewVisibility(laneH[0] == 2 ? R.id.m1t : R.id.m1, View.VISIBLE);
                if (depth >= 2) cell.setViewVisibility(laneH[1] == 2 ? R.id.m2t : R.id.m2, View.VISIBLE);

                // 이 날 일정: 넘친 여러 날 일정(색 상자) + 하루 일정
                List<JSONArray> items = new ArrayList<>();
                for (Seg g : overflow) if (i >= g.s && i <= g.e) items.add(new JSONArray().put(g.t).put(String.format("#%06X", g.col & 0xFFFFFF)).put(1));
                JSONArray list = cal.optJSONArray(ds);
                if (list != null) for (int k = 0; k < list.length(); k++) { JSONArray e = list.optJSONArray(k); if (e != null) items.add(e); }
                // 할 일: 색 체크 표시 (끝낸 건 줄 긋기)
                JSONArray tl = tk == null || other[i] ? null : tk.optJSONArray(ds);
                if (tl != null) for (int k = 0; k < tl.length(); k++) { JSONArray e = tl.optJSONArray(k); if (e != null) items.add(new JSONArray().put(e.optString(0)).put(e.optString(1)).put(0).put("t").put(e.optInt(2, 0))); }
                // 칸에 남은 높이 안에서 일정마다 줄 수를 정함: 먼저 1줄씩 최대한 많이, 남는 높이로 위에서부터 2줄로 늘림
                float avail = rowDp - 21f - (holLine ? 10f : 0f) - 12f; // 날짜 줄, 공휴일 이름 줄, 맨 아래 가임기 막대 자리
                for (int ln = 0; ln < depth; ln++) avail -= laneH[ln] == 2 ? (2 * LINE_DP + 14f) : (LINE_DP + 8f);
                final boolean hasStk = sd != null && sd.has(ds) && !other[i]; // 스티커 있는 날은 하루종일 상자 사이를 더 띄움
                final float LINE = LINE_DP * 0.83f, BAR_OH = 3f, PILL_OH = hasStk ? 7f : 4f, MORE = 12f; // 실제 화면에서 잰 값: 글줄은 잰 값의 83%, 막대 일정 간격 3dp, 상자 위아래 4dp
                int n = items.size();
                int[] want = new int[n];
                float[] oh = new float[n];
                for (int k = 0; k < n; k++) { boolean f = items.get(k).optInt(2, 0) == 1; oh[k] = f ? PILL_OH : (BAR_OH + (k == 0 ? 1.5f : 0f)); want[k] = Math.max(1, chunk(items.get(k).optString(0), f ? PILL_CPL : BAR_CPL, 3).size()); }
                int show = 0; float used = 0f;
                while (show < Math.min(n, 4)) {
                    float need = used + oh[show] + LINE + ((show + 1 < n) ? MORE : 0f);
                    if (need > avail && show > 0) break;
                    used += oh[show] + LINE; show++;
                }
                if (show < n) used += MORE;
                int[] lines = new int[Math.max(show, 1)];
                for (int k = 0; k < show; k++) lines[k] = 1;
                for (int k = 0; k < show; k++) if (want[k] > 1 && used + LINE <= avail) { lines[k] = 2; used += LINE; }
                for (int k = 0; k < show; k++) if (want[k] > 2 && lines[k] == 2 && used + LINE <= avail) { lines[k] = 3; used += LINE; } // 공간이 남으면 3줄까지
                for (int k = 0; k < show; k++) {
                    JSONArray e = items.get(k);
                    int col = color(e.optString(1));
                    boolean fill = e.optInt(2, 0) == 1;
                    cell.setViewVisibility(R_ROW[k], View.VISIBLE);
                    cell.setTextViewText(R_TXT[k], join(chunk(e.optString(0), fill ? PILL_CPL : BAR_CPL, lines[k])));
                    if (fill) { // 하루 종일: 색 상자, 진한 색이면 흰 글씨
                        cell.setViewVisibility(R_BAR[k], View.GONE);
                        paint(cell, R_ROW[k], R.drawable.ev_pill, col);
                        cell.setViewPadding(R_ROW[k], Math.round(2 * dens), Math.round(4 * dens), Math.round(1 * dens), 0); // 글씨를 2.5dp 위로 올린 만큼 상자 위 여백을 더 줌 → 위 상자와 안 겹침
                        cell.setViewPadding(R_TXT[k], 0, 0, 0, Math.round(1.5f * dens));
                        if (k > 0 && Build.VERSION.SDK_INT >= 31) cell.setViewLayoutMargin(R_ROW[k], RemoteViews.MARGIN_TOP, hasStk ? 9f : 6f, android.util.TypedValue.COMPLEX_UNIT_DIP); // 위 일정과 간격 조금 더
                        cell.setTextColor(R_TXT[k], dark(col) ? Color.WHITE : INK);
                    } else if ("t".equals(e.optString(3))) { // 할 일: 막대 대신 그 색 체크
                        cell.setViewVisibility(R_BAR[k], View.GONE);
                        boolean done = e.optInt(4, 0) == 1;
                        String body = join(chunk(e.optString(0), BAR_CPL, lines[k]));
                        SpannableStringBuilder sb = new SpannableStringBuilder("✓").append(body);
                        sb.setSpan(new ForegroundColorSpan(col), 0, 1, Spanned.SPAN_EXCLUSIVE_EXCLUSIVE);
                        sb.setSpan(new StyleSpan(Typeface.BOLD), 0, 1, Spanned.SPAN_EXCLUSIVE_EXCLUSIVE);
                        if (done) { sb.setSpan(new StrikethroughSpan(), 1, sb.length(), Spanned.SPAN_EXCLUSIVE_EXCLUSIVE); sb.setSpan(new ForegroundColorSpan((INK & 0x00FFFFFF) | 0x80000000), 1, sb.length(), Spanned.SPAN_EXCLUSIVE_EXCLUSIVE); }
                        cell.setTextViewText(R_TXT[k], sb);
                    } else {
                        paint(cell, R_BAR[k], R.drawable.bar_tick, col); // 앱과 같은 둥근 세로 막대
                        if (other[i]) cell.setTextColor(R_TXT[k], (INK & 0x00FFFFFF) | 0x61000000);
                    }
                }
                if (n > show) { cell.setViewVisibility(R.id.more, View.VISIBLE); cell.setTextViewText(R.id.more, "+" + (n - show)); }
                // 스티커 (날짜의 첫 스티커)
                if (sd != null && sd.has(ds) && !other[i]) {
                    int si = sd.optInt(ds, -1);
                    if (si >= 0 && si < stkBmp.length && (stkBmp[si] != null || stkUsed < 14)) { // 서로 다른 스티커는 한 화면에 14개까지
                        if (stkBmp[si] == null) stkUsed++;
                        if (stkBmp[si] == null) try {
                            byte[] b = Base64.decode(stk.optString(si), Base64.DEFAULT);
                            Bitmap raw = BitmapFactory.decodeByteArray(b, 0, b.length);
                            // 위젯은 한 번에 보낼 수 있는 그림 용량이 작아서(약 1MB) 스티커를 작게 줄여서 씀 — 크면 위젯 전체가 안 보임
                            int mx = Math.round(34 * dens);
                            if (raw != null && (raw.getWidth() > mx || raw.getHeight() > mx)) {
                                float k = Math.min(mx / (float) raw.getWidth(), mx / (float) raw.getHeight());
                                Bitmap sc = Bitmap.createScaledBitmap(raw, Math.max(1, Math.round(raw.getWidth() * k)), Math.max(1, Math.round(raw.getHeight() * k)), true);
                                if (sc != raw) raw.recycle();
                                raw = sc;
                            }
                            stkBmp[si] = raw;
                        } catch (Exception ignored) {}
                        if (stkBmp[si] != null) { cell.setViewVisibility(R.id.stk, View.VISIBLE); cell.setImageViewBitmap(R.id.stk, stkBmp[si]); }
                    }
                }
                int req = w * 7 + i;
                if (isSel) cell.setOnClickPendingIntent(R.id.cell, WidgetData.openApp(c, "add=" + ds, 100 + req)); // 고른 날을 한 번 더 누르면 바로 일정 등록
                else {
                    Intent pick = new Intent(c, CalendarWidget.class);
                    pick.setAction(SELECT);
                    pick.setData(Uri.parse("woojunwidget://sel/" + ds));
                    cell.setOnClickPendingIntent(R.id.cell, PendingIntent.getBroadcast(c, 200 + req, pick, WidgetData.flags(false)));
                }
                week.addView(R.id.row, cell);
            }
            // 여러 날 막대 (같은 주 2칸 이상은 합쳐서 한 줄, 한 칸 조각은 5글자씩 최대 2줄)
            for (List<Seg> ln : lanes) {
                RemoteViews lane = new RemoteViews(c.getPackageName(), R.layout.widget_calendar_lane);
                int colPos = 0;
                for (Seg g : ln) {
                    for (; colPos < g.s; colPos++) lane.addView(R.id.lane, new RemoteViews(c.getPackageName(), R.layout.widget_gap));
                    int span = g.e - g.s + 1;
                    int layout = span == 1 && g.lines == 2 ? R.layout.widget_bar_1t : BAR[span];
                    RemoteViews bar = new RemoteViews(c.getPackageName(), layout);
                    bar.setTextViewText(R.id.bar, span == 1 ? join(chunk(g.t, PILL_CPL, 2)) : g.t);
                    bar.setTextColor(R.id.bar, dark(g.col) ? Color.WHITE : INK);
                    // 앱과 같은 모양: 긴 막대는 양 끝이 완전히 둥근 알약, 한 칸 2줄 조각은 네 모서리가 둥근 상자
                    paint(bar, R.id.bar, layout == R.layout.widget_bar_1t ? R.drawable.bar_box : R.drawable.bar_pill, g.col);
                    lane.addView(R.id.lane, bar);
                    colPos = g.e + 1;
                }
                for (; colPos < 7; colPos++) lane.addView(R.id.lane, new RemoteViews(c.getPackageName(), R.layout.widget_gap));
                week.addView(R.id.lanes, lane);
            }
            rv.addView(R.id.weeks, week);
        }
    }
}
