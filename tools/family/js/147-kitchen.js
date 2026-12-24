
(()=>{
 /* 작은부엌: 한눈에(요약 카드) + 식단표·장보기·냉장고를 위 탭으로 오가기 */
 const K=[['kitchen','한눈에',''],['meals','식단표','t_meals'],['shopping','장보기','t_shopping'],['fridge','냉장고','t_fridge']];
 const hid=()=>{try{return (window.familyProfile&&familyProfile.hidden)||{}}catch(e){return {}}};
 const on=()=>K.filter(k=>!k[2]||!hid()[k[2]]);
 const subOn=()=>on().filter(k=>k[2]);
 const E=x=>String(x==null?'':x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const RD=(k,d)=>{try{if(typeof read==='function')return read(k,d)}catch(e){}try{return JSON.parse(localStorage.getItem('family_'+k)||'null')??d}catch(e){return d}};
 const grid=document.getElementById('homeAppGrid');if(!grid)return;
 const POT='<svg viewBox="0 0 48 48" aria-hidden="true"><path class="f3" d="M10 22 h28 v12 q0 7 -7 7 H17 q-7 0 -7 -7Z"/><path class="s" d="M10 22 h28 M6 25 h4 M38 25 h4"/><path class="f2" d="M19 22 q0 -5 5 -5 q5 0 5 5Z"/><path class="s" d="M17 13 q-2 -3 0 -6 M24 12 q-2 -3 0 -6 M31 13 q-2 -3 0 -6"/><circle class="f1" cx="19" cy="31" r="1.8"/><circle class="f1" cx="29" cy="31" r="1.8"/><path class="s" d="M22 34 q2 1.5 4 0"/></svg>';
 const ICO=k=>{const t=document.querySelector('#homeAppGrid [data-open="'+k+'"] .ico svg');return t?t.outerHTML:''};
 const tile=document.createElement('button');tile.type='button';tile.id='kitchenTile';tile.className='tile lav';
 tile.innerHTML='<div class="ico">'+POT+'</div><strong>작은부엌</strong>';
 grid.insertBefore(tile,grid.querySelector('[data-open="meals"]')||null);
 const main=document.querySelector('main')||document.body;
 const sec=document.createElement('section');sec.id='kitchen';sec.className='panel hidden';
 const anchor=document.getElementById('meals');if(anchor&&anchor.parentElement)anchor.before(sec);else main.append(sec);

 const meals=()=>{try{const d=mealsForDate(dayKey())||{},out=[];Object.keys(d).forEach(n=>{const p=d[n];if(!p||typeof p!=='object')return;const r=['아침','점심','저녁','간식'].map(t=>[t,String(p[t]||'').trim()]).filter(x=>x[1]);if(r.length)out.push([n,r])});return out}catch(e){return []}};
 const shop=()=>(RD('shopping',[])||[]).filter(x=>x&&!x.done&&String(x.text||'').trim()).map(x=>String(x.text).trim());
 const card=(go,cls,ic,title,n,body)=>`<div class="kt-card ${cls}"><button type="button" class="kt-h" data-kgo="${go}"><span class="ic">${ic}</span><span class="tt">${title}</span>${n?`<span class="n">${n}</span>`:''}<span class="ar">›</span></button>${body}</div>`;
 function render(){
  const S=subOn().map(k=>k[0]),h=[];
  if(S.includes('meals')){const m=meals(),n=m.length;
   const body=!n?'<div class="kt-empty">오늘 식단을 아직 안 넣었어요. 눌러서 넣어요</div>':n===1?`<div class="kt-rows"><div class="kt-pn">${E(m[0][0])}</div>${m[0][1].map(([t,v])=>`<div class="kt-row"><b>${t}</b><span>${E(v)}</span></div>`).join('')}</div>`:`<div class="kt-ppl n${Math.min(n,4)}">${m.map(([nm,r])=>`<div class="kt-p"><div class="kt-pn">${E(nm)}</div>${r.map(([t,v])=>`<div class="kt-pr"><b>${t}</b><span>${E(v)}</span></div>`).join('')}</div>`).join('')}</div>`;
   h.push(card('meals','lav',ICO('meals'),'오늘 식단','',body))}
  const hasF=S.includes('fridge'),hasS=S.includes('shopping'),half=hasF&&hasS?' half':'';
  if(hasS){const a=shop();
   h.push(card('shopping','pink'+half,ICO('shopping'),'장볼 것',a.length?a.length+'개':'',a.length?`<div class="kt-chips">${a.slice(0,6).map(x=>`<span>${E(x)}</span>`).join('')}${a.length>6?`<span>+${a.length-6}</span>`:''}</div>`:'<div class="kt-empty">살 게 없어요</div>'))}
  if(hasF){const r=(window.famFridgeRecs?famFridgeRecs():[]).slice(0,4);
   h.push(card('rec','lav'+half,POT,'뭐 해 먹지?','',r.length?`<div class="kt-chips">${r.map(x=>`<span>${E(x.n)}</span>`).join('')}</div>`:'<div class="kt-empty">냉장고에 재료를 넣으면 골라 드려요</div>'));
   const a=window.famFridgeSoon?famFridgeSoon():[];
   h.push(card('fridge','pink',ICO('fridge'),'냉장고 · 곧 먹을 것',a.length?a.length+'개':'',a.length?`<div class="kt-chips">${a.slice(0,6).map(x=>`<span>${E(x.name)}${x.left!=null?`<i>${x.left<0?'지남':x.left===0?'D-day':'D-'+x.left}</i>`:x.old?'<i>오래됨</i>':''}</span>`).join('')}</div>`:'<div class="kt-empty">급한 음식이 없어요</div>'))}
  sec.innerHTML=`<h2>${POT}작은부엌</h2><div class="kt-sub">오늘 우리 집 부엌을 한눈에 봐요</div><div class="kt-grid">${h.join('')}</div>`}
 const NAV='<span class="kt-nav"><button type="button" data-knav="back" aria-label="작은부엌으로">‹</button><button type="button" data-knav="home" aria-label="홈으로"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11.5 12 5l8 6.5M6.5 10v8.5h11V10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button></span>';
 let cur='';
 const head=t=>{const sc=document.getElementById(t);if(!sc)return null;if(t==='meals')return sc.querySelector('#mealsPageTitle')&&sc.querySelector('#mealsPageTitle').parentElement;if(t==='fridge')return sc.querySelector('.fr-head .fr-hbtn')||sc.querySelector('.fr-head');const h=sc.querySelector('h2');if(h){h.classList.add('kt-hrow')}return h};
 const ensure=()=>{['meals','shopping','fridge'].forEach(t=>{const sc=document.getElementById(t);if(!sc)return;const want=cur===t;const has=sc.querySelector('.kt-nav');if(want&&!has){const h=head(t);if(h){const bs=[...h.querySelectorAll(':scope>button')];if(t==='shopping'&&bs.length)bs[0].classList.add('kt-push');h.insertAdjacentHTML('beforeend',NAV)}}else if(!want&&has)has.remove()})};
 const recT=()=>{const f=document.getElementById('fridge');if(!f||!f.classList.contains('kt-rec'))return;const h=f.querySelector('.fr-head h2');if(h&&/추천 요리/.test(h.textContent)&&!h.__kt){h.__kt=1;[...h.childNodes].forEach(n=>{if(n.nodeType===3&&/추천 요리/.test(n.textContent))n.textContent='뭐 해 먹지?'})}};
 const obs=new MutationObserver(()=>{if(cur&&cur!=='kitchen')ensure();recT()});
 const watch=()=>['meals','shopping','fridge'].forEach(t=>{const sc=document.getElementById(t);if(sc&&!sc.__ktw){sc.__ktw=1;obs.observe(sc,{childList:true})}});
 const place=(tab,ing)=>{{const f=document.getElementById('fridge');if(f)f.classList.remove('kt-rec')}const isK=K.some(k=>k[0]===tab)&&!ing;tile.classList.toggle('selected',isK);cur=isK?tab:'';
  if(tab==='kitchen')render();watch();ensure()};
 const wrap=()=>{const o=window.show;if(typeof o!=='function'||o.__kit)return;const w=function(tab){const r=o.apply(this,arguments);try{place(tab,tab==='ingredients')}catch(e){}return r};w.__kit=1;window.show=w};
 wrap();setTimeout(wrap,0);window.addEventListener('load',()=>setTimeout(wrap,50));
 tile.addEventListener('click',()=>{wrap();if(!subOn().length)return;window.show('kitchen')});
 const top=t=>setTimeout(()=>{const el=document.getElementById(t);if(!el)return;const y=el.getBoundingClientRect().top+scrollY-10;if(scrollY>y)window.scrollTo({top:y})},30);
 sec.addEventListener('click',e=>{const c=e.target.closest('[data-kgo]');if(!c)return;wrap();const g=c.dataset.kgo;if(g==='rec'){window.show('fridge');try{window.famFridgeView&&famFridgeView('rec')}catch(x){}const f=document.getElementById('fridge');if(f)f.classList.add('kt-rec');recT();top('fridge');return}window.show(g);top(g)});
 window.famKitchenGo=g=>{wrap();if(g==='rec'){window.show('fridge');try{window.famFridgeView&&famFridgeView('rec')}catch(x){}const f=document.getElementById('fridge');if(f)f.classList.add('kt-rec');cur='fridge';ensure();recT();top('fridge');return}window.show(g);top(g)};
 document.addEventListener('click',e=>{const b=e.target.closest('[data-knav]');if(!b)return;e.preventDefault();e.stopPropagation();wrap();if(b.dataset.knav==='back'){window.show('kitchen');top('kitchen')}else{window.show('home');window.scrollTo({top:0})}},true);
 window.addEventListener('family-data-changed',()=>{if(!sec.classList.contains('hidden'))render()});
 const vis=()=>{if(!subOn().length){tile.style.display='none';tile.dataset.famOff='1'}else{tile.style.display='';delete tile.dataset.famOff}};
 const wa=()=>{const o=window.applyFamilyFeatures;if(typeof o!=='function'||o.__kit)return;const w=function(){const r=o.apply(this,arguments);try{vis();window.recolorFamilyTiles&&recolorFamilyTiles()}catch(e){}return r};w.__kit=1;window.applyFamilyFeatures=w};
 wa();setTimeout(()=>{wa();vis();try{window.recolorFamilyTiles&&recolorFamilyTiles()}catch(e){}},0);
})();

/* ===== 백업하기 · 불러오기 (기기에 파일로) ===== */
(()=>{
 const SKIP=new Set(['family_cloudFamilyId','family_inviteCode','family_lastCloudUpdate']);
 const EXTRA=['growthMeasurements'];
 const toast2=m=>{try{window.toast?toast(m):alert(m)}catch(e){}};
 const idb=()=>new Promise((res,rej)=>{const r=indexedDB.open('famDiary',1);r.onupgradeneeded=()=>r.result.createObjectStore('p');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});
 const allPhotos=async()=>{try{const db=await idb();return await new Promise(r=>{const out={},q=db.transaction('p').objectStore('p').openCursor();q.onsuccess=()=>{const c=q.result;if(c){out[c.key]=c.value;c.continue()}else r(out)};q.onerror=()=>r(out)})}catch(e){return {}}};
 const putPhotos=async P=>{try{const db=await idb();await new Promise(r=>{const t=db.transaction('p','readwrite');const st=t.objectStore('p');Object.entries(P||{}).forEach(([k,v])=>st.put(v,k));t.oncomplete=()=>r();t.onerror=()=>r()})}catch(e){}};
 const DK=()=>{const d=new Date(),p=n=>String(n).padStart(2,'0');return d.getFullYear()+p(d.getMonth()+1)+p(d.getDate())+'-'+p(d.getHours())+p(d.getMinutes())};
 async function backup(){const ls={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&((k.startsWith('family_')&&!SKIP.has(k))||EXTRA.includes(k)))ls[k]=localStorage.getItem(k)}
  const data={app:'woojun-family',v:1,at:new Date().toISOString(),ls,photos:await allPhotos()};
  const name='우준앱-백업-'+DK()+'.json',blob=new Blob([JSON.stringify(data)],{type:'application/json'});
  try{const f=new File([blob],name,{type:'application/json'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'우준앱 백업'});toast2('백업 파일을 만들었어요');return}}catch(e){if(e&&e.name==='AbortError')return}
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000);toast2('백업 파일을 저장했어요')}
 function restore(){const inp=document.createElement('input');inp.type='file';inp.accept='application/json,.json';inp.onchange=async()=>{const f=inp.files[0];if(!f)return;let d=null;try{d=JSON.parse(await f.text())}catch(e){}
  if(!d||d.app!=='woojun-family'||!d.ls){toast2('우준앱 백업 파일이 아니에요');return}
  const when=(d.at||'').slice(0,16).replace('T',' '),n=Object.keys(d.ls).length,pc=Object.keys(d.photos||{}).length;
  const go=async()=>{for(let i=localStorage.length-1;i>=0;i--){const k=localStorage.key(i);if(k&&k.startsWith('family_')&&!SKIP.has(k)&&!(k in d.ls))localStorage.removeItem(k)}Object.entries(d.ls).forEach(([k,v])=>{if(!SKIP.has(k))localStorage.setItem(k,v)});await putPhotos(d.photos);toast2('백업을 불러왔어요. 가족 기기에도 맞춰져요');setTimeout(()=>location.reload(),1600)};
  if(window.FamilyConfirm)FamilyConfirm({title:'백업 불러오기',msg:`${when} 백업으로 되돌릴까요?`,lines:[`기록 ${n}가지 · 일기 사진 ${pc}장`,'지금 기록은 백업 내용으로 바뀌고, 가족 기기에도 똑같이 맞춰져요'],okText:'불러오기',noText:'취소',onOk:go});else if(confirm(`${when} 백업으로 되돌릴까요?`))go()};inp.click()}
 const bind=()=>{const b=document.getElementById('famBackupBtn'),r=document.getElementById('famRestoreBtn');if(b&&!b.__bk){b.__bk=1;b.onclick=()=>backup().catch(e=>toast2('백업하지 못했어요'))}if(r&&!r.__bk){r.__bk=1;r.onclick=restore}};
 bind();setTimeout(bind,1000);window.famBackup={backup,restore};
})();

/* ===== 패드: 왼쪽은 홈(넘겨보기 그대로), 오른쪽 칸에 누른 화면 ===== */
(()=>{const mq=matchMedia('(min-width:760px)');let R=null;
 const apply=()=>{const P=document.getElementById('famPager');if(!P)return;const S=[...document.querySelectorAll('main section')];
  if(mq.matches){if(!R){R=document.createElement('div');R.id='ipadRight';P.after(R)}document.body.classList.add('ipad2');S.forEach(s=>{if(s.parentElement!==R)R.append(s)})}
  else if(R){document.body.classList.remove('ipad2');const p1=P.querySelector('.fp-page[data-p="1"]');if(p1)S.forEach(s=>p1.append(s))}
  try{window.dispatchEvent(new Event('resize'))}catch(e){}};
 const go=()=>{apply();setTimeout(apply,800);setTimeout(apply,2500)};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
 try{mq.addEventListener('change',apply)}catch(e){mq.addListener&&mq.addListener(apply)}
 /* 오른쪽 칸에서 화면을 열면 오른쪽 칸 맨 위로 */
 const ow=()=>{const o=window.show;if(typeof o!=='function'||o.__ip)return;const w=function(){const r=o.apply(this,arguments);try{if(R&&document.body.classList.contains('ipad2'))R.scrollTop=0}catch(e){}return r};w.__ip=1;window.show=w};setTimeout(ow,1200);setTimeout(ow,3000);
})();
