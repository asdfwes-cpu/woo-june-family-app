
(() => {
  const closeCalendar = () => {
    const modal = document.getElementById('calendarDayModal');
    if (!modal || (modal.style.display !== 'flex' && modal.classList.contains('hidden'))) return;
    if (typeof window.closeCalendarDayPopup === 'function') {
      window.closeCalendarDayPopup();
    } else {
      modal.style.display = 'none';
      modal.style.pointerEvents = 'none';
      modal.classList.add('hidden');
    }
  };
  // Handle the tap at pointer-down so the date cell underneath cannot receive it.
  const interceptClose = event => {
    const path = typeof event.composedPath === 'function' ? event.composedPath() : [];
    const button = path.find(node => node && node.id === 'calendarModalClose') ||
      (event.target && event.target.closest ? event.target.closest('#calendarModalClose') : null);
    if (!button) return;
    event.preventDefault();
    event.stopPropagation();
    if (typeof event.stopImmediatePropagation === 'function') event.stopImmediatePropagation();
    closeCalendar();
  };
  document.addEventListener('pointerdown', interceptClose, true);
  document.addEventListener('touchstart', interceptClose, {capture:true, passive:false});
  document.addEventListener('click', interceptClose, true);
})();
