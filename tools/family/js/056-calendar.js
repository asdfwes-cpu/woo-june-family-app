
(()=>{
 const $=id=>document.getElementById(id);
  /* family title sync moved to renderFamilyNameLabels() (no observer loop) */

 // Month/year chooser: compact app-themed modal instead of oversized native selectors.
 const label=$('monthLabel');
  function openYearMonthPicker(){
    const base=(typeof shownPageMonth!=='undefined'?shownPageMonth:new Date());
    FamilyPickers.month({title:'날짜 이동',value:base.getFullYear()+'-'+String(base.getMonth()+1).padStart(2,'0'),goLabel:'이 달로 이동',onPick:(y,m)=>{shownPageMonth=new Date(y,m,1);selectedCalendarDate=`${y}-${String(m+1).padStart(2,'0')}-01`;renderMonthPage();showDateDetailsPage(selectedCalendarDate);}});
  }
 if(label&&!label.dataset.compactPicker){label.dataset.compactPicker='1';label.style.cursor='pointer';label.addEventListener('click',e=>{e.stopImmediatePropagation();openYearMonthPicker()},true);}

 // Make the arrows deterministic, and always restore the actual current month/date with Today.
 const prev=$('prevMonth'),next=$('nextMonth'),today=$('todayMonth');
 if(today&&!today.dataset.finalToday){today.dataset.finalToday='1';today.addEventListener('click',e=>{e.stopImmediatePropagation();shownPageMonth=new Date();selectedCalendarDate=dayKey();renderMonthPage();showDateDetailsPage(selectedCalendarDate,true)},true)}

 // Search toggle opens; tapping elsewhere closes it and clears the filter.
 const toggle=$('calendarSearchToggle'),input=$('calendarSearchInput'),clear=$('calendarSearchClear'),row=$('calendarSearchRow');
 if(toggle&&!toggle.dataset.finalSearch){toggle.dataset.finalSearch='1';toggle.addEventListener('click',e=>{e.stopImmediatePropagation();if(!input)return;if(!input.classList.contains('hidden')){input.value='';input.classList.add('hidden');row?.classList.add('hidden');clear?.classList.add('hidden');input.blur();renderMonthPage();return}input.classList.remove('hidden');row?.classList.remove('hidden');clear?.classList.remove('hidden');input.focus()},true)}
 if(input&&!input.dataset.finalSearch){input.dataset.finalSearch='1';input.addEventListener('input',()=>renderMonthPage())}
 if(clear&&!clear.dataset.finalSearch){clear.dataset.finalSearch='1';clear.addEventListener('click',()=>{input.value='';input.classList.add('hidden');clear.classList.add('hidden');renderMonthPage()})}
 document.addEventListener('click',e=>{
   if(!e.target.closest('#calendarNavigation')&&!e.target.closest('#calendarSearchRow')&&!e.target.closest('#calendarSearchToggle')){
     if(input&&!input.classList.contains('hidden')){input.value='';input.classList.add('hidden');clear?.classList.add('hidden');renderMonthPage()}
   }
 });

 // Recurring event deletion offers occurrence-only exclusion or full-series deletion.
 document.addEventListener('click',e=>{
   const btn=e.target.closest('[data-calendar-delete]');if(!btn)return;
   const source=btn.dataset.calendarDelete,index=Number(btn.dataset.calendarIndex),date=btn.dataset.calendarDate;
   if(source!=='calendarEntries')return;
   const entries=read('calendarEntries',[]),item=entries[index];if(!item||!item.repeat||item.repeat==='none')return;
   e.preventDefault();e.stopImmediatePropagation();
   $('recurringDeleteChoice')?.remove();
   const modal=document.createElement('div');modal.id='recurringDeleteChoice';modal.style.cssText='position:fixed;inset:0;z-index:300500;background:#34283f88;display:flex;align-items:center;justify-content:center;padding:18px';
   modal.innerHTML=`<div style="width:min(330px,100%);background:#fffafd;border-radius:18px;padding:18px;box-shadow:0 12px 35px #30283d33;text-align:center"><b style="font-size:16px">반복 일정 삭제</b><p style="font-size:13px;color:#81778f">어떻게 삭제할까요?</p><div style="display:grid;gap:8px"><button id="deleteThisOccurrence" class="btn" style="background:linear-gradient(135deg,#f9f5fe,#ece2f9);color:#5d4a78">이번 일정만 삭제</button><button id="deleteWholeSeries" class="btn" style="background:#f2d6e3;color:#704b61">전체 일정 삭제</button><button id="cancelRecurringDelete" class="tab">취소</button></div></div>`;
   document.body.appendChild(modal);const close=()=>modal.remove();modal.querySelector('#cancelRecurringDelete').onclick=close;modal.addEventListener('click',ev=>{if(ev.target===modal)close()});
   modal.querySelector('#deleteThisOccurrence').onclick=()=>{const fresh=read('calendarEntries',[]),it=fresh[index];if(it){it.excludedDates=Array.isArray(it.excludedDates)?it.excludedDates:[];if(!it.excludedDates.includes(date))it.excludedDates.push(date);save('calendarEntries',fresh)}close();renderMonthPage();showDateDetailsPage(date,true)};
   modal.querySelector('#deleteWholeSeries').onclick=()=>{const fresh=read('calendarEntries',[]);fresh.splice(index,1);save('calendarEntries',fresh);close();renderMonthPage();showDateDetailsPage(date,true)};
 },true);
})();
