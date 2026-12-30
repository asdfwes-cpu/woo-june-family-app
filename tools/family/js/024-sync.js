
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAuth, GoogleAuthProvider, signInWithRedirect, getRedirectResult, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import { getFirestore, doc, getDoc, setDoc, onSnapshot, runTransaction, serverTimestamp, deleteField } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const firebaseConfig = {
 apiKey: "AIzaSyAvaLs4HSPHsGC0l0kznUvtrDPv1R-OAKI",
 authDomain: "woojun-family.web.app",
 projectId: "woojun-family",
 storageBucket: "woojun-family.firebasestorage.app",
 messagingSenderId: "560187063878",
 appId: "1:560187063878:web:6532c81cec288f63319447",
 measurementId: "G-TXYS66NP6V"
};
const app=initializeApp(firebaseConfig), auth=getAuth(app), db=getFirestore(app);
const $=id=>document.getElementById(id);
const INTERNAL=new Set(['family_cloudFamilyId','family_inviteCode','family_lastCloudUpdate','family_homeOrder','family_homePages','family_babyWidget']);
let user=null, familyId=localStorage.getItem('family_cloudFamilyId')||'', stop=null, applying=false, timer=null, firstSnapshot=true, pushing=false, cloudData={}, cloudActs=[];
const DEV=localStorage.getItem('famDevId')||(()=>{const d=Math.random().toString(36).slice(2,10);localStorage.setItem('famDevId',d);return d})(),CHG=new Set();
const status=(s,color='#8d849d')=>{const e=$('syncStatus');if(e){e.textContent=s;e.style.color=color}};
const sameData=(a,b)=>{a=a||{};b=b||{};const ka=Object.keys(a),kb=Object.keys(b);return ka.length===kb.length&&ka.every(k=>k in b&&String(a[k])===String(b[k]))};
const safeReload=()=>{const n=+(sessionStorage.getItem('famSyncReload')||0),t=+(sessionStorage.getItem('famSyncReloadAt')||0);if(Date.now()-t<15000&&n>=1)return;sessionStorage.setItem('famSyncReload',Date.now()-t<15000?n+1:1);sessionStorage.setItem('famSyncReloadAt',Date.now());setTimeout(()=>location.reload(),250)};
const notice=s=>{const e=$('syncNotice');if(e)e.textContent=s};
const CAL='family_calendarEntries',PK=new Set([CAL,'family_diary']),isPriv=x=>x&&x.visibility==='private',arr=v=>{try{const a=JSON.parse(v||'[]');return Array.isArray(a)?a:[]}catch(e){return []}};
function localData(){const out={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith('family_')&&!INTERNAL.has(k)&&!['family_studyState','family_studyLevels'].includes(k)){out[k]=PK.has(k)?JSON.stringify(arr(localStorage.getItem(k)).filter(x=>!isPriv(x))):localStorage.getItem(k)}}return out}
function applyData(data){applying=true;try{const MINE={};PK.forEach(k=>MINE[k]=arr(localStorage.getItem(k)).filter(isPriv));const mine=MINE[CAL];for(let i=localStorage.length-1;i>=0;i--){const k=localStorage.key(i);if(k&&k.startsWith('family_')&&!INTERNAL.has(k)&&!(k in (data||{})))localStorage.removeItem(k)}for(const [k,v] of Object.entries(data||{})){if(k.startsWith('family_')&&!INTERNAL.has(k)&&!['family_studyState','family_studyLevels'].includes(k))localStorage.setItem(k,PK.has(k)?JSON.stringify(arr(v).filter(x=>!isPriv(x)).concat(MINE[k])):String(v))}PK.forEach(k=>{if(MINE[k].length&&!(k in (data||{})))localStorage.setItem(k,JSON.stringify(MINE[k]))})}finally{applying=false}}
window.famDiaryPhotoPut=async(id,d)=>{if(!user||!familyId)return false;await setDoc(doc(db,'families',familyId,'shared','dp_'+id),{d,at:Date.now(),by:user.uid});return true};window.famDiaryPhotoGet=async id=>{if(!user||!familyId)return '';try{const x=await getDoc(doc(db,'families',familyId,'shared','dp_'+id));return x.exists()?(x.data().d||''):''}catch(e){return ''}};window.famDiaryPhotoDel=id=>{if(!user||!familyId)return;setDoc(doc(db,'families',familyId,'shared','dp_'+id),{d:'',at:Date.now()}).catch(()=>{})};
function showAuth(){setTimeout(createVis,0);const signed=!!user;$('syncGoogleLogin').style.display=signed?'none':'block';$('syncFamilyActions').style.display=signed?'block':'none';$('syncUser').textContent=signed?(user.email||user.displayName||'Google 계정 로그인됨'):'로그인하지 않았어요.';const code=localStorage.getItem('family_inviteCode')||'';if(code){$('syncFamilyInfo').textContent='초대 코드: '+code+' · 가족에게 공유하세요.';$('syncShareInvite').style.display='block'}else if(familyId){$('syncFamilyInfo').textContent='가족 공간에 연결되어 있습니다.';$('syncShareInvite').style.display='none'}else{$('syncFamilyInfo').textContent='가족 공간을 만들거나 초대 코드로 참여하세요.';$('syncShareInvite').style.display='none'}}

/* 덮어쓰기 막기: 아직 서버에 못 올린 내 변경(PEND)은, 다른 기기 변경이 먼저 와도 지우지 않고 합쳐요 (기록 id 단위 3-way 합치기) */
const PEND=new Set((()=>{try{return JSON.parse(localStorage.getItem('famSyncPend')||'[]')}catch(e){return []}})());
const pendSave=()=>{try{localStorage.setItem('famSyncPend',JSON.stringify([...PEND]))}catch(e){}};
const JP=s=>{if(s==null)return undefined;try{return JSON.parse(s)}catch(e){return undefined}};
function m3(b,l,r){const S=JSON.stringify;if(S(l)===S(r))return l;if(b!==undefined&&S(l)===S(b))return r;if(b!==undefined&&S(r)===S(b))return l;
 const idOf=x=>x&&typeof x==='object'&&x.id!=null&&x.id!==''?String(x.id):null;
 if(Array.isArray(l)&&Array.isArray(r)){if(l.length&&r.length&&l.every(idOf)&&r.every(idOf)){const B=new Map((Array.isArray(b)?b:[]).filter(idOf).map(x=>[idOf(x),x])),L=new Map(l.map(x=>[idOf(x),x])),R=new Map(r.map(x=>[idOf(x),x])),out=[];
   r.forEach(x=>{const id=idOf(x);if(L.has(id))out.push(m3(B.get(id),L.get(id),x));else if(B.has(id)){if(S(x)!==S(B.get(id)))out.push(x)}else out.push(x)});
   l.forEach(x=>{const id=idOf(x);if(R.has(id))return;if(B.has(id)){if(S(x)!==S(B.get(id)))out.push(x)}else out.push(x)});return out}
  return l}
 if(l&&r&&typeof l==='object'&&typeof r==='object'&&!Array.isArray(l)&&!Array.isArray(r)){const bb=b&&typeof b==='object'&&!Array.isArray(b)?b:{},out={};new Set([...Object.keys(r),...Object.keys(l)]).forEach(k=>{const iL=k in l,iR=k in r,iB=k in bb;if(iL&&iR)out[k]=m3(bb[k],l[k],r[k]);else if(iL){if(!(iB&&S(l[k])===S(bb[k])))out[k]=l[k]}else{if(!(iB&&S(r[k])===S(bb[k])))out[k]=r[k]}});return out}
 return l}
function mergePending(base,cloud,local){if(!PEND.size)return cloud;let out=null;PEND.forEach(k=>{if(!(k in local))return;const lv=local[k],rv=cloud[k];if(lv===rv)return;let v=lv;if(rv!==undefined){const L=JP(lv),R=JP(rv);if(L!==undefined&&R!==undefined){try{v=JSON.stringify(m3(base?JP(base[k]):undefined,L,R))}catch(e){v=lv}}}if(v!==rv){out=out||{...cloud};out[k]=v}});return out||cloud}
window.famSyncMerge3=m3;
/* 올리기: 내 기기 전체로 서버를 덮어쓰지 않는다. 서버의 지금 내용을 읽고, 내가 바꾼 것(PEND)만 합쳐서 한 번에 쓴다(트랜잭션).
   예전에는 오래 안 연 기기가 옛 기록 전체를 올려서, 다른 기기에서 적은 기록이 사라질 수 있었다 */
let retryT=null;const retryPush=ms=>{clearTimeout(retryT);retryT=setTimeout(push,ms)};
function mergeUp(base,cloud,local,keys){const out={...cloud};for(const k of ['family_studyState','family_studyLevels'])delete out[k];
 keys.forEach(k=>{const has=k in local,bv=base?base[k]:undefined,rv=cloud[k];if(!has){/* 내가 지운 것: 그사이 남이 고쳤으면 남긴다 */if(rv!==undefined&&base&&bv===rv)delete out[k];return}
  const lv=local[k];if(rv===undefined||lv===rv){out[k]=lv;return}const L=JP(lv),R=JP(rv);if(L===undefined||R===undefined){out[k]=lv;return}try{out[k]=JSON.stringify(m3(JP(bv),L,R))}catch(e){out[k]=lv}});
 return out}
window.famSyncUp=mergeUp;
async function push(){if(!user||!familyId)return;if(applying||pushing||firstSnapshot){clearTimeout(timer);timer=setTimeout(push,700);return}
 const sent=[...PEND].filter(k=>k.startsWith('family_')&&!INTERNAL.has(k));if(!sent.length)return;pushing=true;
 const ref=doc(db,'families',familyId,'shared','state');
 try{const local=localData(),base=cloudData,chg=[...CHG];
  let data=null,acts=cloudActs,items=[];window.__famUid=user.uid;
  await runTransaction(db,async tx=>{const s=await tx.get(ref),d=s.exists()?s.data():{},cloud=d.data||{};data=s.exists()?mergeUp(base,cloud,local,sent):local;
   if(new Blob([JSON.stringify(data)]).size>850000){const e=new Error('size');e.code='fam-size';throw e}
   items=window.famActDiff&&Object.keys(cloud).length?window.famActDiff(chg,cloud,data):[];const ca=Array.isArray(d.acts)?d.acts:[];
   acts=items.length?[{dev:DEV,uid:user.uid,role:localStorage.getItem('famMyRole')||'',items,at:Date.now()},...ca].slice(0,20):ca;
   tx.set(ref,{data,acts,updatedAt:serverTimestamp(),updatedBy:user.uid})});
  chg.forEach(k=>CHG.delete(k));cloudData=data;cloudActs=acts;
  /* 올리는 사이 또 바뀐 것은 남겨 두고, 합쳐진 다른 기기 기록은 이 기기에도 넣는다 */
  const now=localData(),next={...data};let again=false;
  new Set([...sent,...Object.keys(now),...Object.keys(local)]).forEach(k=>{if(now[k]===local[k]){PEND.delete(k);return}if(now[k]===data[k]){PEND.delete(k);return}again=true;PEND.add(k);if(!(k in now)){delete next[k];return}const L=JP(now[k]),R=JP(data[k]);try{next[k]=L!==undefined&&R!==undefined?JSON.stringify(m3(JP(local[k]),L,R)):now[k]}catch(e){next[k]=now[k]}});
  pendSave();if(!sameData(now,next)){applyData(next);if(!again)safeReload()}
  if(again){clearTimeout(timer);timer=setTimeout(push,800)}
  if(items.some(it=>it.v==='add'&&['calendarEntries','shopping','tasks'].includes(it.k))){setDoc(doc(db,'families',familyId,'shared','push'),{nextAt:0},{merge:true}).catch(e=>console.error(e));if(localStorage.getItem('famWidgetKey'))setTimeout(()=>widgetPush(),300)}/* 가족 소식 배너: 서버가 1분 안에 다른 가족 폰으로 보냄 */
  status('동기화 완료','#32845b');notice('가족 기기와 동기화되고 있습니다.')}
 catch(e){if(e.code==='fam-size'){notice('저장 데이터가 너무 커서 자동 동기화할 수 없습니다.');status('데이터 용량 초과','#bd5555');return}
  console.error(e);const net=navigator.onLine===false||/unavailable|offline|network|deadline|aborted/i.test((e.code||'')+' '+(e.message||''));
  if(net){status('인터넷 연결을 기다리는 중','#a9791d');notice('기록은 이 기기에 저장돼 있어요. 인터넷이 연결되면 자동으로 올려요.')}else{status('동기화 오류','#bd5555');notice('저장 실패: '+(e.code||e.message)+' · Firestore 규칙을 확인해야 합니다.')}
  retryPush(net?15000:60000)}
 finally{pushing=false}}
addEventListener('online',()=>{if(PEND.size)retryPush(1000)});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&PEND.size)retryPush(1500)});
function queuePush(e){if(applying)return;if(e&&e.detail&&e.detail.key){PEND.add(e.detail.key);pendSave()}if(!user||!familyId)return;if(e&&e.detail&&e.detail.key)CHG.add(e.detail.key);clearTimeout(timer);timer=setTimeout(push,800)}
function listen(){if(stop)stop();createVis();if(!user||!familyId)return;window.__famUid=user.uid;try{caches.open('fam-me').then(c=>c.put('/__me',new Response(JSON.stringify({uid:user.uid,role:localStorage.getItem('famMyRole')||''}),{headers:{'content-type':'application/json'}})))}catch(e){}setTimeout(()=>pushReg(false),2500);setTimeout(()=>{peopleSave(false);peopleLoad()},3500);setTimeout(()=>widgetCheck(),5000);firstSnapshot=true;stop=onSnapshot(doc(db,'families',familyId,'shared','state'),async snap=>{if(!snap.exists()){notice('가족 공간의 첫 데이터 백업을 준비하고 있어요.');firstSnapshot=false;Object.keys(localData()).forEach(k=>PEND.add(k));await push();return}const cloud=snap.data().data||{};const prevCloud=cloudData;cloudData=cloud;cloudActs=Array.isArray(snap.data().acts)?snap.data().acts:[];if(window.famActRecv)window.famActRecv(cloudActs,DEV);if(firstSnapshot){firstSnapshot=false;const local=localData();const before={...local};const merged={...cloud};let changed=false;for(const k of ['family_studyState','family_studyLevels']){if(k in merged)delete merged[k]}for(const [k,v] of Object.entries(local)){if(!(k in merged)){merged[k]=v;PEND.add(k);changed=true}}{const mg=mergePending(null,merged,local);if(mg!==merged){Object.assign(merged,mg);changed=true}}applyData(merged);pendSave();if(changed||PEND.size)await push();if(Object.keys(merged).length)status('가족 데이터 연결됨','#32845b');notice('가족 데이터가 이 기기에 반영됐어요.');if(!sameData(before,localData()))safeReload();return}const before=localData();const mg=mergePending(prevCloud,cloud,before);applyData(mg);if(mg!==cloud){clearTimeout(timer);timer=setTimeout(push,500)}status('실시간 동기화 중','#32845b');if(!sameData(before,localData())&&snap.data().updatedBy!==user.uid)safeReload();},e=>{console.error(e);status('연결 오류','#bd5555');notice('Firestore 권한 오류: Firebase 규칙 게시가 필요합니다.');})}
async function createFamily(){if(!user)return;const id=crypto.randomUUID().replaceAll('-','').slice(0,20);const bytes=crypto.getRandomValues(new Uint8Array(4));const code=Array.from(bytes).map(x=>x.toString(16).padStart(2,'0')).join('').toUpperCase();try{const data=localData();await runTransaction(db,async tx=>{tx.set(doc(db,'families',id),{createdBy:user.uid,createdAt:serverTimestamp()});tx.set(doc(db,'families',id,'members',user.uid),{uid:user.uid,email:user.email||'',role:'owner',joinedAt:serverTimestamp()});tx.set(doc(db,'familyInvites',code),{familyId:id,createdBy:user.uid,createdAt:serverTimestamp()});tx.set(doc(db,'families',id,'shared','state'),{data,updatedAt:serverTimestamp(),updatedBy:user.uid})});familyId=id;localStorage.setItem('family_cloudFamilyId',id);localStorage.setItem('family_inviteCode',code);$('syncFamilyInfo').textContent='초대 코드: '+code+' · 가족에게 공유하세요.';$('syncShareInvite').style.display='block';listen();status('가족 공간 생성 완료','#32845b');notice('기존 기록을 가족 공간에 백업했어요. 초대 코드를 공유하세요.')}catch(e){console.error(e);alert('가족 공간 생성 실패: '+(e.code||e.message)+'\nFirestore 보안 규칙 게시 여부를 확인해 주세요.')}}
/* 가족 참여: 이미 들어와 있는 계정(폰과 같은 계정)이면 다시 가입하지 않고 바로 연결한다. 안 될 때는 까닭을 알려 준다 */
let joining=false;async function joinFamily(){if(joining)return;const code=$('syncInviteInput').value.toUpperCase().replace(/[^0-9A-F]/g,'');
 if(!user){if(/^[0-9A-F]{8}$/.test(code))localStorage.setItem('famPendingInvite',code);notice('먼저 위의 Google 로그인을 눌러 주세요. 초대 코드는 적어 둘게요.');return}
 if(!/^[0-9A-F]{8}$/.test(code)){notice('초대 코드 8자리를 입력해 주세요.');return}
 joining=true;status('가족 공간에 연결하는 중…');let step='초대 코드 확인';const T=p=>Promise.race([p,new Promise((_,no)=>setTimeout(()=>no({code:'timeout'}),15000))]);
 try{const inv=await T(getDoc(doc(db,'familyInvites',code)));if(!inv.exists())throw{code:'no-invite'};const id=inv.data().familyId;let mine=false;
  step='가족 확인';try{mine=(await T(getDoc(doc(db,'families',id,'shared','state')))).exists()}catch(e){if(e.code!=='permission-denied')throw e}
  if(!mine){step='가족 등록';await T(setDoc(doc(db,'families',id,'members',user.uid),{uid:user.uid,email:user.email||'',role:'member',inviteCode:code,joinedAt:serverTimestamp()}))}
  familyId=id;localStorage.setItem('family_cloudFamilyId',id);localStorage.setItem('family_inviteCode',code);localStorage.removeItem('famPendingInvite');$('syncFamilyInfo').textContent='가족 공간에 참여했습니다.';$('syncShareInvite').style.display='none';listen();status('가족 공간 참여 완료','#32845b');notice('가족 기록을 불러오고 있어요. 이 기기에만 있던 기록도 그대로 남아요.')}
 catch(e){console.error(e);const c=e.code||e.message||'오류',m={'no-invite':'이 초대 코드로 된 가족을 찾지 못했어요. 0과 O, 1과 I를 다시 봐 주세요.','timeout':'서버가 답하지 않아요. 인터넷을 확인하고, 광고 차단 프로그램이 있으면 이 앱에서만 꺼 주세요.','unavailable':'인터넷에 연결되지 않았어요. 연결한 뒤 다시 눌러 주세요.','permission-denied':'서버가 이 계정을 받아 주지 않았어요. 폰에서 쓰는 Google 계정과 같은지 확인해 주세요.'}[c]||'가족 공간에 연결하지 못했어요.';status('참여하지 못했어요','#b0506f');notice(m+' ('+step+' · '+c+')')}
 finally{joining=false}}
(()=>{try{const q=new URLSearchParams(location.search).get('invite');if(q&&/^[0-9A-Fa-f]{8}$/.test(q)){localStorage.setItem('famPendingInvite',q.toUpperCase());history.replaceState(null,'',location.pathname+location.hash)}const p=localStorage.getItem('famPendingInvite');if(p&&!familyId){const i=$('syncInviteInput');if(i)i.value=p;notice('초대 코드 '+p+'가 입력돼 있어요. Google 로그인 후 「참여」를 눌러 주세요.')}else if(familyId)localStorage.removeItem('famPendingInvite')}catch(e){}})();
$('syncGoogleLogin').onclick=()=>signInWithRedirect(auth,new GoogleAuthProvider());
$('syncCreateFamily').onclick=createFamily;$('syncJoinFamily').onclick=joinFamily;
$('syncShareInvite').onclick=async()=>{const code=localStorage.getItem('family_inviteCode')||'';if(!code){alert('공유할 초대 코드가 없습니다.');return}const profile=(()=>{try{return JSON.parse(localStorage.getItem('family_profileSettings')||'{}')}catch(e){return {}}})();const familyName=String(profile.familyName||'우리').trim();const apk='https://github.com/asdfwes-cpu/woo-june-family-app/raw/main/woojun.apk';const text=familyName+' 가족 앱에 초대해요!\n\n① 앱 받기 (안드로이드)\n'+apk+'\n링크를 눌러 받은 파일을 설치해 주세요.\n「출처를 알 수 없는 앱」 화면이 나오면 허용을 켜 주세요.\n\n② 가족 연결\n앱 › 설정 › Google로 로그인 › 아래 초대 코드 입력 › 「참여」\n\n초대 코드: '+code;try{if(navigator.share){await navigator.share({title:familyName+' 가족 앱 초대',text})}else{await navigator.clipboard.writeText(text);alert('초대 코드가 복사됐어요.')}}catch(e){if(e.name!=='AbortError'){try{await navigator.clipboard.writeText(text);alert('초대 코드가 복사됐어요.')}catch{alert(text)}}}};
$('syncQrInvite').onclick=()=>{const code=localStorage.getItem('family_inviteCode')||'';const apk='https://github.com/asdfwes-cpu/woo-june-family-app/raw/main/woojun.apk';const img='https://api.qrserver.com/v1/create-qr-code/?size=480x480&margin=12&data='+encodeURIComponent(apk);const w=document.createElement('div');w.className='fvc-wrap';w.innerHTML=`<div class="fvc-card qr-card" role="dialog" aria-label="앱 다운로드 QR" style="text-align:center"><div class="qr-tabs"><button type="button" class="qr-tab on" data-m="app">앱만 보내기</button><button type="button" class="qr-tab" data-m="fam"${code?'':' disabled'}>가족 초대</button></div><div class="fvc-title" style="margin-top:10px">카메라로 찍으면 앱을 받아요</div><img src="${img}" alt="앱 다운로드 QR 코드" style="width:210px;height:210px;max-width:66vw;max-height:66vw;margin:8px auto 6px;display:block;border-radius:12px;background:#fff"><div class="qr-app" style="font-size:12px;color:#8d849d;line-height:1.5">가족 코드 없이 앱만 설치돼요.<br>우리 가족 데이터와 연결되지 않아요.</div><div class="qr-fam" hidden><div style="font-size:12px;color:#8d849d;line-height:1.5">설치 후 앱 › 설정 › Google로 로그인 ›<br>아래 코드를 넣고 「참여」</div><div style="margin:8px 0 2px;font-size:24px;font-weight:800;letter-spacing:3px;color:#7a5fb0">${code}</div></div><div class="fvc-act"><button type="button" class="fb-secondary" data-share>링크 보내기</button><button type="button" class="fb-primary" data-x>닫기</button></div></div>`;const setM=m=>{w.querySelectorAll('.qr-tab').forEach(b=>b.classList.toggle('on',b.dataset.m===m));w.querySelector('.qr-app').hidden=m!=='app';w.querySelector('.qr-fam').hidden=m!=='fam';w.dataset.m=m};setM('app');w.addEventListener('click',async e=>{const t=e.target.closest('.qr-tab');if(t&&!t.disabled){setM(t.dataset.m);return}if(e.target.closest('[data-share]')){const fam=w.dataset.m==='fam'&&code;const text=fam?'우리 가족 앱에 초대해요!\n\n앱 받기 (안드로이드)\n'+apk+'\n\n설치 후 앱 › 설정 › Google로 로그인 › 초대 코드 입력 › 「참여」\n초대 코드: '+code:'우리가족AI비서 앱 받기 (안드로이드)\n'+apk+'\n\n링크를 눌러 받은 파일을 설치해 주세요.\n「출처를 알 수 없는 앱」 화면이 나오면 허용을 켜 주세요.';try{if(navigator.share)await navigator.share({text});else{await navigator.clipboard.writeText(text);alert('복사됐어요.')}}catch(x){if(x.name!=='AbortError'){try{await navigator.clipboard.writeText(text);alert('복사됐어요.')}catch(y){alert(text)}}}return}if(e.target===w||e.target.closest('[data-x]'))w.remove()});document.body.appendChild(w)};
$('syncLogout').onclick=async()=>{if(stop)stop();try{$('famPeople').hidden=true}catch(e){}await signOut(auth);user=null;familyId='';localStorage.removeItem('family_cloudFamilyId');showAuth();status('로그아웃됨')};
window.addEventListener('family-data-changed',queuePush);
/* ===== 권한 설정: 위치(날씨) · 마이크(음성명령) · 카메라·앨범 · 앱 푸시 알림 =====
   켜기 = 폰 권한 요청 + 앱에서 사용 / 끄기 = 앱에서 사용 안 함 (푸시는 서버 등록까지 해제)
   폰 권한 자체를 거두는 건 웹에서 할 수 없어서, 막힌 경우엔 폰 설정 안내를 보여 줌 */
const VAPID='BAwFV6qX_Lun5A1esbu1AQ98JtV2hkp6Ru8CmLfvHp9LPsKXi354WeyJid23V7J5_CCahb9H_yS6RKbfYOZKego';
const FB_MSG='https://www.gstatic.com/firebasejs/13.4.0/firebase-messaging.js';
const PO=k=>localStorage.getItem('famPermOff_'+k)==='1',setPO=(k,v)=>{if(v)localStorage.setItem('famPermOff_'+k,'1');else localStorage.removeItem('famPermOff_'+k)};
let pushLocal={};
const LIM=(pr,ms,step)=>Promise.race([pr,new Promise((_,no)=>setTimeout(()=>no(new Error(step+' 단계에서 응답이 없어요')),ms))]);
async function swReady(){
 try{return await LIM(navigator.serviceWorker.ready,6000,'서비스워커')}
 catch(e){await navigator.serviceWorker.register('/sw.js');return await LIM(navigator.serviceWorker.ready,10000,'서비스워커')}}
async function pushReg(ask){
 let step='시작';
 try{
  if(ask)setPO('push',false);
  if(!user||!familyId){if(ask)alert('먼저 Google 로그인하고 가족 공간에 참여해 주세요.');return false}
  if(PO('push')||!('Notification' in window)||!('serviceWorker' in navigator))return false;
  step='알림 권한';if(Notification.permission==='default'&&ask)await LIM(Notification.requestPermission(),60000,step);
  if(Notification.permission!=='granted')return false;
  step='푸시 기능 불러오기';const m=await LIM(import(FB_MSG),15000,step);if(!(await m.isSupported())){if(ask)alert('이 브라우저는 푸시 알림을 지원하지 않아요. 기본 브라우저를 Chrome으로 바꿔 보세요.');return false}
  step='서비스워커';const reg=await swReady();
  step='푸시 주소 받기';const token=await LIM(m.getToken(m.getMessaging(app),{vapidKey:VAPID,serviceWorkerRegistration:reg}),20000,step);
  if(!token)throw new Error('푸시 주소를 받지 못했어요');
  const sig=token+'|'+familyId+'|'+(localStorage.getItem('famPopOff')==='1'?'a0':'a1');
  if(ask||localStorage.getItem('famPushTok')!==sig){
   step='서버 저장';await LIM(setDoc(doc(db,'families',familyId,'shared','push'),{tokens:{[DEV]:{t:token,uid:user.uid,role:localStorage.getItem('famMyRole')||'',actOff:localStorage.getItem('famPopOff')==='1',medOff:!!((window.famHomeLocal&&famHomeLocal().hidden)||{}).medalarm,at:Date.now()}},nextAt:0},{merge:true}),15000,step);
   localStorage.setItem('famPushTok',sig)}
  pushLocalFlush();return true;
 }catch(e){console.error(e);if(ask)alert(`알림 연결 실패 (${step})\n${e.code||e.message||e}`);return false}
 finally{permSummary()}}
window.famPushReReg=()=>pushReg(false);
async function pushOff(){
 setPO('push',true);
 try{if(user&&familyId)await setDoc(doc(db,'families',familyId,'shared','push'),{tokens:{[DEV]:deleteField()},local:{[DEV]:deleteField()}},{merge:true})}catch(e){console.error(e)}
 try{const m=await import(FB_MSG);await m.deleteToken(m.getMessaging(app))}catch(e){}
 localStorage.removeItem('famPushTok')}
/* 이 기기에만 있는 알람(TV 끌 시간)은 서버에 따로 알려 줌 */
async function pushLocalFlush(){if(!user||!familyId||!localStorage.getItem('famPushTok')||!Object.keys(pushLocal).length)return;
 const loc=pushLocal;pushLocal={};
 try{await setDoc(doc(db,'families',familyId,'shared','push'),{local:{[DEV]:loc},nextAt:0},{merge:true})}catch(e){console.error(e);pushLocal={...loc,...pushLocal}}}
/* 약·새벽배송·TV 알람이 바뀌면 서버에 "다시 계산해 주세요" 표시 (nextAt=0) → 1분 안에 서버가 다음 알람 시각을 다시 잡음 */
const ALARM_KEYS=new Set(['family_medPlans','family_dawn','family_tvRun','family_profileSettings']);let dirtyT=null;
function alarmDirty(){if(!user||!familyId)return;clearTimeout(dirtyT);dirtyT=setTimeout(()=>{setDoc(doc(db,'families',familyId,'shared','push'),{nextAt:0},{merge:true}).catch(e=>console.error(e))},4000)}
window.addEventListener('family-data-changed',e=>{if(e.detail&&ALARM_KEYS.has(e.detail.key))alarmDirty()});
window.famPushLocal=(k,list)=>{pushLocal[k]=(list||[]).filter(x=>x&&x.at>Date.now()).slice(0,30);pushLocalFlush()};

const PIC={
 lock:'<rect class="f3" x="10" y="21" width="28" height="21" rx="5"/><path class="s" d="M16 21v-5a8 8 0 0 1 16 0v5"/><circle class="f1" cx="24" cy="31.5" r="3.5"/>',
 geo:'<path class="f2" d="M24 43C24 43 10 29.5 10 19.5a14 14 0 0 1 28 0C38 29.5 24 43 24 43Z"/><circle class="f1" cx="24" cy="19.5" r="5.5"/>',
 mic:'<rect class="f3" x="17" y="5" width="14" height="24" rx="7"/><path class="s" d="M11 22a13 13 0 0 0 26 0M24 35v7M17 42h14"/>',
 cam:'<path class="f2" d="M17 14l3-6h8l3 6Z"/><rect class="f3" x="6" y="14" width="36" height="25" rx="6"/><circle class="f1" cx="24" cy="26.5" r="7"/>',
 push:'<path class="f1" d="M12 33V22a12 12 0 0 1 24 0v11l3.5 4.5h-31Z"/><path class="s" d="M20 41.5a4 4 0 0 0 8 0"/><circle class="f2" cx="36.5" cy="11.5" r="4.5"/>'};
const pic=k=>`<span class="hico perm-ic" aria-hidden="true"><svg viewBox="0 0 48 48">${PIC[k]}</svg></span>`;
const PERMS=[
 {k:'geo',q:'geolocation',n:'위치',d:'지금 있는 곳 날씨'},
 {k:'mic',q:'microphone',n:'마이크',d:'음성 명령'},
 {k:'cam',q:'camera',n:'카메라 · 앨범',d:'끄면 앨범에서 고르기'},
 {k:'push',q:'notifications',n:'앱 푸시 알림',d:'앱 꺼져도 알람'}];
const pq=async n=>{try{return (await navigator.permissions.query({name:n})).state}catch(e){return 'prompt'}};
async function permState(p){
 if(p.k==='push'){
  if(!('Notification' in window))return 'na';
  if(Notification.permission==='denied')return 'blocked';
  if(PO('push'))return 'off';
  if(!user||!familyId)return 'need';
  const t=localStorage.getItem('famPushTok')||'';
  return Notification.permission==='granted'&&t.endsWith('|'+familyId)?'on':'off'}
 if(p.k==='geo'&&!navigator.geolocation)return 'na';
 if(p.k!=='geo'&&!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia))return 'na';
 const st=await pq(p.q);
 if(st==='denied')return 'blocked';
 if(PO(p.k))return 'off';
 return st==='granted'?'on':'off'}
const ST_TX={on:'켜짐',off:'꺼짐',blocked:'폰에서 막힘',need:'가족 공간 연결 후',na:'지원 안 함'};
async function permSummary(){const b=$('syncPermBtn');if(!b)return;try{const s=await Promise.all(PERMS.map(permState));const on=s.filter(x=>x==='on').length;b.textContent=`권한 설정 · ${PERMS.length}개 중 ${on}개 켜짐`}catch(e){b.textContent='권한 설정'}}
async function permOn(p){
 setPO(p.k,false);
 if(p.k==='push')return pushReg(true);
 try{
  if(p.k==='geo')await new Promise((ok,no)=>navigator.geolocation.getCurrentPosition(ok,no,{timeout:12000}));
  else{const s=await navigator.mediaDevices.getUserMedia(p.k==='mic'?{audio:true}:{video:true});s.getTracks().forEach(t=>t.stop())}
  return true}catch(e){return false}}
async function permOff(p){if(p.k==='push')await pushOff();else setPO(p.k,true)}
function permSheet(){
 document.querySelectorAll('.perm-wrap').forEach(x=>x.remove());
 const w=document.createElement('div');w.className='fvc-wrap perm-wrap';
 w.innerHTML=`<div class="fvc-card perm-card" role="dialog" aria-label="권한 설정"><div class="fvc-title">${pic('lock')}권한 설정</div>
  <div class="perm-grid">${PERMS.map(p=>`<label class="perm-row" data-pk="${p.k}"><span class="perm-top">${pic(p.k)}<b>${p.n}</b><input type="checkbox" aria-label="${p.n}"></span><small>${p.d}</small><em class="perm-st"></em></label>`).join('')}</div>
  <div class="perm-help" hidden></div>
  ${localStorage.getItem('famApkV')?`<div class="perm-help perm-alarm"><span>⏰ 앱이 꺼져 있어도 알람이 제시간에 울리게<br><small>두 가지를 허용해 주세요. (안드로이드 앱 전용)</small></span><button type="button" class="btn" data-pal="lav" data-open-set="exact">정확한 알람 허용</button><button type="button" class="btn" data-pal="lav" data-open-set="battery">배터리 제한 없음</button><button type="button" class="btn" data-pal="pink" data-open-set="alarmtest">1분 뒤 테스트 · 점검</button></div>`:''}
  <div class="md-hint perm-note">끄기는 이 앱에서만 쓰지 않는 거예요.<br>폰 권한 자체를 바꾸려면 휴대폰 <b>설정 › 애플리케이션 › 우리가족AI비서</b>(마이크·카메라는 <b>Chrome</b>) › <b>권한</b>에서 바꿀 수 있어요.</div>
  <div class="fvc-act"><button type="button" class="fb-primary" data-x>닫기</button></div></div>`;
 document.body.append(w);
 const paint=async()=>{for(const p of PERMS){const r=w.querySelector(`[data-pk="${p.k}"]`);if(!r)continue;const s=await permState(p),c=r.querySelector('input'),e=r.querySelector('.perm-st');
  c.checked=s==='on';c.disabled=s==='na';r.dataset.st=s;e.textContent=ST_TX[s]||'';}permSummary()};
 /* 켜기에 실패하면 이유와 '바로 허용하러 가기' 버튼을 보여 줌 (새 APK가 폰 설정 화면을 열어 줌) */
 const HELP={push:['이 폰에서 알림이 막혀 있어요.','알림 허용하러 가기','notif'],mic:['Chrome에서 이 앱의 마이크가 막혀 있어요.','Chrome에서 허용하기','site','마이크'],
  cam:['Chrome에서 이 앱의 카메라가 막혀 있어요.','Chrome에서 허용하기','site','카메라'],geo:['이 폰에서 위치가 막혀 있어요.','위치 허용하러 가기','app']};
 const help=k=>{const h=w.querySelector('.perm-help'),x=HELP[k];if(!h||!x)return;h.hidden=false;
  const tip=x[3]?`버튼을 누르면 Chrome에서 이 앱 주소가 열려요. 주소창 왼쪽 아이콘 › 권한 › ${x[3]} › 허용으로 바꾼 뒤 돌아와 다시 체크해 주세요.`:'허용한 뒤 이 화면으로 돌아와 다시 체크해 주세요.';
  h.innerHTML=`<span>${x[0]}<br><small>${tip}</small></span><button type="button" class="btn" data-pal="lav" data-open-set="${x[2]}">${x[1]}</button>`};
 w.addEventListener('change',async e=>{const c=e.target.closest('.perm-row input');if(!c)return;const r=c.closest('.perm-row'),p=PERMS.find(x=>x.k===r.dataset.pk),st=r.querySelector('.perm-st');
  const want=c.checked;window.__permBusy=true;c.disabled=true;st.textContent='확인 중…';const hb=w.querySelector('.perm-help');if(hb)hb.hidden=true;
  let ok=true;try{if(want)ok=await permOn(p);else await permOff(p)}catch(x){ok=false}
  window.__permBusy=false;await paint();c.disabled=r.dataset.st==='na';
  if(want&&!ok){const s2=r.dataset.st;st.textContent=s2==='need'?ST_TX.need:s2==='blocked'?'폰에서 막힘':'허용되지 않았어요';if(s2!=='need')help(p.k)}});
 w.addEventListener('click',e=>{const b=e.target.closest('[data-open-set]');if(!b)return;
  location.href=`intent://settings?type=${b.dataset.openSet}&u=${encodeURIComponent(location.origin+'/?perm=check')}#Intent;scheme=woojunwidget;package=app.web.woojun_family.twa;S.browser_fallback_url=${encodeURIComponent(location.origin+'/?perm=manual')};end`});
 w.onclick=e=>{if(e.target===w||e.target.closest('[data-x]'))w.remove()};
 w._paint=paint;paint()}
$('syncPermBtn').onclick=permSheet;
/* ===== 함께 쓰는 가족: 누가 어떤 역할(엄마·아빠·할머니…)로 쓰는지 =====
   기기마다 families/{id}/shared/people 의 devices.{기기} 에 이름·역할·마지막 사용 시각을 적어 둠 */
const devName=()=>{const u=navigator.userAgent||'';const m=u.match(/;\s*([^;)]+)\s+Build\//);return m?m[1].trim():(/iPad/.test(u)||/Macintosh/.test(u)&&navigator.maxTouchPoints>1?'iPad':/iPhone/.test(u)?'iPhone':/Android/.test(u)?'안드로이드':'PC')};
/* 이미 가족 공간이 있으면(초대 코드를 만들었거나 동기화 중) '가족 공간 만들기'·코드 입력 줄은 숨기고 초대 코드만 보여 줌 */
function createVis(){const btn=$('syncCreateFamily');if(!btn)return;const row=btn.closest('.sync-row'),sub=row&&row.previousElementSibling;
 const code=localStorage.getItem('family_inviteCode')||'',has=!!familyId||!!code;
 if(row)row.style.display=has?'none':'';if(sub&&sub.classList.contains('sync-sub'))sub.style.display=has?'none':'';
 const info=$('syncFamilyInfo');if(info&&has&&code)info.innerHTML=`<div class="fi-code"><span>우리 가족 초대 코드</span><b>${code}</b></div>`;
 const sh=$('syncShareInvite');if(sh&&code)sh.style.display='block'}
async function peopleSave(force){
 if(!user||!familyId)return;
 const role=localStorage.getItem('famMyRole')||'',last=+localStorage.getItem('famPeopleAt')||0,sig=role+'|'+familyId;
 if(!force&&localStorage.getItem('famPeopleSig')===sig&&Date.now()-last<30*60000)return;
 const t=localStorage.getItem('famPushTok')||'';
 try{await setDoc(doc(db,'families',familyId,'shared','people'),{devices:{[DEV]:{uid:user.uid,name:user.displayName||'',email:user.email||'',role,dev:devName(),push:t.endsWith('|'+familyId),at:Date.now()}}},{merge:true});
  localStorage.setItem('famPeopleAt',String(Date.now()));localStorage.setItem('famPeopleSig',sig)}catch(e){console.error(e)}}
async function peopleLoad(){
 const box=$('famPeople');if(!box)return;if(!user||!familyId){box.hidden=true;return}
 try{const snap=await getDoc(doc(db,'families',familyId,'shared','people'));const d=(snap.exists()&&snap.data().devices)||{};
  const ago=ms=>{const m=Math.floor((Date.now()-ms)/60000);return m<2?'지금 사용 중':m<60?`${m}분 전`:m<1440?`${Math.floor(m/60)}시간 전`:`${Math.floor(m/1440)}일 전`};
  const esc2=x=>String(x==null?'':x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const rows=Object.entries(d).filter(([k,v])=>v&&Date.now()-(v.at||0)<60*864e5).sort((a,b)=>(a[0]===DEV?-1:b[0]===DEV?1:(b[1].at||0)-(a[1].at||0)));
  /* 기기가 아니라 사람으로 묶기: 같은 계정+같은 역할은 한 사람, 역할이 비어 있는 기기는 같은 계정의 역할 있는 사람에 붙임 */
  const G=new Map(),key=(k,v)=>(v.uid||k)+'|'+(v.role||'');
  rows.filter(([k,v])=>v.role).forEach(([k,v])=>{const g=G.get(key(k,v))||{role:v.role,uid:v.uid,at:0,n:0,me:false,push:false};g.at=Math.max(g.at,v.at||0);g.n++;g.me=g.me||k===DEV;g.push=g.push||!!v.push;G.set(key(k,v),g)});
  rows.filter(([k,v])=>!v.role).forEach(([k,v])=>{let g=[...G.values()].filter(x=>x.uid&&x.uid===v.uid).sort((a,b)=>b.at-a.at)[0];if(!g){g={role:'',uid:v.uid,at:0,n:0,me:false,push:false};G.set(key(k,v),g)}g.at=Math.max(g.at,v.at||0);g.n++;g.me=g.me||k===DEV;g.push=g.push||!!v.push});
  const ppl=[...G.values()].sort((a,b)=>a.me?-1:b.me?1:b.at-a.at);
  box.innerHTML=`<div class="fp-h">함께 쓰는 가족 · ${ppl.length}명</div>`+(ppl.length?`<div class="fp-grid">${ppl.map(v=>`<div class="fp-cell${v.me?' me':''}"><div class="fp-top"><span class="fp-role${v.role?'':' none'}">${esc2(v.role||'역할 없음')}</span>${v.push?`<span class="hico fp-bell" title="앱 꺼져도 알람 받는 중" aria-label="알람 받는 중"><svg viewBox="0 0 48 48">${PIC.push}</svg></span>`:''}</div><small>${v.me?'이 기기 · ':''}${v.n>1?`기기 ${v.n}대 · `:''}${ago(v.at||0)}</small></div>`).join('')}</div>`:'<div class="md-hint">아직 기록이 없어요.</div>')
   +`<div class="md-hint fp-hint">역할은 위 ‘이 기기를 쓰는 사람’에서 바꿀 수 있어요.</div>`;
  box.hidden=false}catch(e){console.error(e);box.hidden=true}}
window.famRoleChanged=()=>{peopleSave(true).then(peopleLoad)};
window.famHomeLocal=()=>{try{return JSON.parse(localStorage.getItem('famHomeLocal')||'{}')||{}}catch(e){return {}}};
window.famMedOffSync=off=>{if(!user||!familyId||!(localStorage.getItem('famPushTok')||'').endsWith('|'+familyId))return;setDoc(doc(db,'families',familyId,'shared','push'),{tokens:{[DEV]:{medOff:!!off}},nextAt:0},{merge:true}).catch(e=>console.error(e))};
/* ===== 홈 화면 위젯 =====
   앱이 캘린더·등원복 요약을 families/{id}/shared/widget 에 적어 두면, APK 위젯이 알람 서버(/widget)를 통해 읽어 감 */
const WIDGET_SERVER='https://woojun-alarm.asdfwes.workers.dev';
const WKEYS=new Set(['family_tasks','family_medPlans','family_dawn','family_tvRun','family_tvLimit','family_calendarEntries','family_clothesByWeek','family_clothes','family_clothesPrepByWeek','family_profileSettings','family_special','family_menstrualRecords']);
const wPad=n=>String(n).padStart(2,'0'),wDK=d=>`${d.getFullYear()}-${wPad(d.getMonth()+1)}-${wPad(d.getDate())}`;
function widgetBuild(){
 const now=new Date(),from=new Date(now.getFullYear(),now.getMonth()-6,1),to=new Date(now.getFullYear(),now.getMonth()+13,0); /* 위젯에서 6달 전~12달 뒤까지 넘겨 볼 수 있게 */
 const prof=(()=>{try{return JSON.parse(localStorage.getItem('family_profileSettings')||'{}')||{}}catch(e){return {}}})();
 const special=(()=>{try{return JSON.parse(localStorage.getItem('family_special')||'[]')||[]}catch(e){return []}})();
 const cal={},clothes={},cw={},lun={},hol={},pd={},mb=[],mbSeen=new Set(),stkDay={},mdDay={},tk={},WD=['일','월','화','수','목','금','토'];
 for(let d=new Date(from);d<=to;d.setDate(d.getDate()+1)){const ds=wDK(d);
  try{
   const es=(typeof calendarEntriesForDate==='function'?calendarEntriesForDate(ds):[]).filter(x=>x&&x.visibility!=='private')
    .sort((a,b)=>String(a.allDay?'00':(a.time||'99')).localeCompare(String(b.allDay?'00':(b.time||'99'))));
   const txt=x=>String((x.type==='anniversary'?String(x.text||'').replace(/^🎂\s*/,''):x.text)||'').trim().slice(0,16),col=x=>/^#[0-9a-fA-F]{6}$/.test(x.color||'')?x.color:'#829FB8';
   const list=[];es.forEach(x=>{const s0=x.date||x.startDate||'',e0=x.endDate||s0;
    if(s0&&e0>s0){const k=s0+'|'+e0+'|'+txt(x);if(!mbSeen.has(k)){mbSeen.add(k);mb.push([s0,e0,txt(x),col(x)])}return}
    list.push([txt(x),col(x),x.allDay?1:0]);if(x.sticker&&!stkDay[ds])stkDay[ds]=x.sticker});
   if(!mdDay[ds]){const m=es.map(x=>x.dy&&x.dy[ds]&&x.dy[ds].mood).find(Boolean);if(m)mdDay[ds]=m}
   try{const T=window.famTasksOn?famTasksOn(ds):[];if(T.length)tk[ds]=T.slice(0,4).map(o=>[String(o.x.text||'').trim().slice(0,16),/^#[0-9a-fA-F]{6}$/.test(o.x.color||'')?o.x.color:'#9B84C8',o.x.done?1:0])}catch(e){}
   special.filter(x=>x&&x.date===ds).forEach(x=>list.push([String(x.text||'').trim().slice(0,16),'#E8B4C8',1]));
   for(let i=list.length-1;i>=0;i--)if(!list[i][0])list.splice(i,1);
   if(list.length)cal[ds]=list.slice(0,6);
   if(window.famLunarOn&&famLunarOn()&&famLunarDay(ds)){const l=famLunarOf(ds);if(l)lun[ds]=l}
   try{const hn=typeof famHoliday==='function'?famHoliday(ds):'';if(hn)hol[ds]=hn}catch(e){}
   try{if(!((typeof familyProfile!=='undefined'&&familyProfile&&familyProfile.hidden)||{}).m_menstrual){if(typeof menstrualRecordForDate==='function'&&menstrualRecordForDate(ds))pd[ds]=1;else{const FF=typeof famFert==='function'?famFert():null;if(FF&&FF.ovu&&FF.ovu.has(ds))pd[ds]=3;else if(FF&&FF.fert.has(ds))pd[ds]=2}}}catch(e){}
  }catch(e){}
 }
 try{if(prof.showClothes!==false&&typeof clothKids==='function'&&typeof clothesForWeek==='function'&&typeof weekKey==='function'){
  for(let i=0;i<7;i++){const d=new Date(now.getFullYear(),now.getMonth(),now.getDate()+i),ds=wDK(d),wk=weekKey(d),wd=WD[d.getDay()];
   const row=clothKids().map(k=>[String(k.name||''),String(clothesForWeek(wk,k.id)[wd]||'').trim()]).filter(r=>r[1]);if(row.length)clothes[ds]=row}
  /* 앱 홈의 '이번 주 등원복'과 같은 모양: 주(일요일 시작)마다 아이별 월~금 */
  for(const off of [0,7]){const d=new Date(now.getFullYear(),now.getMonth(),now.getDate()+off),wk=weekKey(d);
   cw[wk]=clothKids().map(k=>{const c=clothesForWeek(wk,k.id),pp=(read('clothesPrepByWeek',{})||{})[wk+(k.id==='first'?'':'@'+k.id)]||{};return [String(k.name||''),['월','화','수','목','금'].map(x=>String(c[x]||'').trim().slice(0,12)),['월','화','수','목','금'].map(x=>[...String(pp[x]||'').trim()].slice(0,12).join(''))]})}}}catch(e){}
 const fam=String(prof.familyName||'').trim()||'우리';
 /* 폰 알람(앱이 꺼져 있어도 울림): 앞으로 3일 치 복약·새벽배송 알람 시각을 APK에 넘김 */
 const al=[];try{const RJ=k=>{try{return JSON.parse(localStorage.getItem('family_'+k)||'null')}catch(e){return null}};
  const hid=(typeof familyProfile!=='undefined'&&familyProfile&&familyProfile.hidden)||{},KN=k=>(window.famKidName?famKidName(k):k==='mom'?'엄마':k==='dad'?'아빠':'아이'),nowMs=Date.now();
  const addD=(ymd,n)=>{const [y,m,d]=ymd.split('-').map(Number);return wDK(new Date(y,m-1,d+n))};
  if(!hid.medalarm)(RJ('medPlans')||[]).forEach(p=>{if(!p||!Array.isArray(p.times))return;const end=p.end!==undefined?(p.end||'9999-12-31'):addD(p.start,(p.days||1)-1);
   for(let o=0;o<3;o++){const t=wDK(new Date(now.getFullYear(),now.getMonth(),now.getDate()+o));if(t<p.start||t>end)continue;if(p.wd&&p.wd.length&&!p.wd.includes(new Date(t+'T12:00:00').getDay()))continue;
    p.times.forEach((tm,i)=>{const at=new Date(t+'T'+tm+':00').getTime();if(!(at>nowMs)||(p.done&&p.done[t+'_'+i]))return;
     const RT=p.route||'물약',PH={'주사':'주사 맞을','수액':'수액 맞을','좌약':'좌약 넣을','패치':'패치 붙일'}[RT]||'약 먹을';al.push({id:'m_'+p.id+'_'+t+'_'+i,t:at,ti:`${['주사','수액'].includes(RT)?'💉':'💊'} ${KN(p.kid)} ${PH} 시간이에요`,b:[p.name,p.dose].filter(Boolean).join(' ')||'복약 알람',q:'tab=meds'})})}});
  (RJ('dawn')||[]).forEach(x=>{if(!x||x.done||!x.date)return;const at=Math.max(new Date(x.date+'T'+(x.time||'07:00')+':00').getTime(),x.snz||0);if(!(at>nowMs)||at-nowMs>3*864e5)return;
   al.push({id:'d_'+x.id+'_'+at,t:at,ti:'🚚 새벽배송 도착했어요',b:(x.shop||'새벽배송')+' 정리할 시간이에요',q:'dawn=1'})});
  {const runs=RJ('tvRun')||{},lim=RJ('tvLimit')||{},tl=RJ('timeline')||[],td=wDK(now);Object.keys(runs).forEach(k=>{const x=runs[k];if(!x||!x.start)return;
    const rm=x2=>{const a=+x2.amount||+x2.dur;if(a)return a;if(x2.time&&x2.end){const [h1,m1]=x2.time.split(':').map(Number),[h2,m2]=x2.end.split(':').map(Number);return ((h2*60+m2)-(h1*60+m1)+1440)%1440}return 0};
    const w=tl.filter(y=>y&&y.child===k&&y.type==='tv'&&y.date===td).reduce((t,y)=>t+rm(y),0)+Math.max(0,(nowMs-x.start)/60000),L=lim[k]==null?120:+lim[k],lt=nowMs+Math.max(0,L-w)*60000,ft=x.target?Math.min(x.target,lt):lt;
    if(ft>nowMs)al.push({id:'tv_'+k+'_'+x.start,t:ft,ti:`📺 ${KN(k)}, TV 끌 시간이야`,b:x.target&&x.target<=lt?'타이머가 끝났어요':'오늘 볼 수 있는 TV 시간을 다 봤어요',q:'tab=timeline'})})}
  al.sort((a,b)=>a.t-b.t);al.splice(40)}catch(e){}
 window.__wStkDay=stkDay;const NK={calendarEntries:1,shopping:1,tasks:1},ac=(typeof cloudActs!=='undefined'?cloudActs:[]).filter(a=>a&&a.at>Date.now()-864e5&&(a.items||[]).some(it=>it&&it.v==='add'&&NK[it.k])).slice(0,12).map(a=>({d:a.dev||'',r:a.role||'',at:a.at,it:(a.items||[]).filter(it=>it&&it.v==='add'&&NK[it.k]).map(it=>({k:it.k,t:String(it.t||'').slice(0,20)}))}));
 window.__wStkDay=stkDay;window.__wMdDay=mdDay;return JSON.stringify({v:2,at:Date.now(),title:`${fam}캘린더`,cal,clothes,cw,lun,hol,pd,mb,al,ac,tk});
}
/* 위젯용 스티커: 64px로 줄여 같은 그림은 한 번만 보냄 (stk 표 + sd 날짜→번호) */
const wStkCache=new Map();
function wShrink(u){if(wStkCache.has(u))return wStkCache.get(u);const pr=new Promise(res=>{const im=new Image();im.onload=()=>{try{const k=Math.min(1,96/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.width*k));c.height=Math.max(1,Math.round(im.height*k));c.getContext('2d').drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/png'))}catch(e){res('')}};im.onerror=()=>res('');im.src=u});wStkCache.set(u,pr);return pr}
async function widgetStickers(json){const o=JSON.parse(json),days=window.__wStkDay||{},ids=new Map(),stk=[],sd={};
 for(const [ds,u] of Object.entries(days)){if(!ids.has(u)){if(stk.length>=14)continue;const small=await wShrink(u);if(!small)continue;ids.set(u,stk.length);stk.push(small.replace(/^data:image\/png;base64,/,''))}sd[ds]=ids.get(u)}
 if(stk.length){o.stk=stk;o.sd=sd}
 try{const md=window.__wMdDay||{},mk=[...new Set(Object.values(md))],mi=[],mx={};for(const k of mk){const svg=window.famDiary&&famDiary.mood?famDiary.mood(k):'';if(!svg)continue;const png=await new Promise(res=>{const im=new Image();im.onload=()=>{try{const c=document.createElement('canvas');c.width=c.height=48;c.getContext('2d').drawImage(im,0,0,48,48);res(c.toDataURL('image/png'))}catch(e){res('')}};im.onerror=()=>res('');im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '))});if(png){mx[k]=mi.length;mi.push(png.replace(/^data:image\/png;base64,/,''))}}
  if(mi.length){o.mi=mi;o.md={};for(const [d,k] of Object.entries(md))if(k in mx)o.md[d]=mx[k]}}catch(e){}
 return JSON.stringify(o)}
async function widgetPush(){
 if(!user||!familyId)return false;const k=localStorage.getItem('famWidgetKey');if(!k)return false;
 try{let data=widgetBuild();try{data=await widgetStickers(data)}catch(e){}await setDoc(doc(db,'families',familyId,'shared','widget'),{key:k,data,at:Date.now()});localStorage.setItem('famWidgetBuilt',wDK(new Date())+'|'+familyId+'|10');return true}catch(e){console.error(e);return false}}
/* 가족 중 누가 위젯을 연결했으면(위젯 문서가 있으면) 이 기기도 하루 한 번·데이터 바뀔 때 요약을 새로 적음 */
async function widgetCheck(){
 if(!user||!familyId)return;
 try{if(!localStorage.getItem('famWidgetKey')||localStorage.getItem('famWidgetFam')!==familyId){const s=await getDoc(doc(db,'families',familyId,'shared','widget'));
   if(s.exists()&&s.data().key){localStorage.setItem('famWidgetKey',s.data().key);localStorage.setItem('famWidgetFam',familyId)}else return}
  if(localStorage.getItem('famWidgetBuilt')!==wDK(new Date())+'|'+familyId+'|10')await widgetPush()}catch(e){console.error(e)}}
let wT=null;window.addEventListener('family-data-changed',e=>{if(e.detail&&WKEYS.has(e.detail.key)&&localStorage.getItem('famWidgetKey')){clearTimeout(wT);wT=setTimeout(widgetPush,1500)}});
async function widgetLink(){
 if(!user||!familyId){alert('먼저 Google 로그인하고 가족 공간에 참여해 주세요.');return}
 let k=localStorage.getItem('famWidgetFam')===familyId?localStorage.getItem('famWidgetKey'):'';
 if(!k){try{const s=await getDoc(doc(db,'families',familyId,'shared','widget'));if(s.exists()&&s.data().key)k=s.data().key}catch(e){}}
 if(!k){const A='abcdefghijkmnpqrstuvwxyz23456789';k=Array.from(crypto.getRandomValues(new Uint8Array(20)),b=>A[b%32]).join('')}
 localStorage.setItem('famWidgetKey',k);localStorage.setItem('famWidgetFam',familyId);
 if(!(await widgetPush())){alert('위젯 정보를 저장하지 못했어요. 잠시 뒤 다시 눌러 주세요.');return}
 const q=`s=${encodeURIComponent(WIDGET_SERVER)}&f=${encodeURIComponent(familyId)}&k=${k}`;
 location.href=`intent://link?${q}#Intent;scheme=woojunwidget;package=app.web.woojun_family.twa;S.browser_fallback_url=${encodeURIComponent(location.origin+'/?widget=nolink')};end`;
 setTimeout(()=>notice('홈 화면을 길게 눌러 위젯 → 우리가족AI비서에서 위젯을 추가해 보세요.'),900)}
$('syncWidgetBtn').onclick=widgetLink;
/* 위젯에서 열기: ?date=날짜 → 그 날짜 캘린더 / ?voice=1 → 바로 음성 듣기 */
(()=>{const u=new URL(location.href);let a=u.searchParams.get('add'),d=u.searchParams.get('date')||a;
 /* 위젯에서 같은 날을 두 번 누름: 그날 기록이 있으면 그날 목록(수정·추가 둘 다 가능)으로, 없으면 바로 새 일정 등록 */
 if(a&&/^\d{4}-\d{2}-\d{2}$/.test(a)){try{const has=(typeof calendarEntriesForDate==='function'&&calendarEntriesForDate(a).length)||(read('special',[])||[]).some(x=>x&&x.date===a);if(has){d=a;a=null}}catch(e){}}
 const v=u.searchParams.get('voice'),w=u.searchParams.get('widget'),cl=u.searchParams.get('clothes');if(!d&&!v&&!w&&!cl)return;
 try{['date','add','voice','widget','clothes'].forEach(x=>u.searchParams.delete(x));history.replaceState(null,'',u.pathname+u.search+u.hash)}catch(e){}
 if(a||cl||d)window.__famDeepLink=true; /* 위젯에서 바로 입력하러 온 때는 업데이트 소식 창을 이번엔 띄우지 않음 */
 /* 위젯 → 일정 등록 / 등원복 입력: 앱이 다 뜰 때까지 몇 번 다시 시도 */
 const tryOpen=(n)=>{try{
   if(a&&/^\d{4}-\d{2}-\d{2}$/.test(a)){const f=$('calendarEntryForm');if(f&&!f.classList.contains('hidden'))return;try{if(typeof window.show==='function')window.show('calendar')}catch(e){}selectedCalendarDate=a;try{shownPageMonth=new Date(a+'T12:00:00');renderMonthPage()}catch(e){}const b=$('calendarAddFromDetail');if(b)b.click();if(f&&!f.classList.contains('hidden')){f.scrollIntoView({block:'start'});return}}
   if(cl){const sec=$('clothes');if(sec&&!sec.classList.contains('hidden')){const i=sec.querySelector('input:not([type=hidden]),textarea');if(i){i.scrollIntoView({block:'center'})}return}const b=$('familyClothesShortcut');if(b)b.click()}
  }catch(e){}if(n<12)setTimeout(()=>tryOpen(n+1),700)};
 if(a||cl)setTimeout(()=>tryOpen(0),900);
 setTimeout(()=>{
  if(d&&!a&&/^\d{4}-\d{2}-\d{2}$/.test(d)){try{selectedCalendarDate=d}catch(e){}try{shownPageMonth=new Date(d+'T12:00:00')}catch(e){}
   try{renderMonthPage()}catch(e){}try{showDateDetailsPage(d,true)}catch(e){}const c=$('monthCalendar');if(c)c.scrollIntoView({block:'start'})}
  if(v==='1'){const b=$('familyVoiceInputBtn');if(b){b.scrollIntoView({block:'center'});try{b.click()}catch(e){}}}
  if(w==='nolink')alert('홈 화면 위젯은 새 버전 앱(APK)에서만 연결할 수 있어요. 새 APK를 설치한 뒤 앱 안에서 다시 눌러 주세요.');
 },1200)})();

document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#openFamilyProfile'))setTimeout(()=>{peopleSave(false).then(peopleLoad)},300)},true);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)peopleSave(false)});

document.addEventListener('visibilitychange',()=>{if(!document.hidden){permSummary();const r=document.querySelector('.perm-wrap');if(r&&!window.__permBusy&&r._paint)r._paint()}});
(()=>{try{const u=new URL(location.href);if(u.searchParams.get('perm')==='check'){u.searchParams.delete('perm');history.replaceState(null,'',u.pathname+u.search+u.hash);setTimeout(()=>alert('여기는 Chrome이에요.\n\n주소창 왼쪽 아이콘을 누르고 › 권한 › 마이크(카메라)를 허용(또는 재설정)으로 바꿔 주세요.\n\n바꾼 뒤 이 탭을 닫고 우리가족AI비서 앱으로 돌아가 다시 체크하면 돼요.'),800)}
if(u.searchParams.get('perm')==='manual'){u.searchParams.delete('perm');history.replaceState(null,'',u.pathname+u.search+u.hash);setTimeout(()=>alert('폰 설정에서 직접 허용해 주세요.\n\n· 알림: 설정 › 애플리케이션 › 우리가족AI비서 › 알림 › 허용\n· 마이크·카메라: 설정 › 애플리케이션 › Chrome › 권한 › 허용\n  그래도 안 되면 Chrome 앱 › ⋮ › 설정 › 사이트 설정 › 마이크(카메라) › 차단됨에서 '+location.host+' › 허용\n· 위치: 설정 › 애플리케이션 › 우리가족AI비서 › 권한 › 위치 › 허용'),800)}}catch(e){}})();
/* 앱에서 끈 권한 지키기: 마이크 끔 → 음성 명령 막기 / 카메라 끔 → 촬영 대신 앨범 */
document.addEventListener('click',e=>{const t=e.target;if(!t||!t.closest)return;
 if(t.closest('#familyVoiceInputBtn,[data-fvs-mic]')&&PO('mic')){e.stopImmediatePropagation();e.preventDefault();const st=$('familyVoiceStatus');const m='마이크가 꺼져 있어요 · 설정 › 권한 설정에서 켜 주세요';if(st)st.textContent=m;else alert(m);return}
 if(t.matches('input[type="file"][capture],input[type="file"][data-cap]')){if(PO('cam')){if(t.hasAttribute('capture')){t.dataset.cap=t.getAttribute('capture');t.removeAttribute('capture')}}else if(t.dataset.cap){t.setAttribute('capture',t.dataset.cap);delete t.dataset.cap}}},true);
setTimeout(permSummary,1200);

window.addEventListener('storage',e=>{if(e.key&&e.key.startsWith('family_'))queuePush()});
getRedirectResult(auth).catch(e=>{console.error(e);notice('Google 로그인 오류: '+(e.code||e.message))});
onAuthStateChanged(auth,u=>{user=u;showAuth();if(u){if(familyId)listen();status('로그인됨','#32845b')}else{if(stop)stop();status('로그인 전')}});
if(localStorage.getItem('family_inviteCode'))$('syncFamilyInfo').innerHTML='초대 코드: <b style="font-size:18px;letter-spacing:2px">'+localStorage.getItem('family_inviteCode')+'</b><br>가족에게 이 코드를 전달하세요.';
