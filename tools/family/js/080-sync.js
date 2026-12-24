
/* 앱(APK) 새 버전 알림: 앱이 ?apkv=설치된 버전 을 붙여 열어 주면, GitHub에서 마지막으로 성공한 빌드 번호와 비교해
   새 버전이 있으면 [업데이트] 버튼을 보여 줌. 반나절에 한 번만 확인 */
(()=>{const APK='https://github.com/asdfwes-cpu/woo-june-family-app/raw/main/woojun.apk'; /* APK는 GitHub에서 받음 (Firebase 무료 요금제는 APK를 못 올림) · 새 버전 번호는 웹앱의 /apk.json */
 try{const u=new URL(location.href),v=u.searchParams.get('apkv');if(v&&/^\d+$/.test(v)){localStorage.setItem('famApkV',v);u.searchParams.delete('apkv');history.replaceState(null,'',u.pathname+u.search+u.hash)}}catch(e){}
 const mine=Number(localStorage.getItem('famApkV')||0);if(!mine)return; // 웹(브라우저)에서는 안 보임
 const show=latest=>{if(document.querySelector('.apku'))return;const w=document.createElement('div');w.className='apku';
  w.innerHTML=`<div class="apku-t"><b>새 버전이 나왔어요</b><small>업데이트해도 데이터와 위젯은 그대로예요.</small></div><div class="apku-b"><button type="button" class="btn" data-pal="pale" data-later>나중에</button><button type="button" class="btn" data-pal="lav" data-go>업데이트</button></div>`;
  w.querySelector('[data-later]').onclick=()=>{localStorage.setItem('famApkLater',latest+'|'+Date.now());w.remove()};
  w.querySelector('[data-go]').onclick=()=>{w.querySelector('small').textContent='받는 중… 다운로드 알림을 누르고 ‘업데이트’를 눌러 주세요. 지우지 말고 덮어 설치하면 돼요.';location.href=APK};
  document.body.append(w)};
 const check=async()=>{try{const last=JSON.parse(localStorage.getItem('famApkChk')||'{}');let latest=last.v||0;
   if(!last.at||Date.now()-last.at>12*3600e3){const r=await fetch('/apk.json',{cache:'no-store'});
    if(r.ok){const j=await r.json(),n=j&&+j.v;if(n){latest=n;localStorage.setItem('famApkChk',JSON.stringify({v:latest,at:Date.now()}))}}}
   if(latest>mine){const l=String(localStorage.getItem('famApkLater')||'').split('|');if(Number(l[0])===latest&&Date.now()-Number(l[1]||0)<24*3600e3)return;show(latest)}}catch(e){}};
 setTimeout(check,4000)})();
