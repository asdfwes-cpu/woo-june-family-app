package app.web.woojun_family.village;

import android.net.Uri;
import android.os.Build;

import com.google.androidbrowserhelper.trusted.LauncherActivity;

/** 빌리지 앱 시작: 주소에 ?apkv=설치된 버전 을 붙여서, 웹앱이 '새 버전이 나왔어요'를 알려 줄 수 있게 함 */
public class MainActivity extends LauncherActivity {
    @Override
    protected Uri getLaunchingUrl() {
        Uri u = super.getLaunchingUrl();
        try {
            android.content.pm.PackageInfo pi = getPackageManager().getPackageInfo(getPackageName(), 0);
            long code = Build.VERSION.SDK_INT >= 28 ? pi.getLongVersionCode() : pi.versionCode;
            if (u != null && u.getQueryParameter("apkv") == null)
                u = u.buildUpon().appendQueryParameter("apkv", String.valueOf(code)).build();
        } catch (Exception ignored) {}
        return u;
    }
}
