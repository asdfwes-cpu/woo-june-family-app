package app.web.woojun_family.twa;

import android.Manifest;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.Settings;
import android.widget.Toast;

import com.google.androidbrowserhelper.trusted.TwaProviderPicker;

/** 앱 권한 설정 화면의 '허용하러 가기' 버튼 → woojunwidget://settings?type=notif|browser|app */
public class SettingsActivity extends Activity {
    private static final int REQ_NOTIF = 7;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        Uri u = getIntent() == null ? null : getIntent().getData();
        String type = u == null ? "app" : String.valueOf(u.getQueryParameter("type"));
        try {
            if ("notif".equals(type)) {
                if (Build.VERSION.SDK_INT >= 33
                        && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
                    boolean asked = getSharedPreferences("perm", MODE_PRIVATE).getBoolean("notifAsked", false);
                    if (!asked || shouldShowRequestPermissionRationale(Manifest.permission.POST_NOTIFICATIONS)) {
                        getSharedPreferences("perm", MODE_PRIVATE).edit().putBoolean("notifAsked", true).apply();
                        requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, REQ_NOTIF);
                        return; // 결과는 onRequestPermissionsResult
                    }
                }
                openNotificationSettings();
            } else if ("alpha".equals(type)) {
                // 앱 설정 › 위젯 투명도 (이 폰의 위젯에만 적용)
                int pct = 100;
                try { pct = Integer.parseInt(String.valueOf(u.getQueryParameter("a"))); } catch (Exception ignored) {}
                pct = Math.max(30, Math.min(100, pct));
                WidgetData.prefs(this).edit().putInt("alphaPct", pct).apply();
                WidgetData.updateAll(this);
                Toast.makeText(this, "위젯 바탕을 " + pct + "%로 바꿨어요", Toast.LENGTH_SHORT).show();
            } else if ("site".equals(type)) {
                // 일반 Chrome 탭으로 이 앱 주소를 엶 → 주소창 왼쪽 아이콘 › 권한에서 마이크·카메라 허용
                String url = u.getQueryParameter("u");
                if (url == null || !url.startsWith("https://")) url = "https://woojun-family.web.app/?perm=check";
                String pkg = null;
                try { pkg = TwaProviderPicker.pickProvider(getPackageManager()).provider; } catch (Exception ignored) {}
                Intent v = new Intent(Intent.ACTION_VIEW, Uri.parse(url));
                v.setPackage(pkg == null ? "com.android.chrome" : pkg);
                v.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                try { startActivity(v); }
                catch (Exception e) { v.setPackage(null); startActivity(v); }
            } else if ("browser".equals(type)) {
                String pkg = null;
                try { pkg = TwaProviderPicker.pickProvider(getPackageManager()).provider; } catch (Exception ignored) {}
                openAppDetails(pkg == null ? "com.android.chrome" : pkg);
                Toast.makeText(this, "권한 › 마이크·카메라를 ‘허용’으로 바꿔 주세요", Toast.LENGTH_LONG).show();
            } else {
                openAppDetails(getPackageName());
                Toast.makeText(this, "권한 › 위치를 ‘허용’으로 바꿔 주세요", Toast.LENGTH_LONG).show();
            }
        } catch (Exception e) {
            openAppDetails(getPackageName());
        }
        finish();
    }

    @Override
    public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] results) {
        super.onRequestPermissionsResult(requestCode, permissions, results);
        boolean ok = results.length > 0 && results[0] == PackageManager.PERMISSION_GRANTED;
        if (ok) Toast.makeText(this, "알림이 허용됐어요. 권한 설정에서 앱 푸시 알림을 다시 체크해 주세요.", Toast.LENGTH_LONG).show();
        else openNotificationSettings();
        finish();
    }

    private void openNotificationSettings() {
        Intent i;
        if (Build.VERSION.SDK_INT >= 26) {
            i = new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS);
            i.putExtra(Settings.EXTRA_APP_PACKAGE, getPackageName());
        } else {
            i = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.fromParts("package", getPackageName(), null));
        }
        i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        startActivity(i);
        Toast.makeText(this, "알림을 ‘허용’으로 바꿔 주세요", Toast.LENGTH_LONG).show();
    }

    private void openAppDetails(String pkg) {
        Intent i = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.fromParts("package", pkg, null));
        i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        startActivity(i);
    }
}
