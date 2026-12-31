
/* 홈 화면: 2페이지(옆으로 넘기기) + 위젯 순서/페이지 설정 + 육아 시계 위젯 */
(function(){
 const $=id=>document.getElementById(id);
 const E=x=>String(x==null?'':x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const HB=[
  {k:'weather',n:'날씨',ic:'☀️',el:['familyWeather'],ck:'[data-feature="weather"]',p:1},
  {k:'menu',n:'앱 버튼 (가족·자녀관리)',ic:'🧸',el:['hgFam','homeAppGrid','hgKid','homeChildGrid'],p:1},
  {k:'cal',n:'우리캘린더',ic:'📅',el:['home'],ck:'[data-feature="t_calendar"]',p:1},
  {k:'baby',n:'육아 기록',ic:'🍼',el:['homeBabyPanel'],ck:'[data-feature="homeBaby"]',p:2},
  {k:'growth',n:'성장발달',ic:'🌱',el:['homeGrowthPanel'],ck:'[data-feature="homeGrowth"]',p:2},
  {k:'tv',n:'TV 시청',ic:'📺',el:['homeTvPanel'],ck:'[data-feature="homeBaby"]',p:2},
  {k:'clothes',n:'이번 주 등원복',ic:'👕',el:['homeClothesPanel'],ck:'#profileShowClothes',p:2},
  {k:'tasks',n:'할 일 한눈에',ic:'💗',el:['homeTasksPanel'],ck:'[data-feature="homeTasks"]',p:2},
  {k:'anniv',n:'기념일·일정',ic:'🗓️',el:['homeAnnivPanel'],ck:'[data-feature="homeAnniv"]',p:2},
  {k:'med',n:'오늘 투약',ic:'💊',el:['homeMedPanel'],ck:'[data-feature="medalarm"]',p:2},
  {k:'meals',n:'오늘 식단',ic:'🍚',el:['homeMealsPanel'],ck:'[data-feature="homeMeals"]',p:2},
  {k:'fridge',n:'냉장고 · 곧 먹어야 할 것',ic:'🧊',el:['homeFridgePanel'],ck:'[data-feature="homeFridge"]',p:2}];
 const DEF=HB.map(b=>b.k),hb=k=>HB.find(b=>b.k===k);
 const J=(k,d)=>{try{const v=JSON.parse(localStorage.getItem('family_'+k)||'null');return v==null?d:v}catch(e){return d}};
 const put=(k,v)=>{try{if(typeof save==='function')save(k,v);else localStorage.setItem('family_'+k,JSON.stringify(v))}catch(x){localStorage.setItem('family_'+k,JSON.stringify(v))}};
 const getOrder=()=>{let o=J('homeOrder',[]);o=(Array.isArray(o)?o:[]).filter(k=>DEF.includes(k));if(!J('homePages',null)){o=DEF.slice()}DEF.forEach((k,i)=>{if(!o.includes(k))o.splice(Math.min(i,o.length),0,k)});return o};
 const getPages=()=>{const p=J('homePages',{})||{},r={};DEF.forEach(k=>r[k]=p[k]===1||p[k]===2?p[k]:hb(k).p);return r};

 /* 넓은 화면(컴퓨터·패드)의 자리: h=가로 a왼쪽 b가운데 c오른쪽, v=세로 a왼쪽 크게 b오른쪽 좁게 c아래 */
 const PCK=['cal','day',...DEF.filter(k=>!['weather','menu','cal'].includes(k))],PCI=k=>k==='day'?{k:'day',n:'오늘 하루',ic:'🕘',el:['homeDayPanel']}:hb(k);
 const pcMode=()=>document.body.classList.contains('pv')?'v':'h';
 const getSlots=m=>{const o=((J('homePc',{})||{})[m])||{},r={a:[],b:[],c:[]},seen=new Set();['a','b','c'].forEach(s=>(Array.isArray(o[s])?o[s]:[]).forEach(k=>{if(PCK.includes(k)&&!seen.has(k)){seen.add(k);r[s].push(k)}}));
  /* 새로 생긴 위젯이나 처음: 캘린더 | 오늘 하루 | 나머지는 지금까지 쓰던 순서 */[...PCK.slice(0,2),...getOrder().filter(k=>PCK.includes(k)&&k!=='cal')].forEach(k=>{if(!seen.has(k)){seen.add(k);r[k==='cal'?'a':k==='day'?'b':'c'].push(k)}});return r};

 /* ---------- 페이지 틀 ---------- */
 let cur=1;
 function frame(){
  let pg=$('famPager');if(pg)return pg;
  const main=document.querySelector('main');if(!main)return null;
  pg=document.createElement('div');pg.id='famPager';
  pg.innerHTML='<div class="fp-dots" role="tablist" aria-label="홈 페이지"><button type="button" data-go="1" aria-label="1페이지"></button><button type="button" data-go="2" aria-label="2페이지"></button></div><div class="fp-clip"><div class="fp-track"><div class="fp-page" data-p="1"></div><div class="fp-page" data-p="2"><div class="fp-empty" hidden>설정 › 홈 위젯 › 미리보기 · 순서에서<br>2페이지에 둘 위젯을 골라 보세요.</div></div></div></div>';
  main.insertBefore(pg,main.firstChild);
  pg.querySelector('.fp-dots').addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)go(+b.dataset.go)});
  swipe(pg.querySelector('.fp-track'));
  if(window.ResizeObserver){const ro=new ResizeObserver(()=>fit());pg.querySelectorAll('.fp-page').forEach(p=>ro.observe(p))}
  return pg;
 }
 const page=n=>document.querySelector('#famPager .fp-page[data-p="'+n+'"]');
 function fit(){const pg=$('famPager');if(!pg)return;const a=page(cur);if(!a)return;pg.querySelector('.fp-clip').style.height=a.offsetHeight+'px'}
 function paint(anim){const t=document.querySelector('#famPager .fp-track');if(!t)return;t.style.transition=anim===false?'none':'';t.style.marginLeft=(cur===2?'-100%':'0');
  document.querySelectorAll('#famPager .fp-dots [data-go]').forEach(b=>{const on=+b.dataset.go===cur;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});
  document.querySelectorAll('#famPager .fp-page').forEach(p=>p.setAttribute('aria-hidden',+p.dataset.p!==cur));fit()}
 function go(n,opt){n=n===2&&!document.body.classList.contains('pc3')?2:1;const ch=n!==cur;cur=n;paint();
  if(ch&&!(opt&&opt.keep)){const pg=$('famPager'),top=pg.getBoundingClientRect().top+window.scrollY-8;if(window.scrollY>top)window.scrollTo({top,behavior:'smooth'})}}
 window.famHomeGo=go;

 /* 손가락으로 옆으로 넘기기 (세로 스크롤은 그대로) */
 function swipe(track){
  let s=null,swallow=false;
  const skip=t=>{for(let e=t;e&&e!==track;e=e.parentElement){if(e.matches&&e.matches('input,textarea,select,[contenteditable],.md-gsvg,canvas'))return true;const cs=getComputedStyle(e);if(cs.position==='fixed')return true;if(/(auto|scroll)/.test(cs.overflowX)&&e.scrollWidth>e.clientWidth+2)return true}return false};
  track.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'||e.button>0||skip(e.target)){s=null;return}s={x:e.clientX,y:e.clientY,t:Date.now(),id:e.pointerId,dir:0,w:track.parentElement.clientWidth}});
  track.addEventListener('pointermove',e=>{if(!s||e.pointerId!==s.id)return;const dx=e.clientX-s.x,dy=e.clientY-s.y;
   if(!s.dir){if(Math.abs(dx)>12&&Math.abs(dx)>Math.abs(dy)*1.4){s.dir=1;try{track.setPointerCapture(e.pointerId)}catch(x){}track.style.transition='none'}else if(Math.abs(dy)>12){s=null;return}}
   if(s.dir===1){let off=(cur===2?-s.w:0)+dx;if(off>0)off=off/4;if(off<-s.w)off=-s.w+(off+s.w)/4;track.style.marginLeft=off+'px'}});
  const end=e=>{if(!s||e.pointerId!==s.id){return}const dx=e.clientX-s.x,fast=Math.abs(dx)/(Date.now()-s.t+1)>.45;
   if(s.dir===1&&e.type==='pointerup'){swallow=true;setTimeout(()=>swallow=false,350);if((dx<-s.w*.22||(fast&&dx<-30))&&cur===1)go(2);else if((dx>s.w*.22||(fast&&dx>30))&&cur===2)go(1);else paint()}else if(s.dir===1)paint();s=null};
  track.addEventListener('pointerup',end);track.addEventListener('pointercancel',end);
  track.addEventListener('click',e=>{if(swallow){e.preventDefault();e.stopPropagation();swallow=false}},true);
 }

 /* 위젯을 정해진 페이지·순서로 배치 */
 function apply(){
  const pg=frame();if(!pg)return;const P=getPages(),p1=page(1),p2=page(2),empty=p2.querySelector('.fp-empty'),pcA=document.body.classList.contains('pc3')&&$('pcA');if(pcA)cur=1;
  getOrder().forEach(k=>{const b=hb(k),dst=pcA?(k==='menu'?$('pcTiles'):k==='weather'?$('pcTR'):p1):P[k]===2?p2:p1;
   if(k==='cal'){[...document.querySelectorAll('main section')].forEach(sec=>{if(sec.id==='home'&&!pcA)dst.appendChild(sec)});[...document.querySelectorAll('main section')].forEach(sec=>{if(sec.id!=='home')dst.appendChild(sec)});return}
   if(pcA&&k!=='menu'&&k!=='weather')return;
   b.el.forEach(id=>{const e=$(id);if(e)dst.appendChild(e)})});
  if(pcA){const S=getSlots(pcMode()),box={a:pcA,b:$('pcD'),c:$('pcW')};['a','b','c'].forEach(q=>{S[q].forEach(k=>PCI(k).el.forEach(id=>{const e=$(id);if(e&&box[q])box[q].appendChild(e)}));if(box[q])box[q].dataset.first=S[q][0]||''});try{window.famPcCalFix&&famPcCalFix();window.famPcDay&&famPcDay(1)}catch(x){}}
  const vis=[...p2.children].some(e=>e!==empty&&e.offsetParent!==null&&getComputedStyle(e).display!=='none'&&!(e.tagName==='SECTION'&&e.classList.contains('hidden')));
  if(empty){empty.hidden=vis;p2.appendChild(empty)}
  paint(false);
 }
 window.famApplyHomeOrder=apply;
 const calPage=()=>getPages().cal;

 /* 메뉴를 누르면 캘린더(화면 영역)가 있는 페이지로 이동 */
 document.addEventListener('click',e=>{if(e.target.closest('#famPager [data-open],#familyClothesShortcut,#openMenstrualPage')){setTimeout(()=>{go(calPage(),{keep:true});fit()},30)}});
 const wrapShow=()=>{if(typeof window.show!=='function'||window.show.__fam)return;const o=window.show;const w=function(tab){const r=o.apply(this,arguments);try{if(tab&&tab!=='home'&&tab!=='calendar')go(calPage(),{keep:true});setTimeout(fit,30)}catch(x){}return r};w.__fam=1;window.show=w};

 /* ---------- 육아 시계 위젯 ---------- */
 const pad=n=>String(n).padStart(2,'0');
 const dt=(d,t)=>{if(!d||!t)return null;const x=new Date(d+'T'+String(t).slice(0,5)+':00');return isNaN(x)?null:x};
 const dur=m=>{m=Math.max(0,Math.floor(m));const d=Math.floor(m/1440),h=Math.floor(m%1440/60),mm=m%60;if(d)return d+'일'+(h?' '+h+'시간':'');if(!h)return mm+'분';return h+'시간'+(mm?' '+mm+'분':'')};
 function babyKids(){
  const P=window.familyProfile||(typeof familyProfile!=='undefined'?familyProfile:{})||{},h=P.hidden||{};
  let ks=[];try{ks=window.FamilyKids?FamilyKids.kids():[]}catch(e){}
  if(!ks.length)ks=[{k:'first',n:P.firstName||'첫째'},{k:'second',n:P.secondName||'둘째'}];
  return ks.filter(x=>!h['k_timeline_'+x.k])}
 const T=(ic,l,v,t,none)=>`<div class="hb-tile${none?' hb-none':''}"><i>${ic}</i><small>${l}</small><b>${v}</b>${t?`<em>${t}</em>`:''}</div>`;
 function renderBaby(){
  const box=$('homeBabyBody'),panel=$('homeBabyPanel');if(!box||!panel)return;
  const P=(typeof familyProfile!=='undefined'?familyProfile:{})||{},h=P.hidden||{};
  const off=h.homeBaby||h.t_timeline;panel.style.display=off?'none':'';if(off)return;
  const all=J('timeline',[]),tOff=J('tlTypeOff',{}),offOf=k=>Array.isArray(tOff)?tOff:((tOff&&tOff[k])||[]),now=Date.now();
  const cfg=bwCfg(),td=(()=>{const x=new Date();return x.getFullYear()+'-'+pad(x.getMonth()+1)+'-'+pad(x.getDate())})();
  const rows=babyKids().map(kd=>{
   const mine=(Array.isArray(all)?all:[]).filter(x=>x&&x.child===kd.k),o=offOf(kd.k),lines=[],c=cfg[kd.k]||{};
   const last=t=>mine.filter(x=>x.type===t).map(x=>({x,at:dt(x.date,x.time)})).filter(v=>v.at&&v.at.getTime()<=now+60000).sort((p,q)=>q.at-p.at)[0];
   const hm=d=>`${pad(d.getHours())}:${pad(d.getMinutes())}`;
   if(c.feed!==false&&!o.includes('milk')){const f=last('milk');
    if(f)lines.push(T('🍼',(f.x.sub==='breast'?'모유':'분유')+' 먹은 지',dur((now-f.at)/60000),hm(f.at)));
    else lines.push(T('🍼','수유','기록 없음','',1))}
   if(c.food!==false&&!o.includes('food')){const f=last('food');
    if(f)lines.push(T('🥣','이유식 먹은 지',dur((now-f.at)/60000),hm(f.at)));
    else if(c.food===true)lines.push(T('🥣','이유식','기록 없음','',1))}
   if(c.sleep!==false&&!o.includes('sleep')){
    const sl=mine.filter(x=>x.type==='sleep').map(x=>{const st=dt(x.date,x.time);let en=x.end?dt(x.date,x.end):null;if(st&&en&&en<st)en=new Date(en.getTime()+864e5);return {st,en}}).filter(v=>v.st&&v.st.getTime()<=now+60000).sort((a,b)=>b.st-a.st)[0];
    if(sl&&!sl.en&&now-sl.st<864e5)lines.push(T('😴','자는 중',dur((now-sl.st)/60000),pad(sl.st.getHours())+':'+pad(sl.st.getMinutes())));
    else if(sl&&sl.en&&sl.en.getTime()<=now+60000)lines.push(T('☀️','일어난 지',dur((now-sl.en)/60000),pad(sl.en.getHours())+':'+pad(sl.en.getMinutes())));
    else lines.push(T('☀️','수면','기록 없음','',1))}
   if(c.today!==false){const parts=todayParts((window.famNightJoin?famNightJoin(mine):mine).filter(x=>x.date===td),kd.k,td);lines.push(parts.length?`<div class="hb-line hb-today"><i>📋</i><span>오늘 ${parts.map(x=>`<em>${E(x)}</em>`).join('')}</span></div>`:'<div class="hb-line hb-none"><i>📋</i><span>오늘 기록이 아직 없어요</span></div>')}
   const tl=lines.filter(x=>x.startsWith('<div class="hb-tile')),ot=lines.filter(x=>!x.startsWith('<div class="hb-tile'));return lines.length?`<div class="hb-kid"><b class="hb-name">${E(kd.n)}</b>${tl.length?`<div class="hb-tiles">${tl.join('')}</div>`:''}${ot.join('')}</div>`:''}).filter(Boolean);
  const html=rows.join('')||'<div class="muted">육아 기록에서 수유·수면을 기록하면 여기에 보여요.</div>';
  if(box.__h!==html){box.innerHTML=html;box.__h=html}
 }
 const bwCfg=()=>{const v=J('babyWidget',{});return v&&typeof v==='object'?v:{}};
 const num=x=>{const n=parseFloat(String(x==null?'':x).replace(/[^\d.]/g,''));return isNaN(n)?0:n};
 function todayParts(rows,k,date){
  const out=[],sum=a=>Math.round(a.reduce((t,x)=>t+num(x.amount),0)*10)/10,f=rows.filter(x=>x.type==='milk'&&(x.sub||'formula')==='formula'),b=rows.filter(x=>x.type==='milk'&&x.sub==='breast'),fo=rows.filter(x=>x.type==='food'),sl=rows.filter(x=>x.type==='sleep'),cnt=t=>rows.filter(x=>x.type===t).length;
  if(f.length)out.push(`분유 ${sum(f)?sum(f)+'ml · ':''}${f.length}회`);if(b.length)out.push(`모유 ${sum(b)?sum(b)+'분 · ':''}${b.length}회`);if(fo.length)out.push(`이유식 ${sum(fo)?sum(fo)+'g · ':''}${fo.length}회`);
  if(cnt('poop'))out.push(`대변 ${cnt('poop')}회`);if(cnt('pee'))out.push(`소변 ${cnt('pee')}회`);if(sl.length)out.push(`수면 ${sum(sl)?dur(sum(sl)):sl.length+'회'}`);if(cnt('snack'))out.push(`간식 ${cnt('snack')}회`);
  const tp=rows.filter(x=>x.type==='temp');if(tp.length)out.push(`체온 ${Math.max(...tp.map(x=>num(x.amount)))}℃`);
  const md=(J('meds',[])||[]).filter(x=>x&&x.child===k&&x.date===date).length;if(md)out.push(`투약 ${md}회`);return out}
 function babySettings(){
  const ks=babyKids(),c=bwCfg(),w=document.createElement('div');w.className='fvc-wrap';
  const IT=[['feed','🍼 수유 지난 시간'],['sleep','☀️ 자고 일어난 시간'],['today','📋 오늘 기록']];
  w.innerHTML=`<div class="fvc-card hb-set" role="dialog" aria-label="육아 시계 설정"><div class="fvc-title">🍼 육아 시계에 보일 내용</div><p>아이마다 따로 고를 수 있어요.</p>${ks.map(kd=>`<div class="hb-set-kid"><b class="hb-name">${E(kd.n)}</b><div class="fs-kidsub">${IT.map(([key,n])=>`<label class="fs-toggle"><input type="checkbox" data-bk="${kd.k}" data-bi="${key}"${(c[kd.k]||{})[key]===false?'':' checked'}><span>${n}</span></label>`).join('')}</div></div>`).join('')}<div class="md-hint">육아 기록 › 설정에서 꺼 둔 기록 종류(수유·수면)는 여기서도 안 보여요.</div><div class="fvc-act"><button type="button" class="fb-secondary" data-x>취소</button><button type="button" class="fb-primary" data-ok>저장</button></div></div>`;
  document.body.append(w);
  w.onclick=e=>{if(e.target===w||e.target.closest('[data-x]')){w.remove();return}
   if(e.target.closest('[data-ok]')){const n=bwCfg();w.querySelectorAll('[data-bk]').forEach(i=>{(n[i.dataset.bk]=n[i.dataset.bk]||{})[i.dataset.bi]=i.checked});put('babyWidget',n);w.remove();renderBaby();try{toast('육아 기록 위젯 설정을 저장했어요')}catch(x){}}};
 }
 window.famBabySettings=babySettings;
 /* 설정 화면 안에서 아이별로 고르기 */
 function babySetBlock(){
  const t=document.querySelector('[data-feature="homeBaby"]');if(!t)return;const host=t.closest('.fs-toggles');if(!host)return;
  let b=$('hbSetBlock');if(!b){b=document.createElement('div');b.id='hbSetBlock';b.className='hb-setblock';host.insertAdjacentElement('afterend',b);
   b.addEventListener('change',e=>{const i=e.target.closest('[data-bk]');if(!i)return;const n=bwCfg();(n[i.dataset.bk]=n[i.dataset.bk]||{})[i.dataset.bi]=i.checked;put('babyWidget',n);renderBaby()})}
  const ks=babyKids(),c=bwCfg(),IT=[['feed','🍼 수유','milk'],['food','🥣 이유식','food'],['sleep','☀️ 수면','sleep'],['today','📋 오늘 기록',''],['tv','📺 TV 시청','tv']];
  const tOff=J('tlTypeOff',{}),offOf=k=>Array.isArray(tOff)?tOff:((tOff&&tOff[k])||[]);
  const html=`<div class="hb-set-t">🍼 육아 기록 위젯에 보일 내용</div>${ks.map(kd=>{const o=offOf(kd.k);return `<div class="hb-set-kid"><b class="hb-name">${E(kd.n)}</b><div class="fs-kidsub">${IT.map(([key,n,t])=>{const dis=t&&o.includes(t);return `<label class="fs-toggle${dis?' hb-dis':''}"${dis?' title="육아 기록 설정에서 꺼져 있어요"':''}><input type="checkbox" data-bk="${kd.k}" data-bi="${key}"${dis?' disabled':''}${!dis&&(c[kd.k]||{})[key]!==false?' checked':''}><span>${n}</span></label>`}).join('')}</div></div>`}).join('')}<div class="hb-set-note">육아 기록 › 설정에서 꺼 둔 기록 종류는 흐리게 보이고 위젯에도 안 나와요.</div>`;
  if(b.__h!==html){b.innerHTML=html;b.__h=html}
  b.hidden=!t.checked;
 }
 document.addEventListener('change',e=>{if(e.target.matches&&e.target.matches('[data-feature="homeBaby"]'))babySetBlock()});

 /* ---------- 오늘 가계부 위젯 ---------- */
 const iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
 const won=n=>Math.round(+n||0).toLocaleString('ko-KR')+'원';
 const hid=()=>((typeof familyProfile!=='undefined'?familyProfile:{})||{}).hidden||{};
 const openTile=(k)=>{const t=document.querySelector('[data-open="'+k+'"]');if(t&&getComputedStyle(t).display!=='none')t.click();else if(typeof window.show==='function')window.show(k)};
 function mkPanel(id,title,afterId){if($(id))return $(id);const ref=$(afterId)||$('hgFam');if(!ref)return null;const d=document.createElement('div');d.className='panel fam-wg';d.id=id;d.innerHTML=`<b>${title}</b><div class="fw-body"></div><div class="fw-act"></div>`;ref.parentNode.insertBefore(d,ref.nextSibling);return d}
 function renderLedgerW(){
  const d=$('homeLedgerPanel');if(!d)return;const h=hid(),off=h.homeLedger||h.t_ledger;d.style.display=off?'none':'';if(off)return;
  const rows=(J('ledger',[])||[]).map(x=>({...x,kind:x.kind||'out'})),td=iso(new Date()),ym=td.slice(0,7),sum=(f)=>rows.filter(f).reduce((t,x)=>t+num(x.amount),0);
  const ti=sum(x=>x.date===td&&x.kind==='in'),to=sum(x=>x.date===td&&x.kind==='out'),mo=sum(x=>String(x.date).slice(0,7)===ym&&x.kind==='out'),mi=sum(x=>String(x.date).slice(0,7)===ym&&x.kind==='in');
  const html=`<div class="fl-row"><div class="fl-box in"><small>오늘 수입</small><b>${won(ti)}</b></div><div class="fl-box out"><small>오늘 지출</small><b>${won(to)}</b></div></div>`;
  const b=d.querySelector('.fw-body');if(b.__h!==html){b.innerHTML=html;b.__h=html}
  const a=d.querySelector('.fw-act');if(!a.children.length){
   let c={};try{const v=J('ledgerCats',null);c=v&&v.out?v:{out:{main:['식비','육아','생활','교통','의료','기타']}}}catch(e){}
   const mains=(c.out&&c.out.main)||[];
   a.innerHTML=`<div class="fw-quick fl-quick"><div class="fq-r"><input class="field fq-item" data-lq="item" placeholder="내용"><input class="field fq-amt" data-lq="amt" inputmode="numeric" placeholder="금액"></div><div class="fq-r"><select class="field" data-lq="main">${mains.map(m=>`<option>${E(m)}</option>`).join('')}</select><div class="fq-seg" data-lq="pay"><button type="button" class="cp-chip on" data-v="card">카드</button><button type="button" class="cp-chip" data-v="cash">현금</button></div><button type="button" class="btn fw-save" data-lq="save">저장</button></div></div>`;
   a.addEventListener('click',e=>{const ch=e.target.closest('[data-lq="pay"] .cp-chip');if(ch){ch.parentElement.querySelectorAll('.cp-chip').forEach(x=>x.classList.toggle('on',x===ch));return}
    if(!e.target.closest('[data-lq="save"]'))return;const q=k=>a.querySelector('[data-lq="'+k+'"]'),amt=num(q('amt').value);if(!(amt>0)){q('amt').focus();try{toast('금액을 넣어 주세요')}catch(x){}return}
    const pay=(q('pay').querySelector('.on')||{}).dataset?.v||'card',rows=J('ledger',[])||[];rows.push({id:Date.now().toString(36),date:iso(new Date()),kind:'out',main:q('main').value||'',sub:'',pay,item:q('item').value.trim(),amount:String(Math.round(amt))});put('ledger',rows);
    q('amt').value='';q('item').value='';renderLedgerW();try{if(window.familyPageRender&&!$('ledger').classList.contains('hidden'))familyPageRender.ledger()}catch(x){}try{toast('지출을 저장했어요')}catch(x){}});
   a.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('input')){e.preventDefault();a.querySelector('[data-lq="save"]').click()}});
  }
 }
 function ledgerSheet(){
  let c={};try{const v=J('ledgerCats',null);c=v&&v.out?v:{out:{main:['식비','육아','생활','교통','의료','기타']}}}catch(e){}
  const mains=(c.out&&c.out.main)||[];const w=document.createElement('div');w.className='fvc-wrap';
  w.innerHTML=`<div class="fvc-card fq-card" role="dialog" aria-label="지출 바로 입력"><div class="fvc-title">💸 지출 바로 입력</div><label class="muted">금액 (원)</label><input class="field" data-q="amt" inputmode="numeric" placeholder="예: 12000"><label class="muted">내용</label><input class="field" data-q="item" placeholder="예: 기저귀"><label class="muted">분류</label><div class="fq-chips" data-q="main">${mains.map((m,i)=>`<button type="button" class="cp-chip${i===0?' on':''}" data-v="${E(m)}">${E(m)}</button>`).join('')}</div><label class="muted">결제</label><div class="fq-chips" data-q="pay"><button type="button" class="cp-chip on" data-v="card">카드</button><button type="button" class="cp-chip" data-v="cash">현금</button></div><div class="md-hint">오늘 날짜로 저장돼요. 자세한 내용은 가계부에서 고칠 수 있어요.</div><div class="fvc-act"><button type="button" class="fb-secondary" data-x>취소</button><button type="button" class="fb-primary" data-ok>저장</button></div></div>`;
  document.body.append(w);setTimeout(()=>{const i=w.querySelector('[data-q="amt"]');i&&i.focus()},50);
  w.onclick=e=>{const ch=e.target.closest('.fq-chips .cp-chip');if(ch){ch.parentElement.querySelectorAll('.cp-chip').forEach(x=>x.classList.toggle('on',x===ch));return}
   if(e.target===w||e.target.closest('[data-x]')){w.remove();return}
   if(e.target.closest('[data-ok]')){const amt=num(w.querySelector('[data-q="amt"]').value);if(!(amt>0)){try{toast('금액을 넣어 주세요')}catch(x){}return}
    const item=w.querySelector('[data-q="item"]').value.trim(),main=(w.querySelector('[data-q="main"] .on')||{}).dataset?.v||'',pay=(w.querySelector('[data-q="pay"] .on')||{}).dataset?.v||'card';
    const a=J('ledger',[])||[];a.push({id:Date.now().toString(36),date:iso(new Date()),kind:'out',main,sub:'',pay,item,amount:String(Math.round(amt))});put('ledger',a);
    w.remove();renderLedgerW();try{if(window.familyPageRender&&!$('ledger').classList.contains('hidden'))familyPageRender.ledger()}catch(x){}try{toast('지출을 저장했어요')}catch(x){}}};
 }

 /* ---------- 성장발달 위젯 ---------- */
 const GK={first:'yeonwoo',second:'yeonjun',third:'third',fourth:'fourth'};
 const gAll=()=>{try{return JSON.parse(localStorage.getItem('growthMeasurements')||'{}')||{}}catch(e){return {}}};
 const dobOf=k=>{const P=(typeof familyProfile!=='undefined'?familyProfile:{})||{};return P[k+'Dob']||''};
 const monthsOf=(k,date)=>{const d=dobOf(k);if(!d)return null;const a=new Date(d),b=new Date(date);if(isNaN(a)||isNaN(b))return null;return (b.getFullYear()-a.getFullYear())*12+(b.getMonth()-a.getMonth())-(b.getDate()<a.getDate()?1:0)};
 function growthKids(){const h=hid();let ks=[];try{ks=window.FamilyKids?FamilyKids.kids():[]}catch(e){}if(!ks.length){const P=(typeof familyProfile!=='undefined'?familyProfile:{})||{};ks=[{k:'first',n:P.firstName||'첫째'},{k:'second',n:P.secondName||'둘째'}]}return ks.filter(x=>!h['k_growth_'+x.k])}
 function renderGrowthW(){
  const d=$('homeGrowthPanel');if(!d)return;const h=hid(),off=h.homeGrowth||h.t_growth;d.style.display=off?'none':'';if(off)return;
  const all=gAll(),html=growthKids().map(kd=>{const arr=(all[GK[kd.k]]||[]).slice().sort((a,b)=>String(a.date).localeCompare(String(b.date)));
   const lh=[...arr].reverse().find(x=>x.height),lw=[...arr].reverse().find(x=>x.weight);
   const dd=x=>x?`<small>${E(String(x.date).slice(5).replace('-','.'))}</small>`:'';
   return `<div class="fg-kid"><b class="hb-name">${E(kd.n)}</b><div class="fg-vals"><span>키 <b>${lh?E(lh.height)+'cm':'-'}</b>${dd(lh)}</span><span>몸무게 <b>${lw?E(lw.weight)+'kg':'-'}</b>${dd(lw)}</span></div></div>`}).join('')||'<div class="muted">성장발달에서 키·몸무게를 기록하면 여기에 보여요.</div>';
  const b=d.querySelector('.fw-body');if(b.__h!==html){b.innerHTML=html;b.__h=html}
  const a=d.querySelector('.fw-act');if(!a.children.length)growthQuick(a);
 }
 function growthQuick(a){
  const ks=growthKids();if(!ks.length)return;let kid=ks[ks.length>1?1:0].k;const td=iso(new Date());
  a.innerHTML=`<div class="fw-quick fg-quick"><div class="fq-r"><div class="fq-seg" data-gq="kid">${ks.map(x=>`<button type="button" class="cp-chip${x.k===kid?' on':''}" data-v="${x.k}">${E(x.n)}</button>`).join('')}</div><input class="field" data-gq="h" inputmode="decimal" placeholder="키"><input class="field" data-gq="w" inputmode="decimal" placeholder="몸무게"><button type="button" class="btn fw-save" data-gq="save">저장</button></div><div class="fq-holdrow"><button type="button" class="fq-link" data-gq="holdbtn" hidden>안고 쟀어요 ›</button></div><div class="fq-holdbox" hidden><div class="fq-r"><input class="field" data-gq="hug" inputmode="decimal" placeholder="안고 잰 무게"><input class="field" data-gq="me" inputmode="decimal" placeholder="내 무게"></div><div class="fq-res" data-gq="res">두 무게를 넣으면 아기 몸무게를 계산해 넣어요.</div></div></div>`;
  const q=k=>a.querySelector('[data-gq="'+k+'"]');
  const hold=()=>{const m=monthsOf(kid,td),ok=m!=null&&m<=15;q('holdbtn').hidden=!ok;if(!ok){a.querySelector('.fq-holdbox').hidden=true;q('holdbtn').textContent='안고 쟀어요 ›'}};hold();
  const calc=()=>{const n=v=>parseFloat(String(v).replace(',','.')),hg=n(q('hug').value),me=n(q('me').value),r=q('res');if(!(hg>0&&me>0)){r.textContent='두 무게를 넣으면 아기 몸무게를 계산해 넣어요.';return}const v=Math.round((hg-me)*100)/100;if(v<=0||v>30){r.textContent='무게를 다시 확인해 주세요.';return}q('w').value=v;r.innerHTML=`아기 몸무게 <b>${v}kg</b> (${hg} − ${me})`;try{localStorage.setItem('family_myWeight',String(me))}catch(e){}};
  a.addEventListener('input',e=>{if(e.target===q('hug')||e.target===q('me'))calc()});
  a.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('input')){e.preventDefault();q('save').click()}});
  a.addEventListener('click',e=>{const ch=e.target.closest('[data-gq="kid"] .cp-chip');if(ch){kid=ch.dataset.v;ch.parentElement.querySelectorAll('.cp-chip').forEach(x=>x.classList.toggle('on',x===ch));hold();return}
   if(e.target.closest('[data-gq="holdbtn"]')){const bx=a.querySelector('.fq-holdbox');bx.hidden=!bx.hidden;q('holdbtn').textContent=bx.hidden?'안고 쟀어요 ›':'안고 쟀어요 ‹ 닫기';if(!bx.hidden&&!q('me').value){try{q('me').value=localStorage.getItem('family_myWeight')||''}catch(x){}}return}
   if(!e.target.closest('[data-gq="save"]'))return;const hv=num(q('h').value),wv=num(q('w').value);if(!(hv>0)&&!(wv>0)){q('h').focus();try{toast('키나 몸무게를 넣어 주세요')}catch(x){}return}
   const all=gAll(),key=GK[kid],arr=all[key]||[],sd=arr.findIndex(x=>x.date===td);
   if(sd>=0){const o=arr[sd];arr[sd]={...o,height:hv>0?hv:o.height,weight:wv>0?wv:o.weight}}else arr.push({id:'g'+Date.now(),date:td,height:hv>0?hv:'',weight:wv>0?wv:'',head:'',note:'',photo:'',photos:[]});
   all[key]=arr;localStorage.setItem('growthMeasurements',JSON.stringify(all));
   ['h','w','hug'].forEach(k=>q(k).value='');a.querySelector('.fq-holdbox').hidden=true;hold();renderGrowthW();try{if(typeof renderGrowth==='function'&&!$('growth').classList.contains('hidden'))renderGrowth()}catch(x){}try{toast('성장 기록을 저장했어요')}catch(x){}});
 }
 function growthSheet(){
  const ks=growthKids();if(!ks.length)return;let kid=ks[ks.length>1?1:0].k;const td=iso(new Date());
  const w=document.createElement('div');w.className='fvc-wrap';
  w.innerHTML=`<div class="fvc-card fq-card" role="dialog" aria-label="키 몸무게 바로 입력"><div class="fvc-title">🌱 키·몸무게 바로 입력</div><div class="fq-chips" data-q="kid">${ks.map(x=>`<button type="button" class="cp-chip${x.k===kid?' on':''}" data-v="${x.k}">${E(x.n)}</button>`).join('')}</div><div class="cp-two"><div><label class="muted">키 (cm)</label><input class="field" data-q="h" inputmode="decimal" placeholder="예: 68.5"></div><div><label class="muted">몸무게 (kg)</label><input class="field" data-q="w" inputmode="decimal" placeholder="예: 7.9"></div></div><div class="fq-hold" hidden><button type="button" class="btn fw-btn fq-holdbtn" data-hold>안고 쟀어요</button><div class="fq-holdbox" hidden><div class="cp-two"><div><label class="muted">안고 잰 무게 (kg)</label><input class="field" data-q="hug" inputmode="decimal" placeholder="예: 63.4"></div><div><label class="muted">내 무게 (kg)</label><input class="field" data-q="me" inputmode="decimal" placeholder="예: 55.0"></div></div><div class="md-hint" data-q="res">두 무게를 넣으면 아기 몸무게를 계산해서 넣어 드려요.</div></div></div><div class="md-hint">오늘(${td.slice(5).replace('-','.')}) 기록으로 저장돼요.</div><div class="fvc-act"><button type="button" class="fb-secondary" data-x>취소</button><button type="button" class="fb-primary" data-ok>저장</button></div></div>`;
  document.body.append(w);
  const q=k=>w.querySelector('[data-q="'+k+'"]'),hold=()=>{const m=monthsOf(kid,td);const ok=m!=null&&m<=15;w.querySelector('.fq-hold').hidden=!ok;if(!ok)w.querySelector('.fq-holdbox').hidden=true};hold();
  const calc=()=>{const n=v=>parseFloat(String(v).replace(',','.')),hg=n(q('hug').value),me=n(q('me').value),r=q('res');if(!(hg>0&&me>0)){r.textContent='두 무게를 넣으면 아기 몸무게를 계산해서 넣어 드려요.';return}const v=Math.round((hg-me)*100)/100;if(v<=0||v>30){r.textContent='무게를 다시 확인해 주세요.';return}q('w').value=v;r.innerHTML=`아기 몸무게 <b>${v}kg</b>을 넣었어요. (${hg} − ${me})`;try{localStorage.setItem('family_myWeight',String(me))}catch(e){}};
  w.addEventListener('input',e=>{if(e.target===q('hug')||e.target===q('me'))calc()});
  w.onclick=e=>{const ch=e.target.closest('[data-q="kid"] .cp-chip');if(ch){kid=ch.dataset.v;ch.parentElement.querySelectorAll('.cp-chip').forEach(x=>x.classList.toggle('on',x===ch));hold();return}
   if(e.target.closest('[data-hold]')){const bx=w.querySelector('.fq-holdbox');bx.hidden=!bx.hidden;e.target.closest('[data-hold]').textContent=bx.hidden?'안고 쟀어요':'닫기';if(!bx.hidden&&!q('me').value){try{q('me').value=localStorage.getItem('family_myWeight')||''}catch(x){}}return}
   if(e.target===w||e.target.closest('[data-x]')){w.remove();return}
   if(e.target.closest('[data-ok]')){const hv=num(q('h').value),wv=num(q('w').value);if(!(hv>0)&&!(wv>0)){try{toast('키나 몸무게를 넣어 주세요')}catch(x){}return}
    const all=gAll(),key=GK[kid],arr=all[key]||[],item={id:'g'+Date.now(),date:td,height:hv>0?hv:'',weight:wv>0?wv:'',head:'',note:'',photo:'',photos:[]};
    const sd=arr.findIndex(x=>x.date===td);if(sd>=0){const o=arr[sd];arr[sd]={...o,height:hv>0?hv:o.height,weight:wv>0?wv:o.weight}}else arr.push(item);
    all[key]=arr;localStorage.setItem('growthMeasurements',JSON.stringify(all));
    w.remove();renderGrowthW();try{if(typeof renderGrowth==='function'&&!$('growth').classList.contains('hidden'))renderGrowth()}catch(x){}try{toast('성장 기록을 저장했어요')}catch(x){}}};
 }
 function widgets(){
  const l=mkPanel('homeLedgerPanel','💰 오늘 가계부','homeBabyPanel'),g=mkPanel('homeGrowthPanel','🌱 성장발달','homeLedgerPanel');
  [[l,'ledger','[data-lgq]',ledgerSheet],[g,'growth','[data-grq]',growthSheet]].forEach(([d,k,bq,fn])=>{if(!d||d.__w)return;d.__w=1;d.setAttribute('role','button');d.tabIndex=0;d.addEventListener('click',e=>{if(e.target.closest('.fw-quick')){return}if(e.target.closest(bq)){e.stopPropagation();fn();return}openTile(k)})});
  renderLedgerW();renderGrowthW();
 }
 window.famRenderBaby=renderBaby;
 function babyPanel(){
  if($('homeBabyPanel'))return;const ref=$('homeClothesPanel')||$('hgFam');if(!ref)return;
  const d=document.createElement('div');d.className='panel fam-wg';d.id='homeBabyPanel';d.setAttribute('role','button');d.tabIndex=0;d.setAttribute('aria-label','육아 기록 열기');
  d.innerHTML='<b>🍼 육아 기록</b><div id="homeBabyBody"></div>';ref.parentNode.insertBefore(d,ref);
  const open=()=>{const t=document.querySelector('[data-open="timeline"]');if(t&&getComputedStyle(t).display!=='none')t.click();else if(typeof window.show==='function'){window.show('timeline')}};
  d.addEventListener('click',open);d.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}});
 }

 /* ---------- 설정: 미리보기 · 순서 (2페이지) ---------- */
 const on=b=>{if(window.famNoKids&&famNoKids()&&['baby','growth','tv','clothes'].includes(b.k))return false;if(!b.ck)return true;const c=document.querySelector('#familyProfileModal '+b.ck)||document.querySelector(b.ck);return !c||c.checked};
 function mini(b){
  if(b.k==='menu')return '<div class="hw-tiles"><span class="lv"></span><span class="pk"></span><span class="lv"></span><span class="pk"></span><span class="lv"></span></div>';
  if(b.k==='cal')return '<div class="hw-cal">'+Array.from({length:14},(_,i)=>`<i${i===9?' class="on"':''}></i>`).join('')+'</div>';
  return '<div class="hw-sk"><i></i><i></i></div>'}
 function openPreview(mode){if(document.body.classList.contains('pc3'))return openPcPreview(mode||pcMode());
  const w=document.createElement('div');w.className='fvc-wrap hw-wrap';
  const ord=getOrder(),P=getPages(),vis=ord.map(hb).filter(on);
  const item=b=>`<div class="hw-item" data-k="${b.k}"><div class="hw-h"><span>${b.ic} ${E(b.n)}</span><button type="button" class="hw-mv" data-mv aria-label="다른 페이지로 옮기기">⇄</button><b class="hw-grip" aria-hidden="true">≡</b></div>${mini(b)}</div>`;
  w.innerHTML=`<div class="fvc-card hw-card hw2" role="dialog" aria-label="홈 화면 꾸미기"><div class="fvc-title">홈 화면 꾸미기</div><p>≡ 를 끌어서 순서를 바꾸고, ⇄ 를 누르면 다른 페이지로 옮겨요.</p><div class="hw-pages">${[1,2].map(n=>`<div class="hw-phone"><div class="hw-top">${n}페이지</div><div class="hw-list" data-p="${n}">${vis.filter(b=>P[b.k]===n).map(item).join('')}</div></div>`).join('')}</div><div class="md-hint">홈 화면에서 옆으로 넘기면 2페이지가 나와요. 설정에서 켜 둔 항목만 보여요.</div><div class="fvc-act"><button type="button" class="fb-secondary" data-x>취소</button><button type="button" class="fb-primary" data-ok>저장</button></div></div>`;
  document.body.append(w);
  const lists=[...w.querySelectorAll('.hw-list')];let drag=null;
  const tone=()=>lists.forEach(l=>[...l.children].forEach((x,i)=>{x.classList.toggle('pk',i%2===1);x.classList.toggle('lv',i%2===0)}));tone();
  w.addEventListener('pointerdown',e=>{if(e.target.closest('[data-mv]'))return;const it=e.target.closest('.hw-item');if(!it)return;drag=it;it.classList.add('drag');try{it.setPointerCapture(e.pointerId)}catch(x){}e.preventDefault()});
  w.addEventListener('pointermove',e=>{if(!drag)return;const L=lists.find(l=>{const r=l.closest('.hw-phone').getBoundingClientRect();return e.clientX>=r.left&&e.clientX<=r.right})||drag.parentElement;
   const sib=[...L.querySelectorAll('.hw-item:not(.drag)')],nx=sib.find(x=>{const r=x.getBoundingClientRect();return e.clientY<r.top+r.height/2});
   if(nx){if(drag.nextElementSibling!==nx)L.insertBefore(drag,nx)}else if(L.lastElementChild!==drag)L.appendChild(drag)});
  const end=()=>{if(!drag)return;drag.classList.remove('drag');drag=null;tone()};
  w.addEventListener('pointerup',end);w.addEventListener('pointercancel',end);
  w.onclick=e=>{
   const mv=e.target.closest('[data-mv]');if(mv){const it=mv.closest('.hw-item'),to=lists.find(l=>l!==it.parentElement);to.appendChild(it);tone();return}
   if(e.target===w||e.target.closest('[data-x]')){w.remove();return}
   if(e.target.closest('[data-ok]')){
    const vo=lists.flatMap(l=>[...l.children].map(x=>x.dataset.k)),res=vo.slice();ord.forEach((k,i)=>{if(!vo.includes(k))res.splice(Math.min(i,res.length),0,k)});
    const np=Object.assign({},P);lists.forEach(l=>[...l.children].forEach(x=>np[x.dataset.k]=+l.dataset.p));
    put('homePages',np);put('homeOrder',res);apply();w.remove();try{toast('홈 화면 구성을 저장했어요')}catch(x){}}};
 }
 /* 넓은 화면 자리 바꾸기: 세 칸, 가로·세로 따로 */
 function openPcPreview(m){const w=document.createElement('div');w.className='fvc-wrap hw-wrap hw-pc';
  let S=getSlots(m);const cfg=J('homePc',{})||{},vis=k=>k==='day'||on(hb(k)),NM={h:{a:'왼쪽',b:'가운데 (좁게)',c:'오른쪽'},v:{a:'왼쪽 (크게)',b:'오른쪽 (좁게)',c:'아래 (내려서 보기)'}};
  const item=k=>{const b=PCI(k);return `<div class="hw-item" data-k="${k}"><div class="hw-h"><span>${b.ic} ${E(b.n)}</span><button type="button" class="hw-mv" data-mv aria-label="다음 칸으로 옮기기">⇄</button><b class="hw-grip" aria-hidden="true">≡</b></div></div>`};
  const draw=()=>{w.innerHTML=`<div class="fvc-card hw-card hw2" role="dialog" aria-label="홈 화면 꾸미기"><div class="fvc-title">홈 화면 꾸미기</div><div class="cp-chips hw-md"><button type="button" class="cp-chip${m==='h'?' on':''}" data-md="h">가로 화면</button><button type="button" class="cp-chip${m==='v'?' on':''}" data-md="v">세로 화면</button></div><p>≡ 를 끌어서 자리를 바꾸고, ⇄ 를 누르면 다음 칸으로 옮겨요.</p><div class="hw-pages hw-${m}">${['a','b','c'].map(q=>`<div class="hw-phone hw-s${q}"><div class="hw-top">${NM[m][q]}</div><div class="hw-list" data-p="${q}">${S[q].filter(vis).map(item).join('')}</div></div>`).join('')}</div><div class="md-hint">가로와 세로를 따로 정할 수 있어요. 설정에서 켜 둔 위젯만 보여요.</div><div class="fvc-act"><button type="button" class="fb-secondary" data-df>처음대로</button><button type="button" class="fb-secondary" data-x>취소</button><button type="button" class="fb-primary" data-ok>저장</button></div></div>`};
  draw();document.body.append(w);let drag=null;const lists=()=>[...w.querySelectorAll('.hw-list')];
  /* 화면에 보이는 대로 S에 담기. 꺼 둔 위젯은 있던 칸에 그대로 */
  const read=()=>{const shown=new Set([...w.querySelectorAll('.hw-item')].map(x=>x.dataset.k)),n={a:[],b:[],c:[]};lists().forEach(l=>{n[l.dataset.p]=[...l.children].map(x=>x.dataset.k)});['a','b','c'].forEach(q=>S[q].forEach((k,i)=>{if(!shown.has(k))n[q].splice(Math.min(i,n[q].length),0,k)}));S=n;cfg[m]=n};
  w.addEventListener('pointerdown',e=>{if(e.target.closest('[data-mv]'))return;const it=e.target.closest('.hw-item');if(!it)return;drag=it;it.classList.add('drag');try{it.setPointerCapture(e.pointerId)}catch(x){}e.preventDefault()});
  w.addEventListener('pointermove',e=>{if(!drag)return;const L=lists().find(l=>{const r=l.closest('.hw-phone').getBoundingClientRect();return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom})||drag.parentElement;
   const nx=[...L.querySelectorAll('.hw-item:not(.drag)')].find(x=>{const r=x.getBoundingClientRect();return e.clientY<r.top+r.height/2});
   if(nx){if(drag.nextElementSibling!==nx)L.insertBefore(drag,nx)}else if(L.lastElementChild!==drag)L.appendChild(drag)});
  const end=()=>{if(!drag)return;drag.classList.remove('drag');drag=null;read()};w.addEventListener('pointerup',end);w.addEventListener('pointercancel',end);
  w.onclick=e=>{const mv=e.target.closest('[data-mv]');if(mv){const it=mv.closest('.hw-item'),L=lists();L[(L.indexOf(it.parentElement)+1)%3].appendChild(it);read();return}
   const md=e.target.closest('[data-md]');if(md){read();m=md.dataset.md;S=cfg[m]?{a:[...cfg[m].a],b:[...cfg[m].b],c:[...cfg[m].c]}:getSlots(m);draw();return}
   if(e.target.closest('[data-df]')){delete cfg[m];const o=getOrder().filter(k=>PCK.includes(k)&&k!=='cal');S={a:['cal'],b:['day'],c:o};draw();return}
   if(e.target===w||e.target.closest('[data-x]')){w.remove();return}
   if(e.target.closest('[data-ok]')){read();put('homePc',cfg);apply();w.remove();try{toast('홈 화면 구성을 저장했어요')}catch(x){}}}}
 function stSheet(){const w=document.createElement('div');w.className='fvc-wrap';w.innerHTML=`<div class="fvc-card" role="dialog"><div class="fvc-ico">📺</div><div class="fvc-title">SmartThings 연결</div><p>SmartThings 연결은 아직 구현 중이에요.<b>준비되면 TV 시청 종료 시간에 TV가 자동으로 꺼지고, 앱에서 TV 리모컨도 쓸 수 있어요.</b></p><div class="fvc-act"><button type="button" class="fam-act" data-x>확인</button></div></div>`;document.body.append(w);w.onclick=e=>{if(e.target===w||e.target.closest('[data-x]'))w.remove()}}

 function init(){babyPanel();renderBaby();widgets();babySetBlock();apply();wrapShow();const b=$('hwOpen');if(b)b.onclick=()=>{/* 설정 창을 닫고 미리보기를 열어요(패드에서 가리지 않게) */const m=$('familyProfileModal');if(m){m.style.display='none';m.classList.add('hidden')}openPreview()};const st=$('stConnect');if(st)st.onclick=stSheet}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
 window.addEventListener('load',()=>{wrapShow();apply();renderBaby()});
 window.addEventListener('storage',e=>{if(['family_homeOrder','family_homePages','family_homePc'].includes(e.key))apply();if(e.key==='family_timeline')renderBaby();if(e.key==='family_ledger')renderLedgerW();if(e.key==='growthMeasurements')renderGrowthW()});
 window.addEventListener('resize',()=>fit());
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)renderBaby()});
 document.addEventListener('click',()=>setTimeout(()=>{renderBaby();renderLedgerW();renderGrowthW();babySetBlock();fit()},400));
 setInterval(()=>{renderBaby();renderLedgerW();renderGrowthW()},20000);
})();
