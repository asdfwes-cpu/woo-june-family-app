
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
 const card=(go,cls,ic,title,n,body)=>`<div class="kt-card ${cls}" data-kgo="${go}" role="button" tabindex="0"><button type="button" class="kt-h" data-kgo="${go}"><span class="ic">${ic}</span><span class="tt">${title}</span>${n?`<span class="n">${n}</span>`:''}<span class="ar">›</span></button>${body}</div>`;
 function render(){
  const S=subOn().map(k=>k[0]),h=[];
  if(S.includes('meals')){const m=meals(),n=m.length;
   const body=!n?'<div class="kt-empty">오늘 식단을 아직 안 넣었어요. 눌러서 넣어요</div>':n===1?`<div class="kt-rows"><div class="kt-pn">${E(m[0][0])}</div>${m[0][1].map(([t,v])=>`<div class="kt-row"><b>${t}</b><span>${E(v)}</span></div>`).join('')}</div>`:`<div class="kt-ppl n${Math.min(n,4)}">${m.map(([nm,r])=>`<div class="kt-p"><div class="kt-pn">${E(nm)}</div>${r.map(([t,v])=>`<div class="kt-pr"><b>${t}</b><span>${E(v)}</span></div>`).join('')}</div>`).join('')}</div>`;
   h.push(card('meals','lav',ICO('meals'),'오늘 식단','',body))}
  const hasF=S.includes('fridge'),hasS=S.includes('shopping'),half=hasF&&hasS?' half':'';
  if(hasS){const a=shop();
   h.push(card('shopping','pink'+half,ICO('shopping'),'장볼 것',a.length?a.length+'개':'',a.length?`<div class="kt-chips">${a.slice(0,6).map(x=>`<span>${E(x)}</span>`).join('')}${a.length>6?`<span>+${a.length-6}</span>`:''}</div>`:'<div class="kt-empty">살 게 없어요</div>'))}
  if(hasF){const pl=(window.famFridgePlans?famFridgePlans():[]).slice(0,3),r=(window.famFridgeRecs?famFridgeRecs():[]).filter(x=>!pl.some(p=>p.n===x.n)).slice(0,Math.max(1,4-pl.length));
   h.push(card('rec','lav'+half,POT,'뭐 해 먹지?','',(pl.length||r.length)?`<div class="kt-chips">${pl.map(x=>{const ok=x.m.filter(v=>v.have).length;return `<span class="kt-plan">★ ${E(x.n)}${x.m.length?` <small>${ok}/${x.m.length}</small>`:''}</span>`}).join('')}${r.map(x=>`<span>${E(x.n)}</span>`).join('')}</div>`:'<div class="kt-empty">냉장고에 재료를 넣으면 골라 드려요</div>'));
   const a=window.famFridgeSoon?famFridgeSoon():[];
   h.push(card('fridge','pink',ICO('fridge'),'냉장고 · 곧 먹을 것',a.length?a.length+'개':'',a.length?`<div class="kt-chips">${a.slice(0,6).map(x=>`<span>${E(x.name)}${x.left!=null?`<i>${x.left<0?'지남':x.left===0?'D-day':'D-'+x.left}</i>`:x.old?'<i>오래됨</i>':''}</span>`).join('')}</div>`:'<div class="kt-empty">급한 음식이 없어요</div>'))}
  sec.innerHTML=`<h2>${POT}작은부엌</h2><div class="kt-sub">오늘 우리 집 부엌을 한눈에 봐요</div><div class="kt-grid">${h.join('')}</div>`}
 const NAV='<span class="kt-nav"><button type="button" data-knav="back" aria-label="작은부엌으로">‹</button><button type="button" data-knav="home" aria-label="작은부엌 첫 화면으로"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11.5 12 5l8 6.5M6.5 10v8.5h11V10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button></span>';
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
 document.addEventListener('click',e=>{const b=e.target.closest('[data-knav]');if(!b)return;e.preventDefault();e.stopPropagation();wrap();const inRec=(()=>{const f=document.getElementById('fridge');return f&&f.classList.contains('kt-rec')&&!f.classList.contains('hidden')})();/* 작은부엌 안의 페이지: 집 버튼도 작은부엌 첫 화면으로 */void inRec;window.show('kitchen');top('kitchen')},true);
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
  const go=async()=>{for(let i=localStorage.length-1;i>=0;i--){const k=localStorage.key(i);if(k&&k.startsWith('family_')&&!SKIP.has(k)&&!(k in d.ls))localStorage.removeItem(k)}Object.entries(d.ls).forEach(([k,v])=>{if((k.startsWith('family_')||EXTRA.includes(k))&&typeof v==='string'&&!SKIP.has(k))localStorage.setItem(k,v)});await putPhotos(d.photos);toast2('백업을 불러왔어요. 가족 기기에도 맞춰져요');setTimeout(()=>location.reload(),1600)};
  if(window.FamilyConfirm)FamilyConfirm({title:'백업 불러오기',msg:`${when} 백업으로 되돌릴까요?`,lines:[`기록 ${n}가지 · 일기 사진 ${pc}장`,'지금 기록은 백업 내용으로 바뀌고, 가족 기기에도 똑같이 맞춰져요'],okText:'불러오기',noText:'취소',onOk:go});else if(confirm(`${when} 백업으로 되돌릴까요?`))go()};inp.click()}
 const bind=()=>{const b=document.getElementById('famBackupBtn'),r=document.getElementById('famRestoreBtn');if(b&&!b.__bk){b.__bk=1;b.onclick=()=>backup().catch(e=>toast2('백업하지 못했어요'))}if(r&&!r.__bk){r.__bk=1;r.onclick=restore}};
 bind();setTimeout(bind,1000);window.famBackup={backup,restore};
})();

/* ===== 패드: 왼쪽은 폰과 똑같이, 왼쪽 화면에서 한 번 더 누른 것은 오른쪽 칸에 (두 칸은 따로 스크롤) ===== */
(()=>{const mq=matchMedia('(min-width:760px)');let R=null,L=null,cur=null,busy=0,fHome=null;const PANES={};
 const on=()=>!!R&&document.body.classList.contains('ipad2');
 const mark=()=>{if(!R)return;const kids=[...R.children].filter(x=>!x.classList.contains('ipr-x')&&x.id!=='pcW');let top=null;for(let k=kids.length-1;k>=0;k--){const x=kids[k];if(!x.hidden&&!(x.tagName==='SECTION'&&x.classList.contains('hidden'))){top=x;break}}kids.forEach(x=>x.classList.toggle('ipr-top',x===top));R.classList.toggle('has',!!top);R.classList.toggle('sec',!!top&&top.tagName==='SECTION');/* 업데이트 내역은 홈에서 위젯 자리만 씀(세로 패드는 위젯이 아래에 있어 반반) */R.classList.toggle('nw',!!top&&top.classList.contains('news-wrap')&&!document.body.classList.contains('pv')&&!document.body.classList.contains('pcal')&&!document.querySelector('#ipadLeft .fp-page>section:not(.hidden)'))};
 const back=()=>{if(!cur)return;const {s,par,nx}=cur;cur=null;try{if(nx&&nx.parentNode===par)par.insertBefore(s,nx);else par.append(s)}catch(e){}s.classList.add('hidden');s.classList.remove('kt-rec');mark()};
 const putR=id=>{const s=document.getElementById(id);if(!s||!R)return false;if(!(cur&&cur.s===s)){back();cur={s,par:s.parentElement,nx:s.nextSibling};}R.append(s);s.classList.remove('hidden');mark();R.scrollTop=0;return true};
 /* 섹션 안의 한 부분(타임라인·성장 그래프)을 오른쪽 칸으로 */
 const pane=(k,title,els,onClose)=>{if(PANES[k]){R.append(PANES[k].box);mark();return PANES[k]}const box=document.createElement('div');box.className='ipr-pane';box.dataset.k=k;box.innerHTML=`<div class="ipr-ph2"><b>${title}</b><button type="button" class="btn ipr-pc">닫기</button></div>`;
  const keep=els.filter(Boolean).map(el=>{const ph=document.createComment('ipr');el.before(ph);box.append(el);return [el,ph]});R.append(box);PANES[k]={box,keep,onClose};box.querySelector('.ipr-pc').onclick=()=>{const f=PANES[k]&&PANES[k].onClose;unpane(k);f&&f()};mark();R.scrollTop=0;return PANES[k]};
 const unpane=k=>{const P=PANES[k];if(!P)return;delete PANES[k];P.keep.forEach(([el,ph])=>{try{ph.replaceWith(el)}catch(e){}});P.box.remove();mark()};
 window.famRightClose=back;
 /* 새 기록 추가 창 → 오른쪽 칸의 한 페이지 */
 const syncForm=()=>{const f=document.getElementById('calendarEntryForm');if(!f)return;const vis=f.classList.contains('calendar-entry-modal-form')&&!f.classList.contains('hidden')&&getComputedStyle(f).display!=='none';
  if(on()&&vis){if(f.parentElement!==R){if(!fHome)fHome={par:f.parentElement,nx:f.nextSibling};R.append(f);mark();R.scrollTop=0}}
  else if(fHome&&f.parentElement===R){const {par,nx}=fHome;fHome=null;try{if(nx&&nx.parentNode===par)par.insertBefore(f,nx);else par.append(f)}catch(e){document.body.append(f)}mark()}};
 /* 큰 창 → 오른쪽 칸, 작은 팝업은 그대로 */
 const BIG=/tl-sheet|mh-sheet|rc-wrap|rc-book-wrap|md-my-sheet|lgh-sheet|news-wrap|hw-wrap|db-full|family-history-screen/;
 const takeSheet=w=>{if(!on()||!w||w.parentElement!==document.body)return;const c=w.firstElementChild;const big=BIG.test(w.className)||(c&&c.offsetHeight>innerHeight*.62);if(!big)return;w.classList.add('ipr-sheet');R.append(w);mark();R.scrollTop=0;
  if(w.classList.contains('family-history-screen')&&!w.__ipo){w.__ipo=1;new MutationObserver(()=>{if(!w.hidden&&R.lastElementChild!==w){R.append(w);R.scrollTop=0}mark()}).observe(w,{attributes:true,attributeFilter:['hidden']})}};
 /* 왼쪽에서 다른 화면을 열면 오른쪽에 있던 것은 모두 닫아요 */
 const closeAll=()=>{back();Object.keys(PANES).forEach(k=>{const f=PANES[k].onClose;unpane(k);f&&f()});if(R){R.querySelectorAll('.ipr-sheet').forEach(w=>{if(w.classList.contains('family-history-screen'))w.hidden=true;else w.remove()})}
  const f=document.getElementById('calendarEntryForm');if(f&&f.parentElement===R){const c=document.getElementById('cancelCalendarEntry');if(c)c.click()}mark()};
 /* 육아 기록 타임라인 → 오른쪽 */
 let tlBusy=0;const tlSync=()=>{if(tlBusy)return;const T=document.getElementById('timeline'),B=document.getElementById('tlModeBtn');if(!T||!B)return;const view=!window.__famTlStay&&B.textContent.trim()!=='타임라인';
  tlBusy=1;try{if(on()&&view){pane('tl','육아 타임라인',['tlViews','tlDayNav','tlMonthNav','tlAgo','tlList','tlWeekView'].map(id=>document.getElementById(id)),()=>{if(B.textContent.trim()!=='타임라인')B.click()});
    if(T.classList.contains('tl-view')){T.classList.remove('tl-view');T.classList.add('tl-write')}const dv=document.getElementById('tlDayView');if(dv&&dv.hidden)dv.hidden=false;const wv=document.getElementById('tlWeekView'),li=document.getElementById('tlList');if(li&&wv)li.style.display=wv.hidden?'':'none';const ag=document.getElementById('tlAgo');if(ag)ag.hidden=false;B.textContent='타임라인 닫기'}
   else if(PANES.tl){unpane('tl');const li=document.getElementById('tlList');if(li)li.style.display=''}}finally{setTimeout(()=>{tlBusy=0},0)}};
 /* 성장발달: 성장 그래프·타임라인 → 오른쪽 */
 const grView=v=>({chart:document.getElementById('growthChartPane'),records:document.getElementById('growthRecords')})[v];
 const grClick=e=>{if(!on())return;const b=e.target.closest&&e.target.closest('#growthNav [data-growth-view]');if(!b)return;const v=b.dataset.growthView,k='gr-'+v;
  if(PANES[k]){e.stopImmediatePropagation();e.preventDefault();unpane(k);b.textContent=b.dataset.label||b.textContent;return}
  setTimeout(()=>{Object.keys(PANES).filter(x=>x.startsWith('gr-')).forEach(unpane);const el=grView(v);if(!el)return;el.classList.add('active');pane(k,b.dataset.label||(v==='chart'?'성장 그래프':'타임라인'),[el],()=>{document.querySelectorAll('#growthNav [data-growth-view]').forEach(x=>{x.textContent=x.dataset.label||x.textContent})});
   const en=document.querySelector('#growthManagementPane .growth-entry-card');if(en)en.classList.add('active');document.querySelectorAll('#growthNav [data-growth-view]').forEach(x=>{x.classList.remove('active');x.textContent=x.dataset.label||x.textContent});b.textContent=(b.dataset.label||'')+' 닫기'},0)};
 /* 넓은 컴퓨터: 세 페이지. 위는 제목·앱 버튼(pcT), 아래는 캘린더(pcA) | 오늘 하루(pcD) | 위젯(pcW). 버튼을 누르면 위젯 자리에 그 화면(ipadLeft) */
 const mq3=matchMedia('(min-width:1200px) and (hover:hover) and (pointer:fine)');
 const mqT=matchMedia('(min-width:760px) and (min-height:600px)'),mqV=matchMedia('(orientation:portrait)');/* 패드: 컴퓨터와 같은 테마(pad), 세로면 pv */
 const pc=()=>{const b=document.body,pad=!mq3.matches&&mqT.matches,want=(mq3.matches||pad)&&on(),pv=want&&pad&&mqV.matches,same=want===b.classList.contains('pc3');b.classList.toggle('pad',want&&pad);if(b.classList.contains('pv')!==pv){b.classList.toggle('pv',pv);try{mark()}catch(e){}if(same&&want){try{window.famApplyHomeOrder&&famApplyHomeOrder()}catch(e){}}}if(same)return;
  if(want&&!document.getElementById('pcA')){const a=document.createElement('div');a.id='pcA';L.before(a);const w=document.createElement('div');w.id='pcW';R.append(w);}
  b.classList.toggle('pc3',want);try{window.famPcFrame&&famPcFrame(want)}catch(e){console.error(e)}try{window.famApplyHomeOrder&&famApplyHomeOrder()}catch(e){console.error(e)}};
 try{[mq3,mqT,mqV].forEach(m=>m.addEventListener('change',()=>pc()))}catch(e){}
 const apply=()=>{const P=document.getElementById('famPager');if(!P)return;const M=P.parentElement;
  if(mq.matches){if(!R){L=document.createElement('div');L.id='ipadLeft';M.insertBefore(L,P);L.append(P);const ft=M.querySelector(':scope>.foot');if(ft)L.append(ft);
    R=document.createElement('div');R.id='ipadRight';R.innerHTML='<button type="button" class="ipr-x" aria-label="닫기">✕</button>';L.after(R);R.querySelector('.ipr-x').onclick=back;
    new MutationObserver(()=>{if(cur&&!R.contains(cur.s))cur=null;mark()}).observe(R,{childList:true})}
   document.body.classList.add('ipad2');pc()}
  else{closeAll();document.body.classList.remove('ipad2');pc()}
  syncForm();try{window.dispatchEvent(new Event('resize'))}catch(e){}};
 const go=()=>{apply();setTimeout(apply,800);/* 화면을 반으로 접거나 펼 때(분할 화면) 바로 한 페이지/두 페이지로 바꿈 */try{mq.addEventListener('change',()=>{apply();setTimeout(()=>{try{tlSync()}catch(e){}},50)})}catch(e){try{mq.addListener(apply)}catch(_){}}
  const f=document.getElementById('calendarEntryForm');if(f)new MutationObserver(syncForm).observe(f,{attributes:true,attributeFilter:['class','style']});setInterval(syncForm,800);
  new MutationObserver(ms=>{if(!on())return;ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1&&/fvc-wrap|db-ov|family-history-screen/.test(n.className||''))requestAnimationFrame(()=>takeSheet(n))}))}).observe(document.body,{childList:true});
  const T=document.getElementById('timeline'),B=document.getElementById('tlModeBtn');if(T)new MutationObserver(tlSync).observe(T,{attributes:true,attributeFilter:['class']});if(B)new MutationObserver(tlSync).observe(B,{childList:true,characterData:true,subtree:true});
  document.addEventListener('click',grClick,true)};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
 try{mq.addEventListener('change',apply)}catch(e){mq.addListener&&mq.addListener(apply)}
 /* 작은부엌 카드 제목 → 오른쪽 칸 */
 const hk=()=>{const o=window.famKitchenGo;if(typeof o!=='function'||o.__ip)return;const w=function(g){if(!on())return o.apply(this,arguments);
   const sec=g==='rec'?'fridge':g,keep=[...document.querySelectorAll('main section')].filter(x=>!x.classList.contains('hidden')&&!R.contains(x)),y=L?L.scrollTop:0;
   closeAll();busy=1;try{window.show(sec)}catch(x){}busy=0;keep.forEach(x=>x.classList.remove('hidden'));if(putR(sec)&&g==='rec'){try{window.famFridgeView&&famFridgeView('rec')}catch(x){}document.getElementById('fridge').classList.add('kt-rec')}if(L)L.scrollTop=y};w.__ip=1;window.famKitchenGo=w};
 const ow=()=>{const o=window.show;if(typeof o!=='function'||o.__ip)return;const w=function(){if(!busy&&on())closeAll();return o.apply(this,arguments)};w.__ip=1;window.show=w};
 [600,1500,3000].forEach(t=>setTimeout(()=>{hk();ow()},t));
 document.addEventListener('click',e=>{if(!on())return;const b=e.target.closest&&e.target.closest('#kitchen [data-kgo]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();hk();window.famKitchenGo(b.dataset.kgo)},true);
})();

/* ===== 일정 공유 / 나만 보기: 직접 그린 그림 + 작은 팝업 ===== */
(()=>{const IC={shared:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8.5" cy="8.2" r="3.2" fill="#f7b6cd"/><path d="M3.4 19.5c0-3.3 2.3-5.6 5.1-5.6s5.1 2.3 5.1 5.6z" fill="#f7b6cd"/><circle cx="16.2" cy="9.4" r="2.8" fill="#c9b6f2"/><path d="M11.9 19.5c.2-2.9 2-4.8 4.3-4.8s4.1 1.9 4.3 4.8z" fill="#c9b6f2"/><path d="M12.4 4.3c.6-1.1 2.3-.9 2.3.4 0 1-1.6 1.9-2.3 2.5-.7-.6-2.3-1.5-2.3-2.5 0-1.3 1.7-1.5 2.3-.4z" fill="#ff8fb1"/></svg>',
  private:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" fill="none" stroke="#b49ad6" stroke-width="2.2" stroke-linecap="round"/><rect x="4.8" y="10.2" width="14.4" height="10.3" rx="3.6" fill="#e7dcff" stroke="#c9b6f2" stroke-width="1"/><path d="M12 13.6c.5-.9 1.9-.7 1.9.3 0 .8-1.3 1.6-1.9 2.1-.6-.5-1.9-1.3-1.9-2.1 0-1 1.4-1.2 1.9-.3z" fill="#ff8fb1"/></svg>'},NM={shared:'일정 공유',private:'나만 보기'};
 const mk=()=>{const sel=document.getElementById('calendarVisibility');if(!sel||sel.__vb)return;sel.__vb=1;sel.style.setProperty('display','none','important');
  const b=document.createElement('button');b.type='button';b.className='vis-btn';sel.after(b);
  const paint=()=>{const v=sel.value==='private'?'private':'shared';if(b.dataset.v===v)return;b.dataset.v=v;b.innerHTML=`${IC[v]}<span>${NM[v]}</span><i class="vis-car"></i>`};paint();setInterval(paint,500);
  b.onclick=e=>{e.stopPropagation();const old=document.querySelector('.vis-pop');if(old){old.remove();return}const r=b.getBoundingClientRect(),p=document.createElement('div');p.className='vis-pop';p.style.left=Math.max(8,Math.min(innerWidth-228,r.left))+'px';p.style.top=(r.bottom+6)+'px';p.innerHTML=Object.keys(NM).map(k=>`<button type="button" data-vk="${k}" class="${sel.value===k?'on':''}">${IC[k]}<span>${NM[k]}</span></button>`).join('');document.body.append(p);
   p.onclick=ev=>{const k=ev.target.closest('[data-vk]');if(!k)return;sel.value=k.dataset.vk;sel.dispatchEvent(new Event('change',{bubbles:true}));paint();p.remove()};
   setTimeout(()=>document.addEventListener('click',function cl(ev){if(!p.contains(ev.target)){p.remove();document.removeEventListener('click',cl,true)}},true),0)}};
 const go=()=>{mk();setTimeout(mk,1500)};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()})();

/* ===== 화면이 옆으로 밀리지 않게 (입력칸을 누르면 아이패드가 옆으로 끌어당기는 것 막기) ===== */
(()=>{const fix=e=>{const t=e.target;if(t&&t.nodeType===1&&t.scrollLeft&&(t.classList.contains('fp-clip')||t.id==='ipadLeft'||t.id==='ipadRight'||t.classList.contains('fp-page')||t.classList.contains('fp-track')))t.scrollLeft=0};
 document.addEventListener('scroll',fix,true);
 document.addEventListener('focusin',()=>setTimeout(()=>{document.querySelectorAll('#famPager .fp-clip,#famPager .fp-track,#famPager .fp-page,#ipadLeft,#ipadRight').forEach(x=>{if(x.scrollLeft)x.scrollLeft=0})},60),true)})();

/* ===== 육아 기록 이유식: '처음 먹었어요' → 식재료에 저절로 ===== */
(()=>{const CAT=[['곡류',/쌀|현미|찹쌀|오트|귀리|보리|밀|수수|퀴노아|기장|옥수수|감자|고구마|떡|면|빵/],['육류',/소고기|쇠고기|한우|돼지|닭|오리|양고기|고기|안심|등심/],['해산물',/생선|대구|연어|흰살|새우|게|조개|굴|멸치|김|미역|다시마|전복|가자미|광어|명태|북어/],['달걀',/달걀|계란|노른자|흰자/],['콩·두부',/콩|두부|두유|낫토|완두/],['유제품',/우유|치즈|요거트|요구르트|버터|분유/],['버섯',/버섯/],['과일',/사과|배|바나나|딸기|블루베리|포도|귤|오렌지|복숭아|자두|키위|망고|수박|참외|아보카도|감$|홍시|무화과|체리|멜론/],['견과·씨앗',/땅콩|호두|아몬드|잣|깨|참깨|들깨|캐슈|밤/],['양념',/소금|간장|된장|설탕|참기름|들기름|식초/],['채소',/.+/]];
 const cat=n=>(CAT.find(([,r])=>r.test(n))||['기타'])[0];
 const clean=s=>String(s||'').replace(/(죽|미음|퓨레|퓌레|무른밥|진밥|볶음|찜|국|수프|스프|조림|전|무침)$/,'').trim();
 const mk=()=>{const w=document.getElementById('tlFoodMenuWrap'),inp=document.getElementById('tlFoodMenu');if(!w||!inp||document.getElementById('tlFirstBtn'))return;
  w.insertAdjacentHTML('beforeend',`<div class="tl-first"><button type="button" class="cp-chip" id="tlFirstBtn">처음 먹은 재료가 있어요</button><input id="tlFirstIng" class="field" placeholder="처음 먹은 재료 (여러 개는 쉼표로)" hidden></div><small class="muted tl-first-h" hidden>저장하면 식재료에 저절로 들어가요</small>`);
  const b=document.getElementById('tlFirstBtn'),f=document.getElementById('tlFirstIng'),h=w.querySelector('.tl-first-h');
  b.onclick=()=>{const on=!b.classList.contains('on');b.classList.toggle('on',on);f.hidden=!on;h.hidden=!on;if(on&&!f.value){const words=inp.value.trim().split(/\s+/).map(clean).filter(Boolean);f.value=words.join(', ')}if(on)f.focus()};
  const sv=document.getElementById('tlSave');if(sv&&!sv.__first){sv.__first=1;sv.addEventListener('click',()=>{if(!b.classList.contains('on'))return;const names=f.value.split(/[,，]/).map(x=>clean(x)).filter(Boolean);if(!names.length)return;const date=(document.getElementById('tlDate')||{}).value||new Date().toISOString().slice(0,10);
   setTimeout(()=>{try{const parse=k=>{try{const v=JSON.parse(localStorage.getItem(k)||'[]');return Array.isArray(v)?v:[]}catch(e){return []}};const a=parse('family_ingredients').length>=parse('ingredients').length?parse('family_ingredients'):parse('ingredients');let n=0;
    names.forEach(nm=>{if(a.some(x=>(x.name||'')===nm))return;a.push({name:nm,date,age:'',category:cat(nm),rating:3,allergy:false,allergyTypes:[],allergyEtc:'',memo:'육아 기록 이유식에서 처음 먹었어요'});n++});
    localStorage.setItem('ingredients',JSON.stringify(a));localStorage.setItem('family_ingredients',JSON.stringify(a));try{window.dispatchEvent(new CustomEvent('family-data-changed',{detail:{key:'family_ingredients'}}))}catch(e){}
    b.classList.remove('on');f.value='';f.hidden=true;h.hidden=true;try{window.toast&&toast(n?`새 재료 ${n}개를 식재료에 넣었어요`:'이미 식재료에 있는 재료예요')}catch(e){}}catch(e){}},50)},true)}};
 const go=()=>{mk();setTimeout(mk,1200);setTimeout(mk,3000)};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()})();

/* ===== 육아 기록: 하루씩 왔다 갔다 (‹ ›) ===== */
(()=>{const W=['일','월','화','수','목','금','토'];const D=()=>document.getElementById('tlDate');
 const move=n=>{const d=D();if(!d)return;const t=new Date((d.value||new Date().toISOString().slice(0,10))+'T12:00:00');t.setDate(t.getDate()+n);const v=`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,'0')}-${String(t.getDate()).padStart(2,'0')}`;d.value=v;d.dispatchEvent(new Event('input',{bubbles:true}));d.dispatchEvent(new Event('change',{bubbles:true}));paint()};
 const lab=()=>{const d=D();if(!d||!d.value)return '';const t=new Date(d.value+'T12:00:00');return `${t.getMonth()+1}월 ${t.getDate()}일 (${W[t.getDay()]})`};
 const paint=()=>{document.querySelectorAll('.tl-dn-l').forEach(x=>x.textContent=lab());const p=document.getElementById('tlDatePicker');if(p&&D()&&D().value){const v=D().value.replace(/-/g,'.');if(!p.textContent.includes(v))p.firstChild&&p.firstChild.nodeType===3?p.firstChild.nodeValue=v:null}};
 const btns=big=>`<button type="button" class="tl-dn-b" data-dn="-1" aria-label="전날">‹</button>${big?'<b class="tl-dn-l" role="button" tabindex="0" aria-label="날짜 고르기"></b>':''}<button type="button" class="tl-dn-b" data-dn="1" aria-label="다음날">›</button>`;
 const mk=()=>{const v=document.getElementById('tlViews');if(v&&!document.getElementById('tlDayNav')){v.insertAdjacentHTML('afterend',`<div id="tlDayNav" class="tl-dn">${btns(true)}</div>`)}
  const p=document.getElementById('tlDatePicker')||document.getElementById('tlDate');if(p&&!document.getElementById('tlDayNavL')){const wr=document.createElement('div');wr.className='tl-dn-wrap';p.before(wr);const a=document.createElement('span');a.id='tlDayNavL';a.className='tl-dn sm';a.innerHTML='<button type="button" class="tl-dn-b" data-dn="-1" aria-label="전날">‹</button>';const z=document.createElement('span');z.className='tl-dn sm';z.innerHTML='<button type="button" class="tl-dn-b" data-dn="1" aria-label="다음날">›</button>';wr.append(a,p,z)}paint()};
 document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.tl-dn [data-dn]');if(!b)return;e.preventDefault();move(+b.dataset.dn)});
 const go=()=>{mk();setTimeout(mk,1200);setTimeout(mk,3000);setInterval(()=>{mk();const n=document.getElementById('tlDayNav'),wv=document.getElementById('tlWeekView');if(n&&wv){n.style.display=wv.hidden?'':'none';const mn=document.getElementById('tlMonthNav'),wh=document.getElementById('tlWHead');if(mn)mn.style.display=(wv.hidden||(wh&&wh.style.display!=='none'))?'none':''}},1000)};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()})();
/* ===== 아이패드: 숫자 칸에서 작은 떠 있는 숫자 키패드 대신 큰 키보드 ===== */
/* 숫자 칸은 숫자 키패드가 바로 뜨게: 아이패드 강제 글자 키보드는 끔 */
(()=>{const iPad=false;if(!iPad)return;
 const fix=r=>{(r||document).querySelectorAll('input[inputmode="numeric"],input[inputmode="decimal"],input[inputmode="tel"],input[type="tel"]').forEach(i=>{if(i.dataset.numpad)return;i.dataset.im=i.getAttribute('inputmode')||'';i.setAttribute('inputmode','text');if(i.type==='tel')i.type='text'})};
 const go=()=>{fix();new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes)if(n.nodeType===1){if(n.matches&&n.matches('input'))fix(n.parentNode);else fix(n)}}).observe(document.body,{childList:true,subtree:true});new MutationObserver(ms=>{for(const m of ms){const i=m.target;if(i.tagName==='INPUT'&&!i.dataset.numpad&&/numeric|decimal|tel/.test(i.getAttribute('inputmode')||''))i.setAttribute('inputmode','text')}}).observe(document.body,{attributes:true,attributeFilter:['inputmode'],subtree:true});
  document.addEventListener('focusin',e=>{const i=e.target;if(i&&i.tagName==='INPUT'&&!i.dataset.numpad&&/numeric|decimal|tel/.test(i.getAttribute('inputmode')||''))i.setAttribute('inputmode','text')},true)};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()})();
/* ===== 펜슬 쓰는 동안 손바닥(손가락) 터치 무시: 그림·글씨 칸에서만 ===== */
(()=>{let pen=0;const PW=45000,isPad=t=>t&&t.closest&&t.closest('canvas,[data-draw],.draw-pad,.write-pad');
 addEventListener('pointerdown',e=>{if(e.pointerType==='pen')pen=Date.now()},true);
 addEventListener('touchstart',e=>{if([...e.touches].some(t=>t.touchType==='stylus'))pen=Date.now()},{capture:true,passive:true});
 const pb=e=>{if(e.pointerType==='touch'&&Date.now()-pen<PW&&isPad(e.target)){e.stopImmediatePropagation();if(e.cancelable)e.preventDefault()}};
 ['pointerdown','pointermove','pointerup'].forEach(k=>addEventListener(k,pb,{capture:true,passive:false}));
 const tb=e=>{if(Date.now()-pen>=PW||!isPad(e.target))return;const ts=[...e.changedTouches];if(ts.length&&ts.every(t=>t.touchType!=='stylus')){e.stopImmediatePropagation();if(e.cancelable)e.preventDefault()}};
 ['touchstart','touchmove','touchend'].forEach(k=>addEventListener(k,tb,{capture:true,passive:false}));
 ['mousedown','mousemove'].forEach(k=>addEventListener(k,e=>{if(e.sourceCapabilities&&e.sourceCapabilities.firesTouchEvents&&Date.now()-pen<PW&&isPad(e.target))e.stopImmediatePropagation()},true));
})();

/* ===== 성장 기록(키·몸무게)도 가족 기기끼리 같이 보기 =====
   성장 기록은 기기 안(growthMeasurements)에만 있어서 다른 기기에 안 보였어요.
   클라우드용 사본(family_growthMeasurements)과 지난번 맞춘 모습(famGrowthBase)으로 3방향 합치기:
   한쪽에서 지운 건 지우고, 새로 쓴 건 더하고, 고친 건 고친 쪽을 따라요. */
(()=>{const LK='growthMeasurements',CK='family_growthMeasurements',BK='famGrowthBase';
 const P=k=>{try{return JSON.parse(localStorage.getItem(k)||'{}')||{}}catch(e){return {}}},S=JSON.stringify;
 const idOf=(x,i)=>x&&(x.id||x.date+'|'+(x.height||'')+'|'+(x.weight||'')+'|'+i);
 function merge(){const L=P(LK),C=P(CK),B=P(BK),out={};const keys=new Set([...Object.keys(L),...Object.keys(C)]);
  keys.forEach(k=>{const m=a=>{const o=new Map();(a||[]).forEach((x,i)=>{if(x)o.set(idOf(x,i),x)});return o},l=m(L[k]),c=m(C[k]),b=m(B[k]),r=[];
   new Set([...l.keys(),...c.keys()]).forEach(id=>{const lx=l.get(id),cx=c.get(id),bx=b.get(id);
    if(lx&&cx){r.push(bx&&S(lx)===S(bx)?cx:lx);return}
    if(lx){if(bx&&S(lx)===S(bx))return;r.push(lx);return}/* 다른 기기에서 지움 */
    if(cx){if(bx&&S(cx)===S(bx))return;r.push(cx)}});/* 이 기기에서 지움 */
   if(r.length)out[k]=r.sort((a,b)=>String(b.date||'').localeCompare(String(a.date||'')))});
  const s=S(out);
  if(s!==S(L)){localStorage.setItem(LK,s);try{window.grRecRender&&grRecRender()}catch(e){}try{window.dispatchEvent(new StorageEvent('storage',{key:LK}))}catch(e){}}
  if(s!==S(C)){localStorage.setItem(CK,s);try{window.dispatchEvent(new CustomEvent('family-data-changed',{detail:{key:CK}}))}catch(e){}}
  localStorage.setItem(BK,s)}
 let last='';const tick=()=>{const v=(localStorage.getItem(LK)||'')+'\u0001'+(localStorage.getItem(CK)||'');if(v===last)return;try{merge()}catch(e){console.error(e)}last=(localStorage.getItem(LK)||'')+'\u0001'+(localStorage.getItem(CK)||'')};
 setTimeout(tick,4000);setInterval(tick,3000);window.addEventListener('storage',e=>{if(e.key===CK||e.key===LK)setTimeout(tick,50)})})();
