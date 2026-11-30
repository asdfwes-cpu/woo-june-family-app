package app.web.woojun_family.twa;

import android.app.Activity;
import android.net.Uri;
import android.os.Bundle;
import android.widget.Toast;

/** 앱 설정의 '홈 화면 위젯 연결' 버튼 → woojunwidget://link?s=서버&f=가족&k=열쇠 */
public class LinkActivity extends Activity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        Uri u = getIntent() == null ? null : getIntent().getData();
        boolean ok = false;
        if (u != null) {
            String s = u.getQueryParameter("s"), f = u.getQueryParameter("f"), k = u.getQueryParameter("k");
            if (s != null && s.startsWith("https://") && f != null && f.matches("[A-Za-z0-9]{6,40}")
                    && k != null && k.matches("[a-z0-9]{12,40}")) {
                WidgetData.saveLink(this, s, f, k);
                WidgetData.refresh(getApplicationContext(), null);
                ok = true;
            }
        }
        Toast.makeText(this, ok ? "홈 화면 위젯이 연결됐어요. 홈 화면을 길게 눌러 위젯을 추가해 보세요."
                : "위젯 연결 정보가 올바르지 않아요. 앱에서 다시 눌러 주세요.", Toast.LENGTH_LONG).show();
        finish();
    }
}
