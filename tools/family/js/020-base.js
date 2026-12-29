
/* 공통 선택 UI: 날짜(date) · 기간(range) · 월(month) — 앱 전체에서 이 모듈 하나만 사용 */
(()=>{
 const pad=n=>String(n).padStart(2,'0'),iso=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
 const parse=v=>{v=String(v||'').replace(/\D/g,'');return v.length===8?`${v.slice(0,4)}-${v.slice(4,6)}-${v.slice(6)}`:''};
 const dots=v=>{const p=parse(v);return p?p.replaceAll('-','.'):''};
 const el=(html,cls)=>{const d=document.createElement('div');d.className=cls;d.innerHTML=html;document.body.append(d);return d};
 const calHtml=(title,extra)=>`<div class="family-date-card" role="dialog" aria-modal="true"><div class="family-date-title">${title}</div><div class="family-date-month"><button type="button" data-prev>‹</button><strong data-month></strong><button type="button" data-next>›</button></div><div class="family-date-grid" data-grid></div>${extra||''}<div class="family-date-actions"><button type="button" data-cancel>취소</button><button type="button" data-ok class="${title==='도착 날짜'?'btn fam-act':''}" ${title==='도착 날짜'?'data-pal="lav"':''}>선택 완료</button></div></div>`;
 function grid(modal,shown,cls){
  modal.querySelector('[data-month]').textContent=`${shown.getFullYear()}년 ${shown.getMonth()+1}월`;
  const off=new Date(shown.getFullYear(),shown.getMonth(),1).getDay(),days=new Date(shown.getFullYear(),shown.getMonth()+1,0).getDate();
  let h=['일','월','화','수','목','금','토'].map(x=>`<span class="family-date-week">${x}</span>`).join('');
  for(let i=0;i<off;i++)h+='<span></span>';
  for(let d=1;d<=days;d++){const v=iso(new Date(shown.getFullYear(),shown.getMonth(),d));h+=`<button type="button" data-date="${v}" class="${cls(v)}">${d}</button>`}
  for(let i=off+days;i<42;i++)h+='<span></span>'; /* 늘 여섯 줄: 달을 넘겨도 창 크기와 버튼 자리가 그대로 */
  modal.querySelector('[data-grid]').innerHTML=h;
 }
 function nav(modal,get,set,paint,close,ok){
  modal.addEventListener('click',e=>{
   if(e.target===modal||e.target.closest('[data-cancel]'))close();
   if(e.target.closest('[data-prev]')){const s=get();set(new Date(s.getFullYear(),s.getMonth()-1,1));paint()}
   if(e.target.closest('[data-next]')){const s=get();set(new Date(s.getFullYear(),s.getMonth()+1,1));paint()}
   if(e.target.closest('[data-month]')){const s=get();month({title:'월 이동',value:`${s.getFullYear()}-${pad(s.getMonth()+1)}`,goLabel:'이 달로 이동',onPick:(y,m)=>{set(new Date(y,m,1));paint()}})}
   const d=e.target.closest('[data-date]');if(d)ok.day(d.dataset.date);
   if(e.target.closest('[data-ok]'))ok.done();
  });
 }
 function pickDate({value,title,onPick}){
  let chosen=value||'',shown=chosen?new Date(chosen+'T12:00:00'):new Date();
  const modal=el(calHtml(title||'날짜 선택'),'family-date-modal');
  const close=()=>modal.remove(),paint=()=>grid(modal,shown,v=>v===chosen?'selected':v===iso(new Date())?'today':'');
  nav(modal,()=>shown,s=>{shown=s},paint,close,{day:v=>{chosen=v;paint()},done:()=>{if(chosen)onPick(chosen);close()}});
  paint();
 }
 function range({title,start,end,onPick}){
  let s=start||'',e=end||'',shown=s?new Date(s+'T12:00:00'):new Date();
  const modal=el(calHtml(title||'기간 선택','<div class="family-date-sum" data-sum></div>'),'family-date-modal');
  const close=()=>modal.remove();
  const paint=()=>{grid(modal,shown,v=>(v===s||v===e)?'selected':(s&&e&&v>s&&v<e)?'in-range':'');modal.querySelector('[data-sum]').textContent=s?`시작 ${dots(s)}  →  종료 ${e?dots(e):'(종료일을 눌러 주세요)'}`:'시작일을 눌러 주세요'};
  nav(modal,()=>shown,x=>{shown=x},paint,close,{day:v=>{if(!s||e){s=v;e=''}else if(v<s){e=s;s=v}else e=v;paint()},done:()=>{if(s)onPick(s,e||s);close()}});
  paint();
 }
 function month({title,value,has,goLabel,onPick}){
  const m=String(value||'').match(/^(\d{4})-(\d{2})$/),now=new Date();
  let year=m?+m[1]:now.getFullYear();const sel=m?+m[2]-1:now.getMonth(),selYear=year;let cur=sel;
  const modal=el(`<div class="family-month-card" role="dialog" aria-modal="true"><div class="mp-row"><b class="mp-title">${title||'월 선택'}</b><button type="button" class="mp-close" data-close>닫기</button></div><div class="mp-row mp-year"><button type="button" class="mp-nav" data-yb>‹</button><b data-year></b><button type="button" class="mp-nav" data-yf>›</button></div><div class="mp-grid" data-months></div><button type="button" class="mp-go" data-go>${goLabel||'선택 완료'}</button></div>`,'family-month-modal');
  const close=()=>modal.remove(),paint=()=>{modal.querySelector('[data-year]').textContent=year+'년';modal.querySelector('[data-months]').innerHTML=Array.from({length:12},(_,i)=>{const k=`${year}-${pad(i+1)}`;return `<button type="button" data-m="${i}" class="${i===cur&&year===selYear?'active':''}${has&&has.has(k)?' has':''}">${i+1}월</button>`}).join('')};
  modal.addEventListener('click',e=>{
   if(e.target===modal||e.target.closest('[data-close]'))close();
   if(e.target.closest('[data-yb]')){year--;paint()}if(e.target.closest('[data-yf]')){year++;paint()}
   const b=e.target.closest('[data-m]');if(b){cur=+b.dataset.m;modal.querySelectorAll('[data-m]').forEach(x=>x.classList.toggle('active',x===b))}
   if(e.target.closest('[data-go]')){onPick(year,cur);close()}
  });
  paint();
 }
 function date({input,triggerId,label,format,short}){
  if(!input||input.dataset.fp)return null;input.dataset.fp='1';
  const digits=format==='digits',desc=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(input),'value');
  const trigger=document.createElement('button');trigger.type='button';trigger.className='family-date-trigger';if(triggerId)trigger.id=triggerId;
  const sync=()=>{const d=dots(desc.get.call(input));trigger.textContent=(short&&d?d.slice(5):d)||label||'날짜 선택'};
  Object.defineProperty(input,'value',{configurable:true,get(){return desc.get.call(this)},set(v){desc.set.call(this,v);sync()}});
  input.hidden=true;input.style.display='none';input.insertAdjacentElement('afterend',trigger);sync();
  trigger.addEventListener('click',()=>pickDate({value:parse(input.value),title:label,onPick:v=>{input.value=digits?v.replaceAll('-',''):v;input.dispatchEvent(new Event('input',{bubbles:true}));input.dispatchEvent(new Event('change',{bubbles:true}))}}));
  return trigger;
 }
 function monthField(select){
  if(!select||select.dataset.fp)return null;select.dataset.fp='1';
  const trigger=document.createElement('button');trigger.type='button';trigger.className='family-date-trigger family-month-trigger';
  const sync=()=>{const o=select.options[select.selectedIndex];trigger.textContent=o?o.textContent:'월 선택'};
  select.style.display='none';select.insertAdjacentElement('afterend',trigger);sync();
  new MutationObserver(sync).observe(select,{childList:true});select.addEventListener('change',sync);
  trigger.addEventListener('click',()=>{
   const has=new Set([...select.options].map(o=>o.value).filter(v=>/^\d{4}-\d{2}$/.test(v)));
   month({title:'월 조회',value:select.value,has,goLabel:'이 달 보기',onPick:(y,m)=>{const v=`${y}-${pad(m+1)}`;if(![...select.options].some(o=>o.value===v)){const first=select.options[0];if(first&&!/^\d{4}-\d{2}$/.test(first.value))first.remove();select.add(new Option(`${y}년 ${m+1}월`,v))}select.value=v;select.dispatchEvent(new Event('change',{bubbles:true}))}});
  });
  return trigger;
 }
 window.FamilyPickers={date,range,month,monthField,pickDate};
})();
