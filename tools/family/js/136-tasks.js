/* 할 일: 캘린더에서 넣고 보기 (저장은 할 일 목록에) */
(()=>{const $=id=>document.getElementById(id),P=n=>String(n).padStart(2,'0'),DK=d=>`${d.getFullYear()}-${P(d.getMonth()+1)}-${P(d.getDate())}`,TD=()=>DK(new Date());
 const RD=(k,d)=>{try{return JSON.parse(localStorage.getItem('family_'+k)||'null')??d}catch(_){return d}},SV=(k,v)=>{try{save(k,v)}catch(_){localStorage.setItem('family_'+k,JSON.stringify(v))}};
 const E=x=>String(x==null?'':x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const col=x=>/^#[0-9a-fA-F]{6}$/.test(x&&x.color||'')?x.color:'#9b84c8';
 const CK=(c,on)=>`<svg class="tk-ck" viewBox="0 0 12 16" aria-hidden="true"><path d="M1.6 8.6l3.1 3.3L10.6 4" fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
 const due=x=>{if(x.repeat==='weekly'&&x.wd!=null&&x.wd!==''){const d=new Date(TD()+'T12:00');d.setDate(d.getDate()+((+x.wd-d.getDay()+7)%7));return DK(d)}return x.date||''};
 const forDate=d=>RD('tasks',[]).map((x,i)=>({x,i})).filter(o=>o.x&&o.x.text&&due(o.x)===d);
 window.famTaskCK=CK;window.famTasksOn=forDate;
 /* 예전에 캘린더 일정으로 저장된 할 일 → 할 일 목록으로 옮기기 */
 const migrate=()=>{try{const L=RD('calendarEntries',[]);if(L.some(e=>e&&e.type==='task')){const T=RD('tasks',[]);const keep=L.filter(e=>{if(!e||e.type!=='task')return true;const rp=['daily','weekly','monthly'].includes(e.repeat)?e.repeat:'none';T.push({text:e.text||'',done:false,date:e.date||TD(),repeat:rp,...(rp==='weekly'?{wd:new Date((e.date||TD())+'T12:00').getDay()}:{}),color:e.color||'',location:e.location||''});return false});SV('tasks',T);SV('calendarEntries',keep);try{renderMonthPage()}catch(_){}try{window.renderHomeTasks&&renderHomeTasks()}catch(_){}try{window.renderTasks&&renderTasks()}catch(_){}}}catch(_){}};
 migrate();window.addEventListener('family-data-changed',e=>{if(e.detail&&e.detail.key==='family_calendarEntries')setTimeout(migrate,300)});setInterval(migrate,20000);
 /* 상세보기 줄 */
 window.famTaskLine=d=>{const L=forDate(d);if(!L.length)return '';return `<div class="cd-clothes cd-task" data-go-tasks>${CK('#9b84c8',0)} <b>할 일</b> ${L.map(o=>`<span class="cdt-i${o.x.done?' dn':''}">${CK(col(o.x),!!o.x.done)}${E(o.x.text)}${Array.isArray(o.x.items)&&o.x.items.length?` <small>${o.x.items.filter(y=>y.d).length}/${o.x.items.length}</small>`:''}</span>`).join('')}</div>`};
 document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('[data-go-tasks]')){try{show('tasks')}catch(_){}}});
 /* 월 달력 칸 */
 const paint=()=>{document.querySelectorAll('#monthCalendar [data-page-date]').forEach(c=>{c.querySelectorAll('.cal-task').forEach(x=>x.remove());const L=forDate(c.dataset.pageDate);if(!L.length)return;const h=L.map(o=>`<small class="cal-entry-label calendar-single-entry calendar-timed-entry cal-task${o.x.done?' dn':''}" style="--event-color:transparent"><i aria-hidden="true">${CK(col(o.x),!!o.x.done)}</i><span class="tkt">${E(o.x.text)}</span></small>`).join('');const labs=c.querySelectorAll('.cal-entry-label:not(.cal-task)');const last=labs[labs.length-1];if(last)last.insertAdjacentHTML('afterend',h);else{const anchor=c.querySelector('.cal-lunar')||c.querySelector('b');anchor.insertAdjacentHTML('afterend',h)}});try{famStkFit()}catch(_){}};
 const host=$('monthCalendar');if(host){let q=0;new MutationObserver(()=>{if(q)return;q=1;requestAnimationFrame(()=>{q=0;if(!host.classList.contains('cv-alt'))paint()})}).observe(host,{childList:true})}
 window.famTaskPaint=paint;
 /* 주·일 보기 */
 const addViews=()=>{document.querySelectorAll('#monthCalendar [data-cv-day]').forEach(c=>{c.querySelectorAll('.cv-tk').forEach(x=>x.remove());const L=forDate(c.dataset.cvDay);if(!L.length)return;const es=c.querySelector('.cv-es');if(!es)return;es.querySelector(':scope>em')?.remove();es.insertAdjacentHTML('beforeend',L.map(o=>`<div class="cv-e cv-tk${o.x.done?' dn':''}"><i>${CK(col(o.x),!!o.x.done)}</i><span>${E(o.x.text)}</span></div>`).join(''))});
  const dv=document.querySelector('#monthCalendar .cv-dayv');if(dv){dv.querySelectorAll('.cv-tkc').forEach(x=>x.remove());let d='';try{d=selectedCalendarDate}catch(_){}const L=forDate(d);if(L.length){dv.querySelector('.cv-none')?.remove();dv.insertAdjacentHTML('afterbegin',`<div class="cv-card cv-tkc">${L.map(o=>`<div class="cv-e cv-tk${o.x.done?' dn':''}"><i>${CK(col(o.x),!!o.x.done)}</i><span>${E(o.x.text)}</span></div>`).join('')}</div>`)}}};
 if(host){let q2=0;new MutationObserver(()=>{if(q2)return;q2=1;requestAnimationFrame(()=>{q2=0;if(host.classList.contains('cv-alt'))addViews()})}).observe(host,{childList:true})}
 /* 일정 추가 창에서 '할 일'로 저장 */
 document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#saveCalendarEntry');if(!b)return;const ty=$('calendarEntryType');if(!ty||ty.value!=='task')return;e.preventDefault();e.stopImmediatePropagation();
  const text=($('calendarEntryText').value||'').trim();if(!text){try{toast('할 일을 입력해 주세요')}catch(_){}return}
  let d='';try{d=$('calendarEntryStartDate').value||selectedCalendarDate||TD()}catch(_){d=TD()}const rp0=$('calendarRepeat').value,rp=['daily','weekly','monthly'].includes(rp0)?rp0:'none';
  const T=RD('tasks',[]);const its=window.__calChk?__calChk.get():[];T.push({text,done:false,date:d,repeat:rp,...(rp==='weekly'?{wd:new Date(d+'T12:00').getDay()}:{}),color:$('calendarEntryColor').value||'',location:($('calendarEntryLocation').value||'').trim(),...(its.length?{items:its}:{})});SV('tasks',T);window.__calChk&&__calChk.clear();
  try{editingCalendarEntry=null}catch(_){}try{window.closeEntryModal&&closeEntryModal()}catch(_){}ty.value='event';
  try{renderMonthPage()}catch(_){}try{showDateDetailsPage(d)}catch(_){}try{window.renderHomeTasks&&renderHomeTasks()}catch(_){}try{window.renderTasks&&renderTasks()}catch(_){}try{toast('할 일에 넣었어요')}catch(_){}},true);
})();