
// 모든 기존 앱 저장 동작을 감지해 Firebase 동기화 대기열에 전달
(()=>{const _set=Storage.prototype.setItem,_remove=Storage.prototype.removeItem;const internal=new Set(['family_cloudFamilyId','family_inviteCode','family_lastCloudUpdate']);Storage.prototype.setItem=function(k,v){_set.call(this,k,v);if(this===localStorage&&String(k).startsWith('family_')&&!internal.has(String(k)))window.dispatchEvent(new CustomEvent('family-data-changed',{detail:{key:String(k)}}));};Storage.prototype.removeItem=function(k){_remove.call(this,k);if(this===localStorage&&String(k).startsWith('family_')&&!internal.has(String(k)))window.dispatchEvent(new CustomEvent('family-data-changed',{detail:{key:String(k)}}));};})();

const $=id=>document.getElementById(id);
const read=(k,d=[])=>{try{return JSON.parse(localStorage.getItem('family_'+k))??d}catch{return d}};
const save=(k,v)=>{if(k==='profileSettings'&&v&&typeof window.famProfileForSync==='function')v=window.famProfileForSync(v);localStorage.setItem('family_'+k,JSON.stringify(v))};
const days=['월','화','수','목','금','토','일'];
function fitTaglineWidth(){const t=$('familyMainTitle');if(!t)return;const r=document.createRange();r.selectNodeContents(t);const w=Math.ceil(r.getBoundingClientRect().width);if(w>40)document.documentElement.style.setProperty('--title-w',w+'px')}
window.addEventListener('load',fitTaglineWidth);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fitTaglineWidth);
function renderFamilyTagline(){fitTaglineWidth();const el=$('familyTagline');if(!el)return;const value=localStorage.getItem('family_tagline')||'';const text=value||'〈오늘의 대표 한마디〉',track=document.createElement('span');track.className='tg-track';const tx=document.createElement('span');tx.className='tg-text';tx.textContent=text;track.appendChild(tx);track.style.setProperty('--tg-dur',Math.max(9,text.length*0.5)+'s');el.replaceChildren(track);el.title='눌러서 오늘의 대표 한마디 수정';}
function editFamilyTagline(){const current=localStorage.getItem('family_tagline')||'';FamilyPrompt({title:'오늘의 대표 한마디',value:current,placeholder:'가족에게 전하고 싶은 한마디',onOk:next=>{const value=next.trim();if(value)localStorage.setItem('family_tagline',value);else localStorage.removeItem('family_tagline');renderFamilyTagline();}});}

function show(tab){const selectedMenu=tab;let mealDest=null;if(tab==='ingredients'){tab='meals';mealDest='ingredient'}else if(tab==='meals')mealDest='diet';if(tab==='calendar')tab='home';document.querySelectorAll('.grid [data-open]').forEach(b=>b.classList.toggle('selected',b.dataset.open===selectedMenu));document.querySelectorAll('main section').forEach(s=>s.classList.toggle('hidden',s.id!==tab));document.querySelectorAll('.tab[data-tab]').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab));if(tab==='meals'){renderMealEditor();if(window.familyMealsDest)familyMealsDest(mealDest)}if(tab==='timeline'&&window.famTlFresh&&!document.getElementById('timeline').__open)famTlFresh();{const tlp=document.getElementById('timeline');if(tlp)tlp.__open=tab==='timeline'}if(window.familyPageRender&&familyPageRender[tab])familyPageRender[tab]();if(tab==='home'){renderMonthPage();showDateDetailsPage(selectedCalendarDate);renderHomeMeals();renderHomeAnniversaries();renderWeek();renderHomeTasks()}if(tab==='tasks')renderTasks();if(tab==='clothes')renderWeek();if(tab==='growth')renderGrowth();}


$('backFromMenstrual').onclick=()=>show('calendar');
$('menstrualStartSelected').onclick=()=>{const d=$('menstrualDateInput').value;if(!d){alert('날짜를 선택해 주세요.');return;}recordPeriodStart(d);};
$('menstrualEndSelected').onclick=()=>{const d=$('menstrualDateInput').value;if(!d){alert('날짜를 선택해 주세요.');return;}recordPeriodEnd(d);};
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-period-delete]');if(!b)return;
 const start=b.dataset.periodDelete;
 if(!confirm(start+' 생리 기록을 삭제할까요?'))return;
 saveMenstrualRecords(menstrualRecords().filter(r=>r.start!==start));
});

$('familyTagline').addEventListener('click',editFamilyTagline);

$('familyTagline').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();editFamilyTagline();}});
renderFamilyTagline();
document.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>{show(b.dataset.open);});
document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{show(b.dataset.tab);});if($('goHome'))$('goHome').onclick=()=>show('home');
const now=new Date();$('today').textContent=`${now.getMonth()+1}월 ${now.getDate()}일`;
function normalizeFamilyDate(value){
 if(!value)return '';
 let raw=String(value).trim().replace(/\s+/g,'');
 if(/^\d{8}$/.test(raw))raw=raw.slice(0,4)+'-'+raw.slice(4,6)+'-'+raw.slice(6,8);
 const v=raw.replace(/년|월/g,'-').replace(/일/g,'').replace(/[./]/g,'-');
 const m=v.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
 if(!m)return '';
 const y=Number(m[1]),mo=Number(m[2]),d=Number(m[3]);
 const date=new Date(y,mo-1,d);
 if(date.getFullYear()!==y||date.getMonth()!==mo-1||date.getDate()!==d)return '';
 return `${y}-${String(mo).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
}
function loadFamilyProfile(){
 let p=read('profileSettings',null);if(!p||typeof p!=='object')p={};
 p={familyName:String(p.familyName||'우리').replace(/[<>\"]/g,''),marriageDate:normalizeFamilyDate(p.marriageDate),firstName:String(p.firstName||'첫째').replace(/[<>\"]/g,''),firstDob:normalizeFamilyDate(p.firstDob),secondName:String(p.secondName||'둘째').replace(/[<>\"]/g,''),secondDob:normalizeFamilyDate(p.secondDob),weatherRegion:String(p.weatherRegion||'').replace(/[<>\"]/g,'').trim(),weatherRegion2:String(p.weatherRegion2||'').replace(/[<>\"]/g,'').trim(),thirdName:String(p.thirdName||'').replace(/[<>\"]/g,'').trim(),thirdDob:normalizeFamilyDate(p.thirdDob),fourthName:String(p.fourthName||'').replace(/[<>\"]/g,'').trim(),fourthDob:normalizeFamilyDate(p.fourthDob),showClothes:p.showClothes!==false,clothesKids:{first:(p.clothesKids||{}).first!==false,second:(p.clothesKids||{}).second!==false,third:(p.clothesKids||{}).third!==false,fourth:(p.clothesKids||{}).fourth!==false},showIngredients:p.showIngredients!==false,voiceOn:p.voiceOn!==false,hidden:(p.hidden&&typeof p.hidden==='object')?p.hidden:{},ddays:Array.isArray(p.ddays)?p.ddays.filter(x=>x&&x.name&&normalizeFamilyDate(x.date)).map(x=>({name:String(x.name).slice(0,12),date:normalizeFamilyDate(x.date)})):[]};
 save('profileSettings',p);return p;
}
const familyProfile=loadFamilyProfile();
/* 홈 위젯 켜기/끄기(미리보기·순서 포함)와 음성 버튼은 '이 기기'에서만 적용 — 가족과 동기화하지 않음.
   메모리의 familyProfile엔 이 기기 값을 쓰고, 저장할 땐 가족 공유 값은 그대로 둠 */
const HW_LOCAL=['weather','homeTasks','homeAnniv','homeMeals','homeBaby','homeLedger','homeGrowth','homeTv','medalarm'];
(function(){let L=null;try{L=JSON.parse(localStorage.getItem('famHomeLocal')||'null')}catch(e){}
 if(!L||typeof L!=='object'){L={hidden:{},voiceOn:familyProfile.voiceOn!==false};HW_LOCAL.forEach(k=>{if(familyProfile.hidden&&familyProfile.hidden[k])L.hidden[k]=true});try{localStorage.setItem('famHomeLocal',JSON.stringify(L))}catch(e){}}
 familyProfile.hidden=Object.assign({},familyProfile.hidden||{});HW_LOCAL.forEach(k=>{if(L.hidden&&L.hidden[k])familyProfile.hidden[k]=true;else delete familyProfile.hidden[k]});familyProfile.voiceOn=L.voiceOn!==false})();
window.famProfileForSync=v=>{let cur={};try{cur=JSON.parse(localStorage.getItem('family_profileSettings')||'{}')||{}}catch(e){}
 const L={hidden:{},voiceOn:v.voiceOn!==false};HW_LOCAL.forEach(k=>{if(v.hidden&&v.hidden[k])L.hidden[k]=true});
 let prev={};try{prev=JSON.parse(localStorage.getItem('famHomeLocal')||'{}')||{}}catch(e){}
 try{localStorage.setItem('famHomeLocal',JSON.stringify(L))}catch(e){}
 if(!!(prev.hidden||{}).medalarm!==!!L.hidden.medalarm&&typeof window.famMedOffSync==='function')window.famMedOffSync(!!L.hidden.medalarm);
 const out=Object.assign({},v,{hidden:Object.assign({},v.hidden||{})});HW_LOCAL.forEach(k=>{if(cur.hidden&&cur.hidden[k])out.hidden[k]=true;else delete out.hidden[k]});
 out.voiceOn=('voiceOn' in cur)?cur.voiceOn:true;return out};
// 설정 모달의 핵심 버튼은 초기 화면 렌더링보다 먼저 연결해 다른 화면 초기화 오류의 영향을 받지 않게 함
$('openFamilyProfile').addEventListener('click',openFamilyProfileEditor);

$('familyProfileModal').addEventListener('click',e=>{if(e.target===$('familyProfileModal')||e.target.closest('[data-pf-close]')){const m=$('familyProfileModal');m.style.display='none';m.classList.add('hidden')}});
function applyFeatureVisibility(){const r=document.documentElement;r.classList.toggle('fh-no-clothes',familyProfile.showClothes===false);r.classList.toggle('fh-no-ingredients',familyProfile.showIngredients===false);r.classList.toggle('fh-no-voice',familyProfile.voiceOn===false)}
function renderFamilyProfileLabels(){
 
 if($('growthFirstButton'))$('growthFirstButton').textContent=familyProfile.firstName;
 if($('growthSecondButton'))$('growthSecondButton').textContent=familyProfile.secondName;
 if(document.querySelector('[data-ingredient-nav] b'))document.querySelector('[data-ingredient-nav] b').textContent=''+familyProfile.secondName+' 식재료 관리';
 const ingredientChoice=document.querySelector('[data-meal-dest="ingredient"] strong');if(ingredientChoice)ingredientChoice.textContent=familyProfile.secondName+' 식재료 관리';
 if(typeof growthProfiles!=='undefined'){growthProfiles.yeonwoo.name=familyProfile.firstName;growthProfiles.yeonwoo.dob=familyProfile.firstDob;growthProfiles.yeonjun.name=familyProfile.secondName;growthProfiles.yeonjun.dob=familyProfile.secondDob;growthProfiles.third.name=familyProfile.thirdName;growthProfiles.third.dob=familyProfile.thirdDob;growthProfiles.fourth.name=familyProfile.fourthName;growthProfiles.fourth.dob=familyProfile.fourthDob;}
 const tb=$('growthThirdButton');if(tb){tb.textContent=familyProfile.thirdName||'셋째';tb.hidden=!familyProfile.thirdName}
 const tb4=$('growthFourthButton');if(tb4){tb4.textContent=familyProfile.fourthName||'넷째';tb4.hidden=!familyProfile.fourthName}
}

function renderFamilyNameLabels(){
 let f='우리';
 try{f=String((familyProfile&&familyProfile.familyName)||'').trim()||'우리'}catch(_){}
 const put=(id,t)=>{const el=typeof id==='string'?document.getElementById(id):id;if(el&&el.textContent!==t)el.textContent=t};
 put('familyMainTitle',`🌷 ${f}가족AI비서 🌷`);
 put('familyCalendarTitle',`📅 ${f}캘린더`);
 put('homeTaskTitle',`💗 ${f}가족 할 일 한눈에 보기`);
 put('tileTaskTitle','할 일');
 put('tasksPageTitle',`🧸 ${f}가족 할 일`);
 put('homeMealTitleText',`🍚 ${f}가족식단표`);
 put('mealsPageTitle',`🍽️ ${f}가족식단관리`);
 if(document.title!==`${f}가족AI비서`)document.title=`${f}가족AI비서`;
}

function renderFamilyDayCounts(){
 const box=$('familyDayCounts');if(!box)return;
 const today=new Date();today.setHours(12,0,0,0);
 const rows=[['결혼한 지',familyProfile.marriageDate],[familyProfile.firstName+' 태어난 지',familyProfile.firstDob],[familyProfile.secondName+' 태어난 지',familyProfile.secondDob],[familyProfile.thirdName+' 태어난 지',familyProfile.thirdDob],[familyProfile.fourthName+' 태어난 지',familyProfile.fourthDob]];
 box.textContent='';
 rows.forEach(([label,d])=>{
  if(!d)return;
  const n=Math.floor((today-new Date(d+'T12:00:00'))/86400000)+1;
  if(n<=0)return;
  const line=document.createElement('div');line.textContent=`${label} ${n.toLocaleString('ko-KR')}일`;box.appendChild(line);
 });
}
applyFeatureVisibility();renderFamilyDayCounts();renderFamilyNameLabels();
function weekKey(date=new Date()){let d=new Date(date.getFullYear(),date.getMonth(),date.getDate());d.setDate(d.getDate()-d.getDay());return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}
const clothKids=()=>{const g0=(()=>{try{const g=JSON.parse(localStorage.getItem('family_kidsGone')||'[]');return Array.isArray(g)?g:[]}catch(e){return []}})(),all0=[{id:'first',name:familyProfile.firstName},{id:'second',name:familyProfile.secondName},...(familyProfile.thirdName?[{id:'third',name:familyProfile.thirdName}]:[]),...(familyProfile.fourthName?[{id:'fourth',name:familyProfile.fourthName}]:[])],all=all0.filter(k=>!g0.includes(k.id)).length?all0.filter(k=>!g0.includes(k.id)):all0;const on=all.filter(k=>(familyProfile.clothesKids||{})[k.id]!==false);return on.length?on:[all[0]]};
let activeClothChild='first';
function clothesForWeek(key=weekKey(),child='first'){let all=read('clothesByWeek',{});if(child!=='first')return all[key+'@'+child]||{};let legacy=read('clothes',{}),legacyKey=read('clothesWeek','');if(Object.keys(legacy).length&&legacyKey){let d=new Date(legacyKey+'T12:00:00');if(!isNaN(d)){let mapped=weekKey(d);if(!all[mapped]){all[mapped]=legacy;save('clothesByWeek',all)}}}else if(Object.keys(legacy).length&&!all[key]){all[key]=legacy;save('clothesByWeek',all)}return all[key]||{}}
function saveClothesForWeek(key,data,child='first'){let all=read('clothesByWeek',{});if(child==='first'){all[key]=data;save('clothes',data);save('clothesWeek',key)}else all[key+'@'+child]=data;save('clothesByWeek',all)}
function clothTarget(){const n=new Date();if(n.getHours()>=20)n.setDate(n.getDate()+1);return n}
function renderWeek(){const kids=clothKids();if(!kids.some(k=>k.id===activeClothChild))activeClothChild='first';const today=clothTarget(),rawDay=today.getDay(),currentDay=rawDay===0?5:Math.min(rawDay,5),wk=weekKey(today);window.__clothDay=today.toDateString();
 if($('clothChildTabs'))$('clothChildTabs').innerHTML=kids.map(k=>`<button type="button" data-cloth-child="${k.id}" class="${k.id===activeClothChild?'active':''}">${escapeHtml(k.name)}</button>`).join('');
 const c=clothesForWeek(wk,activeClothChild);
 $('week').innerHTML=days.slice(0,5).map((d,i)=>{let jsDay=i+1,val=String(c[d]||'').trim(),shown=val.length===2?val.split('').join(' '):val;return `<div class="day ${jsDay===currentDay?'today':''}"><b>${d}</b>${val?`<span class="hc-txt">${shown.split(/\s*,\s*/).filter(Boolean).map(escapeHtml).join(',<br>')}</span>`:'<span class="cl-empty">미입력</span>'}</div>`}).join('');
 const prepAll=read('clothesPrepByWeek',{}),prepKey=wk+(activeClothChild==='first'?'':'@'+activeClothChild),prep=prepAll[prepKey]||{};
 /* 준비물: 등원복과 똑같이 (요일 굵게, 비면 고딕 '미입력', 쓰면 고운돋움, 오늘은 노보분) */
 $('weekSupplies').innerHTML=days.slice(0,5).map((d,i)=>{let jsDay=i+1,val=String(prep[d]||'').trim(),shown=val.length===2?val.split('').join(' '):val;return `<div class="day ${jsDay===currentDay?'today':''}"><b>${d}</b>${val?`<span class="hc-txt">${shown.split(/\s*,\s*/).filter(Boolean).map(escapeHtml).join(',<br>')}</span>`:'<span class="cl-empty">미입력</span>'}</div>`}).join('');
 const rows=kids.map(k=>({k,c:clothesForWeek(wk,k.id),prep:prepAll[wk+(k.id==='first'?'':'@'+k.id)]||{}}));
 const homeRows=rows.map(x=>{
   const chip=`<div class="home-clothes-child-chip"><b>${escapeHtml(x.k.name)}</b></div>`;
   const row=(label,data)=>`<div class="home-clothes-row"><b class="home-clothes-name">${label}</b>${days.slice(0,5).map((d,i)=>{
     const isToday=i+1===currentDay,v=String(data[d]||'').trim(),shown=v.length===2?v.split('').join(' '):v;
     return `<span class="home-clothes-day ${isToday?'today-clothes':''}"><b>${d}</b> ${v?`<span class="hc-txt">${escapeHtml(shown)}</span>`:'<span class="cl-empty">미입력</span>'}</span>`;
   }).join('')}</div>`;
   /* 준비물 줄: 적은 날만 보이고(요일 포함), 안 적은 날은 빈칸이지만 자리는 그대로 남겨 등원복 줄과 칸이 맞게. 칸을 넘으면 쉼표 뒤에서 자동 줄바꿈 */
   const prepRow=data=>`<div class="home-clothes-row hc-prep-row"><b class="home-clothes-name">준비물</b>${days.slice(0,5).map((d,i)=>{
     const isToday=i+1===currentDay,v=String(data[d]||'').trim();
     return v?`<span class="home-clothes-day ${isToday?'today-clothes':''}"><b>${d}</b> <span class="hc-txt">${v.split(/\s*,\s*/).filter(Boolean).map(escapeHtml).join(',<wbr>')}</span></span>`:`<span class="home-clothes-day hc-blank" aria-hidden="true"><b>${d}</b> <span class="hc-txt">　</span></span>`;
   }).join('')}</div>`;
   return `<div class="home-clothes-child">${chip}${row('등원복',x.c)}${Object.values(x.prep||{}).some(v=>String(v||'').trim())?prepRow(x.prep):''}</div>`;
 }).join('');
 $('homeClothes').innerHTML=homeRows;
 /* 칸을 넘는 글자(보통 5글자부터)는 한 칸을 넘지 않게 글씨를 줄임 */
 const hcFit=()=>$('homeClothes').querySelectorAll('.home-clothes-row:not(.hc-prep-row) .home-clothes-day:not(.hc-blank)').forEach(cell=>{const t=cell.querySelector('.hc-txt');if(!t||!cell.clientWidth)return;t.style.fontSize='';
  const rg=document.createRange(),w=()=>{rg.selectNodeContents(cell);return rg.getBoundingClientRect().width};let f=1;while(w()>cell.clientWidth-2&&f>0.5){f-=0.05;t.style.fontSize=f.toFixed(2)+'em'}});
 requestAnimationFrame(hcFit);if(!window.__hcFitR){window.__hcFitR=1;addEventListener('resize',()=>requestAnimationFrame(hcFit))}
 if($('clothesWeekLabel'))$('clothesWeekLabel').textContent=`기록 주간: ${wk} (일요일 시작)`;
}
$('clothPrepDay').addEventListener('change',()=>{const wk=weekKey(clothTarget()),all=read('clothesPrepByWeek',{}),key=wk+(activeClothChild==='first'?'':'@'+activeClothChild),prep=all[key]||{};$('clothSupplies').value=String(prep[$('clothPrepDay').value]||'')});
$('clothChildTabs').addEventListener('click',e=>{const b=e.target.closest('[data-cloth-child]');if(b){activeClothChild=b.dataset.clothChild;renderWeek();const wk=weekKey(clothTarget()),all=read('clothesPrepByWeek',{}),key=wk+(activeClothChild==='first'?'':'@'+activeClothChild),prep=all[key]||{};$('clothSupplies').value=String(prep[$('clothPrepDay').value]||'')}});
setInterval(()=>{if(window.__clothDay&&window.__clothDay!==clothTarget().toDateString())renderWeek()},60000);
$('saveCloth').onclick=()=>{const wk=weekKey(clothTarget()),day=$('clothDay').value;if(!day){(window.toast||alert)('요일을 먼저 골라 주세요');return}let c=clothesForWeek(wk,activeClothChild);c[day]=$('clothText').value.trim();saveClothesForWeek(wk,c,activeClothChild);$('clothText').value='';renderWeek();renderMonth();renderMonthPage()};
$('saveClothSupplies').onclick=()=>{const wk=weekKey(clothTarget()),day=$('clothPrepDay').value;if(!day){(window.toast||alert)('요일을 먼저 골라 주세요');return}let all=read('clothesPrepByWeek',{}),key=wk+(activeClothChild==='first'?'':'@'+activeClothChild),prep=all[key]||{},txt=$('clothSupplies').value.trim();if(txt)prep[day]=txt;else delete prep[day];if(Object.keys(prep).length)all[key]=prep;else delete all[key];save('clothesPrepByWeek',all);$('clothSupplies').value='';renderWeek();renderMonth();renderMonthPage()};
function renderSpecial(){let a=read('special',[]);$('specialList').innerHTML=a.map((x,i)=>`<div class="item"><span><b>${x.date}</b>　${escapeHtml(x.text)}</span><button class="btn" data-del-special="${i}">삭제</button></div>`).join('');document.querySelectorAll('[data-del-special]').forEach(b=>b.onclick=()=>{let a=read('special',[]);a.splice(+b.dataset.delSpecial,1);save('special',a);renderSpecial()})}

function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function migrateLegacyTaskCompletion(){let a=read('tasks',[]),changed=false;a.forEach(x=>{if(x.done&&!x.completedAt){x.completedAt=x.date||dayKey();changed=true}});if(changed)save('tasks',a)}
function taskIsVisibleOnHome(x){return !x.done||x.completedAt===dayKey()}

const CRAFT_SHEET_IMAGE='';
const CRAFT_STICKER_NAMES=["별을 품은 아기 여우","별마법 아기 용","꽃관 토끼","꿈의 회전목마","풍선 곰돌이","꽃달 요정","꽃장식 열기구","별빛 성","오로라 펭귄"];

const STICKER_NAMES={bunny:'토끼 친구',bear:'곰돌이',cat:'고양이',fox:'여우',whale:'고래',dino:'공룡',unicorn:'유니콘',penguin:'펭귄',turtle:'바다거북',lamb:'아기 양',lion:'아기 사자',panda:'판다',koala:'코알라',duck:'오리',butterfly:'나비',rocket:'우주 탐험'};

function renderHomeTasks(){let a=read('tasks',[]).filter(taskIsVisibleOnHome);$('homeTaskList').innerHTML=a.length?a.map(x=>{let i=read('tasks',[]).indexOf(x);return `<label class="item ${x.done?'done':''}" style="display:flex;align-items:center;gap:9px"><input type="checkbox" data-hometask="${i}" ${x.done?'checked':''}><span style="flex:1;text-decoration:${x.done?'line-through':'none'}">${escapeHtml(x.text)}</span></label>`}).join(''):'<div class="muted">등록된 할 일이 없어요.</div>';document.querySelectorAll('[data-hometask]').forEach(b=>b.onchange=()=>{let a=read('tasks',[]),x=a[+b.dataset.hometask];x.done=b.checked;if(b.checked)x.completedAt=dayKey();else delete x.completedAt;save('tasks',a);renderHomeTasks();renderTasks()})}
function renderTasks(){let a=read('tasks',[]);$('taskList').innerHTML=a.length?a.map((x,i)=>`<div class="item ${x.done?'done':''}"><input type="checkbox" data-task="${i}" ${x.done?'checked':''}><span class="tk-body"><span class="tk-top"><span class="tk-txt">${escapeHtml(x.text)}</span>${x.repeat&&x.repeat!=='none'?`<em class="tk-rep on">${({daily:'매일',weekly:'매주',monthly:'매월'})[x.repeat]}</em>`:''}</span><small class="tk-date">${x.date||'날짜 미지정'}${x.completedAt?` · <b class="tk-done">완료 ${x.completedAt.slice(5).replace('-','.')}</b>`:''}</small></span><button class="btn" data-taskedit="${i}">수정</button><button class="btn" data-taskdel="${i}">삭제</button></div>`).join(''):'<div class="muted">아직 등록된 할 일이 없어요.</div>';document.querySelectorAll('[data-task]').forEach(b=>b.onchange=()=>{let a=read('tasks',[]),x=a[+b.dataset.task];x.done=b.checked;if(b.checked)x.completedAt=dayKey();else delete x.completedAt;save('tasks',a);renderTasks();renderHomeTasks()});document.querySelectorAll('[data-taskdel]').forEach(b=>b.onclick=()=>{let a=read('tasks',[]);a.splice(+b.dataset.taskdel,1);save('tasks',a);renderTasks();renderHomeTasks()})}
$('addTask').onclick=()=>{let t=$('taskInput').value.trim();if(!t)return;let a=read('tasks',[]);a.push({text:t,done:false,date:$('taskDate').value||dayKey(),repeat:$('taskRepeat').value||'none'});save('tasks',a);$('taskInput').value='';$('taskRepeat').value='none';renderTasks();renderHomeTasks()};

/* 장보기: 체크(산 날)부터 이틀 지나면 자동 삭제 */
function shopPurge(a){const t=dayKey(),diff=d=>Math.round((new Date(t+'T00:00')-new Date(d+'T00:00'))/864e5);let ch=false;
 a.forEach(x=>{if(x.done&&!x.doneAt){x.doneAt=t;ch=true}else if(!x.done&&x.doneAt){delete x.doneAt;ch=true}});
 const old=a.filter(x=>x.done&&x.doneAt&&diff(x.doneAt)>=2);if(old.length){let H=[];try{H=JSON.parse(localStorage.getItem('family_shopHistory')||'[]')}catch(e){}old.forEach(x=>H.push({text:x.text,date:x.doneAt,added:x.date||''}));save('shopHistory',H.slice(-800));ch=true}
 const b=a.filter(x=>!old.includes(x));if(ch)save('shopping',b);return b}
function renderShop(){let a=shopPurge(read('shopping',[]));$('shopList').innerHTML=a.map((x,i)=>`<div class="item ${x.done?'done':''}"><input type="checkbox" data-shop="${i}" ${x.done?'checked':''}><span class="tk-body"><span class="tk-top"><span class="tk-txt">${escapeHtml(x.text)}</span></span><small class="tk-date">${x.date||'등록일 미기록'}${x.done?` · <b class="tk-done">완료${x.doneAt?' '+x.doneAt.slice(5).replace('-','.'):''}</b>`:''}</small></span><button class="btn" data-shopedit="${i}">수정</button><button class="btn" data-shopdel="${i}">삭제</button></div>`).join('');document.querySelectorAll('[data-shop]').forEach(b=>b.onchange=()=>{let a=read('shopping',[]);a[+b.dataset.shop].done=b.checked;save('shopping',a);renderShop()});document.querySelectorAll('[data-shopdel]').forEach(b=>b.onclick=()=>{let a=read('shopping',[]);a.splice(+b.dataset.shopdel,1);save('shopping',a);renderShop()})}
$('addShop').onclick=()=>{let t=$('shopInput').value.trim();if(!t)return;let a=read('shopping',[]);a.push({text:t,done:false,date:dayKey()});save('shopping',a);$('shopInput').value='';renderShop()};


let activeGrowthChild='yeonwoo',editingGrowthId=null;
const growthProfiles={family:{name:'가족 공통',dob:''},yeonwoo:{name:familyProfile.firstName,dob:familyProfile.firstDob},yeonjun:{name:familyProfile.secondName,dob:familyProfile.secondDob},third:{name:familyProfile.thirdName,dob:familyProfile.thirdDob},fourth:{name:familyProfile.fourthName,dob:familyProfile.fourthDob}};
function growthAgeDays(dob,date){
 const birth=normalizeFamilyDate(dob),measured=normalizeFamilyDate(date);
 if(!birth||!measured)return null;
 const days=Math.floor((new Date(measured+'T12:00:00')-new Date(birth+'T12:00:00'))/86400000)+1;
 return Number.isFinite(days)&&days>=1?days:null;
}

// 2017 Korean National Growth Charts, boys' 50th-percentile standard values.
// Monthly values are used through 23 months, then half-year reference points.
const growthMedian={
 height:[[0,49.9],[1,54.7],[2,58.4],[3,61.4],[4,63.9],[5,65.9],[6,67.6],[7,69.2],[8,70.6],[9,72.0],[10,73.3],[11,74.5],[12,75.7],[13,76.9],[14,78.0],[15,79.1],[16,80.2],[17,81.2],[18,82.3],[19,83.2],[20,84.2],[21,85.1],[22,86.0],[23,86.9],[24,87.1],[30,91.9],[36,96.5],[42,99.8],[48,103.1],[54,106.3],[60,109.6],[66,112.8],[72,115.9]],
 weight:[[0,3.3],[1,4.5],[2,5.6],[3,6.4],[4,7.0],[5,7.5],[6,7.9],[7,8.3],[8,8.6],[9,8.9],[10,9.2],[11,9.4],[12,9.6],[13,9.9],[14,10.1],[15,10.3],[16,10.5],[17,10.7],[18,10.9],[19,11.1],[20,11.3],[21,11.5],[22,11.8],[23,12.0],[24,12.2],[30,13.3],[36,14.7],[42,15.8],[48,16.8],[54,17.9],[60,19.0],[66,20.1],[72,21.3]],
 head:[[0,34.5],[1,37.3],[2,39.1],[3,40.5],[4,41.6],[5,42.6],[6,43.3],[7,44.0],[8,44.5],[9,45.0],[10,45.4],[11,45.8],[12,46.1],[13,46.3],[14,46.6],[15,46.8],[16,47.0],[17,47.2],[18,47.4],[19,47.5],[20,47.7],[21,47.8],[22,48.0],[23,48.1],[24,48.3],[30,48.9],[36,49.8],[42,50.2],[48,50.5],[54,50.8],[60,51.1],[66,51.4],[72,51.7]]
};
function renderGrowth(){
 const profile=growthProfiles[activeGrowthChild],records=(()=>{try{return JSON.parse(localStorage.getItem('growthMeasurements')||'{}')}catch{return {}}})(),list=(records[activeGrowthChild]||[]).slice().sort((a,b)=>a.date.localeCompare(b.date));
 document.querySelectorAll('[data-growth-child]').forEach(b=>{
  const selected=document.querySelector('#growthNav [data-growth-view="records"].active')?(window.grSel||[]).includes(b.dataset.growthChild):b.dataset.growthChild===activeGrowthChild;
  b.classList.toggle('active',selected);b.removeAttribute('style');
 });
 const latestValue=field=>{for(let i=list.length-1;i>=0;i--){const v=list[i][field];if(v!==''&&v!=null&&Number.isFinite(Number(v)))return {value:v,date:list[i].date};}return null;};
 const preview=(id,field,unit)=>{
  const el=$(id);if(!el)return;
  const v=latestValue(field);
  el.textContent=v?`직전 기록 · ${v.value}${unit}`:'이전 기록 없음';
 };
 preview('growthHeightPreview','height','cm');
 preview('growthWeightPreview','weight','kg');
 preview('growthHeadPreview','head','cm');

 $('growthChildTitle').textContent='';
 $('growthDate').value=$('growthDate').value||dayKey();
 $('growthHeadField').style.display=activeGrowthChild!=='yeonwoo'?'block':'none';
 const latest=list.filter(x=>x.height||x.weight||x.head).slice(-1)[0];$('growthAgeInfo').innerHTML=latest?`가장 최근 측정 : ${+latest.date.slice(5,7)}월 ${+latest.date.slice(8,10)}일${profile.dob?` · 태어난 지 ${growthAgeDays(profile.dob,latest.date)??'?'}일`:''}<br>${[latest.height?`키 ${escapeHtml(String(latest.height))}cm`:'',latest.weight?`몸무게 ${escapeHtml(String(latest.weight))}kg`:'',latest.head?`머리둘레 ${escapeHtml(String(latest.head))}cm`:''].filter(Boolean).join(' · ')}`:'아직 성장 기록이 없어요.';
 const draw=(field,label,unit)=>{
  const pts=profile.dob?list.filter(x=>x[field]!==''&&x[field]!=null&&Number.isFinite(Number(x[field]))).map(x=>({day:growthAgeDays(profile.dob,x.date),v:Number(x[field]),date:x.date})).filter(x=>x.day!==null):[];
  if(!pts.length)return `<div class="muted gr-empty">${label} 기록을 입력하면 그래프가 나타나요.</div>`;
  const xMin=pts[0].day,xMax=Math.max(pts[pts.length-1].day,xMin+30);
  const rawRef=growthMedian[field].map(([m,v])=>({day:Math.round(m*365.2425/12)+1,v}));
  const interpolate=day=>{let i=rawRef.findIndex(p=>p.day>=day);if(i<=0)return rawRef[0].v;const a=rawRef[i-1],b=rawRef[i];return a.v+(b.v-a.v)*(day-a.day)/(b.day-a.day);};
  const ref=[{day:xMin,v:interpolate(xMin)},...rawRef.filter(p=>p.day>xMin&&p.day<xMax),{day:xMax,v:interpolate(xMax)}];
  const vals=pts.map(p=>p.v).concat(ref.map(p=>p.v)),min=Math.min(...vals),max=Math.max(...vals),pad=Math.max((max-min)*.16,field==='height'?2:field==='weight'?.7:.7),lo=Math.max(0,min-pad),hi=max+pad;
  /* 처음엔 최근 1년만 화면에 보이게: 기간이 길면 그래프를 옆으로 넓히고(글씨 크기는 그대로) 맨 오른쪽(최근)부터 보여 줌 */
  /* 전체 기록을 한 화면에 (흐름이 보이게) — 자세히 보려면 두 손가락으로 확대 */
  /* 측정과 측정 사이가 길면(3달 넘게) 그 기간을 줄여서 그림 — 흐름이 한눈에 보이게. 너무 가까운 점은 조금 띄움 */
  const kn=[...new Set(pts.map(p=>p.day))].sort((a,b)=>a-b),eg=g=>g>90?90+(g-90)*.2:Math.max(g,Math.min(30,g*3)),pos=[0];for(let i=1;i<kn.length;i++)pos.push(pos[i-1]+eg(kn[i]-kn[i-1]));
  const M=d=>{if(d<=kn[0])return d-kn[0];for(let i=1;i<kn.length;i++)if(d<=kn[i])return pos[i-1]+(d-kn[i-1])/(kn[i]-kn[i-1])*(pos[i]-pos[i-1]);return pos[pos.length-1]+(d-kn[kn.length-1])};
  const gaps=[];for(let i=1;i<kn.length;i++)if(kn[i]-kn[i-1]>90)gaps.push([kn[i-1],kn[i]]);
  /* 측정이 8번보다 많으면 한 화면에 8개쯤만 보이게 옆으로 넓히고, 처음엔 최근(오른쪽)부터 */const FX=Math.max(1,kn.length/8),W=Math.round(680*FX),H=300,L=55,R=18,T=18,B=42,m0=M(xMin),m1=Math.max(M(xMax),m0+1),L0=L+16,X=d=>L0+(M(d)-m0)/(m1-m0)*(W-L0-R),Y=v=>T+(hi-v)/(hi-lo)*(H-T-B);
  const path=a=>a.map((p,i)=>(i?'L':'M')+X(p.day).toFixed(1)+','+Y(p.v).toFixed(1)).join(' ');
  const ticks=5,grid=Array.from({length:ticks+1},(_,i)=>lo+(hi-lo)*i/ticks);
  const reference=path(ref),actual=path(pts);
  return `<div style="font-weight:800;margin:12px 0 4px">${label} (${unit})<span class="gr-swipe">${FX>1?'옆으로 밀면 예전 기록 · 두 손가락으로 확대':'두 손가락으로 확대 · 확대하면 옆으로 밀기'}</span></div><div class="gr-cw"><div class="gr-sc"><svg data-fx="${FX.toFixed(3)}" viewBox="0 0 ${W} ${H}" style="width:${(FX*100).toFixed(2)}%;min-width:310px;background:#fff;border-radius:12px;display:block">
  ${grid.map(v=>`<line x1="${L}" y1="${Y(v)}" x2="${W-R}" y2="${Y(v)}" stroke="#dedbe4" stroke-width="1"/>`).join('')}
  <line x1="${L}" y1="${H-B}" x2="${W-R}" y2="${H-B}" stroke="#aaa"/>
  <path d="${reference}" fill="none" stroke="#28a9b7" stroke-width="3" stroke-dasharray="7 5"/>
  <path d="${actual}" fill="none" stroke="#5269bd" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
  ${pts.map(p=>`<circle cx="${X(p.day)}" cy="${Y(p.v)}" r="5.5" fill="#fff" stroke="#5269bd" stroke-width="3"/><circle class="gr-hit" cx="${X(p.day)}" cy="${Y(p.v)}" r="16" fill="transparent" data-gp="${field}|${p.day}|${p.v}|${p.date}|${unit}|${label}"/>`).join('')}
  ${pts.map(p=>`<text x="${X(p.day)}" y="${Y(p.v)-10}" text-anchor="middle" font-size="11" fill="#3f4f9c">${p.v}</text>`).join('')}
  
  ${gaps.map(([a,b])=>{const x=(X(a)+X(b))/2,mo=Math.round((b-a)/30.44);return `<g><rect x="${x-8}" y="${H-B-7}" width="16" height="14" rx="5" fill="#fff"/><path d="M${x-5} ${H-B+5} l4 -10 M${x+1} ${H-B+5} l4 -10" stroke="#b9a3e8" stroke-width="1.6"/><title>${mo}개월 건너뜀</title></g>`}).join('')}${(()=>{/* x축: 측정한 때의 나이(왼쪽→오른쪽 커짐), 겹치면 건너뜀 */const ag=d=>{const m=Math.floor(d/30.44);return m<24?m+'개월':Math.floor(m/12)+'살'+(m%12?' '+m%12+'개월':'')};const L2=[];pts.forEach((p,k)=>{const x=X(p.day),pv=L2[L2.length-1];const tt=ag(p.day);if(pv&&pv.t===tt&&k!==pts.length-1)return;if(!pv||x-pv.x>=48)L2.push({x,t:tt});else if(k===pts.length-1)L2[L2.length-1]={x,t:ag(p.day)}});return L2.map(l=>`<text x="${l.x}" y="${H-B+18}" text-anchor="middle" font-size="11" fill="#8a76ad">${l.t}</text>`).join('')})()}
  <text x="${W-R-3}" y="${T+12}" text-anchor="end" font-size="12" fill="#168d9a">- - 50백분위수</text></svg></div>${/* 세로축: 옆으로 밀어도 제자리에 있게 따로 얹는다 */''}<svg class="gr-ax" data-w="${W}" viewBox="0 0 ${L+1} ${H}" aria-hidden="true"><rect width="${L+1}" height="${H}" fill="#fff"/>${grid.map(v=>`<text x="${L-8}" y="${Y(v)+4}" text-anchor="end" font-size="12" fill="#666">${v.toFixed(1)}</text>`).join('')}<line x1="${L}" y1="${T}" x2="${L}" y2="${H-B+.5}" stroke="#aaa"/></svg></div>`;
 };
 $('growthChart').innerHTML=draw('height','키','cm')+draw('weight','몸무게','kg')+(activeGrowthChild!=='yeonwoo'?draw('head','머리둘레','cm'):'');
 /* 두 손가락으로 벌리면 확대(손 놓아도 그대로 유지)·오므리면 축소, 확대한 뒤엔 옆으로 밀어서 보기 — 예전 방식 */
 window.grZoomM=window.grZoomM||{};$('growthChart').querySelectorAll('.gr-sc').forEach((wrap,gi)=>{const svg=wrap.querySelector('svg'),zk=['height','weight','head'][gi];let d0=0,s0=1,sc=grZoomM[zk]||1;const fx=+svg.dataset.fx||1;
  const dist=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);
  svg.style.width=(sc*fx*100)+'%';svg.style.maxWidth='none';{const ax=wrap.parentElement.querySelector('.gr-ax'),fit=()=>{const w=svg.getBoundingClientRect().width;if(w)ax.style.width=(w*ax.viewBox.baseVal.width/+ax.dataset.w)+'px'};fit();if(window.ResizeObserver)new ResizeObserver(fit).observe(svg);else requestAnimationFrame(fit)}requestAnimationFrame(()=>{wrap.scrollLeft=wrap.scrollWidth});
  wrap.addEventListener('touchstart',e=>{if(e.touches.length===2){d0=dist(e.touches);s0=sc}},{passive:true});
  wrap.addEventListener('touchmove',e=>{if(e.touches.length===2&&d0){e.preventDefault();const r=wrap.getBoundingClientRect(),mx=(e.touches[0].clientX+e.touches[1].clientX)/2-r.left,ratio=(wrap.scrollLeft+mx)/wrap.scrollWidth;
   sc=Math.max(1,Math.min(6,s0*dist(e.touches)/d0));svg.style.width=(sc*fx*100)+'%';wrap.scrollLeft=ratio*wrap.scrollWidth-mx;grZoomM[zk]=sc}},{passive:false});
  wrap.addEventListener('touchend',e=>{if(e.touches.length<2)d0=0},{passive:true});wrap.addEventListener('touchcancel',()=>{d0=0},{passive:true});
  let lt=0;wrap.addEventListener('click',e=>{if(e.target.closest('[data-gp]'))return;const n=Date.now();if(n-lt<350){sc=1;grZoomM[zk]=1;svg.style.width=(fx*100)+'%';wrap.scrollLeft=wrap.scrollWidth}lt=n});
 })
}
window.grSel=[];
document.querySelectorAll('[data-growth-child]').forEach(b=>b.onclick=()=>{if(document.querySelector('#growthNav [data-growth-view="records"].active')&&window.grRecRender){const k=b.dataset.growthChild,vis=[...document.querySelectorAll('#growthKids [data-growth-child]')].filter(x=>x.offsetParent).map(x=>x.dataset.growthChild);let a=grSel.includes(k)?grSel.filter(y=>y!==k):[...grSel,k];if(a.length>=vis.length)a=[];grSel=a;grRecRender();return}activeGrowthChild=b.dataset.growthChild;editingGrowthId=null;$('growthSave').textContent='저장';renderGrowth();});

const dayKey=()=>{const p=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());const v=Object.fromEntries(p.map(x=>[x.type,x.value]));return `${v.year}-${v.month}-${v.day}`};
function menstrualRecords(){return read('menstrualRecords',[])}
/* 끝난 날을 아직 안 적은 생리는 지난 기록의 평균 기간(없으면 5일)만큼만 표시 */
let _pLenC={k:'',v:5};
function famPeriodLen(){const raw=localStorage.getItem('family_menstrualRecords')||'';if(_pLenC.k===raw)return _pLenC.v;const L=menstrualRecords().filter(r=>r.start&&r.end).map(r=>Math.round((new Date(r.end+'T12:00:00')-new Date(r.start+'T12:00:00'))/86400000)+1).filter(n=>n>=2&&n<=10).slice(-6);const v=L.length?Math.round(L.reduce((a,b)=>a+b,0)/L.length):5;_pLenC={k:raw,v};return v}
function famPeriodEnd(r){if(r.end)return r.end;const x=new Date(r.start+'T12:00:00');x.setDate(x.getDate()+famPeriodLen()-1);return famDK(x)}
function menstrualRecordForDate(date){return menstrualRecords().find(r=>r.start<=date&&famPeriodEnd(r)>=date)}
/* 배란일·가임기 예상(마지막 생리 시작일 기준 다음 한 주기만): 다음 생리 예정일 14일 전을 배란일, 그 3일 전~2일 뒤를 가임기로 계산 (평균 주기, 기록이 하나면 28일) */
let _fertC={k:'',v:null};
/* 주기 계산: 20~45일 사이 정상 범위 주기만, 최근 6번까지 평균. 3번(약 3개월) 미만이면 low=true로 '참고용' 표시 */
function famCycleInfo(rows){const st=rows.map(r=>r.start),cy=[];for(let i=1;i<st.length;i++){const c=Math.round((new Date(st[i]+'T12:00:00')-new Date(st[i-1]+'T12:00:00'))/86400000);if(c>=20&&c<=45)cy.push(c)}
 const use=cy.slice(-6);return {avg:use.length?Math.round(use.reduce((a,b)=>a+b,0)/use.length):28,n:use.length,low:use.length<3,has:use.length>0}}
const famDK=x=>`${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,'0')}-${String(x.getDate()).padStart(2,'0')}`;
function famFert(){const raw=localStorage.getItem('family_menstrualRecords')||'',on=read('ovuOn',true),k=raw+'|'+on;if(_fertC.k===k)return _fertC.v;let v=null;
 const rows=menstrualRecords().slice().sort((a,b)=>a.start.localeCompare(b.start));
 if(on&&rows.length){const st=rows.map(r=>r.start),CI=famCycleInfo(rows),avg=CI.avg,fert=new Set(),ovu=new Set(),ov=[];
  const add=(d,n)=>{const x=new Date(d+'T12:00:00');x.setDate(x.getDate()+n);return famDK(x)};
  /* 지난 주기마다: 다음 생리 시작 14일 전이 배란일 → 지난 가임기도 다시 계산해서 남겨 둠 */
  for(let i=1;i<st.length;i++){const c=Math.round((new Date(st[i]+'T12:00:00')-new Date(st[i-1]+'T12:00:00'))/86400000);if(c<20||c>45)continue;const o=add(st[i],-14);ovu.add(o);ov.push(o);for(let j=-3;j<=2;j++)fert.add(add(o,j))}
  {const o=add(st[st.length-1],avg-14);ovu.add(o);ov.push(o);for(let j=-3;j<=2;j++)fert.add(add(o,j))}
  v={fert,ovu,ov,avg,n:CI.n,low:CI.low}}
 _fertC={k,v};return v}
function renderMenstrualSummary(){
 const el=$('menstrualSummary');if(!el)return;{const oc=$('ovuOn');if(oc)oc.checked=!!read('ovuOn',true)}
 const rows=menstrualRecords().slice().sort((a,b)=>a.start.localeCompare(b.start));
 const CI=famCycleInfo(rows),avg=CI.has?CI.avg:null;
 const last=rows[rows.length-1],durations=rows.filter(r=>r.end).map(r=>Math.round((new Date(r.end+'T12:00:00')-new Date(r.start+'T12:00:00'))/86400000)+1);
 const avgDuration=durations.length?Math.round(durations.reduce((a,b)=>a+b,0)/durations.length*10)/10:null;
 const nextStart=last&&avg?(()=>{
  const next=new Date(last.start+'T12:00:00');next.setDate(next.getDate()+avg);
  return `${next.getFullYear()}-${String(next.getMonth()+1).padStart(2,'0')}-${String(next.getDate()).padStart(2,'0')}`;
 })():null;
 el.innerHTML=[
  `최근 시작일: <b>${last?last.start:'-'}</b>`,
  `다음 시작 예상일: <b>${nextStart||'-'}</b>`,
  `평균 주기: <b>${avg?avg+'일':'-'}</b>${CI.has?` <span style="font-size:12px;color:#9a8db0">(최근 ${CI.n}번 주기 기준)</span>`:''}`,
  ...(rows.length&&CI.low?[`<span style="font-size:12.5px;color:#c95c84">기록이 3개월(주기 3번) 미만이라 예측은 참고용이에요. 생리 시작일을 ${Math.max(1,3-CI.n)}번 더 기록하면 더 정확해져요.</span>`]:[]),
  `평균 생리 기간: <b>${avgDuration?avgDuration+'일':'-'}</b>`,
  ...(()=>{const f=famFert(),td=dayKey();if(!f)return [];const o=f.ov.find(x=>x>=td)||f.ov[0],a=new Date(o+'T12:00:00'),b=new Date(o+'T12:00:00');a.setDate(a.getDate()-3);b.setDate(b.getDate()+2);return [`다음 배란 예상일: <b class="ovu-t">${o}</b>`,`가임기 예상: <b class="ovu-t">${famDK(a).slice(5).replace('-','.')} ~ ${famDK(b).slice(5).replace('-','.')}</b>`]})()
 ].map(line=>`<div style="padding:3px 0">${line}</div>`).join('');
 const history=$('menstrualHistory');
 if(history)history.innerHTML=rows.length?rows.slice().reverse().map(r=>`<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:9px 0;border-bottom:1px solid #f1e5eb;font-size:15px"><span>🌸 ${r.start} ~ ${r.end||'진행 중'}</span><button type="button" class="tab" data-period-delete="${r.start}">삭제</button></div>`).join(''):'<div class="muted">아직 기록이 없어요.</div>';
}
document.addEventListener('change',e=>{if(e.target.id==='ovuOn'){save('ovuOn',e.target.checked);renderMenstrualSummary();renderMonthPage()}});
function saveMenstrualRecords(rows){
 save('menstrualRecords',rows);renderMenstrualSummary();renderMonthPage();
}
function recordPeriodStart(date){
 const rows=menstrualRecords(),open=rows.find(r=>!r.end);
 if(open){alert('종료일이 기록되지 않은 생리 기간이 있어요. 먼저 종료일을 기록해 주세요.');return;}
 if(rows.some(r=>r.start===date)){alert('이미 기록된 생리 시작일이에요.');return;}
 rows.push({start:date,end:''});saveMenstrualRecords(rows);
}
function recordPeriodEnd(date){
 const rows=menstrualRecords(),open=rows.slice().reverse().find(r=>!r.end);
 if(!open){alert('먼저 생리 시작일을 기록해 주세요.');return;}
 if(date<open.start){alert('종료일은 시작일과 같거나 이후여야 해요.');return;}
 open.end=date;saveMenstrualRecords(rows);
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-period-action]');if(!b)return;
 const action=b.dataset.periodAction,date=b.dataset.periodDate;
 if(action==='start')recordPeriodStart(date);
 if(action==='end')recordPeriodEnd(date);
 if(action==='remove'){
  if(!confirm(date+' 생리 기록을 삭제할까요?'))return;
  saveMenstrualRecords(menstrualRecords().filter(r=>!(r.start<=date&&(!r.end||r.end>=date))));
 }
});

let selectedMealDate=dayKey(),mealEditLoadedDate='';
function normalizeMealDate(value){const digits=String(value||'').replace(/\D/g,'');return digits.length===8?`${digits.slice(0,4)}-${digits.slice(4,6)}-${digits.slice(6,8)}`:''}
function mealsForDate(date){
 let all=read('mealsByDate',{});
 if(!all[date]){
  let legacy=read('meals',{});
  /* 예전 ‘오늘 식단’ 칸은 날짜가 없어서, 날짜별 기록이 하나도 없을 때(처음 옮길 때)만 씀 — 어제 식단이 오늘로 넘어오던 문제 */
  if(date===dayKey() && Object.keys(legacy).length && !Object.keys(all).length)all[date]=legacy;
 }
 {const d=all[date]||{},s=familyProfile.secondName;if(s&&d[s]&&!d[s]['아침']&&(d[s]['1끼']||d[s]['2끼']))d[s]=Object.assign({},d[s],{'아침':d[s]['1끼']||'','점심':d[s]['2끼']||''});return d}
}
/* 쉼표로 입력한 메뉴를 개별 항목으로 나눠 기록·반응을 연결해요. */
function splitMealMenuNames(value){return [...new Set(String(value||'').split(/[,，、]/).map(x=>x.trim().replace(/\s+/g,' ')).filter(Boolean))]}
/* 식단: 엄마·아빠 같이/따로 입력 (날짜별) */
function famMP(date,data,edit){const sp=!!(read('mealSplit',{})||{})[date];data=data||{};if(edit)return sp?['엄마','아빠']:['엄마·아빠'];const has=n=>Object.values(data[n]||{}).some(Boolean);if(sp)return ['엄마','아빠'];return ['엄마·아빠',...['엄마','아빠'].filter(has)]}
function renderMealEditor(dataOverride){
 if(!$('mealDate').value)$('mealDate').value=selectedMealDate;
 selectedMealDate=normalizeMealDate($('mealDate').value)||selectedMealDate||dayKey();
 const data=dataOverride&&typeof dataOverride==='object'?dataOverride:{},people=[...famMP(selectedMealDate,data,1).map(n=>[n,['아침','점심','저녁']]),...(famReg('first')?[[familyProfile.firstName,['아침','점심','저녁']]]:[]),...(famReg('second')?[[familyProfile.secondName,['아침','점심','저녁']]]:[]),...(familyProfile.thirdName?[[familyProfile.thirdName,['아침','점심','저녁']]]:[]),...(familyProfile.fourthName?[[familyProfile.fourthName,['아침','점심','저녁']]]:[])];
 $('mealEditor').innerHTML=people.map(([person,times])=>`<div class="meal-card"><div class="meal-ph"><b>${person}</b>${person==='엄마·아빠'?'<button type="button" class="btn meal-split" data-split="1">따로 입력</button>':person==='엄마'?'<button type="button" class="btn meal-split" data-split="0">같이 입력</button>':''}</div>${times.map(t=>`<div class="meal-row"><b>${t}</b><input class="field meal-entry" data-person="${person}" data-time="${t}" placeholder="${t} 메뉴 입력" value="${escapeHtml((data[person]||{})[t]||'')}"></div>`).join('')}</div>`).join('');
 (window.renderIngredients&&window.renderIngredients());
}
document.addEventListener('click',e=>{const b=e.target.closest('.meal-split');if(!b)return;const d=normalizeMealDate($('mealDate').value)||selectedMealDate||dayKey(),sp=read('mealSplit',{})||{},data={},T=['아침','점심','저녁'];document.querySelectorAll('.meal-entry').forEach(i=>{data[i.dataset.person]=data[i.dataset.person]||{};data[i.dataset.person][i.dataset.time]=i.value.trim()});
 if(b.dataset.split==='1'){sp[d]=1;const pa=data['엄마·아빠']||{};['엄마','아빠'].forEach(n=>{data[n]=data[n]||{};T.forEach(t=>{if(!data[n][t]&&pa[t])data[n][t]=pa[t]})})}else{delete sp[d];const m=data['엄마']||{},f=data['아빠']||{},pa=data['엄마·아빠']=data['엄마·아빠']||{};T.forEach(t=>{const v=m[t]===f[t]?(m[t]||''):[m[t]&&'엄마 '+m[t],f[t]&&'아빠 '+f[t]].filter(Boolean).join(' / ');if(v)pa[t]=v});delete data['엄마'];delete data['아빠']}
 save('mealSplit',sp);selectedMealDate=d;renderMealEditor(data)});
/* 식단표 사진(문서) 인식 → 한 끼니만 등록, 김치류는 자동 제외 */
/* 식단 인식: 한글 메뉴만(영어·숫자·괄호·원문자 무시) + 음식 사전으로 걸러내고 비슷한 글자는 고쳐요 */
const MO_KIM=/(김치|깍두기|섞박지|겉절이|단무지|피클|절임)$/,MO_SKIP=/(원산지|칼로리|열량|단백질|탄수화물|알레르기|알러지|식단|영양|오전|오후|간식|점심|중식|석식|조식|저녁|아침|일자|요일|어린이집|유치원|급식|날짜|메뉴|발행|센터|지원|표시|국내산|주의|배식|지도|고양시|과일$)/;
const MO_DICT='백미밥 쌀밥 잡곡밥 흑미밥 현미밥 보리밥 수수밥 찹쌀밥 차조밥 기장밥 콩밥 율무밥 오곡밥 영양밥 김밥 주먹밥 볶음밥 비빔밥 덮밥 카레라이스 하이라이스 짜장밥 오므라이스 유부초밥 미역국 소고기미역국 된장국 버섯된장국 호박된장국 시금치된장국 얼갈이된장국 건새우된장국 아욱국 근대국 시래기국 콩나물국 무채국 무국 어묵국 북엇국 황태채국 감자국 감자달걀국 달걀국 계란국 달걀팟국 떡국 만둣국 물만둣국 들깨무국 들깨뭇국 유부장국 우동장국 순두부국 두부새우젓국 애호박젓국 모둠버섯국 감자탕 갈비탕 곰탕 삼계탕 설렁탕 육개장 김치찌개 된장찌개 순두부찌개 부대찌개 동태찌개 소고기야채죽 야채죽 전복죽 단호박죽 호박죽 연근죽 시금치죽 두부채소죽 유부채소죽 브로콜리치즈죽 불고기 버섯소불고기 돼지불고기 제육볶음 돈육볶음 돈육깻잎볶음 닭갈비 닭볶음탕 찜닭 순살간장찜닭 닭강정 닭튀김 탕수육 돈가스 생선가스 생선까스 돈육폭찹 함박스테이크 미트볼 너비아니 고등어구이 삼치구이 가자미구이 갈치구이 훈제오리구이 오리불고기 동그랑땡 동태전 호박전 감자전 부추전 참치채소전 모둠채소전 달걀말이 계란말이 계란찜 달걀찜 삼색달걀찜 두부조림 두부양념조림 두부강정 감자조림 메추리알조림 장조림 돈육버섯장조림 닭토마토조림 고등어조림 어묵볶음 어묵잡채 잡채 채소당면국 감자채볶음 멸치볶음 잔멸치볶음 애호박볶음 애호박나물 시금치나물 콩나물무침 숙주나물 숙주크랩무침 청경채나물 가지나물 오이나물 오이무침 새콤오이무침 무생채 새콤무생채 도라지무침 미역줄기볶음 김자반 김구이 올리브김구이 연근조림 연근깨소스무침 브로콜리맛살무침 유부채소무침 양배추찜 양배추콘샐러드 마카로니샐러드 과일샐러드 감자샐러드 다시마양파국 숭늉 이오요쿠르트 요구르트 우동 볶음우동 국수 쌀국수 칼국수 수제비 스파게티 로제스파게티 짜장면 카레 샌드위치 핫도그 떡볶이'.split(' ');
const MO_SUF=['밥','죽','국','탕','찌개','볶음','조림','구이','찜','전','무침','나물','샐러드','까스','가스','불고기','잡채','카레','스파게티','우동','국수','수제비','튀김','강정','부침','생채','말이','스테이크','요구르트','쌈'];
const moLev=(a,b)=>{if(Math.abs(a.length-b.length)>2)return 9;const d=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let p=d[0];d[0]=i;for(let j=1;j<=b.length;j++){const t=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]===b[j-1]?0:1));p=t}}return d[b.length]};
function moFood(w){w=w.replace(/[^가-힣&]/g,'');if(w.length<2||w.length>14||MO_SKIP.test(w)||MO_KIM.test(w))return '';if(MO_DICT.includes(w))return w;
 let best='',bd=9;for(const x of MO_DICT){const d=moLev(w,x);if(d<bd){bd=d;best=x}}if(best&&(bd===1&&w.length>=3||bd===2&&w.length>=6))return best;
 return w.split('&').every(p=>p.length>=2&&MO_SUF.some(s2=>p.endsWith(s2)))?w:''}
function moClean(t){return String(t||'').replace(/\([^)]*\)/g,' ').replace(/[①-⑳㉑-㉟⓪-⓿]/g,' ').replace(/[A-Za-z0-9]+/g,' ').replace(/[★☆●○◆◇■□※*·]/g,' ')}
function moSection(raw,t){const re=/(오전\s*간식|오후\s*간식|점심|중식|석식|저녁|아침|조식)/g,tg=t==='점심'?/점심|중식/:t==='저녁'?/저녁|석식/:/아침|조식|오전/;if(!re.test(raw))return raw;const parts=String(raw).split(re);let out='',take=false;parts.forEach((x,i)=>{if(i%2===1){take=tg.test(x)&&!/간식/.test(x)||(t==='아침'&&/오전/.test(x))}else if(take)out+=' '+x});return out||raw}
function moParse(raw){const out=[];moClean(raw).split(/[\n,\/|]+|\s+/).forEach(x=>{const w=moFood(x);if(w&&!out.includes(w))out.push(w)});return out}
/* 표 모양 식단표: 글자 위치로 날짜 칸과 끼니 줄을 찾아 나눠요 */
function moTable(words,t,baseDate){const base=new Date(baseDate+'T12:00:00'),Y=base.getFullYear(),M=base.getMonth(),ML=new Date(Y,M+1,0).getDate(),W=words.filter(w=>w.text&&w.text.trim()).map(w=>({s:w.text.trim(),x:(w.bbox.x0+w.bbox.x1)/2,y:(w.bbox.y0+w.bbox.y1)/2,x0:w.bbox.x0}));
 const H=W.map(w=>{const m=w.s.match(/^(\d{1,2})\s*\(?\s*([월화수목금토일])/);return m&&+m[1]>=1&&+m[1]<=ML?{...w,d:+m[1]}:null}).filter(Boolean);if(H.length<2)return null;
 const minX=Math.min(...H.map(h=>h.x0)),labRe=t==='점심'?/점심|중식/:t==='저녁'?/저녁|석식/:/아침|조식|오전/,anyLab=/점심|중식|저녁|석식|아침|조식|간식|일자/,labs=W.filter(w=>w.x<minX&&anyLab.test(w.s)),map={};
 W.forEach(w=>{if(H.includes(w)||w.x<minX-10)return;const above=H.filter(h=>h.y<w.y-4);if(!above.length)return;const ry=Math.max(...above.map(h=>h.y)),row=above.filter(h=>Math.abs(h.y-ry)<40);let h=row[0];row.forEach(c=>{if(Math.abs(c.x-w.x)<Math.abs(h.x-w.x))h=c});
  const nx=H.filter(h2=>h2.y>ry+40).map(h2=>h2.y),ny=nx.length?Math.min(...nx):1e9,lab=labs.filter(l=>l.y>ry&&l.y<ny).sort((p,q)=>Math.abs(p.y-w.y)-Math.abs(q.y-w.y))[0];if(labs.length&&(!lab||!labRe.test(lab.s)))return;
  moParse(w.s).forEach(f=>{const k=famDK(new Date(Y,M,h.d,12)),a=map[k]=map[k]||[];if(!a.includes(f))a.push(f)})});
 const r=Object.keys(map).sort().map(k=>({d:k,v:map[k].join(', ')}));return r.length?r:null}
function moPrep(file){return new Promise(ok=>{const fr=typeof file==='string'?{result:file}:new FileReader();fr.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(2.2,2400/Math.max(im.width,im.height))||1,c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);const g=c.getContext('2d');g.drawImage(im,0,0,c.width,c.height);const d=g.getImageData(0,0,c.width,c.height),p=d.data;for(let i=0;i<p.length;i+=4){let v=.3*p[i]+.59*p[i+1]+.11*p[i+2];v=v>165?255:v<95?0:(v-95)*255/70;p[i]=p[i+1]=p[i+2]=v}g.putImageData(d,0,0);ok(c.toDataURL('image/png'))};im.onerror=()=>ok(fr.result);im.src=fr.result};if(typeof file==='string')fr.onload();else fr.readAsDataURL(file)})}
function moCrop(file){return new Promise(done=>{const fr=new FileReader();fr.onload=()=>{const im=new Image();im.onload=()=>{let rot=0,src=im;
 const o=document.createElement('div');o.className='mc-wrap';o.innerHTML='<div class="mc-card"><div class="fvc-title">사진 크기 조절</div><div class="md-hint">네 모서리를 끌어 일주일(또는 하루) 칸만 남겨 주세요. 왼쪽의 점심·간식 글자도 함께 넣으면 끼니를 더 잘 골라요.</div><div class="mc-stage"><canvas class="mc-cv"></canvas><div class="mc-box"><i data-h="nw"></i><i data-h="ne"></i><i data-h="sw"></i><i data-h="se"></i></div></div><div class="mc-tools"><button type="button" class="btn" data-mc-rot>↻ 돌리기</button><button type="button" class="btn" data-mc-all>전체 선택</button></div><div class="fvc-act"><button type="button" class="fb-secondary" data-mc-no>취소</button><button type="button" class="fb-primary" data-mc-ok>이 부분 읽기</button></div></div>';
 document.body.append(o);const cv=o.querySelector('.mc-cv'),bx=o.querySelector('.mc-box'),st=o.querySelector('.mc-stage');let W=0,H=0,r={};
 const place=()=>{bx.style.left=r.x+'px';bx.style.top=r.y+'px';bx.style.width=r.w+'px';bx.style.height=r.h+'px'};
 const paint=()=>{const sw=rot%180?src.height:src.width,sh=rot%180?src.width:src.height,mw=Math.min(window.innerWidth*.86,520),mh=window.innerHeight*.56,k=Math.min(mw/sw,mh/sh);W=Math.round(sw*k);H=Math.round(sh*k);cv.width=W;cv.height=H;const g=cv.getContext('2d');g.save();g.translate(W/2,H/2);g.rotate(rot*Math.PI/180);const dw=rot%180?H:W,dh=rot%180?W:H;g.drawImage(src,-dw/2,-dh/2,dw,dh);g.restore();st.style.width=W+'px';st.style.height=H+'px';r={x:Math.round(W*.05),y:Math.round(H*.05),w:Math.round(W*.9),h:Math.round(H*.9)};place()};
 paint();let drag=null;
 st.addEventListener('pointerdown',e=>{const h=e.target.dataset&&e.target.dataset.h,b=st.getBoundingClientRect(),px=e.clientX-b.left,py=e.clientY-b.top;if(!h&&!(px>=r.x&&px<=r.x+r.w&&py>=r.y&&py<=r.y+r.h))return;drag={h:h||'move',sx:e.clientX,sy:e.clientY,r:{...r}};st.setPointerCapture(e.pointerId);e.preventDefault()});
 st.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.sx,dy=e.clientY-drag.sy,q=drag.r,M=36;let{x,y,w,h}=q;
  if(drag.h==='move'){x=Math.min(Math.max(0,q.x+dx),W-q.w);y=Math.min(Math.max(0,q.y+dy),H-q.h)}
  else{if(drag.h.includes('w')){x=Math.min(Math.max(0,q.x+dx),q.x+q.w-M);w=q.x+q.w-x}if(drag.h.includes('e')){w=Math.min(Math.max(M,q.w+dx),W-q.x)}if(drag.h.includes('n')){y=Math.min(Math.max(0,q.y+dy),q.y+q.h-M);h=q.y+q.h-y}if(drag.h.includes('s')){h=Math.min(Math.max(M,q.h+dy),H-q.y)}}
  r={x,y,w,h};place()});
 const end=()=>{drag=null};st.addEventListener('pointerup',end);st.addEventListener('pointercancel',end);
 o.addEventListener('click',e=>{const t=e.target;if(t.closest('[data-mc-rot]')){rot=(rot+90)%360;paint();return}if(t.closest('[data-mc-all]')){r={x:0,y:0,w:W,h:H};place();return}if(t.closest('[data-mc-no]')){o.remove();done(null);return}
  if(t.closest('[data-mc-ok]')){const full=document.createElement('canvas'),sw=rot%180?src.height:src.width,sh=rot%180?src.width:src.height;full.width=sw;full.height=sh;const g=full.getContext('2d');g.translate(sw/2,sh/2);g.rotate(rot*Math.PI/180);g.drawImage(src,-src.width/2,-src.height/2);const k=sw/W,c=document.createElement('canvas');c.width=Math.max(1,Math.round(r.w*k));c.height=Math.max(1,Math.round(r.h*k));c.getContext('2d').drawImage(full,r.x*k,r.y*k,r.w*k,r.h*k,0,0,c.width,c.height);o.remove();done(c.toDataURL('image/jpeg',.92))}})};
 im.onerror=()=>done(fr.result);im.src=fr.result};fr.readAsDataURL(file)})}
const moWords=data=>{if(data&&data.words&&data.words.length)return data.words;const o=[];(data&&data.blocks||[]).forEach(b=>(b.paragraphs||[]).forEach(p=>(p.lines||[]).forEach(l=>(l.words||[]).forEach(w=>o.push(w)))));return o};
function moOCR(){return new Promise((ok,no)=>{if(window.Tesseract)return ok(window.Tesseract);const sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/npm/tesseract.js@5.1.0/dist/tesseract.min.js';sc.onload=()=>window.Tesseract?ok(window.Tesseract):no();sc.onerror=()=>no();document.head.append(sc)})}
function moParseMulti(raw,per,baseDate){const base=new Date(baseDate+'T12:00:00'),Y=base.getFullYear(),M=base.getMonth(),mon=new Date(base);mon.setDate(base.getDate()+(base.getDay()===0?1:base.getDay()===6?2:-(base.getDay()-1)));const WD='월화수목금토일',map={};let cur=null;
 String(raw||'').split('\n').forEach(line=>{let L=line.replace(/\([^)]*\)/g,' '),m,had=false;
  if((m=L.match(/(\d{1,2})\s*월\s*(\d{1,2})\s*일|(\d{1,2})\s*[\/.]\s*(\d{1,2})|(?:^|\s)(\d{1,2})\s*일?\s*\(?\s*(?=[월화수목금토일])/))&&+(m[2]||m[4]||m[5])>=1&&+(m[2]||m[4]||m[5])<=new Date(Y,M+1,0).getDate()){cur=famDK(new Date(Y,M,+(m[2]||m[4]||m[5]),12));L=L.replace(m[0],' ');had=true}
    if((m=L.match(/(^|[\s(])([월화수목금토일])(요일)?(?=[\s)]|$)/))){if(!had){const d=new Date(mon);d.setDate(mon.getDate()+WD.indexOf(m[2]));cur=famDK(d)}L=L.replace(m[0],' ')}
  if(cur){const it=moParse(L),arr=map[cur]=map[cur]||[];it.forEach(x=>{if(!arr.includes(x))arr.push(x)})}});
 return Object.keys(map).sort().filter(k=>map[k].length).map(k=>({d:k,v:map[k].join(', ')}))}
/* 일주일 입력은 인식된 첫 날짜부터 5일 칸을 항상 만들어 빈 칸도 수정·저장할 수 있게 해요. */
function moEnsureWeekRows(input,baseDate){
 const byDate=new Map((input||[]).map(r=>[r.d,String(r.v||'').trim()]));
 const anchor=[...byDate.keys()].sort()[0]||baseDate;
 const start=new Date(anchor+'T12:00:00');
 return Array.from({length:5},(_,i)=>{const d=new Date(start);d.setDate(start.getDate()+i);const k=famDK(d);return {d:k,v:byDate.get(k)||''}});
}
function mealOcrSheet(){const d=selectedMealDate||dayKey(),data=mealsForDate(d),who=[...famMP(d,data,1),...(famReg('first')?[familyProfile.firstName]:[]),...(famReg('second')?[familyProfile.secondName]:[]),...(familyProfile.thirdName?[familyProfile.thirdName]:[]),...(familyProfile.fourthName?[familyProfile.fourthName]:[])];
 let p=who.find(x=>x===familyProfile.firstName)||who[0],t='점심',per='week',step=1,raw='',rows=[];const W='일월화수목금토';
 const w=document.createElement('div');w.className='fvc-wrap';
 const keep=()=>{const x=w.querySelector('[data-mo-t]');if(x)raw=x.value;w.querySelectorAll('[data-mo-d]').forEach(i=>{const r=rows.find(y=>y.d===i.dataset.moD);if(r)r.v=i.value})};
 const draw=()=>{const many=per!=='day';w.innerHTML=`<div class="fvc-card mo-card" role="dialog"><div class="fvc-title">식단표 사진으로 입력</div>
  <label class="muted">누구 식단인가요?</label><div class="cp-chips">${who.map(x=>`<button type="button" class="cp-chip${x===p?' on':''}" data-mo-p="${escapeHtml(x)}">${escapeHtml(x)}</button>`).join('')}</div>
  <label class="muted">어느 끼니인가요? <small>한 끼니만 넣을 수 있어요</small></label><div class="cp-chips">${['아침','점심','저녁'].map(x=>`<button type="button" class="cp-chip${x===t?' on':''}" data-mo-m="${x}">${x}</button>`).join('')}</div>
  <label class="muted">식단표 기간</label><div class="cp-chips">${[['day','하루'],['week','일주일']].map(([k,n])=>`<button type="button" class="cp-chip${k===per?' on':''}" data-mo-per="${k}">${n}</button>`).join('')}</div>
  <div class="mo-btns"><button type="button" class="btn" data-mo-cam>카메라로 촬영</button><button type="button" class="btn" data-mo-alb>앨범에서 선택</button></div>
  <div class="md-hint" data-mo-msg>${many?`📅 ${+d.slice(5,7)}월 날짜로만 넣어요. 사진을 찍은 뒤 일주일씩 잘라서 올려 주세요. 김치류는 빼 드려요.`:'사진 속 글자를 읽어서 메뉴만 골라 드려요. 배추김치·깍두기 같은 김치류는 빼 드려요.'}</div>
  ${many&&step===2?`<label class="muted">날짜별 메뉴 <small>직접 고칠 수 있어요</small></label><div class="mo-days">${rows.map(r=>`<div class="mo-day"><b>${r.d.slice(5).replace('-','.')} (${W[new Date(r.d+'T12:00:00').getDay()]})</b><input class="field" data-mo-d="${r.d}" value="${escapeHtml(r.v)}"></div>`).join('')||'<div class="muted">날짜를 찾지 못했어요. [수정]을 눌러 글을 고쳐 주세요.</div>'}</div>`:`<label class="muted">${many?'식단표 글':'메뉴'} <small>${many?'붙여넣거나 고칠 수 있어요':'쉼표로 구분 · 직접 고칠 수 있어요'}</small></label><textarea class="field" data-mo-t rows="${many?5:3}" placeholder="${many?'예) 11/30(월) 현미밥, 미역국…':'사진을 올리거나 식단표 글을 붙여넣어 주세요.'}">${escapeHtml(raw)}</textarea>`}
  ${step===2?'<p class="mo-q">이대로 등록하시겠습니까?</p>':''}<div class="fvc-act"><button type="button" class="fb-secondary" data-mo-edit>${step===2?'수정':'취소'}</button><button type="button" class="fb-primary" data-mo-save>${step===2?'저장':'메뉴 정리'}</button></div>
  <input type="file" accept="image/*" capture="environment" data-mo-camf hidden><input type="file" accept="image/*" data-mo-albf hidden></div>`};
 draw();document.body.append(w);
 const msg=t2=>{const m=w.querySelector('[data-mo-msg]');if(m)m.textContent=t2};
 const tidy=()=>{if(per==='day'){const it=moParse(moSection(raw,t).replace(/,/g,'\n'));if(!it.length){toast('메뉴를 입력해 주세요.');return false}raw=it.join(', ')}else rows=moEnsureWeekRows(moParseMulti(raw,per,d),d);step=2;draw();return true};
 const run=async f=>{if(!f)return;const cut=await moCrop(f);if(!cut)return;msg('식단표에서 글자를 읽고 있어요… 처음에는 1분쯤 걸릴 수 있어요.');try{const T=await moOCR(),wk=await T.createWorker('kor'),res=await wk.recognize(await moPrep(cut),{},{text:true,blocks:true});await wk.terminate();raw=(res&&res.data&&res.data.text)||'';if(per==='day'){raw=moParse(moSection(raw,t)).join(', ');step=2;draw()}else{const tb=moTable(moWords(res&&res.data),t,d);if(tb){rows=moEnsureWeekRows(tb,d);step=2;draw()}else tidy()}}catch(e){msg('글자를 읽지 못했어요. 인터넷 연결을 확인하거나 식단표 글을 직접 넣어 주세요.')}};
 w.addEventListener('change',e=>{if(e.target.matches('[data-mo-camf],[data-mo-albf]')){run(e.target.files[0]);e.target.value=''}});
 w.onclick=e=>{const b=e.target;
  const pp=b.closest('[data-mo-p]');if(pp){keep();p=pp.dataset.moP;draw();return}const mm=b.closest('[data-mo-m]');if(mm){keep();t=mm.dataset.moM;draw();return}
  const pr=b.closest('[data-mo-per]');if(pr){keep();per=pr.dataset.moPer;step=1;draw();return}
  if(b.closest('[data-mo-cam]')){w.querySelector('[data-mo-camf]').click();return}if(b.closest('[data-mo-alb]')){w.querySelector('[data-mo-albf]').click();return}
  if(b.closest('[data-mo-edit]')){if(step===2){keep();step=1;draw();const x=w.querySelector('[data-mo-t]');if(x)x.focus()}else w.remove();return}
  if(b.closest('[data-mo-save]')){keep();if(step===1){tidy();return}
   const all=read('mealsByDate',{});selectedMealDate=normalizeMealDate($('mealDate').value)||selectedMealDate||dayKey();let n=0;const put=(dt,v)=>{v=String(v||'').split(',').map(x=>x.trim()).filter(Boolean).join(', ');const dd=all[dt]||mealsForDate(dt);dd[p]=dd[p]||{};if(v)dd[p][t]=v;else if(!(t in dd[p]))dd[p][t]='';all[dt]=dd;if(dt===dayKey())save('meals',dd);n++};
   if(per==='day')put(d,raw);else rows.forEach(r=>put(r.d,r.v));if(!n){toast('저장할 메뉴가 없어요.');return}save('mealsByDate',all);w.remove();renderMealEditor();renderHomeMeals();toast(per==='day'?`${p} ${t} 식단을 저장했어요`:`${p} ${t} 식단 ${n}일치를 저장했어요`);return}
  if(b===w)w.remove()}}
document.addEventListener('click',e=>{if(e.target.closest('#mealOcrBtn'))mealOcrSheet()});
$('saveMeals').onclick=()=>{
 selectedMealDate=normalizeMealDate($('mealDate').value)||selectedMealDate||dayKey();
 const all=read('mealsByDate',{}),isEditing=mealEditLoadedDate===selectedMealDate;
 const data=isEditing?{}:mealsForDate(selectedMealDate),ins=[...document.querySelectorAll('.meal-entry')];
 ins.forEach(i=>{const p=i.dataset.person,t=i.dataset.time,v=i.value.trim();data[p]=data[p]||{};if(isEditing||v)data[p][t]=v});
 all[selectedMealDate]=data;save('mealsByDate',all);if(selectedMealDate===dayKey())save('meals',data);
 mealEditLoadedDate='';ins.forEach(i=>{i.value=''});renderMealEditor({});renderHomeMeals();
 const digits=normalizeMealDate(selectedMealDate),mm=digits.slice(5,7),dd=digits.slice(8,10),msg=`${+mm}월 ${+dd}일 식단을 저장했어요`;
 if(typeof window.toast==='function')window.toast(msg);else alert(msg);
 const b=$('saveMeals');if(b){const o=b.textContent;b.textContent='저장했어요 ✓';setTimeout(()=>{b.textContent=o},1500)}
};
// 식단은 저장 버튼을 눌렀을 때만 기록해요. 입력 중에는 기존 기록을 자동으로 덮어쓰지 않아요.
let shownMonth=new Date();
function renderMonth(){renderMonthPage()}
function showDateDetails(date){selectedCalendarDate=date;renderMonthPage();showDateDetailsPage(date)}
const proverbs=[['가는 말이 고와야 오는 말이 곱다','친절하게 말하면 좋은 말이 돌아와요.'],['티끌 모아 태산','작은 노력도 모이면 큰 결과가 돼요.'],['백지장도 맞들면 낫다','함께하면 어려운 일도 쉬워져요.'],['세 살 버릇 여든까지 간다','좋은 습관을 어릴 때부터 길러요.'],['원숭이도 나무에서 떨어진다','누구나 실수할 수 있어요.'],['소 잃고 외양간 고친다','일이 생기기 전에 미리 준비해요.'],['돌다리도 두들겨 보고 건너라','무엇이든 신중하게 확인해요.'],['천 리 길도 한 걸음부터','큰일도 작은 시작에서 출발해요.'],['콩 심은 데 콩 나고 팥 심은 데 팥 난다','한 만큼 결과가 돌아와요.'],['웃는 얼굴에 침 못 뱉는다','밝은 표정은 사람의 마음을 부드럽게 해요.'],['금강산도 식후경','무엇이든 건강하고 든든해야 잘할 수 있어요.'],['등잔 밑이 어둡다','가까운 곳에 있는 것을 놓칠 수 있어요.']];

function calendarEntryOccurs(entry,date){
 if(Array.isArray(entry.excludedDates)&&entry.excludedDates.includes(date))return false;
 const startDate=entry.date||entry.startDate||'';
 const endDate=entry.endDate||startDate;
 if(startDate&&date>=startDate&&date<=endDate)return true;
 const freq=entry.repeat||'none';if(freq==='none'||date<startDate||(entry.repeatEnd&&date>entry.repeatEnd))return false;
 const start=new Date(entry.date+'T12:00:00'),target=new Date(date+'T12:00:00');
 if(freq==='daily')return true;
 if(freq==='weekly')return start.getDay()===target.getDay();
 if(freq==='monthly')return start.getDate()===target.getDate();
 if(freq==='yearly')return start.getMonth()===target.getMonth()&&start.getDate()===target.getDate();
 if(freq==='lunar'){/* 음력 매년: 시작일의 음력 월·일과 같은 날 (윤달은 빼고, 30일이 없는 달은 그달 마지막 날) */
  const L=window.famLunarOf;if(!L)return false;const sl=L(entry.date);if(!sl)return false;const [sm,sd]=sl.replace(/^윤/,'').split('.').map(Number),tl=L(date);if(!tl||tl.startsWith('윤'))return false;const [tm,td]=tl.split('.').map(Number);if(tm!==sm)return false;if(td===sd)return true;
  if(sd===30&&td===29){const n=new Date(target.getTime()+864e5),nl=L(`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,'0')}-${String(n.getDate()).padStart(2,'0')}`);return !!nl&&nl.split('.')[1]==='1'}return false}
 return false;
}
/* 여러 날 일정(막대 하나)의 날짜별 내용: entry.days={'2026-12-29':'아이스링크'} */
function famDayRec(x,d){const v=x&&x.days&&typeof x.days==='object'?x.days[d]:null;if(!v)return null;const o=typeof v==='string'?{m:v}:v,S=k=>typeof o[k]==='string'?o[k]:'';return {m:S('m'),s:S('s'),e:S('e'),l:S('l')}}
const famDayTime=o=>o.s||o.e?o.s+(o.e?'~'+o.e:''):'';
function famDayNote(x,d){const o=famDayRec(x,d);return o?o.m||o.l||famDayTime(o):''}
const famMultiDay=(x,d)=>{const s=x.date||x.startDate||'',e=x.endDate||s;return !!(s&&e>s&&d>=s&&d<=e)};
function calendarEntriesForDate(date){
 return read('calendarEntries',[]).map((x,i)=>({...x,_source:'calendarEntries',_index:i})).filter(x=>calendarEntryOccurs(x,date));
}
function calendarTimeSort(value){return value&&value!=='하루종일'?value.split(/[~〜～-]/)[0].trim():'99:99'}
function openCalendarDayPopup(date){
 selectedCalendarDate=date;showDateDetailsPage(date,true);
 $('calendarModalTitle').textContent=date;
 $('calendarModalContent').innerHTML=$('dateDetailContent').innerHTML||'<div class="muted">등록된 기록이 없어요.</div>';
 const add=document.createElement('button');add.className='btn cal-add2';add.type='button';add.textContent='일정 추가';
 
 $('calendarModalContent').appendChild(add);
 if($('calendarEntryForm')){$('calendarModalContent').appendChild($('calendarEntryForm'));$('calendarEntryForm').classList.add('hidden');}
 $('calendarDayModal').style.display='none';$('calendarDayModal').style.pointerEvents='none';$('calendarDayModal').classList.add('hidden');
}
function closeCalendarDayPopup(){
 const modal=$('calendarDayModal');
 $('calendarEntryForm').classList.add('hidden');editingCalendarEntry=null;$('saveCalendarEntry').textContent='저장';
 $('calendarEntryFormHost').appendChild($('calendarEntryForm'));
 modal.style.display='none';modal.style.pointerEvents='none';modal.classList.add('hidden');showDateDetailsPage(selectedCalendarDate,false);
}

function adjustCalendarTime(delta){
 const input=$('calendarEntryStartTime')||$('calendarEntryTime');let v=input.value.trim(),parts=v.split(/[~〜～-]/),target=(parts[0]||'').trim();
 let m=target.match(/^(\d{1,2}):(\d{2})$/),mins=m?Number(m[1])*60+Number(m[2]):17*60;
 mins=(mins+delta+1440)%1440;let formatted=String(Math.floor(mins/60)).padStart(2,'0')+':'+String(mins%60).padStart(2,'0');
 input.value=parts.length>1?formatted+'~'+parts.slice(1).join('~').trim():formatted;input.focus();
}
let selectedCalendarDate=dayKey(),shownPageMonth=new Date();
/* 음력: 브라우저에 들어 있는 한국 음력(단기) 달력으로 계산. 설정 › 캘린더 › 음력 표시로 끄고 켬 */
const lunarOn=()=>!((typeof familyProfile!=='undefined'&&familyProfile&&familyProfile.hidden)||{}).m_lunar;
const holidaysOn=()=>!((typeof familyProfile!=='undefined'&&familyProfile&&familyProfile.hidden)||{}).m_holidays;
/* 공휴일·명절·대체공휴일 (설·추석·부처님오신날은 음력 계산. 폰마다 음력 월이 '01'처럼 나와도 맞게 숫자로 비교) */
const famHolidays=(()=>{const cache={};let fm=null;
 const ymd=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
 const lmd=d=>{try{fm=fm||new Intl.DateTimeFormat('ko-KR-u-ca-dangi',{month:'numeric',day:'numeric',timeZone:'Asia/Seoul'});const p=fm.formatToParts(new Date(ymd(d)+'T12:00:00+09:00'));const m=String((p.find(x=>x.type==='month')||{}).value||'');return [/윤/.test(m)?-1:parseInt(m.replace(/\D/g,''),10),parseInt((p.find(x=>x.type==='day')||{}).value||'0',10)]}catch(e){return [0,0]}};
 return y=>{if(cache[y])return cache[y];const H={},add=(ds,n)=>{if(!H[ds])H[ds]=n};
  [['01-01','신정'],['03-01','삼일절'],['05-05','어린이날'],['06-06','현충일'],['08-15','광복절'],['10-03','개천절'],['10-09','한글날'],['12-25','성탄절']].forEach(([md,n])=>add(`${y}-${md}`,n));
  const seol=[],chu=[];let buddha='';
  for(let d=new Date(y,0,1);d.getFullYear()<=y;d.setDate(d.getDate()+1)){const [m,dd]=lmd(d);
   if(m===1&&dd===1){const a=new Date(d);a.setDate(a.getDate()-1);const b=new Date(d);b.setDate(b.getDate()+1);seol.push(ymd(a),ymd(d),ymd(b))}
   if(m===8&&dd>=14&&dd<=16)chu.push(ymd(d));if(m===4&&dd===8)buddha=ymd(d)}
  seol.forEach((ds,i)=>{if(ds.startsWith(String(y)))add(ds,i%3===1?'설날':'설연휴')});chu.forEach((ds,i)=>add(ds,i===1?'추석':'추석연휴'));if(buddha)add(buddha,'부처님오신날');
  const isH=ds=>!!H[ds],dow=ds=>new Date(ds+'T12:00:00').getDay(),next=(ds,f)=>{const d=new Date(ds+'T12:00:00');do{d.setDate(d.getDate()+1)}while(!f(ymd(d)));return ymd(d)},work=x=>!isH(x)&&dow(x)!==0&&dow(x)!==6;
  [seol,chu].forEach(g=>{if(g.length&&g.some(ds=>dow(ds)===0||(H[ds]&&!/설|추석/.test(H[ds]))))add(next(g[g.length-1],x=>!isH(x)&&dow(x)!==0),'대체공휴일')});
  [`${y}-03-01`,`${y}-05-05`,`${y}-08-15`,`${y}-10-03`,`${y}-10-09`,`${y}-12-25`,buddha].filter(Boolean).forEach(ds=>{if(dow(ds)===0||dow(ds)===6)add(next(ds,work),'대체공휴일')});
  if(buddha===`${y}-05-05`)add(next(buddha,work),'대체공휴일');
  return cache[y]=H}})();
function famHoliday(ds){return famHolidays(+String(ds).slice(0,4))[ds]||''}

const lunarOf=(()=>{let f=null,c={};return ds=>{if(c[ds]!==undefined)return c[ds];try{f=f||new Intl.DateTimeFormat('ko-KR-u-ca-dangi',{month:'numeric',day:'numeric',timeZone:'Asia/Seoul'});
 const p=f.formatToParts(new Date(ds+'T12:00:00+09:00'));const m=(p.find(x=>x.type==='month')||{}).value,d=(p.find(x=>x.type==='day')||{}).value;c[ds]=m&&d?`${String(m).replace(/^(윤?)0+/,'$1')}.${parseInt(d,10)}`:''}catch(e){c[ds]=''}return c[ds]}})();
/* 음력은 2주에 한 번, 월요일 칸에만 (2026-11-30 월요일이 표시되는 주) */
const lunarDay=ds=>{const [y,m,d]=ds.split('-').map(Number),t=Date.UTC(y,m-1,d)/86400000;return new Date(t*86400000).getUTCDay()===1&&Math.floor((t+3)/7)%2===0};
window.famLunarOf=lunarOf;window.famLunarOn=lunarOn;window.famLunarDay=lunarDay;
function renderMonthPage(){
 let y=shownPageMonth.getFullYear(),m=shownPageMonth.getMonth(),first=new Date(y,m,1),last=new Date(y,m+1,0),offset=first.getDay(),search=($('calendarSearchInput')?.value||'').trim().toLowerCase();
 $('monthLabel').textContent=`${y}년 ${m+1}월`;
 const week=['일','월','화','수','목','금','토'];
 let out=week.map((x,i)=>`<div class="cal-cell cal-weekday"><b style="color:${i===0?'#D65A5A':i===6?'#829FB8':'inherit'}">${x}</b></div>`).join('');
 for(let i=0;i<offset;i++)out+='<div></div>';
  const dateKey=x=>`${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,'0')}-${String(x.getDate()).padStart(2,'0')}`;
  const mm=String(m+1).padStart(2,'0'),monthFirst=`${y}-${mm}-01`,monthLast=`${y}-${mm}-${String(last.getDate()).padStart(2,'0')}`;
  const isMultiIn=(x,ds)=>{const s0=x.date||x.startDate||'',e0=x.endDate||s0;return !!(s0&&e0>s0&&ds>=s0&&ds<=e0)};
  const laneCache={};
  // 주(일~토)마다 여러날 일정에 "줄 번호"를 고정 배정 → 같은 일정은 매일 같은 줄, 서로 다른 색은 절대 겹치지 않음
  const weekLanes=ws=>{
   const key=dateKey(ws);if(laneCache[key])return laneCache[key];
   const days=[];for(let k=0;k<7;k++){const t=new Date(ws);t.setDate(t.getDate()+k);days.push(dateKey(t))}
   const map=new Map();
   days.forEach(dk=>calendarEntriesForDate(dk).forEach(x=>{if(String(x.text||'').trim()&&isMultiIn(x,dk)&&!map.has(x._index))map.set(x._index,x)}));
   const list=[...map.values()].map(x=>{const s0=x.date||x.startDate,e0=x.endDate;return {i:x._index,s:s0>days[0]?s0:days[0],e:e0<days[6]?e0:days[6],len:Date.parse(e0)-Date.parse(s0)}});
   list.sort((a,b)=>a.s<b.s?-1:a.s>b.s?1:(b.len-a.len)||(a.i-b.i));
   const ends=[],res={};
   list.forEach(o=>{let l=ends.findIndex(en=>en<o.s);if(l<0){l=ends.length;ends.push(o.e)}else ends[l]=o.e;res[o.i]={lane:l,s:o.s,e:o.e}});
   return laneCache[key]=res;
  };
  const entryColor=x=>/^#[0-9a-fA-F]{6}$/.test(x.color||'')?x.color:'#829FB8';
  const entryText=x=>escapeHtml((x.type==='anniversary'?x.text.replace(/^🎂\s*/,''):x.text)||'');
  const renderBar=(x,ds,info)=>{
   const color=entryColor(x),textColor=calendarReadableText(color),text=entryText(x);
   const effS=info.s<monthFirst?monthFirst:info.s,effE=info.e>monthLast?monthLast:info.e;
   const first=ds===effS,lastDay=ds===effE;
   const cls=`${first?'seg-l-round':'seg-l-flat'} ${lastDay?'seg-r-round':'seg-r-flat'}`;
   let title='';
   if(first){
    const N=Math.round((Date.parse(effE+'T12:00:00')-Date.parse(effS+'T12:00:00'))/86400000)+1,R=N>1?6:2;
    title=`<span style="width:calc(${N}*100% + ${N*(8-R)-6}px);color:${textColor}">${text}</span>`;
   }
   return `<small class="cal-entry-label calendar-multiday-segment ${cls}" data-event-start="${x.date||x.startDate||''}" data-event-end="${x.endDate||''}" style="--event-color:${color};color:${textColor}">${title}</small>`;
  };
  const renderEntry=x=>{
   const color=entryColor(x),textColor=calendarReadableText(color),text=entryText(x);
   return x.allDay
    ? `<small class="cal-entry-label calendar-single-entry calendar-all-day-entry" style="--event-color:${color};color:${textColor}"><span>${text}</span></small>`
    : `<small class="cal-entry-label calendar-single-entry calendar-timed-entry" style="--event-color:${color}"><i aria-hidden="true"></i><span>${text}</span></small>`;
  };
  for(let d=1;d<=last.getDate();d++){
   let ds=`${y}-${mm}-${String(d).padStart(2,'0')}`,dow=new Date(ds+'T12:00:00').getDay();
   let dayEntries=calendarEntriesForDate(ds).sort((a,b)=>calendarTimeSort(a.time).localeCompare(calendarTimeSort(b.time))),legacy=read('special',[]).filter(x=>x.date===ds);
   const periodDay=!!menstrualRecordForDate(ds);
   const prevDate=new Date(ds+'T12:00:00');prevDate.setDate(prevDate.getDate()-1);
   const nextDate=new Date(ds+'T12:00:00');nextDate.setDate(nextDate.getDate()+1);
   const periodPrev=dow!==0&&!!menstrualRecordForDate(dateKey(prevDate));
   const periodNext=dow!==6&&!!menstrualRecordForDate(dateKey(nextDate));
   const periodShape=periodDay?(periodPrev?(periodNext?'period-middle':'period-end'):(periodNext?'period-start':'period-single')):'';
   const FF=famFert(),isF=x=>!!FF&&FF.fert.has(x)&&!menstrualRecordForDate(x),fertDay=isF(ds),fP=dow!==0&&isF(dateKey(prevDate)),fN=dow!==6&&isF(dateKey(nextDate)),fertCls=fertDay?'fert-day '+(fP?(fN?'fert-middle':'fert-end'):(fN?'fert-start':'fert-single')):'',ovuCls=FF&&FF.ovu.has(ds)?'ovu-day':'';
   const ws=new Date(ds+'T12:00:00');ws.setDate(ws.getDate()-dow);
   const lanes=weekLanes(ws),CAP=6; /* 칸이 내용만큼 늘어나므로 여섯 개까지는 다 보여 줌 */
   const multi=[],others=[];
   dayEntries.forEach(x=>{if(!String(x.text||'').trim())return; /* 스티커만 있는 기록은 글씨·색 없이 스티커만 */(isMultiIn(x,ds)&&lanes[x._index])?multi.push(x):others.push(x)});
   /* 여러 날 일정에 날짜마다 적은 내용은 막대 아래 그날 칸에 첫 줄만 */others.unshift(...multi.map(x=>[x,famDayNote(x,ds)]).filter(o=>o[1]).map(([x,n])=>({...x,text:n.split('\n')[0],type:'event',allDay:false})));
   const byLane={};multi.forEach(x=>{byLane[lanes[x._index].lane]=x});
   const rows=multi.length?Math.min(Math.max(...multi.map(x=>lanes[x._index].lane))+1,CAP):0;
   let hidden=multi.filter(x=>lanes[x._index].lane>=CAP).length,barHtml='';
   const wkK=dateKey(ws);for(let l=0;l<rows;l++){const x=byLane[l],at=`data-wk="${wkK}" data-lane="${l}" `;barHtml+=x?renderBar(x,ds,lanes[x._index]).replace('<small ','<small '+at):'<small '+at+'class="cal-entry-label calendar-multiday-spacer" aria-hidden="true"></small>'}
   let rem=Math.max(0,CAP-rows);
   const shownOthers=others.slice(0,rem);rem-=shownOthers.length;
   const shownLegacy=legacy.slice(0,Math.max(0,rem));
   hidden+=(others.length-shownOthers.length)+(legacy.length-shownLegacy.length);
   let labels=barHtml+shownOthers.map(renderEntry).join('')+shownLegacy.map(x=>`<small class="cal-entry-label calendar-legacy-entry">${x.emoji?escapeHtml(x.emoji)+' ':''}${escapeHtml(x.text)}</small>`).join('');
   /* 여러 날 일정의 사진은 첫날(또는 이 달 1일)에만 */const _pv=dateKey(prevDate),_pe=d===1?[]:calendarEntriesForDate(_pv),stkE=calendarEntriesForDate(ds).find(x=>x.sticker&&!(x.endDate&&x.endDate>x.date&&_pe.some(y=>y._index===x._index))),stk=stkE?`<img class="cal-stk" src="${escapeHtml(String(stkE.sticker))}" alt="">`:'';
   let searchable=[...dayEntries,...legacy].map(x=>(x.text||'')+' '+(x.emoji||'')+' '+(x.memo||'')+' '+(x.location||'')+' '+famDayNote(x,ds)+' '+Object.values(x.dy||{}).map(v=>(v&&v.text)||'').join(' ')).join(' ').toLowerCase(),matches=!search||searchable.includes(search)||ds.includes(search);
   function famWkHol(x){const t=new Date(x+'T12:00:00');t.setDate(t.getDate()-t.getDay());for(let k=0;k<7;k++){const y=`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,'0')}-${String(t.getDate()).padStart(2,'0')}`;if(famHoliday(y))return true;t.setDate(t.getDate()+1)}return false}
   out+=matches?`<div class="cal-cell ${ds===dayKey()?'today':''} ${ds===selectedCalendarDate?'selected':''} ${periodDay?'period-day '+periodShape:''} ${fertCls} ${ovuCls}" data-page-date="${ds}"><b style="color:${dow===0||(holidaysOn()&&famHoliday(ds))?'#D65A5A':dow===6?'#829FB8':'inherit'}">${d}${holidaysOn()&&famHoliday(ds)?`<span class="cal-hol-name">${famHoliday(ds)}</span>`:''}</b>${lunarOn()&&lunarDay(ds)&&lunarOf(ds)?`<i class="cal-lunar" style="padding-left:calc(50% + ${d<10?-2:1}px)">${lunarOf(ds)}</i>`:''}${holidaysOn()&&famWkHol(ds)?`<small class="calendar-holiday-label" aria-hidden="true"></small>`:''}${labels}${stk}${hidden>0?'<small class="cal-entry-label calendar-more-entry">＋ 더보기</small>':''}</div>`:'<div></div>';
  }
 $('monthCalendar').innerHTML=out;
 requestAnimationFrame(()=>{famFitBars();try{famStkFit()}catch(e){}});
 renderMenstrualSummary();
}
/* 캘린더 상세 메모: 한 줄로 접고 ▼/▲로 펼치기 */
function famMemoFit(){document.querySelectorAll('#dateDetailContent .cr-memo').forEach(l=>{const t=l.querySelector('.crm-t');if(!t||l.classList.contains('open'))return;l.classList.toggle('fit',t.scrollHeight<=t.clientHeight+2)})}
window.famMemoFit=famMemoFit;
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-crm]');if(!b)return;e.preventDefault();e.stopPropagation();const l=b.closest('.cr-memo'),o=l.classList.toggle('open');b.textContent=o?'▲':'▼';b.setAttribute('aria-label',o?'메모 접기':'메모 펼치기')},true);
/* 사진이 일정 글씨를 가리지 않게: 글씨가 사진 자리까지 내려오면 사진을 글씨 아래로 내리고 칸을 그만큼 늘림 */
function famStkFit(){try{famCalFit()}catch(e){}document.querySelectorAll('#monthCalendar .cal-stk').forEach(st=>{const c=st.parentElement;st.style.top='';c.style.minHeight='';const cr=c.getBoundingClientRect();let lb=0;c.querySelectorAll('.cal-entry-label:not(.calendar-multiday-spacer)').forEach(l=>{const r=l.getBoundingClientRect();if(r.height)lb=Math.max(lb,r.bottom-cr.top)});const top=st.offsetTop;if(lb+2>top){const nt=Math.ceil(lb+3);st.style.top=nt+'px';c.style.minHeight=(nt+st.offsetHeight+4)+'px'}})}
window.famStkFit=famStkFit;
/* 넓은 화면(패드·컴퓨터) 캘린더 제목: 한 줄에 6글자(띄어쓰기는 안 셈)씩, 최대 3줄. 띄어쓴 자리에서 먼저 나누고, 붙여 쓴 긴 말은 비슷한 길이로 끊는다 */
function famCalLines(t,N=6){const W=[...String(t).trim().split(/\s+/)].filter(Boolean),out=[];let cur='',cn=0;const len=w=>Array.from(w).reduce((n,c)=>n+(c.charCodeAt(0)<128?.55:1),0),push=()=>{if(cur)out.push(cur);cur='';cn=0};
 W.forEach(w=>{const L=len(w);if(L<=N+.05){if(cur&&cn+L>N+.05)push();cur=cur?cur+' '+w:w;cn+=L;return}
  push();const c=Array.from(w),k=Math.ceil(L/N),s=Math.ceil(c.length/k);for(let i=0;i<c.length;i+=s){push();cur=c.slice(i,i+s).join('');cn=len(cur)}});push();
 if(out.length>3){const r=Array.from(out.slice(2).join(' '));out.length=2;out.push(r.slice(0,N-1).join('')+'…')}return out.length?out:['']}
function famCalFit(){const g=$('monthCalendar');if(!g)return;const pcOn=document.body.classList.contains('pc3');
 const S=[...g.querySelectorAll('.calendar-single-entry > span,.calendar-multiday-segment > span')];
 if(!pcOn){S.forEach(s=>{if(s.dataset.t!=null){s.textContent=s.dataset.t;delete s.dataset.t;s.classList.remove('cl6');s.style.fontSize=s.style.letterSpacing=''}});return}
 const cell=g.querySelector('.cal-cell[data-page-date]');if(!cell||!cell.clientWidth)return;
 /* 여섯 글자 + 띄어쓰기 두 칸이 한 줄에 들어가는 글씨 크기 */
 const m=document.createElement('span');m.className='cl6 clm';m.textContent='가나 다라 마바';cell.append(m);m.style.fontSize='10px';const w10=m.offsetWidth||60,cs=getComputedStyle(cell),av=cell.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight)-6,f0=Math.max(7.8,Math.min(11.5,Math.floor(av/w10*100)/10));
 const wid=(t,f)=>{m.textContent=t;m.style.fontSize=f+'px';return m.offsetWidth};
 S.forEach(s=>{if(s.dataset.t==null)s.dataset.t=s.textContent;const t=s.dataset.t.trim(),multi=s.parentElement.classList.contains('calendar-multiday-segment'),box=multi?s.clientWidth-10:av;
  const L=multi&&wid(t,f0)<=box?[t]:famCalLines(t,multi?Math.max(6,Math.floor(box/(f0*.92))):6);s.textContent=L.join('\n');s.classList.add('cl6');s.classList.remove('wrap');
  const mx=Math.max(...L.map(x=>wid(x,f0)));let f=f0;if(mx>box)f=Math.max(7.4,Math.floor(f0*box/mx*10)/10);s.style.fontSize=f+'px';s.dataset.n=L.length});
 m.remove()}
window.famCalFit=famCalFit;let famCalW=0;try{new ResizeObserver(()=>{const g=$('monthCalendar'),w=g&&g.clientWidth;if(!w||Math.abs(w-famCalW)<2)return;famCalW=w;if(document.body.classList.contains('pc3'))requestAnimationFrame(()=>{famFitBars();try{famStkFit()}catch(e){}})}).observe($('monthCalendar'))}catch(e){}
/* 여러 날 일정 이름이 칸보다 길면 '…'로 자르지 않고 줄바꿈해서 다 보여 줌(최대 3줄). 같은 일정의 칸만 높이를 함께 맞춰(옆 일정은 한 줄 그대로) 막대가 어긋나지 않게 함 */
function famFitBars(){const g=$('monthCalendar');if(!g)return;const H={};
 g.querySelectorAll('[data-wk][data-lane]').forEach(el=>{el.style.height='';el.style.minHeight=''});
 try{famCalFit()}catch(e){}
 g.querySelectorAll('.calendar-multiday-segment > span').forEach(sp=>{if(sp.classList.contains('cl6')){if(+sp.dataset.n>1){const seg=sp.parentElement,k=seg.dataset.wk+'|'+seg.dataset.lane+'|'+(seg.dataset.eventStart||'')+'|'+(seg.dataset.eventEnd||'');H[k]=Math.max(H[k]||14,sp.offsetHeight)}return}sp.classList.remove('wrap');if(!sp.clientWidth||sp.scrollWidth<=sp.clientWidth+1)return;
  sp.classList.add('wrap');const seg=sp.parentElement,k=seg.dataset.wk+'|'+seg.dataset.lane+'|'+(seg.dataset.eventStart||'')+'|'+(seg.dataset.eventEnd||'');H[k]=Math.max(H[k]||14,Math.min(sp.scrollHeight,40))});
 for(const k in H){const [wk,l,es,ee]=k.split('|');g.querySelectorAll(`[data-wk="${wk}"][data-lane="${l}"][data-event-start="${es}"][data-event-end="${ee}"]`).forEach(el=>{el.style.height=el.style.minHeight=H[k]+'px'})}
 famBarC(g)}
/* 하루짜리 막대: 한 줄이면 글씨를 가운데로(bc), 글씨가 짧으면 막대 양 끝도 조금 줄여(bs) 옆 날짜와 떨어지게 */
function famBarC(g){const L=[...g.querySelectorAll('.calendar-single-entry.calendar-all-day-entry')];L.forEach(e=>e.classList.remove('bc','bs'));const cut=document.body.classList.contains('pc3')?12:6;
 const R=L.map(e=>{const s=e.querySelector('span'),c=e.parentElement;if(!s||!s.textContent.trim()||!c.clientWidth)return 0;const r=document.createRange();r.selectNodeContents(s);const q=[...r.getClientRects()].filter(x=>x.width>1);if(!q.length||new Set(q.map(x=>Math.round(x.top/4))).size>1||r.getBoundingClientRect().height>q[0].height*1.5)return 0;return r.getBoundingClientRect().width/(c.getBoundingClientRect().width/c.offsetWidth)+6<=c.clientWidth-cut?2:1});
 L.forEach((e,i)=>{if(R[i])e.classList.add('bc');if(R[i]>1)e.classList.add('bs')})}
window.addEventListener('resize',()=>{clearTimeout(window.__famFitT);window.__famFitT=setTimeout(()=>{famFitBars();try{famStkFit()}catch(e){}},200)});try{document.fonts&&document.fonts.ready.then(()=>{try{famStkFit()}catch(e){}})}catch(e){}
function calendarReadableText(hex){
 const h=hex.replace('#',''),r=parseInt(h.slice(0,2),16),g=parseInt(h.slice(2,4),16),b=parseInt(h.slice(4,6),16);
 return (r*299+g*587+b*114)/1000>=150?'#24212a':'#ffffff';
}

function calendarDateDigits(v){const d=String(v||'').replace(/\D/g,'').slice(0,8);if(d.length!==8)return '';return `${d.slice(0,4)}-${d.slice(4,6)}-${d.slice(6,8)}`;}
function openCalendarRangePicker(){
 FamilyPickers.range({title:'하루종일 일정 기간',start:$('calendarEntryStartDate').value||selectedCalendarDate,end:$('calendarEntryEndDate').value||'',onPick:(a,b)=>{const s=$('calendarEntryStartDate'),e=$('calendarEntryEndDate');s.value=a;e.value=b;s.dispatchEvent(new Event('change',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));}});
}
function rememberCalendarColor(color){
 if(!/^#[0-9a-fA-F]{6}$/.test(color||''))return;
 const fixed=['#D98C91','#D9A2B5','#DDB36F','#8BAE9A'];
 let arr=[];try{arr=JSON.parse(localStorage.getItem('family_calendarRecentColors')||'[]')}catch{}
 arr=[color.toUpperCase(),...arr.filter(x=>String(x).toUpperCase()!==color.toUpperCase())].slice(0,2);
 localStorage.setItem('family_calendarRecentColors',JSON.stringify(arr));renderCalendarRecentColors();
}
function renderCalendarRecentColors(){
 const host=$('calendarColorSwatches');if(!host)return;
 let arr=[];try{arr=JSON.parse(localStorage.getItem('family_calendarRecentColors')||'[]')}catch{}
 const PALS=['#C9B6F2','#F4A7C6','#F6D98A','#A8D8C8','#9FC3E8','#F2B8A2'],cur=String(arr[0]||PALS[0]).toUpperCase(),rec=PALS.includes(cur)?[]:[cur];
 const colors=[...rec,...PALS];
 host.innerHTML=colors.map((c,i)=>`<button type="button" data-calendar-color="${c}" aria-label="${rec.length&&i===0?'최근 사용 색상':'추천 색상'}" title="${rec.length&&i===0?'최근 사용 색상':'추천 색상'}" style="width:30px;height:30px;border-radius:50%;background:${c};border:2px solid ${c===cur?'#594765':'transparent'}"></button>`).join('');
}

const CR_IC={
 time:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.6" fill="#d3c4f3" stroke="#8a76ad" stroke-width="1.6"/><path d="M12 7.6V12l3 2" fill="none" stroke="#8a76ad" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 place:'<svg viewBox="0 0 24 24"><path d="M12 21.2s-6.2-6.1-6.2-11a6.2 6.2 0 0 1 12.4 0c0 4.9-6.2 11-6.2 11Z" fill="#f3a9c7" stroke="#8a76ad" stroke-width="1.6" stroke-linejoin="round"/><circle cx="12" cy="10.2" r="2.3" fill="#fff" stroke="#8a76ad" stroke-width="1.4"/></svg>',
 memo:'<svg viewBox="0 0 24 24"><path d="M6.5 3.8h8l3.5 3.5v12.9H6.5Z" fill="#f7dc8a" stroke="#8a76ad" stroke-width="1.6" stroke-linejoin="round"/><path d="M14.5 3.8v3.5H18M9 11.5h6M9 15h4.5" fill="none" stroke="#8a76ad" stroke-width="1.5" stroke-linecap="round"/></svg>'};
function showDateDetailsPage(date,withActions=true){
 if(date!==cdDate)cdMode='';$('detailDate').textContent=date;
 let legacy=read('special',[]),dayEntries=calendarEntriesForDate(date),oldEntries=legacy.map((x,i)=>({...x,_source:'special',_index:i})).filter(x=>x.date===date);
 const wkD=weekKey(new Date(date+'T12:00:00')),wd=['일','월','화','수','목','금','토'][new Date(date+'T12:00:00').getDay()];
 const clothParts=clothKids().map(k=>({k,v:clothesForWeek(wkD,k.id)[wd]}));
 let htmlOut=familyProfile.showClothes===false?'':`<div class="cd-clothes">👕 <b>등원복</b> ${clothParts.map(x=>(x.k.name?escapeHtml(x.k.name)+' ':'')+escapeHtml(x.v||'기록 없음')).join(' · ')}</div>`;
 try{const GR=JSON.parse(localStorage.getItem('growthMeasurements')||'{}'),gl=[];Object.keys(GR).forEach(k=>{const r=(GR[k]||[]).filter(x=>x&&x.date===date).pop();if(!r)return;const p=[];if(r.height!==''&&r.height!=null)p.push('키 '+escapeHtml(String(r.height))+'cm');if(r.weight!==''&&r.weight!=null)p.push('몸무게 '+escapeHtml(String(r.weight))+'kg');if(r.head!==''&&r.head!=null)p.push('머리둘레 '+escapeHtml(String(r.head))+'cm');if(p.length)gl.push(((growthProfiles[k]&&growthProfiles[k].name&&k!=='family')?escapeHtml(growthProfiles[k].name)+' ':'')+p.join(' · '))});if(gl.length)htmlOut+=`<div class="cd-clothes cd-growth">🌱 <b>성장발달</b> ${gl.join(' / ')}</div>`}catch(_){}
 try{if(window.famTaskLine)htmlOut+=window.famTaskLine(date)}catch(_){}
 let all=[...oldEntries,...dayEntries].sort((a,b)=>calendarTimeSort(a.time).localeCompare(calendarTimeSort(b.time))),labels={event:'일정',anniversary:'기념일',diary:'일기',task:'할 일'};
 htmlOut+=all.length?all.map(x=>{
  const color=/^#[0-9a-fA-F]{6}$/.test(x.color||'')?x.color:'#829FB8';
  const title=escapeHtml(x.type==='anniversary'?x.text.replace(/^🎂\s*/,''):x.text);
  /* 상세보기 한 줄 구성: 내용 / 🕒 시간 / 📍 위치 / 📝 메모 — 그림은 세로 막대 자리, 글씨는 내용 글씨와 같은 자리에서 시작 */
  const ed=withActions&&x._source==='calendarEntries',ck=ed&&cdMode==='del'?`<input type="checkbox" class="cd-ck" data-cd-ck="${x._index}" aria-label="${title||'스티커'} 선택">`:'';
  const _md=d=>String(d||'').slice(5).replace('-','.'),when=x.allDay?'하루종일':x.time?(famMultiDay(x,date)?escapeHtml(`${_md(x.date)} ${x.startTime||''} ~ ${_md(x.endDate)} ${x.endTime||''}`.replace(/\s+/g,' ').trim()):escapeHtml(x.time)):'';
  const line=(ic,t)=>t?`<span class="cr-line"><i class="cr-ic" aria-hidden="true">${ic}</i><span>${t}</span></span>`:'';
  const body=title?`<span class="cr-title"><i class="cr-bar" style="--event-color:${color}" aria-hidden="true"></i><span>${title}</span></span>${line(CR_IC.time,when)}${line(CR_IC.place,x.location?escapeHtml(x.location):'')}${x.memo?`<span class="cr-line cr-memo"><i class="cr-ic" aria-hidden="true">${CR_IC.memo}</i><span class="crm-t">${escapeHtml(x.memo)}</span><button type="button" class="crm-tg" data-crm aria-label="메모 펼치기">▼</button></span>`:''}${famMultiDay(x,date)&&famDayRec(x,date)?(o=>`<span class="cr-day"><b>${+date.slice(8)}일</b><span class="cr-dayt">${[famDayTime(o),o.l].filter(Boolean).length?`<small>${escapeHtml([famDayTime(o),o.l].filter(Boolean).join(' · '))}</small>`:''}${escapeHtml(o.m)}</span>${ed&&!cdMode?'<button type="button" class="cr-dayed">수정</button>':''}</span>`)(famDayRec(x,date)):''}`:`<span class="cr-title cr-stkonly"><span>스티커</span></span>`;
  const tl=ed&&!cdMode&&window.famTlSrc?famTlSrc(x):null;
  return `<div class="item calendar-record-row"${tl?` data-tlgo="${escapeHtml(JSON.stringify(tl))}"`:''}${ed?` data-ci="${x._index}"`:''}>${ck}<span class="cr-main"><b class="cr-kind">${labels[x.type]||'일정'}</b><span class="cr-body">${body}${tl?'<button type="button" class="cr-tlgo">육아 기록 보기 ›</button>':''}</span></span><span class="calendar-record-side">${ed&&cdMode==='edit'?`<button type="button" class="btn cd-ed" data-cd-ed="${x._index}">수정</button>`:''}${x.sticker?`<img class="cal-stk-d" src="${escapeHtml(String(x.sticker))}" alt="스티커">`:''}</span></div>`;
 }).join(''):'<div class="muted" style="margin-top:8px">등록된 기록이 없어요.</div>';
 $('dateDetailContent').innerHTML=htmlOut;try{window.famMemoFit()}catch(e){}requestAnimationFrame(()=>{try{window.famMemoFit()}catch(e){}});

 const cnt=all.filter(x=>x._source==='calendarEntries').length,box=$('dateDetailContent'),acts=$('cdActs');
 box.classList.toggle('cd-del',cdMode==='del');box.classList.toggle('cd-edit',cdMode==='edit');
 if(acts)acts.innerHTML=!withActions||!cnt?'':cdMode==='del'?'<button type="button" class="btn" data-cd="cancel">취소</button><button type="button" class="btn cd-danger" data-cd="delsel">선택 삭제</button>':cdMode==='edit'?'<button type="button" class="btn" data-cd="cancel">취소</button>':'<button type="button" class="btn" data-cd="edit">수정</button><button type="button" class="btn" data-cd="del">삭제</button>';
 if(cdMode==='edit')box.insertAdjacentHTML('afterbegin','<div class="cd-hint">수정할 일정을 눌러 주세요.</div>');
 if(cdMode==='del')box.insertAdjacentHTML('afterbegin','<div class="cd-hint">삭제할 일정을 골라 주세요.</div>');
 cdDate=date;
}
let cdMode='',cdDate='';
function cdDelete(idx,scope){const list=read('calendarEntries',[]);idx.slice().sort((a,b)=>b-a).forEach(i=>{const it=list[i];if(!it)return;if(scope==='one'&&(it.repeat||'none')!=='none'){it.excludedDates=Array.isArray(it.excludedDates)?it.excludedDates:[];if(!it.excludedDates.includes(cdDate))it.excludedDates.push(cdDate)}else list.splice(i,1)});save('calendarEntries',list);cdMode='';renderMonthPage();showDateDetailsPage(cdDate);try{renderHomeAnniversaries()}catch(e){}}
function cdConfirm(idx){const list=read('calendarEntries',[]),its=idx.map(i=>list[i]).filter(Boolean),rp=its.some(x=>(x.repeat||'none')!=='none');
 const w=document.createElement('div');w.className='fvc-wrap';w.innerHTML=`<div class="fvc-card" role="dialog"><div class="fvc-title">선택한 일정 ${its.length}개를 삭제할까요?</div><div class="fvc-lines">${its.map(x=>`<div class="fvc-line"><span>${escapeHtml(String(x.text||'').replace(/^🎂\s*/,''))}${(x.repeat||'none')!=='none'?'<small>반복 일정</small>':''}</span></div>`).join('')}</div>${rp?'<p>반복 일정은 이 날짜만 지울지, 반복 전체를 지울지 골라 주세요.</p>':''}<div class="fvc-act">${rp?'<button type="button" class="fb-secondary" data-cdd="one">이 날짜만</button><button type="button" class="fb-primary" data-cdd="all">반복 전체</button>':'<button type="button" class="fb-secondary" data-x>취소</button><button type="button" class="fb-primary" data-cdd="all">삭제</button>'}</div></div>`;
 document.body.append(w);w.onclick=e=>{const b=e.target.closest('[data-cdd]');if(b){w.remove();cdDelete(idx,b.dataset.cdd);return}if(e.target===w||e.target.closest('[data-x]'))w.remove()}}
/* 병원 기록에서 온 일정은 상세 상자에서 누르면 육아 타임라인의 그 기록으로 (달력 칸의 한 번·두 번 누르기와는 따로) */
document.addEventListener('click',e=>{const r=!cdMode&&e.target.closest('#dateDetailContent [data-tlgo]');if(!r||e.target.closest('a,img,.cr-day,[data-crm]'))return;try{window.famOpenRow('timeline',JSON.parse(r.dataset.tlgo))}catch(x){console.error(x)}});
document.addEventListener('click',e=>{const b=e.target.closest('#cdActs [data-cd]');if(b){const a=b.dataset.cd,rows=[...document.querySelectorAll('#dateDetailContent [data-ci]')];
  if(a==='cancel')cdMode='';
  else if(a==='edit'){if(rows.length===1){cdMode='';editCalendarEntry('calendarEntries',+rows[0].dataset.ci,cdDate);window.famDayOn&&famDayOn();return}cdMode='edit'}
  else if(a==='del')cdMode='del';
  else if(a==='delsel'){const idx=[...document.querySelectorAll('#dateDetailContent [data-cd-ck]:checked')].map(c=>+c.dataset.cdCk);if(!idx.length){toast('삭제할 일정을 골라 주세요.');return}cdConfirm(idx);return}
  showDateDetailsPage(cdDate);return}
 if(cdMode==='edit'){const r=e.target.closest('#dateDetailContent [data-cd-ed]');if(r){cdMode='';showDateDetailsPage(cdDate);editCalendarEntry('calendarEntries',+r.dataset.cdEd,cdDate);window.famDayOn&&famDayOn()}}
 else if(!cdMode){/* 그날에만 적은 내용을 누르면 바로 그날 것을 고친다 */const r=e.target.closest('#dateDetailContent .cr-day'),w=r&&r.closest('[data-ci]');if(w){editCalendarEntry('calendarEntries',+w.dataset.ci,cdDate);window.famDayOn&&famDayOn()}}
 else if(cdMode==='del'){const r=e.target.closest('#dateDetailContent [data-ci]');if(r&&!e.target.closest('input,button,a,img')){const c=r.querySelector('[data-cd-ck]');if(c)c.checked=!c.checked}}});
let editingCalendarEntry=null;
let calSticker='';
function setCalSticker(u){calSticker=u||'';const p=document.getElementById('calStickerPad');if(!p)return;p.classList.toggle('has',!!calSticker);p.style.backgroundImage=calSticker?`url("${calSticker}")`:'';p.textContent=''}
function calStickerDraw(im){try{const k=Math.min(1,200/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.width*k));c.height=Math.max(1,Math.round(im.height*k));c.getContext('2d').drawImage(im,0,0,c.width,c.height);let u=c.toDataURL('image/webp',0.85);if(!u.startsWith('data:image/webp'))u=c.toDataURL('image/png');setCalSticker(u)}catch(e){}}
function calStickerFrom(f){const url=URL.createObjectURL(f),im=new Image();im.onload=()=>{calStickerDraw(im);URL.revokeObjectURL(url)};im.onerror=()=>URL.revokeObjectURL(url);im.src=url}
function calStickerFromSrc(src){const im=new Image();im.crossOrigin='anonymous';im.onload=()=>calStickerDraw(im);im.src=src}
(function bindCalSticker(){const pick=l=>[...(l||[])].find(x=>x&&/^image\//.test(x.type));
 const pad=document.getElementById('calStickerPad');
 const wire=el=>{if(!el)return;
  el.addEventListener('paste',e=>{const cd=e.clipboardData;const f=pick(cd&&cd.files)||pick([...(cd&&cd.items||[])].map(i=>i.kind==='file'?i.getAsFile():null));if(!f)return;e.preventDefault();calStickerFrom(f)});
  el.addEventListener('beforeinput',e=>{const f=pick(e.dataTransfer&&e.dataTransfer.files);if(f){e.preventDefault();calStickerFrom(f)}});
  el.addEventListener('drop',e=>{const f=pick(e.dataTransfer&&e.dataTransfer.files);if(f){e.preventDefault();calStickerFrom(f)}})};
 ['calendarEntryMemo','calendarEntryText'].forEach(id=>{const el=document.getElementById(id);wire(el);if(!el)return;
  const atStart=()=>!el.value||(el.selectionStart===0&&el.selectionEnd===0);
  el.addEventListener('beforeinput',e=>{if(calSticker&&/^deleteContentBackward|^deleteContentForward/.test(e.inputType||'')&&atStart())setCalSticker('')});
  el.addEventListener('keydown',e=>{if(calSticker&&(e.key==='Backspace'||e.key==='Delete')&&atStart())setCalSticker('')})});
 if(pad){wire(pad);
  pad.addEventListener('keydown',e=>{if(calSticker&&(e.key==='Backspace'||e.key==='Delete'))setCalSticker('')});
  pad.addEventListener('beforeinput',e=>{if(calSticker&&/^delete/.test(e.inputType||''))setCalSticker('')});
  pad.addEventListener('input',()=>{const im=pad.querySelector('img');if(im&&im.src){calStickerFromSrc(im.src);pad.textContent='';return}if(pad.textContent)pad.textContent=''})}})();
function editCalendarEntry(source,index,date){
 if(source!=='calendarEntries'||!Number.isInteger(index))return;
 const item=read('calendarEntries',[])[index];if(!item)return;
 if($('calendarEntryForm').parentElement!==$('dateDetailContent').parentElement)$('dateDetailContent').parentElement.appendChild($('calendarEntryForm'));
 editingCalendarEntry=index;selectedCalendarDate=date;
 $('calendarEntryStartDate').value=item.date||date;$('calendarEntryEndDate').value=item.endDate||item.date||date;
 $('calendarEntryType').value=item.type||'event';window.__calIcon=item.icon||'';window.__calIconSync&&__calIconSync();$('calendarEntryText').value=item.text||'';$('calendarEntryMemo').value=item.memo||'';$('calendarEntryLocation').value=item.location||'';$('calendarVisibility').value=item.visibility||'shared';
 $('calendarEntryTime').value=item.time||'';if($('calendarEntryStartTime'))$('calendarEntryStartTime').value=(item.startTime||item.time||'').split(/[~〜～-]/)[0].replace(':','');if($('calendarEntryEndTime'))$('calendarEntryEndTime').value=(item.endTime||((item.time||'').split(/[~〜～-]/)[1]||'')).replace(':','');
 $('calendarEntryColor').value=item.color||'#829FB8';$('calendarEntryColorPicker').value=item.color||'#829FB8';
 const active=!!item.allDay||!!(item.endDate&&item.endDate>item.date);/* 여러 날이면 날짜 칸이 보이게 */$('calendarAllDay').dataset.active=String(active);$('calendarAllDay').setAttribute('aria-pressed',String(active));$('calendarAllDay').classList.toggle('active',active);$('calendarEntryTime').disabled=active;
 $('calendarRepeat').value=item.repeat||'none';$('calendarRepeatEnd').value=item.repeatEnd||'';setCalSticker(item.sticker||'');
 $('calendarEntryForm').classList.remove('hidden');$('calendarEntryForm').scrollIntoView({behavior:'smooth',block:'nearest'});
}


$('cancelCalendarEntry').onclick=()=>{editingCalendarEntry=null;window.__calIcon='';window.__calIconSync&&__calIconSync();setCalSticker('');$('saveCalendarEntry').textContent='저장';$('calendarEntryForm').classList.add('hidden');$('calendarEntryText').value='';$('calendarEntryMemo').value='';$('calendarEntryLocation').value='';$('calendarEntryTime').value='';$('calendarEntryStartDate').value='';$('calendarEntryEndDate').value='';$('calendarAllDay').dataset.active='false';$('calendarAllDay').setAttribute('aria-pressed','false');$('calendarAllDay').classList.remove('active');$('calendarEntryColor').value='#829FB8';$('calendarEntryColorPicker').value='#829FB8';$('calendarRepeat').value='none';$('calendarRepeatEnd').value=''};
$('saveCalendarEntry').onclick=()=>{
 let type=$('calendarEntryType').value,text=$('calendarEntryText').value.trim(),allDay=$('calendarAllDay').dataset.active==='true';if(!text&&!calSticker){alert('내용을 입력하거나 스티커를 붙여 주세요.');return;}
 const parseTime=id=>{let raw=String($(id)?.value||'').replace(/\D/g,'').slice(0,4);if(!raw)return '';if(raw.length!==4){alert('시간은 숫자 4자리로 입력해 주세요.');throw new Error('invalid-time');}let h=+raw.slice(0,2),m=+raw.slice(2);if(h>23||m>59){alert('올바른 시간을 입력해 주세요.');throw new Error('invalid-time');}return raw.slice(0,2)+':'+raw.slice(2)};
 let startTime='',endTime='';try{startTime=parseTime('calendarEntryStartTime');endTime=parseTime('calendarEntryEndTime')}catch(e){return;}if(startTime||endTime)allDay=false; /* 날짜 칸을 켜고 시각까지 적으면 그 시각부터 */
 let time=allDay?'':startTime+(endTime?'~'+endTime:'');$('calendarEntryTime').value=time;
 let a=read('calendarEntries',[]),startDate=$('calendarEntryStartDate').value||selectedCalendarDate,endDate=$('calendarEntryEndDate').value||startDate,repeat=$('calendarRepeat').value,repeatEnd=$('calendarRepeatEnd').value;
 if(!startDate){alert('날짜를 선택해 주세요.');return;}if(!endDate)endDate=startDate;if(endDate<startDate){alert('종료일은 시작일과 같거나 이후로 설정해 주세요.');return;}if(repeat!=='none'&&repeatEnd&&repeatEnd<startDate){alert('반복 종료일은 시작일 이후로 설정해 주세요.');return;}
 let color=$('calendarEntryColor').value.trim();if(!/^#[0-9a-fA-F]{6}$/.test(color))color='#829FB8';if(!text)color=''; /* 스티커만: 색·내용 없이 스티커만 저장 */
 const record={type,text,date:startDate,endDate,time,startTime,endTime,allDay,color,memo:$('calendarEntryMemo').value.trim(),location:$('calendarEntryLocation').value.trim(),visibility:$('calendarVisibility').value||'private',repeat,repeatEnd:repeat==='none'?'':repeatEnd,sticker:calSticker||'',...(type==='anniversary'&&window.__calIcon?{icon:window.__calIcon}:{})};window.__calIcon='';window.__calIconSync&&__calIconSync();
 /* 수정해도 날짜별 내용과 반복에서 뺀 날짜는 그대로 */{const o=editingCalendarEntry!==null&&a[editingCalendarEntry];if(o){if(o.days)record.days=o.days;if(repeat!=='none'&&Array.isArray(o.excludedDates))record.excludedDates=o.excludedDates}}
 if(editingCalendarEntry!==null&&a[editingCalendarEntry])a[editingCalendarEntry]=record;else a.push(record);{const keep=editingCalendarEntry!==null&&selectedCalendarDate>=startDate&&selectedCalendarDate<=endDate;editingCalendarEntry=null;if(!keep)selectedCalendarDate=startDate}shownPageMonth=new Date(selectedCalendarDate+'T12:00:00');$('saveCalendarEntry').textContent='저장';save('calendarEntries',a);if(color)rememberCalendarColor(color);setCalSticker('');
 ['calendarEntryText','calendarEntryMemo','calendarEntryLocation','calendarEntryTime','calendarEntryStartTime','calendarEntryEndTime','calendarEntryStartDate','calendarEntryEndDate'].forEach(id=>{if($(id))$(id).value=''});
 $('calendarAllDay').dataset.active='false';$('calendarAllDay').setAttribute('aria-pressed','false');$('calendarAllDay').classList.remove('active');$('calendarEntryColor').value='#829FB8';$('calendarEntryColorPicker').value='#829FB8';$('calendarRepeat').value='none';$('calendarRepeatEnd').value='';$('calendarEntryForm').classList.add('hidden');if(typeof closeEntryModal==='function')closeEntryModal();renderMonthPage();showDateDetailsPage(selectedCalendarDate,true);
};
$('calendarEntryTime').addEventListener('input',e=>{
 const input=e.currentTarget,raw=input.value.trim();
 if(/^\d{4}$/.test(raw)){
  const hh=Number(raw.slice(0,2)),mm=Number(raw.slice(2,4));
  if(hh>=0&&hh<=23&&mm>=0&&mm<=59){
   input.value=raw.slice(0,2)+':'+raw.slice(2,4);
   input.blur();
  }
 }
});

$('calendarEntryColorPicker').addEventListener('input',e=>$('calendarEntryColor').value=e.target.value.toUpperCase());
$('calendarEntryColor').addEventListener('input',e=>{const v=e.target.value.trim();if(/^#[0-9a-fA-F]{6}$/.test(v))$('calendarEntryColorPicker').value=v;});
$('calendarEntryColorPicker').addEventListener('change',e=>rememberCalendarColor(e.target.value));
$('calendarEntryColor').addEventListener('change',e=>rememberCalendarColor(e.target.value.trim()));

renderCalendarRecentColors();

$('calendarModalClose').onclick=e=>{e.preventDefault();e.stopPropagation();closeCalendarDayPopup();};
$('calendarDayModal').onclick=e=>{if(e.target===$('calendarDayModal'))closeCalendarDayPopup()};
$('calendarModalContent').addEventListener('click',e=>e.stopPropagation());
$('calendarDayModal').addEventListener('click',e=>{if(e.target.closest('#calendarModalClose'))return;const add=e.target.closest('button');if(add&&add.textContent.includes('일정 추가')){e.preventDefault();e.stopPropagation();editingCalendarEntry=null;setCalSticker('');$('calendarEntryType').value='event';$('calendarEntryText').value='';$('calendarEntryMemo').value='';$('calendarEntryLocation').value='';$('calendarVisibility').value='shared';$('calendarEntryForm').classList.remove('hidden');if($('calendarEntryForm').parentElement!==$('calendarModalContent'))$('calendarModalContent').appendChild($('calendarEntryForm'));return;}if(e.target===$('calendarDayModal'))closeCalendarDayPopup();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('calendarDayModal').style.display==='flex')closeCalendarDayPopup()});
$('calendarSearchToggle').onclick=()=>{$('calendarSearchInput').classList.toggle('hidden');$('calendarSearchClear').classList.toggle('hidden');if(!$('calendarSearchInput').classList.contains('hidden'))$('calendarSearchInput').focus();else{$('calendarSearchInput').value='';renderMonthPage()}};
$('calendarSearchInput').oninput=()=>renderMonthPage();
$('calendarSearchClear').onclick=()=>{$('calendarSearchInput').value='';renderMonthPage();$('calendarSearchInput').focus()};
$('monthCalendar').addEventListener('click',e=>{
 const cell=e.target.closest('[data-page-date]');
 if(!cell)return;
 const ds=cell.dataset.pageDate,again=window.__calLastTap===ds;window.__calLastTap=ds;
 selectedCalendarDate=ds;
 showDateDetailsPage(selectedCalendarDate,true);
 renderMonthPage();
 if(again&&!e.target.closest('[data-entry-index],[data-ci],.cal-ev,.event-chip')){window.__calLastTap='';setTimeout(()=>{try{selectedCalendarDate=ds;const b=$('calendarAddFromDetail');if(b)b.click()}catch(_){}},60)} /* 같은 날짜를 한 번 더 누르면 바로 일정 등록 */
});
$('prevMonth').onclick=()=>{shownPageMonth.setMonth(shownPageMonth.getMonth()-1);renderMonthPage()};$('nextMonth').onclick=()=>{shownPageMonth.setMonth(shownPageMonth.getMonth()+1);renderMonthPage()};$('todayMonth').onclick=()=>{shownPageMonth=new Date();selectedCalendarDate=dayKey();renderMonthPage();showDateDetailsPage(selectedCalendarDate)};

function renderHomeMeals(){
 $('homeMealDate').textContent=' · '+dayKey();const data=mealsForDate(dayKey()),people=[...famMP(dayKey(),data,0).map(n=>[n,['아침','점심','저녁']]),...(famReg('first')?[[familyProfile.firstName,['아침','점심','저녁']]]:[]),...(famReg('second')?[[familyProfile.secondName,['아침','점심','저녁']]]:[]),...(familyProfile.thirdName?[[familyProfile.thirdName,['아침','점심','저녁']]]:[]),...(familyProfile.fourthName?[[familyProfile.fourthName,['아침','점심','저녁']]]:[])];
 $('homeMeals').innerHTML=people.map(([person,times])=>{let rows=times.map(t=>{let v=(data[person]||{})[t];return v?`<div class="meal-row"><b>${t}</b><span>${escapeHtml(v)}</span></div>`:''}).filter(Boolean).join('');return rows?`<div class="meal-card"><b>${person}</b>${rows}</div>`:''}).join('')||'<div class="muted">오늘 입력한 식단이 없어요.</div>';
}

function renderHomeAnniversaries(){
 const today=dayKey(),todayDate=new Date(today+'T00:00:00'),year=todayDate.getFullYear(),month=todayDate.getMonth();
 const monthEnd=new Date(year,month+1,0);
 const title=$('homeAnniversariesTitle');if(title)title.textContent=`🗓️ ${month+1}월 기념일 및 일정`;
 const all=read('calendarEntries',[]).map((x,i)=>({...x,_index:i})).filter(x=>(x.type==='anniversary'||x.type==='event')&&!(x.dy&&Object.keys(x.dy).length)); /* 일기를 쓴 기록은 홈 일정 목록에서 뺌 */
 const items=all.filter(x=>{
  const start=x.date||today,end=x.endDate||start;
  const overlaps=end>=today&&start<=`${year}-${String(month+1).padStart(2,'0')}-${String(monthEnd.getDate()).padStart(2,'0')}`;
  return overlaps;
 }).sort((a,b)=>(a.date||'').localeCompare(b.date||'')||calendarTimeSort(a.time).localeCompare(calendarTimeSort(b.time)));
 const fmtRange=x=>{const a=new Date((x.date||today)+'T12:00:00'),b=new Date((x.endDate||x.date||today)+'T12:00:00');const P2=n=>String(n).padStart(2,'0'),left=`${P2(a.getMonth()+1)}.${P2(a.getDate())}`;if((x.endDate||x.date)===x.date||!x.endDate||x.endDate===x.date)return left;const nd=Math.round((b-a)/864e5)+1;return `<span class="anv-s">${left}</span><span class="anv-e"><i class="anv-w">~</i>${P2(b.getMonth()+1)}.${P2(b.getDate())}</span>`};
 $('homeAnniversaries').innerHTML=items.length?items.map(x=>{
  const start=x.date||today,end=x.endDate||start,target=new Date(start+'T00:00:00'),diff=Math.round((target-todayDate)/86400000);
  const dday=diff===0?'D-day':diff>0?`D-${diff}`:'진행 중';
  const type=x.type==='anniversary'?'기념일':'일정',label=`<span class="anv-wrap${x.icon&&diff>=0&&diff<=7?' anv-near':''}">${x.icon&&window.ANNIV_ICONS?ANNIV_ICONS.svg(x.icon,18):''}</span>`; /* 그림 칸은 항상 한 칸 비워 둠 → 그림이 없어도 제목이 같은 세로줄에서 시작 */
  const when=x.allDay?'하루종일':x.time?escapeHtml(x.time):'';
  return `<div class="anv-line" style="padding:6px 0;font-size:13px;display:flex;align-items:center;gap:7px;border-bottom:1px solid #f1ebf4"><b class="anv-date" style="white-space:nowrap">${fmtRange(x)}</b><small class="anv-type" style="color:#9b8fa5;white-space:nowrap">${type}</small>${label}<span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escapeHtml(x.text||'')}</span>${when?`<small style="color:#9b8fa5;white-space:nowrap">${when}</small>`:''}<span class="dday-grad" style="margin-left:auto">${dday}</span></div>`;
 }).join(''):'<div class="muted">이번 달에 등록된 기념일과 일정이 없어요.</div>';

 const records=menstrualRecords().slice().sort((a,b)=>a.start.localeCompare(b.start));
 const starts=records.map(r=>r.start);
 if(starts.length>=2){
  const intervals=[];for(let i=1;i<starts.length;i++)intervals.push(Math.round((new Date(starts[i]+'T12:00:00')-new Date(starts[i-1]+'T12:00:00'))/86400000));
  const avg=Math.round(intervals.reduce((a,b)=>a+b,0)/intervals.length);
  const latest=new Date(starts[starts.length-1]+'T12:00:00');latest.setDate(latest.getDate()+avg);
  const expected=`${latest.getFullYear()}-${String(latest.getMonth()+1).padStart(2,'0')}-${String(latest.getDate()).padStart(2,'0')}`;
  const diff=Math.round((new Date(expected+'T00:00:00')-todayDate)/86400000);
  if(diff>=0&&diff<=7){
   const msg=diff===0?'오늘 생리가 시작될 수 있습니다.':`${diff}일 안에 생리가 시작될 수 있습니다.`;
   $('homeAnniversaries').innerHTML+=`<div style="margin-top:8px;padding:10px;border-radius:10px;background:#fff0f5;color:#9b536f;font-size:13px">🌸 ${msg}</div>`;
  }
 }

}


renderMonthPage();showDateDetailsPage(dayKey());renderHomeMeals();renderHomeAnniversaries();if($('mealDate'))$('mealDate').value=dayKey();show('home');
renderWeek();migrateLegacyTaskCompletion();renderTasks();renderHomeTasks();renderShop();

function formatFamilyDateInput(value){const iso=normalizeFamilyDate(value);return iso?iso.replace(/-/g,'.'):'';}
function openFamilyProfileEditor(){
 $('profileFamilyName').value=familyProfile.familyName||'우리';
 $('profileMarriageDate').value=formatFamilyDateInput(familyProfile.marriageDate);
 $('profileFirstName').value=familyProfile.firstName||'첫째';$('profileFirstDob').value=formatFamilyDateInput(familyProfile.firstDob);
 $('profileSecondName').value=familyProfile.secondName||'둘째';$('profileSecondDob').value=formatFamilyDateInput(familyProfile.secondDob);$('profileWeatherRegion').value=familyProfile.weatherRegion||'';if($('profileWeatherRegion2')){$('profileWeatherRegion2').value=familyProfile.weatherRegion2||'';const on=!!familyProfile.weatherRegion2;$('pfReg2Row').hidden=!on;$('pfReg2Add').parentElement.hidden=on}
 const hasThird=!!(familyProfile.thirdName||familyProfile.thirdDob),hasFourth=!!(familyProfile.fourthName||familyProfile.fourthDob);$('profileThirdBox').hidden=!hasThird;$('profileFourthBox').hidden=!hasFourth;$('profileAddThird').hidden=hasThird&&hasFourth;$('profileFourthName').value=familyProfile.fourthName||'';$('profileFourthDob').value=formatFamilyDateInput(familyProfile.fourthDob);$('profileThirdName').value=familyProfile.thirdName||'';$('profileThirdDob').value=formatFamilyDateInput(familyProfile.thirdDob);$('profileShowClothes').checked=familyProfile.showClothes!==false;$('profileClothesFirst').checked=familyProfile.clothesKids.first;$('profileClothesSecond').checked=familyProfile.clothesKids.second;$('profileClothesThird').checked=familyProfile.clothesKids.third;$('profileClothesFourth').checked=familyProfile.clothesKids.fourth;syncClothesKids();$('profileShowIngredients').checked=familyProfile.showIngredients!==false;$('profileShowVoice').checked=familyProfile.voiceOn!==false;if(window.loadFamilyFeatureChecks)loadFamilyFeatureChecks();
 const m=$('familyProfileModal');m.style.display='flex';m.classList.remove('hidden');
}
function syncClothesKids(){const on=$('profileShowClothes').checked;$('profileClothesKids').hidden=!on;$('profileClothesThirdWrap').hidden=$('profileThirdBox').hidden;$('profileClothesFourthWrap').hidden=$('profileFourthBox').hidden;[['first','profileFirstName','첫째'],['second','profileSecondName','둘째'],['third','profileThirdName','셋째'],['fourth','profileFourthName','넷째']].forEach(([k,id,d])=>{const el=document.querySelector(`[data-kid-label="${k}"]`);if(el)el.textContent=($(id).value.trim()||d)})}
$('profileShowClothes').onchange=syncClothesKids;
$('pfReg2Add').onclick=()=>{$('pfReg2Row').hidden=false;$('pfReg2Add').parentElement.hidden=true;$('profileWeatherRegion2').focus()};
$('pfReg2Del').onclick=()=>{$('profileWeatherRegion2').value='';$('pfReg2Row').hidden=true;$('pfReg2Add').parentElement.hidden=false};
$('profileShowVoice').onchange=function(){
 const cb=this;if(!cb.checked)return;
 const w=document.createElement('div');w.className='fvc-wrap';
 w.innerHTML='<div class="fvc-card" role="dialog" aria-label="음성명령 안내"><div class="fvc-ico">🎙️</div><div class="fvc-title">음성명령 사용</div><p>“오전 9시에 병원 가기 일정 추가해줘”처럼 말하면 자동으로 입력돼요. 저장하기 전에 내용을 확인할 수 있어요.<br><b>실행할까요?</b></p><div class="fvc-act"><button type="button" id="fvcNo" class="fb-secondary">아니오</button><button type="button" id="fvcYes" class="fb-primary">예</button></div></div>';
 document.body.appendChild(w);
 w.querySelector('#fvcYes').onclick=()=>w.remove();
 w.querySelector('#fvcNo').onclick=()=>{cb.checked=false;w.remove()};
};
$('profileAddThird').onclick=()=>{const t=$('profileThirdBox'),f=$('profileFourthBox');if(t.hidden){t.hidden=false;$('profileThirdName').focus()}else if(f.hidden){f.hidden=false;$('profileFourthName').focus()}$('profileAddThird').hidden=!t.hidden&&!f.hidden;syncClothesKids()};
$('profileDelThird').onclick=()=>{$('profileThirdBox').hidden=true;$('profileThirdName').value='';$('profileThirdDob').value='';$('profileAddThird').hidden=false;syncClothesKids()};
$('profileDelFourth').onclick=()=>{$('profileFourthBox').hidden=true;$('profileFourthName').value='';$('profileFourthDob').value='';$('profileAddThird').hidden=false;syncClothesKids()};
document.querySelectorAll('.family-date-input').forEach(input=>{
 input.addEventListener('input',()=>{const digits=input.value.replace(/\D/g,'').slice(0,8);if(digits.length===8)input.value=digits.slice(0,4)+'.'+digits.slice(4,6)+'.'+digits.slice(6,8);else if(input.value!==digits)input.value=digits;});
 input.addEventListener('blur',()=>{const normalized=normalizeFamilyDate(input.value);if(normalized)input.value=normalized.replace(/-/g,'.');});
});
$('profileSave').onclick=()=>{
 const rawMarriage=$('profileMarriageDate').value.trim(),rawFirstDob=$('profileFirstDob').value.trim(),rawSecondDob=$('profileSecondDob').value.trim(),rawThirdDob=$('profileThirdDob').value.trim(),rawFourthDob=$('profileFourthDob').value.trim();
 const md=normalizeFamilyDate(rawMarriage),fd=normalizeFamilyDate(rawFirstDob),sd=normalizeFamilyDate(rawSecondDob),td=normalizeFamilyDate(rawThirdDob),td4=normalizeFamilyDate(rawFourthDob);
 if((rawMarriage&&!md)||(rawFirstDob&&!fd)||(rawSecondDob&&!sd)||(rawThirdDob&&!td)||(rawFourthDob&&!td4)){alert('날짜는 YYYY.MM.DD 형식으로 정확히 입력해 주세요.');return;}
 // 가족 이름은 생년월일 입력 여부와 관계없이 단독 저장할 수 있어요.
 Object.assign(familyProfile,{familyName:$('profileFamilyName').value.trim()||'우리',marriageDate:md,firstName:$('profileFirstName').value.trim()||'첫째',firstDob:fd,secondName:$('profileSecondName').value.trim()||'둘째',secondDob:sd,weatherRegion:$('profileWeatherRegion').value.trim(),weatherRegion2:($('profileWeatherRegion2')||{value:''}).value.trim(),thirdName:$('profileThirdBox').hidden?'':($('profileThirdName').value.trim()||'셋째'),thirdDob:$('profileThirdBox').hidden?'':td,fourthName:$('profileFourthBox').hidden?'':($('profileFourthName').value.trim()||'넷째'),fourthDob:$('profileFourthBox').hidden?'':td4,showClothes:$('profileShowClothes').checked,clothesKids:{first:$('profileClothesFirst').checked,second:$('profileClothesSecond').checked,third:$('profileClothesThird').checked,fourth:$('profileClothesFourth').checked},showIngredients:$('profileShowIngredients').checked,voiceOn:$('profileShowVoice').checked,hidden:window.readFamilyFeatureChecks?readFamilyFeatureChecks():(familyProfile.hidden||{})});
 save('profileSettings',familyProfile);applyFeatureVisibility();if(window.applyFamilyFeatures)applyFamilyFeatures();renderWeek();try{renderHomeMeals()}catch(_){}renderFamilyDayCounts();renderFamilyProfileLabels();renderFamilyNameLabels();if(window.famHomeMed)window.famHomeMed();if(window.refreshFamilyWeather)window.refreshFamilyWeather(true);
 const m=$('familyProfileModal');m.style.display='none';m.classList.add('hidden');
 if(typeof renderGrowth==='function')renderGrowth();
};


