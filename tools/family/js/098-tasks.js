
/* 할 일: 매주 반복에 요일(선택) → 그 요일 3일 전부터만 보임 / 완료한 할 일·장보기는 2일만 목록에, 홈 위젯에는 안 보임 / 월별 지난 기록 */
(function(){
 const RD=(k,d)=>{try{return read(k,d)}catch(e){return d}},SV=(k,v)=>{try{save(k,v)}catch(e){}};
 const P=n=>String(n).padStart(2,'0'),DK=d=>`${d.getFullYear()}-${P(d.getMonth()+1)}-${P(d.getDate())}`,TD=()=>DK(new Date());
 const PD=s=>new Date(s+'T12:00'),ADD=(s,n)=>{const d=PD(s);d.setDate(d.getDate()+n);return DK(d)},DIFF=(a,b)=>Math.round((PD(b)-PD(a))/864e5);
 const WD=['일','월','화','수','목','금','토'],E=x=>String(x==null?'':x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const hasWd=x=>x&&x.repeat==='weekly'&&x.wd!=null&&x.wd!=='';
 const nextWd=(wd,from)=>{const d=PD(from);d.setDate(d.getDate()+((+wd-d.getDay()+7)%7));return DK(d)};   // from 당일 포함 다음 그 요일
 const dueOf=x=>hasWd(x)?nextWd(x.wd,TD()):(x.date||TD());
 /* 목록에 보일지: 요일 지정된 할 일은 3일 전부터, 완료한 건 2일까지 */
 function showInList(x){const t=TD();if(x.done)return !x.completedAt||DIFF(x.completedAt,t)<2;if(hasWd(x))return DIFF(t,dueOf(x))<=3;return true}
 function showOnHome(x){return x.done?!!(x.doneTs&&Date.now()-x.doneTs<864e5):showInList(x)}
 window.taskIsVisibleOnHome=showOnHome;try{taskIsVisibleOnHome=showOnHome}catch(e){}
 /* 완료 기록 (지난 기록용) */
 const logTask=(x,on)=>{const L=RD('taskLog',[])||[],t=TD();if(on)L.push({text:x.text,date:t});else{const i=L.map(y=>y.text+'|'+y.date).lastIndexOf(x.text+'|'+t);if(i>=0)L.splice(i,1)}SV('taskLog',L.slice(-600))};
 const setDone=(i,on)=>{const a=RD('tasks',[]),x=a[i];if(!x)return;x.done=on;if(on){x.completedAt=TD();x.doneTs=Date.now()}else{delete x.completedAt;delete x.doneTs}SV('tasks',a);logTask(x,on);rerender()};
 const rerender=()=>{try{renderTasks()}catch(e){}try{window.renderHomeTasks()}catch(e){}};
 /* 반복: 요일 지정이면 다음 그 요일 3일 전에 다시 나타남 */
 const oldRoll=window.famTaskRollover;
 window.famTaskRollover=function(){try{const a=RD('tasks',[]),t=TD();let ch=false;a.forEach(x=>{if(!hasWd(x)||!x.done||!x.completedAt)return;const nx=nextWd(x.wd,ADD(x.completedAt,1));if(DIFF(t,nx)<=3&&t>x.completedAt){x.done=false;delete x.completedAt;x.wdRoll=1;ch=true}});
  if(ch)SV('tasks',a);a.forEach(x=>{if(hasWd(x)&&x.done)x.__skip=1});}catch(e){}
  try{const a=RD('tasks',[]);const keep=a.map(x=>hasWd(x)?{...x,repeat:'__wd'}:x);/* 요일 지정 반복은 예전 7일 규칙에서 빼기 */
   if(typeof oldRoll==='function'){const real=a;localStorage.setItem('family_tasks',JSON.stringify(keep));try{oldRoll()}finally{const after=RD('tasks',[]);after.forEach((y,i)=>{if(y.repeat==='__wd')y.repeat='weekly'});localStorage.setItem('family_tasks',JSON.stringify(after))}}}catch(e){}
 };
 /* 할 일 목록 */
 const SUB=(x,i,pre,ed)=>{const L=Array.isArray(x.items)?x.items:[];if(!L.length)return '';const n=L.filter(y=>y.d).length;return `<span class="tk-sub">${L.map((y,k)=>`<label class="tk-si${y.d?' on':''}"><input type="checkbox" data-${pre}="${i}|${k}" ${y.d?'checked':''}><span>${E(y.t)}</span>${ed?`<button type="button" class="tk-sx" data-${pre}x="${i}|${k}" aria-label="항목 지우기">✕</button>`:''}</label>`).join('')}${L.length?`<small class="tk-prog">${n}/${L.length}</small>`:''}</span>`};
 window.famTaskSub=SUB;
 const subWire=(host,pre)=>{host.querySelectorAll(`[data-${pre}]`).forEach(b=>b.onchange=()=>{const [i,k]=b.dataset[pre].split('|'),a=RD('tasks',[]),x=a[+i];if(!x||!x.items||!x.items[+k])return;x.items[+k].d=b.checked?1:0;SV('tasks',a);rerender()});
  host.querySelectorAll(`[data-${pre}x]`).forEach(b=>b.onclick=e=>{e.preventDefault();const [i,k]=b.dataset[pre+'x'].split('|'),a=RD('tasks',[]),x=a[+i];if(!x||!x.items)return;x.items.splice(+k,1);SV('tasks',a);rerender()});
  host.querySelectorAll(`[data-${pre}a]`).forEach(inp=>inp.onkeydown=e=>{if(e.key!=='Enter'||e.isComposing)return;e.preventDefault();const t=inp.value.trim();if(!t)return;const i=+inp.dataset[pre+'a'],a=RD('tasks',[]),x=a[i];if(!x)return;(x.items=x.items||[]).push({t,d:0});SV('tasks',a);rerender();setTimeout(()=>{const n=document.querySelector(`[data-${pre}a="${i}"]`);n&&n.focus()},50)})};
 window.renderTasks=function(){const host=document.getElementById('taskList');if(!host)return;const a=RD('tasks',[]),idx=a.map((x,i)=>i).filter(i=>showInList(a[i])).sort((p,q)=>(a[p].done?1:0)-(a[q].done?1:0));
  const hidden=a.filter(x=>!x.done&&!showInList(x)).length;
  host.innerHTML=(idx.length?idx.map(i=>{const x=a[i],rep=x.repeat&&x.repeat!=='none'?({daily:'매일',weekly:hasWd(x)?'매주 '+WD[+x.wd]:'매주',monthly:'매월'})[x.repeat]:'',due=hasWd(x)?dueOf(x):'';
   return `<div class="item ${x.done?'done':''}"><input type="checkbox" data-task="${i}" ${x.done?'checked':''}><span class="tk-body"><span class="tk-top"><span class="tk-txt">${E(x.text)}</span>${rep?`<em class="tk-rep on">${rep}</em>`:''}</span><small class="tk-date">${due?`${+due.slice(5,7)}.${+due.slice(8)} ${WD[PD(due).getDay()]}요일${DIFF(TD(),due)===0?' · 오늘':` · ${DIFF(TD(),due)}일 남음`}`:(x.date||'날짜 미지정')}${x.location?` · ${E(x.location)}`:''}${x.completedAt?` · <b class="tk-done">완료 ${x.completedAt.slice(5).replace('-','.')}</b>`:''}</small>${SUB(x,i,'tsub',1)}</span><button class="btn" data-taskedit="${i}">수정</button><button class="btn" data-taskdel="${i}">삭제</button></div>`}).join(''):'<div class="muted">지금 할 일이 없어요.</div>')
   +(hidden?`<div class="tl-hint">요일을 정한 할 일 ${hidden}개는 그 요일 3일 전부터 보여요.</div>`:'');
  host.querySelectorAll('[data-task]').forEach(b=>b.onchange=()=>setDone(+b.dataset.task,b.checked));
  host.querySelectorAll('[data-taskdel]').forEach(b=>b.onclick=()=>{const a2=RD('tasks',[]);a2.splice(+b.dataset.taskdel,1);SV('tasks',a2);rerender()});subWire(host,'tsub')};
 try{renderTasks=window.renderTasks}catch(e){}
 /* 홈 위젯: 안 한 할 일·안 산 물건만 */
 window.renderHomeTasks=function(){const th=document.getElementById('homeTaskList'),sh=document.getElementById('homeShoppingList');
  if(th){const all=RD('tasks',[]),v=all.map((x,i)=>i).filter(i=>showOnHome(all[i]));const ce=RD('calendarEntries',[]),t=TD(),now=Date.now(),CT=[];let todayIdx=new Set();try{todayIdx=new Set(calendarEntriesForDate(t).map(x=>x._index))}catch(_){}
   ce.forEach((e,i)=>{if(!e||e.type!=='task')return;const rp=e.repeat&&e.repeat!=='none';const d=rp?t:(e.date||t);if(rp&&!todayIdx.has(i))return;const dn=(e.doneDates||{})[d];if(dn&&now-dn>=864e5)return;CT.push({i,d,dn:!!dn,text:e.text||'',c:/^#[0-9a-fA-F]{6}$/.test(e.color||'')?e.color:''})});
   const row=(attr,on,text,c,x,i)=>{const ck=x&&window.famTaskCK?famTaskCK(/^#[0-9a-fA-F]{6}$/.test(x.color||'')?x.color:'#9b84c8',0):'';const sub=x&&Array.isArray(x.items)&&x.items.length?SUB(x,i,'hsub',0):'';return `<div class="item ht-row${on?' done':''}"><label style="display:flex;align-items:center;gap:7px"><input type="checkbox" ${attr} ${on?'checked':''}>${c?`<i style="flex:0 0 3px;height:14px;border-radius:2px;background:${c}"></i>`:''}<span class="ht-ck">${ck}</span><span style="flex:1;${on?'opacity:.55':''}">${E(text)}</span></label>${sub}</div>`};
   const html=CT.map(x=>row(`data-hct="${x.i}|${x.d}"`,x.dn,x.text,x.c)).join('')+v.map(i=>row(`data-ht="${i}"`,!!all[i].done,all[i].text,'',all[i],i)).join('');
   th.innerHTML=html||'<div class="muted">남은 할 일이 없어요.</div>';th.querySelectorAll('[data-ht]').forEach(b=>b.onchange=()=>setDone(+b.dataset.ht,b.checked));subWire(th,'hsub');
   th.querySelectorAll('[data-hct]').forEach(b=>b.onchange=()=>{const [i,d]=b.dataset.hct.split('|'),L=RD('calendarEntries',[]),e=L[+i];if(!e)return;e.doneDates=e.doneDates||{};if(b.checked)e.doneDates[d]=Date.now();else delete e.doneDates[d];SV('calendarEntries',L);window.renderHomeTasks();try{renderMonthPage()}catch(_){}})}
  if(sh){const all=RD('shopping',[]),v=all.map((x,i)=>i).filter(i=>{const x=all[i];return x&&(!x.done||(x.doneTs?Date.now()-x.doneTs<864e5:!x.doneAt||x.doneAt===TD()))});/* 산 것은 체크한 채로 하루 동안 그 자리에 남김 */sh.innerHTML=v.length?v.map(i=>`<label class="item${all[i].done?' done':''}" style="display:flex;align-items:center;gap:7px"><input type="checkbox" data-hs="${i}" ${all[i].done?'checked':''}><span style="flex:1;${all[i].done?'color:#a3929c':''}">${E(all[i].text)}</span></label>`).join(''):'<div class="muted">살 물건이 없어요.</div>';
   sh.querySelectorAll('[data-hs]').forEach(b=>b.onchange=()=>{const l=RD('shopping',[]),x=l[+b.dataset.hs];if(!x)return;x.done=b.checked;if(b.checked){x.doneAt=TD();x.doneTs=Date.now()}else{delete x.doneAt;delete x.doneTs}SV('shopping',l);try{renderShop()}catch(e){}window.renderHomeTasks()})}};
 try{renderHomeTasks=window.renderHomeTasks}catch(e){}
 /* 장보기: 산 지 2일 지나면 목록에서 빼서 지난 기록으로 옮김 (지우지 않음) */
 window.shopPurge=function(a){const t=TD();let ch=false;a.forEach(x=>{if(x.done&&!x.doneAt){x.doneAt=t;x.doneTs=Date.now();ch=true}else if(!x.done&&(x.doneAt||x.doneTs)){delete x.doneAt;delete x.doneTs;ch=true}});
  const old=a.filter(x=>x.done&&x.doneAt&&DIFF(x.doneAt,t)>=2);if(old.length){const H=RD('shopHistory',[])||[];old.forEach(x=>H.push({text:x.text,date:x.doneAt,added:x.date||''}));SV('shopHistory',H.slice(-800));ch=true}
  const b=a.filter(x=>!old.includes(x));if(ch)SV('shopping',b);return b};
 try{shopPurge=window.shopPurge}catch(e){}
 /* 할 일 등록: 매주 반복이면 요일 칩 (안 골라도 됨) */
 function wdUI(){const sel=document.getElementById('taskRepeat'),box=document.querySelector('#tasks .task-save');if(!sel||!box)return;let w=document.getElementById('taskWdRow');
  if(!w){w=document.createElement('div');w.id='taskWdRow';w.className='tl-wd';w.innerHTML=`<div class="tl-wd-h">요일 <small>고르면 그 요일 3일 전부터 보여요 · 안 골라도 돼요</small></div><div class="cp-chips">${[1,2,3,4,5,6,0].map(d=>`<button type="button" class="cp-chip" data-twd="${d}">${WD[d]}</button>`).join('')}</div>`;box.insertAdjacentElement('afterend',w);
   w.onclick=e=>{const b=e.target.closest('[data-twd]');if(!b)return;const on=!b.classList.contains('on');w.querySelectorAll('[data-twd]').forEach(x=>x.classList.remove('on'));if(on)b.classList.add('on')}}
  w.hidden=sel.value!=='weekly'}
 setInterval(wdUI,400);
 const ab=document.getElementById('addTask');if(ab)ab.onclick=()=>{const t=document.getElementById('taskInput').value.trim();if(!t)return;const a=RD('tasks',[]),rep=document.getElementById('taskRepeat').value||'none',on=document.querySelector('#taskWdRow [data-twd].on');
  const o={text:t,done:false,date:document.getElementById('taskDate').value||TD(),repeat:rep};if(rep==='weekly'&&on)o.wd=+on.dataset.twd;a.push(o);SV('tasks',a);
  document.getElementById('taskInput').value='';document.getElementById('taskRepeat').value='none';document.getElementById('taskRepeat').dispatchEvent(new Event('change'));document.querySelectorAll('#taskWdRow .on').forEach(x=>x.classList.remove('on'));rerender();
  if(o.wd!=null&&DIFF(TD(),dueOf(o))>3)try{toast(`매주 ${WD[o.wd]}요일 3일 전부터 목록에 보여요`)}catch(e){}};
 /* 지난 기록 (월별) */
 /* 점 색: 통계와 같은 색 묶음에서, 같은 이름은 늘 같은 색 */
 const TLP=['#c9b6f2','#f4a7c6','#f6d98a','#a8d8c8','#9fc3e8','#f2b8a2','#b9a3e8','#e8a0b8','#d6c7ee'],TLC=t=>{let h=0;for(const c of String(t||'').trim())h=(h*31+c.codePointAt(0))>>>0;return TLP[h%TLP.length]};
 function timeline(kind){let ym=TD().slice(0,7),f=kind;const w=document.createElement('div');w.className='fvc-wrap tl-sheet';document.body.append(w);
  const draw=()=>{const y=+ym.slice(0,4),m=+ym.slice(5),T=(RD('taskLog',[])||[]).filter(x=>x.date&&x.date.startsWith(ym)).map(x=>({...x,k:'t'}));
   const curS=(RD('shopping',[])||[]).filter(x=>x.done&&x.doneAt).map(x=>({text:x.text,date:x.doneAt,k:'s'})),S=(RD('shopHistory',[])||[]).map(x=>({...x,k:'s'})).concat(curS).filter(x=>x.date&&x.date.startsWith(ym));
   const L=(f==='t'?T:f==='s'?S:T.concat(S)).sort((a,b)=>b.date.localeCompare(a.date)),G={};L.forEach(x=>(G[x.date]=G[x.date]||[]).push(x));
   w.innerHTML=`<div class="fvc-card" role="dialog"><div class="fvc-title">지난 기록</div>
    <div class="cal-head cp-month tl-mnav"><button class="btn" type="button" data-tl-mv="-1">‹</button><span class="cp-monthbtn">${y}년 ${m}월</span><button class="btn" type="button" data-tl-mv="1">›</button></div>
    ${kind==='s'?'':`<div class="cp-chips tl-f">${[['all','전체'],['t','할 일'],['s','장보기']].map(([k,n])=>`<button type="button" class="cp-chip${f===k?' on':''}" data-tlf="${k}">${n}</button>`).join('')}</div>`}
    <div class="tl-sum">${kind==='s'?`장보기 ${S.length}개 구매`:`할 일 ${T.length}개 완료 · 장보기 ${S.length}개 구매`}</div>
    <div class="tl-list">${Object.keys(G).length?Object.keys(G).map(d=>`<div class="tl-day"><b>${+d.slice(5,7)}.${+d.slice(8)} <small>${WD[PD(d).getDay()]}</small></b>${G[d].map(x=>`<div class="tl-it"><i class="${x.k}" style="background:${TLC(x.text)}"></i>${E(x.text)}<em>${x.k==='t'?'할 일':'장보기'}</em></div>`).join('')}</div>`).join(''):'<div class="muted" style="padding:18px 0;text-align:center">이 달 기록이 없어요.</div>'}</div>
    <div class="fvc-act"><button type="button" class="btn" data-x>닫기</button></div></div>`};
  draw();w.onclick=e=>{const t=e.target;if(t===w||t.closest('[data-x]'))return w.remove();const mv=t.closest('[data-tl-mv]');if(mv){const d=PD(ym+'-01');d.setMonth(d.getMonth()+(+mv.dataset.tlMv));ym=DK(d).slice(0,7);return draw()}const ff=t.closest('[data-tlf]');if(ff){f=ff.dataset.tlf;draw()}}}
 window.famTimeline=timeline;
 function tlBtns(){[['tasks','t'],['shopping','s']].forEach(([id,k])=>{const sec=document.getElementById(id);if(!sec||sec.querySelector('.tl-open'))return;
  const h2=sec.querySelector('h2');if(!h2)return;const b=document.createElement('button');b.type='button';b.className='btn tl-open';b.textContent='지난 기록';b.onclick=e=>{e.stopPropagation();timeline(k)};
  h2.classList.add('tl-h2');h2.appendChild(b)})}
 tlBtns();setInterval(tlBtns,1000);
 setTimeout(()=>{try{famTaskRollover()}catch(e){}rerender();try{renderShop()}catch(e){}},400);
})();
