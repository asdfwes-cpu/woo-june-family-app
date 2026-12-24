
(()=>{
 const $=id=>document.getElementById(id);
 const lavender='#d9c9ee';
 // Day selection uses a capture handler so the selected date and lower detail panel stay in sync.
 const month=$('monthCalendar');
 if(month){
   month.addEventListener('click',e=>{
     const cell=e.target.closest('.cal-cell[data-page-date]');if(!cell)return;
     e.preventDefault();e.stopImmediatePropagation();
     const date=cell.dataset.pageDate;
     try{selectedCalendarDate=date;}catch(_){window.selectedCalendarDate=date;}
     if(typeof window.showDateDetailsPage==='function')window.showDateDetailsPage(date,true);
     if(typeof window.renderMonthPage==='function')window.renderMonthPage();
     const detailDate=$('detailDate');if(detailDate)detailDate.textContent=date;
     /* 같은 날짜를 한 번 더 누르면 바로 일정 등록 (일정 칸을 누른 건 빼고) */
     const again=window.__calLastTap===date;window.__calLastTap=date;
     if(again&&!e.target.closest('[data-entry-index],[data-ci],.cal-ev,.event-chip,.cal-entry')){window.__calLastTap='';setTimeout(()=>{try{selectedCalendarDate=date}catch(_){}const b=$('calendarAddFromDetail');if(b)b.click()},60)}
   },true);
 }
 // Normalize the add-form header to: event/anniversary + shared/private on one row.
 const form=$('calendarEntryForm');
 if(form){
   const heading=form.querySelector('.calendar-entry-heading');
   const visibility=$('calendarVisibility');
   if(heading&&visibility){
     const oldLabel=[...form.querySelectorAll('label')].find(x=>x.textContent.includes('일정 공유 설정'));
     if(oldLabel)oldLabel.remove();
     heading.appendChild(visibility);
     visibility.style.display='block';visibility.style.margin='0';visibility.setAttribute('aria-label','일정 공유 설정');
   }
   // Keep each label immediately above its matching input/textarea.
   const extra=form.querySelector('.calendar-extra-fields');
   if(extra){
     const memoLabel=[...extra.querySelectorAll('label')].find(x=>x.textContent.trim()==='메모');
     const locLabel=[...extra.querySelectorAll('label')].find(x=>x.textContent.trim()==='위치');
     const memo=$('calendarEntryMemo'),loc=$('calendarEntryLocation');
     if(memoLabel&&memo){let box=$('calMemoBox');if(!box){box=document.createElement('div');box.id='calMemoBox';box.className='cal-memo-box'}extra.appendChild(memoLabel);extra.appendChild(box);box.appendChild(memo);const pd=$('calStickerPad');if(pd)box.appendChild(pd);
      if(!memoLabel.querySelector('.cmx')){memoLabel.classList.add('cmx-l');const tb=document.createElement('button');tb.type='button';tb.className='cmx';tb.textContent='펼치기 ▼';memoLabel.appendChild(tb);
       const grow=()=>{if(!box.classList.contains('open'))return;memo.style.height='auto';memo.style.height=(memo.scrollHeight+4)+'px'};
       tb.onclick=e=>{e.preventDefault();e.stopPropagation();const o=box.classList.toggle('open');tb.textContent=o?'접기 ▲':'펼치기 ▼';if(o)grow();else memo.style.height=''};
       memo.addEventListener('input',grow);window.famMemoGrow=grow}
      setTimeout(()=>{try{window.famMemoGrow&&window.famMemoGrow()}catch(e){}},30);}
     if(locLabel&&loc){extra.appendChild(locLabel);extra.appendChild(loc);}
   }
 }

 // Lock the page behind a modal while allowing the modal's own content to scroll.
 const SL=window.__famSL||(window.__famSL={n:0,y:0});
 function lockPage(){
   if(SL.n++>0)return;
   SL.y=(document.body.style.position==='fixed'?(-parseInt(document.body.style.top||'0',10)||0):(window.scrollY||window.pageYOffset||0));
   document.body.dataset.revision10ScrollLock='1';
   document.body.style.position='fixed';document.body.style.top=`-${SL.y}px`;
   document.body.style.left='0';document.body.style.right='0';document.body.style.width='100%';document.body.style.overflow='hidden';
   document.documentElement.style.overscrollBehavior='none';
 }
 function unlockPage(){
   if(SL.n<=0){SL.n=0;return}
   if(--SL.n>0)return;
   document.body.style.position='';document.body.style.top='';document.body.style.left='';document.body.style.right='';document.body.style.width='';document.body.style.overflow='';
   document.documentElement.style.overscrollBehavior='';delete document.body.dataset.revision10ScrollLock;
   window.scrollTo(0,SL.y);
 }
 function keepModalScroll(modal,innerSelector){
   if(!modal||modal.dataset.revision10ScrollBound)return;
   modal.dataset.revision10ScrollBound='1';
   modal.addEventListener('touchmove',e=>{if(!e.target.closest(innerSelector))e.preventDefault()},{passive:false});
   modal.addEventListener('wheel',e=>{if(!e.target.closest(innerSelector))e.preventDefault()},{passive:false});
 }
 const dayModal=$('calendarDayModal');
 if(dayModal){
   keepModalScroll(dayModal,'#calendarModalContent');
   const mo=new MutationObserver(()=>{
     const open=dayModal.style.display==='flex'&&!dayModal.classList.contains('hidden');
     if(open&&!dayModal.dataset.revision10Locked){dayModal.dataset.revision10Locked='1';lockPage();}
     if(!open&&dayModal.dataset.revision10Locked){delete dayModal.dataset.revision10Locked;unlockPage();}
   });mo.observe(dayModal,{attributes:true,attributeFilter:['style','class']});
 }
 // All-day always opens the date-range picker and keeps its controls at the top of the visible popup.
 if($('calendarAllDay'))$('calendarAllDay').onclick=()=>{
   const btn=$('calendarAllDay'),active=btn.dataset.active!=='true';
   btn.dataset.active=String(active);btn.setAttribute('aria-pressed',String(active));btn.classList.toggle('active',active);
   if(active){$('calendarEntryStartTime').value='';$('calendarEntryEndTime').value='';$('calendarEntryTime').value='';if(typeof window.openCalendarRangePicker==='function')window.openCalendarRangePicker();}
   else{$('calendarEntryStartDate').value=(typeof selectedCalendarDate!=='undefined'&&selectedCalendarDate)||$('calendarEntryStartDate').value;$('calendarEntryEndDate').value=$('calendarEntryStartDate').value;}
 };
 // Four digits become HH:MM immediately, then the keyboard closes. End time remains optional.
 ['calendarEntryStartTime','calendarEntryEndTime'].forEach(id=>{
   const el=$(id);if(!el||el.dataset.revision10Time)return;el.dataset.revision10Time='1';
   el.addEventListener('input',()=>{
     const digits=el.value.replace(/\D/g,'').slice(0,4);
     if(digits.length===4){const hh=+digits.slice(0,2),mm=+digits.slice(2);if(hh<=23&&mm<=59){el.value=digits.slice(0,2)+':'+digits.slice(2);el.blur();}else{el.value=digits;}}
     else el.value=digits;
   });
 });
 // The lower calendar records open a full detail dialog with copy/share actions.
 function escapeHtml(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
 function showRecordDetail(item){
   $('calendarScheduleDetail')?.remove();
   const modal=document.createElement('div');modal.id='calendarScheduleDetail';
   modal.style.cssText='position:fixed;inset:0;z-index:100020;background:#30283d88;display:flex;align-items:center;justify-content:center;padding:18px;box-sizing:border-box';
   const time=item.allDay?'하루종일':([item.startTime,item.endTime].filter(Boolean).join(' ~ ')||item.time||'시간 미정');
   const detail=`${item.text||''}\n날짜: ${item.date||''}${item.endDate&&item.endDate!==item.date?' ~ '+item.endDate:''}\n시간: ${time}\n공개: ${item.visibility==='private'?'나만 보기':'일정 공유'}\n위치: ${item.location||'미입력'}\n메모: ${item.memo||'없음'}\n반복: ${{none:'반복 안 함',daily:'매일',weekly:'매주',monthly:'매달',yearly:'매년'}[item.repeat||'none']}`;
   modal.innerHTML=`<div style="width:min(100%,430px);max-height:84vh;overflow:auto;overscroll-behavior:contain;background:#fffdf9;border-radius:20px;padding:18px;box-shadow:0 12px 40px #30283d44"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b style="font-size:18px">일정 자세히 보기</b><button class="tab" id="revision10DetailClose">닫기 ✕</button></div><h3 style="margin:14px 0 8px">${escapeHtml(item.text||'일정')}</h3><div style="white-space:pre-line;line-height:1.8;color:#766d80">${escapeHtml(detail)}</div><div style="display:flex;gap:8px;margin-top:16px"><button class="btn" id="revision10DetailCopy" style="flex:1">일정 복사</button><button class="btn yellowbtn" id="revision10DetailShare" style="flex:1">공유하기</button></div></div>`;
   document.body.appendChild(modal);lockPage();
   const close=()=>{modal.remove();unlockPage();};
   $('revision10DetailClose').onclick=close;modal.addEventListener('click',e=>{if(e.target===modal)close()});
   $('revision10DetailCopy').onclick=async()=>{try{await navigator.clipboard.writeText(detail);alert('일정 내용을 복사했어요.')}catch(e){alert(detail)}};
   $('revision10DetailShare').onclick=async()=>{try{if(navigator.share)await navigator.share({title:item.text||'일정',text:detail});else{await navigator.clipboard.writeText(detail);alert('공유할 내용을 복사했어요.')}}catch(e){if(e.name!=='AbortError')alert('공유할 내용을 복사하지 못했어요.')}};
 }
 function bindRecordDetails(root){if(!root||root.dataset.revision10Details)return;root.dataset.revision10Details='1';root.addEventListener('click',e=>{
   const row=e.target.closest('.calendar-record-row');if(!row||e.target.closest('button'))return;
   const entries=typeof window.read==='function'?window.read('calendarEntries',[]):[];
   const ci=row.dataset.ci,title=(row.querySelector('.cr-title')?.innerText||'').trim();
   const item=(ci!=null&&entries[+ci])||entries.find(x=>x.text&&title===x.text);
   if(row.closest('.cd-edit,.cd-del'))return;
   if(item)showRecordDetail(item);
 });}
 bindRecordDetails($('dateDetailContent'));bindRecordDetails($('calendarModalContent'));
 const proverb=$('todayProverbCard');if(proverb){proverb.querySelector('small')?.remove();const play=()=>{const t=$('todayProverbText')?.textContent||'',m=$('todayProverbMeaning')?.textContent||'';if(typeof window.speak==='function')window.speak(t+'. '+m)};proverb.onclick=play;proverb.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();play();}};}
 // Ensure the daily answer choices have no separate speaker buttons; tapping a card speaks it.
})();
