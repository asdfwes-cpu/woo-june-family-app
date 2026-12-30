(()=>{const f=document.getElementById('calendarEntryForm'),ty=document.getElementById('calendarEntryType');if(!f||!ty)return;
 const mark=()=>{const loc=document.getElementById('calendarEntryLocation');const keepIds=['calendarEntryText','calendarColorSwatches','calendarEntryLocation','calendarRepeat','saveCalendarEntry','calRepBox'];
  [...f.children].forEach(c=>{if(c.classList.contains('calendar-entry-heading'))return;const keep=keepIds.some(id=>c.id===id||c.querySelector('#'+id))||c.classList.contains('fam-sel')||(c.tagName==='LABEL'&&/반복/.test(c.textContent));if(!keep)c.classList.add('tm-x');else c.classList.remove('tm-x')});
  const cm=document.getElementById('calColorMine');cm&&cm.classList.add('tm-x');
  const ex=f.querySelector('.calendar-extra-fields');if(ex&&loc){[...ex.querySelectorAll(':scope > *')].forEach(c=>{const keep=c===loc||c.contains(loc)||(c.tagName==='LABEL'&&/위치/.test(c.textContent))||(c.nextElementSibling===loc&&c.tagName==='LABEL');c.classList.toggle('tm-x',!keep)})}};
 const apply=()=>{const on=ty.value==='task';if(on)mark();f.classList.toggle('task-mode',on);const t=document.getElementById('calendarEntryText');if(t)t.placeholder=on?'할 일 입력':'제목 입력'};
 ty.addEventListener('change',apply);new MutationObserver(()=>{if(!f.classList.contains('hidden'))setTimeout(apply,30)}).observe(f,{attributes:true,attributeFilter:['class']});
 setTimeout(()=>{try{window.renderHomeTasks&&window.renderHomeTasks()}catch(_){}},500);
 document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#saveCalendarEntry'))setTimeout(()=>{try{window.renderHomeTasks&&window.renderHomeTasks()}catch(_){}},300)});
})();
/* 일정 입력 창: 맨 위 날짜, 여러 날 일정의 '이날에만 기록', 하루종일을 누르면 날짜+시각 칸 */
(()=>{const $=id=>document.getElementById(id),f=$('calendarEntryForm');if(!f||!$('calendarAllDay'))return;
 const F={s:'calendarEntryStartTime',e:'calendarEntryEndTime',m:'calendarEntryMemo',l:'calendarEntryLocation'},get=()=>Object.fromEntries(Object.entries(F).map(([k,id])=>[k,$(id).value])),put=o=>Object.entries(F).forEach(([k,id])=>{$(id).value=o[k]||''}),raw=v=>String(v||'').replace(':','');
 const cls=(c,on)=>{if(f.classList.contains(c)!==!!on)f.classList.toggle(c,!!on)}; /* 같은 값이면 건드리지 않는다: 클래스를 지켜보는 감시가 서로 부르지 않게 */
 let D=null; /* {i,d,on,day,all}: 이날 값과 전체 값을 따로 들고 있다가 칩을 누르면 바꿔 끼운다 */
 const ed=()=>{try{return editingCalendarEntry}catch(e){return null}},sel=()=>{try{return selectedCalendarDate||''}catch(e){return ''}},kd=d=>d?`${+d.slice(5,7)}월 ${+d.slice(8)}일`:'날짜';
 function ensure(){const r=f.querySelector('.ci-formrow');if(r&&!$('cfDate')){r.insertAdjacentHTML('afterbegin','<span class="cf-dl"><b id="cfDate"></b><button type="button" class="tl-ut" id="cfDay" hidden>이날에만 기록</button></span>')}
  const ad=$('calendarAllDay'),row=ad.parentElement;if(!row.classList.contains('cf-time')){row.classList.add('cf-time');const lb=row.previousElementSibling;if(lb&&lb.tagName==='LABEL')lb.id='cfTimeL';row.insertAdjacentHTML('beforebegin','<div class="row cf-dates"><button type="button" class="field cf-db" id="cfS"></button><span>~</span><button type="button" class="field cf-db" id="cfE"></button></div>')}}
 function sync(){if(f.classList.contains('hidden')){D=null;cls('cf-day',0);cls('cf-period',0);$('calendarEntryText').readOnly=false;return}ensure();
  const i=ed(),d=i!==null?sel():$('calendarEntryStartDate').value||sel(),x=i!==null?(read('calendarEntries',[])||[])[i]:null,multi=!!(x&&famMultiDay(x,d)),per=$('calendarAllDay').dataset.active==='true';
  if(D&&(D.i!==i||D.d!==d||!multi))D=null;
  if(multi&&!D){const o=famDayRec(x,d)||{};D={i,d,on:false,had:!!famDayRec(x,d),day:{s:raw(o.s),e:raw(o.e),m:o.m||'',l:o.l||''},all:null}}
  const on=!!(D&&D.on);if($('cfDate')){$('cfDate').textContent=d;$('cfDay').hidden=!multi;$('cfDay').classList.toggle('on',on);$('cfDay').setAttribute('aria-pressed',on)}
  cls('cf-day',on);cls('cf-period',per);$('calendarEntryText').readOnly=on;
  const h=f.querySelector('.calendar-entry-heading > b');if(h)h.textContent=i!==null?'기록 수정':'새 기록 추가';
  if($('cfTimeL'))$('cfTimeL').textContent=per?'날짜 및 시간':'시간';if($('cfS')){$('cfS').textContent=kd($('calendarEntryStartDate').value);$('cfE').textContent=kd($('calendarEntryEndDate').value||$('calendarEntryStartDate').value)}
  $(F.m).placeholder=on?`${+d.slice(8)}일에만 남기는 내용`:''}
 const flip=()=>{if(!D)return;if(D.on){D.day=get();put(D.all);D.on=false}else{D.all=get();put(D.day);D.on=true}};
 /* '이날에만 기록'이 눌린 동안: 창은 그대로, 제목·날짜는 모든 날이 함께 쓰는 값이라 안내만. 하루종일은 이날 시각만 비운다 */
 document.addEventListener('click',e=>{if(!(D&&D.on))return;const t=e.target.closest&&e.target.closest('#calendarEntryText,#cfS,#cfE,#calOcrBtn,#calSmsBtn,#calendarAllDay');if(!t||!f.contains(t))return;e.preventDefault();e.stopImmediatePropagation();if(t.id==='calendarAllDay'){$(F.s).value='';$(F.e).value='';return}toast('제목과 날짜는 모든 날에 같이 쓰여요. ‘이날에만 기록’을 한 번 더 누르면 고칠 수 있어요')},true);
 document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('#cfDay,#cfS,#cfE,#saveCalendarEntry');
  if(t&&t.id==='cfDay'){flip();sync();return}
  if(t&&(t.id==='cfS'||t.id==='cfE')){openCalendarRangePicker();return}
  if(t&&D&&(D.on||D.all)){/* 이날 값을 먼저 저장하고 전체 값으로 되돌린 뒤 원래 저장으로 넘긴다 */
   const v=D.on?get():D.day,tm=s=>{const r=String(s||'').replace(/\D/g,'');return !r?'':/^([01]\d|2[0-3])[0-5]\d$/.test(r)?r.slice(0,2)+':'+r.slice(2):null},s=tm(v.s),en=tm(v.e);
   if(s===null||en===null){e.preventDefault();e.stopImmediatePropagation();if(!D.on){flip();sync()}toast('시간은 숫자 4자리로 적어 주세요. 예: 1430');return}
   const L=read('calendarEntries',[]),x=L[D.i];if(x){const o={m:String(v.m||'').trim(),s,e:en,l:String(v.l||'').trim()},Y={...(x.days||{})};if(o.m||o.s||o.e||o.l)Y[D.d]=o;else delete Y[D.d];if(Object.keys(Y).length)x.days=Y;else delete x.days;save('calendarEntries',L)}
   if(D.on){put(D.all);D.on=false}D.all=null}
 },true);
 if($('calendarAddFromDetail'))$('calendarAddFromDetail').addEventListener('click',()=>setTimeout(()=>{try{famCalColorFresh()}catch(_){}},0));
 document.addEventListener('click',()=>setTimeout(()=>{if(!f.classList.contains('hidden'))sync()},0));
 ['calendarEntryStartDate','calendarEntryEndDate'].forEach(id=>$(id).addEventListener('change',()=>setTimeout(sync,0)));
 new MutationObserver(()=>setTimeout(sync,0)).observe(f,{attributes:true,attributeFilter:['class']});
 /* 그날 적은 내용이 있으면 '이날에만 기록'이 눌린 채로 연다 */window.famDayOn=()=>{sync();if(D&&D.had&&!D.on){flip();sync()}};
 const _e=window.editCalendarEntry;if(typeof _e==='function')editCalendarEntry=window.editCalendarEntry=function(){D=null;const r=_e.apply(this,arguments);try{famCalColorFresh()}catch(_){}sync();return r};
})();
