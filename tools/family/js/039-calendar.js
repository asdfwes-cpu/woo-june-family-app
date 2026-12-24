
(()=>{
 const $=id=>document.getElementById(id);
 
 // Close the calendar search field when the user taps blank calendar space.
 const searchInput=$('calendarSearchInput'),searchRow=$('calendarSearchRow'),searchClear=$('calendarSearchClear');
 function closeCalendarSearch(){
   if(!searchInput||searchInput.classList.contains('hidden'))return;
   searchInput.value='';
   searchInput.classList.add('hidden');
   searchRow?.classList.add('hidden');
   searchClear?.classList.add('hidden');
   if(typeof renderMonthPage==='function')renderMonthPage();
 }
 document.addEventListener('click',e=>{
   if(!searchInput||searchInput.classList.contains('hidden'))return;
   if(e.target.closest('#calendarSearchToggle')||e.target.closest('#calendarSearchInput'))return;
   if(e.target.closest('#calendarSearchClear')){closeCalendarSearch();return}
   if(e.target.closest('#calendarNavigation')||e.target.closest('#calendarSearchRow'))return;
   if(e.target.closest('#monthCalendar')){closeCalendarSearch();return}
 },true);
})();
