package app.web.woojun_family.twa;

import android.app.Activity;
import android.appwidget.AppWidgetManager;
import android.content.Intent;
import android.graphics.Color;
import android.graphics.drawable.GradientDrawable;
import android.os.Bundle;
import android.util.TypedValue;
import android.view.Gravity;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.SeekBar;
import android.widget.TextView;

/** 위젯을 꾹 눌러 '설정' → 바탕 진하기(30~100%). 이 폰의 위젯 3개에 같이 적용 */
public class WidgetConfigActivity extends Activity {
    static final int MIN = 30;
    private int widgetId = AppWidgetManager.INVALID_APPWIDGET_ID;
    private int pct;

    private int dp(float v) {
        return Math.round(TypedValue.applyDimension(TypedValue.COMPLEX_UNIT_DIP, v, getResources().getDisplayMetrics()));
    }

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        Intent in = getIntent();
        if (in != null && in.getExtras() != null)
            widgetId = in.getExtras().getInt(AppWidgetManager.EXTRA_APPWIDGET_ID, AppWidgetManager.INVALID_APPWIDGET_ID);
        // 취소해도 위젯이 지워지지 않게 처음부터 OK
        setResult(RESULT_OK, new Intent().putExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, widgetId));

        pct = Math.max(MIN, Math.min(100, WidgetData.prefs(this).getInt("alphaPct", 100)));
        int ink = Color.parseColor("#5D4A78");

        LinearLayout box = new LinearLayout(this);
        box.setOrientation(LinearLayout.VERTICAL);
        box.setPadding(dp(22), dp(20), dp(22), dp(16));
        GradientDrawable bg = new GradientDrawable(GradientDrawable.Orientation.TL_BR,
                new int[]{Color.parseColor("#FFFDFE"), Color.parseColor("#F5EDFB")});
        bg.setCornerRadius(dp(22));
        box.setBackground(bg);

        TextView title = new TextView(this);
        title.setText("위젯 바탕 진하기");
        title.setTextColor(ink);
        title.setTextSize(TypedValue.COMPLEX_UNIT_DIP, 17);
        title.setTypeface(null, android.graphics.Typeface.BOLD);
        box.addView(title);

        TextView val = new TextView(this);
        val.setTextColor(Color.parseColor("#7560A5"));
        val.setTextSize(TypedValue.COMPLEX_UNIT_DIP, 15);
        val.setPadding(0, dp(10), 0, 0);
        val.setText(pct + "%");
        box.addView(val);

        SeekBar bar = new SeekBar(this);
        bar.setMax((100 - MIN) / 10);
        bar.setProgress((pct - MIN) / 10);
        bar.setPadding(dp(4), dp(8), dp(4), dp(8));
        try {
            android.content.res.ColorStateList lav = android.content.res.ColorStateList.valueOf(Color.parseColor("#A98BF0"));
            bar.setProgressTintList(lav);
            bar.setThumbTintList(lav);
        } catch (Exception ignored) {}
        bar.setOnSeekBarChangeListener(new SeekBar.OnSeekBarChangeListener() {
            @Override public void onProgressChanged(SeekBar s, int p, boolean u) {
                pct = MIN + p * 10;
                val.setText(pct + "%");
                WidgetData.prefs(WidgetConfigActivity.this).edit().putInt("alphaPct", pct).apply();
                WidgetData.updateAll(WidgetConfigActivity.this); // 바로 뒤의 위젯에 적용
            }
            @Override public void onStartTrackingTouch(SeekBar s) {}
            @Override public void onStopTrackingTouch(SeekBar s) {}
        });
        box.addView(bar);

        TextView hint = new TextView(this);
        hint.setText("이 폰의 캘린더·등원복·음성 위젯에 같이 적용돼요.");
        hint.setTextColor(Color.parseColor("#9A8DB0"));
        hint.setTextSize(TypedValue.COMPLEX_UNIT_DIP, 12);
        box.addView(hint);

        Button ok = new Button(this);
        ok.setText("완료");
        ok.setAllCaps(false);
        ok.setTextColor(ink);
        ok.setTextSize(TypedValue.COMPLEX_UNIT_DIP, 15);
        GradientDrawable bb = new GradientDrawable(GradientDrawable.Orientation.TL_BR,
                new int[]{Color.parseColor("#F3EDFD"), Color.parseColor("#DCCDF6")});
        bb.setCornerRadius(dp(16));
        ok.setBackground(bb);
        ok.setStateListAnimator(null);
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, dp(46));
        lp.topMargin = dp(16);
        ok.setOnClickListener(v -> finish());
        box.addView(ok, lp);

        LinearLayout root = new LinearLayout(this);
        root.setGravity(Gravity.CENTER);
        root.setPadding(dp(8), dp(8), dp(8), dp(8));
        root.addView(box, new LinearLayout.LayoutParams(dp(300), LinearLayout.LayoutParams.WRAP_CONTENT));
        setContentView(root);
        getWindow().setBackgroundDrawable(new android.graphics.drawable.ColorDrawable(Color.TRANSPARENT));
    }
}
