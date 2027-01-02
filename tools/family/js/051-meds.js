
(()=>{
 const $=id=>document.getElementById(id),pad=n=>String(n).padStart(2,'0');
 const today=()=>{const d=new Date();return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`};
 const nowT=()=>{const d=new Date();return `${pad(d.getHours())}:${pad(d.getMinutes())}`};
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const num=v=>{const n=parseFloat(String(v).replace(/[,\s]/g,''));/* ‘37. 7’처럼 띄어 써도 37.7 */return Number.isFinite(n)?n:0};
 const kids=()=>{const p=familyProfile,a=[{k:'first',n:p.firstName||'첫째'},{k:'second',n:p.secondName||'둘째'}];if(p.thirdName||p.thirdDob)a.push({k:'third',n:p.thirdName||'셋째'});if(p.fourthName||p.fourthDob)a.push({k:'fourth',n:p.fourthName||'넷째'});const g=(()=>{try{const g=JSON.parse(localStorage.getItem('family_kidsGone')||'[]');return Array.isArray(g)?g:[]}catch(e){return []}})(),b=a.filter(x=>!g.includes(x.k));return b.length?b:a};
 const kidName=k=>k==='mom'?'엄마':k==='dad'?'아빠':(kids().find(x=>x.k===k)||{n:'첫째'}).n;
 window.famKidName=kidName;
 const dobOf=k=>({first:familyProfile.firstDob,second:familyProfile.secondDob,third:familyProfile.thirdDob,fourth:familyProfile.fourthDob})[k]||'';
 const ageMonths=(k,at=new Date())=>{const d=dobOf(k);if(!d)return null;const b=new Date(d+'T12:00:00');if(isNaN(b))return null;let m=(at.getFullYear()-b.getFullYear())*12+at.getMonth()-b.getMonth();if(at.getDate()<b.getDate())m--;return Math.max(0,m)};
 const ageText=m=>m==null?'생년월일 미등록':m<24?`생후 ${m}개월`:`만 ${Math.floor(m/12)}세 ${m%12}개월`;
 const vk=f=>kids().filter(x=>!(((familyProfile&&familyProfile.hidden)||{})['k_'+f+'_'+x.k]));
 const ensureKid=(k,f)=>{if(k==='mom'||k==='dad')return k;const l=f?vk(f):kids();return l.some(x=>x.k===k)?k:(l[0]?l[0].k:'first')};
 const LGI={"in": "<svg class=\"lg-ic\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#8b6fc9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 20h4L19 9l-4-4L4 16z\" fill=\"#e7dcf8\"/><path d=\"M13 7l4 4\"/></svg>", "hist": "<svg class=\"lg-ic\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#8b6fc9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"5\" y=\"4\" width=\"14\" height=\"17\" rx=\"3\" fill=\"#e7dcf8\"/><path d=\"M9 9h6M9 13h6M9 17h4\"/></svg>", "stat": "<svg class=\"lg-ic\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#8b6fc9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"4\" y=\"12\" width=\"4\" height=\"8\" rx=\"1.5\" fill=\"#f9d3e3\"/><rect x=\"10\" y=\"6\" width=\"4\" height=\"14\" rx=\"1.5\" fill=\"#e7dcf8\"/><rect x=\"16\" y=\"9\" width=\"4\" height=\"11\" rx=\"1.5\" fill=\"#fbe9a8\"/></svg>", "bud": "<svg class=\"lg-ic\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#8b6fc9\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"8\" fill=\"#fbe9a8\"/><path d=\"M12 8v8M9.5 10.5c1-1 4-1 5 0M9.5 13.5c1 1 4 1 5 0\"/></svg>"};
 const mchips=(host,items,sel,set)=>{host.innerHTML=items.map(x=>`<button type="button" class="cp-chip ${sel.includes(x.k)?'on':''}" data-k="${esc(x.k)}">${x.i||''}${esc(x.n)}</button>`).join('');host.onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;const k=b.dataset.k;let a=sel.includes(k)?sel.filter(y=>y!==k):[...sel,k];if(a.length>=items.length)a=[];set(a)}};
 const chips=(host,items,cur,on,cls='')=>{host.innerHTML=items.map(x=>`<button type="button" class="cp-chip ${cls} ${x.k===cur?'on':''}" data-k="${esc(x.k)}">${x.i||''}${esc(x.n)}</button>`).join('');host.onclick=e=>{const b=e.target.closest('[data-k]');if(b)on(b.dataset.k)}};
 const toast=msg=>{const t=document.createElement('div');t.className='cp-toast';t.textContent=msg;document.body.append(t);setTimeout(()=>t.remove(),2600)};window.toast=toast;
 const confirmSheet=({title,msg,lines,okText='저장',noText='취소',blocked=false,onOk})=>{
  const w=document.createElement('div');w.className='fvc-wrap';
  w.innerHTML=`<div class="fvc-card" role="dialog"><div class="fvc-title">${esc(title)}</div>${msg?`<p>${esc(msg)}</p>`:''}<div class="fvc-lines">${lines.map(l=>`<div class="fvc-line ${l.s||''}"><b>${esc(l.k)}</b><span>${esc(l.v)}${l.sub?`<small>${esc(l.sub)}</small>`:''}</span></div>`).join('')}</div><div class="fvc-act"><button type="button" class="fb-secondary" data-no>${noText}</button>${blocked?'':`<button type="button" class="fb-primary" data-ok>${okText}</button>`}</div></div>`;
  document.body.append(w);w.querySelector('[data-no]').onclick=()=>w.remove();w.onclick=e=>{if(e.target===w)w.remove()};
  const ok=w.querySelector('[data-ok]');if(ok)ok.onclick=()=>{w.remove();onOk&&onOk()};
 };
 window.FamilyConfirm=confirmSheet;

 /* ===== 시간 선택 (우리 테마) ===== */
 const fmtT=v=>{if(!/^\d\d:\d\d$/.test(v||''))return '';let [h,m]=v.split(':').map(Number);const ap=h<12?'오전':'오후';h=h%12||12;return `${ap} ${h}:${pad(m)}`};
 function timeAttach(input){
  if(!input||input.dataset.ft)return;input.dataset.ft='1';
  input.type='text';input.dataset.numpad='1';input.inputMode='numeric';input.autocomplete='off';input.maxLength=5;input.placeholder='예: 1430';
  const parse=v=>{const d=String(v).replace(/\D/g,'').slice(0,4);if(!d)return null;let H,M;if(d.length<=2){H=+d;M=0}else if(d.length===3){H=+d[0];M=+d.slice(1)}else{H=+d.slice(0,2);M=+d.slice(2)}return (H>23||M>59)?null:`${pad(H)}:${pad(M)}`};
  input.addEventListener('input',()=>{const d=input.value.replace(/\D/g,'').slice(0,4);let s=d;if(d.length>=3){s=(d.length===3&&+d.slice(0,2)>23)?d[0]+':'+d.slice(1):d.slice(0,2)+':'+d.slice(2)}input.value=s;input.classList.remove('ft-bad');if(d.length===4&&!parse(d))input.classList.add('ft-bad')});
  input.addEventListener('blur',()=>{if(!input.value)return;const v=parse(input.value);if(v){input.value=v;input.classList.remove('ft-bad');input.dispatchEvent(new Event('change',{bubbles:true}))}else input.classList.add('ft-bad')});
  input._parse=parse;
 }
 const normT=el=>{const v=el&&el._parse?el._parse(el.value):null;return v||nowT()};
 window.FamilyTime={attach:timeAttach,fmt:fmtT,norm:normT};
 const initDate=id=>{const el=$(id);if(!el)return;if(window.FamilyPickers)FamilyPickers.date({input:el,triggerId:id+'Picker',label:'날짜 선택'});el.value=today()};
 initDate('tlDate');initDate('mdDate');initDate('lgDate');
 {let lastDay=today();const roll=()=>{const t=today();if(t===lastDay)return;const rollOne=id=>{const el=$(id);if(el&&el.value===lastDay){el.value=t;el.dispatchEvent(new Event('change',{bubbles:true}))}};rollOne('tlDate');rollOne('mdDate');rollOne('lgDate');rollOne('mdTempDate');lastDay=t};setInterval(roll,30000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)roll()})}
 timeAttach($('tlTime'));timeAttach($('mdTime'));timeAttach($('tlSleepFrom'));timeAttach($('tlSleepTo'));timeAttach($('tlStart'));timeAttach($('tlEnd'));timeAttach($('tlHospT'));try{FamilyPickers.date({input:$('tlHospNext'),label:'다음 진료일'})}catch(e){}
 $('tlTime').value=nowT();$('mdTime').value=nowT();
 document.querySelectorAll('[data-cp-home]').forEach(b=>b.onclick=()=>show('home'));
 const st={tlKid:'first',tlType:'milk',tlSub:'formula',tlDet:[],tlDetOpen:false,tlView:'day',tlWeek:null,mdKid:'first',mdDrug:'apap',mdRoute:'물약',mdPow:'tab',lgView:'home',lgKind:'out',lgMonth:today().slice(0,7),lgMain:'',lgSub:'',lgPay:'card',lgEdit:false,lgFK:[],lgFM:[],lgFP:[]};

 /* ===== 타임라인 ===== */
 const TL={milk:{n:'수유',amt:1},food:{n:'이유식',u:'g',amt:1},snack:{n:'간식',u:'g',amt:1},sleep:{n:'수면',u:'분'},pee:{n:'소변'},poop:{n:'대변'},temp:{n:'체온',u:'℃',amt:1},hosp:{n:'병원'},tv:{n:'TV 시청',u:'분'},study:{n:'공부',u:'분'},play:{n:'놀이',u:'분'}},HOSPR=['영유아검진','건강검진','정기검진','치과','예방접종','진료','영양·내분비','재활'],HDX=['진료','영양·내분비','재활'],TLK=()=>Object.keys(TL).filter(k=>k!=='temp'),tlOffOf=k=>{const v=read('tlTypeOff',{});return Array.isArray(v)?v:((v&&v[k])||[])},tlOrd=()=>{const o=read('tlTypeOrder',[])||[],K=TLK(),ks=o.filter(k=>K.includes(k));K.forEach((k,i)=>{if(!ks.includes(k))ks.splice(Math.min(i,ks.length),0,k)});return ks},tlOn=()=>{const off=tlOffOf(st.tlKid);return tlOrd().filter(k=>!off.includes(k))};
 window.famTlFresh=()=>{try{st.tlKid=ensureKid(st.tlKid,'timeline');const p0=read('tlSleep',{})[st.tlKid],p=p0&&p0.time&&p0.date&&(Date.now()-new Date(p0.date+'T'+p0.time).getTime())<18*3600e3&&p0,on=tlOn();const fg=read('tlFeedGo',{})[st.tlKid],feed=fg&&Date.now()-fg.at<4*3600e3&&on.includes('milk'),sq=read('tlStudy',{})[st.tlKid]&&on.includes('study');st.tlType=feed?'milk':sq?'study':p&&on.includes('sleep')?'sleep':(on[0]||'milk');if(feed){if(fg.sub)st.tlSub=fg.sub;setTimeout(()=>{try{if(!$('tlStart').value){$('tlStart').value=fg.time;$('tlEnd').value='';rangeMin()}}catch(e){}},0)}st.tlDet=[];st.tlDetOpen=false}catch(e){}};
 /* 체온 색: 38도 이상 빨강, 37.5~37.9 미열 주황, 정상 초록, 36도 미만 남색. 그래프와 오늘 하루가 같이 씀 */
 const tempClr=window.famTempClr=(v,txt)=>{v=num(v);return (txt?['#ee6f80','#ee9440','#5f967d','#7580b5']:['#ffa3ad','#ffc48a','#97cdb2','#a6b0e0'])[v>=38?0:v>=37.5?1:v>=36?2:3]};
 /* 숫자 칸에 섞인 띄어쓰기는 칸을 나갈 때 지움 */
 document.addEventListener('focusout',e=>{const t=e.target;if(t&&t.matches&&t.matches('input[inputmode=decimal]')&&/^[\d.,\s]*\s[\d.,\s]*$/.test(t.value)&&/\d/.test(t.value))t.value=t.value.replace(/\s+/g,'')},true);
 const TLI={wake:'<circle cx="8" cy="8" r="3" fill="#fdeaa6" stroke="#dba93f"/><path d="M8 1.8v1.6M8 12.6v1.6M1.8 8h1.6M12.6 8h1.6M3.6 3.6l1.1 1.1M11.3 11.3l1.1 1.1M12.4 3.6l-1.1 1.1M4.7 11.3l-1.1 1.1" stroke="#dba93f"/>',milk:'<rect x="5" y="5.5" width="6" height="8.5" rx="2" fill="#fde3ef" stroke="#c98bb0"/><path d="M6.2 5.5V3.6h3.6v1.9" fill="#fff" stroke="#c98bb0"/><path d="M5.2 9.2h5.6" stroke="#c98bb0"/>',food:'<path d="M2.5 8.2h11a5.5 4.6 0 0 1-11 0z" fill="#fdf0c8" stroke="#c9a24f"/><path d="M8.2 7.8c.2-2 1.6-3.6 3.6-4.3" fill="none" stroke="#a98bf0"/>',snack:'<circle cx="8" cy="8" r="5.4" fill="#f6dfb8" stroke="#c9a24f"/><circle cx="6.3" cy="6.6" r=".9" fill="#a0784a" stroke="none"/><circle cx="9.7" cy="8.6" r=".9" fill="#a0784a" stroke="none"/><circle cx="7" cy="10.3" r=".7" fill="#a0784a" stroke="none"/>',sleep:'<path d="M11.8 10.4A5 5 0 0 1 6.2 3a5.2 5.2 0 1 0 5.6 7.4z" fill="#e7dcf8" stroke="#8b6fc9"/>',pee:'<path d="M8 2.6c2 3 4 4.8 4 7a4 4 0 0 1-8 0c0-2.2 2-4 4-7z" fill="#fdf3c4" stroke="#d1b04a"/>',poop:'<path d="M4 12.8h8a2 2 0 0 0 0-4h-.4a2 2 0 0 0-1.6-3.2h-.3C9.7 4.1 8.9 3 7.4 3c.4 1-.4 2.3-1.5 2.3A2 2 0 0 0 4.5 8.8H4a2 2 0 0 0 0 4z" fill="#ead9c6" stroke="#a88566"/>',temp:'<path d="M6.5 3.5a1.5 1.5 0 0 1 3 0v5.6a3 3 0 1 1-3 0z" fill="#fde3ef" stroke="#e98ab3"/>',hosp:'<rect x="3" y="3" width="10" height="10" rx="3" fill="#fde3ef" stroke="#e98ab3"/><path d="M8 5.6v4.8M5.6 8h4.8" stroke="#e06a9a" stroke-width="1.6"/>',tv:'<rect x="2.5" y="4.6" width="11" height="7.6" rx="2" fill="#e3effb" stroke="#7fa3cf"/><path d="M6 2.6 8 4.6l2-2M6 13.6h4" fill="none" stroke="#7fa3cf"/>',play:'<circle cx="8" cy="8.4" r="5.2" fill="#fde3ef" stroke="#d08aa8"/><path d="M3.2 7.2c1.6.9 3.2 1.1 4.8.4s3.3-.6 4.8.4M5.6 3.9c1 1.4 1.4 3 1.2 4.6s.2 3.2 1.2 4.6" fill="none" stroke="#d08aa8" stroke-width=".9"/><circle cx="13.4" cy="3" r="1" fill="#f6cf6e"/>',study:'<path d="M2.5 4.2c2-.8 3.8-.6 5.5.6v8.4c-1.7-1.2-3.5-1.4-5.5-.6zM13.5 4.2c-2-.8-3.8-.6-5.5.6v8.4c1.7-1.2 3.5-1.4 5.5-.6z" fill="#e7dcf8" stroke="#8b6fc9"/>'},tlIcons=h=>{if(h)h.querySelectorAll('[data-k],[data-tk]').forEach(b=>{const k=b.dataset.k||b.dataset.tk;if(TLI[k]&&!b.querySelector('.tl-ic'))b.insertAdjacentHTML('afterbegin',`<svg class="tl-ic" viewBox="0 0 16 16" aria-hidden="true" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round">${TLI[k]}</svg>`)})};
 const durTxt=m=>{m=Math.round(+m||0);const h=Math.floor(m/60),r=m%60;return (h?h+'시간':'')+(h&&r?' ':'')+(r||!h?r+'분':'')};
 const SUB={formula:{n:'분유',u:'ml',ph:'예: 120'},breast:{n:'모유',u:'분',ph:'예: 10'}};
 const DET={pee:[{o:['정상','진해요','냄새나요'],ex:'정상'}],play:[{t:'같이 논 사람',o:['혼자 놀았어요','같이 놀았어요'],one:1},{t:'놀이 형태',h:'혼자 놀이: 혼자 자기 놀이 · 지켜보기: 다른 아이 노는 걸 구경 · 평행 놀이: 친구 옆에서 같은 장난감으로 각자',o:['혼자 놀이','지켜보기','평행 놀이'],one:1,if:d=>d.includes('혼자 놀았어요')},{t:'누구랑',o:['엄마','아빠','형제','친구','할머니','할아버지','선생님'],if:d=>d.includes('같이 놀았어요')},{t:'반응',o:['아주 좋아해요','좋아해요','보통','싫어해요'],one:1}],poop:[{o:['정상','묽어요','딱딱해요'],one:1},{o:['갈색','황금색','황녹색','녹색'],one:1}]},DCOL={'갈색':'#b98a5e','황금색':'#ecbd3f','황녹색':'#bcc44e','녹색':'#7fae6a'},RG=['milk','food','tv','study','play'];
 const rowRng=x=>x.end&&x.time?`${FamilyTime.fmt(x.time)} ~ ${FamilyTime.fmt(x.end)}`:(x.type==='sleep'||x.type==='tv'||x.type==='study'||x.type==='play')&&x.time?`${FamilyTime.fmt(x.time)} ~`:'',rowDet=x=>x.detail&&x.detail.length?' · '+x.detail.join(', '):'';
 const rowLabel=x=>{if(x.type==='med')return '투약';const t=TL[x.type]||{n:'기타'};if(x.type==='milk'){const s=SUB[x.sub||'formula'];return `${s.n}${x.amount?' '+x.amount+s.u:''}`}if(x.type==='food'&&x.foods&&x.foods.length>1)return '이유식 · '+x.foods.map(o=>o.m+(o.a?' '+o.a+'g':'')).join(', ');if(x.type==='food')return '이유식'+(x.foodMenu?' · '+x.foodMenu:'')+(x.amount?' '+x.amount+'g':'');if(x.type==='snack')return '간식'+(x.item?' · '+x.item:'')+(x.amount?' '+cntTxt(x.amount)+(x.unit||'g'):'');if(x.type==='hosp')return '병원'+(x.hosp?' · '+x.hosp:'')+(x.reason?' ('+x.reason+')':'')+(x.vac&&x.vac.length?' · '+x.vac.join(', '):'')+(x.dx?' · '+x.dx:'')+(x.chk?' · '+[x.chk.h&&'키 '+x.chk.h+'cm',x.chk.w&&'몸무게 '+x.chk.w+'kg',x.chk.c&&'머리둘레 '+x.chk.c+'cm'].filter(Boolean).join(' '):'');if(x.type==='tv')return 'TV 시청'+(x.amount?' '+durTxt(x.amount):'')+(x.prog?' · '+x.prog:'');if(x.type==='sleep'&&x.amount)return `수면 ${durTxt(x.amount)}`;if(x.type==='play')return '놀이'+(x.amount?' '+durTxt(x.amount):'')+(x.prog?' · '+x.prog:'');if(x.type==='study')return '공부'+(x.amount?' '+durTxt(x.amount):' 중');return t.n+(x.amount&&t.u?' '+x.amount+t.u:'')};
 /* 월령별 놀이 추천 (최대 개월, 놀이) */
 const PLAYS=[[3,['눈 맞추기','모빌 보기','딸랑이 소리','터미타임','노래 불러 주기','표정 따라 하기','흑백 그림책']],[6,['까꿍','딸랑이 잡기','거울 보기','손발 마사지','비눗방울','촉감 공','바스락 종이','뒤집기 연습']],[9,['잼잼','곤지곤지','도리도리','짝짜꿍','두드리기','당겨 보기','컵 쌓고 무너뜨리기','공 굴리기','숨긴 장난감 찾기','기어서 따라오기']],[12,['하이파이브','빠이빠이','블록 넣기','모양 맞추기','소리 나는 책','공 주고받기','밀기 장난감','상자 넣었다 빼기','그림책 넘기기']],[18,['블록 쌓기','끄적이기','꼭지 퍼즐','공 차기','물놀이','동물 소리 흉내','그림책 가리키기','모래 놀이','끌차 걷기']],[24,['소꿉놀이','점토','스티커 붙이기','노래 율동','큰 공 던지기','숨바꼭질','색깔 나누기','인형 놀이']],[36,['그림 그리기','조각 퍼즐','병원 놀이','가게 놀이','세발자전거','가위 놀이','블록 만들기','역할 놀이']],[999,['보드게임','종이접기','블록 만들기','그림 그리기','역할극','공놀이','글자 놀이','숨바꼭질']]];
 const sleepKindOf=x=>{if(x&&['night','nap'].includes(x.sleepKind))return x.sleepKind;const m=String(x&&x.time||'').match(/^(\d{1,2}):?(\d{2})?$/);const h=m?Number(m[1]):8;if(h>=20||h<8)return 'night';/* 저녁에 잠들어 자정을 넘겨 아침에 깼으면(또는 지금 밤까지 자는 중이면) 밤잠 */const mi=h*60+(m&&m[2]?+m[2]:0),em=String(x&&x.end||'').match(/^(\d{1,2}):?(\d{2})/);if(em){const e=(+em[1])*60+(+em[2]);if(h>=16&&e<mi)return 'night'}else if(h>=16&&x&&x.date){const n=new Date(),td=`${n.getFullYear()}-${pad(n.getMonth()+1)}-${pad(n.getDate())}`;if(h>=19||x.date<td||n.getHours()>=20)return 'night'/* 저녁 7시 뒤에 잠들어 아직 자는 중이면 밤잠 */}return 'nap'};
 /* 밤잠은 잠든 날(전날)의 기록이다. 새벽에 깼다가 다시 잔 잠은 실제 날짜로 저장하되, 보여 주고 더할 때만 전날 밤잠에 이어 붙인다.
    조건: 밤잠이고 낮 12시 전에 시작 + 전날 오후 4시 뒤에 시작한 밤잠이 끝난 뒤 3시간 안. 붙은 것은 _rd(실제 날짜)를 갖는 복사본 */
 const slM=v=>{const m=String(v||'').match(/^(\d{1,2}):?(\d{2})/);return m?(+m[1])*60+(+m[2]):null},dayAdd=(d,n)=>{const x=new Date(d+'T12:00:00');x.setDate(x.getDate()+n);return `${x.getFullYear()}-${pad(x.getMonth()+1)}-${pad(x.getDate())}`};
 function nightJoin(all){const S=all.filter(x=>x&&x.type==='sleep'&&x.date&&slM(x.time)!=null&&sleepKindOf(x)==='night');if(S.length<2)return all;
  const ends={},key=(x,d)=>x.child+'|'+d;S.forEach(x=>{const a=slM(x.time),e=slM(x.end);if(a>=960&&e!=null){const k=key(x,x.date),v=e<=a?e+1440:e;ends[k]=Math.max(ends[k]||0,v)}});
  const mv=new Map();S.filter(x=>slM(x.time)<720).sort((p,q)=>(p.date+String(slM(p.time)).padStart(4,'0')).localeCompare(q.date+String(slM(q.time)).padStart(4,'0'))).forEach(x=>{const pd=dayAdd(x.date,-1),k=key(x,pd),a=slM(x.time)+1440,e=slM(x.end);if(!(k in ends)||a<ends[k]||a-ends[k]>180)return;mv.set(x,{...x,date:pd,_rd:x.date});if(e!=null)ends[k]=e+1440<=a?e+2880:e+1440});
  return mv.size?all.map(x=>mv.get(x)||x):all}
 window.famNightJoin=nightJoin;
 /* 컴퓨터 '오늘 하루': 그날 기록을 아이마다 시간순 한 줄로. 밤잠은 일어난 시각에 */
 window.famDayRows=d=>{const y=dayAdd(d,-1),y2=dayAdd(d,-2),all=nightJoin(read('timeline',[]).filter(x=>x&&[d,y,y2].includes(x.date))),out=[];
  vk('timeline').forEach(k=>{const of=dd=>nightGroup(all.filter(x=>x.child===k.k&&x.date===dd)),put=(t,x,a,b)=>out.push({t,e:t===x.time&&slM(x.end)!=null&&slM(x.end)!==slM(t)?x.end:'',id:x.id,date:x.date,kid:k.k,type:x.type,a:k.n+' '+a,b,memo:String(x.memo||'').trim()}),
   slept=x=>{const m=parseFloat(x.amount)||(slM(x.end)-slM(x.time)+1440)%1440,w=wkL(x).length;return '밤잠 '+durTxt(m)+(w?`, ${w}번 깸`:'')};
   of(y).forEach(x=>{if(x.type==='sleep'&&slM(x.end)!=null&&slM(x.time)!=null&&sleepKindOf(x)==='night'&&slM(x.end)<slM(x.time))put(x.end,x,'일어남',slept(x))});
   of(d).forEach(x=>{if(x.type==='sleep'){const nt=sleepKindOf(x)==='night',e=slM(x.end),s=slM(x.time);if(nt&&e!=null&&s!=null&&e>=s)return put(x.end,x,'일어남',slept(x));if(nt)return put(x.time,x,'밤잠 시작','');return put(x.time,x,'낮잠',e!=null&&s!=null?durTxt(parseFloat(x.amount)||(e-s+1440)%1440):'자는 중')}
    const o=rowCols(x),q=document.createElement('div');q.innerHTML=o.c.join(' · ');q.querySelectorAll('.tl-ml>span+span').forEach(v=>v.before(', '));put(x.time,x,(o.k+(o.a?' '+o.a:'')).trim(),q.textContent.trim())})});return out};
 const tShort=(v,n)=>(n&&slM(v)>=1080?'밤 ':'')+FamilyTime.fmt(v).replace(/^오[전후] /,'');
 /* 하룻밤은 한 줄로: 깼다가 다시 잔 조각(사이 3시간 안)을 묶은 보기용 기록. _ids=저장된 조각들, _w=깬 구간들(다시 잠든 시각을 모르면 b가 빈칸) */
 function nightGroup(L){const N=L.filter(x=>x.type==='sleep'&&slM(x.time)!=null&&slM(x.end)!=null&&sleepKindOf(x)==='night').map(x=>{const o=slM(x.time)+(x._rd?1440:0);return {x,o,e:o+(slM(x.end)-slM(x.time)+1440)%1440}}).sort((a,b)=>a.o-b.o),G=[];
  N.forEach(n=>{const g=G[G.length-1],l=g&&g[g.length-1];if(l&&n.o>=l.e&&n.o-l.e<=180)g.push(n);else G.push([n])});
  const by=new Map(),drop=new Set();G.filter(g=>g.length>1).forEach(g=>{const f=g[0].x,am=g.reduce((s,n)=>s+(parseFloat(n.x.amount)||n.e-n.o),0),w=[];g.forEach((n,i)=>{if(i)w.push({a:g[i-1].x.end,b:n.x.time});wkOf(n.x).forEach(v=>w.push({a:v,b:''}));if(i)drop.add(n.x)});
   by.set(f,{...f,end:g[g.length-1].x.end,amount:String(am),memo:[...new Set(g.map(n=>String(n.x.memo||'').trim()).filter(Boolean))].join(', '),sleepKind:'night',_ids:g.map(n=>n.x.id),_w:w})});
  return by.size?L.filter(x=>!drop.has(x)).map(x=>by.get(x)||x):L}
 const wkL=x=>{const s=slM(x.time);return (x._w||wkOf(x).map(v=>({a:v,b:''}))).slice().sort((p,q)=>(slM(p.a)-s+1440)%1440-(slM(q.a)-s+1440)%1440)},exOf=x=>(Array.isArray(x.ext)?x.ext:[]).filter(e=>e&&slM(e.a)!=null&&slM(e.b)!=null);
 /* 수면 한 줄: 얼마나 잤는지 크게, 언제 깼는지는 작은 칩으로 */
 /* 타임라인 한 줄을 표처럼: 시간 | 분류(그림) | 내용 | 양 | 메모. 빈칸은 비워 두어 세로로 훑어볼 수 있게 한다 */
 const TLMED='<rect x="2.6" y="5.4" width="10.8" height="5.2" rx="2.6" transform="rotate(-38 8 8)" fill="#fde3ef" stroke="#d08aa8"/><path d="M6.4 6.2l3.3 3.9" stroke="#d08aa8"/>';
 function rowCols(x,no){const ty=x.type,am=String(x.amount||''),low=s=>`<small>${esc(s)}</small>`,O={k:ty==='med'?'투약':ty==='milk'?SUB[x.sub||'formula'].n:ty==='tv'?'TV':(TL[ty]||{n:'기타'}).n,k2:'',c:[],a:'',m:[]};
  const L=s=>{if(s)O.c.push(`<span>${esc(s)}</span>`)};
  if(ty==='med'){L(x.memo);return O}if(ty==='wake'){O.k='일어남';O.c.push(low('밤잠 '+durTxt(am)));return O}
  if(ty==='milk')O.a=am?am+SUB[x.sub||'formula'].u:'';
  else if(ty==='food'){if(x.foods&&x.foods.length>1)x.foods.forEach(o=>L(o.m+(o.a?' '+o.a+'g':'')));else L(x.foodMenu);if(x.foods&&x.foods.length>1){O.c=[`<span class="tl-ml">${O.c.join('')}</span>`];if(am)O.c.push(low('모두 '+am+'g'))}else O.a=am?am+'g':''}
  else if(ty==='snack'){L(x.item);O.a=am?cntTxt(am)+(x.unit||'g'):''}
  else if(ty==='sleep'){const nt=sleepKindOf(x)==='night',w=wkL(x);O.k2=nt?'밤잠':'낮잠'+(no||'');O.a=am?durTxt(am):'';if(w.length)O.c.push(`<span class="tl-wks${w.some(o=>o.b)?'':' h'}"><b>깸</b><span>${w.map(o=>`<i>${esc(tShort(o.a,1)+(o.b?'~'+tShort(o.b,1):''))}</i>`).join('')}</span></span>`);if(x._rd)O.m.push(low('깼다가 다시 잠'))}
  else if(ty==='hosp')L(rowLabel(x).replace(/^병원\s*(· )?/,''));
  else if(ty==='tv'||ty==='play'){L(x.prog);O.a=am?durTxt(am):''}
  else if(ty==='study')O.a=am?durTxt(am):'중';
  else O.a=am&&(TL[ty]||{}).u?am+TL[ty].u:'';
  L(rowDet(x).replace(/^ · /,''));
  if(x.prep){const u=ty==='food'?'g':'ml',p=parseFloat(x.prep),m=parseFloat(x.amount);O.c.push(low(`${ty==='food'?'준비':'탄 양'} ${x.prep}${u} · ${x.left==null||x.left===''?'남은 양 아직':'남김 '+(!isNaN(p)&&!isNaN(m)&&m<=p?String(+(p-m).toFixed(1)):x.left)+u}`))}
  if(x.next)O.m.push(low(`다음 진료 ${x.next.slice(5).replace('-','.')}${x.nextT?' '+FamilyTime.fmt(x.nextT):''}`).replace('<small>',`<small class="tl-cg" data-calgo="n|${esc(x.id)}">`));
  if(x.memo)O.m.push(low(x.memo));return O}
 /* 메모: 글이 길거나 줄을 바꾸면 칸이 아래로 늘어남 (field-sizing을 모르는 브라우저만 직접 잰다) */
 if(!(window.CSS&&CSS.supports&&CSS.supports('field-sizing','content'))){const fit=e=>{if(!e.offsetParent)return;e.style.height='auto';e.style.height=(e.scrollHeight+e.offsetHeight-e.clientHeight)+'px'},all=()=>document.querySelectorAll('.tl-gm').forEach(fit);
  document.addEventListener('input',e=>{if(e.target.matches&&e.target.matches('.tl-gm'))fit(e.target)});document.addEventListener('click',()=>setTimeout(all,60));window.addEventListener('resize',all)}
 function tlRow(x,no){const o=rowCols(x,no),ic=x.type==='med'?TLMED:TLI[x.type]||'';
  return `<div class="cp-row tl-r"><span class="tl-t"><b>${esc(FamilyTime.fmt(x.time)||'--')}</b>${x.end?`<i>~ ${esc(FamilyTime.fmt(x.end))}</i>`:''}</span><span class="tl-k"><svg viewBox="0 0 16 16" fill="none" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ic}</svg><em>${esc(o.k)}${o.k2?`<small>(${esc(o.k2)})</small>`:''}</em></span><span class="tl-x"><span class="tl-c${['food','snack','tv','play','med','hosp'].includes(x.type)?'':' af'}${o.m.length?'':' wide'}">${o.a?`<span class="tl-a">${esc(o.a)}</span>`:''}${x.type==='hosp'&&o.c.length?`<span class="tl-cg" data-calgo="d|${esc(x.id)}">${o.c.join('')}</span>`:o.c.join('')}</span><span class="tl-m">${o.m.join('')}</span></span>${x.ro?'<span class="tl-acts"></span>':`<span class="tl-acts"><button type="button" class="btn" data-tl-edit="${x.id}">수정</button><button type="button" class="btn" data-tl-del="${x.id}"${x._ids?` data-ids="${x._ids.join(',')}"`:''}>삭제</button></span>`}</div>`}
 const njSay=id=>{const x=nightJoin(read('timeline',[])).find(y=>y.id===id&&y._rd);if(x)setTimeout(()=>toast(`${x.date.slice(5).replace('-','.')} 밤잠에 이어 붙였어요`),900)};
 const partsFor=(rows,meds)=>{
  const out=[],f=rows.filter(x=>x.type==='milk'&&(x.sub||'formula')==='formula'),b=rows.filter(x=>x.type==='milk'&&x.sub==='breast'),fo=rows.filter(x=>x.type==='food'),sl=rows.filter(x=>x.type==='sleep');
  const sum=a=>a.reduce((s,x)=>s+num(x.amount),0);
  if(f.length)out.push(`분유 ${sum(f)?sum(f)+'ml · ':''}${f.length}회`);if(b.length)out.push(`모유 ${sum(b)?sum(b)+'분 · ':''}${b.length}회`);if(fo.length)out.push(`이유식 ${sum(fo)?sum(fo)+'g · ':''}${fo.length}회`);
  const p=rows.filter(x=>x.type==='poop').length,u=rows.filter(x=>x.type==='pee').length;if(p)out.push(`대변 ${p}회`);if(u)out.push(`소변 ${u}회`);const night=sl.filter(x=>sleepKindOf(x)==='night'),nap=sl.filter(x=>sleepKindOf(x)==='nap');if(night.length)out.push(`밤잠 ${sum(night)?durTxt(sum(night)):night.length+'회'}`);if(nap.length)out.push(`낮잠 ${sum(nap)?durTxt(sum(nap)):nap.length+'회'}`);const sn=rows.filter(x=>x.type==='snack').length,hp=rows.filter(x=>x.type==='hosp').length;if(sn)out.push(`간식 ${sn}회`);if(hp)out.push(`병원 ${hp}회`);const tv=rows.filter(x=>x.type==='tv');if(tv.length)out.push(`TV ${sum(tv)?durTxt(sum(tv))+' · ':''}${tv.length}회`);const sd=rows.filter(x=>x.type==='study');if(sd.length)out.push(`공부 ${sum(sd)?durTxt(sum(sd))+' · ':''}${sd.length}회`);const tp=rows.filter(x=>x.type==='temp');if(tp.length)out.push(`체온 ${Math.max(...tp.map(x=>num(x.amount)))}℃`);if(meds.length)out.push(`투약 ${meds.length}회`);return out};
 const doseTxt=x=>x.dose||(x.ml?`${x.ml}${x.unit||'mL'}`:'용량 미입력');
 const medsOf=(k,date)=>read('meds',[]).filter(x=>x.child===k&&x.date===date);
 const tlBase=()=>(st.tlView==='week'&&st.tlWeek)||(st.tlView==='month'&&st.tlMon)||$('tlDate').value||today();
 const tlMonth=()=>famMNav($('tlMonthNav'),tlBase().slice(0,7),ym=>{const nd=famMoveMonth(tlBase(),ym);if(st.tlView==='week'){st.tlWeek=weekStart(nd);renderTimeline()}else if(st.tlView==='month'){st.tlMon=nd;renderTimeline()}else{$('tlDate').value=nd;$('tlDate').dispatchEvent(new Event('change',{bubbles:true}))}});
 /* 병원 다음 예약의 색: 일정 색에 '병원'이라고 이름 붙여 둔 색. 이름표가 없으면 기본 하늘색 */
 const HB='#9FC3E8',hospClr=()=>{const T=(read('calColorTags',[])||[]).filter(x=>x&&/^#[0-9a-f]{6}$/i.test(x.c||'')),n=x=>String(x.n||'').replace(/\s/g,''),t=T.find(x=>n(x)==='병원')||T.find(x=>n(x).includes('병원'));return t?t.c:HB};
 /* 전에 기본색으로 들어간 병원 예약도 그 색으로 (색을 직접 바꾼 일정은 그대로) */
 const hospFix=()=>{try{const c=hospClr();if(c.toUpperCase()===HB)return;const a=read('calendarEntries',[]);let n=0;a.forEach(x=>{if(x&&x.type==='event'&&/^육아 기록에서 자동 추가/.test(x.memo||'')&&/ 병원/.test(x.text||'')&&String(x.color||'').toUpperCase()===HB){x.color=c;n++}});if(n){save('calendarEntries',a);window.renderMonthPage&&renderMonthPage()}}catch(e){}};
 setTimeout(hospFix,2500);
 /* 타임라인의 병원 이름 → 그날 캘린더, 다음 진료 → 그 예약 일정 */
 window.famCalRef=(id,nx)=>{const x=read('timeline',[]).find(y=>y.id===id);if(!x)return null;const d=nx?x.next:x.date,k=kidName(x.child),L=(typeof calendarEntriesForDate==='function'?calendarEntriesForDate(d):[]).filter(e=>e._source==='calendarEntries'),t=e=>String(e.text||'')+' '+(e.location||''),hs=String(x.hosp||'').trim(),
  e=L.find(e=>nx&&e.tl===id)||L.find(e=>t(e).includes(k)&&(hs&&t(e).includes(hs)||/병원|의원|접종|진료|검진|소아과|외과|내과|치과|안과|이비인후과/.test(t(e))))||L.find(e=>hs&&t(e).includes(hs));return {date:d,i:e?e._index:null}};
 document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('#tlList [data-calgo]');if(!t)return;const [nx,id]=t.dataset.calgo.split('|'),r=famCalRef(id,nx==='n');if(!r||!r.date||!window.famOpenRow)return;if(r.i==null)setTimeout(()=>toast('그날 캘린더에 적힌 병원 일정은 없어요'),500);famOpenRow('calendar',r)});
 /* 육아 기록(병원)에서 저절로 들어간 일정 → 그 일정을 만든 기록. 예전 일정은 다음 진료일과 아이 이름으로 찾는다 */
 window.famTlSrc=x=>{if(!x||!x.tl&&!/육아 기록에서/.test(x.memo||''))return null;const L=read('timeline',[]).filter(y=>y&&y.type==='hosp'),y=(x.tl&&L.find(y=>y.id===x.tl))||L.filter(y=>y.next===x.date&&String(x.text||'').startsWith(kidName(y.child))).pop();return y?{id:y.id,date:y.date,kid:y.child}:null};
 /* 타임라인의 날짜 글씨를 누르면 날짜 선택 창 (1일·1주일은 날짜, 한 달은 달) */
 document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('#tlDayNav .tl-dn-l,#tlWLabel,#tlMonthNav .fam-month');if(!t||!window.FamilyPickers)return;const go=v=>{if(st.tlView==='week'){st.tlWeek=weekStart(v);renderTimeline()}else if(st.tlView==='month'){st.tlMon=v;renderTimeline()}else{$('tlDate').value=v;['input','change'].forEach(n=>$('tlDate').dispatchEvent(new Event(n,{bubbles:true})))}};
  if(st.tlView==='month')FamilyPickers.month({title:'달 선택',value:tlBase().slice(0,7),goLabel:'이 달로 이동',onPick:(y,mo)=>go(`${y}-${pad(mo+1)}-01`)});else FamilyPickers.pickDate({value:tlBase(),title:'날짜 선택',onPick:go})});
 /* 새로 쓸 때도 깬 시각 적기. 아직 자는 중이면 잠든 시각과 함께 두었다가 일어나서 저장할 때 나눈다 */
 function nwFill(p){const b=$('tlNewWk'),k=st.tlKid+'|'+(p&&p.id||'');if(b.dataset.k===k)return;b.dataset.k=k;{const d=$('tlNewFd');d.innerHTML='';d.nextElementSibling.textContent='밤중수유'}b.innerHTML=(p&&Array.isArray(p.wk)?p.wk:[]).filter(Array.isArray).map(o=>wkRow(o[0],o[1])).join('');b.querySelectorAll('input').forEach(tAt);nwBtn()}
 function nwBtn(){$('tlNewWkB').textContent=$('tlNewWk').children.length?'＋ 또 깼어요':'중간에 깼어요'}
 const nwRead=()=>[...$('tlNewWk').querySelectorAll('.tl-wkr')].map(d=>[...d.querySelectorAll('input')].map(i=>i._parse?i._parse(i.value)||'':i.value.trim())).filter(p=>p[0]||p[1]);
 /* 밤잠은 조각으로, 낮잠은 '낮잠 연장'으로 넣는다 */
 function nwApply(a,x,W){if(!W.length)return 0;const known=W.filter(p=>p[1]);if(sleepKindOf(x)==='night'||!known.length)return wkSplit(a,x,W);
  if(known.length<W.length){toast('낮잠은 다시 잠든 시각을 모두 적거나 모두 비워 주세요.');return -1}
  const t=[],y={...x};if(wkSplit(t,y,W)<0)return -1;const s0=slM(x.time),L=W.slice().sort((p,q)=>(slM(p[0])-s0+1440)%1440-(slM(q[0])-s0+1440)%1440);x.end0=L[0][0];x.ext=L.map((p,i)=>({a:p[1],b:L[i+1]?L[i+1][0]:x.end,m:''}));x.amount=x.dur=String([y,...t].reduce((n,o)=>n+(parseFloat(o.amount)||0),0));x.sleepKind='nap';return W.length}
 ['input','change'].forEach(v=>$('tlNewWk').addEventListener(v,()=>sleepTotal()));
 $('tlSleepWrap').addEventListener('click',e=>{const b=$('tlNewWk');if(e.target.closest('#tlNewWkB')){if(b.children.length>=12)return;b.insertAdjacentHTML('beforeend',wkRow(''));b.lastElementChild.querySelectorAll('input').forEach(tAt);nwBtn()}const d=e.target.closest('[data-wkdel]');if(d){d.parentElement.remove();nwBtn();sleepTotal()}});
 function sleepTotal(){const f=$('tlSleepFrom')._parse($('tlSleepFrom').value),t=$('tlSleepTo')._parse($('tlSleepTo').value);if(!f||!t){$('tlSleepTotal').textContent='총 -';return null}const [a,b]=f.split(':').map(Number),[c,d]=t.split(':').map(Number);const m=((c*60+d)-(a*60+b)+1440)%1440;let wk=0;try{nwRead().forEach(p=>{const x=slM(p[0]),y=slM(p[1]);if(x!=null&&y!=null)wk+=(y-x+1440)%1440})}catch(e){}$('tlSleepTotal').textContent='총 '+durTxt(wk<m?m-wk:m);return m}
 function calcU(){return st.tlType==='food'?'g':st.tlType==='milk'&&st.tlSub==='formula'?'ml':''}
 function tlCalc(){const n=x=>parseFloat(String(x).replace(/[^\d.]/g,'')),p=n($('tlPrep').value),l=n($('tlLeft').value)||0,u=calcU();if(!p){$('tlCalcRes').textContent=st.tlType==='milk'?'탄 양과 남은 양을 넣으면 먹은 양이 자동으로 들어가요.':'준비한 양과 남은 양을 넣으면 먹은 양을 계산해요.';return null}if(l>p){$('tlCalcRes').textContent='남은 양이 준비한 양보다 많아요.';return null}const e=Math.round((p-l)*10)/10;$('tlAmt').value=e;$('tlCalcRes').innerHTML=`먹은 양 <b>${e}${u}</b> (${p}${u} 중 ${l}${u} 남김)`;return {p,l,e}}
 function rangeMin(){const f=$('tlStart')._parse($('tlStart').value),t=$('tlEnd')._parse($('tlEnd').value);if(!t&&st.tlType==='study'){const q=studyQ();if(q){$('tlRangeTot').textContent='⏱ 공부 중 · '+durTxt(Math.max(0,(Date.now()-dtOf(q.date,q.time).getTime())/60000));return null}}if(!f||!t){$('tlRangeTot').textContent='총 -';return null}const [a,b]=f.split(':').map(Number),[c,d]=t.split(':').map(Number);const m=((c*60+d)-(a*60+b)+1440)%1440;$('tlRangeTot').textContent='총 '+durTxt(m);if(st.tlType==='milk'&&st.tlSub==='breast')$('tlAmt').value=m;return m}
 /* 갯수는 반 개처럼 분수로도 적는다: 1/2, ½, 반, 1과 1/2, 1개 반 → '1/2', '1 1/2' */
 const CQ=['1/4','1/3','1/2','2/3','3/4','1'];
 function cntNorm(v){let s=String(v||'').replace(/[½⅓⅔¼¾]/g,c=>' '+({'½':'1/2','⅓':'1/3','⅔':'2/3','¼':'1/4','¾':'3/4'})[c]).replace(/반\s*개?/g,' 1/2').replace(/개|과|와|하고|\+/g,' ').replace(/[／÷]/g,'/').replace(/\s*\/\s*/g,'/').replace(/\s+/g,' ').trim();
  const m=s.match(/^(?:(\d+) )?(\d+)\/(\d+)$/);if(m&&+m[2]>0&&+m[3]>0)return (+m[1]?+m[1]+' ':'')+(+m[2])+'/'+(+m[3]);
  const d=s.replace(/[^\d.]/g,'');return /\//.test(s)?'':d}
 const cntTxt=v=>String(v||'').replace(/^(\d+) (\d+\/\d+)$/,'$1과 $2');
 document.addEventListener('click',e=>{const b=e.target.closest('[data-eunit]');if(!b)return;const w=b.closest('.tl-ed'),u=w.dataset.unit==='개'?'':'개';w.dataset.unit=u;w.querySelector('[data-eul]').textContent=u?'갯수 (개)':'양 (g)';b.textContent=u?'양으로':'갯수로';const i=w.querySelector('[data-e="amount"]');i.inputMode=u?'text':'decimal';i.placeholder=u?'예: 2, 1/2':'예: 80'});
 const wkRow=(v,b)=>`<div class="tl-wkr"><input class="field" data-e="wk" placeholder="깬 시각" value="${esc(v||'')}"><span>~</span><input class="field" data-e="rs" placeholder="몰라요" value="${esc(b||'')}"><button type="button" class="tl-ut" data-wkdel aria-label="이 줄 지우기">×</button></div>`,wkOf=x=>(Array.isArray(x.wk)?x.wk:[]).filter(v=>slM(v)!=null),
  exRow=(a,b,m)=>`<div class="tl-exr"><input class="field" data-e="xa" value="${esc(a||'')}"><span>~</span><input class="field" data-e="xb" value="${esc(b||'')}"><button type="button" class="tl-ut" data-exdel aria-label="이 줄 지우기">×</button><input class="field tl-exm" data-e="xm" maxlength="60" placeholder="내용 (예: 안아서 다시 재움)" value="${esc(m||'')}"></div>`,tAt=i=>{timeAttach(i);const p={ft:'먹은 시각',wk:'깬 시각',rs:'몰라요',xa:'다시 잠',xb:'깬 시각'}[i.dataset.e];if(p)i.placeholder=p};
 /* 밤중수유: 자는 시간은 나누지 않고, 그 시각의 수유 기록을 따로 하나 만든다 (그래서 하루 수유량과 1주일 요약에도 들어감) */
 const fdRow=()=>`<div class="tl-wkr tl-fdr"><input class="field" data-e="ft" placeholder="먹은 시각"><button type="button" class="tl-ut" data-fdsub="formula" aria-label="분유 모유 바꾸기">분유</button><input class="field" data-e="fa" inputmode="decimal" maxlength="4" placeholder="양"><em>ml</em><button type="button" class="tl-ut" data-fddel aria-label="이 줄 지우기">×</button></div>`,
  fdBox=id=>`<div class="tl-fd"${id?` id="${id}"`:''}></div><button type="button" class="tl-ut tl-wkb tl-fdb" data-fdadd>밤중수유</button>`,
  fdRead=w=>[...w.querySelectorAll('.tl-fdr')].map(d=>{const t=d.querySelector('[data-e=ft]');return {t:t._parse?t._parse(t.value)||'':t.value.trim(),s:d.querySelector('[data-fdsub]').dataset.fdsub,a:d.querySelector('[data-e=fa]').value.replace(/[^\d.]/g,'')}}).filter(o=>o.t||o.a),
  fdBad=(from,end,L)=>{if(!L.length)return false;const s0=slM(from),e0=slM(end),lim=e0==null?840:(e0-s0+1440)%1440;if(L.some(o=>slM(o.t)==null)){toast('수유한 시각을 적어 주세요.');return true}if(s0!=null&&L.some(o=>(slM(o.t)-s0+1440)%1440>lim)){toast('수유한 시각이 잠든 시각과 일어난 시각 사이여야 해요.');return true}return false},
  fdPut=(a,k,date,from,L)=>{let n=0,dup='';const s0=slM(from),id=Date.now().toString(36);L.forEach((o,i)=>{const m=slM(o.t),d=m<s0?dayAdd(date,1):date;if(a.some(x=>x.child===k&&x.type==='milk'&&x.date===d&&slM(x.time)===m)){dup=o.t;return}
    const br=o.s==='breast'&&parseFloat(o.a)>0,e=(m+Math.round(parseFloat(o.a)||0))%1440;a.push({id:id+'f'+i,child:k,date:d,time:o.t,end:br?pad(Math.floor(e/60))+':'+pad(e%60):'',dur:br?o.a:'',detail:[],prog:'',type:'milk',sub:o.s,amount:o.a,memo:''});n++});
   if(n||dup)setTimeout(()=>toast(dup?`${FamilyTime.fmt(dup)} 수유는 이미 적혀 있어서 더하지 않았어요`:`밤중수유 ${n}번도 수유 기록에 넣었어요`),1300)};
 document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-fdadd],[data-fddel],[data-fdsub]');if(!t)return;
  if('fdadd' in t.dataset){const w=t.previousElementSibling;if(w.children.length>=8)return;w.insertAdjacentHTML('beforeend',fdRow());tAt(w.lastElementChild.querySelector('[data-e=ft]'));t.textContent='＋ 또 먹었어요'}
  else if('fddel' in t.dataset){const w=t.closest('.tl-fd');t.parentElement.remove();if(!w.children.length)w.nextElementSibling.textContent='밤중수유'}
  else{const b=t.dataset.fdsub==='formula';t.dataset.fdsub=b?'breast':'formula';t.textContent=b?'모유':'분유';t.parentElement.querySelector('em').textContent=b?'분':'ml'}});
 /* 수정 창: 날짜와 시각을 한 줄에, 숫자 칸은 숫자 길이만큼만. 자리가 남으면 이름과 메모가 채운다 */
 function tlEditor(x){const t=TL[x.type]||{},rg=!!x.end||x.type==='sleep'||RG.includes(x.type),am=t.amt&&!(x.type==='milk'&&x.sub==='breast'&&x.end);
  const F=(c,l,k,v,a='')=>`<div class="${c}"><label class="muted">${l}</label><input class="field" data-e="${k}" value="${esc(v||'')}" ${a}></div>`,num='inputmode="decimal"',cnt=x.unit==='개',mu=x.type==='milk'?SUB[x.sub||'formula'].u:(t.u||''),three=(x.type==='milk'&&(x.sub||'formula')!=='breast')||x.type==='food';
  const nm=x.type==='food'?F('ef-n','메뉴','foodMenu',x.foodMenu):x.type==='snack'?F('ef-n','간식','item',x.item):x.type==='tv'?F('ef-n','시청한 프로그램','prog',x.prog):x.type==='hosp'?F('ef-n','병원 이름','hosp',x.hosp):'';
  const amt=!am?'':three?F('ef-a',`먹은 양 (${mu})`,'amount',x.amount,num+' placeholder="예: 120"')+F('ef-a',`${x.type==='milk'?'탄 양':'준비한 양'} (${mu})`,'prep',x.prep,num+' placeholder="예: 160"')+F('ef-a',`남은 양 (${mu})`,'left',x.left,num+' placeholder="0"')
   :x.type==='snack'?`<div class="ef-a ef-u"><div class="tl-ul"><label class="muted" data-eul>${cnt?'갯수 (개)':'양 (g)'}</label><button type="button" class="tl-ut" data-eunit>${cnt?'양으로':'갯수로'}</button></div><input class="field" data-e="amount" inputmode="${cnt?'text':'decimal'}" value="${esc(cntTxt(x.amount))}" placeholder="${cnt?'예: 2, 1/2':'예: 80'}"></div>`
   :F('ef-a',x.type==='temp'?'체온 (℃)':`양 (${mu})`,'amount',x.amount,num);
  return `<div class="tl-ed" data-ed="${x.id}"${x._ids?` data-ids="${x._ids.join(',')}"`:''}${x.type==='sleep'?` data-skind="${sleepKindOf(x)}"`:''}${x.type==='snack'?` data-unit="${cnt?'개':''}"`:''}><div class="ef ef-t"><div class="ef-d"><label class="muted">날짜</label><input type="date" class="field" data-e="date" value="${esc(x.date||'')}"></div>${F('ef-h',rg?'시작':'시간','time',x.time)}${rg?F('ef-h',exOf(x).length?'처음 깸':'종료','end',exOf(x).length&&x.end0||x.end):''}${x.type==='sleep'?`<div class="ef-k"><div class="cp-chips cp-small"><button type="button" class="cp-chip cp-sm${sleepKindOf(x)==='night'?' on':''}" data-sleep-kind="night">밤잠</button><button type="button" class="cp-chip cp-sm${sleepKindOf(x)==='nap'?' on':''}" data-sleep-kind="nap">낮잠</button></div></div>`:''}</div>${nm||amt?`<div class="ef${three?' ef-3':''}${x.type==='food'?' ef-food':''}">${nm}${amt}</div>`:''}${am&&three?'<div class="md-hint" style="font-size:11px">탄 양과 남은 양을 넣으면 먹은 양은 저절로 계산돼요</div>'.replace('탄 양',x.type==='milk'?'탄 양':'준비한 양'):''}${x.type==='sleep'&&x.end?`<div class="tl-ex">${exOf(x).map(o=>exRow(o.a,o.b,o.m)).join('')}</div><button type="button" class="tl-ut tl-exadd" data-exadd>＋ 낮잠 연장</button><div class="tl-wk">${wkL(x).map(o=>wkRow(o.a,o.b)).join('')}</div><button type="button" class="tl-ut tl-wkb" data-wkadd>${wkL(x).length?'＋ 또 깼어요':'중간에 깼어요'}</button>${fdBox()}<div class="md-hint tl-wkh" style="font-size:11px">언제 다시 잠들었는지 모르면 비워 두세요</div>`:''}<div class="ef ef-s"><div class="ef-m"><label class="muted">메모</label><textarea class="field tl-gm" data-e="memo" rows="1" maxlength="500">${esc(x.memo||'')}</textarea></div><div class="cp-save"><button type="button" class="btn" data-tl-ecancel>취소</button><button type="button" class="btn" data-tl-esave="${x.id}">저장</button></div></div></div>`}
 const tlMt=(x,k)=>k.startsWith('sleep:')?x.type==='sleep'&&((sleepKindOf(x)==='night')===(k==='sleep:night')):x.type===k;
 function tlOneLine(days){const all=nightJoin(read('timeline',[])).filter(x=>x.child===st.tlKid),wr=all.filter(x=>days.includes(x.date)&&x.type!=='temp');
const nd=new Set(wr.map(x=>x.date)).size;if(!nd)return '';const mm=v=>{const m=String(v||'').match(/(\d{1,2}):?(\d{2})/);return m?(+m[1])*60+(+m[2]):null},ab=x=>{const t=mm(x.time);return t==null?null:new Date((x._rd||x.date)+'T00:00:00').getTime()/60000+t},r1=x=>Math.round(x*10)/10;
   const gap=(L,max)=>{const t=L.map(ab).filter(v=>v!=null).sort((a,b)=>a-b),g=[];for(let i=1;i<t.length;i++){const d=t[i]-t[i-1];if(d>20&&d<=max)g.push(d)}return g.length?g.reduce((a,b)=>a+b,0)/g.length/60:null};
   let nm='';try{nm=(typeof kidName==='function'?kidName(st.tlKid):'')||''}catch(e){}const fc=c=>{const k=c.charCodeAt(c.length-1);return k>=0xAC00&&k<=0xD7A3&&(k-0xAC00)%28!==0};const who=nm?(fc(nm)?nm+'이는':nm+'는'):'아이는';
   const out=[],milk=wr.filter(x=>x.type==='milk'),food=wr.filter(x=>x.type==='food'),sl=wr.filter(x=>x.type==='sleep'),n2=v=>parseFloat(v)||0;
   const NI=sl.filter(x=>sleepKindOf(x)==='night').map(x=>{const a=ab(x),em=mm(x.end);if(a==null)return null;let e;if(em!=null){e=new Date((x._rd||x.date)+'T00:00:00').getTime()/60000+em;if(e<=a)e+=1440}else e=a+12*60;return [a,e]}).filter(Boolean),inN=x=>{const t=ab(x);return t!=null&&NI.some(([a,e])=>t>a&&t<e)};
   const W='일월화수목금토',dl=d=>{const x=new Date(d+'T12:00:00');return `${x.getDate()}일(${W[x.getDay()]})`},avg=L=>L.length?L.reduce((a,b)=>a+b,0)/L.length:0,nDay=L=>new Set(L.map(x=>x.date)).size||1,R=[],row=(k,v,sub,cls)=>R.push(`<div class="tws-r ${cls||''}"><span>${k}</span><b>${v}</b>${sub?`<small>${sub}</small>`:''}</div>`);
   if(milk.length){const NI2=sl.filter(x=>sleepKindOf(x)==='night').map(x=>{const a=ab(x),em=mm(x.end);if(a==null)return null;let e;if(em!=null){e=new Date((x._rd||x.date)+'T00:00:00').getTime()/60000+em;if(e<=a)e+=1440}else e=a+12*60;return [a,e,x.date]}).filter(Boolean),nOf=x=>{const t=ab(x);const f=t==null?null:NI2.find(([a,e])=>t>a&&t<e);return f?f[2]:null};
    const dm=milk.filter(x=>!nOf(x)),nm2=milk.filter(x=>nOf(x)),ml=milk.map(x=>n2(x.amount)).filter(v=>v>0);
    /* 낮 수유 간격: 같은 날 밤잠 전 기록끼리만 */const g=(()=>{const by={};dm.forEach(x=>{const t=ab(x);if(t!=null)(by[x.date]=by[x.date]||[]).push(t)});const G=[];Object.values(by).forEach(L=>{L.sort((a,b)=>a-b);for(let i=1;i<L.length;i++){const d=L[i]-L[i-1];if(d>20&&d<=8*60)G.push(d)}});return G.length?avg(G)/60:null})();
    row('낮 수유',g?`${r1(g)}시간마다`:`하루 ${r1(dm.length/nDay(dm))}번`,g?`하루 ${r1(dm.length/nDay(dm))}번`:'');
    if(ml.length){row('한 번 최대',`${Math.max(...ml)}ml`,`평균 ${Math.round(avg(ml))}ml`);
     const by={};milk.forEach(x=>{by[x.date]=(by[x.date]||0)+n2(x.amount)});const top=Object.entries(by).sort((a,b)=>b[1]-a[1])[0];if(top&&top[1]>0)row('제일 많이 먹은 날',`${Math.round(top[1])}ml`,dl(top[0]))}
    if(nm2.length){const nd2=[...new Set(nm2.map(nOf))].sort(),nml=nm2.map(x=>n2(x.amount)).filter(v=>v>0);row('밤중수유',`${nd2.length}일`,nd2.map(dl).join(', '),'tws-w');if(nml.length)row('밤중 한 번',`${Math.round(avg(nml))}ml`,`최대 ${Math.max(...nml)}ml`)}}
   if(food.length){const fd=nDay(food),fa=food.map(x=>n2(x.amount)).filter(v=>v>0),ft=fa.reduce((a,b)=>a+b,0);row('이유식',`하루 ${r1(food.length/fd)}끼`,`${fd}일 기록`);if(ft){row('하루 양',`${Math.round(ft/nDay(food.filter(x=>n2(x.amount)>0)))}g`,`이번 주 총 ${Math.round(ft)}g`);row('한 끼 양',`${Math.round(avg(fa))}g`,`최대 ${Math.max(...fa)}g`)}}
   const RS=[],srow=(k,v,sub,cls)=>RS.push(`<div class="tws-r ${cls||''}"><span>${k}</span><b>${v}</b>${sub?`<small>${sub}</small>`:''}</div>`);
   if(sl.length){const sd=nDay(sl),hs=L=>r1(L.reduce((a,x)=>a+n2(x.amount),0)/60/nDay(L))/* 그 잠을 기록한 날만으로 나눔 */,nap=sl.filter(x=>sleepKindOf(x)!=='night'),nt=sl.filter(x=>sleepKindOf(x)==='night'),hm=v=>{v=Math.round(((v%1440)+1440)%1440);return FamilyTime.fmt(`${pad(Math.floor(v/60))}:${pad(v%60)}`)},avgT=(L,f,eve)=>{const v=L.map(f).filter(x=>x!=null).map(x=>eve&&x<12*60?x+1440:x);return v.length?hm(avg(v)):''};
    const nt2=nt.filter(x=>x.end&&mm(x.time)!=null);
    /* 깼다가 다시 잔 밤은 하룻밤으로 묶는다: 처음 잠든 시각, 마지막에 깬 시각, 잔 시간의 합 */
    const NG=Object.entries(nt2.reduce((o,x)=>{(o[x.date]=o[x.date]||[]).push(x);return o},{})).map(([d,L])=>{const v=L.map(x=>{let a=mm(x.time);const q=n2(x.amount)||((mm(x.end)-a+1440)%1440);if(a<720)a+=1440;return [a,a+q,q]});return {d,n:L.length+L.reduce((p,x)=>p+wkOf(x).length,0),a:Math.min(...v.map(o=>o[0])),e:Math.max(...v.map(o=>o[1])),s:v.reduce((p,o)=>p+o[2],0)}});
    if(nt.length){const bt=NG.length?hm(avg(NG.map(g=>g.a))):avgT(nt.filter(x=>!x._rd),x=>mm(x.time),1),wt=NG.length?hm(avg(NG.map(g=>g.e))):'';
     srow('입면 · 기상',`${bt||'-'} · ${wt||'-'}`,'잠드는 시각 · 깨는 시각','tws-w')}
    if(nt.length){srow('밤잠',`${hs(nt)}시간`,`${nDay(nt)}일 기록`);const lg=NG.filter(g=>g.s>0).sort((a,b)=>b.s-a.s)[0];if(lg)srow('제일 오래 잔 밤',`${r1(lg.s/60)}시간`,dl(lg.d));const wk=NG.filter(g=>g.n>1).sort((a,b)=>a.d.localeCompare(b.d));if(wk.length)srow('중간에 깬 밤',`${wk.length}일`,wk.map(g=>dl(g.d)).join(', '),'tws-w')}
    if(nap.length){const na=nap.map(x=>n2(x.amount)).filter(v=>v>0);srow('낮잠',`${hs(nap)}시간`,`하루 ${r1(nap.length/nDay(nap))}번`);if(na.length)srow('낮잠 한 번',`${r1(avg(na)/60)}시간`,`최대 ${r1(Math.max(...na)/60)}시간`,'tws-f')}
    /* 낮잠 시간대(맨 아래 한 줄): 시작 시각을 1시간 안쪽끼리 묶어 2번 넘게 겹치면 패턴 */if(nap.length){const ps=nap.map(x=>({a:mm(x.time),e:x.end?mm(x.end):null})).filter(o=>o.a!=null).sort((p,q)=>p.a-q.a),cl=[];ps.forEach(o=>{const c=cl[cl.length-1];if(c&&o.a-c[c.length-1].a<=60)c.push(o);else cl.push([o])});const pat=cl.filter(c=>c.length>=2).sort((p,q)=>q.length-p.length).slice(0,3).sort((p,q)=>p[0].a-q[0].a);
     if(pat.length)srow('낮잠 시간대',pat.map(c=>{const st=hm(avg(c.map(o=>o.a))),en=c.filter(o=>o.e!=null);return en.length?`${st}~${hm(avg(en.map(o=>o.e<o.a?o.e+1440:o.e)))}`:st}).join(' · '),`${pat.map(c=>c.length+'번').join(' · ')} 겹쳐요`,'tws-f');
     else srow('낮잠 시간대','아직 들쭉날쭉',`${ps.length}번 기록 · 같은 시간대가 아직 없어요`,'tws-f')}}
   const box=(t,L,ic)=>L.length?`<div class="tl-ago tlw-one"><b>${t}${ic}</b><div class="tws">${L.join('')}</div></div>`:'';
   return box(`${esc(nm||'아이')} 이번 주 먹기`,R,'<svg class="tws-ic" viewBox="0 0 28 28"><path d="M11.2 3.6c.2-.9 5.4-1 5.6 0l.4 2.8" fill="#f8c9da" stroke="#b78bbf" stroke-width="1.3" stroke-linecap="round"/><path d="M9.6 6.6c1.6-.5 7.2-.6 8.9.1.4 1.4-.2 1.9-.6 2.1" fill="#fff" stroke="#b78bbf" stroke-width="1.3" stroke-linecap="round"/><path d="M9.9 8.9c-1.1 1.6-1.4 3.2-1.3 6.1.1 3.3.2 6.4 1.1 8.1 1.3.9 7 1 8.7-.1.9-1.9.9-5 .9-8.2 0-2.6-.5-4.4-1.5-6-2.3-.5-5.6-.4-7.9.1z" fill="#fffaf2" stroke="#b78bbf" stroke-width="1.3" stroke-linejoin="round"/><path d="M9.1 15.2c2.6-.6 6.8-.5 10.3.1.1 2.6 0 5.6-.7 7.6-1.7.9-6.7.9-8.5.1-.8-1.8-1-4.6-1.1-7.8z" fill="#fde4a8"/><path d="M12.2 12.1h3.6M12.4 18.4h3" stroke="#d4a9cf" stroke-width="1.1" stroke-linecap="round"/><path d="M22.6 6.2c.9-1.4 2.9-.6 2.3 1-.4 1-2.3 2.2-2.3 2.2s-1.9-1.2-2.3-2.2c-.6-1.6 1.4-2.4 2.3-1z" fill="#f4a7c6"/></svg>')+box(`${esc(nm||'아이')} 이번 주 잠`,RS,'<svg class="tws-ic" viewBox="0 0 28 28"><path d="M15.9 4.4c-5.2.4-9 4.6-8.7 9.8.3 5.1 4.6 9 9.8 8.7 2.4-.2 4.5-1.2 6-2.8-4.9.6-9.4-2.9-9.9-7.9-.3-3 .9-5.9 2.8-7.8z" fill="#fbe7a6" stroke="#c9a54a" stroke-width="1.3" stroke-linejoin="round"/><circle cx="12.2" cy="15.6" r="1" fill="#f2b8c8"/><path d="M11 12.4c.6.5 1.3.5 1.8 0" fill="none" stroke="#a88a3a" stroke-width="1" stroke-linecap="round"/><path d="M18.6 5.2h3.4l-3.4 3.6h3.4M23.2 10.6h2.3l-2.3 2.5h2.3" fill="none" stroke="#9c86c9" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="6.2" cy="6.8" r=".9" fill="#c9b6f2"/><circle cx="24.4" cy="19.8" r=".8" fill="#c9b6f2"/></svg>')}
 function tlAgo(){const h=$('tlAgo');if(!h)return;const on=st.tlMode==='view';h.hidden=!on;if(!on)return;
  const a=read('timeline',[]).filter(x=>x.child===st.tlKid&&(x.type==='milk'||x.type==='food')&&x.date&&x.time).sort((p,q)=>(q.date+q.time).localeCompare(p.date+p.time))[0];
  if(!a){h.textContent='아직 수유 기록이 없어요.';return}
  const m=Math.floor((Date.now()-new Date(`${a.date}T${a.time}:00`).getTime())/60000);if(m<0||m>2880){h.hidden=true;return}
  const nm=a.type==='food'?'이유식':(SUB[a.sub||'formula']||{n:'수유'}).n;h.innerHTML=`🍼 <b>${esc(nm)}</b> 먹은 지 <b>${esc(durTxt(m))}</b> 지났어요 <small>(${esc(FamilyTime.fmt(a.time))})</small>`}
 setInterval(()=>{try{if(!$('timeline').classList.contains('hidden'))tlAgo()}catch(e){}},60000);
 function renderTimeline(){
  st.tlKid=ensureKid(st.tlKid,'timeline');
  st.tlMode=st.tlMode||'write';{const e=$('timeline');e.classList.toggle('tl-view',st.tlMode==='view');e.classList.toggle('tl-write',st.tlMode==='write')}if(st.tlMode==='write')st.tlView='day';$('tlModeBtn').textContent=st.tlMode==='view'?'기록 쓰기':'타임라인';
  chips($('tlKids'),vk('timeline'),st.tlKid,k=>{st.tlKid=k;try{window.famTlFresh()}catch(e){}renderTimeline()});
  chips($('tlViews'),[{k:'day',n:'1일'},{k:'week',n:'1주일'},{k:'month',n:'한 달'}],st.tlView,k=>{st.tlView=k;renderTimeline()});
  $('tlDayView').hidden=st.tlView!=='day';$('tlWeekView').hidden=st.tlView==='day';$('tlWHead').style.display=st.tlView==='month'?'none':'';
  tlMonth();
  if(st.tlView==='week')return renderWeek();
  if(st.tlView==='month')return renderMonthStats();
  {const on=tlOn();if(on.length&&!on.includes(st.tlType))st.tlType=on[0]}chips($('tlTypes'),tlOn().map(k=>({k,n:TL[k].n})),st.tlType,k=>{if(k!==st.tlType){['tlAmt','tlPrep','tlLeft','tlMemo','tlFoodMenu','tlSnack'].forEach(i=>{try{$(i).value=''}catch(e){}});try{$('tlFoodMore').innerHTML=''}catch(e){}st.tlCalc=false}st.tlType=k;st.tlDet=[];st.tlDetOpen=false;renderTimeline()});tlIcons($('tlTypes'));
  $('tlSubWrap').hidden=st.tlType!=='milk';chips($('tlSubs'),Object.entries(SUB).map(([k,v])=>({k,n:v.n})),st.tlSub,k=>{st.tlSub=k;renderTimeline()});
  const t=TL[st.tlType],u=st.tlType==='milk'?SUB[st.tlSub].u:st.tlType==='snack'&&st.tlSnackU==='개'?'개':t.u;try{$('tlUnitT').hidden=st.tlType!=='snack';$('tlUnitT').textContent=st.tlSnackU==='개'?'양으로':'갯수로';$('tlAmt').inputMode=u==='개'?'text':'decimal'}catch(e){}
  /* 아이를 바꾸면 앞 아이의 시각이 남지 않게 비우고 그 아이 것으로 다시 채움. 다른 기기에서 잠든 시각을 적은 경우도 새로 채움 */
  {const q=read('tlSleep',{})[st.tlKid],k=st.tlKid+'|'+(q?q.date+q.time:'');if(st.tlTK!==k){const sw=st.tlTK!=null&&st.tlTK.split('|')[0]!==st.tlKid;if(sw){['tlStart','tlEnd','tlSleepTo'].forEach(i=>$(i).value='');const g=read('tlFeedGo',{})[st.tlKid];if(g&&st.tlType==='milk'&&Date.now()-g.at<4*3600e3)$('tlStart').value=g.time}if(sw||q)$('tlSleepFrom').value=q?q.time:'';st.tlTK=k}}
  const sl=st.tlType==='sleep';$('tlSleepWrap').hidden=!sl;$('tlTime').parentElement.hidden=sl||RG.includes(st.tlType);{const p=read('tlSleep',{})[st.tlKid];if(sl){nwFill(p);if(p&&!$('tlSleepFrom').value)$('tlSleepFrom').value=p.time;if(!$('tlSleepFrom').value)$('tlSleepFrom').value=nowT();sleepTotal()}}
  $('tlAmtWrap').hidden=!t.amt;$('tlCalcKBtn').hidden=!['milk','food'].includes(st.tlType);$('tlNowStart').hidden=$('tlNowEnd').hidden=st.tlType!=='milk';if(!t.amt)$('tlKPad').hidden=true;$('tlFoodMenuWrap').hidden=st.tlType!=='food';$('tlFoodMoreWrap').hidden=st.tlType!=='food';{const cu=calcU(),fm=st.tlType==='milk'&&st.tlSub==='formula';if(fm)st.tlCalc=true;$('tlCalcBtn').hidden=!cu||fm;if(!cu)st.tlCalc=false;$('tlCalcBox').hidden=!st.tlCalc;$('tlCalcBtn').textContent=st.tlCalc?'계산 닫기':'남은 양으로 계산';if(cu){$('tlPrepL').textContent=`${fm?'탄 양':'준비한 양'} (${cu})`;$('tlLeftL').textContent=`남은 양 (${cu})`;$('tlPrep').placeholder=fm?'예: 160':'예: 200';$('tlLeft').placeholder=fm?'다 먹으면 비워 두세요':'예: 50';tlCalc()}$('tlAmtLabel').textContent=(st.tlType==='temp'?'체온':fm?'먹은 양':u==='개'?'갯수':'양')+' ('+(u||'')+')';}$('tlAmt').placeholder=st.tlType==='milk'?SUB[st.tlSub].ph:st.tlType==='temp'?'예: 36.8':u==='g'?'예: 80':u==='개'?'예: 2, 1/2':'예: 60';
  {const rg=RG.includes(st.tlType);$('tlRangeWrap').hidden=!rg;$('tlMemo').placeholder=({milk:'예: 잘 먹음, 트림함',food:'예: 당근 처음 먹어봄',snack:'예: 반만 먹음',sleep:'예: 두 번 깸, 낮잠',pee:'예: 기저귀 교체',poop:'예: 양이 많음',temp:'예: 해열제 먹임',hosp:'예: 수액 맞음, 처방약 3일분',tv:'예: 30분만 보기로 약속',study:'예: 수학 문제집 2장',play:'예: 까르르 웃었어요, 금방 싫증 냄'})[st.tlType]||'메모';$('tlProgWrap').hidden=!['tv','play'].includes(st.tlType);{const pl=st.tlType==='play',w=$('tlProgWrap');w.querySelector('label').textContent=pl?'놀이':'시청한 프로그램';$('tlProg').placeholder=pl?'예: 까꿍 놀이, 블록 쌓기, 그림책':'예: 뽀로로';const h=w.querySelector('.md-hint');if(h)h.hidden=pl}{const pl=st.tlType==='play';let sg=$('tlPlaySug');if(!sg){sg=document.createElement('div');sg.id='tlPlaySug';$('tlProg').after(sg)}sg.hidden=!pl;if(pl){const m=ageMonths(st.tlKid),B=PLAYS.find(b=>m==null||m<=b[0])||PLAYS[PLAYS.length-1],cur=$('tlProg').value.split(',').map(x=>x.trim()).filter(Boolean);sg.innerHTML=`<div class="det-h">${m==null?'놀이 추천':`${m}개월 놀이 추천`}<small>누르면 놀이 칸에 들어가요 · 여러 개 골라도 돼요</small></div><div class="cp-chips">${B[1].map(n=>`<button type="button" class="cp-chip${cur.includes(n)?' on':''}" data-play="${esc(n)}">${esc(n)}</button>`).join('')}</div>`}}$('tlSnackWrap').hidden=st.tlType!=='snack';$('tlHospWrap').hidden=st.tlType!=='hosp';if(st.tlType==='hosp')chips($('tlHospR'),HOSPR.map(k=>({k,n:k})),st.tlHosp||'',k=>{st.tlHosp=st.tlHosp===k?'':k;renderTimeline()});$('tlChkWrap').hidden=!(st.tlType==='hosp'&&st.tlHosp==='영유아검진');$('tlVacWrap').hidden=!(st.tlType==='hosp'&&st.tlHosp==='예방접종');$('tlDxWrap').hidden=!(st.tlType==='hosp'&&HDX.includes(st.tlHosp));$('tlDxL').textContent=st.tlHosp==='진료'?'증상·진단 내용':'진료 내용';$('tlHospDx').placeholder=({'영양·내분비':'예: 성장호르몬 용량 조절, 비타민D 처방','재활':'예: 대근육 운동치료 40분'})[st.tlHosp]||'예: 기침·콧물, 감기 진단 · 해열제 처방';$('tlVacAdd').hidden=$('tlVacList').children.length>=4;$('tlStudyGo').hidden=$('tlStudyStop').hidden=st.tlType!=='study';if(rg&&!$('tlStart').value)$('tlStart').value=(st.tlType==='study'&&(studyQ()||{}).time)||nowT();rangeMin();
   const dd=DET[st.tlType];$('tlDetWrap').hidden=!dd;if(dd){$('tlDetBtn').textContent=st.tlDetOpen?'상세 기록 닫기':'상세 기록';$('tlDetBox').hidden=!st.tlDetOpen;$('tlDetBox').innerHTML=dd.map((g,gi)=>g.if&&!g.if(st.tlDet)?'':(g.t?`<div class="det-h">${g.t}${g.h?`<small>${g.h}</small>`:''}</div>`:'')+'<div class="cp-chips">'+g.o.map(o=>`<button type="button" class="cp-chip${st.tlDet.includes(o)?' on':''}" data-det="${o}" data-gi="${gi}">${DCOL[o]?`<i class="det-dot" style="background:${DCOL[o]}"></i>`:''}${o}</button>`).join('')+'</div>').join('')}}
  const date=$('tlDate').value||today(),ALL=nightJoin(read('timeline',[])).filter(x=>x.child===st.tlKid),all=ALL.filter(x=>x.date===date&&x.type!=='temp'),moved=ALL.filter(x=>x._rd===date),md=medsOf(st.tlKid,date);
  const rows=nightGroup(all).concat(md.map(x=>({id:'m'+x.id,time:x.time||'',type:'med',amount:'',memo:`${x.name} ${doseTxt(x)}`,ro:1}))).sort((a,b)=>((b._rd?'9':'0')+(b.time||'')).localeCompare((a._rd?'9':'0')+(a.time||'')));
  /* 그날 몇 번째 낮잠인지 */const napNo={};rows.filter(x=>x.type==='sleep'&&sleepKindOf(x)==='nap').sort((a,b)=>(slM(a.time)||0)-(slM(b.time)||0)).forEach((x,i)=>{napNo[x.id]=i+1});
  const parts=partsFor(all,md);
  tlAgo();$('tlSumH').textContent=date===today()?'오늘 기록':date.slice(5).replace('-','.')+' 기록';
  $('tlSummary').innerHTML=parts.length?parts.map(x=>`<span>${x}</span>`).join(''):'<span class="cp-empty">이 날의 기록이 아직 없어요.</span>';{let rb=$('tlDayRing');if(!rb){rb=document.createElement('div');rb.id='tlDayRing';$('tlSummary').after(rb)}st.tlRingDay=date;const h=tlRing(read('timeline',[]).filter(x=>x.child===st.tlKid),[date]);rb.innerHTML=h;rb.hidden=!h}
  /* 밤잠은 전날 기록이라 오늘 목록에서는 일어난 시각을 따로 한 줄로 보여 준다 (보기만, 횟수·합계에는 안 들어감) */
  const wake=(()=>{const y=dayAdd(date,-1),L=nightGroup(nightJoin(read('timeline',[]).filter(x=>x&&x.child===st.tlKid&&[y,date].includes(x.date))).filter(x=>x.date===y)).filter(x=>x.type==='sleep'&&slM(x.time)!=null&&slM(x.end)!=null&&slM(x.end)<slM(x.time)&&sleepKindOf(x)==='night');const w=L.sort((a,b)=>slM(a.end)-slM(b.end)).pop();return w?{id:'wake',type:'wake',time:w.end,amount:String(parseFloat(w.amount)||(slM(w.end)-slM(w.time)+1440)%1440),ro:1}:null})();
  if(wake){const i=rows.findIndex(x=>!x._rd&&(x.time||'')<=wake.time);rows.splice(i<0?rows.length:i,0,wake)}
  $('tlList').innerHTML=rows.map(x=>`${tlRow(x,napNo[x.id])}${st.tlEdit===x.id?tlEditor(x._rd?{...x,date:x._rd}:x):''}`).join('')+(moved.length&&!wake?`<div class="tl-nj">어젯밤 잠은 ${esc(moved[0].date.slice(5).replace('-','.'))} 기록에 있어요${(e=>e?' · '+esc(FamilyTime.fmt(e))+'에 일어남':'')(moved.slice().sort((a,b)=>slM(a.time)-slM(b.time)).pop().end)}</div>`:'');$('tlList').querySelectorAll('.tl-ed [data-e=time],.tl-ed [data-e=end],.tl-ed [data-e=wk],.tl-ed [data-e=rs],.tl-ed [data-e=xa],.tl-ed [data-e=xb]').forEach(tAt);$('tlList').querySelectorAll('.ef-3').forEach(b=>{const q=k=>b.querySelector(`[data-e="${k}"]`),n=v=>parseFloat(String(v).replace(/[^\d.]/g,''));b.oninput=e=>{if(!['prep','left'].includes(e.target.dataset.e))return;const p=n(q('prep').value),l=n(q('left').value)||0;if(p&&l<=p)q('amount').value=Math.round((p-l)*10)/10}});
 }

 /* 하루 24시간 도넛: 시각별로 무엇을 했는지 (3시간 눈금, 기록 없는 시간은 흰색) */
 const RINGC={wake:'#fff1bf',gap:'#fff',sleep:'#b9a3e8',milk:'#f4a7c6',food:'#f6cf6e',snack:'#f2b8a2',pee:'#9fd6e8',poop:'#c9a98a',tv:'#a8d8c8',study:'#9fc3e8',play:'#f7b9a8',hosp:'#e8a0b8',med:'#d6c7ee'};
 function tlRing(all,days,hint){const t=today(),cand=days.filter(d=>d<=t&&all.some(x=>x.date===d&&x.type!=='temp'));if(!st.tlRingDay||!days.includes(st.tlRingDay))st.tlRingDay=cand[cand.length-1]||'';const d=st.tlRingDay;if(!d)return '';
  const mm=v=>{const m=String(v||'').match(/(\d{1,2}):(\d{2})/);return m?(+m[1])*60+(+m[2]):null},prev=(()=>{const x=new Date(d+'T12:00:00');x.setDate(x.getDate()-1);return `${x.getFullYear()}-${pad(x.getMonth()+1)}-${pad(x.getDate())}`})();
  const segs=[],cnt={},opn=[],wks=[];
  all.forEach(x=>{if(x.type==='temp')return;const a=mm(x.time),e=mm(x.end);if(a==null)return;
   if(x.type==='sleep')wkOf(x).forEach(v=>{const w=slM(v);if(x.date===(w<a?prev:d))wks.push(['wake',w,Math.min(1440,w+10)])});
   if(x.type==='sleep'&&x.date===d){let p=slM(x.end0);exOf(x).forEach(o=>{const q=slM(o.a);if(p!=null&&p>=a)wks.push(q>p?['gap',p,Math.max(q,p+6)]:['wake',p,p+8]);p=slM(o.b)})}
   if(x.date===d){cnt[x.type]=(cnt[x.type]||0)+1;let b=e!=null?(e>=a?e:1440):a+(x.type==='sleep'?0:18);if(x.type==='sleep'&&e==null){/* 잠든 시각만 있으면 소변처럼 작은 칸만 */if(!opn.includes(a)){opn.push(a);segs.push(['sleep',a,a+12])}return}segs.push([x.type,a,Math.min(1440,Math.max(b,a+12))])}
   else if(x.date===prev&&e!=null&&e<a)segs.push([x.type,0,e])});
  /* ‘지금부터 자요’로 잠든 시각만 정해 둔 경우도 작은 칸 */try{const sp=read('tlSleep',{})[st.tlKid],a0=sp&&sp.time?mm(sp.time):null,fresh=sp&&sp.date&&(Date.now()-new Date(sp.date+'T'+sp.time).getTime())<18*3600e3,done=sp&&sp.id&&all.some(x=>x.id===sp.id&&x.end);if(a0!=null&&fresh&&!done&&!opn.includes(a0)&&sp.date===d){opn.push(a0);segs.push(['sleep',a0,a0+12])}}catch(e){}
  delete cnt.sleep;{const n=nightGroup(nightJoin(all).filter(x=>x.type==='sleep'&&x.date===d)).length;if(n)cnt.sleep=n}
  const R=44,C=2*Math.PI*R,arc=(k,a,b)=>{const l=(b-a)/1440*C;return `<circle cx="60" cy="60" r="${R}" fill="none" stroke="${k==='sleepOpen'?'#d9ccf3':RINGC[k]||'#ddd'}"${k==='sleepOpen'?' opacity=".85"':''} stroke-width="20" stroke-dasharray="${l} ${C-l}" stroke-dashoffset="${-a/1440*C}" transform="rotate(-90 60 60)"/>`};
  const ticks=Array.from({length:8},(_,i)=>{const an=i*45*Math.PI/180,x1=60+Math.sin(an)*54,y1=60-Math.cos(an)*54,x2=60+Math.sin(an)*34,y2=60-Math.cos(an)*34,tx=60+Math.sin(an)*59.5,ty=60-Math.cos(an)*59.5+2.5;return `${i%2===0?`<line x1="${x2}" y1="${y2}" x2="${x1}" y2="${y1}" stroke="#e6dcf0" stroke-width=".8"/>`:''}<text x="${tx}" y="${ty}" text-anchor="middle" font-size="${i%2?6.5:7.2}" font-weight="${i%2?400:700}" fill="${i%2?'#a79bb3':'#5d4a78'}">${i*3}</text>`}).join('');
  const W=['일','월','화','수','목','금','토'],dw=W[new Date(d+'T12:00:00').getDay()],cl=Object.entries(cnt).sort((a,b)=>b[1]-a[1]);
  return `<div class="tlw-sum"><svg viewBox="-4 -4 128 128" class="tlw-donut" role="img" aria-label="${d} 하루 기록"><circle cx="60" cy="60" r="${R}" fill="none" stroke="#fff" stroke-width="20"/><circle cx="60" cy="60" r="${R+10}" fill="none" stroke="#eee6f5" stroke-width=".8"/><circle cx="60" cy="60" r="${R-10}" fill="none" stroke="#eee6f5" stroke-width=".8"/>${segs.concat(wks).map(s=>arc(...s)).join('')}${ticks}<text x="60" y="57" text-anchor="middle" font-size="9" fill="#a79bb3">${+d.slice(5,7)}.${+d.slice(8)} (${dw})</text><text x="60" y="71" text-anchor="middle" font-size="12" font-weight="700" fill="#5d4a78">${cl.reduce((a,[,v])=>a+v,0)}건</text></svg><div class="tlw-leg">${cl.map(([k,v])=>`<span><i style="background:${RINGC[k]||'#ddd'}"></i>${(TL[k]||{}).n||k}<b>${v}회</b></span>`).join('')}${hint?'<small class="tlw-rh">아래 막대의 요일을 누르면 그날로 바뀌어요</small>':''}</div></div>`}
 /* 1달 통계: 기록 종류 도넛 + 항목별 주차 막대 (1주일 보기와 같은 모양) */
 function renderMonthStats(){
  const base=st.tlMon||$('tlDate').value||today(),ym=base.slice(0,7),y=+ym.slice(0,4),m=+ym.slice(5,7),last=new Date(y,m,0).getDate();
  const days=Array.from({length:last},(_,i)=>`${ym}-${pad(i+1)}`),lead=new Date(y,m-1,1).getDay(),wkOf=d=>Math.floor((lead+(+d.slice(8))-1)/7),nW=wkOf(days[last-1])+1;
  const all=nightJoin(read('timeline',[])).filter(x=>x.child===st.tlKid),wr=all.filter(x=>x.date&&x.date.slice(0,7)===ym&&x.type!=='temp'),n2=v=>parseFloat(v)||0;
  const TC={};
  const cnt={};wr.forEach(x=>cnt[x.type]=(cnt[x.type]||0)+1);const cl=Object.entries(cnt).sort((a,b)=>b[1]-a[1]),ct=cl.reduce((a,[,v])=>a+v,0);{const LP=['#c9b6f2','#f4a7c6','#f6d98a','#a8d8c8','#9fc3e8','#f2b8a2','#b9a3e8','#e8a0b8','#d6c7ee'];cl.forEach(([k],i)=>TC[k]=LP[i%LP.length])} /* 가계부 앱 도넛과 같은 색: 많은 순서대로 라벤더·분홍·노랑·민트·하늘 */
  let dn='';/* 24시간 도넛은 1일 보기로 옮김 */if(0){const R=44,C=2*Math.PI*R;let off=0;const seg='';
   dn=`<div class="tlw-sum"><svg viewBox="0 0 120 120" class="tlw-donut" role="img" aria-label="${m}월 기록 종류"><circle cx="60" cy="60" r="${R}" fill="none" stroke="#f3edf8" stroke-width="18"/>${seg}<text x="60" y="57" text-anchor="middle" font-size="9" fill="#a79bb3">${m}월</text><text x="60" y="72" text-anchor="middle" font-size="13" font-weight="700" fill="#5d4a78">${ct}건</text></svg><div class="tlw-leg">${cl.map(([k,v])=>`<span><i style="background:${TC[k]||'#ddd'}"></i>${(TL[k]||{}).n||k}<b>${v}회</b></span>`).join('')}</div></div>`}
  const MET=[['milk','수유량','ml',x=>n2(x.amount)],['food','이유식','g',x=>n2(x.amount)],['sleep','수면','시간',x=>n2(x.amount)/60],['sleep:night','밤잠','시간',x=>n2(x.amount)/60],['sleep:nap','낮잠','시간',x=>n2(x.amount)/60],['tv','TV 시청','분',x=>n2(x.amount||x.dur)],['study','공부','분',x=>n2(x.amount||x.dur)],['play','놀이','분',x=>n2(x.amount||x.dur)],['pee','소변','회',()=>1],['poop','대변','회',()=>1]];
  const t=today(),passed=Math.max(1,new Set(wr.map(x=>x.date)).size)/* 기록이 하나라도 있는 날만 */;
  const bars=MET.map(([k,nm,u,fn])=>{const v=Array.from({length:nW},()=>0);wr.filter(x=>tlMt(x,k)).forEach(x=>{v[wkOf(x.date)]+=fn(x)});if(!v.some(Boolean))return '';const mx=Math.max(...v),tot=v.reduce((a,b)=>a+b,0),fmt=x=>u==='시간'?Math.round(x*10)/10:Math.round(x);
   return `<div class="tlw-chart${k.includes(':')?' tlw-sub':''}"><div class="tlw-ch"><b>${nm}</b><small>합계 ${fmt(tot)}${u} · 하루 평균 ${fmt(tot/passed)}${u}</small></div><div class="tlw-bars" style="grid-template-columns:repeat(${nW},minmax(0,1fr));gap:10px">${v.map((x,i)=>`<div class="tlw-b"><em>${x?fmt(x):''}</em><i style="height:${x?Math.max(6,x/mx*56):2}px;${x?'':'background:#efe7f6'}"></i><small>${i+1}주</small></div>`).join('')}</div></div>`}).join('');
  $('tlWeekList').innerHTML=(dn||bars)?dn+bars:'<div class="cp-empty">이 달에는 기록이 없어요.</div>';
 }
 document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#tlUnitT');if(!b)return;st.tlSnackU=st.tlSnackU==='개'?'g':'개';$('tlAmt').value='';renderTimeline()});
 document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#tlWeekList [data-rday]');if(!b)return;st.tlRingDay=b.dataset.rday;renderWeek()});
 function weekStart(d){const x=new Date(d+'T12:00:00');x.setDate(x.getDate()-x.getDay());return `${x.getFullYear()}-${pad(x.getMonth()+1)}-${pad(x.getDate())}`}
 function renderWeek(){
  if(!st.tlWeek)st.tlWeek=weekStart($('tlDate').value||today());
  const days=Array.from({length:7},(_,i)=>{const x=new Date(st.tlWeek+'T12:00:00');x.setDate(x.getDate()+i);return `${x.getFullYear()}-${pad(x.getMonth()+1)}-${pad(x.getDate())}`});
  const f=d=>d.slice(5).replace('-','.');$('tlWLabel').textContent=`${f(days[0])} ~ ${f(days[6])}`;tlMonth();
  const W=['일','월','화','수','목','금','토'],all=nightJoin(read('timeline',[])).filter(x=>x.child===st.tlKid);
  const wk=days.map((d,i)=>{const r=all.filter(x=>x.date===d&&x.type!=='temp'),p=partsFor(r,medsOf(st.tlKid,d));return p.length?`<div class="cp-wrow"><b>${f(d)} (${W[i]})</b><span>${p.join(' · ')}</span></div>`:''}).join('');
  /* 1주일 요약: 기록 종류 도넛 + 항목별 하루 막대 (기록이 있는 항목만) */
  const wr=all.filter(x=>days.includes(x.date)&&x.type!=='temp'),n2=v=>parseFloat(v)||0;
  const TC={};
  const cnt={};wr.forEach(x=>cnt[x.type]=(cnt[x.type]||0)+1);const cl=Object.entries(cnt).sort((a,b)=>b[1]-a[1]),ct=cl.reduce((a,[,v])=>a+v,0);{const LP=['#c9b6f2','#f4a7c6','#f6d98a','#a8d8c8','#9fc3e8','#f2b8a2','#b9a3e8','#e8a0b8','#d6c7ee'];cl.forEach(([k],i)=>TC[k]=LP[i%LP.length])} /* 가계부 앱 도넛과 같은 색: 많은 순서대로 라벤더·분홍·노랑·민트·하늘 */
  let dn='';/* 24시간 도넛은 1일 보기로 옮김 */if(0){const R=44,C=2*Math.PI*R;let off=0;const seg='';
   dn=`<div class="tlw-sum"><svg viewBox="0 0 120 120" class="tlw-donut" role="img" aria-label="이번 주 기록 종류"><circle cx="60" cy="60" r="${R}" fill="none" stroke="#f3edf8" stroke-width="18"/>${seg}<text x="60" y="57" text-anchor="middle" font-size="9" fill="#a79bb3">이번 주</text><text x="60" y="72" text-anchor="middle" font-size="13" font-weight="700" fill="#5d4a78">${ct}건</text></svg><div class="tlw-leg">${cl.map(([k,v])=>`<span><i style="background:${TC[k]||'#ddd'}"></i>${(TL[k]||{}).n||k}<b>${v}회</b></span>`).join('')}</div></div>`}
  const MET=[['milk','수유량','ml',x=>n2(x.amount)],['food','이유식','g',x=>n2(x.amount)],['sleep','수면','시간',x=>n2(x.amount)/60],['sleep:night','밤잠','시간',x=>n2(x.amount)/60],['sleep:nap','낮잠','시간',x=>n2(x.amount)/60],['tv','TV 시청','분',x=>n2(x.amount||x.dur)],['study','공부','분',x=>n2(x.amount||x.dur)],['play','놀이','분',x=>n2(x.amount||x.dur)],['pee','소변','회',()=>1],['poop','대변','회',()=>1]];
  const bars=MET.map(([k,nm,u,fn])=>{const v=days.map(d=>wr.filter(x=>x.date===d&&tlMt(x,k)).reduce((a,x)=>a+fn(x),0));if(!v.some(Boolean))return '';const mx=Math.max(...v),tot=v.reduce((a,b)=>a+b,0),nd=Math.max(1,v.filter(Boolean).length)/* 그 항목을 기록한 날만으로 평균 */,fmt=x=>u==='시간'?Math.round(x*10)/10:Math.round(x);
   return `<div class="tlw-chart${k.includes(':')?' tlw-sub':''}"><div class="tlw-ch"><b>${nm}</b><small>합계 ${fmt(tot)}${u} · 하루 평균 ${fmt(tot/nd)}${u}</small></div><div class="tlw-bars">${v.map((x,i)=>`<div class="tlw-b"><em>${x?fmt(x):''}</em><i style="height:${x?Math.max(6,x/mx*56):2}px;${x?'':'background:#efe7f6'}"></i><small data-rday="${days[i]}" class="${days[i]===st.tlRingDay?'on':''}">${W[i]}</small></div>`).join('')}</div></div>`}).join('');
  $('tlWeekList').innerHTML=tlOneLine(days)+(dn+bars)+(wk?`<div class="tlw-list">${wk}</div>`:'<div class="cp-empty">이 주에는 기록이 없어요.</div>');
 }
 [[$('tlTime').parentElement],[$('tlSleepWrap')],[$('tlTypes'),$('tlTypes').previousElementSibling],[$('tlSubWrap')],[$('tlRangeWrap')],[$('tlDetWrap')],[$('tlSnackWrap')],[$('tlHospWrap')],[$('tlAmtWrap').parentElement],[$('tlMemo'),$('tlMemo').previousElementSibling],[$('tlSave').parentElement]].flat().forEach(e=>e&&e.classList.add('tl-wr'));

 /* 기록 종류 칩 순서 바꾸기: 꾹 눌러서 옮기기 */
 (function(){let tm=null,drag=null,sx=0,sy=0,justDragged=0;const grid=()=>$('tlTypes');
  const saveO=()=>{const vis=[...grid().querySelectorAll('[data-k]')].map(b=>b.dataset.k),rest=tlOrd().filter(k=>!vis.includes(k));save('tlTypeOrder',[...vis,...rest])};
  document.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('#tlTypes [data-k]');if(!b)return;sx=e.clientX;sy=e.clientY;clearTimeout(tm);
   tm=setTimeout(()=>{drag=b;b.classList.add('drag');grid().classList.add('sorting');try{navigator.vibrate&&navigator.vibrate(15)}catch(x){}},380)},true);
  document.addEventListener('pointermove',e=>{if(!drag){if(tm&&(Math.abs(e.clientX-sx)>8||Math.abs(e.clientY-sy)>8)){clearTimeout(tm);tm=null}return}
   e.preventDefault();const el=document.elementFromPoint(e.clientX,e.clientY),t=el&&el.closest&&el.closest('#tlTypes [data-k]');if(!t||t===drag)return;
   const all=[...grid().children],a=all.indexOf(drag),i=all.indexOf(t);if(a<i)t.after(drag);else t.before(drag)},{passive:false});
  document.addEventListener('touchmove',e=>{if(drag)e.preventDefault()},{passive:false});
  const end=()=>{clearTimeout(tm);tm=null;if(!drag)return;drag.classList.remove('drag');grid().classList.remove('sorting');drag=null;justDragged=Date.now();saveO();toast('기록 종류 순서를 바꿨어요');renderTimeline()};
  document.addEventListener('pointerup',end,true);document.addEventListener('pointercancel',end,true);
  document.addEventListener('click',e=>{if(Date.now()-justDragged<400&&e.target.closest&&e.target.closest('#tlTypes')){e.stopPropagation();e.preventDefault()}},true);
  document.addEventListener('contextmenu',e=>{if(e.target.closest&&e.target.closest('#tlTypes'))e.preventDefault()},true)})();

 /* 육아 기록 화면이 새로 보일 때·앱을 잠시 껐다 다시 켰을 때: 맨 앞 칩(먹는 중이면 수유, 잠든 중이면 수면)으로 */
 (function(){const el=$('timeline');if(!el)return;let wasHid=el.classList.contains('hidden'),awayAt=0;
  const refresh=()=>{try{famTlFresh();renderTimeline()}catch(e){}};
  new MutationObserver(()=>{const h=el.classList.contains('hidden');if(wasHid&&!h)refresh();if(!wasHid&&h&&window.famTlUnstay)famTlUnstay();wasHid=h}).observe(el,{attributes:true,attributeFilter:['class']});
  document.addEventListener('visibilitychange',()=>{if(document.hidden){awayAt=Date.now();return}if(awayAt&&Date.now()-awayAt>20000&&!el.classList.contains('hidden')&&!document.querySelector('.fvc-wrap'))refresh();awayAt=0});
  if(!wasHid)refresh()})();
 /* '오늘 하루'에서 기록을 누르면: 쓰는 칸 대신 그날 기록 목록을 이 자리에 보여 줌(오른쪽 칸으로 안 보냄) */
 window.famTlShow=(id,date,kid)=>{window.__famTlStay=1;st.tlKid=kid;st.tlView='day';st.tlMode='view';st.tlEdit=null;st.tlWeek=null;$('tlDate').value=date;$('tlDate').dispatchEvent(new Event('change',{bubbles:true}));renderTimeline()};
 window.famTlUnstay=()=>{if(!window.__famTlStay)return;window.__famTlStay=0;st.tlMode='write';st.tlEdit=null;$('tlDate').value=today();$('tlDate').dispatchEvent(new Event('change',{bubbles:true}));renderTimeline()};
 $('tlModeBtn').onclick=()=>{if(window.__famTlStay)return famTlUnstay();st.tlMode=st.tlMode==='view'?'write':'view';renderTimeline()};
 $('tlWPrev').onclick=()=>{const x=new Date(st.tlWeek+'T12:00:00');x.setDate(x.getDate()-7);st.tlWeek=`${x.getFullYear()}-${pad(x.getMonth()+1)}-${pad(x.getDate())}`;renderWeek()};
 $('tlWNext').onclick=()=>{const x=new Date(st.tlWeek+'T12:00:00');x.setDate(x.getDate()+7);st.tlWeek=`${x.getFullYear()}-${pad(x.getMonth()+1)}-${pad(x.getDate())}`;renderWeek()};
 $('tlDate').addEventListener('change',()=>{st.tlWeek=null;renderTimeline()});
 function syncFoodMealPlan(child,date,time,menu,amount,previous){
  const slotFor=t=>{
    const m=String(t||'').match(/^(\d{1,2}):(\d{2})$/);if(!m)return '';
    const n=Number(m[1])*60+Number(m[2]);
    if(n>=480&&n<=720)return '아침';
    if(n>=721&&n<=1020)return '점심';
    if(n>=1021&&n<=1200)return '저녁';
    return '';
  };
  const all=read('mealsByDate',{}),person=kidName(child),clean=String(menu||'').trim(),qty=String(amount||'').trim();
  const savedText=clean+(qty?' '+qty+'g':'');
  const nm=x=>String(x||'').replace(/\s*\d+(?:\.\d+)?\s*g$/i,'').trim();
  const removeMenu=meta=>{
    if(meta&&!meta.slot&&meta.time)meta={...meta,slot:slotFor(meta.time)};
    if(!meta||!meta.date||!meta.slot||!meta.child||!meta.menu)return;
    const d=all[meta.date]||mealsForDate(meta.date);all[meta.date]=d;
    const p=d[meta.child]||{},v=String(p[meta.slot]||'');
    /* 메뉴에 쉼표가 있어도(‘죽, 큐브 140g’) 그 조각들을 모두 지워요 → 수정해도 두 번 써지지 않게 */
    const toks=String(meta.menu).split(/[,，]/).map(x=>x.trim()).filter(Boolean),tn=new Set(toks.map(nm));
    const parts=v.split(/[,，]/).map(x=>x.trim()).filter(Boolean).filter(x=>!toks.includes(x)&&!tn.has(nm(x)));
    if(parts.length)p[meta.slot]=parts.join(', ');else delete p[meta.slot];
    if(Object.keys(p).length)d[meta.child]=p;else delete d[meta.child];
  };
  removeMenu(previous);
  const slot=slotFor(time);
  if(savedText&&slot){
    const d=all[date]||mealsForDate(date);all[date]=d;
    d[person]=d[person]||{};
    const nt=savedText.split(/[,，]/).map(x=>x.trim()).filter(Boolean);
    const parts=String(d[person][slot]||'').split(/[,，]/).map(x=>x.trim()).filter(Boolean).filter(x=>!nt.includes(x));
    parts.push(...nt);
    d[person][slot]=parts.join(', ');
  }
  save('mealsByDate',all);
  if(date===dayKey())save('meals',all[date]||{});
  try{renderHomeMeals()}catch(e){}
  return savedText&&slot?{mealAuto:{date,slot,child:person,menu:savedText}}:{mealAuto:null};
}
$('tlSave').onclick=()=>{let t=TL[st.tlType],a=read('timeline',[]),nid=Date.now().toString(36),date=$('tlDate').value||today(),memo=$('tlMemo').value.trim();let time=FamilyTime.norm($('tlTime')),isCnt=st.tlType==='snack'&&st.tlSnackU==='개',amount=!t.amt?'':isCnt?cntNorm($('tlAmt').value):$('tlAmt').value.replace(/[^\d.]/g,''),end='',dur='';
  if(st.tlType==='sleep'){const f=$('tlSleepFrom')._parse($('tlSleepFrom').value),e=$('tlSleepTo')._parse($('tlSleepTo').value),m=sleepTotal();if(!f){toast('잠든 시각을 입력해 주세요.');return}time=f;if(e){end=e;amount=String(m)}
   const W=nwRead();if(W.some(p=>slM(p[0])==null)){toast('깬 시각을 적어 주세요.');return}if(e&&nwApply([],{date,time:f,end:e,amount},W)<0)return;const FD=fdRead($('tlNewFd'));if(fdBad(f,e,FD))return;
   const p=read('tlSleep',{}),q=p[st.tlKid],o0=q&&q.id&&a.find(x=>x.id===q.id),
    /* 잠든 시각이 이어 쓰던 기록과 같을 때만 그 기록을 마무리. 다른 시각이면 새 기록으로 따로 저장(이전 기록 덮어쓰기 금지) */
    o=o0&&o0.time===f?o0:null;
   /* ‘지금부터 자요’로 잠든 날(어제)이 있으면 그 날짜로 기록 */if(!o&&q&&q.time===f&&q.date)date=q.date;
   if(e)delete p[st.tlKid];else if(o)p[st.tlKid]={date:o.date,time:f,id:o.id};else p[st.tlKid]={date,time:f,id:nid};if(!e&&W.length)p[st.tlKid].wk=W;save('tlSleep',p);
   if(o){o.time=f;o.end=end;o.amount=amount;if(memo)o.memo=memo;delete o.wk;if(e)nwApply(a,o,W);else if(W.length)o.wk=W.map(p=>p[0]);fdPut(a,o.child,o.date,f,FD);save('timeline',a);tlReset();if(e){tlRoll(o.date,f,e);njSay(o.id)}toast(e?'수면 기록을 마쳤어요.':W.length?'깬 시각을 저장했어요. 일어나면 이어서 적어 주세요.':'잠든 시각을 고쳤어요.');return}
   if(!e)toast('잠든 시각만 저장했어요. 깨면 일어났어요를 누르고 저장해 주세요.')}
  if(RG.includes(st.tlType)){const f=$('tlStart')._parse($('tlStart').value),e=$('tlEnd')._parse($('tlEnd').value),m=rangeMin();if(!f){toast('시작 시각을 입력해 주세요.');return}time=f;if(e&&m!=null){end=e;dur=String(m);if(st.tlType==='tv'||st.tlType==='study'||st.tlType==='milk'&&st.tlSub==='breast')amount=String(m)}}
  if(st.tlType==='study'){const p=read('tlStudy',{}),q=studyQ(),o=q&&a.find(x=>x.id===q.id);if(o){o.time=time;o.end=end;o.dur=dur;o.amount=end?dur:'';if(memo)o.memo=memo;if(end)delete p[st.tlKid];save('tlStudy',p);save('timeline',a);tlReset();toast(end?`공부 ${durTxt(dur)} 기록했어요`:'공부 시작 시각을 고쳤어요');return}if(!end){p[st.tlKid]={id:nid,date,time};save('tlStudy',p);toast('공부 시작만 저장했어요. 끝나면 타이머 종료를 눌러 주세요.')}}
  if(st.tlType==='tv'&&end)tvArm(date,time,end,$('tlProg').value.trim());
  let hx={},foodAutoMeta={};if(st.tlType==='food'){hx.foodMenu=$('tlFoodMenu').value.trim();const ex=[...$('tlFoodMore').querySelectorAll('.tl-frow')].map(r=>({m:r.querySelector('[data-fm]').value.trim(),a:r.querySelector('[data-fa]').value.replace(/[^\d.]/g,'')})).filter(o=>o.m);if(ex.length){const fs=[{m:hx.foodMenu,a:amount},...ex].filter(o=>o.m);hx.foods=fs;hx.foodMenu=fs.map(o=>o.m).join(', ');const sm=fs.reduce((t,o)=>t+(parseFloat(o.a)||0),0);if(sm)amount=String(sm)}}if(st.tlType==='snack')hx.item=$('tlSnack').value.trim();if(st.tlType==='hosp'){hx.reason=st.tlHosp||'';if(HDX.includes(hx.reason)){hx.dx=$('tlHospDx').value.trim()}if(hx.reason==='예방접종'){hx.vac=[...$('tlVacList').querySelectorAll('[data-vac]')].map(i=>i.value.trim()).filter(Boolean)}
   if(hx.reason==='영유아검진'){const g=id=>{const v=parseFloat(String($(id).value).replace(',','.'));return v>0?v:''},h=g('tlChkH'),w=g('tlChkW'),c=g('tlChkC');if(h||w||c){try{const key=gKey[st.tlKid];let all={};try{all=JSON.parse(localStorage.getItem('growthMeasurements')||'{}')}catch(e){}const list=all[key]=all[key]||[];list.push({id:'g'+Date.now(),date,height:h,weight:w,head:c,note:'영유아검진'});localStorage.setItem('growthMeasurements',JSON.stringify(all));save('growthMeasurements',all);try{window.renderGrowth&&renderGrowth()}catch(e){}toast('검진 결과를 성장발달에도 기록했어요')}catch(e){}}}hx.hosp=$('tlHospN').value.trim();hx.next=($('tlHospNext').value||'').trim();hx.nextT=FamilyTime.norm($('tlHospT'))||'';
   if(hx.next){const ce=read('calendarEntries',[]);ce.push({type:'event',text:`${kidName(st.tlKid)} 병원 ${String(hx.reason||'').replace(/[()（）]/g,'').trim()}`,date:hx.next,endDate:hx.next,time:hx.nextT,location:hx.hosp||'',visibility:'shared',color:hospClr(),repeat:'none',memo:'육아 기록에서 자동 추가',tl:nid});save('calendarEntries',ce);try{window.renderMonthPage&&renderMonthPage();window.renderHomeAnniversaries&&renderHomeAnniversaries()}catch(e){}toast('다음 진료일을 캘린더에 저장했어요')}}
  if(st.tlType==='food'&&hx.foodMenu)foodAutoMeta=hx.foods?syncFoodMealPlan(st.tlKid,date,time,hx.foods.map(o=>o.m+(o.a?' '+o.a+'g':'')).join(', '),'',null):syncFoodMealPlan(st.tlKid,date,time,hx.foodMenu,amount,null);
  a.push({...hx,...foodAutoMeta,id:nid,child:st.tlKid,date,time,end,dur,detail:DET[st.tlType]?st.tlDet.slice():[],...(st.tlCalc&&calcU()&&tlCalc()?(()=>{const c=tlCalc(),am=parseFloat(amount);return {prep:String(c.p),left:String(!isNaN(am)&&am<=c.p?+(c.p-am).toFixed(1):c.l)}})():{}),prog:['tv','play'].includes(st.tlType)?$('tlProg').value.trim():'',...(st.tlType==='snack'&&st.tlSnackU==='개'?{unit:'개'}:{}),type:st.tlType,sub:st.tlType==='milk'?st.tlSub:'',amount,memo});if(st.tlType==='sleep'){const x=a[a.length-1],W=nwRead();if(end)nwApply(a,x,W);else if(W.length)x.wk=W.map(p=>p[0]);fdPut(a,x.child,x.date,x.time,fdRead($('tlNewFd')))}save('timeline',a);if(st.tlType==='sleep'&&end)setTimeout(()=>{tlRoll(date,time,end);njSay(nid)},0);const _ty=st.tlType,_nm=kidName(st.tlKid),_lb=_ty==='milk'?(st.tlSub==='breast'?'모유':st.tlSub==='formula'||!st.tlSub?'분유':TL.milk.n):TL[_ty].n;tlReset();if(_ty==='food'&&foodAutoMeta.mealAuto)toast('이유식 메뉴를 식단표에 저장했습니다.');else if(!((_ty==='sleep'||_ty==='study')&&!end))toast(`${_nm} ${_lb}${amount&&t.amt?` ${cntTxt(amount)}${_ty==='snack'&&st.tlSnackU==='개'?'개':t.u||(_ty==='milk'&&st.tlSub!=='breast'?'ml':'')}`:''} 기록했어요`)};
 /* 밤을 넘겨 일어났으면 기록 날짜를 일어난 날(오늘)로 넘겨요 → 아침 수유가 오늘에 기록 */
 function tlRoll(d,f,e){try{const td=today();if(d<td&&(e<f||d<td)){$('tlDate').value=td;try{$('tlDate').dispatchEvent(new Event('change',{bubbles:true}))}catch(x){}try{renderTimeline()}catch(x){}}}catch(x){}}
 function tlReset(){try{$('tlFoodMore').innerHTML=''}catch(e){}if(st.tlType==='milk'){const f=read('tlFeedGo',{});if(f[st.tlKid]){delete f[st.tlKid];save('tlFeedGo',f)}}$('tlFoodMenu').value='';$('tlPrep').value='';$('tlLeft').value='';st.tlCalc=false;const p=read('tlSleep',{})[st.tlKid];$('tlSleepFrom').value=p?p.time:'';$('tlSleepTo').value='';$('tlNewWk').dataset.k='';nwFill(p);sleepTotal();$('tlAmt').value='';$('tlPrep').value='';$('tlLeft').value='';$('tlMemo').value='';$('tlStart').value='';$('tlEnd').value='';$('tlProg').value='';$('tlSnack').value='';$('tlHospN').value='';$('tlHospDx').value='';$('tlHospNext').value='';$('tlHospT').value='';st.tlHosp='';['tlChkH','tlChkW','tlChkC'].forEach(i=>$(i).value='');$('tlVacList').innerHTML='<input class="field" data-vac maxlength="30" placeholder="예: DTaP 3차">';$('tlChkMsg').textContent='결과지를 찍으면 키·몸무게·머리둘레를 읽어서 성장발달에 기록해요.';st.tlDet=[];st.tlDetOpen=false;$('tlTime').value=nowT();renderTimeline()}
 /* TV 끌 시간 알람: 이 기기에서만 (동기화 안 함) */
 const TVK='famLocal_tvAlarms',tvList=()=>{try{return JSON.parse(localStorage.getItem(TVK)||'[]')}catch(e){return []}},tvSave=a=>{try{localStorage.setItem(TVK,JSON.stringify(a))}catch(e){}try{window.famPushLocal&&window.famPushLocal('tv',a)}catch(e){}};
 function tvArm(date,s,e,prog){const at=dtOf(date,e);if(dtOf(date,s)>at)at.setDate(at.getDate()+1);if(at.getTime()<=Date.now())return;const a=tvList();a.push({at:at.getTime(),kid:st.tlKid,prog});tvSave(a);try{window.Notification&&Notification.permission==='default'&&Notification.requestPermission()}catch(x){}toast(`${FamilyTime.fmt(e)}에 TV 끌 시간 알람이 울려요`)}
 function tvRing(x){const msg=`${kidName(x.kid)} TV 끌 시간이에요!`;try{navigator.vibrate&&navigator.vibrate([300,150,300])}catch(e){}beep();
  try{window.Notification&&Notification.permission==='granted'&&new Notification(msg,{body:x.prog||'',tag:'tv'+x.at})}catch(e){}
  const w=document.createElement('div');w.className='fvc-wrap';w.innerHTML=`<div class="fvc-card" role="alertdialog"><div class="fvc-ico">📺</div><div class="fvc-title">${esc(msg)}</div>${x.prog?`<p>${esc(x.prog)}</p>`:''}<div class="fvc-act"><button type="button" class="fb-secondary" data-later>10분 더</button><button type="button" class="fb-primary" data-ok>껐어요</button></div></div>`;document.body.append(w);
  w.querySelector('[data-ok]').onclick=()=>w.remove();w.querySelector('[data-later]').onclick=()=>{w.remove();const a=tvList();a.push({...x,at:Date.now()+600000});tvSave(a)}}
 function tvTick(){const a=tvList(),now=Date.now(),due=a.filter(x=>x.at<=now);if(!due.length)return;tvSave(a.filter(x=>x.at>now));due.forEach(x=>{if(now-x.at<3*3600000)tvRing(x)})}
 setInterval(tvTick,15000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)tvTick()});
 function studyQ(){const q=read('tlStudy',{})[st.tlKid];if(!q)return null;const o=read('timeline',[]).find(x=>x.id===q.id);return o&&!o.end?q:null}
 $('tlNowStart').onclick=()=>{$('tlStart').value=nowT();$('tlEnd').value='';rangeMin();{const f=read('tlFeedGo',{});f[st.tlKid]={date:$('tlDate').value||today(),time:$('tlStart').value,sub:st.tlSub,at:Date.now()};save('tlFeedGo',f)}toast('먹기 시작한 시각을 넣었어요.')};$('tlNowEnd').onclick=()=>{if(!$('tlStart').value)$('tlStart').value=nowT();$('tlEnd').value=nowT();rangeMin();toast('다 먹은 시각을 넣었어요. 양을 확인하고 저장해 주세요.')};
 $('tlStudyGo').onclick=()=>{if(studyQ()){toast('이미 공부 타이머가 돌아가고 있어요.');return}const a=read('timeline',[]),id=Date.now().toString(36),date=$('tlDate').value||today(),time=nowT();a.push({id,child:st.tlKid,date,time,end:'',dur:'',type:'study',sub:'',amount:'',memo:$('tlMemo').value.trim(),detail:[]});save('timeline',a);const p=read('tlStudy',{});p[st.tlKid]={id,date,time};save('tlStudy',p);$('tlStart').value=time;$('tlEnd').value='';toast('공부 타이머를 시작했어요. 화이팅!');renderTimeline()};
 $('tlStudyStop').onclick=()=>{const q=studyQ();if(!q){toast('시작한 공부 타이머가 없어요.');return}const a=read('timeline',[]),o=a.find(x=>x.id===q.id),m=Math.max(1,Math.round((Date.now()-dtOf(q.date,q.time).getTime())/60000));o.end=nowT();o.dur=o.amount=String(m);const memo=$('tlMemo').value.trim();if(memo)o.memo=memo;save('timeline',a);const p=read('tlStudy',{});delete p[st.tlKid];save('tlStudy',p);tlReset();toast(`공부 ${durTxt(m)} 기록했어요`)};
 setInterval(()=>{try{if(!$('timeline').classList.contains('hidden')&&st.tlType==='study')rangeMin()}catch(e){}},30000);
 $('tlVacAdd').onclick=()=>{const L=$('tlVacList');if(L.children.length>=4)return;L.insertAdjacentHTML('beforeend','<input class="field" data-vac maxlength="30" placeholder="접종 이름">');L.lastElementChild.focus();$('tlVacAdd').hidden=L.children.length>=4};
 /* 영유아검진 결과지 → 키·몸무게·머리둘레 (사진 글자 읽기: 인터넷 연결 시 tesseract.js 사용) */
 const chkParse=raw=>{const t=String(raw||'').replace(/(\d),(\d)/g,'$1.$2').replace(/[ \t]+/g,' '),n=re=>{const m=t.match(re);return m?parseFloat(m[1]):''};
  let h=n(/(?:키|신장)[^\d\n]{0,14}(\d{2,3}(?:\.\d{1,2})?)/),w=n(/(?:몸무게|체중)[^\d\n]{0,14}(\d{1,2}(?:\.\d{1,2})?)/),c=n(/(?:머리\s*둘레|두위)[^\d\n]{0,14}(\d{2}(?:\.\d{1,2})?)/);
  if(!w){const m=t.match(/(\d{1,2}(?:\.\d{1,2})?)\s*kg/i);if(m)w=parseFloat(m[1])}
  if(!h||!c){const cm=[...t.matchAll(/(\d{2,3}(?:\.\d{1,2})?)\s*cm/gi)].map(m=>parseFloat(m[1]));if(!h)h=cm.find(v=>v>=45&&v<=160)||'';if(!c)c=cm.find(v=>v>=30&&v<=58&&v!==h)||''}
  return {h:h>=40&&h<=180?h:'',w:w>=1.5&&w<=60?w:'',c:c>=28&&c<=60?c:''}};
 window.famChkParse=chkParse;
 const loadOCR=()=>new Promise((ok,no)=>{if(window.Tesseract)return ok(window.Tesseract);const sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/npm/tesseract.js@5.1.0/dist/tesseract.min.js';sc.onload=()=>window.Tesseract?ok(window.Tesseract):no();sc.onerror=()=>no();document.head.append(sc)});
 async function chkOCR(file){if(!file)return;const msg=$('tlChkMsg');msg.textContent='결과지에서 글자를 읽고 있어요… 처음에는 1분쯤 걸릴 수 있어요.';
  try{const url=await new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(fr.result);fr.readAsDataURL(file)});const T=await loadOCR(),wk=await T.createWorker('kor+eng'),res=await wk.recognize(url);await wk.terminate();
   const v=chkParse(res&&res.data&&res.data.text);let got=[];if(v.h){$('tlChkH').value=v.h;got.push('키')}if(v.w){$('tlChkW').value=v.w;got.push('몸무게')}if(v.c){$('tlChkC').value=v.c;got.push('머리둘레')}
   msg.textContent=got.length?`${[v.h&&'키 '+v.h+'cm',v.w&&'몸무게 '+v.w+'kg',v.c&&'머리둘레 '+v.c+'cm'].filter(Boolean).join(' · ')}을(를) 읽었어요. 저장하면 성장발달에 기록돼요.`:'숫자를 찾지 못했어요. 성장발달에서 직접 입력해 주세요.'}
  catch(e){msg.textContent='글자를 읽지 못했어요. 인터넷 연결을 확인하거나 성장발달에서 직접 입력해 주세요.'}}
 $('tlChkCam').onclick=()=>$('tlChkCamF').click();$('tlChkAlb').onclick=()=>$('tlChkAlbF').click();
 $('tlChkCamF').onchange=e=>{chkOCR(e.target.files[0]);e.target.value=''};$('tlChkAlbF').onchange=e=>{chkOCR(e.target.files[0]);e.target.value=''};
 $('tlCalcBtn').onclick=()=>{st.tlCalc=!st.tlCalc;renderTimeline()};['input','change'].forEach(e=>{$('tlPrep').addEventListener(e,tlCalc);$('tlLeft').addEventListener(e,tlCalc)});
 $('tlDetBtn').onclick=()=>{st.tlDetOpen=!st.tlDetOpen;renderTimeline()};
 $('tlCfg').onclick=()=>{const w=document.createElement('div');w.className='fvc-wrap';document.body.append(w);const KS=vk('timeline').map(x=>x.k);let kid=st.tlKid,draft={};KS.forEach(k=>draft[k]=tlOffOf(k).slice());
  const dr=()=>{const off=draft[kid]||[];w.innerHTML=`<div class="fvc-card tl-cfg" role="dialog"><div class="fvc-title">기록 종류 설정</div><p>아이마다 보이게 할 기록 종류를 골라요.</p>${KS.length>1?'<div class="cp-chips tl-cfg-kids" data-ck></div>':''}<div class="cp-chips">${TLK().map(k=>`<button type="button" class="cp-chip ${off.includes(k)?'':'on'}" data-tk="${k}">${TL[k].n}</button>`).join('')}</div><div class="fvc-act"><button type="button" class="fam-act" data-x>닫기</button><button type="button" class="fam-act" data-save>저장</button></div></div>`;if(KS.length>1)chips(w.querySelector('[data-ck]'),vk('timeline'),kid,x=>{kid=x;dr()});tlIcons(w)};dr();
  w.onclick=e=>{const b=e.target.closest('[data-tk]');if(b){const k=b.dataset.tk;let off=draft[kid]||[];off=off.includes(k)?off.filter(x=>x!==k):[...off,k];if(TLK().every(x=>off.includes(x))){toast('기록 종류를 하나 이상 남겨 주세요.');return}draft[kid]=off;b.classList.toggle('on',!off.includes(k));return}
   if(e.target.closest('[data-save]')){const v={};KS.forEach(k=>v[k]=draft[k]||[]);save('tlTypeOff',v);w.remove();renderTimeline();toast('기록 종류를 저장했어요');return}
   if(e.target===w||e.target.closest('[data-x]'))w.remove()}};
 ['input','change'].forEach(e=>{$('tlStart').addEventListener(e,rangeMin);$('tlEnd').addEventListener(e,rangeMin)});
 document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#tlPlaySug [data-play]');if(!b)return;const i=$('tlProg'),n=b.dataset.play,L=i.value.split(',').map(x=>x.trim()).filter(Boolean),k=L.indexOf(n);if(k>=0)L.splice(k,1);else L.push(n);i.value=L.join(', ').slice(0,80);renderTimeline()});
 $('tlDetBox').onclick=e=>{const b=e.target.closest('[data-det]');if(!b)return;const o=b.dataset.det,g=DET[st.tlType][+b.dataset.gi],had=st.tlDet.includes(o);if(g.one||g.ex===o)st.tlDet=st.tlDet.filter(x=>!g.o.includes(x));else if(g.ex)st.tlDet=st.tlDet.filter(x=>x!==g.ex);st.tlDet=st.tlDet.filter(x=>x!==o);if(!had)st.tlDet.push(o);{const G=DET[st.tlType];G.forEach(q=>{if(q.if&&!q.if(st.tlDet))st.tlDet=st.tlDet.filter(x=>!q.o.includes(x))})}renderTimeline()};
 $('tlSleepStart').onclick=()=>{const p=read('tlSleep',{});p[st.tlKid]={date:$('tlDate').value||today(),time:nowT()};save('tlSleep',p);try{renderTimeline()}catch(e){}$('tlSleepFrom').value=p[st.tlKid].time;$('tlSleepTo').value='';sleepTotal();toast('잠든 시각을 기록했어요. 잘 자요!')};
 $('tlSleepWake').onclick=()=>{const p=read('tlSleep',{})[st.tlKid];if(p){$('tlSleepFrom').value=p.time;if(p.date&&p.date!==$('tlDate').value){$('tlDate').value=p.date;$('tlDate').dispatchEvent(new Event('change',{bubbles:true}))}}$('tlSleepTo').value=nowT();sleepTotal()};
 ['input','change'].forEach(e=>{$('tlSleepFrom').addEventListener(e,sleepTotal);$('tlSleepTo').addEventListener(e,sleepTotal)});
 /* 깬 시각 줄(WK=[깬,다시 잠든])대로 기록 x를 a 안에서 나눈다. 나눈 개수, 잘못 적었으면 -1 */
 function wkSplit(a,x,WK){const s0=slM(x.time),e0=slM(x.end),df=v=>(slM(v)-s0+1440)%1440;if(WK.some(p=>slM(p[0])==null)){toast('깬 시각을 적어 주세요.');return -1}if(s0==null||e0==null){toast('시작과 종료 시각도 적어 주세요.');return -1}
    /* 다시 잠든 시각을 아는 것만 나눈다: 잠든 시각~깬 시각, 다시 잠든 시각~다음 깬 시각 … 일어난 시각. 모르는 것은 깬 시각(wk)만 남기고 잔 시간은 그대로 */
    const tot=(e0-s0+1440)%1440,A=WK.map(p=>{const w=df(p[0]);return {w,q:slM(p[1])==null?w:df(p[1]),wt:p[0],qt:p[1],k:slM(p[1])!=null}}).sort((m,n)=>m.w-n.w);if(A.some((p,i)=>!(p.w>(i?A[i-1].q:0)&&p.w<=p.q&&p.q<tot))){toast('깬 시각이 잠든 시각과 일어난 시각 사이여야 하고, 서로 겹치면 안 돼요.');return -1}
    const P=A.filter(p=>p.k),U=A.filter(p=>!p.k),wkIn=(o,a1,b1)=>{const L=U.filter(u=>u.w>a1&&u.w<b1).map(u=>u.wt);if(L.length)o.wk=L;return o},kd=sleepKindOf(x),d0=x.date,ex=x.end,id=Date.now().toString(36),base={...x};
    if(P.length){x.sleepKind=kd;x.end=P[0].wt;x.amount=x.dur=String(P[0].w)}wkIn(x,0,P.length?P[0].w:tot);
    P.forEach((p,i)=>{const nx=P[i+1],b1=nx?nx.w:tot,m=String(b1-p.q);a.push(wkIn({...base,sleepKind:kd,id:id+'w'+i,time:p.qt,end:nx?nx.wt:ex,amount:m,dur:m,memo:'',date:s0+p.q>=1440?dayAdd(d0,1):d0},p.q,b1))})
  return P.length}
 $('tlList').onclick=e=>{let wkCut=0;{const xo=e.target.closest('[data-exadd]');if(xo){const w=xo.previousElementSibling,bx=xo.closest('.tl-ed'),L=[...w.querySelectorAll('[data-e=xb]')],l=L[L.length-1]||bx.querySelector('[data-e=end]');if(w.children.length>=8)return;w.insertAdjacentHTML('beforeend',exRow(l&&l._parse?l._parse(l.value):l?l.value:'','',''));w.lastElementChild.querySelectorAll('[data-e=xa],[data-e=xb]').forEach(tAt);return}
  const xd=e.target.closest('[data-exdel]');if(xd){xd.parentElement.remove();return}
  const wo=e.target.closest('[data-wkadd]');if(wo){const w=wo.previousElementSibling;if(w.children.length>=12)return;w.insertAdjacentHTML('beforeend',wkRow(''));const d=w.lastElementChild;d.querySelectorAll('input').forEach(tAt);wo.textContent='＋ 또 깼어요';return}const wx=e.target.closest('[data-wkdel]');if(wx){const w=wx.closest('.tl-wk');wx.parentElement.remove();if(!w.children.length)w.nextElementSibling.textContent='중간에 깼어요';return}const ed=e.target.closest('[data-tl-edit]');if(ed){st.tlEdit=st.tlEdit===ed.dataset.tlEdit?null:ed.dataset.tlEdit;renderTimeline();return}if(e.target.closest('[data-tl-ecancel]')){st.tlEdit=null;renderTimeline();return}const sk=e.target.closest('button[data-sleep-kind]');if(sk){const edbox=sk.closest('.tl-ed');edbox.dataset.skind=sk.dataset.sleepKind;edbox.dataset.sleepKindChanged='1';edbox.querySelectorAll('[data-sleep-kind]').forEach(b=>b.classList.toggle('on',b===sk));return}const sv=e.target.closest('[data-tl-esave]');if(sv){const box=sv.closest('.tl-ed'),a=read('timeline',[]),x=a.find(y=>y.id===sv.dataset.tlEsave);if(!x)return;/* 묶어 보인 밤잠은 하나로 합친 뒤 적힌 깬 시각대로 다시 나눈다 */(box.dataset.ids||'').split(',').forEach(id=>{if(id&&id!==x.id){const k=a.findIndex(y=>y.id===id);if(k>=0)a.splice(k,1)}});const xOld={date:x.date,time:x.time,menu:String(x.foodMenu||'').trim()+(String(x.amount||'').trim()?' '+String(x.amount).trim()+'g':''),child:kidName(x.child)};const g=k=>box.querySelector(`[data-e="${k}"]`),tm=g('time'),en=g('end'),f=tm&&(tm._parse?tm._parse(tm.value):tm.value.trim());if(!f){toast('시간을 입력해 주세요.');return}{const dd=g('date');if(dd&&/^\d{4}-\d{2}-\d{2}$/.test(dd.value))x.date=dd.value}x.time=f;if(en){const e2=en._parse?en._parse(en.value):en.value.trim();x.end=e2||'';if(e2){const [h1,m1]=f.split(':').map(Number),[h2,m2]=e2.split(':').map(Number),m=((h2*60+m2)-(h1*60+m1)+1440)%1440;x.dur=String(m);if(x.type==='sleep'||x.type==='tv'||x.type==='study'||x.type==='milk'&&x.sub==='breast')x.amount=String(m)}}const o0={amount:parseFloat(x.amount),left:parseFloat(x.left)};['amount','item','prog','hosp','memo','foodMenu','prep','left'].forEach(k=>{const i=g(k);if(i)x[k]=k==='amount'&&box.dataset.unit==='개'?cntNorm(i.value):['amount','prep','left'].includes(k)?i.value.replace(/[^\d.]/g,''):i.value.trim()});if(x.type==='snack'){if(box.dataset.unit==='개')x.unit='개';else delete x.unit}{const pa=parseFloat(x.prep),la=parseFloat(x.left);{const am=parseFloat(x.amount);if(g('prep')&&!isNaN(pa)&&pa>0){const lc=!isNaN(la)&&la!==o0.left,ac=!isNaN(am)&&am!==o0.amount;if(lc&&!ac&&la<=pa)x.amount=String(+(pa-la).toFixed(1));else if(!isNaN(am)&&am<=pa)x.left=String(+(pa-am).toFixed(1))}}if(g('prep')&&!x.amount&&!isNaN(pa)){x.amount=String(Math.max(0,+(pa-(isNaN(la)?0:la)).toFixed(1)))}if(g('left')&&!x.amount&&isNaN(pa)&&!isNaN(la)){toast('먹은 양 칸에 넣거나, 탄 양도 같이 넣어 주세요.');return}}if(x.type==='food'){const mealSync=syncFoodMealPlan(x.child,x.date,x.time,x.foodMenu||'',x.amount||'',x.mealAuto||xOld);x.mealAuto=mealSync.mealAuto||null}if(x.type==='sleep'){if(box.dataset.sleepKindChanged==='1')x.sleepKind=box.dataset.skind;else if(!['night','nap'].includes(x.sleepKind))delete x.sleepKind;
   const iv=i=>i._parse?i._parse(i.value):i.value.trim(),WK=[...box.querySelectorAll('.tl-wkr:not(.tl-fdr)')].map(d=>[...d.querySelectorAll('input')].map(iv)).filter(p=>p[0]||p[1]);
   delete x.wk;delete x.ext;delete x.end0;
   const EX=[...box.querySelectorAll('.tl-exr')].map(d=>({a:iv(d.querySelector('[data-e=xa]')),b:iv(d.querySelector('[data-e=xb]')),m:d.querySelector('[data-e=xm]').value.trim()})).filter(o=>o.b||o.m);
   if(EX.length){if(WK.length){toast('낮잠 연장과 중간에 깬 시각은 함께 적을 수 없어요.');return}const s0=slM(x.time),e0=slM(x.end);if(e0==null){toast('처음 깬 시각을 적어 주세요.');return}if(EX.some(o=>slM(o.a)==null||slM(o.b)==null)){toast('다시 잠든 시각과 깬 시각을 적어 주세요.');return}
    const df=v=>(slM(v)-s0+1440)%1440;let pe=df(x.end),gap=0;EX.sort((m,n)=>df(m.a)-df(n.a));for(const o of EX){const p=df(o.a),q=df(o.b);if(p<pe||q<=p){toast('연장한 시각은 앞에서 깬 시각보다 뒤여야 해요.');return}gap+=p-pe;pe=q}
    x.end0=x.end;x.end=EX[EX.length-1].b;x.ext=EX;x.amount=x.dur=String(pe-gap);if(!x.sleepKind)x.sleepKind='nap'}
   const FD=fdRead(box),fk=[x.child,x.date,x.time];if(fdBad(x.time,x.end,FD))return;if(WK.length){wkCut=wkSplit(a,x,WK);if(wkCut<0)return}fdPut(a,...fk,FD)}
  save('timeline',a);st.tlEdit=null;renderTimeline();toast(wkCut?'깨어 있던 시간을 빼고 나눴어요.':'기록을 수정했어요.');return}}const b=e.target.closest('[data-tl-del]');if(!b)return;const ids=(b.dataset.ids||b.dataset.tlDel).split(','),go=()=>{save('timeline',read('timeline',[]).filter(x=>!ids.includes(x.id)));renderTimeline()};if(ids.length>1)FamilyConfirm({title:'밤잠 삭제',msg:'이날 밤잠을 모두 지울까요?',lines:[],okText:'삭제',noText:'취소',onOk:go});else go()};

 /* ===== 투약 (5 Right) ===== */
const WAYS={'물약':{u:'mL',i:'<svg viewBox="0 0 24 24" fill="none" stroke="#8b6fc9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6v3l2 3v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V9l2-3z" fill="#f9d3e3"/><path d="M7 13h10"/></svg>'},'가루약':{u:'g',i:'<svg viewBox="0 0 24 24" fill="none" stroke="#8b6fc9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 7h14v12H5z" fill="#fdf0c8"/><path d="M5 7l2-3h10l2 3"/><circle cx="9" cy="12" r="1"/><circle cx="14" cy="15" r="1"/><circle cx="13" cy="11" r="1"/></svg>'},'알약':{u:'정',i:'<svg viewBox="0 0 24 24" fill="none" stroke="#8b6fc9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(-45 12 12)"><rect x="3" y="8" width="18" height="8" rx="4" fill="#e7dcf8"/><path d="M12 8v8"/></g></svg>'},'주사':{u:'mL',i:'<svg viewBox="0 0 24 24" fill="none" stroke="#8b6fc9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3l5 5M14 5l5 5-9 9H5v-5z" fill="#e7dcf8"/><path d="M3 21l3-3M11 13l3 3"/></svg>'},'수액':{u:'mL',i:'<svg viewBox="0 0 24 24" fill="none" stroke="#8b6fc9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3h8v3H8z"/><path d="M7 6h10v10a5 5 0 0 1-10 0z" fill="#d9ecf8"/><path d="M12 11c-1.8 2.2-2.2 3-2.2 3.8a2.2 2.2 0 0 0 4.4 0c0-.8-.4-1.6-2.2-3.8z" fill="#fff"/></svg>'},'좌약':{u:'개',i:'<svg viewBox="0 0 24 24" fill="none" stroke="#8b6fc9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12c0-3 3-6 8-6 5 0 8 3 8 6s-3 6-8 6c-5 0-8-3-8-6z" fill="#f9d3e3"/><path d="M9 10c1-1 3-1 4 0"/></svg>'},'패치':{u:'매',i:'<svg viewBox="0 0 24 24" fill="none" stroke="#8b6fc9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="10" rx="3" fill="#fdf0c8"/><rect x="8" y="9.5" width="8" height="5" rx="1.5" fill="#f9d3e3"/></svg>'},'주사':{u:'mL',i:'<svg viewBox="0 0 24 24" fill="none" stroke="#8b6fc9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4l6 6M17 7l-9 9-3 1 1-3 9-9" fill="#f9d3e3"/><path d="M11 8l5 5M4 20l2-2"/></svg>'}};
 const wayUnit=r=>r==='가루약'?(st.mdPow==='dry'?'g':'정'):(WAYS[r]||{u:'mL'}).u;
 const LIQ={apap:32,ibu:20,dexi:12},PRE={apap:[80,160,325,500],ibu:[100,200],dexi:[150,300]};
 const liqFixed=()=>st.mdRoute==='물약'?(LIQ[st.mdDrug]||0):0;
 const DRUGS={apap:{n:'아세트아미노펜',cls:'apap',min:10,max:15,gap:4,per:5,age:4},ibu:{n:'이부프로펜',cls:'nsaid',min:5,max:10,gap:4,per:4,age:6},dexi:{n:'덱시부프로펜',cls:'nsaid',min:5,max:7,gap:4,per:4,age:6},custom:{n:'직접 입력',cls:'custom'}};
 const gKey={first:'yeonwoo',second:'yeonjun',third:'third',fourth:'fourth'};
 const lastGrowthWeight=k=>{try{const a=(JSON.parse(localStorage.getItem('growthMeasurements')||'{}')[gKey[k]]||[]).filter(x=>x.weight).sort((x,y)=>x.date.localeCompare(y.date));return a.length?{w:a[a.length-1].weight,d:a[a.length-1].date}:null}catch{return null}};
 const dtOf=(d,t)=>new Date(`${d}T${t||'00:00'}:00`);
 const hhmm=d=>`${pad(d.getHours())}:${pad(d.getMinutes())}`;
 function drugDef(){
  if(st.mdDrug!=='custom')return {...DRUGS[st.mdDrug],key:st.mdDrug};
  const z=id=>{const v=num($(id).value);return v>0?v:null};
  return {key:'custom',n:$('mdCName').value.trim()||'직접 입력',cls:'custom:'+($('mdCName').value.trim()||'?'),min:z('mdCMin'),max:z('mdCMax'),gap:z('mdCGap'),per:z('mdCPer'),age:null};
 }
 function evalDose(c){
  const d=c.drug,errs=[],warns=[],R=[];const kg=c.weight,mg=c.ml*c.conc,mgkg=kg>0?mg/kg:0;
  // R1 대상
  let r1={k:'대상',v:kidName(c.kid),sub:`${kg>0?kg+'kg':'몸무게 미입력'} · ${ageText(c.ageM)}`,s:'ok'};
  if(!(kg>0)){errs.push('몸무게(kg)를 입력해 주세요.');r1.s='err'}
  if(d.age&&c.ageM!=null&&c.ageM<d.age){errs.push(`${d.n}은(는) 생후 ${d.age}개월부터 사용해요.`);r1.s='err'}
  else if(d.age&&c.ageM==null){warns.push('생년월일이 없어 연령 제한을 확인할 수 없어요.');if(r1.s==='ok')r1.s='warn'}
  R.push(r1);
  // R2 약
  let r2={k:'약',v:d.n,sub:d.key==='custom'?(c.cat==='cold'?(c.sub==='abx'?'항생제':c.sub==='inj'?'자가주사':'증상약'):'기타'):d.cls==='apap'?'해열진통제':d.cls==='nsaid'?'소염 해열진통제':'',s:'ok'};
  if(d.key==='custom'&&!$('mdCName').value.trim()){errs.push('약 이름을 입력해 주세요.');r2.s='err'}
  R.push(r2);
  // R3 용량
  let r3={k:'용량',v:'',sub:'',s:'ok'};
  if(!(c.conc>0)){errs.push(`약 성분 함량(mg/${c.unit})을 입력해 주세요. 약 라벨에서 확인할 수 있어요.`);r3.s='err';r3.v='함량 미입력'}
  else if(!(c.ml>0)){errs.push(`1회 용량(${c.unit})을 입력해 주세요.`);r3.s='err';r3.v='용량 미입력'}
  else{
   r3.v=`${c.ml}${c.unit} (${+mg.toFixed(0)}mg)`;r3.sub=kg>0?`${+mgkg.toFixed(1)}mg/kg`:'';
   if(kg>0&&d.max){const lo=d.min?+(d.min*kg/c.conc).toFixed(1):null,hi=+(d.max*kg/c.conc).toFixed(1);r3.sub+=` · 허용 ${lo!=null?lo+'~':'~'}${hi}${c.unit}`;
    if(mgkg>d.max+1e-9){errs.push(`1회 용량이 최대 ${d.max}mg/kg(${hi}${c.unit})를 넘어요.`);r3.s='err'}
    else if(d.min&&mgkg<d.min-1e-9){warns.push(`1회 용량이 권장 최소 ${d.min}mg/kg보다 적어요.`);if(r3.s==='ok')r3.s='warn'}}
   if(d.key==='custom'&&!d.max){warns.push('1회 최대 용량이 설정되지 않아 용량을 제한할 수 없어요.');if(r3.s==='ok')r3.s='warn'}
  }
  R.push(r3);
  // R4 경로
  R.push({k:'경로',v:c.route,s:'ok'});
  // R5 시간 / 1일 총량
  let r5={k:'시간',v:`${c.date.slice(5).replace('-','.')} ${FamilyTime.fmt(c.time)}`,sub:'',s:'ok'};
  const t0=dtOf(c.date,c.time),hist=read('meds',[]).filter(x=>x.child===c.kid&&x.id!==c.ignoreId).map(x=>({...x,t:dtOf(x.date,x.time)}));
  const same=hist.filter(x=>x.cls===d.cls),H=3600000;
  if(d.gap){const near=same.filter(x=>Math.abs(t0-x.t)<d.gap*H).sort((a,b)=>b.t-a.t)[0];if(near){const nx=new Date(Math.max(near.t.getTime(),0)+d.gap*H);errs.push(`같은 계열 약을 ${hhmm(near.t)}에 먹였어요. ${d.gap}시간 간격이 필요해요 (다음 가능 ${nx.getDate()!==t0.getDate()?'다음날 ':''}${hhmm(nx)}).`);r5.s='err'}}
  if(d.cls!=='custom'&&!String(d.cls).startsWith('custom')){const other=hist.filter(x=>x.cls!==d.cls&&!String(x.cls).startsWith('custom')&&Math.abs(t0-x.t)<2*H)[0];if(other){errs.push(`다른 계열 해열제(${other.name})와는 2시간 이상 간격이 필요해요.`);r5.s='err'}}
  const win=same.filter(x=>x.t<=t0&&t0-x.t<24*H),cnt=win.length+1,tot=win.reduce((s,x)=>s+(x.mg||0),0)+(mg||0);
  if(d.per&&cnt>d.per){errs.push(`24시간 안에 ${d.per}회까지만 먹일 수 있어요 (지금 ${cnt}회째).`);r5.s='err'}
  if(d.per&&d.max&&kg>0){const lim=d.max*d.per*kg;if(tot>lim+1e-6){errs.push(`1일 총량이 한도 ${+lim.toFixed(0)}mg를 넘어요 (현재 ${+tot.toFixed(0)}mg).`);r5.s='err'}}
  r5.sub=`24시간 ${cnt}${d.per?'/'+d.per:''}회${d.per&&d.max&&kg>0?` · 총 ${+tot.toFixed(0)}/${+(d.max*d.per*kg).toFixed(0)}mg`:''}`;
  R.push(r5);
  return {errs,warns,R,mg,mgkg};
 }
 function mdCtx(){const k=st.mdKid,drug=drugDef();return {kid:k,drug,weight:num($('mdWeight').value),ageM:ageMonths(k),conc:liqFixed()||num($('mdConc').value),ml:num($('mdDose').value),route:st.mdRoute,cat:st.mdCat,sub:st.mdCat==='cold'?st.mdSub:'',unit:wayUnit(st.mdRoute),date:$('mdDate').value||today(),time:FamilyTime.norm($('mdTime'))}}
 function renderNext(c){
  const box=$('mdNext'),d=c.drug,H=3600000,h='<div class="cp-check-h">다음 투약 안내</div>',row=(s,t)=>`<div class="cp-r ${s}"><b>${t[0]}</b><span><em>${esc(t[1])}</em>${t[2]?`<small>${esc(t[2])}</small>`:''}</span></div>`;
  if(!d.gap&&d.key==='custom'){box.hidden=true;return}box.hidden=false;
  if(d.age&&c.ageM!=null&&c.ageM<d.age){box.innerHTML=h+row('err',['안내',`생후 ${d.age}개월 미만은 ${d.n}을(를) 먹일 수 없어요`,''])+'';return}
  const now=new Date(),hist=read('meds',[]).filter(x=>x.child===c.kid).map(x=>({...x,t:dtOf(x.date,x.time)})).filter(x=>now-x.t<24*H&&x.t<=now&&!String(x.cls).startsWith('custom'));
  const same=hist.filter(x=>x.cls===d.cls).sort((a,b)=>b.t-a.t),other=hist.filter(x=>x.cls!==d.cls).sort((a,b)=>b.t-a.t);
  let nx=now,why='';
  if(same[0]&&d.gap){const t=new Date(same[0].t.getTime()+d.gap*H);if(t>nx){nx=t;why=`같은 계열(${same[0].name}) ${hhmm(same[0].t)} 투약 후 ${d.gap}시간`}}
  if(other[0]){const t=new Date(other[0].t.getTime()+2*H);if(t>nx){nx=t;why=`다른 계열(${other[0].name}) ${hhmm(other[0].t)} 투약 후 2시간`}}
  if(d.per&&same.length>=d.per){const t=new Date(same[d.per-1].t.getTime()+24*H);if(t>nx){nx=t;why=`24시간 ${d.per}회를 모두 먹였어요`}}
  const mins=Math.ceil((nx-now)/60000);let when;
  if(mins<=0)when='지금 먹일 수 있어요';else{const hh=Math.floor(mins/60),mm=mins%60;when=`${hh?hh+'시간 ':''}${mm?mm+'분 ':''}뒤에 먹일 수 있어요`;why=(nx.getDate()!==now.getDate()?'내일 ':'')+hhmm(nx)+(why?' · '+why:'')}
  let out=row(mins<=0?'ok':'warn',['시간',when,why]);
  if(c.weight>0&&d.max&&c.conc>0){const hi=d.max*c.weight,used=same.reduce((a,x)=>a+(x.mg||0),0),left=d.per?Math.max(0,hi*d.per-used):null,one=Math.min(hi,left==null?hi:left),f=v=>+(v/c.conc).toFixed(1),u=c.unit;
   out+=row(one>0?'ok':'err',['양',one>0?`${f(one)}${u}까지 더 먹을 수 있어요`:`오늘은 더 먹일 수 없어요`,left!=null?`24시간 남은 양 ${f(left)}${u} (${+left.toFixed(0)}mg)`:''])}
  box.innerHTML=h+out;
 }
 function renderCheck(){
  const ev=evalDose(mdCtx());renderNext(mdCtx());
  $('mdCheck').innerHTML=`<div class="cp-check-h">5 Right 점검</div>`+ev.R.map(r=>`<div class="cp-r ${r.s}"><b>${r.k}</b><span><em>${esc(r.v)}</em>${r.sub?`<small>${esc(r.sub)}</small>`:''}</span></div>`).join('')+ev.errs.map(e=>`<div class="cp-r err msg">${esc(e)}</div>`).join('')+ev.warns.map(e=>`<div class="cp-r warn msg">${esc(e)}</div>`).join('');
  const c=mdCtx(),box=$('mdCalc'),pw=c.route==='가루약';box.hidden=!pw;
  if(pw){const d=c.drug,kg=c.weight,u=c.unit,h='<div class="cp-check-h">가루약 계산</div>',row=(k,v)=>`<div class="cp-r ok"><b>${k}</b><span>${esc(v)}</span></div>`;
   if(!(kg>0))box.innerHTML=h+'<div class="cp-r warn msg">몸무게를 불러오면 계산해 드려요.</div>';
   else if(!(c.conc>0))box.innerHTML=h+`<div class="cp-r warn msg">약 성분 함량(mg/${u})을 적으면 계산해 드려요.</div>`;
   else if(!d.max)box.innerHTML=h+'<div class="cp-r warn msg">1회 최대 용량(mg/kg)을 적으면 계산해 드려요.</div>';
   else{const lo=(d.min||0)*kg,hi=d.max*kg,f=v=>+(v/c.conc).toFixed(2);
    box.innerHTML=h+row('1회 성분량',`${d.min?+lo.toFixed(0)+'~':'~'}${+hi.toFixed(0)}mg (${d.min?d.min+'~':''}${d.max}mg/kg × ${kg}kg)`)+row('가루약 양',`${d.min?f(lo)+'~':'~'}${f(hi)}${u}`)+(c.ml>0?row('입력한 양',`${c.ml}${u} = ${+(c.ml*c.conc).toFixed(1)}mg`):'')+(d.per?row('1일 한도',`${d.per}회 · ${d.gap?d.gap+'시간 간격 · ':''}총 ${+(d.max*d.per*kg).toFixed(0)}mg`):'')}}
  return ev;
 }
 window.__medKids=()=>vk('meds');window.__medKidGo=x=>{st.mdKid=x;try{renderMeds()}catch(e){}};
 function renderMeds(){
  st.mdKid=ensureKid(st.mdKid,'meds');const k=st.mdKid;
  chips($('mdKids'),vk('meds'),k,x=>{st.mdKid=x;renderMeds()});
  {const g=lastGrowthWeight(k);$('mdWeight').value=g?g.w:'';$('mdWeightHint').textContent=g?'입력한 몸무게와 나이를 자동으로 불러와요.':'성장발달에서 몸무게를 먼저 기록해 주세요.'}
  $('mdAge').textContent=ageText(ageMonths(k));
  st.mdCat=st.mdCat||'fever';st.mdSub=st.mdSub||'symptom';st.mdSym=st.mdSym||'cough';if(st.mdCat==='etc'){st.mdCat='cold';st.mdSub='symptom';st.mdSym='etc'}
  chips($('mdCats'),[{k:'fever',n:'해열진통제'},{k:'abx',n:'항생제'},{k:'sym',n:'증상약'},{k:'inj',n:'자가주사'}],st.mdCat==='fever'?'fever':st.mdSub==='abx'?'abx':st.mdSub==='inj'?'inj':'sym',x=>{if(x==='fever'){st.mdCat='fever';st.mdDrug=['apap','ibu','dexi','custom'].includes(st.mdDrug)?st.mdDrug:'apap';st.mdRoute='물약'}else{st.mdCat='cold';st.mdSub=x==='abx'?'abx':x==='inj'?'inj':'symptom';st.mdDrug='custom';if(x==='inj')st.mdRoute='주사';else if(st.mdRoute==='주사')st.mdRoute='물약'}renderMeds()});
  $('mdDrugWrap').hidden=st.mdCat!=='fever';$('mdSubWrap').hidden=!(st.mdCat==='cold'&&st.mdSub==='symptom');
  chips($('mdSubs'),[{k:'cough',n:'진해거담제'},{k:'allergy',n:'알레르기약'},{k:'etc',n:'기타'}],st.mdSym,x=>{st.mdSym=x;renderMeds()});
  chips($('mdDrugs'),Object.entries(DRUGS).filter(([x])=>x!=='custom').map(([x,v])=>({k:x,n:v.n})).concat([{k:'custom',n:'직접 입력'}]),st.mdDrug,x=>{st.mdDrug=x;renderMeds()});
  $('mdCustom').hidden=st.mdDrug!=='custom';
  const fx=liqFixed(),pw=st.mdRoute==='가루약';$('mdConcWrap').hidden=!!fx;$('mdConcHint').hidden=false;$('mdPowWrap').hidden=!pw;
  const cc=read('medConc',{});const ck=st.mdDrug+'_'+st.mdRoute+(pw?'_'+st.mdPow:'');if($('mdConc').dataset.d!==ck){$('mdConc').value=cc[ck]||'';$('mdConc').dataset.d=ck}const un=wayUnit(st.mdRoute);$('mdConcLabel').textContent='약 성분 함량 (mg/'+un+')';
  $('mdConcHint').textContent=fx?`${DRUGS[st.mdDrug].n} 시럽은 대부분 ${fx}mg/mL(5mL당 ${+(fx*5).toFixed(0)}mg)라서\n따로 적지 않아도 돼요. 다른 함량이면 '직접 입력'을 이용해 주세요.`:pw?(st.mdPow==='dry'?"건조시럽 1g에 들어 있는 약 성분의 양(mg)이에요. 약 라벨의 '○g 중 ○mg'은 mg ÷ g로 계산해 주세요.":"알약 1정에 들어 있는 약 성분의 양(mg)이에요. 약 라벨의 '1정당 ○mg'을 적어 주세요."):un==='정'||un==='개'?`${un==='정'?'알약':'좌약'} 1${un}에 들어 있는 약 성분의 양(mg)이에요. 약 라벨의 '1${un}당 ○mg'을 적어 주세요.`:'약 1mL에 들어 있는 약 성분의 양(mg)이에요. 약 라벨의 \'○mg/○mL\' 표기를 확인해 주세요. 예) 100mg/5mL → 20';
  $('mdDoseLabel').textContent='1회 용량 ('+un+')';
  if(pw){chips($('mdPow'),[{k:'tab',n:'알약 갈기'},{k:'dry',n:'건조시럽'}],st.mdPow,x=>{st.mdPow=x;renderMeds()});
   const pre=st.mdPow==='tab'&&PRE[st.mdDrug];$('mdPreWrap').hidden=!pre;if(pre)chips($('mdPre'),pre.map(v=>({k:String(v),n:v+'mg'})),String(num($('mdConc').value)),x=>{$('mdConc').value=x;renderMeds()})}
  chips($('mdRoutes'),Object.entries(WAYS).map(([x,v])=>({k:x,n:x,i:v.i})),st.mdRoute,x=>{st.mdRoute=x;renderMeds()});
  renderCheck();
  const date=$('mdDate').value||today(),mine=read('meds',[]).filter(x=>x.child===k);
  const rows=mine.filter(x=>x.date===date).sort((a,b)=>(a.time||'').localeCompare(b.time||''));
  $('mdList').innerHTML=rows.length?rows.map(x=>`<div class="cp-row"><input type="checkbox" data-md-done="${x.id}" ${x.done?'checked':''}><b class="cp-time">${esc(FamilyTime.fmt(x.time))}</b><span class="cp-main ${x.done?'cp-done':''}">${esc(x.name)} · ${doseTxt(x)}${x.mg?` (${+(x.mg||0).toFixed(0)}mg)`:''}<small>${x.weight}kg · ${esc(x.route||'')}</small></span><button type="button" class="btn" data-md-del="${x.id}">삭제</button></div>`).join(''):'<div class="cp-empty" style="margin-top:12px">이 날 등록한 투약 기록이 없어요.</div>';
  const sm=$('mdSummary');sm.hidden=!rows.length;if(rows.length)sm.innerHTML=`<span>이 날 투약 ${rows.length}회</span>`;
  st.mdMode=st.mdMode||'write';$('meds').classList.toggle('md-view',st.mdMode==='view');$('meds').classList.toggle('md-graph',st.mdMode==='graph');$('mdModeBtn').textContent=st.mdMode==='view'?'기록 쓰기':'타임라인';
  {const cold=st.mdCat==='cold';$('meds').classList.toggle('md-cold',cold);if(cold){$('mdDoseLabel').textContent='1회 용량';$('mdDose').placeholder='예: 5mL, 1포, 1정';$('mdDose').inputMode='text'}else $('mdDose').inputMode='decimal'}
  $('mdWriteBtn').hidden=st.mdMode!=='graph';$('mdGraphBtn').hidden=st.mdMode!=='view';mdUI();
  if(st.mdMode==='graph')renderMdGraph();
  st.mdMonth=st.mdMonth||famNowYM();famMNav($('mdMonthNav'),st.mdMonth,ym=>{st.mdMonth=ym;renderMeds()});const by={};mine.filter(x=>(x.date||'').startsWith(st.mdMonth)).forEach(x=>{(by[x.date]=by[x.date]||[]).push(x)});read('timeline',[]).filter(x=>x.child===k&&x.type==='temp'&&num(x.amount)>0&&(x.date||'').startsWith(st.mdMonth)).forEach(x=>{(by[x.date]=by[x.date]||[]).push({...x,_temp:1})});const WK=['일','월','화','수','목','금','토'];
  const ME=st.mdTlEd||{},kOf=x=>(x._temp?'t:':'m:')+x.id;
  const medTx=x=>`${esc(x.name)} · ${doseTxt(x)}${x.mg?` (${+(x.mg||0).toFixed(0)}mg)`:''}${x.route||x.done?`<small>${esc(x.route||'')}${x.route&&x.done?' · ':''}${x.done?'복용 완료':''}</small>`:''}`;
  const line=(x,d)=>{const k=kOf(x),on=ME.d==='*';if(on&&ME.m==='edit')return `<div class="md-tl-i md-tl-ed" data-mte="${esc(k)}"><input class="field" type="time" data-f="time" value="${esc(x.time||'')}">${x._temp?`<input class="field" inputmode="decimal" data-f="amount" value="${esc(x.amount)}" placeholder="체온"><span class="md-tl-u">℃</span>`:`<input class="field" data-f="name" value="${esc(x.name||'')}" placeholder="약 이름"><input class="field" data-f="dose" value="${esc(x.dose||(x.ml?x.ml+(x.unit||'mL'):''))}" placeholder="용량">`}</div>`;
   const ck=on&&ME.m==='del'?`<input type="checkbox" class="cd-ck" data-mtk="${esc(k)}">`:'';return `<label class="md-tl-i${x._temp?' md-tl-t':''}${ck?' md-tl-sel':''}">${ck}<span>${x._temp?`체온 ${esc(x.amount)}℃`:medTx(x)}</span></label>`};
  $('mdTimeline').innerHTML=`<div class="md-month-manage" data-mdmonth="${st.mdMonth}"><div class="md-tl-h"><span aria-hidden="true"></span><span class="md-tl-acts"><button type="button" class="btn" data-mt="${ME.d==='*'&&ME.m==='edit'?'dosave':'edit'}">${ME.d==='*'&&ME.m==='edit'?'저장':'수정'}</button><button type="button" class="btn" data-mt="del">삭제</button></span></div>${ME.d==='*'&&ME.m==='del'?'<label class="md-tl-all"><input type="checkbox" class="cd-ck" data-mt="all"> 월 전체 선택</label>':''}`+Object.keys(by).sort().reverse().map(d=>{const on=ME.d==='*';return `<div class="cp-day" data-mtd="${d}"><div class="cp-dayh md-tl-h"><span>${d.slice(5).replace('-','.')} (${WK[new Date(d+'T12:00:00').getDay()]}) · ${[by[d].filter(x=>!x._temp).length?'투약 '+by[d].filter(x=>!x._temp).length+'회':'',by[d].filter(x=>x._temp).length?'체온 '+by[d].filter(x=>x._temp).length+'회':''].filter(Boolean).join(' · ')}</span></div>`+[...new Set(by[d].map(x=>x.time||''))].sort().reverse().map(tm=>{const g=by[d].filter(x=>(x.time||'')===tm);return `<div class="cp-row"><b class="cp-time">${esc(FamilyTime.fmt(tm))}</b><span class="cp-main">${g.filter(x=>x._temp).map(x=>line(x,d)).join('')}${g.filter(x=>!x._temp).map(x=>line(x,d)).join('')}</span></div>`}).join('')+'</div>'}).join('')+`<div class="md-tl-foot">${ME.d==='*'&&ME.m==='del'?`<button type="button" class="btn" data-mt="cancel">취소</button><button type="button" class="btn" data-mt="dodel">선택 삭제</button>`:''}</div></div>`||'<div class="cp-empty">이 달에는 투약 기록이 없어요.</div>';
  const tlh=$('mdTimeline');if(!tlh._mt){tlh._mt=1;tlh.addEventListener('click',e=>{const b=e.target.closest('[data-mt]');if(!b)return;const root=b.closest('[data-mdmonth]'),d=root?root.dataset.mdmonth:'',m=b.dataset.mt,box=root||b.closest('[data-mtd]');
   if(m==='edit'||m==='del'){st.mdTlEd={d:'*',m};renderMeds();return}
   if(m==='cancel'){st.mdTlEd=null;renderMeds();return}
   if(m==='all'){(root||box).querySelectorAll('[data-mtk]').forEach(c=>c.checked=b.checked);return}
   if(m==='dodel'){const ks=[...(root||box).querySelectorAll('[data-mtk]:checked')].map(c=>c.dataset.mtk);if(!ks.length){toast('지울 기록을 골라 주세요.');return}if(!confirm(`선택한 ${ks.length}개 기록을 삭제할까요?`))return;const mi=new Set(ks.filter(k=>k[0]==='m').map(k=>k.slice(2))),ti=new Set(ks.filter(k=>k[0]==='t').map(k=>k.slice(2)));if(mi.size)save('meds',read('meds',[]).filter(x=>!mi.has(String(x.id))));if(ti.size)save('timeline',read('timeline',[]).filter(x=>!ti.has(String(x.id))));st.mdTlEd=null;renderMeds();toast(`${ks.length}개 기록을 삭제했어요`);return}
   if(m==='dosave'){const M=read('meds',[]),T=read('timeline',[]);let bad='';(root||box).querySelectorAll('[data-mte]').forEach(r=>{const k=r.dataset.mte,id=k.slice(2),f=n=>(r.querySelector(`[data-f="${n}"]`)||{}).value||'';if(k[0]==='t'){const x=T.find(y=>String(y.id)===id);if(!x)return;const v=num(f('amount'));if(!(v>=34&&v<=43)){bad='체온은 34~43 사이로 입력해 주세요.';return}x.amount=String(v);x.time=f('time')||x.time}else{const x=M.find(y=>String(y.id)===id);if(!x)return;x.time=f('time')||x.time;x.name=f('name').trim()||x.name;const ds=f('dose').trim();if(ds!==(x.dose||(x.ml?x.ml+(x.unit||'mL'):''))){x.dose=ds;const ml=ds.match(/^(\d+(?:\.\d+)?)\s*(ml|mL)?$/i);if(ml){x.ml=+ml[1];x.unit='mL';x.dose='';x.mg=x.conc?Math.round(x.ml*x.conc):x.mg}else{x.ml=0;x.mg=0}}}});if(bad){toast(bad);return}save('meds',M);save('timeline',T);st.mdTlEd=null;renderMeds();toast('수정했어요')}})}
 }
 ['mdConc','mdDose','mdCName','mdCMin','mdCMax','mdCGap','mdCPer'].forEach(id=>$(id).addEventListener('input',()=>{if(id==='mdWeight')$('mdWeightHint').textContent='';renderCheck()}));
 ['input','change'].forEach(e=>$('mdTime').addEventListener(e,renderCheck));$('mdDate').addEventListener('change',renderMeds);
 const josa=(w,a,b)=>{const c=String(w).charCodeAt(String(w).length-1);return c>=0xAC00&&c<=0xD7A3&&(c-0xAC00)%28!==0?a:b};
 const missMsg=m=>{const t=m.length===1?m[0]+josa(m[0],'이','가'):m.slice(0,-1).join(', ')+josa(m[m.length-2],'과','와')+' '+m[m.length-1]+josa(m[m.length-1],'이','가');return t+' 입력되지 않았습니다.'};
 const askMissing=(m,go)=>confirmSheet({title:'입력되지 않은 항목이 있어요',lines:[{k:'미입력',v:missMsg(m),s:'warn'},{k:'확인',v:'그래도 저장하시겠어요?',s:'ok'}],okText:'저장',noText:'취소',onOk:go});
 const tempAlso=c=>{if(!st.mdTempOpen)return;const v=num($('mdTempVal').value);if(!(v>=34&&v<=43))return;const a=read('timeline',[]);a.push({id:Date.now().toString(36)+'t',child:c.kid,date:$('mdTempDate').value||c.date,time:FamilyTime.norm($('mdTempTime'))||c.time,end:'',type:'temp',sub:'',amount:String(v),memo:''});save('timeline',a);$('mdTempVal').value=''};
 $('mdSave').onclick=()=>{
  const c=mdCtx();
  if(st.mdCat==='cold'){
   const name=$('mdCName').value.trim(),dose=$('mdDose').value.trim(),m=[];if(!name)m.push('약 이름');if(!dose)m.push('1회 용량');
   const go=()=>{tempAlso(c);const a=read('meds',[]);a.push({id:Date.now().toString(36),child:c.kid,date:c.date,time:c.time,cls:'custom:'+(name||'감기약'),drug:'custom',name:name||'감기약',ml:0,unit:'',dose,conc:0,mg:0,weight:0,route:st.mdRoute,cat:'cold',sub:st.mdSub,sym:st.mdSub==='symptom'?st.mdSym:'',per:+$('mdPer').value||'',days:+$('mdDays').value||'',done:false});save('meds',a);const ap={name,dose,per:+$('mdPer').value||0,days:+$('mdDays').value||0,route:st.mdRoute};$('mdDose').value='';$('mdTime').value=nowT();st.mdStp=1;renderMeds();toast('투약 기록을 저장했어요.');askPlan(ap)};
   if(m.length)askMissing(m,go);else go();return}
  const ev=renderCheck();
  const missRe=/^(몸무게|약 이름|약 성분 함량|1회 용량\()/,block=ev.errs.filter(e=>!missRe.test(e));
  if(block.length){toast('안전 기준에 맞지 않아 저장할 수 없어요.');$('mdCheck').scrollIntoView({block:'center'});return}
  const miss=[];if(!(c.weight>0))miss.push('몸무게');if(c.drug.key==='custom'&&!$('mdCName').value.trim())miss.push('약 이름');if(!(c.conc>0))miss.push('약 성분 함량');if(!(c.ml>0))miss.push('1회 용량');
  const go=()=>{tempAlso(c);
   const a=read('meds',[]);a.push({id:Date.now().toString(36),child:c.kid,date:c.date,time:c.time,cls:c.drug.cls,drug:c.drug.key,name:c.drug.n,ml:c.ml||0,unit:c.unit,conc:c.conc||0,mg:ev.mg||0,weight:c.weight||0,route:c.route,cat:c.cat,sub:c.sub,per:+$('mdPer').value||'',days:+$('mdDays').value||'',done:false});save('meds',a);const ap={name:c.drug.key==='custom'?$('mdCName').value.trim():c.drug.n,dose:c.ml?c.ml+(c.unit||'mL'):'',per:+$('mdPer').value||0,days:+$('mdDays').value||0,route:c.route};
   if(c.weight>0){const w=read('medWeights',{});w[c.kid]=c.weight;save('medWeights',w)}if(!liqFixed()&&c.conc>0){const cc=read('medConc',{});cc[$('mdConc').dataset.d]=c.conc;save('medConc',cc)}
   $('mdDose').value='';$('mdTime').value=nowT();st.mdStp=1;renderMeds();toast('투약 기록을 저장했어요.');askPlan(ap)};
  if(miss.length){askMissing(miss,go);return}
  confirmSheet({title:'5 Right 최종 확인',lines:ev.R.map(r=>({k:r.k,v:r.v,sub:r.sub,s:r.s})).concat(ev.warns.map(w=>({k:'주의',v:w,s:'warn'}))),okText:'확인했어요',noText:'아니오',onOk:go});
 };
 const askPlan=o=>setTimeout(()=>confirmSheet({title:'복약 알람을 설정할까요?',msg:'복약 알람을 설정하면 다음 투약 시간에 알려줘요.',lines:[],okText:'설정',noText:'괜찮아요',onOk:()=>planSheet(o)}),250);
 $('mdWriteBtn').onclick=()=>{st.mdMode='write';renderMeds()};
 $('mdModeBtn').onclick=()=>{st.mdMode=st.mdMode==='view'?'write':'view';renderMeds()};
 $('mdGraphBtn').onclick=()=>{st.mdMode='graph';renderMeds()};
 /* 투약 화면 배치: 체온 | 약 | 알람으로 나누고, 약은 무슨 약 → 얼마나 → 언제 세 단계를 접었다 폈다 */
 function mdTab(t){if(t)st.mdTab=t;st.mdTempOpen=st.mdTab==='temp';if(st.mdTempOpen){$('mdTempDate').value=today();$('mdTempDate').dispatchEvent(new Event('change',{bubbles:true}));$('mdTempTime').value=nowT();$('mdTempVal').value=''}mdUI()}
 window.__medTab=t=>{st.mdMode='write';mdTab(t);renderMeds()};
 function mdStep(n,go){st.mdStp=n;mdUI();if(go&&n){const e=document.querySelector(`#mdPaneM [data-stp="${n}"]`),t=e.getBoundingClientRect().top;if(t<90||t>innerHeight*.6)e.scrollIntoView({block:'start',behavior:'smooth'})}}
 function mdUI(){const tab=st.mdTab=st.mdTab||'med';if(st.mdStp==null)st.mdStp=1;
  document.querySelectorAll('#mdTabs [data-mdtab]').forEach(b=>{const o=b.dataset.mdtab===tab;b.classList.toggle('on',o);b.setAttribute('aria-selected',o)});
  $('mdPaneT').hidden=tab!=='temp';$('mdPaneM').hidden=tab!=='med';$('mdPaneA').hidden=tab!=='alarm';$('mdNote').hidden=tab!=='med'&&(st.mdMode||'write')==='write';
  const cold=st.mdCat==='cold',cat=!cold?'해열진통제':st.mdSub==='abx'?'항생제':st.mdSub==='inj'?'자가주사':({cough:'진해거담제',allergy:'알레르기약'}[st.mdSym]||'증상약'),cn=$('mdCName').value.trim(),nm=cold||st.mdDrug==='custom'?cn:(DRUGS[st.mdDrug]||{}).n||'',ds=$('mdDose').value.trim(),un=cold?'':wayUnit(st.mdRoute),d=$('mdDate').value||today();
  const S={1:nm?nm+' · '+cat:cat+' · 이름을 적어 주세요',2:ds?`${st.mdRoute} · ${ds}${/^[\d.]+$/.test(ds)?un:''}`:st.mdRoute+' · 용량을 적어 주세요',3:(d===today()?'오늘':d.slice(5).replace('-','.'))+' '+($('mdTime').value?FamilyTime.fmt($('mdTime').value):'')},ok={1:!!nm,2:!!ds,3:false};
  document.querySelectorAll('#mdPaneM .md-stp').forEach(e=>{const n=+e.dataset.stp,o=n===st.mdStp;e.classList.toggle('open',o);e.classList.toggle('ok',!o&&ok[n]);e.querySelector('.md-sth').setAttribute('aria-expanded',o);e.querySelector('.md-sth i').textContent=!o&&ok[n]?'✓':n;e.querySelector('.md-sth span').textContent=o?'':S[n]});
  if(tab==='temp'){const L=read('timeline',[]).filter(x=>x.child===st.mdKid&&x.type==='temp'&&x.date===today()&&num(x.amount)>0).sort((a,b)=>(b.time||'').localeCompare(a.time||''));$('mdTToday').innerHTML=`<div class="st-h" style="margin-top:12px">오늘 체온</div>`+(L.length?L.map(x=>`<div class="md-tr"><em>${esc(FamilyTime.fmt(x.time))}</em><u style="background:${tempClr(x.amount)}"></u><b style="color:${tempClr(x.amount,1)}">${esc(x.amount)}℃</b></div>`).join(''):'<div class="cp-empty" style="padding:12px 0">오늘 잰 체온이 아직 없어요.</div>')}}
 $('meds').addEventListener('click',e=>{const t=e.target.closest('[data-mdtab]');if(t)return mdTab(t.dataset.mdtab);const h=e.target.closest('[data-mdstp]');if(h){const n=+h.dataset.mdstp;return mdStep(st.mdStp===n?0:n)}const x=e.target.closest('[data-mdnx]');if(x)mdStep(+x.dataset.mdnx,1)});
 ['mdDose','mdCName','mdTime','mdDate'].forEach(i=>['input','change'].forEach(v=>$(i).addEventListener(v,mdUI)));
 $('mdTempSave').onclick=()=>{const v=num($('mdTempVal').value);if(!(v>=34&&v<=43)){toast('체온을 34~43 사이로 입력해 주세요.');return}
  const a=read('timeline',[]);a.push({id:Date.now().toString(36),child:st.mdKid,date:$('mdTempDate').value||today(),time:FamilyTime.norm($('mdTempTime')),end:'',type:'temp',sub:'',amount:String(v),memo:''});save('timeline',a);
  $('mdTempVal').value='';$('mdTempTime').value=nowT();renderMeds();toast('체온을 저장했어요.')};
 FamilyPickers.date({input:$('mdTempDate'),triggerId:'mdTempDatePicker',label:'날짜 선택'});timeAttach($('mdTempTime'));
 function renderMdGraph(){
  const host=$('mdGraph'),k=st.mdKid,H=3600000,rg=st.mdGR||1,span=rg*24*H;
  const AT=read('timeline',[]).filter(x=>x.child===k&&x.type==='temp'&&num(x.amount)>0).map(x=>({t:dtOf(x.date,x.time).getTime(),v:num(x.amount)})).sort((a,b)=>a.t-b.t);
  const AM=read('meds',[]).filter(x=>x.child===k).map(x=>({...x,t:dtOf(x.date,x.time).getTime()})).sort((a,b)=>a.t-b.t);
  if(st.mdGK!==k+'|'+rg){st.mdGK=k+'|'+rg;st.mdGT0=null}
  if(st.mdGT0==null){const d0=new Date();d0.setHours(0,0,0,0);const all=AT.concat(AM).map(x=>x.t).sort((a,b)=>a-b),fst=all.find(t=>t>=d0.getTime()),lst=all.length?all[all.length-1]:0;st.mdGT0=fst?fst-span*.06:lst?lst-span*.85:Date.now()-span}
  const t0=st.mdGT0,t1=t0+span,pd=span*.25;
  const T=AT.filter(x=>x.t>=t0-pd&&x.t<=t1+pd),M=AM.filter(x=>x.t>=t0&&x.t<=t1);
  const W=340,HH=210,L=30,R=12,TP=44,B=28,X=t=>L+(W-L-R)*(t-t0)/(t1-t0),vs=T.map(x=>x.v),lo=Math.floor(Math.min(36,...vs)*2-1)/2,hi=Math.ceil(Math.max(39,...vs)*2+1)/2,Y=v=>TP+(HH-TP-B)*(hi-v)/(hi-lo);
  const col=m=>m.cls==='apap'?'#f4a7c6':m.cls==='nsaid'?'#9fc3e8':'#f6d98a',ch=m=>String(m.name||'약').trim().charAt(0);
  let g='';for(let v=Math.ceil(lo);v<=hi;v++)g+=`<line x1="${L}" x2="${W-R}" y1="${Y(v)}" y2="${Y(v)}" stroke="#efe6f3"/><text x="${L-5}" y="${Y(v)+3}" text-anchor="end" font-size="9" fill="#a79bb3">${v}</text>`;
  g+=`<line x1="${L}" x2="${W-R}" y1="${Y(37.5)}" y2="${Y(37.5)}" stroke="#f08ab8" stroke-dasharray="4 3" opacity=".7"/>`;
  const step=rg===1?6*H:24*H,d0=new Date(t0);d0.setMinutes(0,0,0);if(rg>1){d0.setHours(0);d0.setDate(d0.getDate()+1)}else d0.setHours(Math.ceil(d0.getHours()/6)*6);
  for(let t=d0.getTime();t<=t1;t+=step){if(t<t0)continue;const d=new Date(t),mid=d.getHours()===0;g+=`<line x1="${X(t)}" x2="${X(t)}" y1="${HH-B}" y2="${HH-B+4}" stroke="#cdbfd8"/><text x="${X(t)}" y="${HH-B+14}" text-anchor="middle" font-size="9" fill="#a79bb3">${rg>1||mid?`${pad(d.getMonth()+1)}.${pad(d.getDate())}`:d.getHours()+'시'}</text>`}
    const rows=[-99,-99];M.forEach(m=>{const x=X(m.t);let r=rows.findIndex(q=>x-q>17);if(r<0)r=0;rows[r]=x;const cy=12+r*16;g+=`<line x1="${x}" x2="${x}" y1="${cy+8}" y2="${HH-B}" stroke="${col(m)}" stroke-width="1.5" stroke-dasharray="3 3" opacity=".75"/><circle cx="${x}" cy="${cy}" r="8" fill="${col(m)}"/><text x="${x}" y="${cy+3}" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">${esc(ch(m))}</text>`});
  g+=`<clipPath id="mdGClip"><rect x="${L}" y="0" width="${W-L-R}" height="${HH}"/></clipPath><g clip-path="url(#mdGClip)">`;
  if(T.length){g+=`<polyline points="${T.map(x=>X(x.t).toFixed(1)+','+Y(x.v).toFixed(1)).join(' ')}" fill="none" stroke="#c9b6f2" stroke-width="2" stroke-linejoin="round"/>`;T.forEach(x=>{g+=`<circle cx="${X(x.t)}" cy="${Y(x.v)}" r="3.8" fill="${tempClr(x.v)}" stroke="#fff" stroke-width="1"/><text x="${X(x.t)}" y="${Y(x.v)-7}" text-anchor="middle" font-size="9" fill="#5d4a78">${x.v}</text>`})}
  g+='</g>';
  const ev0=T.map(x=>({t:x.t,l:`체온 ${x.v}℃`,o:0})).concat(M.map(m=>({t:m.t,l:`${m.name} ${doseTxt(m)}`,o:1}))),gm={};ev0.forEach(e=>{const k=Math.floor(e.t/60000);(gm[k]=gm[k]||[]).push(e)});const ev=Object.values(gm).map(g=>({t:g[0].t,l:g.sort((a,b)=>a.o-b.o).map(e=>e.l).join(' · ')})).sort((a,b)=>b.t-a.t).slice(0,12);
  const f=t=>{const d=new Date(t);return `${pad(d.getMonth()+1)}.${pad(d.getDate())} ${hhmm(d)}`};
  host.innerHTML=`<div class="md-gh"><b>체온 · 해열제 그래프</b></div><div id="mdGR" class="cp-chips"></div>`+
   (AT.length||AM.length?`<svg class="md-gsvg" viewBox="0 0 ${W} ${HH}" width="100%" role="img" aria-label="체온과 투약 시점 그래프">${g}</svg><div class="md-gnav"><span>← 좌우로 밀어서 이전·이후 기록 보기 →</span></div>`+
   `<div class="md-legend"><span class="md-tl">체온 <i style="background:#97cdb2"></i>정상 <i style="background:#ffc48a"></i>미열 <i style="background:#ffa3ad"></i>38℃ 이상</span><span><i style="background:#f4a7c6"></i>아세트아미노펜</span><span><i style="background:#9fc3e8"></i>이부·덱시부</span><span><i style="background:#f6d98a"></i>기타 약</span><span class="md-37">37.5℃ 기준선</span></div>`:'')+
   (AT.length||AM.length?'':'<div class="cp-empty">체온·투약 기록이 아직 없어요.</div>');
  chips($('mdGR'),[{k:'1',n:'24시간'},{k:'3',n:'3일'},{k:'7',n:'7일'}],String(rg),x=>{st.mdGR=+x;renderMdGraph()});
  if(!host._drag){host._drag=1;let dg=null,raf=0;
   host.addEventListener('pointerdown',e=>{const sv=e.target.closest('.md-gsvg');if(!sv)return;dg={x:e.clientX,y:e.clientY,t0:st.mdGT0,w:sv.getBoundingClientRect().width,sp:(st.mdGR||1)*24*H,go:0}});
   host.addEventListener('pointermove',e=>{if(!dg)return;const dx=e.clientX-dg.x;if(!dg.go){if(Math.abs(dx)<6)return;if(Math.abs(e.clientY-dg.y)>Math.abs(dx)){dg=null;return}dg.go=1;try{host.setPointerCapture(e.pointerId)}catch(er){}}
    st.mdGT0=dg.t0-dx/dg.w*(340/(340-42))*dg.sp;if(!raf)raf=requestAnimationFrame(()=>{raf=0;renderMdGraph()})});
   const up=()=>{dg=null};host.addEventListener('pointerup',up);host.addEventListener('pointercancel',up);
}
 }
 $('mdList').onclick=e=>{const d=e.target.closest('[data-md-del]');if(d){save('meds',read('meds',[]).filter(x=>x.id!==d.dataset.mdDel));renderMeds()}};
 $('mdList').onchange=e=>{const c=e.target.closest('[data-md-done]');if(!c)return;const a=read('meds',[]),x=a.find(y=>y.id===c.dataset.mdDone);if(x){x.done=c.checked;save('meds',a);renderMeds()}};

 /* 처방전·약봉투 인식 (브라우저 OCR, 인터넷 필요) */
/* 처방전·약봉투 인식: 사전 + 퍼지 매칭 (OCR 오타 허용) */
(function(){
const D=[
 {n:'타이레놀',a:['타이레놀','세토펜','챔프','아세트아미노펜'],t:'fever',d:'apap'},
 {n:'부루펜',a:['부루펜','이부프로펜','애드빌','이지엔6'],t:'fever',d:'ibu'},
 {n:'맥시부펜',a:['맥시부펜','맥시부키즈','맥시부','덱시부프로펜'],t:'fever',d:'dexi'},{n:'탁센레이디',a:['탁센레이디'],t:'fever',d:'ibu'},{n:'세브론에이시럽',a:['세브론에이','세브론'],t:'cold',s:'symptom'},{n:'애스몬테세립',a:['애스몬테세립','애스몬테','몬테루카스트','싱귤레어'],t:'cold',s:'symptom'},{n:'호쿠테롤패취',a:['호쿠테롤','툴로부테롤','호쿠나린'],t:'cold',s:'symptom'},{n:'에이씰린캡슐',a:['에이씰린'],t:'cold',s:'abx'},{n:'이텍스암브록솔정',a:['이텍스암브록솔','이텍스'],t:'cold',s:'symptom'},
 {n:'나프록센',a:['나프록센','낙센','탁센'],t:'etc'},{n:'록소프로펜',a:['록소프로펜','록소닌'],t:'etc'},
 {n:'진세프정',a:['진세프정','진세프'],t:'cold',s:'abx'},{n:'세프디니르',a:['세프디니르','세프포독심','세파클러','세프라딘','세푸록심','세프트리악손','세픽심'],t:'cold',s:'abx'},
 {n:'오구멘틴',a:['오구멘틴','아목시실린클라불란','클라불란'],t:'cold',s:'abx'},{n:'아목시실린',a:['아목시실린','아모크라','아목클란','크라목신'],t:'cold',s:'abx'},
 {n:'클래리스로마이신',a:['클래리스로마이신','클래리시드','클라리스로마이신'],t:'cold',s:'abx'},{n:'아지스로마이신',a:['아지스로마이신','지스로맥스','아지트로'],t:'cold',s:'abx'},
 {n:'에리스로마이신',a:['에리스로마이신'],t:'cold',s:'abx'},{n:'클린다마이신',a:['클린다마이신','달라신'],t:'cold',s:'abx'},{n:'페니실린',a:['페니실린'],t:'cold',s:'abx'},
 {n:'코푸시럽',a:['코푸시럽','코푸'],t:'cold',s:'symptom'},{n:'코대원',a:['코대원','코대원포르테'],t:'cold',s:'symptom'},{n:'시네츠',a:['시네츠'],t:'cold',s:'symptom'},
 {n:'암브록솔',a:['암브록솔','뮤코펙트','암브로콜'],t:'cold',s:'symptom'},{n:'아세틸시스테인',a:['아세틸시스테인','뮤테란'],t:'cold',s:'symptom'},
 {n:'세티리진',a:['세티리진','지르텍'],t:'cold',s:'symptom'},{n:'레보세티리진',a:['레보세티리진','씨잘'],t:'cold',s:'symptom'},{n:'로라타딘',a:['로라타딘','클라리틴'],t:'cold',s:'symptom'},
 {n:'클로르페니라민',a:['클로르페니라민','페니라민'],t:'cold',s:'symptom'},{n:'슈도에페드린',a:['슈도에페드린','슈다페드','신일슈도에페드린'],t:'cold',s:'symptom'},{n:'푸로스판',a:['푸로스판','프로스판','아이비엽'],t:'cold',s:'symptom'},
 {n:'브롬헥신',a:['브롬헥신','비졸본'],t:'cold',s:'symptom'},{n:'덱스트로메토르판',a:['덱스트로메토르판','코데날'],t:'cold',s:'symptom'},
 /* 성인이 자주 먹는 약 (항생제·혈압·당뇨·고지혈증·기침가래·콧물·해열진통) */
 {n:'레보플록사신',a:['레보플록사신','크라비트'],t:'cold',s:'abx',g:'항생제'},{n:'시프로플록사신',a:['시프로플록사신','씨프로바이','씨프로'],t:'cold',s:'abx',g:'항생제'},{n:'목시플록사신',a:['목시플록사신','아벨록스'],t:'cold',s:'abx',g:'항생제'},{n:'독시사이클린',a:['독시사이클린','독시'],t:'cold',s:'abx',g:'항생제'},{n:'미노사이클린',a:['미노사이클린','미노씬'],t:'cold',s:'abx',g:'항생제'},{n:'메트로니다졸',a:['메트로니다졸','후라시닐'],t:'cold',s:'abx',g:'항생제'},{n:'세팔렉신',a:['세팔렉신'],t:'cold',s:'abx',g:'항생제'},{n:'세파드록실',a:['세파드록실','듀리세프'],t:'cold',s:'abx',g:'항생제'},{n:'세프포독심',a:['바난'],t:'cold',s:'abx',g:'항생제'},{n:'세픽심',a:['슈프락스'],t:'cold',s:'abx',g:'항생제'},{n:'록시스로마이신',a:['록시스로마이신','루리드'],t:'cold',s:'abx',g:'항생제'},{n:'세프카펜',a:['세프카펜','후로목스'],t:'cold',s:'abx',g:'항생제'},{n:'세프디토렌',a:['세프디토렌','메이액트'],t:'cold',s:'abx',g:'항생제'},{n:'파로페넴',a:['파로페넴','파로움'],t:'cold',s:'abx',g:'항생제'},{n:'암로디핀',a:['암로디핀','노바스크'],t:'etc',g:'혈압약'},{n:'로사르탄',a:['로사르탄','코자'],t:'etc',g:'혈압약'},{n:'발사르탄',a:['발사르탄','디오반'],t:'etc',g:'혈압약'},{n:'텔미사르탄',a:['텔미사르탄','미카르디스'],t:'etc',g:'혈압약'},{n:'올메사르탄',a:['올메사르탄','올메텍'],t:'etc',g:'혈압약'},{n:'이르베사르탄',a:['이르베사르탄','아프로벨'],t:'etc',g:'혈압약'},{n:'칸데사르탄',a:['칸데사르탄','아타칸'],t:'etc',g:'혈압약'},{n:'피마사르탄',a:['피마사르탄','카나브'],t:'etc',g:'혈압약'},{n:'아질사르탄',a:['아질사르탄','이달비'],t:'etc',g:'혈압약'},{n:'라미프릴',a:['라미프릴','트리테이스'],t:'etc',g:'혈압약'},{n:'페린도프릴',a:['페린도프릴','아서틸'],t:'etc',g:'혈압약'},{n:'비소프롤롤',a:['비소프롤롤','콩코르'],t:'etc',g:'혈압약'},{n:'카르베딜롤',a:['카르베딜롤','딜라트렌'],t:'etc',g:'혈압약'},{n:'네비보롤',a:['네비보롤','네비레트'],t:'etc',g:'혈압약'},{n:'아테놀롤',a:['아테놀롤','테놀민'],t:'etc',g:'혈압약'},{n:'니페디핀',a:['니페디핀','아달라트'],t:'etc',g:'혈압약'},{n:'실니디핀',a:['실니디핀','시나롱'],t:'etc',g:'혈압약'},{n:'레르카니디핀',a:['레르카니디핀','자니딥'],t:'etc',g:'혈압약'},{n:'히드로클로로티아지드',a:['히드로클로로티아지드','하이드로클로로티아지드'],t:'etc',g:'혈압약'},{n:'인다파미드',a:['인다파미드','나트릭스'],t:'etc',g:'혈압약'},{n:'스피로노락톤',a:['스피로노락톤','알닥톤'],t:'etc',g:'혈압약'},{n:'엑스포지',a:['엑스포지'],t:'etc',g:'혈압약'},{n:'세비카',a:['세비카'],t:'etc',g:'혈압약'},{n:'트윈스타',a:['트윈스타'],t:'etc',g:'혈압약'},{n:'아모잘탄',a:['아모잘탄'],t:'etc',g:'혈압약'},{n:'코디오반',a:['코디오반'],t:'etc',g:'혈압약'},{n:'카나브플러스',a:['카나브플러스'],t:'etc',g:'혈압약'},{n:'듀카브',a:['듀카브'],t:'etc',g:'혈압약'},{n:'메트포르민',a:['메트포르민','다이아벡스','글루코파지'],t:'etc',g:'당뇨약'},{n:'글리메피리드',a:['글리메피리드','아마릴'],t:'etc',g:'당뇨약'},{n:'글리클라지드',a:['글리클라지드','디아미크롱'],t:'etc',g:'당뇨약'},{n:'시타글립틴',a:['시타글립틴','자누비아'],t:'etc',g:'당뇨약'},{n:'자누메트',a:['자누메트'],t:'etc',g:'당뇨약'},{n:'리나글립틴',a:['리나글립틴','트라젠타'],t:'etc',g:'당뇨약'},{n:'트라젠타듀오',a:['트라젠타듀오'],t:'etc',g:'당뇨약'},{n:'제미글립틴',a:['제미글립틴','제미글로','제미메트'],t:'etc',g:'당뇨약'},{n:'테네리글립틴',a:['테네리글립틴','테넬리아'],t:'etc',g:'당뇨약'},{n:'빌다글립틴',a:['빌다글립틴','가브스','가브스메트'],t:'etc',g:'당뇨약'},{n:'에보글립틴',a:['에보글립틴','슈가논'],t:'etc',g:'당뇨약'},{n:'다파글리플로진',a:['다파글리플로진','포시가','직듀오'],t:'etc',g:'당뇨약'},{n:'엠파글리플로진',a:['엠파글리플로진','자디앙'],t:'etc',g:'당뇨약'},{n:'이프라글리플로진',a:['이프라글리플로진','슈글렛'],t:'etc',g:'당뇨약'},{n:'피오글리타존',a:['피오글리타존','액토스'],t:'etc',g:'당뇨약'},{n:'로베글리타존',a:['로베글리타존','듀비에'],t:'etc',g:'당뇨약'},{n:'아카보스',a:['아카보스','글루코바이'],t:'etc',g:'당뇨약'},{n:'보글리보스',a:['보글리보스','베이슨'],t:'etc',g:'당뇨약'},{n:'아토르바스타틴',a:['아토르바스타틴','리피토'],t:'etc',g:'고지혈증약'},{n:'로수바스타틴',a:['로수바스타틴','크레스토'],t:'etc',g:'고지혈증약'},{n:'피타바스타틴',a:['피타바스타틴','리바로'],t:'etc',g:'고지혈증약'},{n:'심바스타틴',a:['심바스타틴','조코'],t:'etc',g:'고지혈증약'},{n:'프라바스타틴',a:['프라바스타틴','메바로친'],t:'etc',g:'고지혈증약'},{n:'에제티미브',a:['에제티미브','이지트롤'],t:'etc',g:'고지혈증약'},{n:'로수젯',a:['로수젯'],t:'etc',g:'고지혈증약'},{n:'아토젯',a:['아토젯'],t:'etc',g:'고지혈증약'},{n:'바이토린',a:['바이토린'],t:'etc',g:'고지혈증약'},{n:'페노피브레이트',a:['페노피브레이트','리피딜','트라이코'],t:'etc',g:'고지혈증약'},{n:'오메가3',a:['오메가3','오마코','오메가'],t:'etc',g:'고지혈증약'},{n:'레보드로프로피진',a:['레보드로프로피진','레보투스'],t:'cold',s:'symptom',g:'진해거담제'},{n:'에르도스테인',a:['에르도스테인','엘도스'],t:'cold',s:'symptom',g:'진해거담제'},{n:'카르보시스테인',a:['카르보시스테인'],t:'cold',s:'symptom',g:'진해거담제'},{n:'코데인',a:['코데인','디히드로코데인'],t:'cold',s:'symptom',g:'진해거담제'},{n:'티페피딘',a:['티페피딘','아스베린'],t:'cold',s:'symptom',g:'진해거담제'},{n:'구아이페네신',a:['구아이페네신'],t:'cold',s:'symptom',g:'진해거담제'},{n:'노스카핀',a:['노스카핀'],t:'cold',s:'symptom',g:'진해거담제'},{n:'클로페라스틴',a:['클로페라스틴'],t:'cold',s:'symptom',g:'진해거담제'},{n:'테오필린',a:['테오필린'],t:'cold',s:'symptom',g:'진해거담제'},{n:'뮤코스타',a:['뮤코스타','레바미피드'],t:'etc',g:'위장약'},{n:'펙소페나딘',a:['펙소페나딘','알레그라'],t:'cold',s:'symptom',g:'콧물약'},{n:'에바스틴',a:['에바스틴','에바스텔'],t:'cold',s:'symptom',g:'콧물약'},{n:'베포타스틴',a:['베포타스틴','타리온'],t:'cold',s:'symptom',g:'콧물약'},{n:'올로파타딘',a:['올로파타딘','알레락'],t:'cold',s:'symptom',g:'콧물약'},{n:'데스로라타딘',a:['데스로라타딘','에리우스'],t:'cold',s:'symptom',g:'콧물약'},{n:'메퀴타진',a:['메퀴타진','프리마란'],t:'cold',s:'symptom',g:'콧물약'},{n:'트리프롤리딘',a:['트리프롤리딘','액티피드'],t:'cold',s:'symptom',g:'콧물약'},{n:'케토티펜',a:['케토티펜','자디텐'],t:'cold',s:'symptom',g:'콧물약'},{n:'아세클로페낙',a:['아세클로페낙','에어탈'],t:'etc',g:'해열진통제'},{n:'세레콕시브',a:['세레콕시브','쎄레브렉스'],t:'etc',g:'해열진통제'},{n:'디클로페낙',a:['디클로페낙','볼타렌'],t:'etc',g:'해열진통제'},{n:'펠루비프로펜',a:['펠루비프로펜','펠루비'],t:'etc',g:'해열진통제'},{n:'잘토프로펜',a:['잘토프로펜','솔레톤'],t:'etc',g:'해열진통제'},{n:'트라마돌',a:['트라마돌','울트라셋'],t:'etc',g:'해열진통제'},{n:'아스피린',a:['아스피린'],t:'etc',g:'해열진통제'},{n:'이소프로필안티피린',a:['이소프로필안티피린','게보린','펜잘'],t:'etc',g:'해열진통제'},
 {n:'스멕타',a:['스멕타','디옥타헤드랄'],t:'etc'},{n:'포리부틴',a:['포리부틴','트리메부틴'],t:'etc'},{n:'비오플250산',a:['비오플','사카로마이세스'],t:'etc'},{n:'유산균',a:['유산균','프로바이오틱','락토'],t:'etc'},
 {n:'오메프라졸',a:['오메프라졸','란소프라졸'],t:'etc'}];
const K=[['abx',/항생제|항균제|세팔로스포린|페니실린|마크롤라이드|세균감염/],['fever',/해열진통제|해열제|진통제|소염진통/],['symptom',/기침|거담|진해|가래|콧물|비충혈|항히스타민|알레르기성/]];
const cho='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ',jung='ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ',jong=' ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ';
const jm=ch=>{const c=ch.charCodeAt(0)-0xAC00;return c>=0&&c<11172?[Math.floor(c/588),Math.floor(c%588/28),c%28]:null};
const sc=(a,b)=>{if(a===b)return 0;const x=jm(a),y=jm(b);if(!x||!y)return 1;return ((x[0]!==y[0])+(x[1]!==y[1])+(x[2]!==y[2]))/3};
function fz(w,a){const m=a.length,n=w.length;let p=[];for(let j=0;j<=n;j++)p[j]=j;for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+sc(a[i-1],w[j-1]));p=c}return p[n]/m}
const norm=t=>String(t||'').replace(/\s+/g,'').replace(/㎖/g,'mL');
function hits(n){const out=[];
 const MY=(()=>{try{return (JSON.parse(localStorage.getItem('family_myDrugs')||'[]')||[]).filter(x=>x&&x.name).map(x=>({n:x.name,a:[String(x.name).replace(/\s+/g,'')],t:x.cat||'etc',s:x.sub||'',d:x.drug||'',rt:x.route||'',my:1}))}catch(e){return []}})();
 D.concat(MY).forEach(it=>it.a.forEach(al=>{const L=al.length;if(L<3)return;let best=9,pos=-1,len=L;
  for(let l=Math.max(2,L-1);l<=L+1;l++)for(let i=0;i+l<=n.length;i++){const w=n.slice(i,i+l);if(!/[가-힣]/.test(w))continue;const d=fz(w,al);if(d<best){best=d;pos=i;len=l}}
  const sure=best<=0.13,maybe=best<=0.36&&L>=4;if(sure||maybe)out.push({it,al,pos,sure,score:best})}));return out}
function doses(n){const o=[],re=/(\d+(?:\.\d+)?)?(정|포|캡슐|mL|ml|cc)(?:씩|색)(\d)(?:회|호)(\d{1,2})일/g;let m;const okA=(v,u)=>{v=String(v||'').replace(/^0(\d{2,})$/,'0.$1');return +v>0&&+v<=(/m|c/i.test(u)?30:4)?v:''};while((m=re.exec(n)))o.push({pos:m.index,amt:okA(m[1],m[2]),unit:m[2],per:+m[3],days:+m[4]});
 if(!o.length){const r2=/(\d)(?:회|호)(\d{1,2})일/g;while((m=r2.exec(n)))o.push({pos:m.index,amt:'',unit:'',per:+m[1],days:+m[2]})}return o}
const dl=d=>d?`${d.amt?d.amt+d.unit+'씩 ':''}하루 ${d.per}회${d.days?`, ${d.days}일분`:''}`:'';
window.famScanParse=function(texts){
 const E=[],DS=[];
 texts.forEach((t,ci)=>{const n=norm(t);hits(n).forEach(h=>{const e=E.find(x=>x.it===h.it);if(!e||(h.sure&&!e.sure)||(h.sure===e.sure&&h.score<e.score)){if(e)E.splice(E.indexOf(e),1);E.push({it:h.it,al:h.al,sure:h.sure,score:h.score,ci,pos:h.pos})}});doses(n).forEach(d=>DS.push({...d,ci}))});
 const cls=new Set();texts.forEach(t=>{const n=norm(t);K.forEach(([k,re])=>{if(re.test(n))cls.add(k)})});
 const have=k=>E.some(e=>k==='abx'?e.it.s==='abx':k==='fever'?e.it.t==='fever'||e.it.t==='etc'&&/나프록센|록소/.test(e.it.n):e.it.s==='symptom');
 const ck=e=>e.it.s==='abx'?'abx':e.it.s==='symptom'?'symptom':e.it.t==='fever'?'fever':'';
 const tk=E.some(e=>e.it.n==='탁센레이디'),jt=norm(texts.join('')),dx=/덱시부프로펜/.test(jt)&&!/(^|[^시])이부프로펜/.test(jt.replace(/덱시부프로펜/g,''));const E2=E.filter(e=>(e.sure||cls.has(ck(e)))&&!(tk&&e.al==='탁센')&&!(dx&&e.al==='이부프로펜'));E.length=0;E2.filter(e=>e.sure||!E2.some(o=>o!==e&&o.sure&&o.ci===e.ci&&Math.abs(o.pos-e.pos)<=2)).forEach(e=>E.push(e)); /* 같은 자리에 확실한 약이 있으면 비슷한 이름 추측은 버림 */
 const res=E.map(e=>({name:e.it.g&&e.al!==e.it.n?`${e.al}(${e.it.n})`:e.sure?e.al.replace(/(정|캡슐|시럽)$/,m=>m)&&e.it.n:e.it.n,g:e.it.g||'',cat:e.it.t,sub:e.it.s||'',drug:e.it.d||'',rt:e.it.rt||'',my:e.it.my||0,sure:e.sure,ci:e.ci,pos:e.pos}));
 {const ms=res.filter(r=>r.my);for(let i=res.length-1;i>=0;i--){const r=res[i];if(r.my)continue;const m=ms.find(m=>m.ci===r.ci&&Math.abs(m.pos-r.pos)<=3);if(m){if(!m.drug)m.drug=r.drug;res.splice(i,1)}}}
 [['abx','cold','abx'],['symptom','cold','symptom'],['fever','etc','']].forEach(([k,c,s])=>{if(cls.has(k)&&!have(k)&&!(k==='symptom'&&res.some(r=>r.sub==='symptom')))res.push({name:'',cat:c,sub:s,drug:'',sure:false,unknown:true,ci:-1,pos:1e9})});
 const cnt={};DS.forEach(d=>{const k=dl(d);cnt[k]=(cnt[k]||0)+1});const top=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a])[0];const topD=DS.filter(d=>d.amt).sort((a,b)=>cnt[dl(b)]-cnt[dl(a)])[0]||DS.find(d=>dl(d)===top)||null;
 res.forEach(r=>{let d=null,bd=1e9;DS.forEach(x=>{if(x.ci===r.ci&&r.ci>=0){const g=Math.abs(x.pos-r.pos);if(g<bd){bd=g;d=x}}});/* 다른 약의 용량을 빌려 오지 않는다: 이름 바로 뒤에 적힌 것만 양으로 쓰고, 멀면 횟수·일수만 */const q=d||topD,near=d&&d.pos>r.pos&&d.pos-r.pos<90;r.dose=q?near?q:{...q,amt:'',unit:''}:null;r.doseText=dl(r.dose)});
 const all=norm(texts.join('')),form=/시럽|현탁|물약/.test(all)?'물약':/캡슐|정제|[0-9]정/.test(all)?'알약':'';res.forEach(r=>r.form=form);
 const seenU=new Set(),seenD=new Set();return res.sort((a,b)=>a.pos-b.pos).filter(r=>{if(r.drug){if(seenD.has(r.drug))return false;seenD.add(r.drug)}if(!r.unknown)return true;const k=r.cat+r.sub;if(seenU.has(k))return false;seenU.add(k);return true}).sort((a,b)=>a.pos-b.pos);
};
})();

 const scanMsg=(h,show=true)=>{const b=$('mdScanMsg');b.hidden=!show;b.innerHTML=h};
 const loadOcr=()=>window.Tesseract?Promise.resolve():new Promise((ok,no)=>{const sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js';sc.onload=ok;sc.onerror=()=>no(new Error('load'));document.head.appendChild(sc)});
 const loadBmp=async f=>{try{return await createImageBitmap(f,{imageOrientation:'from-image'})}catch(e){return await new Promise((ok,no)=>{const im=new Image(),u=URL.createObjectURL(f);im.onload=()=>ok(im);im.onerror=no;im.src=u})}};
 const bw=(src,rot,max,x0,y0,x1,y1)=>{const sw=src.width,sh=src.height;const cw=Math.round((x1-x0)*sw),ch=Math.round((y1-y0)*sh);const sx=Math.round(x0*sw),sy=Math.round(y0*sh);const r=Math.min(1,max/Math.max(cw,ch));const w=Math.round(cw*r),h=Math.round(ch*r);const c=document.createElement('canvas');const sw90=rot%180!==0;c.width=sw90?h:w;c.height=sw90?w:h;const g=c.getContext('2d');g.filter='grayscale(1) contrast(1.35)';g.translate(c.width/2,c.height/2);g.rotate(rot*Math.PI/180);g.drawImage(src,sx,sy,cw,ch,-w/2,-h/2,w,h);return c};
 const KW=/약품명|복약|주의사항|조제|정씩|일분|항생제|진통제|해열제|시럽|밀폐|실온|처방|약국|복용|보관|식후|식전|용법|용량|효능|효과|성분|저장방법/g;
 const scoreTxt=t=>{const n=t.replace(/\s+/g,'');return ((n.match(KW)||[]).length*10)+((n.match(/[가-힣]/g)||[]).length/20)};
 /* ===== 처방전·약봉투 표 읽기 =====
    약 이름은 한글로, 숫자 칸은 숫자 전용(eng)으로 따로 읽는다. 한글로 읽은 숫자는 2ml→201, 0.333→0.933처럼 틀리기 쉬워 용량으로 쓰지 않는다.
    용량은 ① 한 번 양×횟수×일수=총량이 맞거나 ② 크기를 바꿔 두 번 읽은 값이 같을 때만 채우고, 아니면 비워 둔다 */
 const RXN=/([가-힣][가-힣A-Za-z0-9]{1,15}?(?:건조시럽|현탁용분말|현탁액|시럽|과립|세립|장용캡슐|연질캡슐|캡슐|츄정|서방정|정|산|패취|패치|좌제|액))(?![가-힣])/;
 const rxForm=n=>/건조시럽|현탁용분말/.test(n)?['가루약','g']:/과립|세립|산$/.test(n)?['가루약','포']:/시럽|액$/.test(n)?['물약','mL']:/캡슐/.test(n)?['알약','캡슐']:/정$/.test(n)?['알약','정']:/패/.test(n)?['패치','매']:/좌제/.test(n)?['좌약','개']:['',''];
 const rxNum=s=>{const v=String(s).replace(/,/g,'.').replace(/^0(\d{2,})$/,'0.$1');return /^\d+(\.\d+)?$/.test(v)?+v:NaN};
 /* 회색 바탕·그늘을 고르게: 칸마다 가장 밝은 값을 바탕으로 보고 나눈다 */
 function rxFlat(c){const g=c.getContext('2d',{willReadFrequently:true}),w=c.width,h=c.height,im=g.getImageData(0,0,w,h),d=im.data,B=Math.max(12,Math.round(Math.max(w,h)/70)),gw=Math.ceil(w/B)+1,gh=Math.ceil(h/B)+1,m=new Float32Array(gw*gh);
  const L=new Uint8Array(w*h);for(let i=0,j=0;j<L.length;i+=4,j++)L[j]=(d[i]*77+d[i+1]*150+d[i+2]*29)>>8;
  for(let y=0;y<h;y++){const r=((y/B)|0)*gw;for(let x=0;x<w;x++){const k=r+((x/B)|0),v=L[y*w+x];if(v>m[k])m[k]=v}}
  for(let y=0;y<gh;y++)for(let x=0;x<gw;x++)if(!m[y*gw+x])m[y*gw+x]=m[Math.max(0,y-1)*gw+x]||m[y*gw+Math.max(0,x-1)]||255;
  const s=new Float32Array(gw*gh);for(let y=0;y<gh;y++)for(let x=0;x<gw;x++){let t=0,n=0;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const yy=y+a,xx=x+b;if(yy>=0&&xx>=0&&yy<gh&&xx<gw){t+=m[yy*gw+xx];n++}}s[y*gw+x]=t/n}
  for(let y=0;y<h;y++){const fy=Math.max(0,y/B-.5),y0=fy|0,ty=fy-y0,y1=Math.min(gh-1,y0+1);for(let x=0;x<w;x++){const fx=Math.max(0,x/B-.5),x0=fx|0,tx=fx-x0,x1=Math.min(gw-1,x0+1),b=(s[y0*gw+x0]*(1-tx)+s[y0*gw+x1]*tx)*(1-ty)+(s[y1*gw+x0]*(1-tx)+s[y1*gw+x1]*tx)*ty;
   const j=y*w+x,v=(L[j]/Math.max(b,1)*255-110)*1.55,i=j*4;d[i]=d[i+1]=d[i+2]=v<0?0:v>255?255:v}}
  g.putImageData(im,0,0);return c}
 const rxCut=(src,x,y,w,h,z)=>{x=Math.max(0,x);y=Math.max(0,y);w=Math.min(src.width-x,w);h=Math.min(src.height-y,h);const c=document.createElement('canvas');c.width=Math.max(8,Math.round(w*z));c.height=Math.max(8,Math.round(h*z));const g=c.getContext('2d',{willReadFrequently:true});g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.imageSmoothingQuality='high';g.drawImage(src,x,y,w,h,0,0,c.width,c.height);return c};
 /* 칸을 나누는 세로줄 지우기 (1로 읽히거나 숫자를 끊어 놓음) */
 const rxBars=c=>{const g=c.getContext('2d'),w=c.width,h=c.height,im=g.getImageData(0,0,w,h),d=im.data,hit=[];for(let x=0;x<w;x++){let n=0;for(let y=0;y<h;y++){const i=(y*w+x)*4;if(Math.min(d[i],d[Math.max(0,i-4)],d[Math.min(d.length-4,i+4)])<190)n++}if(n>h*.9)hit.push(x)}hit.forEach(x=>{for(let k=-2;k<3;k++)if(x+k>=0&&x+k<w)for(let y=0;y<h;y++){const i=(y*w+x+k)*4;d[i]=d[i+1]=d[i+2]=255}});g.putImageData(im,0,0);return c};
 const rxLines=d=>{const L=d.lines&&d.lines.length?d.lines:(d.blocks||[]).flatMap(b=>(b.paragraphs||[]).flatMap(p=>p.lines||[]));return L.map(l=>({words:(l.words||[]).map(w=>({t:String(w.text||'').replace(/㎖/g,'mL'),x0:w.bbox.x0,x1:w.bbox.x1,y0:w.bbox.y0,y1:w.bbox.y1})).filter(w=>w.t.trim())})).filter(l=>l.words.length)};
 /* 한 줄에서 약 이름과 숫자 칸의 자리를 찾는다. 낱말 사이가 넓으면 띄어 쓴 것으로 봐서 옆 칸 글자가 이름에 붙지 않게 한다 */
 const RXNO=/금액|영수|번호|계산|합계|부담|안내|성명|약국|서식|카드|현금|원형|백색|내용|보험|환자|발행|사업/;
 const rxMid=L=>{const a=L.slice().sort((p,q)=>p-q);return a[a.length>>1]||12};
 function rxRow(l,need){const W=l.words,H=rxMid(W.filter(w=>/[가-힣\d]/.test(w.t)).map(w=>w.y1-w.y0));let s='';const at=[];W.forEach((w,i)=>{if(i&&w.x0-W[i-1].x1>H*.75){s+=' ';at.push(i)}for(const ch of w.t){s+=ch;at.push(i)}});
  const P=s.match(/([0-9])\s*[회호희]\s*([0-9]{1,2})\s*일/);let m=null,a=0,from=0;
  const pre=s.match(/\d{6,10}\s*\S{0,2}?\s*[(\[]?\s*[급비]\s*[)\]]?[^가-힣A-Za-z0-9]{0,6}/);if(pre)from=pre.index+pre[0].length;
  const re=new RegExp(RXN.source,'g');re.lastIndex=from;let q;while((q=re.exec(s))){if(P&&q.index>P.index)break;if(!RXNO.test(q[1])){m=q;a=q.index;if(!P||/^\s*[\d\[(]/.test(s.slice(q.index+q[1].length)))break}re.lastIndex=q.index+q[1].length}
  if(!m&&!(P&&!need))return null;
  const nm=m?m[1]:'',i0=m?at[a]:-1,i1=m?at[a+nm.length-1]:-1,N=m?W.slice(i0,i1+1):[];
  if(P){/* ‘3mL씩3회3일분’ 꼴: 숫자 글자들의 자리를 글자 높이까지 정확히 */const ci=P.index;let k=at[ci];while(k>0&&W[k].x0-W[k-1].x1<H*.8&&k-1>i1&&/^[\d.,oOlLmｌＬ정포씩색캡슐]+$/.test(W[k-1].t))k--;let e=at[ci+P[0].length-1];const D=W.slice(k,e+1).filter(w=>/[가-힣\d]/.test(w.t)),h=rxMid(D.map(w=>w.y1-w.y0)),c=rxMid(D.map(w=>(w.y0+w.y1)/2));
   return {nm,y0:c-h/2,y1:c+h/2,x0:W[k].x0,x1:W[e].x1,nx:m?W[i0].x0:0,kind:'t',per:+P[1],days:+P[2],cls:(s.match(/[\[（(]([가-힣&\s,0-9]{3,24})[\])]/)||[])[1]||'',kor:W.slice(k,e+1).map(w=>w.t).join('')}}
  {const c=m&&s.slice(a+nm.length,a+nm.length+12).match(/^\s*\d{0,4}\s*[\[{(]/)&&s.match(/\[\s*([가-힣&\s,0-9]{3,24})/);if(c){const y0=rxMid(N.map(w=>w.y0)),y1=rxMid(N.map(w=>w.y1));return {nm,y0,y1,x0:W[i0].x0,x1:W[i1].x1,nx:W[i0].x0,kind:'n',per:0,days:0,cls:c[1],kor:''}}}
  /* 표: 1회 투약량 | 횟수 | 일수 | 총량. 뒤의 용법(한글이 이어지는 곳)은 뺀다 */
  const rest=W.slice(i1+1),y0=rxMid(N.map(w=>w.y0)),y1=rxMid(N.map(w=>w.y1)),han=w=>/[가-힣]/.test(w.t)&&!/^\d*[포정]$/.test(w.t),stop=rest.findIndex((w,x)=>/[가-힣]{2,}/.test(w.t)||han(w)&&rest[x+1]&&han(rest[x+1])),R=stop<0?rest:rest.slice(0,stop),n=R.filter(w=>/\d/.test(w.t)).length;if(!m||n<2)return null;
  return {nm,y0,y1,x0:W[i1].x1+2,x1:stop<0?Math.max(...R.map(w=>w.x1))+(y1-y0):rest[stop].x0-2,nx:W[i0].x0,kind:'c',code:!!pre,per:0,days:0,cls:'',kor:R.map(w=>w.t).join(' ')}}
 /* 숫자 전용으로 읽은 글에서 [한 번 양, 횟수, 일수, 총량] */
 const rxNs=t=>(String(t).replace(/[oOQD](?=\.\d)/g,'0').replace(/(\d)\s*[.,]\s*(\d)/g,'$1.$2').match(/\d+(?:\.\d+)?/g)||[]).flatMap(v=>/^[1-6]1\d$/.test(v)?[v,[v[0],v[2]]]:[v]);
 /* 여러 번 읽은 값에서 한 번 양×횟수×일수=총량이 맞는 답을 찾는다. 답이 둘 이상이면 모르는 것으로 */
 /* K0=한글로 읽은 같은 줄. 횟수·일수·총량이 나란히 있는 자리(3 | 6 | 36)와도 맞아야 인정한다 (세로줄이 1로 읽혀 우연히 맞는 것을 막음) */
 function rxSum(L,K0){const PD=new Set();K0.forEach(t=>{const N=String(t).match(/\d+(?:\.\d+)?/g)||[];for(let i=0;i+2<N.length;i++)if(/^[1-6]$/.test(N[i])&&/^\d{1,2}$/.test(N[i+1]))PD.add(+N[i]+','+ +N[i+1])});
  const A=[],T=[],int=(v,m)=>Number.isInteger(v)&&v>=1&&v<=m;
  L.forEach(t=>{const raw=rxNs(t),V=[raw.filter(x=>!Array.isArray(x)).map(rxNum),raw.filter((x,i)=>!Array.isArray(raw[i+1])).flatMap(x=>Array.isArray(x)?x:[x]).map(rxNum)];V.forEach(N=>{for(let i=0;i<N.length;i++){if(N[i]>0&&N[i]<=60&&int(N[i+1],6)&&int(N[i+2],90))A.push([N[i],N[i+1],N[i+2],N[i+3]||0]);if(int(N[i],6)&&int(N[i+1],90)&&N[i+2]>0)T.push([N[i],N[i+1],N[i+2]])}})});
  const ok={};A.forEach(a=>T.forEach(t=>{if(a[1]===t[0]&&a[2]===t[1]&&PD.has(a[1]+','+a[2])&&Math.abs(a[0]*a[1]*a[2]-t[2])<=Math.max(.06,t[2]*.012))ok[[a[0],a[1],a[2]]]=(ok[[a[0],a[1],a[2]]]||0)+1}));
  /* 0.333과 0.3332(‘포’가 2로 읽힘)처럼 거의 같은 답은 짧은 쪽으로 */
  let K=Object.keys(ok).sort((a,b)=>a.length-b.length);K=K.filter((k,i)=>!K.slice(0,i).some(q=>{const a=k.split(','),b=q.split(',');return a[1]===b[1]&&a[2]===b[2]&&Math.abs(a[0]-b[0])<=a[0]*.01}));
  if(K.length===1){let [a,p,d]=K[0].split(',').map(Number);const c=String(a),sh=K0.flatMap(t=>String(t).match(/\d+\.\d+/g)||[]).find(k=>c.length>4&&c.startsWith(k)&&c.length-k.length===1);if(sh)a=+sh;if(Math.abs(a-1/3)<.004&&a!==.3333)a=.333;/* 3분의 1 */return {amt:a,per:p,days:d,chk:'sum'}}
  const c={};A.filter(a=>a[3]&&PD.has(a[1]+','+a[2])).forEach(a=>c[[a[1],a[2]]]=(c[[a[1],a[2]]]||0)+1);const b=Object.keys(c).sort((x,y)=>c[y]-c[x]);if(!K.length&&b.length&&c[b[0]]>1&&(b.length<2||c[b[0]]>c[b[1]])){const [p,d]=b[0].split(',').map(Number);return {amt:'',per:p,days:d,chk:''}}return null}
 const rxAmt=(t,u)=>{const s=String(t).replace(/[oOQD](?=\.\d)/g,'0').replace(/(\d)\s*[.,]\s*(\d)/g,'$1.$2').replace(/^[^\d]+/,''),m=u==='mL'?s.match(/^(\d+(?:\.\d+)?)\s*m\s*[lLI1|!]/i):s.match(/^(\d+(?:\.\d+)?)/);return m?rxNum(m[1]):NaN};
 const rxFz=(a,b)=>{const m=a.length,n=b.length;let p=Array.from({length:n+1},(_,j)=>j);for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]/Math.max(m,n)};
 /* base=똑바로 돌린 큰 그림, kor/eng(canvas, psm) → tesseract 결과 */
 /* 글줄이 기운 정도(가로 1에 세로 얼마) */
 const rxTilt=LL=>{const a=LL.map(l=>{const W=l.words.filter(w=>/[가-힣]/.test(w.t));if(W.length<6||W[W.length-1].x1-W[0].x0<500)return null;let n=0,X=0,Y=0,XX=0,XY=0;W.forEach(w=>{const x=(w.x0+w.x1)/2,y=(w.y0+w.y1)/2;n++;X+=x;Y+=y;XX+=x*x;XY+=x*y});return (n*XY-X*Y)/(n*XX-X*X)}).filter(v=>v!=null&&Math.abs(v)<.15).sort((p,q)=>p-q);return a.length>2?a[a.length>>1]:0};
 async function rxRead(base,kor,eng,say,re){const all=[];const texts=[],found=[],N=5,H=.3,st=(1-H)/(N-1),tw=Math.min(3000,Math.max(2400,base.width));
  for(let i=0;i<N;i++){say(`글자를 읽는 중… ${i+1}/${N}`);const y=Math.round(i*st*base.height),z=tw/base.width,c=rxFlat(rxCut(base,0,y,base.width,Math.round(H*base.height),z)),d=await kor(c,6);texts.push(d.text||'');c.width=c.height=0;
   rxLines(d).forEach(l=>{all.push(l);const r=rxRow(l);if(!r)return;['y0','y1'].forEach(k=>r[k]=r[k]/z+y);['x0','x1','nx'].forEach(k=>r[k]/=z);found.push(r)})}
  if(!re){const t=rxTilt(all);if(Math.abs(t)>.008){say('기울어진 사진을 바로 세우는 중…');const c=document.createElement('canvas');c.width=base.width;c.height=base.height;const g=c.getContext('2d');g.fillStyle='#ddd';g.fillRect(0,0,c.width,c.height);g.translate(c.width/2,c.height/2);g.rotate(-Math.atan(t));g.drawImage(base,-c.width/2,-c.height/2);return rxRead(c,kor,eng,say,1)}}
  /* 겹쳐 읽은 같은 줄을 하나로 */
  const G=[];found.forEach(r=>{const h=r.y1-r.y0,g=G.find(g=>g[0].kind===r.kind&&Math.abs((g[0].y0+g[0].y1)/2-(r.y0+r.y1)/2)<h*.7&&Math.abs(g[0].x0-r.x0)<h*5);g?g.push(r):G.push([r])});
  /* 용량을 놓친 줄은 그 줄 오른쪽까지만 크게 잘라 한 번 더 */
  for(let i=G.length-1;i>=0;i--){const r=G[i][0];if(r.kind!=='n')continue;const h=r.y1-r.y0;G.splice(i,1);if(G.some(g=>g[0].kind!=='n'&&Math.abs((g[0].y0+g[0].y1)/2-(r.y0+r.y1)/2)<h&&g.some(x=>x.nm===r.nm)))continue;let q=null;
   for(const [k,v] of [[40,.8],[34,2.6],[48,.5],[60,.7]]){const z=Math.min(6,k/h),t0=Math.max(0,r.y0-h*v),x0=Math.max(0,r.x0-h),c=rxFlat(rxCut(base,x0,t0,h*36,h*(1+2*v),z)),d=await kor(c,6),my=((r.y0+r.y1)/2-t0)*z;c.width=c.height=0;q=rxLines(d).map(l=>rxRow(l)).find(q=>q&&q.kind==='t'&&q.per&&Math.abs((q.y0+q.y1)/2-my)<h*z*1.1);if(q){['y0','y1'].forEach(k=>q[k]=q[k]/z+t0);['x0','x1'].forEach(k=>q[k]=q[k]/z+x0);q.nx=r.nx;q.nm=q.nm||r.nm;q.cls=q.cls||r.cls;break}}
   G.push([q||r])}
  const out=[];for(let i=0;i<G.length;i++){say(`용량 숫자를 확인하는 중… ${i+1}/${G.length}`);const g=G[i],r=g[0],cnt={};
   /* 이름을 못 읽었거나 읽을 때마다 다르면 그 한 줄만 크게 잘라 이름을 다시 읽는다 */
   if(r.kind==='t'&&(new Set(g.map(x=>x.nm).filter(Boolean)).size!==1||g.length<2)){const h=r.y1-r.y0;for(const [k,v] of [[34,3.4],[40,2.6],[48,.6]]){const z=Math.min(5,k/h),x0=Math.max(0,r.x0-h*30),t0=Math.max(0,r.y0-h*v),c=rxFlat(rxCut(base,x0,t0,r.x1-x0+h,h*(1+2*v),z)),d=await kor(c,6),my=((r.y0+r.y1)/2-t0)*z;c.width=c.height=0;rxLines(d).forEach(l=>{const q=rxRow(l);if(q&&q.kind==='t'&&q.nm&&Math.abs((q.y0+q.y1)/2-my)<h*z*.9)g.push({...r,nm:q.nm,cls:q.cls||r.cls,kor:q.kor})})}}
   g.forEach(x=>{if(x.nm)cnt[x.nm]=(cnt[x.nm]||0)+1});const nm=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a]||b.length-a.length).map(n=>RXD.find(d=>n.endsWith(d))||n)[0]||'',un=(g.map(x=>x.kor).join(' ').match(/(정|캡슐|포)씩/)||[])[1]||'',[route,u]=nm?rxForm(nm):[un==='포'?'가루약':un?'알약':'',un],h=Math.max(8,r.y1-r.y0),rd=[];
   for(const k of [34,46,60]){const z=Math.min(6,k/h*1.25),pad=h*.35,c=rxFlat(rxCut(base,r.x0-(r.kind==='t'?h*.25:0),r.y0-pad,r.x1-r.x0+h*.5,h+pad*2,z));rd.push((await eng(c,7)).text||'');if(r.kind==='c'&&!(rxSum(rd,g.map(x=>x.kor))||{}).chk){rxBars(c);rd.push((await eng(c,7)).text||'')}c.width=c.height=0;if(r.kind==='c'&&(rxSum(rd,g.map(x=>x.kor))||{}).chk)break}
   let o=null;
   if(r.kind==='c'){o=rxSum(rd,g.map(x=>x.kor));if(!o){if(!r.code)continue;o={amt:'',per:0,days:0}}}
   else if(r.kind==='n')o={amt:'',per:0,days:0};
   else{const A=rd.map(t=>rxAmt(t,u)).filter(v=>v>0&&!(Number.isInteger(v)&&g.some(x=>/^\D{0,2}\d+\.\d/.test(x.kor)))&&v<=(u==='mL'?20:u==='정'||u==='캡슐'?4:20)),e=A.find((v,j)=>A.some((w,q)=>q>j&&w===v));
    /* 한글 쪽에서 단위까지 또렷하게 읽은 값(0.3333정)과 같아도 인정 */const km=g.map(x=>(x.kor.match(/(\d+(?:\.\d+)?)(?:정|캡슐|포|mL|ml)씩/)||[])[1]).filter(Boolean).map(rxNum),ks=String,E=rd.map(t=>String(t).replace(/[oOQD](?=\.\d)/g,'0').replace(/^[^\d]+/,'')),e2=km.find(v=>!km.some(w=>w!==v)&&(km.length>1||E.some(t=>t.startsWith(ks(v))&&t[ks(v).length]!=='.')));o={amt:e2??(u==='mL'?e:null)??'',per:r.per,days:r.days,chk:e2!=null||e!=null&&u==='mL'?'two':''}}
   out.push({nm,votes:cnt[nm]||0,route,u,y:r.y0,x:r.nx,cls:g.map(x=>x.cls).find(Boolean)||'',...o,rd})}
  /* 같은 약이 사진에 두 번 있으면(약봉투의 영수증 쪽 표) 하나로. 용량이 서로 다르면 비운다 */
  const R=[];out.sort((a,b)=>a.y-b.y).forEach(x=>{const o=x.nm?R.find(y=>y.nm&&(rxFz(y.nm,x.nm)<=.25||y.nm.length>5&&y.nm.slice(-4)===x.nm.slice(-4)&&y.per===x.per&&Math.abs(y.y-x.y)<40)&&y.u===x.u):out.find(y=>y.nm&&y.per===x.per&&y.days===x.days&&(Math.abs(y.y-x.y)<12||x.amt!==''&&y.amt===x.amt));if(!x.nm&&o)return;if(!o)return R.push(x);if(x.votes>o.votes)o.nm=x.nm;if(!o.cls)o.cls=x.cls;if(o.amt!==''&&x.amt!==''){if(Math.abs(o.amt-x.amt)>.005){o.amt='';o.chk=''}else if(x.chk==='sum')o.chk='sum'}else if(o.amt===''&&x.amt!==''&&x.chk==='sum')Object.assign(o,{amt:x.amt,per:x.per,days:x.days,chk:'sum'})});
  return {rows:R,texts}}
 window.famRxRead=rxRead;
 const RXC=[['abx',/항생|항균|세파|세프|클래리|아목|클라불|오구|지스로/],['fever',/해열|진통|소염|이부프로펜|아세트아미노펜|타이레놀|부루펜|맥시부|세토펜/],['symptom',/기침|거담|진해|가래|콧물|쿨물|비염|코막힘|알레르기|히스타민|천식|기관지|레보투스|뮤테란|아토크|액티피드|씨투스|코미|코슈|드로피진|암브록솔|움카|시네츠|프리비투스/]];
 /* 아이들 처방에 자주 나오는 이름. 한 글자쯤 틀리게 읽힌 이름을 바로잡고, 그때는 ‘확인해 주세요’를 붙인다 */
 const RXD='레보투스시럽,뮤테란과립,아토크건조시럽,액티피드정,씨투스건조시럽,코미시럽,코슈정,드로피진정,신일이부프로펜정,팜젠시메티딘정,세토펜현탁액,맥시부펜시럽,부루펜시럽,코대원포르테시럽,프리비투스현탁액,움카민시럽,시네츄라시럽,암브로콜시럽,유시락스시럽,오구멘틴시럽,아목클란네오시럽,클래리시드건조시럽,지스로맥스건조시럽,람노스과립,포리부틴건조시럽,몬테리진캡슐,싱귤레어세립,슈다페드정,페니라민정'.split(',');
 const rxFixNm=n=>{if(!n||RXD.includes(n))return [n,false];const sf=n.length>3&&RXD.filter(d=>d.endsWith(n));if(sf&&sf.length===1)return [sf[0],true];const c=RXD.map(d=>[d,rxFz(n,d),Math.abs(d.length-n.length)]).filter(c=>c[2]<2&&c[0].length>=5&&c[1]<=.21&&rxForm(c[0])[1]===rxForm(n)[1]).sort((a,b)=>a[1]-b[1]);return c.length&&(!c[1]||c[1][1]>c[0][1])?[c[0][0],true]:[n,false]};
 const rxPack=R=>R.map(x=>{const fx=rxFixNm(x.nm);if(fx[1])x={...x,nm:fx[0]};const d=(famScanParse([x.nm])||[]).find(r=>r.name&&r.sure),all=x.nm+' '+x.cls,k=(RXC.find(c=>c[1].test(all))||[''])[0]||(d?(d.sub||d.cat):'');const amt=x.amt===''?'':String(+(+x.amt).toFixed(4));
  return {name:x.nm,unknown:!x.nm,cat:k==='fever'?'fever':k==='etc'||!k?'etc':'cold',sub:k==='abx'?'abx':k==='symptom'?'symptom':'',drug:k==='fever'&&d&&d.drug||'',rt:x.route==='알약'&&amt&&!Number.isInteger(+amt)?'가루약':x.route,sure:!fx[1]&&(x.votes>1||RXD.includes(x.nm)),chk:x.chk,rx:1,dose:x.per?{amt,unit:x.u,per:x.per,days:x.days}:null,doseText:[amt?`한 번 ${amt}${x.u}`:'',x.per?`하루 ${x.per}회, ${x.days}일분`:''].filter(Boolean).join(' · ')}});
 const CATN={fever:'해열진통제',cold:'감기약',etc:'기타'},SUBN={abx:'항생제',symptom:'증상약'};
 let scanRes=[];
 const tagOf=r=>r.cat==='cold'?SUBN[r.sub]:CATN[r.cat];
 const showScan=(res,raw)=>{
  scanRes=res;
  const det=`<details><summary>읽은 글자 보기</summary><div class="md-raw">${esc(raw.trim()||'(읽힌 글자가 없어요)')}</div></details>`;
  if(!res.length){scanMsg('약 이름을 찾지 못했어요. 약 이름이 보이게 가까이, 밝게 찍어 주세요.'+det);return}
  const cards=res.map((r,i)=>`<div class="md-scan-card"><span class="md-scan-tag">${esc(tagOf(r))}</span><input class="field" data-scan-name="${i}" value="${esc(r.name)}" maxlength="24" placeholder="약 이름 확인"><div class="md-hint">${r.doseText?esc(r.doseText):'용량을 못 읽었어요'}${r.chk==='sum'?' <em class="rx-ok">총량과 맞아요</em>':''}${r.doseText&&!(r.dose&&r.dose.amt)?' · 한 번 먹는 양은 봉투를 보고 적어 주세요':''}${r.name&&!r.sure?' · 이름이 비슷하게 읽혔어요. 확인해 주세요':''}${r.unknown?' · 분류만 읽혔어요. 이름을 입력해 주세요':''}</div><div class="md-scan-btns"><button type="button" class="fam-act" data-scan-use="${i}">입력하기</button><button type="button" class="fam-act" data-scan-plan="${i}">알람</button></div></div>`).join('');
  scanMsg(`<b>읽은 약 ${res.length}개</b>${cards}<div class="md-hint">첫 번째 약을 기록 쓰기에 넣었어요. 글자가 틀릴 수 있으니 약봉투·약 상자와 꼭 맞는지 확인해 주세요.</div>`+det);
  useScan(0);
  const pl=res.filter(r=>r.dose&&r.dose.per);
  if(pl.length)confirmSheet({title:'복약 알람을 설정할까요?',lines:pl.map(r=>({k:r.name||tagOf(r),v:r.doseText})),okText:'설정',noText:'나중에',onOk:()=>planSheet({name:pl[0].name,per:pl[0].dose.per,days:pl[0].dose.days})});
 };
 const useScan=i=>{const r=scanRes[i];if(!r)return;const nm=($('mdScanMsg').querySelector(`[data-scan-name="${i}"]`)||{}).value||r.name;
  const o={cat:r.cat,sub:r.sub,name:nm};if(r.drug)o.drug=r.drug;if(r.form)o.route=r.form;if(r.rt)o.route=r.rt;
  if(r.dose){const u=r.dose.unit;o.dose=(r.dose.amt?r.dose.amt+u:'');if(r.rt)o.route=r.rt;else if(/정|캡슐/.test(u))o.route='알약';if(/g|정/.test(u)&&o.route==='가루약')st.mdPow=u==='g'?'dry':'tab';if(/mL|ml|cc/.test(u)){o.route='물약';if(+r.dose.amt)o.ml=+r.dose.amt}}
  /* 앞 약의 용량이 남지 않게 먼저 비움 */$('mdDose').value='';st.mdMode='write';familyMedPrefill(o);const b=$('mdScanMsg').querySelector(`[data-scan-use="${i}"]`);if(b)b.textContent='입력됨'};
 $('mdScanMsg').addEventListener('click',e=>{const pb=e.target.closest('[data-scan-plan]');if(pb){const i=+pb.dataset.scanPlan,r=scanRes[i];if(!r)return;const nm=($('mdScanMsg').querySelector(`[data-scan-name="${i}"]`)||{}).value||r.name;planSheet({name:nm,per:r.dose&&r.dose.per,days:r.dose&&r.dose.days});return}const b=e.target.closest('[data-scan-use]');if(b)useScan(+b.dataset.scanUse)});
 $('mdScanBtn').onclick=()=>{mdTab('med');mdStep(1);famPick($('mdScanFile'))};
 $('mdScanFile').onchange=async e=>{
  const f=e.target.files&&e.target.files[0];e.target.value='';if(!f)return;
  scanMsg('사진을 읽는 중이에요… 처음에는 한글 데이터를 내려받느라 1분쯤 걸릴 수 있어요.');
  let w=null,e2=null;
  try{
   await loadOcr();const bmp=await loadBmp(f);
   w=await Tesseract.createWorker('kor',1);
   await w.setParameters({tessedit_pageseg_mode:'6'});
   let best=0,bs=-1;
   for(const rot of [0,90,180,270]){scanMsg(`방향 확인 중… ${rot/90+1}/4`);const r=await w.recognize(bw(bmp,rot,700,0,0,1,1));const sc=scoreTxt(r.data.text||'');if(sc>bs){bs=sc;best=rot}}
   const base=bw(bmp,best,Math.min(3600,Math.max(bmp.width,bmp.height)),0,0,1,1);
   await w.setParameters({tessedit_pageseg_mode:'6'});
   e2=await Tesseract.createWorker('eng',1);
   const kor=async(c,p)=>(await w.recognize(c,{},{text:true,blocks:true})).data,eng=async(c,p)=>{if(!eng.p){eng.p=1;await e2.setParameters({tessedit_pageseg_mode:'7'})}return (await e2.recognize(c)).data};
   const rx=await rxRead(base,kor,eng,scanMsg),texts=rx.texts,rows=rxPack(rx.rows);
   await w.terminate();w=null;await e2.terminate();e2=null;
   /* 표로 못 읽은 약만 예전 방식으로 보탠다 */
   const old=famScanParse(texts).filter(o=>!rows.length||o.sure&&o.name&&!o.unknown&&!rows.some(r=>(famScanParse([r.name])||[]).some(q=>q.name===o.name)||r.name.includes(o.name)||o.name.includes(r.name.slice(0,3))));
   showScan(rows.concat(old),texts.join('\n\n'));
  }catch(err){try{w&&await w.terminate();e2&&await e2.terminate()}catch(_){}scanMsg(err&&err.message==='load'?'글자 인식 기능을 불러오지 못했어요. 인터넷 연결을 확인해 주세요.':'사진을 읽지 못했어요. 다른 사진으로 다시 시도해 주세요.')}
 };

 window.familyMedPrefill=o=>{st.mdTab='med';st.mdTempOpen=false;st.mdStp=2;/* 채운 용량을 바로 확인하게 2단계를 펼침 */if(o.route&&WAYS[o.route])st.mdRoute=o.route;if(o.kid)st.mdKid=o.kid;
  if(o.cat&&CATN2[o.cat]){st.mdCat=o.cat;if(o.cat==='cold'&&o.sub)st.mdSub=o.sub;if(o.sym)st.mdSym=o.sym}
  if(o.drug&&DRUGS[o.drug]){st.mdDrug=o.drug;if(o.drug!=='custom'&&!o.cat)st.mdCat='fever'}
  if(o.date)$('mdDate').value=o.date;if(o.time)$('mdTime').value=o.time;show('meds');
  if(typeof renderMeds==='function')renderMeds();
  if(o.name!=null&&$('mdCName'))$('mdCName').value=o.name;
  if(o.ml)$('mdDose').value=st.mdCat==='cold'?o.ml+'mL':o.ml;else if(o.dose)$('mdDose').value=o.dose;renderCheck();mdUI()};
 const CATN2={fever:1,cold:1,etc:1};
 /* ===== 내 약: 등록·조회·심평원 캡처 불러오기 ===== */
 const MYHINT='캡처는 건강보험심사평가원의 ‘내 약 한눈에 보기’나 시중 판매약 상자, 처방전 등 다 가능해요.';
 const myList=()=>read('myDrugs',[])||[],mySave=a=>save('myDrugs',a.slice(0,40));
 const MYCAT=[{k:'fever',n:'해열진통제'},{k:'abx',n:'항생제'},{k:'symptom',n:'증상약'}],MYSYM=[{k:'cough',n:'진해거담제'},{k:'allergy',n:'알레르기약'},{k:'etc',n:'기타'}],MYRT=['물약','알약','가루약','패치','기타'];
 const myCatK=x=>x.cat==='fever'?'fever':x.sub==='abx'?'abx':'symptom',myCatN=x=>(MYCAT.find(c=>c.k===myCatK(x))||MYCAT[2]).n,mySymN=x=>myCatK(x)==='symptom'?(MYSYM.find(c=>c.k===(x.sym||(x.cat==='etc'?'etc':'cough')))||MYSYM[2]).n:'';
 const myDesc=x=>[myCatN(x),mySymN(x),x.route&&x.route!=='기타'?x.route:'',x.amt?`1회 ${x.amt}${x.unit||''}`:''].filter(Boolean).join(' · '),RTU={'물약':'mL','알약':'정','가루약':'포','패치':'매','기타':''};
 function myUpsert(items){const a=myList();items.forEach(it=>{const i=a.findIndex(x=>x.name===it.name);const v={id:i>=0?a[i].id:'',amt:it.amt||(i>=0?a[i].amt:'')||'',unit:it.unit||(i>=0?a[i].unit:'')||'',name:it.name,cat:it.cat==='fever'?'fever':'cold',sub:it.cat==='fever'?'':it.sub==='abx'?'abx':'symptom',sym:it.sym||(it.cat==='etc'?'etc':''),drug:it.drug||'',route:it.route||'',at:Date.now()};if(i>=0)a.splice(i,1);if(!v.id)v.id=Date.now().toString(36)+Math.random().toString(36).slice(2,5);a.unshift(v)});mySave(a)}
 function myUse(id){const a=myList(),x=a.find(y=>y.id===id);if(!x)return;mySave([x,...a.filter(y=>y!==x)]);const k=myCatK(x),o={cat:k==='fever'?'fever':'cold',sub:k==='fever'?'':k,sym:k==='symptom'?(x.sym||(x.cat==='etc'?'etc':'cough')):'',name:x.name};if(x.drug)o.drug=x.drug;if(x.route&&x.route!=='기타')o.route=x.route;if(x.amt){if(x.route==='물약'||x.unit==='mL')o.ml=+x.amt;else o.dose=x.amt+(x.unit||'')}st.mdMode='write';familyMedPrefill(o);toast(`${x.name}을(를) 기록 쓰기에 넣었어요`)}
 /* 심평원 '내가 먹는 약' 캡처 해석 */
 window.famParseHira=function(text){
  const L=String(text||'').split(/\n/).map(x=>x.trim()).filter(Boolean),out=[];let cur=null;
  const val=(n,re,i)=>{let v=n.replace(re,'').replace(/^[|ㅣl!:：\s]+/,'').trim();if(!v&&L[i+1])v=L[i+1].replace(/\s+/g,'').replace(/^[|ㅣl!:：]+/,'');return v};
  L.forEach((ln,i)=>{const n=ln.replace(/\s+/g,'');
   if(/^제품명/.test(n)){cur={name:val(n,/^제품명/,i)};out.push(cur);return}if(!cur)return;
   if(/^약효분류/.test(n))cur.cls=val(n,/^약효분류/,i);
   else if(/^성분명/.test(n))cur.ing=ln.replace(/^성\s*분\s*명/,'').replace(/^[|ㅣl!:\s]+/,'').trim();
   else if(/^단위/.test(n))cur.u=val(n,/^단위/,i);
   else if(/^[1lI|!]?회투약량/.test(n))cur.amt=(val(n,/^[1lI|!]?회투약량/,i).match(/\d+(?:\.\d+)?/)||[''])[0];
   else if(/^[1lI|!]?일투여횟수/.test(n))cur.per=(val(n,/^[1lI|!]?일투여횟수/,i).match(/\d+/)||[''])[0];
   else if(/^총투약일수/.test(n))cur.days=(val(n,/^총투약일수/,i).match(/\d+/)||[''])[0]});
  return out.filter(x=>x.name&&/[가-힣]/.test(x.name)).map(x=>{
   const name=x.name.replace(/[|ㅣ]/g,'').replace(/\d+(?:\.\d+)?(?:밀리그램|그램|mg|g)$/i,'').trim()||x.name,all=`${x.cls||''} ${x.ing||''} ${name}`;
   let cat='etc',sub='',drug='';
   let sym='';if(/균|항생|세팔로|페니실린|마크롤|cillin|cef|mycin|amoxi/i.test(all)){cat='cold';sub='abx'}
   else if(/해열|진통|소염|acetaminophen|ibuprofen|아세트아미노펜|이부프로펜/i.test(all))cat='fever';
   else if(/진해|거담|호흡|기침|가래|acetylcysteine|ambroxol|tulobuterol|pseudoephedrine/i.test(all)){cat='cold';sub='symptom';sym='cough'}
   else if(/알레르기|히스타민|콧물|비염|montelukast|cetirizine/i.test(all)){cat='cold';sub='symptom';sym='allergy'}
   else if(cat==='etc'){cat='cold';sub='symptom';sym='etc'}
   if(/dexibuprofen|덱시부/i.test(all))drug='dexi';else if(/ibuprofen|이부프로펜/i.test(all))drug='ibu';else if(/acetaminophen|아세트아미노펜/i.test(all))drug='apap';
   const u=x.u||'',route=/mL|ml|병|시럽/.test(u+name)?'물약':/정|캡슐/.test(u)?'알약':/포|산/.test(u)?'가루약':/매|패취|패치/.test(u+name)?'패치':'기타';
   const unit=route==='물약'?'mL':/캡슐/.test(u)?'캡슐':route==='알약'?'정':route==='가루약'?'포':(u.replace(/^\d+/,'')||'');
   const amt=x.amt?String(+(+x.amt).toFixed(2)):'';
   return {name,cat,sub,sym,drug,route,amt,unit,per:x.per?+x.per:'',days:x.days?+x.days:'',ing:x.ing||''}})};
 $('mdImpFile').onchange=async e=>{const f=e.target.files&&e.target.files[0];e.target.value='';if(!f)return;
  const m=document.querySelector('.md-my-sheet [data-my-msg]'),say=t=>{if(m)m.textContent=t;else toast(t)};
  say('캡처를 읽는 중이에요… 처음에는 1분쯤 걸릴 수 있어요.');let w=null;
  try{await loadOcr();const bmp=await loadBmp(f);w=await Tesseract.createWorker('kor',1);await w.setParameters({tessedit_pageseg_mode:'6'});
   const text=((await w.recognize(bw(bmp,0,2400,0,0,1,1))).data.text)||'';await w.terminate();w=null;
   let r=famParseHira(text);if(!r.length)r=(famScanParse([text])||[]).filter(x=>x.name).map(x=>({name:x.name,cat:x.cat,sub:x.sub,drug:x.drug,route:x.rt||x.form||'',amt:x.dose&&x.dose.amt||'',unit:x.dose&&x.dose.amt?(/mL|ml|cc/.test(x.dose.unit)?'mL':x.dose.unit):''}));if(!r.length){say('약 이름을 찾지 못했어요. 약 이름이 잘 보이게 다시 찍어 주세요.');return}
   myUpsert(r);say(`약 ${r.length}개를 내 약에 저장했어요.`);drawMySheet()}
  catch(err){try{w&&await w.terminate()}catch(_){}say(err&&err.message==='load'?'글자 인식 기능을 불러오지 못했어요. 인터넷 연결을 확인해 주세요.':'캡처를 읽지 못했어요. 다른 사진으로 다시 시도해 주세요.')}};
 /* 내 약 시트 */
 let myW=null,myF=null;
 function drawMySheet(){if(!myW)return;const a=myList(),list=myW.querySelector('[data-my-list]');
  list.innerHTML=a.length?a.map(x=>`<div class="cp-row md-my-row"><label class="md-my-ck"><input type="checkbox" data-my-ck="${esc(x.id)}"></label><span class="cp-main">${esc(x.name)}<small>${esc(myDesc(x))}</small></span><span class="md-my-acts"><button type="button" class="fam-act" data-my-edit="${esc(x.id)}">수정</button><button type="button" class="fam-act" data-my-use="${esc(x.id)}">사용</button></span></div>`).join(''):'<div class="cp-empty">등록한 약이 아직 없어요.</div>';
  const fm=myW.querySelector('[data-my-form]');fm.hidden=!myF;if(myF){chips(fm.querySelector('[data-my-cat]'),MYCAT,myF.cat,k=>{myF.cat=k;if(k==='fever')myF.rt='물약';drawMySheet()});const sw=fm.querySelector('[data-my-symw]');sw.hidden=myF.cat!=='symptom';chips(fm.querySelector('[data-my-sym]'),MYSYM,myF.sym||'cough',k=>{myF.sym=k;drawMySheet()});chips(fm.querySelector('[data-my-rt]'),MYRT.map(k=>({k,n:k})),myF.rt,k=>{myF.rt=k;drawMySheet()});fm.querySelector('[data-my-unit]').textContent='1회 용량'+(RTU[myF.rt]?` (${RTU[myF.rt]})`:'')}}
 function openMySheet(){if(myW)myW.remove();myF=null;myW=document.createElement('div');myW.className='fvc-wrap md-my-sheet';
  myW.innerHTML=`<div class="fvc-card" role="dialog"><div class="fvc-title">💊 내 약</div><div class="md-my-top"><button type="button" class="btn" id="mdMyImp">캡처로 등록</button><button type="button" class="btn" id="mdMyAdd">직접 등록</button></div><div class="md-hint">${MYHINT}</div><div class="md-hint" data-my-msg></div>
  <div data-my-form hidden><label class="muted">약 이름</label><input class="field" data-my-name maxlength="30" placeholder="예: 세브론에이시럽"><label class="muted">분류</label><div class="cp-chips" data-my-cat></div><div data-my-symw hidden><label class="muted">증상약 종류</label><div class="cp-chips" data-my-sym></div></div><label class="muted">약 형태</label><div class="cp-chips" data-my-rt></div><label class="muted" data-my-unit>1회 용량</label><input class="field" data-my-amt inputmode="decimal" placeholder="예: 5 (선택)"><div class="fvc-act"><button type="button" class="fam-act" data-my-fno>취소</button><button type="button" class="fam-act" data-my-fok>저장</button></div></div>
  <div class="cp-check-h">등록한 약</div><div data-my-list class="md-my-list"></div><div class="fvc-act"><button type="button" class="fam-act" data-my-delsel>삭제</button><button type="button" class="fam-act" data-my-close>닫기</button></div></div>`;
  document.body.append(myW);drawMySheet();
  myW.onclick=e=>{const t=e.target;if(t===myW||t.closest('[data-my-close]')){myW.remove();myW=null;return}
   if(t.closest('#mdMyImp')){famPick($('mdImpFile'));return}
   if(t.closest('#mdMyAdd')){myF={cat:'fever',rt:'물약'};drawMySheet();myW.querySelector('[data-my-name]').value='';myW.querySelector('[data-my-amt]').value='';myW.querySelector('[data-my-name]').focus();return}
   if(t.closest('[data-my-fno]')){myF=null;drawMySheet();return}
   if(t.closest('[data-my-fok]')){const name=myW.querySelector('[data-my-name]').value.trim();if(!name){toast('약 이름을 입력해 주세요.');return}
    const c=myF.cat,g0=(famScanParse([name])||[]).find(r=>!r.my&&r.drug),v={name,cat:c==='fever'?'fever':'cold',sub:c==='fever'?'':c,sym:c==='symptom'?(myF.sym||'cough'):'',drug:g0?g0.drug:'',route:myF.rt,amt:myW.querySelector('[data-my-amt]').value.replace(/[^\d.]/g,''),unit:RTU[myF.rt]||''};
    if(myF.id){const a=myList(),x=a.find(y=>y.id===myF.id);if(x){Object.assign(x,v);mySave(a)}}else myUpsert([v]);
    myF=null;drawMySheet();toast(`${name}을(를) 저장했어요`);return}
   const ed=t.closest('[data-my-edit]');if(ed){const x=myList().find(y=>y.id===ed.dataset.myEdit);if(!x)return;myF={id:x.id,cat:myCatK(x),sym:x.sym||(x.cat==='etc'?'etc':'cough'),rt:x.route||'기타'};drawMySheet();const ni=myW.querySelector('[data-my-name]');ni.value=x.name;myW.querySelector('[data-my-amt]').value=x.amt||'';ni.focus();return}
   const u=t.closest('[data-my-use]');if(u){myW.remove();myW=null;myUse(u.dataset.myUse);return}
   if(t.closest('[data-my-delsel]')){const ids=[...myW.querySelectorAll('[data-my-ck]:checked')].map(c=>c.dataset.myCk);if(!ids.length){toast('삭제할 약을 선택해 주세요.');return}if(!confirm(`선택한 약 ${ids.length}개를 삭제할까요?`))return;mySave(myList().filter(y=>!ids.includes(y.id)));drawMySheet()}};
 }
 $('mdMyBtn').onclick=openMySheet;
 /* ===== 복약 알람 (n일 동안 하루 n번) : 알람 팝업 + 오늘 할 일 자동 등록 ===== */
 const PT={1:['08:00'],2:['08:00','19:00'],3:['08:00','13:00','19:00'],4:['08:00','12:00','16:00','20:00'],5:['07:00','10:00','13:00','16:00','19:00']};
 const plans=()=>read('medPlans',[]),savePlans=a=>save('medPlans',a);
 const addD=(ymd,n)=>{const [y,m,d]=ymd.split('-').map(Number),x=new Date(y,m-1,d+n);return `${x.getFullYear()}-${pad(x.getMonth()+1)}-${pad(x.getDate())}`};
 setTimeout(()=>{window.famPlanOn=planOn},0);const WD=['일','월','화','수','목','금','토'],planEnd=p=>p.end!==undefined?(p.end||'9999-12-31'):addD(p.start,(p.days||1)-1),planOn=(p,t)=>t>=p.start&&t<=planEnd(p)&&(!p.wd||!p.wd.length||p.wd.includes(new Date(t+'T12:00:00').getDay())),planRep=p=>(p.wd&&p.wd.length===6?WD.filter((x,i)=>!p.wd.includes(i)).join('')+' 제외 매일':p.wd&&p.wd.length?p.wd.slice().sort((a,b)=>((a+6)%7)-((b+6)%7)).map(i=>WD[i]).join('·'):'매일'),planPer=p=>`${p.start.slice(5).replace('-','.')} ~ ${planEnd(p)==='9999-12-31'?'계속':planEnd(p).slice(5).replace('-','.')}`;
 const alarmOn=()=>!(typeof familyProfile!=='undefined'&&familyProfile.hidden&&familyProfile.hidden.medalarm);
 function renderHomeMed(){try{const box=$('homeMedPanel'),h=$('homeMedList');if(!box||!h)return;const t=today(),rows=[];
  if(alarmOn())plans().forEach(p=>{if(planOn(p,t))p.times.forEach((tm,i)=>rows.push({p,i,tm,on:!!(p.done&&p.done[t+'_'+i])}))});
  box.hidden=!rows.length;const ps=[...new Set(rows.map(r=>r.p))];
  h.innerHTML=ps.map(p=>{const rs=rows.filter(r=>r.p===p),dn=rs.filter(r=>r.on).length,route=p.route||read('meds',[]).filter(x=>x&&x.child===p.kid&&x.name===p.name&&x.route).sort((a,b)=>(b.date||'').localeCompare(a.date||'')||(b.time||'').localeCompare(a.time||''))[0]?.route||'';return `<div class="hm-plan"><div class="hm-ph"><b>${esc(kidName(p.kid))}</b><span class="hm-meta"> · <span>${p.name?esc(p.name):''}${p.dose?' · '+esc(p.dose):''}${route?' · '+esc(route):''}</span></span><div class="hm-pd">${planPer(p)} · ${planRep(p)} · 오늘 ${rs.length}회 중 ${dn}회</div></div><div class="hm-times">${rs.map(r=>`<label class="item ${r.on?'done':''}"><input type="checkbox" data-hmed="${esc(p.id)}|${r.i}" ${r.on?'checked':''}><span>${esc(fmtT(r.tm))}</span></label>`).join('')}</div></div>`}).join('')}catch(e){}}
 function setDone(id,i,v){const a=plans(),p=a.find(x=>x.id===id);if(!p)return;p.done=p.done||{};const k=today()+'_'+i;if(v)p.done[k]=1;else delete p.done[k];savePlans(a);renderHomeMed()}
 if($('homeMedList'))$('homeMedList').onchange=e=>{const c=e.target.closest('[data-hmed]');if(!c)return;const [id,i]=c.dataset.hmed.split('|');setDone(id,+i,c.checked)};
 function syncPlanTasks(){try{
  const t=today(),ps=plans();let a=read('tasks',[]);
  const keep=a.filter(x=>!x.plan);if(keep.length!==a.length){save('tasks',keep);try{window.renderHomeTasks&&window.renderHomeTasks();typeof renderTasks==='function'&&renderTasks()}catch(e){}}
  const live=ps.filter(p=>t<=planEnd(p));if(live.length!==ps.length)savePlans(live);
  renderPlans();renderHomeMed()}catch(e){}}
 function renderPlans(){const h=$('mdPlans');if(!h)return;const t=today(),ps=plans().filter(p=>p.kid!=='mom'&&p.kid!=='dad');
  h.innerHTML='<div class="md-plans-h"><svg class="md-ph-ic" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#8b6fc9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z" fill="#fdf0c8"/><path d="M10 21h4"/></svg>복약 알림</div><div class="md-hint">복약 알람을 설정하면 다음 투약 시간에 알려줘요.</div>'+(ps.length?ps.map(p=>{return `<div class="md-plan"><div><b>${esc(kidName(p.kid))}</b>${p.name?' · '+esc(p.name):''}${p.dose?' · '+esc(p.dose):''}<div class="md-hint">${p.times.map(fmtT).join(', ')} · ${planRep(p)} 하루 ${p.times.length}회 · ${planPer(p)}</div></div><button type="button" class="fam-act" data-plan-del="${esc(p.id)}">삭제</button></div>`}).join(''):'<div class="cp-empty">설정한 복약 알림이 없어요.</div>')}
 function planSheet(pref){pref=pref||{};
  let kid=ensureKid(pref.kid||window.__pmWho||st.mdKid,'meds'),per=Math.min(5,Math.max(1,pref.per||3)),route=WAYS[pref.route]?pref.route:'물약';
  const w=document.createElement('div');w.className='fvc-wrap';
  let wd=[],endV=pref.days?addD(today(),pref.days-1):'';
  w.innerHTML=`<div class="fvc-card md-pl-card" role="dialog"><div class="fvc-title">복약 알람 만들기</div><div class="cp-chips" data-pk></div><label class="muted">약 이름 (선택)</label><input class="field" data-pn maxlength="24" value="${esc(pref.name||'')}"><label class="muted">1회 용량 (선택)</label><input class="field" data-pdose maxlength="16" placeholder="예: 5mL, 1정" value="${esc(pref.dose||'')}"><label class="muted">하루 몇 번</label><div class="cp-chips" data-pc></div><label class="muted">투여 방법</label><div class="cp-chips md-way" data-proute></div><label class="muted">반복</label><div class="cp-chips" data-pw></div><div class="md-pl-end"><input class="field" data-pe value="${endV}"><button type="button" class="btn md-pl-clr" data-pclr>종료일 없음</button></div><div class="md-hint">요일을 고르지 않으면 매일, 종료일이 없으면 계속 알려줘요.</div><label class="muted">알람 시간</label><div data-pt class="md-plan-times"></div><div class="fvc-act"><button type="button" class="fam-act" data-no>취소</button><button type="button" class="fam-act" data-ok>저장</button></div></div>`;
  document.body.append(w);try{FamilyPickers.date({input:w.querySelector('[data-pe]'),label:'종료일 선택'})}catch(e){}
  const drawW=()=>mchips(w.querySelector('[data-pw]'),[1,2,3,4,5,6,0].map(i=>({k:String(i),n:WD[i]})),wd.map(String),a=>{wd=a.map(Number);drawW()});drawW();
  w.querySelector('[data-pclr]').onclick=()=>{w.querySelector('[data-pe]').value=''};
  const times=()=>[...w.querySelectorAll('[data-pt] input')].map(i=>i.value);
  const drawT=old=>{const d=PT[per];w.querySelector('[data-pt]').innerHTML=d.map((x,i)=>`<input class="field" value="${old&&old[i]&&old.length===per?old[i]:x}">`).join('');w.querySelectorAll('[data-pt] input').forEach(i=>timeAttach(i))};
  const drawC=()=>{chips(w.querySelector('[data-pk]'),(kid==='mom'||kid==='dad')?[{k:'mom',n:'엄마'},{k:'dad',n:'아빠'}]:vk('meds'),kid,x=>{kid=x;drawC()});chips(w.querySelector('[data-pc]'),[1,2,3,4,5].map(n=>({k:String(n),n:n+'회'})),String(per),x=>{per=+x;drawC();drawT()});chips(w.querySelector('[data-proute]'),Object.entries(WAYS).map(([x,v])=>({k:x,n:x,i:v.i})),route,x=>{route=x;drawC()})};
  drawC();drawT();
  w.querySelector('[data-no]').onclick=()=>w.remove();w.onclick=e=>{if(e.target===w)w.remove()};
  w.querySelector('[data-ok]').onclick=()=>{
   const end=(w.querySelector('[data-pe]').value||'').trim(),tm=times().map(x=>/^\d\d:\d\d$/.test(x)?x:null);
   if(end&&end<today()){toast('종료일은 오늘 이후로 골라 주세요');return}
   if(tm.some(x=>!x)){toast('알람 시간을 모두 입력해 주세요');return}
   const a=plans();a.push({id:'pl'+Date.now(),kid,name:w.querySelector('[data-pn]').value.trim(),dose:w.querySelector('[data-pdose]').value.trim(),route,times:tm.slice().sort(),start:today(),end,wd});savePlans(a);w.remove();
   try{window.Notification&&Notification.permission==='default'&&Notification.requestPermission()}catch(e){}
   syncPlanTasks();toast(`${kidName(kid)} 복약 알람을 만들었어요`)};
 }
 function beep(){try{const A=new (window.AudioContext||window.webkitAudioContext)(),o=A.createOscillator(),g=A.createGain();o.connect(g);g.connect(A.destination);o.frequency.value=880;g.gain.value=.15;o.start();setTimeout(()=>{o.stop();A.close()},500)}catch(e){}}
 function ring(p,i,key){
  const route=WAYS[p.route]?p.route:'물약',oral=['알약','가루약','물약'].includes(route),phrases={'물약':'약 먹을 시간이에요','가루약':'약 먹을 시간이에요','알약':'약 먹을 시간이에요','주사':'주사 맞을 시간이에요','수액':'수액 맞을 시간이에요','좌약':'좌약 넣을 시간이에요','패치':'패치 붙일 시간이에요'},msg=`${kidName(p.kid)} ${phrases[route]||phrases['물약']}`,ico=(oral?WAYS['알약'].i:WAYS[route].i).replace('<svg ','<svg width="28" height="28" ');
  try{navigator.vibrate&&navigator.vibrate([300,150,300])}catch(e){}beep();
  try{window.Notification&&Notification.permission==='granted'&&new Notification(msg,{body:`${fmtT(p.times[i])}${p.name?' · '+p.name:''}`,tag:key})}catch(e){}
  const w=document.createElement('div');w.className='fvc-wrap';
  w.innerHTML=`<div class="fvc-card" role="alertdialog"><div class="fvc-ico">${ico}</div><div class="fvc-title">${esc(msg)}</div><p>${esc(fmtT(p.times[i]))}${p.name?' · '+esc(p.name):''}${p.dose?' · '+esc(p.dose):''}</p><div class="fvc-act"><button type="button" class="fb-secondary" data-later>10분 뒤</button><button type="button" class="fb-primary" data-ok>완료</button></div></div>`;
  document.body.append(w);
  w.querySelector('[data-ok]').onclick=()=>{w.remove();setDone(p.id,i,true);if(p.kid==='mom'||p.kid==='dad'){try{window.famPmRender&&famPmRender()}catch(e){}toast('먹었어요로 체크했어요');return}const d=new Date(),a=read('meds',[]);a.push({id:Date.now().toString(36),child:p.kid,date:today(),time:`${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`,cls:'custom:'+(p.name||'약'),drug:'custom',name:p.name||'약',ml:0,unit:'',dose:p.dose||'',conc:0,mg:0,weight:0,route,cat:'cold',sub:route==='주사'?'inj':'symptom',per:'',days:'',done:false,plan:p.id});save('meds',a);try{if(!$('meds').classList.contains('hidden'))renderMeds()}catch(e){}toast('투약 기록에 저장했어요')};
  w.querySelector('[data-later]').onclick=()=>{w.remove();const a=plans(),q=a.find(y=>y.id===p.id);if(q){q.fired=q.fired||{};delete q.fired[key];q.snooze=q.snooze||{};q.snooze[key]=Date.now()+600000;savePlans(a)}};
 }
 function planTick(){try{
  if(!alarmOn())return;
  const t=today(),d=new Date(),mn=d.getHours()*60+d.getMinutes(),ps=plans();let ch=false;
  ps.forEach(p=>{if(!planOn(p,t))return;p.fired=p.fired||{};p.times.forEach((tm,i)=>{const key=t+'_'+i;if(p.fired[key])return;
   const sn=p.snooze&&p.snooze[key];const [h,m]=tm.split(':').map(Number),at=h*60+m;
   if(sn){if(Date.now()<sn)return;delete p.snooze[key]}else if(mn<at)return;
   p.fired[key]=1;ch=true;if(!sn&&mn-at>5)return; /* 5분 넘게 지난 알람은 앱을 열 때 한꺼번에 울리지 않음 (폰 알람이 이미 울렸어요) */
   if(p.done&&p.done[key])return;ring(p,i,key)})});
  if(ch)savePlans(ps)}catch(e){}}
 $('mdPlans').onclick=e=>{const d=e.target.closest('[data-plan-del]');if(d){savePlans(plans().filter(x=>x.id!==d.dataset.planDel));syncPlanTasks()}};
 $('mdPlanBtn').onclick=()=>planSheet();
 const os2=window.show;if(typeof os2==='function')window.show=function(t){const was=t==='meds'&&$('meds')&&$('meds').classList.contains('hidden');const r=os2.apply(this,arguments);if(was&&st.mdMode!=='write'){st.mdMode='write';try{renderMeds()}catch(e){}}return r};
 window.famPlanSheet=planSheet;window.famPlanSync=syncPlanTasks;window.famHomeMed=renderHomeMed;
 syncPlanTasks();planTick();setInterval(()=>{syncPlanTasks();planTick()},20000);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden){syncPlanTasks();planTick()}});


 /* ===== 가계부 ===== */
 const KINDS={out:'지출',in:'수입',sav:'저축'};
 const LG1='<svg class="lg-ic" viewBox="0 0 24 24" fill="none" stroke="#8b6fc9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">',LGK={out:LG1+'<circle cx="12" cy="12" r="9" fill="#fbe4ee"/><path d="M8.5 15.5l7-7M10 8.5h5.5V14"/></svg>',in:LG1+'<circle cx="12" cy="12" r="9" fill="#e7dcf8"/><path d="M15.5 8.5l-7 7M8.5 10v5.5H14"/></svg>',sav:LG1+'<circle cx="12" cy="12" r="9" fill="#fff3c9"/><path d="M12 7.5v9M9.5 10a2.5 2 0 012.5-1.5 2.5 2 0 010 4 2.5 2 0 000 4 2.5 2 0 002.5-1.5" stroke-width="1.6"/></svg>'};
 const defCats=()=>({out:{main:['식비','육아','생활','교통','의료','기타'],sub:{식비:['외식','장보기','간식'],육아:['기저귀·분유','병원','교육'],생활:['공과금','통신'],교통:['대중교통','주유']}},in:{main:['급여','용돈','기타'],sub:{}},sav:{main:['예금','적금','투자'],sub:{}}});
 const cats=()=>{const c0=read('ledgerCats',null),c=c0&&c0.out?c0:defCats();/* 지출 대분류 '고정지출'은 항상 있음 (지우거나 이름을 바꿀 수 없음) */c.out.main=c.out.main||[];c.out.sub=c.out.sub||{};if(!c.out.main.includes('고정지출'))c.out.main.push('고정지출');c.out.sub['고정지출']=c.out.sub['고정지출']||[];return c};
 const won=n=>Number(n).toLocaleString('ko-KR')+'원';
 const ledgerRows=()=>read('ledger',[]).map(x=>({...x,kind:x.kind||'out'}));
 function renderLedger(){
  try{fxAuto()}catch(e){console.error(e)}
  if(!st.__lgInit){st.__lgInit=1;st.lgMonth=lgCurP();setTimeout(()=>{try{lghMonthlyAsk()}catch(e){}},700)}
  if(st.lgView==='hist')st.lgView='stat'; /* 내역+통계 합침 */
  const [y,m]=st.lgMonth.split('-');$('lgMonth').innerHTML=`${y}년 ${Number(m)}월${lgRange(st.lgMonth)?`<small class="lgh-prange">${lgRange(st.lgMonth)}</small>`:''}`;$('lgPrev').parentElement.style.display=(st.lgView==='in'||st.lgView==='home')?'none':'';
  const monthNav=$('lgMonth').closest('.cal-head.cp-month');
  const tabsLine=$('lgTabs').parentElement;
  tabsLine.parentElement.insertBefore(monthNav,tabsLine);
  if($('lgStats').nextElementSibling!==$('lgHist'))$('lgStats').after($('lgHist'));
  chips($('lgTabs'),[{k:'home',n:'',i:LGH_HOME},{k:'in',n:'입력',i:LGI.in},{k:'stat',n:'내역·통계',i:LGI.stat},{k:'bud',n:'예산',i:LGI.bud}],st.lgView,k=>{st.lgView=k;if(k==='home')st.lghSub='';renderLedger()});{const hb=$('lgTabs').querySelector('[data-k="home"]');if(hb){hb.setAttribute('aria-label','가계부 홈');hb.classList.add('lgh-tab')}}const lt=document.querySelector('#ledger .lg-top');if(lt)lt.style.display=st.lgView==='in'?'':'none';{let tr=document.getElementById('lghTopR');if(!tr&&lt){lt.insertAdjacentHTML('afterend','<div class="lgh-top-r" id="lghTopR"></div>');tr=document.getElementById('lghTopR');tr.onclick=e=>{const b=e.target.closest('[data-lgh-top]');if(!b)return;if(b.dataset.lghTop==='set')return lghSettings();window.lghOpen('settle')}}if(tr){tr.style.display=st.lgView==='in'?'none':'';tr.innerHTML=`${st.lgView==='home'?`<button type="button" class="cp-chip" data-lgh-top="settle">${LGH_IC.st}1/N 정산</button>`:''}<button type="button" class="cp-chip lgh-gear" data-lgh-top="set" aria-label="가계부 설정">${LGH_IC.gear}</button>`}}
  if($('lgCalcDock'))$('lgCalcDock').hidden=st.lgView!=='in'; /* 통계에는 계산기 없음 */
  $('lgHome').hidden=st.lgView!=='home';$('lgInput').hidden=st.lgView!=='in';$('lgHist').hidden=true;$('lgStats').hidden=st.lgView!=='stat';$('lgBudget').hidden=st.lgView!=='bud';
  if(st.lgView==='home')return lgHome();if(st.lgView==='in')return lgInput();if(st.lgView==='bud')return lgBud();lgStat();
 }
 /* ===== 한 달 시작일 (예: 25일이면 11/25~12/24가 12월) ===== */
 const lgSD=()=>Math.min(28,Math.max(1,+read('ledgerStartDay',1)||1));
 const lgYmd=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
 function lgPS(ym){const sd=lgSD();if(sd===1)return ym+'-01';const p=ymAdd(ym,-1),dim=new Date(+p.slice(0,4),+p.slice(5),0).getDate();return `${p}-${String(Math.min(sd,dim)).padStart(2,'0')}`}
 function lgPE(ym){const d=new Date(lgPS(ymAdd(ym,1))+'T12:00');d.setDate(d.getDate()-1);return lgYmd(d)}
 function lgPDays(ym){const o=[],d=new Date(lgPS(ym)+'T12:00'),e=lgPE(ym);while(lgYmd(d)<=e){o.push(lgYmd(d));d.setDate(d.getDate()+1)}return o}
 function lgPeriodOf(ds){const sd=lgSD(),ym=ds.slice(0,7);return sd>1&&+ds.slice(8,10)>=sd?ymAdd(ym,1):ym}
 const lgCurP=()=>lgPeriodOf(today());
 const lgRange=ym=>lgSD()>1?`${+lgPS(ym).slice(5,7)}.${+lgPS(ym).slice(8)} ~ ${+lgPE(ym).slice(5,7)}.${+lgPE(ym).slice(8)}`:'';
 /* ===== 공용: 팝업 창 (가족앱 기본 창 모양 그대로) ===== */
 const lghUid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
 function lghSheet(){const w=document.createElement('div');w.className='fvc-wrap lg-fx-wrap lgh-sheet';document.body.append(w);
  const vv=window.visualViewport,fit=()=>{if(!vv)return;w.style.height=vv.height+'px';w.style.top=vv.offsetTop+'px';w.classList.toggle('kb',vv.height<window.innerHeight*0.8)};if(vv){vv.addEventListener('resize',fit);vv.addEventListener('scroll',fit);fit()}
  w.addEventListener('focusin',e=>{if(e.target.matches('input'))setTimeout(()=>e.target.scrollIntoView({block:'center',behavior:'smooth'}),250)});
  w.paint=(title,body,acts)=>{w.innerHTML=`<div class="fvc-card lg-fx-card" role="dialog" aria-label="${esc(title)}"><div class="fvc-title">${title}</div>${body}${acts?`<div class="fvc-act">${acts}</div>`:''}</div>`};
  w.close=()=>{if(vv){vv.removeEventListener('resize',fit);vv.removeEventListener('scroll',fit)}w.remove()};return w}
 const lghFmt=v=>{const n=num(String(v).replace(/[^\d]/g,''));return n?n.toLocaleString('ko-KR'):''};
 document.addEventListener('input',e=>{if(e.target.matches('.lgh-num')){e.target.value=lghFmt(e.target.value)}});
 const lghCopy=txt=>{const ok=()=>toast('복사했어요. 카톡에 붙여 넣어 주세요');if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(ok).catch(()=>fb());else fb();function fb(){const ta=document.createElement('textarea');ta.value=txt;document.body.append(ta);ta.select();try{document.execCommand('copy');ok()}catch(e){toast('복사하지 못했어요')}ta.remove()}};
 const lghAccts=()=>read('ledgerAccounts',[])||[];
 const lghBack=t=>`<div class="lgh-sub-h"><button type="button" class="cp-chip" data-lgh-back>${LGH_HOME}홈</button><b>${t}</b></div>`;
 const lghTotals=rows=>{const v=rows.filter(x=>x.kind==='out'&&x.pay==='voucher').reduce((s,x)=>s+num(x.amount),0),f=k=>rows.filter(x=>x.kind===k&&!(k==='out'&&x.pay==='voucher')).reduce((s,x)=>s+num(x.amount),0);return{inc:f('in'),out:f('out'),sav:f('sav'),vou:v}};
 const lghRowsP=ym=>{const a=lgPS(ym),b=lgPE(ym);return ledgerRows().filter(x=>(x.date||'')>=a&&(x.date||'')<=b)};

 /* ===== 1/N 정산 ===== */
 function lghSettleText(s){const c=lghSettleCalc(s),ps=s.people,acc=lghAccts().find(a=>a.forSettle)||lghAccts()[0];
  let t=`[${s.name} 정산] ${+s.date.slice(5,7)}.${+s.date.slice(8)}\n총 ${won(c.total)} / ${ps.length}명${s.mode==='custom'?'':` · 1인 ${won(c.shares[0])}`}\n`;
  if(ps.filter(p=>num(p.paid)).length>1)t+=`\n낸 돈: ${ps.filter(p=>num(p.paid)).map(p=>`${p.name} ${won(num(p.paid))}`).join(', ')}\n`;
  if(s.mode==='custom')t+=`\n각자 몫: ${ps.map((p,i)=>`${p.name} ${won(c.shares[i])}`).join(', ')}\n`;
  t+='\n보낼 돈\n'+(c.tf.length?c.tf.map(f=>`· ${ps[f.from].name} → ${ps[f.to].name} ${won(f.amt)}${f.done?' (완료)':''}`).join('\n'):'· 보낼 돈 없음');
  if(acc&&c.tf.some(f=>f.to===0))t+=`\n\n${[acc.bank,acc.num].filter(Boolean).join(' ')}${acc.holder?' ('+acc.holder+')':''}`;return t.trim()}
 function lghSyncSettle(s){const a=read('ledger',[]).filter(x=>x.settle!==s.id);if(s.recordMine){const mine=lghSettleCalc(s).shares[0];if(mine>0)a.push({id:'st'+lghUid(),date:s.date,kind:'out',main:s.main||'식비',sub:'',pay:'card',item:s.name+' (1/N)',amount:String(mine),settle:s.id})}save('ledger',a)}
 function lghSettlePage(){const all=lghSettles(),done=!!st.lghStDone,list=all.filter(s=>!!s.closed===done).sort((a,b)=>b.date.localeCompare(a.date));let rcv=0,giv=0;all.filter(s=>!s.closed).forEach(s=>lghSettleCalc(s).tf.forEach(f=>{if(f.done)return;if(f.to===0)rcv+=f.amt;if(f.from===0)giv+=f.amt}));
  return `${lghBack('1/N 정산하기')}<div class="cp-summary st-sum"><span>받을 돈 <b class="lg-in">${won(rcv)}</b></span><span>보낼 돈 <b class="lg-out">${won(giv)}</b></span><span>진행 중 <b>${all.filter(s=>!s.closed).length}건</b></span><span>완료 <b>${all.filter(s=>s.closed).length}건</b></span></div>
  <div class="lgh-bar2"><div class="cp-chips"><button type="button" class="cp-chip${!done?' on':''}" data-st-tab="0">진행 중</button><button type="button" class="cp-chip${done?' on':''}" data-st-tab="1">끝난 정산</button></div><button type="button" class="btn" data-pal="lav" data-st-new>＋ 새 정산</button></div>
  ${list.length?list.map(s=>{const c=lghSettleCalc(s),ps=s.people,me=c.bal[0],open=st.lghStOpen===s.id;return `<div class="lgh-box lgh-item${open?' open':''}" data-sid="${esc(s.id)}"><div class="lgh-ih" data-st-toggle><div><b>${esc(s.name)}</b><small>${+s.date.slice(5,7)}.${+s.date.slice(8)}${s.place?' · '+esc(s.place):''} · ${ps.length}명 · ${s.mode==='custom'?'금액 지정':'1/N'}</small></div><div class="lgh-ir"><b>${won(c.total)}</b><small class="${me>0?'lg-in':me<0?'lg-out':''}">${me>0?'받을 '+won(me):me<0?'보낼 '+won(-me):'정산 끝'}</small></div></div>
   ${open?`<div class="lgh-idet">${ps.map((p,i)=>`<div class="lgh-r"><span class="lgh-av${i?'':' me'}">${esc((p.name||'?').slice(0,1))}</span><span class="lgh-n">${esc(p.name)} <small>낸 돈 ${won(num(p.paid))} · 몫 ${won(c.shares[i])}</small></span><b class="${c.bal[i]>0?'lg-in':c.bal[i]<0?'lg-out':''}">${c.bal[i]>0?'받을 '+won(c.bal[i]):c.bal[i]<0?'보낼 '+won(-c.bal[i]):'끝'}</b></div>`).join('')}
    <div class="lgh-sub-t">보낼 돈 <small>보냈으면 체크</small></div>${c.tf.length?c.tf.map(f=>`<div class="lgh-r lgh-tf${f.done?' done':''}"><span class="lgh-n">${esc(ps[f.from].name)} → ${esc(ps[f.to].name)}</span><b>${won(f.amt)}</b><button type="button" class="cp-chip lgh-ck${f.done?' on':''}" data-tf="${f.key}">${f.done?'보냄':'보내기 전'}</button></div>`).join(''):'<div class="lgh-t">보낼 돈이 없어요</div>'}
    <div class="lgh-r lgh-tg"><span class="lgh-n">내 몫 ${won(c.shares[0])}을 가계부 지출로 기록</span><button type="button" class="cp-chip${s.recordMine?' on':''}" data-st-rec>${s.recordMine?'기록 중':'기록 안 함'}</button></div>
    <div class="lgh-acts"><button type="button" class="btn" data-pal="pale" data-st-edit>수정</button><button type="button" class="btn" data-pal="lav" data-st-copy>정산 문구 복사</button><button type="button" class="btn" data-pal="pink" data-st-close>${s.closed?'다시 열기':'정산 끝'}</button></div></div>`:''}</div>`}).join(''):`<div class="cp-empty">${done?'완료한 정산이 없어요.':'＋ 새 정산을 눌러 시작해 보세요.'}</div>`}`}
 function lghSettleClick(e){const t=e.target;const tb=t.closest('[data-st-tab]');if(tb){st.lghStDone=tb.dataset.stTab==='1';return lgHome()}if(t.closest('[data-st-new]'))return lghSettleSheet();
  const card=t.closest('[data-sid]');if(!card)return false;const a=lghSettles(),s=a.find(x=>x.id===card.dataset.sid);if(!s)return;
  if(t.closest('[data-st-toggle]')){st.lghStOpen=st.lghStOpen===s.id?'':s.id;return lgHome()}
  const tf=t.closest('[data-tf]');if(tf){s.done=s.done||{};s.done[tf.dataset.tf]=!s.done[tf.dataset.tf];const c=lghSettleCalc(s);if(c.tf.length&&c.tf.every(f=>f.done)){s.closed=true;toast('모두 보냈어요. 정산 완료!')}save('ledgerSettles',a);return lgHome()}
  if(t.closest('[data-st-rec]')){s.recordMine=!s.recordMine;save('ledgerSettles',a);lghSyncSettle(s);toast(s.recordMine?'내 몫을 지출로 기록했어요':'지출 기록을 뺐어요');return lgHome()}
  if(t.closest('[data-st-copy]'))return lghCopy(lghSettleText(s));
  if(t.closest('[data-st-close]')){s.closed=!s.closed;save('ledgerSettles',a);return lgHome()}
  if(t.closest('[data-st-edit]'))return lghSettleSheet(s.id)}
 function lghSettleSheet(id){const a=lghSettles(),old=id&&a.find(x=>x.id===id),friends=read('ledgerFriends',[])||[];
  const s=old?JSON.parse(JSON.stringify(old)):{id:'s'+lghUid(),name:'',date:today(),place:'',mode:'equal',round:0,people:[{name:'나',paid:'',share:''},{name:'',paid:'',share:''}],recordMine:true,main:(cats().out.main.find(x=>x!=='고정지출')||'식비'),done:{}};
  const w=lghSheet();
  const keep=()=>{const g=q=>w.querySelector(q);if(!g('#lsName'))return;s.name=g('#lsName').value.trim();s.date=g('#lsDate').value||today();s.place=g('#lsPlace').value.trim();w.querySelectorAll('[data-pi]').forEach(r=>{const p=s.people[+r.dataset.pi];p.name=r.querySelector('[data-f="n"]').value.trim()||(+r.dataset.pi===0?'나':'');p.paid=String(num(r.querySelector('[data-f="p"]').value));const sh=r.querySelector('[data-f="s"]');if(sh)p.share=String(num(sh.value))})};
  const draw=()=>{const c=lghSettleCalc(s),M=cats().out.main.filter(x=>x!=='고정지출');
   w.paint(old?'정산 수정':'새 1/N 정산',`<div class="lgh-form">
    <div class="lg-fx-two"><div><label class="muted">모임 이름</label><input class="field" id="lsName" value="${esc(s.name)}" placeholder="예: 연말 모임"></div><div><label class="muted">날짜</label><input type="date" class="field" id="lsDate" value="${s.date}"></div></div>
    <label class="muted">장소 (선택)</label><input class="field" id="lsPlace" value="${esc(s.place||'')}" placeholder="예: 을지로">
    <label class="muted">나누는 방법</label><div class="cp-chips"><button type="button" class="cp-chip${s.mode==='equal'?' on':''}" data-mode="equal">똑같이 1/N</button><button type="button" class="cp-chip${s.mode==='custom'?' on':''}" data-mode="custom">사람마다 금액 지정</button></div>
    ${s.mode==='equal'?`<label class="muted">1인 금액 끝자리</label><div class="cp-chips">${[[0,'1원 단위'],[100,'100원'],[1000,'1,000원']].map(([v,n])=>`<button type="button" class="cp-chip${(s.round||0)===v?' on':''}" data-round="${v}">${n}</button>`).join('')}</div>`:''}
    <label class="muted">함께한 사람 · 각자 낸 돈${s.mode==='custom'?' · 각자 몫':''}</label>
    ${s.people.map((p,i)=>`<div class="lgh-pin" data-pi="${i}"><input class="field" data-f="n" value="${esc(p.name)}" placeholder="${i?'이름':'나'}" ${i===0?'readonly':''}><input class="field lgh-num" data-f="p" inputmode="numeric" value="${lghFmt(p.paid)}" placeholder="낸 돈">${s.mode==='custom'?`<input class="field lgh-num" data-f="s" inputmode="numeric" value="${lghFmt(p.share)}" placeholder="몫">`:`<span class="lgh-sh">${won(c.shares[i]||0)}</span>`}${i?`<button type="button" class="cp-chip lgh-x" data-rm="${i}" aria-label="빼기">✕</button>`:'<span></span>'}</div>`).join('')}
    <div class="cp-chips"><button type="button" class="cp-chip" data-add>＋ 사람 추가</button>${friends.filter(f=>!s.people.some(p=>p.name===f)).slice(0,6).map(f=>`<button type="button" class="cp-chip" data-fr="${esc(f)}">${esc(f)}</button>`).join('')}</div>
    <div class="cp-summary lgh-res">총 ${won(c.total)}${s.mode==='custom'?` · 몫 합계 ${won(c.shares.reduce((x,y)=>x+y,0))}`:` · 1인 ${won(c.shares[0]||0)}`}${c.tf.map(f=>`<div class="lgh-r"><span class="lgh-n">${esc(s.people[f.from].name||'?')} → ${esc(s.people[f.to].name||'?')}</span><b>${won(f.amt)}</b></div>`).join('')}</div>
    <div class="lgh-r lgh-tg"><span class="lgh-n">내 몫을 가계부 지출로 기록</span><button type="button" class="cp-chip${s.recordMine?' on':''}" data-rec>${s.recordMine?'기록':'안 함'}</button></div>
    ${s.recordMine?`<label class="muted">기록할 대분류</label><div class="cp-chips">${M.map(x=>`<button type="button" class="cp-chip${s.main===x?' on':''}" data-cm="${esc(x)}">${esc(x)}</button>`).join('')}</div>`:''}</div>`,
    `<button type="button" class="btn" data-pal="lav" data-ok>저장</button>${old?'<button type="button" class="btn" data-pal="pink" data-del>삭제</button>':''}<button type="button" class="btn" data-pal="pale" data-x>닫기</button>`)};
  draw();
  w.addEventListener('change',e=>{if(e.target.matches('.lgh-num')){keep();draw()}});
  w.onclick=e=>{const t=e.target;if(t===w||t.closest('[data-x]'))return w.close();keep();
   const md=t.closest('[data-mode]');if(md){s.mode=md.dataset.mode;if(s.mode==='custom'){const c=lghSettleCalc({...s,mode:'equal'});s.people.forEach((p,i)=>{if(!num(p.share))p.share=String(c.shares[i])})}return draw()}
   const rd=t.closest('[data-round]');if(rd){s.round=+rd.dataset.round;return draw()}
   if(t.closest('[data-add]')){s.people.push({name:'',paid:'',share:''});draw();const ins=w.querySelectorAll('[data-f="n"]');ins[ins.length-1].focus();return}
   const fr=t.closest('[data-fr]');if(fr){const emp=s.people.findIndex((p,i)=>i&&!p.name);if(emp>0)s.people[emp].name=fr.dataset.fr;else s.people.push({name:fr.dataset.fr,paid:'',share:''});return draw()}
   const rm=t.closest('[data-rm]');if(rm){s.people.splice(+rm.dataset.rm,1);return draw()}
   if(t.closest('[data-rec]')){s.recordMine=!s.recordMine;return draw()}
   const cm=t.closest('[data-cm]');if(cm){s.main=cm.dataset.cm;return draw()}
   if(t.closest('[data-del]')){if(!confirm('이 정산을 삭제할까요?'))return;save('ledgerSettles',a.filter(x=>x.id!==s.id));save('ledger',read('ledger',[]).filter(x=>x.settle!==s.id));w.close();return lgHome()}
   if(t.closest('[data-ok]')){s.people=s.people.filter((p,i)=>i===0||p.name);if(!s.name){toast('모임 이름을 적어 주세요');return}if(s.people.length<2){toast('함께한 사람을 추가해 주세요');return}const c=lghSettleCalc(s);if(!c.total){toast('낸 돈을 입력해 주세요');return}if(s.mode==='custom'&&c.shares.reduce((x,y)=>x+y,0)!==c.total){toast('각자 몫 합계가 총액과 달라요');return}
    const b=lghSettles(),i=b.findIndex(x=>x.id===s.id);if(i>=0)b[i]=s;else b.push(s);save('ledgerSettles',b);lghSyncSettle(s);
    const fl=read('ledgerFriends',[])||[];s.people.slice(1).forEach(p=>{if(p.name&&!fl.includes(p.name))fl.unshift(p.name)});save('ledgerFriends',fl.slice(0,30));w.close();toast('정산을 저장했어요');st.lghSub='settle';st.lghStOpen=s.id;return lgHome()}};
 }

 /* ===== 이벤트 ===== */
 function lghEventsPage(){const ym=st.lghEvM||lgCurP(),a=lgPS(ym),b=lgPE(ym),t=today(),ev=lghEvents().filter(e=>e.date>=a&&e.date<=b).sort((x,y)=>x.date.localeCompare(y.date)),tot=ev.reduce((s,e)=>s+num(e.amount),0),up=lghEvents().filter(e=>e.date>=t).length;
  return `${lghBack('이벤트')}<div class="cp-summary st-sum"><span>이 달 이벤트 <b>${ev.length}개</b></span><span>예상 금액 <b class="lg-out">${won(tot)}</b></span><span>다가오는 이벤트 <b>${up}개</b></span></div>
  <div class="lgh-bar2"><div class="cal-head cp-month lgh-mnav"><button class="btn" type="button" data-ev-mv="-1">‹</button><span class="cp-monthbtn">${ym.slice(0,4)}년 ${+ym.slice(5)}월</span><button class="btn" type="button" data-ev-mv="1">›</button></div><button type="button" class="btn" data-pal="lav" data-ev-new>＋ 이벤트</button></div>
  ${ev.length?`<div class="lgh-box lgh-list">${ev.map(e=>{const n=lghDays(t,e.date);return `<div class="lgh-r lgh-row" data-ev="${esc(e.id)}"><span class="lgh-date">${+e.date.slice(5,7)}.${+e.date.slice(8)}<small>${['일','월','화','수','목','금','토'][new Date(e.date+'T12:00').getDay()]}</small></span><span class="lgh-n">${esc(e.title)}${e.memo?`<small>${esc(e.memo)}</small>`:''}</span><em class="lgh-dd${n<0?' past':''}">${n===0?'D-DAY':n>0?'D-'+n:'지남'}</em><b>${num(e.amount)?won(num(e.amount)):''}</b></div>`}).join('')}</div>`:'<div class="cp-empty">결혼식·생일·여행처럼 돈 나갈 일을 적어 두세요.</div>'}`}
 function lghEventSheet(id){const a=lghEvents(),old=id&&a.find(x=>x.id===id),e=old?{...old}:{date:(st.lghEvM&&st.lghEvM!==lgCurP())?lgPS(st.lghEvM):today(),title:'',amount:'',memo:''},w=lghSheet();
  w.paint(old?'이벤트 수정':'이벤트 추가',`<div class="lgh-form"><div class="lg-fx-two"><div><label class="muted">날짜</label><input type="date" class="field" id="leD" value="${e.date}"></div><div><label class="muted">예상 금액 (선택)</label><input class="field lgh-num" id="leA" inputmode="numeric" value="${lghFmt(e.amount)}" placeholder="0"></div></div>
   <label class="muted">이벤트</label><input class="field" id="leT" value="${esc(e.title)}" placeholder="예: 민지 결혼식 축의금"><label class="muted">메모 (선택)</label><input class="field" id="leM" value="${esc(e.memo||'')}" placeholder="예: 계좌로 보내기"></div>`,
   `<button type="button" class="btn" data-pal="lav" data-ok>저장</button>${old?'<button type="button" class="btn" data-pal="pink" data-del>삭제</button>':''}<button type="button" class="btn" data-pal="pale" data-x>닫기</button>`);
  w.onclick=ev=>{const t=ev.target;if(t===w||t.closest('[data-x]'))return w.close();
   if(t.closest('[data-del]')){if(!confirm('이 이벤트를 삭제할까요?'))return;save('ledgerEvents',a.filter(x=>x.id!==id));w.close();return lgHome()}
   if(t.closest('[data-ok]')){const ti=w.querySelector('#leT').value.trim();if(!ti){toast('이벤트 이름을 적어 주세요');return}const o={id:old?old.id:'e'+lghUid(),date:w.querySelector('#leD').value||today(),title:ti,amount:String(num(w.querySelector('#leA').value)),memo:w.querySelector('#leM').value.trim()};
    const b=lghEvents(),i=b.findIndex(x=>x.id===o.id);if(i>=0)b[i]=o;else b.push(o);save('ledgerEvents',b);w.close();toast('저장했어요');st.lghEvM=lgPeriodOf(o.date);return lgHome()}}}

 /* ===== 적금·예금 ===== */
 const lghSavGoal=s=>s.type!=='예금'&&s.monthly&&s.start&&s.end?num(s.monthly)*(ymDiff(s.start.slice(0,7),s.end.slice(0,7))+1)+num(s.base):0;
 function lghSavingsPage(){const L=lghSavings(),t=today(),tot=L.reduce((a,s)=>a+lghSavBal(s),0),mon=L.filter(s=>s.type!=='예금'&&(!s.end||s.end>=t)).reduce((a,s)=>a+num(s.monthly),0);
  return `${lghBack('적금·예금')}<div class="cp-summary st-sum"><span>모은 돈 <b class="lg-sav">${won(tot)}</b></span><span>매달 넣는 돈 <b>${won(mon)}</b></span><span>통장 <b>${L.length}개</b></span></div>
  <div class="lgh-bar2"><span></span><button type="button" class="btn" data-pal="lav" data-sv-new>＋ 적금·예금</button></div>
  ${L.length?L.map(s=>{const bal=lghSavBal(s),g=lghSavGoal(s),n=s.end?lghDays(t,s.end):null;return `<div class="lgh-box lgh-item" data-sv="${esc(s.id)}"><div class="lgh-ih"><div><b>${esc(s.name)} <em class="lgh-tag">${esc(s.type)}</em></b><small>${[s.bank,s.type!=='예금'&&s.monthly?`매달 ${s.day||''}일 ${won(num(s.monthly))}`:'',s.rate?`금리 ${s.rate}%`:''].filter(Boolean).join(' · ')}</small></div><div class="lgh-ir"><b class="lg-sav">${won(bal)}</b>${n!=null?`<small>${n>=0?'만기 D-'+n:'만기 지남'}</small>`:''}</div></div>${g?`<div class="lgh-bar"><i style="width:${Math.min(100,bal/g*100)}%"></i></div><div class="lgh-r lgh-t"><span class="lgh-n">목표 ${won(g)}</span><b>${Math.round(bal/g*100)}%</b></div>`:''}</div>`}).join(''):'<div class="cp-empty">적금·예금을 등록하면 만기와 모은 돈을 한눈에 볼 수 있어요.</div>'}`}
 function lghSavSheet(id){const a=lghSavings(),old=id&&a.find(x=>x.id===id),s=old?{...old}:{type:'적금',name:'',bank:'',monthly:'',day:'',start:today(),end:'',rate:'',principal:'',base:''},w=lghSheet();
  const keep=()=>w.querySelectorAll('[data-k]').forEach(i=>s[i.dataset.k]=i.value.trim());
  const f=(k,l,ph,type,numc)=>`<div><label class="muted">${l}</label><input class="field${numc?' lgh-num':''}" data-k="${k}" ${type?`type="${type}"`:''} ${numc?'inputmode="numeric"':''} value="${esc(numc?lghFmt(s[k]||''):s[k]||'')}" placeholder="${ph||''}"></div>`;
  const draw=()=>w.paint(old?'적금·예금 수정':'적금·예금 추가',`<div class="lgh-form"><label class="muted">종류</label><div class="cp-chips">${['적금','예금','청약','기타'].map(x=>`<button type="button" class="cp-chip${s.type===x?' on':''}" data-t="${x}">${x}</button>`).join('')}</div>
   <div class="lg-fx-two">${f('name','이름','예: 연우 적금')}${f('bank','은행','예: 카카오뱅크')}</div>
   ${s.type==='예금'?`<div class="lg-fx-two">${f('principal','맡긴 돈','0','',1)}${f('rate','금리 (%)','3.5')}</div>`:`<div class="lg-fx-two">${f('monthly','매달 넣는 돈','0','',1)}${f('day','매달 며칠','25')}</div><div class="lg-fx-two">${f('rate','금리 (%)','3.5')}${f('base','이미 모은 돈','0','',1)}</div>`}
   <div class="lg-fx-two">${f('start','시작일','','date')}${f('end','만기일','','date')}</div></div>`,
   `<button type="button" class="btn" data-pal="lav" data-ok>저장</button>${old?'<button type="button" class="btn" data-pal="pink" data-del>삭제</button>':''}<button type="button" class="btn" data-pal="pale" data-x>닫기</button>`);
  draw();w.onclick=e=>{const t=e.target;if(t===w||t.closest('[data-x]'))return w.close();keep();const ty=t.closest('[data-t]');if(ty){s.type=ty.dataset.t;return draw()}
   if(t.closest('[data-del]')){if(!confirm('삭제할까요?'))return;save('ledgerSavings',a.filter(x=>x.id!==id));w.close();return lgHome()}
   if(t.closest('[data-ok]')){if(!s.name){toast('이름을 적어 주세요');return}['monthly','principal','base'].forEach(k=>s[k]=String(num(s[k])));const b=lghSavings();if(old)b[b.findIndex(x=>x.id===id)]=s;else b.push({id:'v'+lghUid(),...s});save('ledgerSavings',b);w.close();toast('저장했어요');return lgHome()}}}

 /* ===== 계좌 (정산 받는 계좌) ===== */
 function lghAcctPage(){const A=lghAccts();return `${lghBack('계좌')}<div class="lgh-bar2"><span class="lgh-t">정산 문구에 붙는 계좌예요</span><button type="button" class="btn" data-pal="lav" data-ac-new>＋ 계좌</button></div>
  ${A.length?`<div class="lgh-box lgh-list">${A.map(x=>`<div class="lgh-r lgh-row" data-ac="${esc(x.id)}"><span class="lgh-n">${esc(x.name||x.bank||'계좌')}${x.forSettle?' <em class="lgh-tag">정산 받는 계좌</em>':''}<small>${esc([x.bank,x.num,x.holder].filter(Boolean).join(' · '))}</small></span><b>›</b></div>`).join('')}</div>`:'<div class="cp-empty">계좌를 등록하면 정산 문구에 계좌번호가 같이 들어가요.</div>'}`}
 function lghAcctSheet(id){const a=lghAccts(),old=id&&a.find(x=>x.id===id),s=old?{...old}:{name:'',bank:'',num:'',holder:'',forSettle:!a.length},w=lghSheet();
  const draw=()=>w.paint(old?'계좌 수정':'계좌 추가',`<div class="lgh-form"><div class="lg-fx-two"><div><label class="muted">별명</label><input class="field" data-k="name" value="${esc(s.name)}" placeholder="예: 생활비통장"></div><div><label class="muted">은행</label><input class="field" data-k="bank" value="${esc(s.bank)}" placeholder="예: 카카오뱅크"></div></div>
   <div class="lg-fx-two"><div><label class="muted">계좌번호</label><input class="field" data-k="num" value="${esc(s.num)}" inputmode="numeric"></div><div><label class="muted">예금주</label><input class="field" data-k="holder" value="${esc(s.holder)}"></div></div>
   <div class="lgh-r lgh-tg"><span class="lgh-n">정산 받는 계좌로 쓰기</span><button type="button" class="cp-chip${s.forSettle?' on':''}" data-fs>${s.forSettle?'사용':'안 함'}</button></div></div>`,
   `<button type="button" class="btn" data-pal="lav" data-ok>저장</button>${old?'<button type="button" class="btn" data-pal="pink" data-del>삭제</button>':''}<button type="button" class="btn" data-pal="pale" data-x>닫기</button>`);
  const keep=()=>w.querySelectorAll('[data-k]').forEach(i=>s[i.dataset.k]=i.value.trim());draw();
  w.onclick=e=>{const t=e.target;if(t===w||t.closest('[data-x]'))return w.close();keep();if(t.closest('[data-fs]')){s.forSettle=!s.forSettle;return draw()}
   if(t.closest('[data-del]')){save('ledgerAccounts',a.filter(x=>x.id!==id));w.close();return lgHome()}
   if(t.closest('[data-ok]')){if(!s.bank&&!s.num){toast('은행이나 계좌번호를 적어 주세요');return}let b=lghAccts();if(s.forSettle)b=b.map(x=>({...x,forSettle:false}));if(old)b[b.findIndex(x=>x.id===id)]=s;else b.push({id:'a'+lghUid(),...s});save('ledgerAccounts',b);w.close();return lgHome()}}}

 /* ===== 월간 리포트 · 엑셀 ===== */
 function lghReport(ym){const rows=lghRowsP(ym),T=lghTotals(rows),P=lghTotals(lghRowsP(ymAdd(ym,-1))),cl=sumBy(rows.filter(x=>x.kind==='out'&&x.pay!=='voucher'),x=>x.main).slice(0,5),big=rows.filter(x=>x.kind==='out').sort((a,b)=>num(b.amount)-num(a.amount)).slice(0,3),w=lghSheet();
  const df=(a,b)=>{const d=a-b;return d?` <small class="${d>0?'lg-out':'lg-in'}">${d>0?'▲':'▼'}${lghMan(Math.abs(d))}</small>`:''};
  w.paint(`${ym.slice(0,4)}년 ${+ym.slice(5)}월 리포트`,`<div class="lgh-form"><div class="lgh-t" style="text-align:center;margin:0 0 8px">${lgRange(ym)?lgRange(ym)+' · ':''}지난달과 비교</div>
   <div class="cp-summary lgh-rep"><div class="lgh-r"><span class="lgh-n">수입</span><b class="lg-in">${won(T.inc)}${df(T.inc,P.inc)}</b></div><div class="lgh-r"><span class="lgh-n">지출</span><b class="lg-out">${won(T.out)}${df(T.out,P.out)}</b></div>${T.vou?`<div class="lgh-r"><span class="lgh-n">바우처 사용</span><b class="lg-voucher">${won(T.vou)}</b></div>`:''}<div class="lgh-r"><span class="lgh-n">저축</span><b class="lg-sav">${won(T.sav)}</b></div><div class="lgh-r"><span class="lgh-n">남은 돈</span><b>${won(T.inc-T.out-T.sav)}</b></div></div>
   ${cl.length?`<div class="lgh-sub-t">많이 쓴 분류</div>${cl.map(([n,v])=>`<div class="lgh-r"><span class="lgh-n">${esc(n)}</span><b>${won(v)}</b></div>`).join('')}`:''}
   ${big.length?`<div class="lgh-sub-t">가장 큰 지출</div>${big.map(x=>`<div class="lgh-r"><span class="lgh-n">${esc(x.item||x.main)} <small>${+x.date.slice(5,7)}.${+x.date.slice(8)}</small></span><b>${won(num(x.amount))}</b></div>`).join('')}`:''}</div>`,
   `<button type="button" class="btn" data-pal="lav" data-xl>엑셀로 저장</button><button type="button" class="btn" data-pal="pale" data-x>닫기</button>`);
  w.onclick=e=>{if(e.target===w||e.target.closest('[data-x]'))return w.close();if(e.target.closest('[data-xl]')){lghXlsx(ym);w.close()}}}
 function lghMonthlyAsk(){const set=read('ledgerRepSet',{})||{};if(set.ask===false)return;const ym=lgCurP(),last=ymAdd(ym,-1);if(read('ledgerRepAsked','')===ym)return;save('ledgerRepAsked',ym);if(!lghRowsP(last).length)return;
  const w=lghSheet();w.paint(`${+last.slice(5)}월 리포트가 나왔어요`,`<div class="lgh-t" style="text-align:center;margin:2px 0 4px">지난달 수입·지출을 정리해 볼까요?</div>`,`<button type="button" class="btn" data-pal="lav" data-see>보기</button>${set.xl!==false?'<button type="button" class="btn" data-pal="pink" data-xl>엑셀로 저장</button>':''}<button type="button" class="btn" data-pal="pale" data-x>다음에</button>`);
  w.onclick=e=>{if(e.target===w||e.target.closest('[data-x]'))return w.close();if(e.target.closest('[data-see]')){w.close();lghReport(last)}if(e.target.closest('[data-xl]')){w.close();lghXlsx(last)}}}
 const lghCRC=(()=>{const t=[];for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return b=>{let c=0xFFFFFFFF;for(let i=0;i<b.length;i++)c=t[(c^b[i])&255]^(c>>>8);return(c^0xFFFFFFFF)>>>0}})();
 function lghZip(files){const enc=new TextEncoder(),parts=[],cd=[];let off=0;const u16=v=>[v&255,v>>8&255],u32=v=>[v&255,v>>8&255,v>>16&255,v>>>24&255];
  files.forEach(([name,str])=>{const n=enc.encode(name),d=enc.encode(str),c=lghCRC(d),h=[0x50,0x4b,3,4,...u16(20),...u16(0x0800),...u16(0),...u16(0),...u16(0x21),...u32(c),...u32(d.length),...u32(d.length),...u16(n.length),...u16(0)];
   parts.push(new Uint8Array(h),n,d);cd.push([0x50,0x4b,1,2,...u16(20),...u16(20),...u16(0x0800),...u16(0),...u16(0),...u16(0x21),...u32(c),...u32(d.length),...u32(d.length),...u16(n.length),...u16(0),...u16(0),...u16(0),...u16(0),...u32(0),...u32(off)],n);off+=h.length+n.length+d.length});
  let cdl=0;const cdp=[];for(let i=0;i<cd.length;i+=2){const a=new Uint8Array(cd[i]);cdp.push(a,cd[i+1]);cdl+=a.length+cd[i+1].length}
  const end=new Uint8Array([0x50,0x4b,5,6,0,0,0,0,...u16(files.length),...u16(files.length),...u32(cdl),...u32(off),0,0]);return new Blob([...parts,...cdp,end],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})}
 function lghXlsxBlob(sheets){const x=s=>String(s).replace(/[<>&"]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c])),col=i=>{let s='';i++;while(i){const m=(i-1)%26;s=String.fromCharCode(65+m)+s;i=Math.floor((i-1)/26)}return s};
  const sx=rows=>`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><cols>${(rows[0]||[]).map((_,i)=>`<col min="${i+1}" max="${i+1}" width="${i===0?12:16}" customWidth="1"/>`).join('')}</cols><sheetData>${rows.map((r,ri)=>`<row r="${ri+1}">${r.map((v,ci)=>{const ref=col(ci)+(ri+1);return typeof v==='number'?`<c r="${ref}" s="${ri===0?1:2}"><v>${v}</v></c>`:`<c r="${ref}" t="inlineStr"${ri===0?' s="1"':''}><is><t xml:space="preserve">${x(v)}</t></is></c>`}).join('')}</row>`).join('')}</sheetData></worksheet>`;
  return lghZip([['[Content_Types].xml',`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${sheets.map((_,i)=>`<Override PartName="/xl/worksheets/sheet${i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('')}</Types>`],
   ['_rels/.rels','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'],
   ['xl/workbook.xml',`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>${sheets.map((s,i)=>`<sheet name="${x(s[0])}" sheetId="${i+1}" r:id="rId${i+1}"/>`).join('')}</sheets></workbook>`],
   ['xl/_rels/workbook.xml.rels',`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${sheets.map((_,i)=>`<Relationship Id="rId${i+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i+1}.xml"/>`).join('')}<Relationship Id="rId${sheets.length+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`],
   ['xl/styles.xml','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><numFmts count="1"><numFmt numFmtId="164" formatCode="#,##0"/></numFmts><fonts count="2"><font><sz val="11"/><name val="맑은 고딕"/></font><font><b/><sz val="11"/><name val="맑은 고딕"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFECE2F9"/></patternFill></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="3"><xf/><xf fontId="1" fillId="2" applyFont="1" applyFill="1"/><xf numFmtId="164" applyNumberFormat="1"/></cellXfs></styleSheet>'],
   ...sheets.map((s,i)=>[`xl/worksheets/sheet${i+1}.xml`,sx(s[1])])])}
 function lghXlsx(period){const yr=period.length===4,rows=(yr?ledgerRows().filter(x=>(x.date||'').startsWith(period)):lghRowsP(period)).slice().sort((a,b)=>(a.date||'').localeCompare(b.date||''));if(!rows.length){toast('저장할 기록이 없어요');return}
  const T=lghTotals(rows),label=yr?`${period}년`:`${period.slice(0,4)}년 ${+period.slice(5)}월`,pn=x=>PAY[x.pay]||x.pay||'';
  const sum=[['항목','금액'],['수입',T.inc],['지출 (바우처 제외)',T.out],['바우처 사용',T.vou],['저축',T.sav],['남은 돈',T.inc-T.out-T.sav],['',''],['지출 대분류','금액'],...sumBy(rows.filter(x=>x.kind==='out'),x=>x.main),['',''],['결제수단','금액'],...sumBy(rows.filter(x=>x.kind==='out'),pn)];
  const det=[['날짜','구분','대분류','소분류','결제수단','내역','금액'],...rows.map(x=>[x.date,KINDS[x.kind]||'',x.main||'',x.sub||'',x.kind==='out'?pn(x):'',x.item||'',num(x.amount)])];
  const sh=[['요약',sum],['상세내역',det]];if(yr){const m=[['월','수입','지출','바우처','저축','남은 돈']];for(let i=1;i<=12;i++){const t=lghTotals(rows.filter(x=>x.date.startsWith(`${period}-${String(i).padStart(2,'0')}`)));m.push([`${i}월`,t.inc,t.out,t.vou,t.sav,t.inc-t.out-t.sav])}sh.splice(1,0,['월별',m])}
  const a=document.createElement('a');a.href=URL.createObjectURL(lghXlsxBlob(sh));a.download=`가계부_${label.replace(/\s/g,'')}.xlsx`;document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500);toast(`${label} 엑셀 파일을 만들었어요`)}

 /* ===== 가계부 설정 (모든 설정을 한곳에) ===== */
 function lghSettings(){const w=lghSheet(),set=read('ledgerRepSet',{})||{},sd=lgSD(),cp=lgCurP();
  const it=(k,t,sub)=>`<button type="button" class="lgh-mi" data-set="${k}"><span>${t}${sub?`<small>${sub}</small>`:''}</span><b>›</b></button>`;
  w.paint('가계부 설정',`<div class="lgh-form lgh-menu">
   <div class="lgh-sub-t">기록</div>${it('cats','분류 설정','대분류·소분류·결제수단')}${it('events','이벤트','결혼식·생일 같은 돈 나갈 일')}
   <div class="lgh-sub-t">정산·통장</div>${it('settle','1/N 정산하기')}${it('savings','적금·예금')}${it('acct','계좌','정산 문구에 붙는 계좌')}
   <div class="lgh-sub-t">리포트</div>${it('report',`${+ymAdd(cp,-1).slice(5)}월 리포트 보기`)}${it('xlm',`${+cp.slice(5)}월 엑셀로 저장`)}${it('xly',`${cp.slice(0,4)}년 엑셀로 저장`)}
   <div class="lgh-r lgh-tg"><span class="lgh-n">매달 처음 열 때 지난달 리포트 물어보기</span><button type="button" class="cp-chip${set.ask!==false?' on':''}" data-rs="ask">${set.ask!==false?'켜짐':'꺼짐'}</button></div>
   <div class="lgh-r lgh-tg"><span class="lgh-n">엑셀로 저장할지도 같이 물어보기</span><button type="button" class="cp-chip${set.xl!==false?' on':''}" data-rs="xl">${set.xl!==false?'켜짐':'꺼짐'}</button></div>
   <div class="lgh-sub-t">한 달 시작일 <small>${sd>1?`${+cp.slice(5)}월 = ${lgRange(cp)}`:'매달 1일 ~ 말일'}</small></div>
   <div class="cp-chips">${[1,5,10,15,20,21,25].map(d=>`<button type="button" class="cp-chip${sd===d?' on':''}" data-sd="${d}">${d}일</button>`).join('')}</div>
   <div class="lgh-r"><span class="lgh-n">직접 입력</span><input class="field lgh-sdin" id="lgSdIn" inputmode="numeric" maxlength="2" value="${sd}"><span>일</span><button type="button" class="btn" data-pal="pale" data-sd-set>적용</button></div></div>`,
   `<button type="button" class="btn" data-pal="pale" data-x>닫기</button>`);
  w.onclick=e=>{const t=e.target;if(t===w||t.closest('[data-x]'))return w.close();
   const rs=t.closest('[data-rs]');if(rs){const s=read('ledgerRepSet',{})||{};s[rs.dataset.rs]=!(s[rs.dataset.rs]!==false);save('ledgerRepSet',s);w.close();return lghSettings()}
   const sdb=t.closest('[data-sd]'),sds=t.closest('[data-sd-set]');if(sdb||sds){const v=Math.min(28,Math.max(1,parseInt(sdb?sdb.dataset.sd:w.querySelector('#lgSdIn').value,10)||1));save('ledgerStartDay',v);st.lgMonth=lgCurP();toast(v>1?`매달 ${v}일부터 한 달로 계산해요`:'매달 1일부터 한 달로 계산해요');w.close();renderLedger();return lghSettings()}
   const b=t.closest('[data-set]');if(!b)return;const k=b.dataset.set;w.close();
   if(k==='cats')return lgCatMgr();if(k==='fixed')return lgFixedSheet();if(k==='report')return lghReport(ymAdd(lgCurP(),-1));if(k==='xlm')return lghXlsx(lgCurP());if(k==='xly')return lghXlsx(lgCurP().slice(0,4));
   window.lghOpen(k==='acct'?'acct':k)}}
 window.lghOpen=k=>{st.lgView='home';st.lghSub=k;if(k==='events')st.lghEvM=lgCurP();renderLedger();const h=$('lgHome');if(h)h.scrollIntoView({block:'start',behavior:'smooth'})};

 /* ===== 입력: 왼쪽 위 작은 달력(홈 달력 크기)에서 날짜를 눌러 고름 · 오른쪽에 고른 날 · 고정지출 설정 · 계산기 ===== */
 function lgDateCal(){const inp=$('lgDate');if(!inp)return;
  let host=$('lgDateCal');if(!host){const h=document.querySelector('#lgInput .lg-date-head');if(!h)return;h.insertAdjacentHTML('afterend','<div id="lgDateCal" class="lgdc"><div class="lgdc-cal"></div><div class="lgdc-side"><div class="lgdc-pick"></div></div></div>');host=$('lgDateCal');
   host.onclick=e=>{const nv=e.target.closest('[data-dc-mv]');if(nv){st.lgDCm=ymAdd(st.lgDCm,+nv.dataset.dcMv);return lgDateCal()}
    const d=e.target.closest('[data-dc]');if(!d)return;inp.value=d.dataset.dc;inp.dispatchEvent(new Event('change',{bubbles:true}));st.lgDCm=d.dataset.dc.slice(0,7);lgDateCal()}}
  const side=host.querySelector('.lgdc-side'),fx=$('lgFxSet'),dk=$('lgCalcDock');if(fx&&fx.parentElement!==side)side.append(fx);if(dk&&dk.parentElement!==side)side.append(dk);
  const v0=String(inp.value||'').replace(/\./g,'-'),v=/^\d{4}-\d{2}-\d{2}$/.test(v0)?v0:today();if(!st.lgDCm||st.__lgDCv!==v){st.lgDCm=v.slice(0,7);st.__lgDCv=v}
  const ym=st.lgDCm,y=+ym.slice(0,4),m=+ym.slice(5),days=new Date(y,m,0).getDate(),lead=new Date(y,m-1,1).getDay(),t=today(),rows=ledgerRows(),has={};
  rows.forEach(x=>{if((x.date||'').startsWith(ym))has[x.date]=1});
  const W=['일','월','화','수','목','금','토'];let g=W.map((w,i)=>`<b class="${i===0?'su':i===6?'sa':''}">${w}</b>`).join('')+'<i></i>'.repeat(lead);
  for(let d=1;d<=days;d++){const ds=`${ym}-${String(d).padStart(2,'0')}`;g+=`<button type="button" class="lgdc-d${has[ds]?' has':''}${ds===v?' sel':''}${ds===t?' td':''}" data-dc="${ds}">${d}</button>`}
  const dr=rows.filter(x=>x.date===v),dOut=dr.filter(x=>x.kind==='out').reduce((s,x)=>s+num(x.amount),0),dd=new Date(v+'T12:00');
  host.querySelector('.lgdc-cal').innerHTML=`<div class="lgdc-nav"><button type="button" class="btn" data-dc-mv="-1" aria-label="이전 달">‹</button><span>${y}년 ${m}월</span><button type="button" class="btn" data-dc-mv="1" aria-label="다음 달">›</button></div><div class="lgdc-g">${g}</div>`;
  host.querySelector('.lgdc-pick').innerHTML=`<small>입력할 날짜</small><b>${dd.getMonth()+1}월 ${dd.getDate()}일</b><em>${W[dd.getDay()]}요일</em><span>${dr.length?`이 날 ${dr.length}건${dOut?`<br>지출 ${won(dOut)}`:''}`:'기록 없음'}</span>`}
 /* ===== 가계부 홈(첫 화면): 지난달·이번 달 한눈에 → 옆으로 넘기면 네모 위젯 ===== */
 const LGH_HOME='<svg class="lg-ic" viewBox="0 0 24 24" fill="none" stroke="#8b6fc9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11l8-6.5 8 6.5" /><path d="M6 10v9.5h12V10" fill="#f9d3e3"/><path d="M10 19.5v-5h4v5"/></svg>';
 const LGH_IC={fx:'<svg class="lg-fx-ico" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="3.5" fill="#f7dc8a" stroke="#8a76ad" stroke-width="1.5"/><path d="M3.5 9.5h17" stroke="#8a76ad" stroke-width="1.5"/><path d="M8 3.5v3M16 3.5v3" stroke="#8a76ad" stroke-width="1.5" stroke-linecap="round"/><path d="M15.2 13.2a3.4 3.4 0 1 0 .3 3.2" fill="none" stroke="#8a76ad" stroke-width="1.4" stroke-linecap="round"/><path d="M15.6 11.6v1.9h-1.9" fill="none" stroke="#8a76ad" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="14.8" r="1.1" fill="#f3a9c7"/></svg>',
  st:'<svg class="lg-fx-ico" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="#8a76ad" stroke-width="1.5" stroke-linecap="round"><circle cx="8.5" cy="9" r="3" fill="#e7dcf8"/><circle cx="15.5" cy="9" r="3" fill="#fbe4ee"/><path d="M3.5 19c.6-3 2.6-4.5 5-4.5s4.4 1.5 5 4.5M10.5 19c.6-3 2.6-4.5 5-4.5s4.4 1.5 5 4.5"/></svg>',
  sv:'<svg class="lg-fx-ico" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="#8a76ad" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 11.5c0-3.3 3.1-5.5 7-5.5s7 2.2 7 5.5c0 2-1 3.4-2.4 4.3V19h-2.4v-1.6h-4.4V19H7.4v-3.2C6 14.9 5 13.5 5 11.5z" fill="#fff3c9"/><path d="M10 6.4l1.2-2.2 1.6 1.9"/><circle cx="15.2" cy="10.6" r=".7" fill="#8a76ad"/></svg>'};
 LGH_IC.gear='<svg class="lg-fx-ico" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="#8a76ad" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3" fill="#fbe4ee"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/><circle cx="12" cy="12" r="6.2"/></svg>';
 const lghSettles=()=>read('ledgerSettles',[])||[],lghEvents=()=>read('ledgerEvents',[])||[],lghSavings=()=>read('ledgerSavings',[])||[];
 const lghDays=(a,b)=>Math.round((new Date(b+'T12:00')-new Date(a+'T12:00'))/864e5);
 const lghMan=v=>{v=Math.round(v);const a=Math.abs(v);return (v<0?'-':'')+(a>=10000?(Math.round(a/1000)/10).toLocaleString('ko-KR')+'만':a.toLocaleString('ko-KR')+'원')};
 function lghMonth(ym){const sv=st.lgMonth;st.lgMonth=ym;try{const rows=monthRows(),isV=x=>x.kind==='out'&&x.pay==='voucher',voucher=rows.filter(isV).reduce((s,x)=>s+num(x.amount),0),sum=k=>rows.filter(x=>x.kind===k&&!(k==='out'&&isV(x))).reduce((s,x)=>s+num(x.amount),0);
   const inc=sum('in'),out=sum('out'),sav=sum('sav'),days=new Date(+ym.slice(0,4),+ym.slice(5),0).getDate(),d=document.createElement('div');d.innerHTML=lgMonthDetail(rows,inc,out,sav,voucher,days);return{d,inc,out,sav,voucher,bal:inc-out-sav,m:+ym.slice(5)}}finally{st.lgMonth=sv}}
 function lghSettleCalc(s){const ps=s.people||[],total=ps.reduce((a,p)=>a+num(p.paid),0),n=ps.length||1;let shares;if(s.mode==='custom')shares=ps.map(p=>num(p.share));else{const r=s.round||1,unit=Math.floor(total/n/r)*r;shares=ps.map(()=>unit);const mi=ps.reduce((b,p,i)=>num(p.paid)>num(ps[b].paid)?i:b,0);shares[mi]+=total-unit*n}
  const bal=ps.map((p,i)=>num(p.paid)-shares[i]),cr=bal.map((v,i)=>[i,v]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]),db=bal.map((v,i)=>[i,-v]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]),tf=[];let i=0,j=0;
  while(i<db.length&&j<cr.length){const a=Math.min(db[i][1],cr[j][1]);if(a>0){const key=db[i][0]+'>'+cr[j][0];tf.push({from:db[i][0],to:cr[j][0],amt:a,key,done:!!(s.done||{})[key]})}db[i][1]-=a;cr[j][1]-=a;if(!db[i][1])i++;if(!cr[j][1])j++}return{total,shares,bal,tf}}
 function lghSavBal(s){if(s.type==='예금')return num(s.principal);if(!s.start||!s.monthly)return num(s.base);const t=today(),ym=t.slice(0,7),stt=s.start.slice(0,7),end=s.end?s.end.slice(0,7):ym;let n=0;for(let m=stt;m<=ym&&m<=end;m=ymAdd(m,1)){if(m<ym||+t.slice(8)>=(+s.day||1))n++}return n*num(s.monthly)+num(s.base)}
 function lgHome(){const host=$('lgHome');if(st.lghSub)return lghSubPage(host);const t=today(),cur=lgCurP(),last=ymAdd(cur,-1),C=lghMonth(cur),L=lghMonth(last);
  const sum=(o,lab)=>`<div class="cp-summary st-sum lgh-sum"><span>수입 <b class="lg-in">${won(o.inc)}</b></span><span>지출 <b class="lg-out">${won(o.out)}</b></span>${o.voucher?`<span>바우처 사용 <b class="lg-voucher">${won(o.voucher)}</b></span>`:''}<span>저축 <b class="lg-sav">${won(o.sav)}</b></span><span>남은 돈 <b>${o.bal<0?'-':''}${won(Math.abs(o.bal))}</b></span></div>`;
  const lf=L.d.querySelector('.lg-figs'),lfig=lf?[...lf.children].slice(0,2).map(x=>x.outerHTML).join(''):'',cal=C.d.querySelector('.lg-mcal');
  const p1=`<div class="lgh-pg">
   <div class="st-h">지난달 한눈에 <small>${L.m}월</small></div>${sum(L)}
   ${L.inc||L.out?`<div class="lg-figs lgh-figs">${lfig}</div>`:'<div class="cp-empty">지난달 기록이 없어요.</div>'}
   <div class="st-note">${L.inc?`저축률 ${Math.round(L.sav/L.inc*100)}% · 지출률 ${Math.round(L.out/L.inc*100)}%`:'지난달 수입 기록이 없어요.'}</div>
   <div class="lgh-gap"></div>${cal?cal.outerHTML:''}${sum(C)}</div>`;
  /* 네모 위젯 */
  const B=(read('ledgerBudgets',{})||{})[cur]||{},bud=num(B.total),pct=bud?Math.round(C.out/bud*100):0;
  let rcv=0,giv=0,stN=0;lghSettles().filter(s=>!s.closed).forEach(s=>{stN++;lghSettleCalc(s).tf.forEach(f=>{if(f.done)return;if(f.to===0)rcv+=f.amt;if(f.from===0)giv+=f.amt})});
  const upFx=fixedList().map(f=>{const due=k=>{const mm=ymAdd(cur,k),dim=new Date(+mm.slice(0,4),+mm.slice(5),0).getDate();return `${mm}-${String(Math.min(f.day,dim)).padStart(2,'0')}`};let dt=due(0);if(dt<t)dt=due(1);const e=fxEnd(f);if((e&&dt.slice(0,7)>e)||dt.slice(0,7)<(f.start||''))return null;return{f,n:lghDays(t,dt)}}).filter(o=>o&&o.n<=31).sort((a,b)=>a.n-b.n).slice(0,3);
  const evs=lghEvents().filter(e=>e.date>=t).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,3);
  const SV=lghSavings(),svT=SV.reduce((a,s)=>a+lghSavBal(s),0),sv0=(SV.filter(x=>lghSavGoal(x)).length?SV.filter(x=>lghSavGoal(x)):SV).slice().sort((a,b)=>(a.end||'9').localeCompare(b.end||'9'))[0];
  const dd=n=>n===0?'D-DAY':n>0?'D-'+n:'D+'+(-n);
  const box=(k,title,body)=>`<div class="lgh-box lg-tap" data-lgh-go="${k}"><div class="lgh-bt">${title}<span>›</span></div>${body}</div>`;
  const p2=`<div class="lgh-pg"><div class="lgh-grid">
   ${box('bud','예산',bud?`<div class="lgh-big">${pct}%</div><div class="lgh-bar"><i style="width:${Math.min(100,pct)}%;${pct>100?'background:linear-gradient(90deg,#f9cde0,#ee86b2)':''}"></i></div><div class="lgh-t">${lghMan(bud)} 중 ${lghMan(C.out)} 사용${C.out>bud?` · <span class="lg-out">${lghMan(C.out-bud)} 넘음</span>`:''}</div>`:'<div class="lgh-t">예산을 정해 보세요</div>')}
   ${box('settle','정산 대기',`<div class="lgh-r">받을 돈<b class="lg-in">${lghMan(rcv)}</b></div><div class="lgh-r">보낼 돈<b class="lg-out">${lghMan(giv)}</b></div><div class="lgh-t">진행 중 ${stN}건</div>`)}
   ${box('fixed','다가오는 고정지출',upFx.length?upFx.map(o=>`<div class="lgh-r"><span class="lgh-n">${esc(o.f.name)}</span><em class="lgh-dd">${o.n?'D-'+o.n:'오늘'}</em><b>${lghMan(num(o.f.amount))}</b></div>`).join(''):'<div class="lgh-t">남은 고정지출이 없어요</div>')}
   ${box('events','이벤트',evs.length?evs.map(e=>`<div class="lgh-r"><span class="lgh-n">${esc(e.title)}</span><em class="lgh-dd">${dd(lghDays(t,e.date))}</em>${num(e.amount)?`<b>${lghMan(num(e.amount))}</b>`:'<b></b>'}</div>`).join(''):'<div class="lgh-t">다가오는 이벤트가 없어요</div>')}
   ${box('savings','적금·예금',SV.length?`<div class="lgh-big lg-sav">${lghMan(svT)}</div>${sv0?(()=>{const g=lghSavGoal(sv0),b=lghSavBal(sv0);return `<div class="lgh-bar"><i style="width:${g?Math.min(100,b/g*100):0}%"></i></div><div class="lgh-t">${esc(sv0.name)}${g?' '+Math.round(b/g*100)+'%':''}${sv0.end?' · 만기 '+dd(lghDays(t,sv0.end)):''}</div>`})():''}`:'<div class="lgh-t">적금·예금을 등록해 보세요</div>')}
  </div></div>`;
  host.innerHTML=`   <div class="lgh-pager" id="lghPager">${p1}${p2}</div><div class="lgh-dots"><i class="on"></i><i></i></div>`;
  const pg=$('lghPager'),dots=host.querySelectorAll('.lgh-dots i');const pages=pg.querySelectorAll('.lgh-pg'),fitH=k=>{pg.style.height=pages[k].offsetHeight+'px'};pg.onscroll=()=>{const k=Math.round(pg.scrollLeft/pg.clientWidth);dots.forEach((d,i)=>d.classList.toggle('on',i===k));clearTimeout(pg.__t);pg.__t=setTimeout(()=>fitH(k),120)};requestAnimationFrame(()=>fitH(0));
  host.querySelectorAll('.lgh-dots i').forEach((d,i)=>d.onclick=()=>pg.scrollTo({left:i*pg.clientWidth,behavior:'smooth'}));
  host.onclick=e=>{const fd=e.target.closest('[data-fd-go]');if(fd){st.lgMonth=cur;st.lgFD=fd.dataset.fdGo;st.lgView='stat';return renderLedger()}
   const fw=e.target.closest('[data-fw-go]');if(fw){st.lgMonth=cur;st.lgFW=fw.dataset.fwGo;st.lgView='stat';return renderLedger()}
   const g=e.target.closest('[data-lgh-go]');if(!g)return;const k=g.dataset.lghGo;
   if(k==='bud'){st.lgView='bud';st.lgMonth=cur;return renderLedger()}
   if(k==='fixed')return lgFixedSheet();
   if(k==='set')return lghSettings();window.lghOpen(k)};
 }
 function lghSubPage(host){const k=st.lghSub,P={settle:lghSettlePage,events:lghEventsPage,savings:lghSavingsPage,acct:lghAcctPage}[k];if(!P){st.lghSub='';return lgHome()}host.innerHTML=`<div class="lgh-sub">${P()}</div>`;
  host.onclick=e=>{const t=e.target;if(t.closest('[data-lgh-back]')){st.lghSub='';return lgHome()}
   if(k==='settle')return lghSettleClick(e);
   if(k==='events'){const mv=t.closest('[data-ev-mv]');if(mv){st.lghEvM=ymAdd(st.lghEvM||lgCurP(),+mv.dataset.evMv);return lgHome()}if(t.closest('[data-ev-new]'))return lghEventSheet();const r=t.closest('[data-ev]');if(r)return lghEventSheet(r.dataset.ev)}
   if(k==='savings'){if(t.closest('[data-sv-new]'))return lghSavSheet();const r=t.closest('[data-sv]');if(r)return lghSavSheet(r.dataset.sv)}
   if(k==='acct'){if(t.closest('[data-ac-new]'))return lghAcctSheet();const r=t.closest('[data-ac]');if(r)return lghAcctSheet(r.dataset.ac)}}}
 function lgInput(){
  try{lgDateCal()}catch(e){console.error(e)}
  const C=cats(),cur=C[st.lgKind];if(!cur.main.includes(st.lgMain))st.lgMain=cur.main[0]||'';
  chips($('lgKinds'),Object.entries(KINDS).map(([k,n])=>({k,n,i:LGK[k]})),st.lgKind,k=>{st.lgKind=k;st.lgMain='';st.lgSub='';renderLedger()});
  if(!PAY[st.lgPay])st.lgPay=Object.keys(PAY)[0]||'cash';
  const edit=st.lgEdit;
  $('lgMains').innerHTML=cur.main.map(x=>`<button type="button" class="cp-chip ${x===st.lgMain?'on':''}" data-main="${esc(x)}">${esc(x)}</button>`).join('');
  const subs=(cur.sub[st.lgMain]||[]);if(!subs.includes(st.lgSub))st.lgSub='';
  $('lgSubs').innerHTML=subs.map(x=>`<button type="button" class="cp-chip ${x===st.lgSub?'on':''}" data-sub="${esc(x)}">${esc(x)}</button>`).join('');
  $('lgMains').onclick=e=>{const b=e.target.closest('[data-main]');if(b){st.lgMain=b.dataset.main;st.lgSub='';lgInput()}};
  $('lgSubs').onclick=e=>{const b=e.target.closest('[data-sub]');if(b){st.lgSub=st.lgSub===b.dataset.sub?'':b.dataset.sub;lgInput()}};
  $('lgPayWrap').hidden=st.lgKind!=='out';
  chips($('lgPays'),Object.entries(PAY).map(([k,n])=>({k,n})),st.lgPay,k=>{st.lgPay=k;renderLedger()});
 }
 function lgCatMgr(){
  const kd=st.lgKind;let tgt='';const ov=document.createElement('div');ov.className='lgcm-ov';document.body.appendChild(ov);
  const rename=(kind,o,n)=>{const a=read('ledger',[]);a.forEach(x=>{if((x.kind||'out')!==kind)return;if(x.main===o)x.main=n;if(x.sub===o)x.sub=n});save('ledger',a)};
  let ord=false;
  const btns=(k,i,n,first,last)=>ord?`<button type="button" class="btn lgcm-mv" data-up="${esc(k)}" ${(first??i===0)?'disabled':''} aria-label="위로">▲</button><button type="button" class="btn lgcm-mv" data-dn="${esc(k)}" ${(last??i===n-1)?'disabled':''} aria-label="아래로">▼</button>`:(st.lgKind==='out'&&k==='고정지출')?`<em class="lgcm-lock">고정 · 소분류는 고정지출 설정에 나와요</em>`:`<button type="button" class="btn" data-ren="${esc(k)}">수정</button><button type="button" class="btn" data-del="${esc(k)}">삭제</button>`;
  const draw=()=>{const C=cats(),cur=C[st.lgKind];if(tgt&&!cur.main.includes(tgt))tgt='';
   ov.innerHTML=`<div class="lgcm"><div class="lgcm-h"><b>분류 설정</b><button type="button" class="btn" data-ord>${ord?'순서 완료':'순서 변경'}</button></div>
   <div class="cp-chips">${Object.entries(KINDS).map(([k,n])=>`<button type="button" class="cp-chip ${k===st.lgKind?'on':''}" data-k="${k}">${LGK[k]}${n}</button>`).join('')}</div>
   <div class="lgcm-add"><button type="button" class="field lgcm-pick" data-pick>${tgt?esc(tgt)+' › 소분류':'분류'}<span aria-hidden="true">⌄</span></button><input id="lgcmN" class="field" maxlength="20" placeholder="이름"><button type="button" class="btn" data-add>추가</button></div>
   <div class="lgcm-list">${cur.main.map((m,mi)=>`<div class="lgcm-m"><div class="lgcm-r${ord?' lgcm-om':''}"><b>${esc(m)}</b><span>${btns(m,mi,cur.main.length)}</span></div>${(cur.sub[m]||[]).map((s,si)=>`<div class="lgcm-r lgcm-s"><span>${esc(s)}</span><span>${btns(m+'|'+s,si,cur.sub[m].length,mi===0&&si===0,mi===cur.main.length-1&&si===cur.sub[m].length-1)}</span></div>`).join('')}</div>`).join('')}</div><div class="lgcm-pay"><b>결제수단</b><div class="cp-chips lgcm-paylist">${Object.entries(PAY).map(([pk,pn])=>`<button type="button" class="cp-chip" data-paydel="${esc(pk)}">${esc(pn)} ×</button>`).join('')}</div><div class="lgcm-add"><input id="lgcmPayN" class="field" maxlength="16" placeholder="결제수단 이름"><button type="button" class="btn" data-payadd>추가</button></div></div><div class="lgcm-f"><button type="button" class="btn" data-sv>저장</button><button type="button" class="btn" data-x>닫기</button></div></div>`};
  draw();
  ov.addEventListener('click',e=>{const C=cats(),cur=C[st.lgKind],t=e.target;
   if(t.closest('[data-payadd]')){const inp=ov.querySelector('#lgcmPayN'),name=String(inp?.value||'').trim();if(!name)return;if(!Object.values(PAY).some(v=>String(v).toLowerCase()===name.toLowerCase())){PAY['pay_'+Date.now().toString(36)]=name;save('ledgerPays',PAY)}return draw()}
   const pd=t.closest('[data-paydel]');if(pd){const key=pd.dataset.paydel;delete PAY[key];save('ledgerPays',PAY);if(st.lgPay===key)st.lgPay=Object.keys(PAY)[0]||'cash';st.lgFP=(st.lgFP||[]).filter(k=>k!==key);return draw()}
   if(t.closest('[data-sv]')){save('ledgerPays',PAY);toast('분류와 결제수단을 저장했어요.');renderLedger();return}
   if(t===ov||t.closest('[data-x]')){ov.remove();renderLedger();return}
   if(t.closest('[data-ord]')){ord=!ord;return draw()}
   const mvb=t.closest('[data-up],[data-dn]');if(mvb){const up=!!mvb.dataset.up,[m,s2]=(mvb.dataset.up||mvb.dataset.dn).split('|'),arr=s2?cur.sub[m]:cur.main,x=arr.indexOf(s2||m),y=x+(up?-1:1);if(x>-1&&y>=0&&y<arr.length){[arr[x],arr[y]]=[arr[y],arr[x]];save('ledgerCats',C);draw()}
    else if(s2&&x>-1){const mi=cur.main.indexOf(m),nm=cur.main[mi+(up?-1:1)];if(nm){arr.splice(x,1);cur.sub[nm]=cur.sub[nm]||[];if(!cur.sub[nm].includes(s2)){if(up)cur.sub[nm].push(s2);else cur.sub[nm].unshift(s2)}save('ledgerCats',C);const L=read('ledger',[]);L.forEach(r=>{if((r.kind||'out')===st.lgKind&&r.main===m&&r.sub===s2)r.main=nm});save('ledger',L);draw()}}return}
   const k=t.closest('[data-k]');if(k){st.lgKind=k.dataset.k;st.lgMain='';st.lgSub='';tgt='';return draw()}
   if(t.closest('[data-pick]')){let mode=tgt?'sub':'main',par=tgt||cur.main[0]||'';const w=document.createElement('div');w.className='fvc-wrap lgcm-psheet';document.body.append(w);
    const dr=()=>{w.innerHTML=`<div class="fvc-card" role="dialog"><div class="fvc-title">어디에 추가할까요?</div><div class="cp-chips" data-pm></div><div data-pw ${mode==='sub'?'':'hidden'}><label class="muted">어느 분류 아래에?</label><div class="cp-chips" data-pp></div></div><div class="fvc-act"><button type="button" class="fam-act" data-pno>취소</button><button type="button" class="fam-act" data-pok>확인</button></div></div>`;
     const pm=w.querySelector('[data-pm]');pm.innerHTML=[['main','대분류 추가'],['sub','소분류 추가']].map(([k,n])=>`<button type="button" class="cp-chip ${k===mode?'on':''}" data-pmk="${k}">${n}</button>`).join('');
     w.querySelector('[data-pp]').innerHTML=cur.main.map(m=>`<button type="button" class="cp-chip ${m===par?'on':''}" data-ppk="${esc(m)}">${esc(m)}</button>`).join('')};
    dr();w.onclick=ev=>{const q=ev.target;if(q===w||q.closest('[data-pno]')){w.remove();return}const a=q.closest('[data-pmk]');if(a){mode=a.dataset.pmk;dr();return}const b=q.closest('[data-ppk]');if(b){par=b.dataset.ppk;dr();return}if(q.closest('[data-pok]')){tgt=mode==='sub'?par:'';w.remove();draw()}};return}
   if(t.closest('[data-add]')){const n=ov.querySelector('#lgcmN').value.trim(),m=tgt;if(!n)return;
    if(!m){if(!cur.main.includes(n))cur.main.push(n)}else{cur.sub[m]=cur.sub[m]||[];if(!cur.sub[m].includes(n))cur.sub[m].push(n);tgt=m}
    save('ledgerCats',C);return draw()}
   const r=t.closest('[data-ren]');if(r){const [m,s]=r.dataset.ren.split('|'),old=s||m;
    FamilyPrompt({title:'이름 수정',value:old,placeholder:'이름',onOk:v=>{v=String(v||'').trim();if(!v||v===old)return;
     if(s){cur.sub[m]=cur.sub[m].map(x=>x===s?v:x)}else{cur.main=cur.main.map(x=>x===m?v:x);if(cur.sub[m]){cur.sub[v]=cur.sub[m];delete cur.sub[m]}}
     save('ledgerCats',C);rename(st.lgKind,old,v);draw()}});return}
   const d=t.closest('[data-del]');if(d){const [m,s]=d.dataset.del.split('|');
    if(s)cur.sub[m]=(cur.sub[m]||[]).filter(x=>x!==s);else{cur.main=cur.main.filter(x=>x!==m);delete cur.sub[m]}
    save('ledgerCats',C);draw()}
  });
 }
 { const cb=$('lgCatBtn');if(cb)cb.onclick=()=>lghSettings();const fb=$('lgFxSet');if(fb)fb.onclick=()=>lgFixedSheet()}
 const askName=(title,cb)=>FamilyPrompt({title,value:'',placeholder:'이름',onOk:v=>{v=String(v||'').trim();if(v)cb(v)}});
 $('lgSave').onclick=()=>{const item=$('lgItem').value.trim(),amount=$('lgAmt').value.replace(/\D/g,'');if(!amount){$('lgAmt').focus();return}const date=(String($('lgDate').value||'').replace(/\./g,'-'))||today(),a=read('ledger',[]);
  a.push({id:Date.now().toString(36),date,kind:st.lgKind,main:st.lgMain,sub:st.lgSub,pay:st.lgKind==='out'?st.lgPay:'',item:item||st.lgSub||st.lgMain||KINDS[st.lgKind],amount});save('ledger',a);$('lgItem').value='';$('lgAmt').value='';st.lgMonth=date.slice(0,7);toast('저장했어요.');renderLedger()};
 const PAY=Object.assign({cash:'현금',card:'카드',voucher:'바우처'},read('ledgerPays',{}));
 function monthRows(){const a=lgPS(st.lgMonth),b=lgPE(st.lgMonth);return ledgerRows().filter(x=>(x.date||'')>=a&&(x.date||'')<=b)}
 function lgHist(){
  const rows=monthRows();
  const mode=st.lgHistMode||'',selected=new Set(st.lgHistSelected||[]),[y,m]=st.lgMonth.split('-');
  {const a=lgPS(st.lgMonth),b=lgPE(st.lgMonth);if(st.lgFD&&!(st.lgFD>=a&&st.lgFD<=b))st.lgFD='';if(st.lgFW&&!(st.lgFW.slice(0,10)>=a&&st.lgFW.slice(0,10)<=b))st.lgFW=''}
  $('lgHistH').textContent='상세내역';
  $('lgFDay').innerHTML=st.lgFW?`<button type="button" class="cp-chip on lg-fday" data-fday-clear>${st.lgFW.split('~').map(d=>Number(d.slice(5,7))+'.'+Number(d.slice(8,10))).join(' ~ ')} 내역만 보는 중 <span aria-hidden="true">✕</span></button>`:st.lgFD?`<button type="button" class="cp-chip on lg-fday" data-fday-clear>${Number(st.lgFD.slice(8,10))}일 내역만 보는 중 <span aria-hidden="true">✕</span></button>`:'';
  const fdc=$('lgFDay').querySelector('[data-fday-clear]');if(fdc)fdc.onclick=()=>{st.lgFD='';st.lgFW='';lgStat()};
  /* 필터: 지출/수입/저축을 세로로, 고르면 오른쪽에 하위분류가 열림 */
  const re=()=>{st.lgHistSelected=[];lgHist()};
  $('lgFMains').innerHTML='';
  $('lgFKinds').innerHTML=Object.entries(KINDS).map(([k,n])=>`<div class="lg-fk-row"><button type="button" class="cp-chip lg-fk-btn${st.lgFK.includes(k)?' on':''}" data-fk-t="${k}">${LGK[k]||''}${esc(n)}</button><div class="lg-fk-r" data-fr="${k}"></div></div>`).join('');
  $('lgFKinds').onclick=e=>{const b=e.target.closest('[data-fk-t]');if(!b)return;const k=b.dataset.fkT;if(st.lgFK.includes(k)){st.lgFK=st.lgFK.filter(x=>x!==k);st.lgFM=st.lgFM.filter(x=>!x.startsWith(k+'|'));st.lgFS=(st.lgFS||[]).filter(x=>!x.startsWith(k+'|'));if(k==='out')st.lgFP=[]}else st.lgFK=[...st.lgFK,k];re()};
  /* 대분류는 항상 보이고, 대분류를 누르면 소분류가 열림. 구분(지출/수입/저축)이나 그 대분류를 고르면 그 구분이 '선택됨' */
  const allKeys=[...new Set(rows.filter(x=>x.main).map(x=>x.kind+'|'+x.main))];st.lgFM=st.lgFM.filter(k=>allKeys.includes(k));
  const fmK=k=>st.lgFM.filter(f=>f.startsWith(k+'|')),act=k=>st.lgFK.includes(k)||fmK(k).length>0||(k==='out'&&st.lgFP.length>0),anyAct=Object.keys(KINDS).some(act);
  let r=rows.filter(x=>!anyAct||act(x.kind));
  st.lgFS=(st.lgFS||[]).filter(k=>st.lgFM.includes(k.split('|').slice(0,2).join('|')));
  Object.keys(KINDS).forEach(k=>{const host=$('lgFKinds').querySelector(`[data-fr="${k}"]`);if(!host)return;
   const ms=[...new Set(rows.filter(x=>x.kind===k&&x.main).map(x=>x.main))];
   host.innerHTML=`<div class="cp-chips" data-fm-host></div>`;
   if(ms.length)mchips(host.querySelector('[data-fm-host]'),ms.map(m=>({k:k+'|'+m,n:m})),st.lgFM.filter(x=>x.startsWith(k+'|')),a=>{st.lgFM=st.lgFM.filter(x=>!x.startsWith(k+'|')).concat(a);re()});
   else host.querySelector('[data-fm-host]').innerHTML='<span class="lg-fk-none">이 달 기록 없음</span>';
   st.lgFM.filter(x=>x.startsWith(k+'|')).forEach(km=>{const m=km.split('|')[1],subs=[...new Set(rows.filter(x=>x.kind===k&&x.main===m&&x.sub).map(x=>x.sub))];if(!subs.length)return;
    host.insertAdjacentHTML('beforeend',`<div class="lg-fk-sub"><span>${esc(m)}</span><div class="cp-chips" data-fs="${esc(km)}"></div></div>`);
    mchips(host.querySelector(`[data-fs="${CSS.escape(km)}"]`),subs.map(sb=>({k:km+'|'+sb,n:sb})),st.lgFS.filter(x=>x.startsWith(km+'|')),a=>{st.lgFS=st.lgFS.filter(x=>!x.startsWith(km+'|')).concat(a);re()})});
   if(k==='out'&&act('out')){host.insertAdjacentHTML('beforeend',`<div class="lg-fk-sub"><span>결제</span><div class="cp-chips" data-fp></div></div>`);mchips(host.querySelector('[data-fp]'),Object.entries(PAY).map(([pk,pn])=>({k:pk,n:pn})),st.lgFP,a=>{st.lgFP=a;re()})}
  });
  r=r.filter(x=>(!fmK(x.kind).length||st.lgFM.includes(x.kind+'|'+x.main))&&(!st.lgFS.length||!st.lgFS.some(f=>f.startsWith(x.kind+'|'+x.main+'|'))||st.lgFS.includes(x.kind+'|'+x.main+'|'+x.sub))&&(!st.lgFP.length||x.kind!=='out'||st.lgFP.includes(x.pay))&&(!st.lgFD||x.date===st.lgFD)&&(!st.lgFW||(x.date>=st.lgFW.split('~')[0]&&x.date<=st.lgFW.split('~')[1]))).sort((a,b)=>b.date.localeCompare(a.date)||String(b.id).localeCompare(String(a.id)));
  const ids=r.map(x=>String(x.id));st.lgHistSelected=(st.lgHistSelected||[]).filter(id=>ids.includes(String(id)));
  const allChecked=ids.length>0&&ids.every(id=>selected.has(id));
  const top=mode==='edit'?`<button type="button" class="btn" data-pal="lav" data-lg-hact="save">저장</button><button type="button" class="btn" data-pal="lav" data-lg-hact="del">삭제</button>`:mode==='del'?`<button type="button" class="btn" data-pal="pale" data-lg-hact="cancel">취소</button><button type="button" class="btn" data-pal="lav" data-lg-hact="bulkdel">선택 삭제</button>`:`<button type="button" class="btn" data-pal="lav" data-lg-hact="edit">수정</button>`;
  $('lgHistActs').innerHTML=top;
  let last='';
  const rowOf=(x,noHead,src)=>{
   const h=(!noHead&&x.date!==last)?(()=>{const dr=(src||r).filter(z=>z.date===x.date),t=k=>dr.filter(z=>z.kind===k).reduce((a,z)=>a+num(z.amount),0),o=t('out'),i=t('in'),sv=t('sav');return `<div class="cp-day lg-dayh"><span>${Number(x.date.slice(5,7))}월 ${Number(x.date.slice(8,10))}일 <small>${'일월화수목금토'[new Date(x.date+'T00:00').getDay()]}요일</small></span><span class="lg-dayt">${i?`<i class="lg-in">+${won(i)}</i>`:''}${sv?`<i class="lg-sav">${won(sv)}</i>`:''}${o?`<i class="lg-out">-${won(o)}</i>`:''}</span></div>`})():'';if(!noHead)last=x.date;
   const cat=[x.main,x.sub].filter(Boolean).join(' › '),pay=x.pay?` · ${PAY[x.pay]}`:'';
   if(mode==='edit'){const C=(cats()[x.kind]||{main:[],sub:{}}),opt=(arr,v)=>[...new Set([...(v?[v]:[]),...arr])].map(o=>`<option value="${esc(o)}" ${o===v?'selected':''}>${esc(o)}</option>`).join('');
    return h+`<div class="cp-row lg-edit-row" data-lg-row="${esc(String(x.id))}" data-kind="${esc(x.kind)}"><input class="field family-date-input" type="text" data-lg-field="date" value="${esc(x.date||'')}" aria-label="날짜"><input class="field cp-main" data-lg-field="item" value="${esc(x.item||'')}" aria-label="내역"><input class="field" type="number" min="0" step="1" data-lg-field="amount" value="${esc(String(x.amount||''))}" aria-label="금액"><button type="button" class="field lg-sel" data-lg-field="main" value="${esc(x.main||'')}">${esc(x.main||'대분류')}</button><button type="button" class="field lg-sel" data-lg-field="sub" value="${esc(x.sub||'')}">${esc(x.sub||'소분류')}</button>${x.kind==='out'?`<button type="button" class="field lg-sel" data-lg-field="pay" value="${esc(x.pay||'card')}">${esc(PAY[x.pay||'card']||x.pay)}</button>`:''}</div></div>`}
   return h+`<div class="cp-row lg-lr">${mode==='del'?`<input type="checkbox" class="cd-ck" data-lg-select="${esc(String(x.id))}" ${selected.has(String(x.id))?'checked':''} aria-label="${esc(x.item)} 선택">`:''}<span class="cp-main lg-nm">${esc(x.item)}${(()=>{const tg=x.fixed?fxTag(fixedList().find(f=>f.id===x.fixed),(x.date||'').slice(0,7)):'';return tg?`<em class="lg-inst">${esc(tg)}</em>`:''})()}</span><i class="lg-ld" aria-hidden="true"></i><b class="${x.kind==='out'&&x.pay==='voucher'?'lg-voucher':'lg-'+x.kind}">${x.kind==='out'?'-':x.kind==='in'?'+':''}${won(x.amount)}</b><small class="lg-sm"><em class="lg-kindtag lk-${esc(x.kind)}">${esc(KINDS[x.kind])}</em>${x.main?esc(x.main):''}${x.sub?' › '+esc(x.sub):''}${pay&&x.kind==='out'?' · '+esc(PAY[x.pay]):''}</small></div>`
  };
  /* 고정지출 + 그 외 내역을 한 창에서: 필터에 따라 보이는 것만 */
  const rF=r.filter(isFixedRec),rO=r.filter(x=>!isFixedRec(x)),showOut=(!anyAct||act('out'))&&(!fmK('out').length||st.lgFM.includes('out|고정지출'));
  const dim=new Date(+y,+m,0).getDate(),allM=monthRows(),fxAll=fixedList();
  const fSum=rF.reduce((a,x)=>a+num(x.amount),0),oOut=rO.filter(x=>x.kind==='out').reduce((a,x)=>a+num(x.amount),0);
  const fxHtml=showOut?`<div class="lg-subh"><span>고정지출</span><small>${won(fSum)}</small></div>${(last='',rF.map(x=>rowOf(x,false,rF)).join(''))}${!rF.length?(fxAll.length?'<div class="cp-empty">조건에 맞는 고정지출이 없어요.</div>':'<div class="cp-empty">입력 화면의 고정지출 설정에서 매달 나가는 돈(월세·보험·통신비 등)을 등록하면 여기에 나와요.</div>'):''}`:'';
  $('lgList').innerHTML=(mode==='del'?`<label class="md-tl-all"><input type="checkbox" data-lg-hact="all" ${allChecked?'checked':''}> 월 전체 선택</label>`:'')+fxHtml+`<div class="lg-subh"><span>그 외 내역</span>${oOut?`<small>지출 ${won(oOut)}</small>`:''}</div>`+(last='',rO.length?rO.map(x=>rowOf(x,false,rO)).join(''):'<div class="cp-empty" style="margin-top:12px">조건에 맞는 기록이 없어요.</div>');
  if(mode==='edit')$('lgList').querySelectorAll('[data-lg-field="date"]').forEach(input=>{const trigger=FamilyPickers.date({input,label:'날짜 선택',short:true});if(trigger)trigger.classList.add('lg-history-date-trigger')});
 }
 /* 상세내역 수정: 대분류·소분류·결제 고르는 창 (테마) */
 function lgPick(btn){
  const row=btn.closest('[data-lg-row]'),C=cats()[row.dataset.kind]||{main:[],sub:{}},f=btn.dataset.lgField,mainB=row.querySelector('[data-lg-field="main"]');
  const opts=f==='pay'?Object.entries(PAY):f==='main'?[['','없음'],...(C.main||[]).map(v=>[v,v])]:[['','없음'],...((C.sub||{})[mainB.value]||[]).map(v=>[v,v])];
  if(btn.value&&!opts.some(o=>o[0]===btn.value))opts.splice(1,0,[btn.value,btn.value]);
  const w=document.createElement('div');w.className='fvc-wrap lg-pick-wrap';
  w.innerHTML=`<div class="fvc-card lg-pick-card" role="dialog"><div class="fvc-title">${f==='main'?'대분류':f==='sub'?'소분류':'결제수단'}</div><div class="cp-chips">${opts.map(([v,n])=>`<button type="button" class="cp-chip${v===btn.value?' on':''}" data-v="${esc(v)}">${esc(n)}</button>`).join('')}</div>${f==='sub'&&opts.length<2?'<div class="cp-empty">이 대분류에는 소분류가 없어요.</div>':''}</div>`;
  w.onclick=e=>{const c=e.target.closest('[data-v]');if(c){const v=c.dataset.v;btn.value=v;btn.textContent=f==='pay'?(PAY[v]||v):(v||(f==='main'?'대분류':'소분류'));if(f==='main'){const sb=row.querySelector('[data-lg-field="sub"]');sb.value='';sb.textContent='소분류'}w.remove();return}if(e.target===w)w.remove()};
  document.body.appendChild(w);
 }
 $('lgList').addEventListener('click',e=>{
  const sel=e.target.closest('.lg-sel');if(sel)return lgPick(sel);
  const add=e.target.closest('[data-fx-add]');if(!add)return;const f=fixedList().find(x=>x.id===add.dataset.fxAdd);if(!f)return;const dim=new Date(+st.lgMonth.slice(0,4),+st.lgMonth.slice(5),0).getDate(),date=`${st.lgMonth}-${String(Math.min(f.day,dim)).padStart(2,'0')}`,a=read('ledger',[]);a.push({id:Date.now().toString(36),date,kind:'out',main:'고정지출',sub:f.sub||'',pay:f.pay||'card',item:f.name,amount:String(num(f.amount)),fixed:f.id});save('ledger',a);toast(`${f.name}을(를) 기록했어요.`);renderLedger();
 });
 $('lgList').onchange=e=>{const m=e.target.closest('[data-lg-field="main"]');if(!m)return;const row=m.closest('[data-lg-row]'),C=(cats()[row.dataset.kind]||{sub:{}}),sel=row.querySelector('[data-lg-field="sub"]');sel.innerHTML='<option value="">소분류</option>'+((C.sub||{})[m.value]||[]).map(o=>`<option value="${esc(o)}">${esc(o)}</option>`).join('')};
 $('lgHist').onclick=e=>{
  const b=e.target.closest('[data-lg-hact]');if(!b)return;const act=b.dataset.lgHact;
  if(act==='edit'){st.lgHistMode='edit';st.lgHistSelected=[];lgHist();return}
  if(act==='del'){st.lgHistMode='del';st.lgHistSelected=[];lgHist();return}
  if(act==='cancel'){st.lgHistMode='';st.lgHistSelected=[];lgHist();return}
  if(act==='save'){
   const edits=[...$('lgList').querySelectorAll('[data-lg-row]')],a=read('ledger',[]);let bad=false;
   edits.forEach(row=>{const id=row.dataset.lgRow,rec=a.find(x=>String(x.id)===id);if(!rec)return;const date=row.querySelector('[data-lg-field="date"]').value,item=row.querySelector('[data-lg-field="item"]').value.trim(),amount=row.querySelector('[data-lg-field="amount"]').value;
    if(!date||!item||!(Number(amount)>0)){bad=true;return}rec.date=date;rec.item=item;rec.amount=String(Math.round(Number(amount)));const f=k=>row.querySelector(`[data-lg-field="${k}"]`);if(f('main'))rec.main=f('main').value;if(f('sub'))rec.sub=f('sub').value;if(f('pay'))rec.pay=f('pay').value });
   if(bad){toast('날짜, 내역, 금액을 확인해 주세요.');return}save('ledger',a);st.lgHistMode='';st.lgHistSelected=[];toast('수정 내용을 저장했어요.');renderLedger();return
  }
  if(act==='bulkdel'){const ids=new Set((st.lgHistSelected||[]).map(String));if(!ids.size){toast('삭제할 내역을 선택해 주세요.');return}if(!confirm(`선택한 ${ids.size}개 내역을 삭제할까요?`))return;save('ledger',read('ledger',[]).filter(x=>!ids.has(String(x.id))));st.lgHistMode='';st.lgHistSelected=[];toast('선택한 내역을 삭제했어요.');lgHist();return}
  if(act==='all'){const visible=[...$('lgList').querySelectorAll('[data-lg-select]')].map(c=>String(c.dataset.lgSelect));st.lgHistSelected=b.checked?visible:[];lgHist();return}
 };
 $('lgList').onchange=e=>{const c=e.target.closest('[data-lg-select]');if(!c)return;const id=String(c.dataset.lgSelect),set=new Set((st.lgHistSelected||[]).map(String));c.checked?set.add(id):set.delete(id);st.lgHistSelected=[...set];lgHist()};
 /* ===== 가계부: 통계 / 예산 / 카드 문자 인식 ===== */
 const PAL=['#c9b6f2','#f4a7c6','#f6d98a','#a8d8c8','#9fc3e8','#f2b8a2','#d6c7ee','#bfe0b0'];
 const tint=(h,k)=>{const n=parseInt(h.slice(1),16),c=[n>>16,n>>8&255,n&255].map(v=>Math.round(v+(255-v)*k));return '#'+c.map(v=>v.toString(16).padStart(2,'0')).join('')};
 const shade=(h,k)=>{const n=parseInt(h.slice(1),16),c=[n>>16,n>>8&255,n&255].map(v=>Math.round(v*(1-k)));return '#'+c.map(v=>v.toString(16).padStart(2,'0')).join('')};
 const catCol=(n,i)=>n==='바우처 사용'?'#c46b9a':PAL[i%PAL.length];
 const sumBy=(arr,f)=>{const m={};arr.forEach(x=>{const k=f(x)||'미분류';m[k]=(m[k]||0)+num(x.amount)});return Object.entries(m).sort((a,b)=>b[1]-a[1])};
 function donut(list,total,pal,lab,only){const PAL_=pal||PAL;
  const R=48,C=2*Math.PI*R;let off=0;
  const seg=list.map(([n,v],i)=>{const l=total?v/total*C:0,color=n==='바우처 사용'?'#c46b9a':PAL_[i%PAL_.length],s=`<circle cx="70" cy="70" r="${R}" fill="none" stroke="${color}" stroke-width="22" stroke-dasharray="${l} ${C-l}" stroke-dashoffset="${-off}" transform="rotate(-90 70 70)"/>`;off+=l;return s}).join('');
  return `<svg viewBox="0 0 140 140" width="150" height="150" class="st-donut" role="img" aria-label="카테고리별 지출"><circle cx="70" cy="70" r="${R}" fill="none" stroke="#f3edf8" stroke-width="22"/>${seg}${only?`<text x="70" y="75" text-anchor="middle" font-size="${lab.length>4?12.5:14}" font-weight="600" fill="#5d4a78">${lab}</text>`:`<text x="70" y="66" text-anchor="middle" font-size="9" fill="#a79bb3">${lab||'총 사용'}</text><text x="70" y="82" text-anchor="middle" font-size="12" font-weight="700" fill="#5d4a78">${total.toLocaleString('ko-KR')}</text>`}</svg>`;
 }
 function bars(rows){
  const W=310,H=160,L=6,B=26,T=30,n=rows.length||1,mx=Math.max(1,...rows.flatMap(r=>[r.in,r.out])),bw=Math.min(16,(W-L*2)/n/2.6),gw=(W-L*2)/n,fmt=v=>v>=10000?Math.round(v/1000)/10+'만':v.toLocaleString('ko-KR');
  const g=rows.map((r,i)=>{const cx=L+gw*i+gw/2,h1=(H-B-T)*r.in/mx,h2=(H-B-T)*r.out/mx,lift=r.in&&r.out&&Math.abs(h1-h2)<10?9:0;
   return `<rect x="${cx-bw-1}" y="${H-B-h1}" width="${bw}" height="${h1}" rx="4" fill="url(#lgGi)"/><rect x="${cx+1}" y="${H-B-h2}" width="${bw}" height="${h2}" rx="4" fill="url(#lgGo)"/><text x="${cx}" y="${H-10}" text-anchor="middle" font-size="9" fill="#a79bb3">${esc(r.label)}</text>${r.in?`<text x="${cx-1}" y="${Math.max(9,H-B-h1-4)}" text-anchor="end" font-size="8" fill="#8b6fc9">${fmt(r.in)}</text>`:''}${r.out?`<text x="${cx+1}" y="${Math.max(9,H-B-h2-4)}" text-anchor="start" font-size="8" fill="#d86b9c">${fmt(r.out)}</text>`:''}`}).join('');
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="기간별 수입 지출"><defs><linearGradient id="lgGi" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#f9f6fe"/><stop offset="0.5" stop-color="#e4d9f8"/><stop offset="1" stop-color="#b196ee"/></linearGradient><linearGradient id="lgGo" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fef3f7"/><stop offset="0.5" stop-color="#fbd8e6"/><stop offset="1" stop-color="#ee86b2"/></linearGradient></defs>${g}</svg><div class="st-legend"><span><i class="lg-li"></i>수입</span><span><i class="lg-lo"></i>지출</span></div>`;
 }
 function periodRows(sp){
  const all=ledgerRows(),sum=(a,k)=>a.filter(x=>x.kind===k&&!(k==='out'&&x.pay==='voucher')).reduce((s,x)=>s+num(x.amount),0);
  if(sp==='week'){const rows=monthRows(),last=new Date(Number(st.lgMonth.slice(0,4)),Number(st.lgMonth.slice(5)),0).getDate(),out=[];for(let s=1;s<=last;s+=7){const e=Math.min(last,s+6),a=rows.filter(x=>{const d=+x.date.slice(8,10);return d>=s&&d<=e});out.push({label:`${s}~${e}일`,in:sum(a,'in'),out:sum(a,'out')})}return out}
  if(sp==='month'){const y=st.lgMonth.slice(0,4),out=[];for(let m=1;m<=12;m++){const a=all.filter(x=>x.date.startsWith(`${y}-${pad(m)}`));out.push({label:m+'월',in:sum(a,'in'),out:sum(a,'out')})}return out}
  const ys=[...new Set(all.map(x=>x.date.slice(0,4)).concat(st.lgMonth.slice(0,4)))].sort();return ys.map(y=>{const a=all.filter(x=>x.date.startsWith(y));return {label:y+'년',in:sum(a,'in'),out:sum(a,'out')}})
 }

 function weekTable(){
  const rows=monthRows().filter(x=>x.kind==='out'&&x.pay!=='voucher'),last=new Date(Number(st.lgMonth.slice(0,4)),Number(st.lgMonth.slice(5)),0).getDate(),nw=Math.ceil(last/7),B=read('ledgerBudget',{total:'',cats:{}});
  const wk=x=>Math.min(nw,Math.floor((+x.date.slice(8,10)-1)/7)+1),ms=[...new Set(rows.map(x=>x.main||'미분류'))];
  if(!ms.length)return '';
  const cell=v=>`<td>${v?v.toLocaleString('ko-KR'):'-'}</td>`;
  return `<div class="st-h">대분류 × 주차</div><div class="st-wrap"><table class="st-tbl"><thead><tr><th>분류</th>${[...Array(nw)].map((_,i)=>`<th>${i+1}주</th>`).join('')}<th>합계</th></tr></thead><tbody>${ms.map(m=>{const a=rows.filter(x=>(x.main||'미분류')===m),t=a.reduce((z,x)=>z+num(x.amount),0),bd=num(B.cats[m]);return `<tr><td>${esc(m)}${bd?`<small class="${t>bd?'ov':'ok'}">${t>bd?'▲':'▼'}${Math.abs(t-bd).toLocaleString('ko-KR')}</small>`:''}</td>${[...Array(nw)].map((_,i)=>cell(a.filter(x=>wk(x)===i+1).reduce((z,x)=>z+num(x.amount),0))).join('')}<td><b>${t.toLocaleString('ko-KR')}</b></td></tr>`}).join('')}</tbody></table></div>`;
 }
 function lgStat(){
  const rows=monthRows(),isVoucher=x=>x.kind==='out'&&x.pay==='voucher',voucher=rows.filter(isVoucher).reduce((s,x)=>s+num(x.amount),0),sum=k=>rows.filter(x=>x.kind===k&&!(k==='out'&&isVoucher(x))).reduce((s,x)=>s+num(x.amount),0);
  const inc=sum('in'),out=sum('out'),sav=sum('sav'),bal=inc-out-sav;
  const outs=rows.filter(x=>x.kind==='out'&&!isVoucher(x)),mainList=sumBy(outs,x=>x.main),chartList=[...mainList,...(voucher?[['바우처 사용',voucher]]:[])],chartTotal=out+voucher;
  const sp=st.lgSP==='year'?'year':'month', /* 주별은 월별 안의 '주별 지출'로 합침 (예전 주별 화면 코드는 남겨 둠) */days=new Date(Number(st.lgMonth.slice(0,4)),Number(st.lgMonth.slice(5)),0).getDate();
  let body='';
  if(sp==='month'){body=lgMonthDetail(rows,inc,out,sav,voucher,days)
  }else if(sp==='year'){body=lgYearDetail()
  }else{const r=periodRows(sp);if(false&&st.lgMHm!==st.lgMonth){st.lgMH=Number(st.lgMonth.slice(5))>6?1:0;st.lgMHm=st.lgMonth}const mh=sp==='month'?st.lgMH:0;body=`<div class="st-h">${sp==='week'?Number(st.lgMonth.slice(5))+'월 주별':sp==='month'?st.lgMonth.slice(0,4)+'년 월별':'연별'} 수입·지출</div>${sp==='month'?'<div id="lgMH" class="cp-chips"></div>':''}${bars(sp==='month'?r.slice(mh*6,mh*6+6):r)}<div class="st-list">${sp==='week'?weekTable():''}${r.filter(x=>x.in||x.out).map(x=>`<div class="st-lrow"><span>${esc(x.label)}</span><b>지출 ${won(x.out)}</b><em>수입 ${won(x.in)}</em></div>`).join('')||'<div class="cp-empty">기록이 없어요.</div>'}</div>`}
  const monthNav=$('lgMonth').closest('.cal-head.cp-month');$('lgTabs').parentElement.before(monthNav); /* innerHTML 덮어쓰기 전에 빼 둠 */
  const topSum=sp==='year'?'':`<div class="cp-summary st-sum"><span>수입 <b class="lg-in">${won(inc)}</b></span><span>지출 <b class="lg-out">${won(out)}</b></span><span>바우처 사용 <b class="lg-voucher">${won(voucher)}</b></span><span>저축 <b class="lg-sav">${won(sav)}</b></span><span>남은 돈 <b>${bal<0?'-':''}${won(Math.abs(bal))}</b></span></div><div class="st-note">${inc?`저축률 ${Math.round(sav/inc*100)}% · 지출률 ${Math.round(out/inc*100)}%`:'수입을 입력하면 저축률이 계산돼요.'} · 하루 평균 지출 ${won(Math.round(out/days))}</div>`;
  $('lgStats').innerHTML=`${topSum}<div id="lgSP" class="cp-chips"></div><div id="lgNavSlot"></div>${body}`;
  $('lgNavSlot').replaceWith(monthNav);monthNav.style.display='';
  if(sp==='year')$('lgMonth').textContent=st.lgMonth.slice(0,4)+'년';
  $('lgHist').hidden=sp==='year';if(sp!=='year')lgHist();
  chips($('lgSP'),[{k:'month',n:'월별'},{k:'year',n:'연별'}],sp,k=>{st.lgSP=k;lgStat()});
  if(sp==='month')lgMonthBind();
 }
 /* ===== 월별 통계: 한 달씩 (위 ‹ › 또는 옆으로 밀어서 넘김) ===== */
 function fixedList(){return read('ledgerFixed',[])||[]}
 /* 고정지출 칸 = 대분류가 '고정지출'인 지출 (입력·수정에서 대분류를 바꾸면 칸도 따라 움직임) */
 function isFixedRec(x){return x.kind==='out'&&x.main==='고정지출'}
 const ymAdd=(ym,n)=>{let [y,m]=ym.split('-').map(Number);m+=n;y+=Math.floor((m-1)/12);m=((m-1)%12+12)%12+1;return `${y}-${String(m).padStart(2,'0')}`},ymDiff=(a,b)=>{const [ay,am]=a.split('-').map(Number),[by,bm]=b.split('-').map(Number);return (by-ay)*12+bm-am},ymTxt=ym=>ym?`${ym.slice(0,4)}.${ym.slice(5)}`:'';
 /* 고정지출 설정의 반복 기간: start(시작 달) ~ end(끝 달, 없으면 계속), inst(할부 개월 수) */
 /* 고정지출 자동 기록: 결제일이 지난 달은 저절로 기록 (기록한 달은 done에 남겨서, 지운 기록이 다시 생기지 않게) */
 function fxAuto(){const fx=fixedList();if(!fx.length)return;const t=today(),tym=t.slice(0,7),a=read('ledger',[]);let ch=false,chF=false,n=0;
  fx.forEach(f=>{if(!f.start){f.start=tym;chF=true}f.done=f.done||[];const end=fxEnd(f);
   for(let ym=f.start,g=0;g<120&&ym<=tym&&(!end||ym<=end);g++,ym=ymAdd(ym,1)){if(f.done.includes(ym))continue;
    const dim=new Date(+ym.slice(0,4),+ym.slice(5),0).getDate(),date=`${ym}-${String(Math.min(f.day,dim)).padStart(2,'0')}`;if(date>t)continue;
    if(!a.some(x=>x.fixed===f.id&&String(x.date||'').startsWith(ym))){a.push({id:Date.now().toString(36)+'f'+(n++),date,kind:'out',main:'고정지출',sub:f.sub||'',pay:f.pay||'card',item:f.name,amount:String(num(f.amount)),fixed:f.id});ch=true}
    f.done.push(ym);chF=true}});
  if(ch)save('ledger',a);if(chF)save('ledgerFixed',fx)}
 function fxEnd(f){return f.inst?ymAdd(f.start||'2000-01',f.inst-1):(f.end||'')}
 function fxActive(f,ym){return (!f.start||ym>=f.start)&&(!fxEnd(f)||ym<=fxEnd(f))}
 function fxTag(f,ym){if(!f)return '';if(f.inst){const n=ymDiff(f.start,ym)+1;return n>=1&&n<=f.inst?`할부 ${n}/${f.inst}`:''}return f.end?`~${ymTxt(f.end)}`:''}
 function lgMonthDetail(rows,inc,out,sav,voucher,days){
  const [y,m]=st.lgMonth.split('-').map(Number),mx=Math.max(1,inc,out,voucher,sav);
  /* 1) 총수입·총지출·총저축 막대 */
  /* 바우처를 쓴 달은 바우처 막대를 따로 (지출 막대는 바우처를 뺀 금액) */
  const B=[['수입',inc,'lgGi','#8b6fc9','in'],['지출',out,'lgGo','#d86b9c','out'],...(voucher?[['바우처',voucher,'lgGv','#c46b9a','voucher']]:[]),['저축',sav,'lgGs','#c99a1e','sav']],W=132,H=150,T=22,BT=18,bw=B.length>3?24:30,gap=(W-bw*B.length)/(B.length+1);
  const svg=`<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="${m}월 수입 지출 저축"><defs><linearGradient id="lgGi" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#f9f6fe"/><stop offset="1" stop-color="#b196ee"/></linearGradient><linearGradient id="lgGo" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fef3f7"/><stop offset="1" stop-color="#ee86b2"/></linearGradient><linearGradient id="lgGs" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#f2c94c"/></linearGradient><linearGradient id="lgGv" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fbeef4"/><stop offset="1" stop-color="#c46b9a"/></linearGradient></defs>${B.map(([n,v,g,c,k],i)=>{const h=Math.max(v?3:0,(H-T-BT)*v/mx),x=gap+(bw+gap)*i;return `<g ${k==='voucher'?'data-fp-go="voucher"':`data-fk-go="${k}"`} class="lg-tap"><rect x="${x-gap/2}" y="0" width="${bw+gap}" height="${H}" fill="transparent"/><rect x="${x}" y="${H-BT-h}" width="${bw}" height="${h}" rx="8" fill="url(#${g})"/><text x="${x+bw/2}" y="${H-BT-h-5}" text-anchor="middle" font-size="8.5" fill="${c}">${v>=10000?Math.round(v/1000)/10+'만':won(v)}</text><text x="${x+bw/2}" y="${H-5}" text-anchor="middle" font-size="9.5" fill="#8d849d">${n}</text></g>`}).join('')}</svg>`;
  /* 2) 결제수단별 */
  const outsAll=rows.filter(x=>x.kind==='out'),pays=sumBy(outsAll,x=>x.pay||'기타'),tot=outsAll.reduce((s2,x)=>s2+num(x.amount),0);
  const PPc=['#ee86b2','#c9b6f2','#f6d98a','#a8d8c8','#9fc3e8','#f2b8a2'];
  /* 3) 작은 달력: 지출 있는 날 / 없는 날 */
  const DS=lgPDays(st.lgMonth),IX={};DS.forEach((d,i)=>IX[d]=i+1);days=DS.length;const dw=k=>new Date(DS[k-1]+'T12:00').getDay();
  const dm={};outsAll.forEach(x=>{const d=IX[x.date];if(d)dm[d]=(dm[d]||0)+num(x.amount)});
  const lead=dw(1),tdy=today(),spentN=Object.keys(dm).length;
  /* 주(일~토)마다 지출 합계: 달력 오른쪽에 가로 막대로 */
  const wk=[];{let d=1;while(d<=days){const e=Math.min(days,d+6-dw(d));wk.push([d,e]);d=e+1}}
  const wkey=([a,b])=>`${DS[a-1]}~${DS[b-1]}`;
  const wOut=wk.map(([a,b])=>outsAll.filter(x=>{const dd=IX[x.date]||0;return dd>=a&&dd<=b}).reduce((s2,x)=>s2+num(x.amount),0)),wmx=Math.max(1,...wOut);
  const wBar=k=>`<span class="lmc-wb lg-tap${st.lgFW===wkey(wk[k])?' sel':''}" data-fw-go="${wkey(wk[k])}" title="${k+1}주 ${won(wOut[k])}"><span class="lmc-wt"><i style="width:${wOut[k]?Math.max(4,wOut[k]/wmx*100):0}%"></i></span><small>${wOut[k]?won(wOut[k]):'-'}</small></span>`;
  let cal=['일','월','화','수','목','금','토'].map((w,i)=>`<b class="lmc-w${i===0?' su':i===6?' sa':''}">${w}</b>`).join('')+'<i></i>'+'<i></i>'.repeat(lead);
  for(let d=1,wi=0;d<=days;d++){const ds=DS[d-1],dn=+ds.slice(8,10);cal+=`<span class="lmc-d lg-tap ${dm[d]?'spend':''}${st.lgFD===ds?' sel':''}" data-fd-go="${ds}" title="${dn}일 ${won(dm[d]||0)}"><em>${dn===1&&d>1?`<small class="lmc-m">${+ds.slice(5,7)}/</small>`:''}${dn}</em></span>`;
   if(d===wk[wi][1]){const dow=dw(d);cal+='<i></i>'.repeat(6-dow)+wBar(wi);wi++}}
  const passed=DS.filter(x=>x<=tdy).length;
  /* 4) 고정지출 / 그 외 */
  /* 5) 카테고리별 지출 (동그라미) + 일별 지출 */
  const outsC=outsAll.filter(x=>x.pay!=='voucher'),cList=[...sumBy(outsC,x=>x.main),...(voucher?[['바우처 사용',voucher]]:[])],cTot=out+voucher;
  /* 항목별로 1주·2주… 금액을 가로로 */
  const wkLine=src=>{const parts=wk.map(([a,b],k)=>[k+1,src.filter(x=>{const dd=IX[x.date]||0;return dd>=a&&dd<=b}).reduce((s2,x)=>s2+num(x.amount),0)]);return `<div class="lg-cat-wk" style="grid-template-columns:repeat(${parts.length},minmax(0,1fr))">${parts.map(([k,v2])=>`<span${v2?'':' class="z"'}><small>${k}주</small><b>${v2?v2.toLocaleString('ko-KR'):'-'}</b></span>`).join('')}</div>`};
  const payHtml=pays.length?`<div class="st-list lg-wl">${pays.map(([n,v],i)=>`<div class="st-lrow lg-tap" data-fp-go="${esc(n)}"><i style="background:${PPc[i%PPc.length]}"></i><span>${esc(PAY[n]||n)}</span><b>${won(v)}</b><em>${tot?Math.round(v/tot*100):0}%</em></div>${wkLine(outsAll.filter(x=>(x.pay||'기타')===n))}`).join('')}</div>`:'<div class="cp-empty">이 달의 지출이 없어요.</div>';
  const figs=`<div class="lg-figs"><div class="lg-fig">${svg}</div><div class="lg-fig">${cList.length?donut(cList,cTot,null,'카테고리별',true):donut([],0,null,'카테고리별',true)}</div><div class="lg-fig">${pays.length?donut(pays.map(([n,v])=>[PAY[n]||n,v]),tot,PPc,'결제수단별',true):donut([],0,PPc,'결제수단별',true)}</div></div>`;
  const catBox=cList.length?`<div class="st-list lg-wl">${cList.map(([nm,v],i)=>`<div class="st-lrow lg-tap" ${nm==='바우처 사용'?'data-fp-go="voucher"':`data-fm-go="${esc(nm)}"`}><i style="background:${catCol(nm,i)}"></i><span>${esc(nm)}</span><b>${won(v)}</b><em>${cTot?Math.round(v/cTot*100):0}%</em></div>${wkLine(nm==='바우처 사용'?outsAll.filter(x=>x.pay==='voucher'):outsC.filter(x=>x.main===nm))}`).join('')}</div>`:'<div class="cp-empty">이 달의 지출이 없어요.</div>';
  const dmC={};outsC.forEach(x=>{const d=IX[x.date];if(d)dmC[d]=(dmC[d]||0)+num(x.amount)});const dmx=Math.max(1,...Object.values(dmC));
  const dBars=`<div class="st-days lg-days">${[...Array(days)].map((_,i)=>`<i class="lg-tap${dmC[i+1]?' on':''}" data-fd-go="${DS[i]}" title="${+DS[i].slice(8,10)}일 ${won(dmC[i+1]||0)}" style="height:${dmC[i+1]?Math.max(4,Math.round(dmC[i+1]/dmx*56)):2}px;${dmC[i+1]?'':'background:#efe7f6'}"></i>`).join('')}</div><div class="st-axis"><span>1일</span><span>${Math.ceil(days/2)}일</span><span>${days}일</span></div>`;
  return `<div class="lg-md" id="lgMD">
   <div class="lg-mcal lg-mcal-wk"><div class="st-h lg-mcal-t">${m}월 한눈에 <small>쓴 날 ${spentN}일 · 안 쓴 날 ${Math.max(0,passed-Object.keys(dm).filter(d=>+d<=passed).length)}일</small></div><div class="st-h lg-mcal-t lg-mcal-tw">주별 지출</div>${cal}</div>
   <div class="st-h">일별 지출</div>${dBars}
   <div class="st-h">이번 달 돈 흐름 <small>수입·지출·저축 · 카테고리 · 결제수단</small></div>${figs}
   <div class="st-h">카테고리별 주간 지출</div>${catBox}
   <div class="st-h">결제수단별 주간 지출</div>${payHtml}
  </div>`;
 }
 /* ===== 연별 통합: 그해 전체 ===== */
 function lgYearDetail(){
  const Y=st.lgMonth.slice(0,4),yr=ledgerRows().filter(x=>String(x.date||'').startsWith(Y)),n=x=>num(x.amount);
  const by=k=>yr.filter(x=>x.kind===k),tIn=by('in').reduce((a,x)=>a+n(x),0),tSav=by('sav').reduce((a,x)=>a+n(x),0),tOut=by('out').reduce((a,x)=>a+n(x),0);
  const tVou=by('out').filter(x=>x.pay==='voucher').reduce((a,x)=>a+n(x),0),tOutC=tOut-tVou,tBal=tIn-tOutC-tSav,tdy=today(),yDays=Y<tdy.slice(0,4)?((+Y%4===0&&+Y%100!==0)||+Y%400===0?366:365):Y===tdy.slice(0,4)?Math.round((new Date(tdy)-new Date(Y+'-01-01'))/864e5)+1:0;
  const short=v=>v>=100000000?Math.round(v/10000000)/10+'억':v>=10000?Math.round(v/1000)/10+'만':String(v);
  /* 월별 수입·저축·지출 막대 (12달) */
  const M=[...Array(12)].map((_,i)=>{const mk=`${Y}-${String(i+1).padStart(2,'0')}`,f=k=>by(k).filter(x=>x.date.startsWith(mk)).reduce((a,x)=>a+n(x),0);return {m:i+1,in:f('in'),sav:f('sav'),out:f('out')}});
  const mx=Math.max(1,...M.flatMap(r=>[r.in,r.sav,r.out])),W=340,H=170,T=18,BT=18,gw=W/12,bw=Math.min(7,gw/3.6);
  const yBars=`<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="${Y}년 월별 수입 저축 지출"><defs><linearGradient id="lyIn" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ece4fb"/><stop offset="1" stop-color="#a98bf0"/></linearGradient><linearGradient id="lySav" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff4cf"/><stop offset="1" stop-color="#f2c94c"/></linearGradient><linearGradient id="lyOut" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fde9f1"/><stop offset="1" stop-color="#ee86b2"/></linearGradient></defs>${[0.25,0.5,0.75,1].map(f=>`<line x1="0" x2="${W}" y1="${H-BT-(H-T-BT)*f}" y2="${H-BT-(H-T-BT)*f}" stroke="#f1ebf6" stroke-width="1"/>`).join('')}${M.map((r,i)=>{const cx=gw*i+gw/2,hh=v=>(H-T-BT)*v/mx;return [['in','lyIn',-1],['sav','lySav',0],['out','lyOut',1]].map(([k,g,o])=>{const h=hh(r[k]);return h?`<rect x="${cx+o*(bw+1)-bw/2}" y="${H-BT-h}" width="${bw}" height="${h}" rx="2.5" fill="url(#${g})"><title>${r.m}월 ${KINDS[k]} ${won(r[k])}</title></rect>`:''}).join('')+`<text x="${cx}" y="${H-5}" text-anchor="middle" font-size="9" fill="#a79bb3">${r.m}월</text>`}).join('')}</svg>`;
  /* 동그라미 3개: 저축 항목 · 수입 항목 · 결제수단 */
  const item=x=>x.sub||x.main||x.item||'미분류';
  const ring=(title,list,total,pal,lab,cls)=>`<div class="ly-ring"><div class="ly-rt">${title}</div>${list.length?`${donut(list,total,pal,lab)}<div class="ly-leg">${list.slice(0,6).map(([nm,v],i)=>`<span><i style="background:${pal[i%pal.length]}"></i>${esc(nm)}<b class="${cls}">${total?Math.round(v/total*100):0}%</b></span>`).join('')}</div>`:'<div class="cp-empty">기록이 없어요.</div>'}</div>`;
  const savL=sumBy(by('sav'),item),inL=sumBy(by('in'),item),payL=sumBy(by('out'),x=>PAY[x.pay]||x.pay||'기타'),payT=payL.reduce((a,[,v])=>a+v,0);
  const PS=['#f2c94c','#f7dc8a','#fbeab8','#e0b23a','#fdf2cf','#f5d36e'],PI=['#a98bf0','#c9b6f2','#e2d6f8','#8a6fd6','#d6c7ee','#b9a3e8'],PP=['#ee86b2','#f4a7c6','#f9cfe0','#d96a98','#fbe0eb','#f2b8a2'];
  /* 지출 대분류 가로 막대 */
  const catL=sumBy(by('out'),x=>x.main||'미분류'),cmx=Math.max(1,...catL.map(([,v])=>v));
  const catHtml=catL.length?`<div class="ly-cats">${catL.map(([nm,v],i)=>{const c=catCol(nm,i);return `<div class="ly-cat"><span>${esc(nm)}</span><div class="ly-track"><i style="width:${Math.max(2,v/cmx*100)}%;background:linear-gradient(90deg,${tint(c,.65)},${c} 60%,${shade(c,.12)})"></i></div><b>${won(v)}</b></div>`}).join('')}</div>`:'<div class="cp-empty">지출 기록이 없어요.</div>';
  /* 월별 요약표 */
  const tbl=`<div class="ly-tbl"><div class="ly-tr ly-th"><span>월</span><span class="lg-in">수입</span><span class="lg-sav">저축</span><span class="lg-out">지출</span></div>${M.filter(r=>r.in||r.sav||r.out).map(r=>`<div class="ly-tr"><span>${r.m}월</span><span>${short(r.in)}</span><span>${short(r.sav)}</span><span>${short(r.out)}</span></div>`).join('')}<div class="ly-tr ly-tf"><span>월평균</span><span>${short(Math.round(tIn/12))}</span><span>${short(Math.round(tSav/12))}</span><span>${short(Math.round(tOut/12))}</span></div></div>`;
  return `<div class="ly">
   <div class="ly-tot"><div class="ly-t in"><small>총 수입</small><b>${won(tIn)}</b></div><div class="ly-t sav"><small>총 저축</small><b>${won(tSav)}</b></div><div class="ly-t out"><small>총 지출</small><b>${won(tOutC)}</b></div></div>
   <div class="ly-sub"><span>바우처 사용 <b class="lg-voucher">${won(tVou)}</b></span><span>남은 돈 <b>${tBal<0?'-':''}${won(Math.abs(tBal))}</b></span></div>
   <div class="st-note ly-note">${tIn?`저축률 ${Math.round(tSav/tIn*100)}% · 지출률 ${Math.round(tOutC/tIn*100)}%`:'수입을 입력하면 저축률이 계산돼요.'}${yDays?` · 하루 평균 지출 ${won(Math.round(tOutC/yDays))}`:''}</div>
   <div class="st-h">월별 수입 · 저축 · 지출</div>${yBars}<div class="st-legend"><span><i class="lg-li"></i>수입</span><span><i class="ly-ls"></i>저축</span><span><i class="lg-lo"></i>지출</span></div>
   <div class="ly-rings">${ring('저축 항목',savL,tSav,PS,'총 저축','lg-sav')}${ring('수입 항목',inL,tIn,PI,'총 수입','lg-in')}${ring('결제수단별',payL,payT,PP,'총 지출','lg-out')}</div>
   <div class="st-h">지출 대분류</div>${catHtml}
   <div class="st-h">월별 요약</div>${tbl}
  </div>`;
 }
 function lgMonthBind(){
  const md=$('lgMD');if(!md)return;
  /* 옆으로 밀어서 한 달씩 */
  let sx=0,sy=0;md.addEventListener('touchstart',e=>{const t=e.touches[0];sx=t.clientX;sy=t.clientY},{passive:true});
  md.addEventListener('touchend',e=>{const t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5){(dx<0?$('lgNext'):$('lgPrev')).click()}},{passive:true});
  md.addEventListener('click',e=>{
   /* 누르면 아래 내역에서 그것만 보기 (한 번 더 누르면 해제) */
   const t=e.target.closest('[data-fd-go],[data-fw-go],[data-fk-go],[data-fm-go],[data-fp-go]');if(!t)return;
   const go=()=>{st.lgHistSelected=[];lgStat();const h=$('lgHistH');if(h)h.scrollIntoView({behavior:'smooth',block:'start'})};
   if(t.dataset.fdGo){st.lgFW='';st.lgFD=st.lgFD===t.dataset.fdGo?'':t.dataset.fdGo;return go()}
   if(t.dataset.fwGo){st.lgFD='';st.lgFW=st.lgFW===t.dataset.fwGo?'':t.dataset.fwGo;return go()}
   if(t.dataset.fkGo){const k=t.dataset.fkGo;st.lgFK=(st.lgFK.length===1&&st.lgFK[0]===k)?[]:[k];st.lgFM=[];st.lgFS=[];st.lgFP=[];return go()}
   if(t.dataset.fmGo){const km='out|'+t.dataset.fmGo,on=st.lgFM.length===1&&st.lgFM[0]===km;st.lgFK=on?[]:['out'];st.lgFM=on?[]:[km];st.lgFS=[];st.lgFP=[];return go()}
   if(t.dataset.fpGo){const k=t.dataset.fpGo,on=st.lgFP.length===1&&st.lgFP[0]===k&&!st.lgFM.length;st.lgFK=on?[]:['out'];st.lgFM=[];st.lgFS=[];st.lgFP=on?[]:[k];return go()}
  });
 }
 /* 고정지출 설정 */
 function lgFixedSheet(){
  /* 고정지출 = 대분류. 소분류는 설정해 둔 것 중에서 고르고, 반복 기간(계속/끝나는 달/할부)을 정함 */
  const w=document.createElement('div');w.className='fvc-wrap lg-fx-wrap';
  const nowYM=today().slice(0,7);let pay='card',sub='',mode='keep',endYM=ymAdd(nowYM,11),startYM=nowYM,inst=12,addingSub=false;
  const subs=()=>{const C=cats();return ((C.out&&C.out.sub)||{})['고정지출']||[]};
  const stepper=(k,label)=>`<div class="lg-fx-step"><button type="button" class="btn" data-pal="pink" data-step="${k}" data-d="-1" aria-label="${label} 줄이기">‹</button><b data-stepv="${k}"></b><button type="button" class="btn" data-pal="pink" data-step="${k}" data-d="1" aria-label="${label} 늘리기">›</button></div>`;
  const keep=()=>{const o={};w.querySelectorAll('[data-fx]').forEach(i=>o[i.dataset.fx]=i.value);return o};
  const draw=(vals)=>{const fx=fixedList(),sl=subs();vals=vals||{};
   w.innerHTML=`<div class="fvc-card lg-fx-card" role="dialog" aria-label="고정지출 설정"><div class="fvc-title">고정지출 설정</div>
    <div class="lg-fx-list">${fx.length?fx.map(f=>{const tg=fxTag(f,nowYM),ended=fxEnd(f)&&fxEnd(f)<nowYM;return `<div class="lg-fx-row${ended?' ended':''}"><span class="lg-fx-d">매달 ${f.day}일</span><span class="lg-fx-n">${esc(f.name)}${tg&&f.inst?`<em class="lg-inst">${tg}</em>`:ended?'<em class="lg-inst done">끝남</em>':''}<small>${f.sub?esc(f.sub)+' · ':''}${esc(PAY[f.pay]||'')}${f.inst?` · ${ymTxt(f.start)}~${ymTxt(fxEnd(f))}`:f.end?` · ~${ymTxt(f.end)}`:' · 계속'}</small></span><b>${won(num(f.amount))}</b><button type="button" class="btn" data-pal="pale" data-fx-del="${esc(f.id)}">삭제</button></div>`}).join(''):'<div class="cp-empty">아직 없어요. 아래에서 추가해 주세요.</div>'}</div>
    <div class="lg-fx-form">
     <div class="lg-fx-two"><input class="field" data-fx="name" placeholder="이름 (예: 월세)" value="${esc(vals.name||'')}"><input class="field" data-fx="amount" inputmode="numeric" placeholder="금액" value="${esc(vals.amount||'')}"></div>
     <div class="lg-fx-line"><span>소분류</span><div class="cp-chips">${sl.map(v=>`<button type="button" class="cp-chip${sub===v?' on':''}" data-fx-sub="${esc(v)}">${esc(v)}</button>`).join('')}${sl.length?'':'<span class="lg-fx-nosub">가계부 설정 › 고정지출에서 소분류를 추가해 주세요</span>'}</div></div>
     <div class="lg-fx-line"><span>결제</span><div class="cp-chips">${['cash','card'].map(k=>`<button type="button" class="cp-chip${pay===k?' on':''}" data-fx-pay="${k}">${esc(PAY[k])}</button>`).join('')}</div></div>
     <div class="lg-fx-line"><span>날짜</span><div class="lg-fx-day">매달 <input class="field" data-fx="day" inputmode="numeric" maxlength="2" placeholder="25" value="${esc(vals.day||'')}"> 일</div></div>
     <div class="lg-fx-line"><span>반복</span><div class="cp-chips">${[['keep','계속'],['end','끝나는 달'],['inst','할부']].map(([k,n])=>`<button type="button" class="cp-chip${k==='inst'?' lg-fx-inst':''}${mode===k?' on':''}" data-fx-mode="${k}">${n}</button>`).join('')}</div></div>
     ${mode==='end'?`<div class="lg-fx-line sub"><span>끝 달</span>${stepper('end','끝 달')}<small>까지 매달</small></div>`:''}
     ${mode==='inst'?`<div class="lg-fx-line sub"><span>시작</span>${stepper('start','시작 달')}</div><div class="lg-fx-line sub"><span>개월</span>${stepper('inst','할부 개월')}</div><div class="lg-fx-instsum"></div>`:''}
    </div>
    <div class="fvc-act"><button type="button" class="btn" data-pal="lav" data-fx-save>추가</button><button type="button" class="btn" data-pal="pale" data-fx-close>닫기</button></div></div>`;
   paint()};
  const paint=()=>{const v=k=>w.querySelector(`[data-stepv="${k}"]`);if(v('end'))v('end').textContent=ymTxt(endYM);if(v('start'))v('start').textContent=ymTxt(startYM);if(v('inst'))v('inst').textContent=inst+'개월';const sm=w.querySelector('.lg-fx-instsum');if(sm)sm.textContent=`${ymTxt(startYM)}~${ymTxt(ymAdd(startYM,inst-1))} · 내역에 '할부 1/${inst}'로 표시`};
  draw();document.body.append(w);
  /* 키패드가 올라오면 보이는 화면 높이에 맞춰 창을 올림 */
  const vv=window.visualViewport,fit=()=>{if(!vv)return;w.style.height=vv.height+'px';w.style.top=vv.offsetTop+'px';w.classList.toggle('kb',vv.height<window.innerHeight*0.8)};
  if(vv){vv.addEventListener('resize',fit);vv.addEventListener('scroll',fit);fit()}
  w.addEventListener('focusin',e=>{if(e.target.matches('input'))setTimeout(()=>e.target.scrollIntoView({block:'center',behavior:'smooth'}),250)});
  const close=()=>{if(vv){vv.removeEventListener('resize',fit);vv.removeEventListener('scroll',fit)}w.remove();renderLedger()};
  w.onclick=e=>{if(e.target===w||e.target.closest('[data-fx-close]'))return close();
   const pb=e.target.closest('[data-fx-pay]');if(pb){pay=pb.dataset.fxPay;w.querySelectorAll('[data-fx-pay]').forEach(b=>b.classList.toggle('on',b===pb));return}
   const sb=e.target.closest('[data-fx-sub]');if(sb){sub=sub===sb.dataset.fxSub?'':sb.dataset.fxSub;w.querySelectorAll('[data-fx-sub]').forEach(b=>b.classList.toggle('on',b.dataset.fxSub===sub));return}
   const mb=e.target.closest('[data-fx-mode]');if(mb){mode=mb.dataset.fxMode;draw(keep());return}
   const st2=e.target.closest('[data-step]');if(st2){const d=+st2.dataset.d,k=st2.dataset.step;if(k==='end'){endYM=ymAdd(endYM,d);if(endYM<nowYM)endYM=nowYM}else if(k==='start')startYM=ymAdd(startYM,d);else inst=Math.max(2,Math.min(60,inst+d));paint();return}
   const del=e.target.closest('[data-fx-del]');if(del){save('ledgerFixed',fixedList().filter(f=>f.id!==del.dataset.fxDel));draw(keep());return}
   if(e.target.closest('[data-fx-save]')){const k=keep(),name=(k.name||'').trim(),amount=(k.amount||'').replace(/\D/g,''),dd=parseInt(k.day,10);
    if(!name||!amount||!dd){toast('이름, 금액, 날짜를 입력해 주세요.');return}
    const a=fixedList(),f={id:'fx'+Date.now().toString(36),name,sub,amount,day:Math.min(31,Math.max(1,dd)),main:'고정지출',pay,start:mode==='inst'?startYM:nowYM};
    if(mode==='end')f.end=endYM;if(mode==='inst')f.inst=inst;
    a.push(f);a.sort((x,y)=>x.day-y.day);save('ledgerFixed',a);
    try{const C=cats();if(!C.out.main.includes('고정지출')){C.out.main.push('고정지출');save('ledgerCats',C)}}catch(err){}
    sub='';draw()}};
 }
 /* 예산 */
 function lgBud(){
  const allBudgets=read('ledgerBudgets',{}),legacyBudget=read('ledgerBudget',{total:'',cats:{}}),B=allBudgets[st.lgMonth]||(st.lgMonth===today().slice(0,7)?legacyBudget:{total:'',cats:{}}),C=cats().out.main;
  const ledger=ledgerRows(),monthSpend=m=>ledger.filter(x=>(x.date||'')>=lgPS(m)&&(x.date||'')<=lgPE(m)&&x.kind==='out'&&x.pay!=='voucher').reduce((s,x)=>s+num(x.amount),0);
  const monthBudget=m=>allBudgets[m]||(m===today().slice(0,7)?legacyBudget:{total:'',cats:{}});
  const [ty,tm]=st.lgMonth.split('-').map(Number);let cy=ty,cm=tm-1;if(cm<1){cm=12;cy--}
  const keys=Object.keys(allBudgets).filter(k=>/^\d{4}-\d{2}$/.test(k)).sort();
  const startKey=keys[0]||`${cy}-${String(cm).padStart(2,'0')}`;let [sy,sm]=startKey.split('-').map(Number),carry=0;
  for(let guard=0;guard<240&&(sy<cy||(sy===cy&&sm<=cm));guard++){
    const m=`${sy}-${String(sm).padStart(2,'0')}`,mb=monthBudget(m);
    carry=Math.max(0,carry+num(mb.total)-monthSpend(m));
    sm++;if(sm>12){sm=1;sy++}
  }
  const carryIn=carry,monthly=num(B.total),available=carryIn+monthly,spent=monthSpend(st.lgMonth),remaining=available-spent;
  const spentCats=monthRows().filter(x=>x.kind==='out'&&x.pay!=='voucher'),spentBy=sumBy(spentCats,x=>x.main),sp=n=>(spentBy.find(s=>s[0]===n)||[0,0])[1];
  const bar=(lab,b,u)=>{const p=b?Math.min(100,u/b*100):0,over=b&&u>b;return `<div class="st-bar"><div class="st-top"><span>${esc(lab)}</span><b>${won(u)} / ${b?won(b):'미설정'}${b?` · ${Math.round(u/b*100)}%`:''}</b></div>${b?`<div class="st-diff ${over?'ov':'ok'}">${over?'▲ '+won(u-b)+' 초과':'▼ '+won(b-u)+' 남음'}</div>`:''}<div class="st-track"><i class="${over?'over':''}" style="width:${p}%"></i></div></div>`};
  $('lgBudget').innerHTML=`<div class="cp-summary st-sum lg-budget-summary">
  <span class="lg-budget-available">${Number(st.lgMonth.slice(5))}월 사용 가능 금액 <b>${won(available)}</b></span><span class="lg-budget-monthly">이번 달 예산 <b>${B.total?won(monthly):'미설정'}</b></span>
  <span class="lg-budget-carry">전월 이월금 <b>${won(carryIn)}</b></span><span class="lg-budget-used">사용금액 <b class="lg-out">${won(spent)}</b></span><span class="lg-budget-remaining">남은금액 <b class="${remaining<0?'lg-out':''}">${remaining<0?'-':''}${won(Math.abs(remaining))}</b></span></div>
  ${bar('사용 가능 금액',available,spent)}${C.map(c=>bar(c,num(B.cats&&B.cats[c]),sp(c))).join('')}
  <div class="st-h">예산 정하기</div><div class="lg-budget-inputs"><div><label class="muted">이번 달 예산 (원)</label><input id="lgBTotal" class="field" inputmode="numeric" placeholder="예: 1500000" value="${B.total||''}"></div><div><label class="muted">전월 이월금</label><div class="field lg-budget-carry-box" aria-label="전월 이월금">${won(carryIn)}</div></div></div>
  <div class="cp-two bud-grid">${C.map(c=>`<div><label class="muted">${esc(c)}</label><input class="field" inputmode="numeric" data-bc="${esc(c)}" placeholder="0" value="${B.cats&&B.cats[c]||''}"></div>`).join('')}</div>
  <div class="cp-save"><button class="btn" type="button" id="lgBSave">저장</button></div>`;
  $('lgBSave').onclick=()=>{const b={total:$('lgBTotal').value.replace(/\D/g,''),cats:{}};document.querySelectorAll('#lgBudget [data-bc]').forEach(i=>{const v=i.value.replace(/\D/g,'');if(v)b.cats[i.dataset.bc]=v});const all=read('ledgerBudgets',{});all[st.lgMonth]=b;save('ledgerBudgets',all);toast(st.lgMonth.slice(5)+'월 예산을 저장했어요.');lgBud()};
 }
 /* 카드사 문자 인식 */
 const CATKEY=[['식비',['마트','편의점','GS25','CU','세븐일레븐','이마트','스타벅스','카페','커피','식당','치킨','피자','배달','배민','요기요','쿠팡이츠','베이커리','빵','김밥','한식','분식','맥도날드','버거']],['교통',['택시','버스','지하철','티머니','주유','칼텍스','에너지','오일','하이패스','주차','코레일','KTX']],['의료',['병원','의원','약국','치과','한의원','소아과']],['육아',['아가','키즈','유아','분유','기저귀','어린이집','유치원','학원','베이비']],['생활',['쿠팡','올리브영','다이소','통신','KT','SKT','LG유플러스','관리비','전기','가스','수도','보험','11번가','네이버','G마켓','옥션']]];
 function smsParse(text){
  const msgs=text.split(/(?=\[Web발신\])|\n\s*\n/).map(s=>s.replace(/\[Web발신\]/g,'').trim()).filter(s=>/원/.test(s)),now=new Date(),out=[];
  msgs.forEach(m=>{
   let amt=0;for(const a of m.matchAll(/([\d,]{3,12})\s*원/g)){const pre=m.slice(Math.max(0,a.index-8),a.index);if(/(누적|잔액|한도|포인트)/.test(pre))continue;amt=+a[1].replace(/,/g,'');break}
   if(!amt)return;
   const dm=m.match(/(\d{1,2})\s*[\/.]\s*(\d{1,2})(?!\d)/),tm=m.match(/(\d{1,2}):(\d{2})/);
   let date=today();if(dm){let y=now.getFullYear();const mo=+dm[1],d=+dm[2];if(mo>=1&&mo<=12&&d>=1&&d<=31){if(new Date(y,mo-1,d)-now>31*864e5)y--;date=`${y}-${pad(mo)}-${pad(d)}`}}
   let store='';if(tm){store=m.slice(tm.index+tm[0].length).split(/누적|잔액|한도|\n/)[0]}else{const k=m.match(/(일시불|할부\d*)\)?/);if(k)store=m.slice(k.index+k[0].length).split(/누적|잔액|한도|\n/)[0]}
   store=store.replace(/[()\[\]]/g,' ').replace(/\s+/g,' ').trim().slice(0,24);
   if(!store){store=(m.split(/\n/).find(l=>/[가-힣]{2,}/.test(l)&&!/(카드|승인|원|님)/.test(l))||'').trim().slice(0,24)}
   const card=(m.match(/(신한|KB국민|국민|삼성|현대|롯데|하나|우리|NH농협|농협|BC|비씨|씨티)\s*카드?/)||[])[1]||'';
   let main='';const hay=store+' '+m;for(const [c,ks] of CATKEY){if(ks.some(k=>hay.toLowerCase().includes(k.toLowerCase()))){main=c;break}}
   out.push({amt,date,store:store||card+' 카드',main,cancel:/취소/.test(m)})});
  return out;
 }
 function smsSheet(){
  const bg=document.createElement('div');bg.className='fam-sheet-bg';
  bg.innerHTML=`<div class="fam-sheet"><h4>카드 승인 문자 붙여넣기</h4><textarea id="smsTxt" class="field" rows="5" placeholder="카드사 알림 문자를 붙여넣어 주세요"></textarea><div id="smsRes" class="sms-res"></div><div class="sms-btns"><button type="button" class="btn fam-act" id="smsNo" data-pal="pale">취소</button><button type="button" class="btn fam-act" id="smsGo" data-pal="lav">인식</button></div></div>`;
  document.body.appendChild(bg);const T=bg.querySelector('#smsTxt'),R=bg.querySelector('#smsRes'),Go=bg.querySelector('#smsGo');let items=[];
  bg.querySelector('#smsNo').onclick=()=>bg.remove();bg.onclick=e=>{if(e.target===bg)bg.remove()};
  Go.onclick=()=>{
   if(items.length){ if(items.length===1){const p=items[0];$('lgAmt').value=String(p.amt);$('lgDate').value=p.date;$('lgItem').value=p.store;st.lgKind='out';st.lgPay='card';st.lgMonth=p.date.slice(0,7);st.lgMain=p.main||'';st.lgSub='';renderLedger();$('lgRcptMsg').textContent='문자를 인식했어요. 내용을 확인하고 저장해 주세요.'}
    else{const a=read('ledger',[]);items.forEach((p,i)=>a.push({id:Date.now().toString(36)+i,date:p.date,kind:'out',main:p.main||'기타',sub:'',pay:'card',item:p.store,amount:p.amt}));save('ledger',a);toast(items.length+'건을 저장했어요.');renderLedger()}
    bg.remove();return}
   items=smsParse(T.value).filter(x=>!x.cancel);
   R.innerHTML=items.length?items.map(p=>`<div class="st-lrow"><span>${p.date.slice(5).replace('-','.')} ${esc(p.store)}</span><b>${won(p.amt)}</b><em>${esc(p.main||'분류 없음')}</em></div>`).join(''):'<div class="cp-empty">승인 내역을 찾지 못했어요.</div>';
   if(items.length)Go.textContent=items.length===1?'입력칸에 넣기':items.length+'건 저장';
  };
  T.focus();
 }
 document.addEventListener('click',e=>{if(e.target.closest('#lgSms')){e.preventDefault();smsSheet()}});
 const shiftM=d=>{if(st.lgView==='stat'&&st.lgSP==='year')d*=12;const [y,m]=st.lgMonth.split('-').map(Number),n=new Date(y,m-1+d,1);st.lgMonth=`${n.getFullYear()}-${pad(n.getMonth()+1)}`;renderLedger()};
 $('lgPrev').onclick=()=>shiftM(-1);$('lgNext').onclick=()=>shiftM(1);
 $('lgMonth').__noop=()=>{const [y,m]=st.lgMonth.split('-');FamilyPickers.month({title:'월 이동',value:st.lgMonth,goLabel:'이 달로 이동',onPick:(yy,mm)=>{st.lgMonth=`${yy}-${pad(mm+1)}`;renderLedger()}})};
 window.familyPageRender={timeline:renderTimeline,meds:renderMeds,ledger:renderLedger};window.famRenderHomeMed=renderHomeMed;

 /* ===== 식단표 / 식재료 진입 ===== */
 document.addEventListener('click',e=>{const b=e.target.closest('[data-meal-dest]');if(!b)return;const mr=document.querySelector('#meals .mo-row');if(mr)mr.hidden=b.dataset.mealDest==='ingredient'},true);
 window.familyMealsDest=d=>{
  const c=$('mealEntryChoice');if(!c||!d)return;c.querySelector(`[data-meal-dest="${d}"]`)?.click();
  const t=$('mealsPageTitle');if(!t)return;
  const mr=document.querySelector('#meals .mo-row');if(mr)mr.hidden=d==='ingredient';
  if(d==='ingredient'){t.textContent='🥕 식재료 관리'}else if(typeof renderFamilyNameLabels==='function'){try{renderFamilyNameLabels()}catch(_){}}
 };

 /* ===== ON/OFF 화면 구성 ===== */
 const FEATURES=[['weather','#familyWeather'],['homeTasks','#homeTasksPanel'],['homeAnniv','#homeAnnivPanel'],['homeMeals','#homeMealsPanel'],
  ['t_calendar','#homeAppGrid [data-open="calendar"]'],['t_tasks','#homeAppGrid [data-open="tasks"]'],['t_meals','#homeAppGrid [data-open="meals"]'],['t_shopping','#homeAppGrid [data-open="shopping"]'],['t_pmeds','#homeAppGrid [data-open="pmeds"]'],['t_fridge','#homeAppGrid [data-open="fridge"]'],['homeFridge','#homeFridgePanel'],
  ['m_menstrual','#openMenstrualPage'],['t_growth','#homeChildGrid [data-open="growth"]'],['t_meds','#homeChildGrid [data-open="meds"]'],['t_timeline','#homeChildGrid [data-open="timeline"]']];
 window.recolorFamilyTiles=()=>{
  ['homeAppGrid','homeChildGrid'].forEach(id=>{const g=$(id);if(!g)return;g.style.display='';
   const vis=[...g.querySelectorAll('.tile')].filter(t=>getComputedStyle(t).display!=='none');
   vis.forEach((t,i)=>{t.classList.remove('lav','pink','butter');t.classList.add(i%2===0?'lav':'pink')});
   g.style.display=vis.length?'':'none';try{['homeAppGrid','homeChildGrid'].forEach(x=>{const q=$(x);if(!q)return;const c=[...q.querySelectorAll('.tile')].filter(t=>getComputedStyle(t).display!=='none').length;q.style.gridTemplateColumns=c?`repeat(${c},minmax(0,1fr))`:'';q.dataset.n=c})}catch(e){}const l=g.previousElementSibling;if(l&&l.classList.contains('home-group-label'))l.style.display=vis.length?'':'none'});
 };
 window.applyFamilyFeatures=()=>{
  const h=(familyProfile&&familyProfile.hidden)||{},gm={first:'yeonwoo',second:'yeonjun',third:'third',fourth:'fourth'},m={};
  const add=(q,off)=>{m[q]=!!(m[q]||off)};
  FEATURES.forEach(f=>add(f[1],h[f[0]]));
  add('#homeMedPanel',h.medalarm);add('#homeTaskBox',h.t_tasks);add('#homeShopBox',h.t_shopping);add('#homeTasksPanel',h.t_tasks&&h.t_shopping);
  add('#homeChildGrid [data-open="ingredients"]',familyProfile.showIngredients===false);add('#familyClothesShortcut',familyProfile.showClothes===false);
  Object.keys(gm).forEach(k=>add('#growth [data-growth-child="'+gm[k]+'"]',h['k_growth_'+k]));
  const ks=['first','second'].concat((familyProfile.thirdName||familyProfile.thirdDob)?['third']:[]).concat((familyProfile.fourthName||familyProfile.fourthDob)?['fourth']:[]);
  [['growth','growth'],['meds','meds'],['timeline','timeline'],['ingredients','ingredients']].forEach(([f,o])=>{if(ks.every(k=>h['k_'+f+'_'+k]))add('#homeChildGrid [data-open="'+o+'"]',true)});
  Object.entries(m).forEach(([q,off])=>document.querySelectorAll(q).forEach(e=>{if(off){e.style.display='none';e.dataset.famOff='1'}else if(e.dataset.famOff){e.style.display='';delete e.dataset.famOff}}));
  recolorFamilyTiles();
 };
 window.loadFamilyFeatureChecks=()=>{const h=(familyProfile&&familyProfile.hidden)||{};document.querySelectorAll('[data-feature]').forEach(c=>c.checked=!h[c.dataset.feature])};
 window.readFamilyFeatureChecks=()=>{const h={};document.querySelectorAll('[data-feature]').forEach(c=>{if(!c.checked)h[c.dataset.feature]=true});return h};
 applyFamilyFeatures();window.addEventListener('load',()=>{applyFamilyFeatures();setTimeout(applyFamilyFeatures,400)});
 window.FamilyKids={kids,kidName,gKey,today,nowT,esc,num,confirmSheet,toast,evalDose,DRUGS,ageMonths};
})();
