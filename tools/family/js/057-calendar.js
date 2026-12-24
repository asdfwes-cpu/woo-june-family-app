
(()=>{
 const $=id=>document.getElementById(id);
 const setCalendarColorPreview=()=>{
   const input=$('calendarEntryColor'),picker=$('calendarEntryColorPicker');
   if(!input)return;
   let c=(input.value||picker?.value||'#829FB8').trim();
   if(!/^#[0-9a-fA-F]{6}$/.test(c))c=picker?.value||'#829FB8';
   input.style.setProperty('--calendar-selected-color',c);
   input.style.borderColor=c;
   input.style.boxShadow=`0 0 0 2px ${c}33`;
   if(picker && picker.value.toLowerCase()!==c.toLowerCase())picker.value=c;
   $('calendarColorSwatches')?.querySelectorAll('[data-calendar-color]').forEach(b=>{
     b.classList.toggle('is-current',b.dataset.calendarColor.toLowerCase()===c.toLowerCase());
   });
 };
 ['calendarEntryColor','calendarEntryColorPicker'].forEach(id=>{
   const el=$(id); if(!el||el.dataset.revision5ColorBound)return;
   el.dataset.revision5ColorBound='1';
   el.addEventListener('input',setCalendarColorPreview);
   el.addEventListener('change',setCalendarColorPreview);
 });
 setCalendarColorPreview();

 
 
 // Intercept the public navigation method so all entry paths are covered, not just one shortcut.
 
 
})();
