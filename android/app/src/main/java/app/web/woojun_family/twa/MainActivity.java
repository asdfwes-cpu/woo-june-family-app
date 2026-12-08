package app.web.woojun_family.twa;

import android.net.Uri;
import android.os.Build;
import android.os.Bundle;

import com.google.androidbrowserhelper.trusted.LauncherActivity;

/** 앱 시작: 웹앱을 전체 화면으로 열고, 홈 화면 위젯도 새로고침.
 *  주소에 ?apkv=설치된 버전 을 붙여서, 웹앱이 '새 버전이 있어요'를 알려 줄 수 있게 함 */
public class MainActivity extends LauncherActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        WidgetData.refresh(getApplicationContext(), null);
        WidgetData.scheduleBurst(getApplicationContext()); // 앱에서 바꾼 내용이 위젯에 금방 반영되게
        PhoneAlarms.channel(getApplicationContext());
        PhoneAlarms.schedule(getApplicationContext()); // 저장된 알람 목록으로 바로 예약
    }

    @Override
    protected Uri getLaunchingUrl() {
        Uri u = super.getLaunchingUrl();
        try {
            long code;
            android.content.pm.PackageInfo pi = getPackageManager().getPackageInfo(getPackageName(), 0);
            code = Build.VERSION.SDK_INT >= 28 ? pi.getLongVersionCode() : pi.versionCode;
            if (u != null && u.getQueryParameter("apkv") == null)
                u = u.buildUpon().appendQueryParameter("apkv", String.valueOf(code)).build();
        } catch (Exception ignored) {}
        return u;
    }
}
