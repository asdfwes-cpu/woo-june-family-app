
(() => {
  const $=id=>document.getElementById(id);
  // Calendar close: capture the actual tap before any nested modal listeners can swallow it.
  const forceCalendarClose=e=>{
    const btn=e.target && e.target.closest ? e.target.closest('#calendarModalClose') : null;
    if(!btn)return;
    e.preventDefault();e.stopPropagation();
    if(typeof window.closeCalendarDayPopup==='function')window.closeCalendarDayPopup();
    else {const modal=$('calendarDayModal');if(modal){modal.style.display='none';modal.style.pointerEvents='none';modal.classList.add('hidden');}}
  };
  document.addEventListener('pointerup',forceCalendarClose,true);
  document.addEventListener('click',forceCalendarClose,true);
  
  // Keep one clean board render; avoid smooth-scroll and repeated full-board redraws on entry.
  
  
  // If an emoji is already on the canvas, block selecting/adding it again.
  
})();
