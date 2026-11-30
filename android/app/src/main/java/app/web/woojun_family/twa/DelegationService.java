package app.web.woojun_family.twa;

import com.google.androidbrowserhelper.locationdelegation.LocationDelegationExtraCommandHandler;

/** 웹앱의 알림을 우리가족AI비서 이름으로 띄우고, 위치(날씨) 권한을 앱이 대신 요청 */
public class DelegationService extends com.google.androidbrowserhelper.trusted.DelegationService {
    @Override
    public void onCreate() {
        super.onCreate();
        registerExtraCommandHandler(new LocationDelegationExtraCommandHandler());
    }
}
