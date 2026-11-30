package app.web.woojun_family.twa;

import android.os.Bundle;

import com.google.androidbrowserhelper.trusted.LauncherActivity;

/** 앱 시작: 웹앱을 전체 화면으로 열고, 홈 화면 위젯도 새로고침 */
public class MainActivity extends LauncherActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        WidgetData.refresh(getApplicationContext(), null);
    }
}
