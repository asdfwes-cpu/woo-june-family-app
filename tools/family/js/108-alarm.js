
/* ===== 안드로이드 앱에 바로 알람 맞추기 (TV 타이머처럼 지금 시작하는 알람: 서버를 기다리지 않음) ===== */
(function(){
 const go=(type,q)=>{if(!localStorage.getItem('famApkV'))return;try{const p=Object.entries(q).map(([k,v])=>k+'='+encodeURIComponent(v)).join('&');location.href=`intent://settings?type=${type}&${p}#Intent;scheme=woojunwidget;package=app.web.woojun_family.twa;end`}catch(e){}};
 window.famNativeAlarm=(id,t,ti,b,q)=>{if(t>Date.now())go('alarm',{id,t:Math.round(t),ti,b,q:q||''})};
 window.famNativeCancel=id=>go('alarmcancel',{id});
 /* 가족 소식 배너: 폰(APK)이 내 기기에서 올린 소식은 빼도록 기기 번호를 한 번 알려 줌 */
 setTimeout(()=>{try{const d=localStorage.getItem('famDevId'),r=localStorage.getItem('famMyRole')||'',sig=d+'|'+r+'|'+(localStorage.getItem('famPopOff')||'');if(d&&localStorage.getItem('famApkV')&&localStorage.getItem('famDevSent')!==sig&&document.visibilityState==='visible'){localStorage.setItem('famDevSent',sig);go('dev',{d,off:localStorage.getItem('famPopOff')==='1'?'1':'0'})}}catch(e){}},6000);
})();
