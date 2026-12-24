
(function(){
 const $=id=>document.getElementById(id);
 function openEntryModal(date){
   const form=$('calendarEntryForm'); if(!form)return;
   let backdrop=$('calendarEntryBackdrop');
   if(!backdrop){backdrop=document.createElement('div');backdrop.id='calendarEntryBackdrop';backdrop.className='calendar-entry-backdrop';document.body.appendChild(backdrop);backdrop.addEventListener('click',closeEntryModal);}
   if(date){$('calendarEntryStartDate').value=date;$('calendarEntryEndDate').value=date;}
   form.classList.remove('hidden');form.classList.add('calendar-entry-modal-form');
   document.body.appendChild(form);backdrop.style.display='block';
   // Intentionally do not focus an input or open the keyboard.
   form.scrollTop=0;
 }
 function closeEntryModal(){
   const form=$('calendarEntryForm'),backdrop=$('calendarEntryBackdrop');
   if(form){form.classList.add('hidden');form.classList.remove('calendar-entry-modal-form');}
   if(backdrop)backdrop.style.display='none';
 }
 window.closeEntryModal=closeEntryModal;
 window.openEntryModal=openEntryModal;
 if($('calendarAddFromDetail'))$('calendarAddFromDetail').onclick=()=>{
   const date=(typeof selectedCalendarDate!=='undefined'&&selectedCalendarDate)||new Date().toISOString().slice(0,10);
   editingCalendarEntry=null;setCalSticker('');
   $('calendarEntryType').value='event';$('calendarEntryText').value='';$('calendarEntryMemo').value='';$('calendarEntryLocation').value='';
   $('calendarVisibility').value='shared';$('calendarEntryTime').value='';
   $('calendarEntryStartDate').value=date;$('calendarEntryEndDate').value=date;
   $('calendarEntryColor').value='#829FB8';$('calendarEntryColorPicker').value='#829FB8';
   $('calendarRepeat').value='none';$('calendarRepeatEnd').value='';
   $('calendarAllDay').dataset.active='false';$('calendarAllDay').setAttribute('aria-pressed','false');$('calendarAllDay').classList.remove('active');$('calendarEntryTime').disabled=false;
   $('saveCalendarEntry').textContent='저장';openEntryModal(date);
 };
 if($('cancelCalendarEntry')){
   $('cancelCalendarEntry').addEventListener('click',closeEntryModal);
 }
 if($('saveCalendarEntry')){
   $('saveCalendarEntry').addEventListener('click',()=>{setTimeout(()=>{if($('calendarEntryForm').classList.contains('hidden'))closeEntryModal();},0)});
 }
 // Editing also opens the dedicated modal and leaves the keyboard closed.
 const originalEdit=window.editCalendarEntry;
 if(typeof originalEdit==='function'){
   window.editCalendarEntry=function(source,index,date){
     originalEdit(source,index,date);
     openEntryModal();
   };
 }
 // Calendar popup's own add button opens the same separate entry window.
 const dayModal=$('calendarDayModal');
 if(dayModal)dayModal.addEventListener('click',e=>{
   const btn=e.target.closest('button');
   if(!btn||!String(btn.textContent||'').includes('일정 추가'))return;
   e.preventDefault();e.stopPropagation();
   const date=(typeof selectedCalendarDate!=='undefined'&&selectedCalendarDate)||new Date().toISOString().slice(0,10);
   editingCalendarEntry=null;setCalSticker('');
   $('calendarEntryType').value='event';$('calendarEntryText').value='';$('calendarEntryMemo').value='';$('calendarEntryLocation').value='';
   $('calendarVisibility').value='shared';$('calendarEntryTime').value='';
   $('calendarEntryStartDate').value=date;$('calendarEntryEndDate').value=date;
   $('calendarEntryColor').value='#829FB8';$('calendarEntryColorPicker').value='#829FB8';
   $('calendarRepeat').value='none';$('calendarRepeatEnd').value='';
   $('calendarAllDay').dataset.active='false';$('calendarAllDay').setAttribute('aria-pressed','false');$('calendarAllDay').classList.remove('active');$('calendarEntryTime').disabled=false;
   $('saveCalendarEntry').textContent='저장';openEntryModal(date);
 },true);
 // Ensure calendar type selector is compact and aligned to the right.
 const type=$('calendarEntryType');if(type&&type.parentElement){type.parentElement.classList.add('calendar-entry-heading');}
 // Family calendar title follows the saved family name.
  try{renderFamilyNameLabels()}catch(e){}
 if($('openMenstrualPage'))$('openMenstrualPage').onclick=()=>{
   const now=new Date(),digits=now.getFullYear()+String(now.getMonth()+1).padStart(2,'0')+String(now.getDate()).padStart(2,'0');
   if($('menstrualStartText')&&!$('menstrualStartText').value)$('menstrualStartText').value=digits;
   if(typeof window.renderMenstrualSummary==='function')window.renderMenstrualSummary();
   if(typeof window.show==='function')window.show('menstrual');
 };
 // Numeric date parser for menstrual period fields; supports YYYYMMDD and separators.
 function dateValue(id){
   const el=$(id);if(!el)return '';
   let raw=String(el.value||'').trim().replace(/\D/g,'');
   if(raw.length!==8)return '';
   const y=+raw.slice(0,4),m=+raw.slice(4,6),d=+raw.slice(6,8),dt=new Date(y,m-1,d);
   if(dt.getFullYear()!==y||dt.getMonth()!==m-1||dt.getDate()!==d)return '';
   return y+'-'+String(m).padStart(2,'0')+'-'+String(d).padStart(2,'0');
 }
 ['menstrualStartText','menstrualEndText'].forEach(id=>{
   const el=$(id);if(el)el.addEventListener('input',()=>{el.value=el.value.replace(/\D/g,'').slice(0,8)});
 });
 if($('menstrualStartToday'))$('menstrualStartToday').onclick=()=>{
   if($('menstrualStartText'))$('menstrualStartText').value=new Date().getFullYear()+String(new Date().getMonth()+1).padStart(2,'0')+String(new Date().getDate()).padStart(2,'0');
   const d=dateValue('menstrualStartText');if(d&&typeof window.recordPeriodStart==='function')window.recordPeriodStart(d);
 };
 if($('menstrualSaveStart'))$('menstrualSaveStart').onclick=()=>{
   const d=dateValue('menstrualStartText');if(!d){alert('시작일을 YYYYMMDD 숫자 8자리로 입력해 주세요.');return;}
   if(typeof window.recordPeriodStart==='function')window.recordPeriodStart(d);
 };
 if($('menstrualSaveEnd'))$('menstrualSaveEnd').onclick=()=>{
   const raw=$('menstrualEndText').value.trim();if(!raw)return;
   const d=dateValue('menstrualEndText');if(!d){alert('종료일을 YYYYMMDD 숫자 8자리로 입력해 주세요.');return;}
   if(typeof window.recordPeriodEnd==='function')window.recordPeriodEnd(d);
 };
 // Keep the 6 swatches: first two recent-use colors; last four are fixed theme colors.
 if(typeof window.renderCalendarRecentColors==='function')window.renderCalendarRecentColors();
})();
