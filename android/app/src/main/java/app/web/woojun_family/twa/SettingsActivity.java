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
            } else if ("exact".equals(type)) {
                // 앱이 꺼져 있어도 복약 알람이 '정확한 시각'에 울리게 (안드로이드 12 이상)
                if (Build.VERSION.SDK_INT >= 31) {
                    android.app.AlarmManager am = (android.app.AlarmManager) getSystemService(ALARM_SERVICE);
                    if (am != null && am.canScheduleExactAlarms()) {
                        Toast.makeText(this, "이미 허용돼 있어요 👍", Toast.LENGTH_SHORT).show();
                    } else {
                        Intent x = new Intent(android.provider.Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM, Uri.parse("package:" + getPackageName()));
                        x.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                        startActivity(x);
                        Toast.makeText(this, "‘알람 및 리마인더’를 켜 주세요", Toast.LENGTH_LONG).show();
                    }
                } else {
                    Toast.makeText(this, "이 폰은 따로 허용하지 않아도 돼요 👍", Toast.LENGTH_SHORT).show();
                }
                PhoneAlarms.schedule(this);
            } else if ("alarm".equals(type)) {
                // 앱에서 바로 맞추는 알람 (TV 타이머): 화면 없이 예약만 하고 닫힘
                long t = 0;
                try { t = Long.parseLong(String.valueOf(u.getQueryParameter("t"))); } catch (Exception ignored) {}
                PhoneAlarms.channel(this);
                PhoneAlarms.scheduleOne(this, u.getQueryParameter("id"), t, u.getQueryParameter("ti"), u.getQueryParameter("b"), u.getQueryParameter("q"));
                WidgetData.scheduleBurst(this);
            } else if ("dev".equals(type)) {
                // 가족 소식 배너: 이 폰의 기기 번호(내가 올린 소식은 빼기)와 끄기 설정
                WidgetData.prefs(this).edit().putString("dev", String.valueOf(u.getQueryParameter("d")))
                        .putBoolean("newsOff", "1".equals(u.getQueryParameter("off"))).apply();
                PhoneAlarms.schedulePoll(getApplicationContext());
                finish();
                return;
            } else if ("alarmcancel".equals(type)) {
                PhoneAlarms.cancelOne(this, u.getQueryParameter("id"));
                WidgetData.scheduleBurst(this);
            } else if ("alarmtest".equals(type)) {
                // 1분 뒤 테스트 알람 + 점검 결과를 창으로 보여 줌 (캡처해서 보내기 좋게)
                WidgetData.refresh(this, null);
                String msg = PhoneAlarms.test(this);
                new android.app.AlertDialog.Builder(this, android.R.style.Theme_DeviceDefault_Light_Dialog_Alert)
                        .setTitle("알람 점검").setMessage(msg)
                        .setPositiveButton("확인", (d, w) -> finish())
                        .setOnDismissListener(d -> finish()).show();
                return;
            } else if ("battery".equals(type)) {
                boolean ok = false;
                if (Build.VERSION.SDK_INT >= 23) {
                    android.os.PowerManager pm = (android.os.PowerManager) getSystemService(POWER_SERVICE);
                    ok = pm != null && pm.isIgnoringBatteryOptimizations(getPackageName());
                }
                if (ok) Toast.makeText(this, "이미 ‘제한 없음’이에요 👍", Toast.LENGTH_SHORT).show();
                else {
                    openAppDetails(getPackageName());
                    Toast.makeText(this, "배터리 › ‘제한 없음’(또는 최적화 안 함)으로 바꿔 주세요", Toast.LENGTH_LONG).show();
                }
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
