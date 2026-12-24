
(() => {
  const $ = id => document.getElementById(id);
  // Calendar close is handled on pointer-down, above any date-cell hit targets.
  const modal=$('calendarDayModal'), close=$('calendarModalClose');
  if(modal){modal.style.zIndex='2147483000';modal.style.isolation='isolate';}
  if(close){close.style.position='relative';close.style.zIndex='2147483002';close.style.pointerEvents='auto';close.style.touchAction='manipulation';}

  
  
  

  

  
  
})();
