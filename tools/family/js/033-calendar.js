
(()=>{
 const $=id=>document.getElementById(id);
 const getProfile=()=>{try{return JSON.parse(localStorage.getItem('family_profileSettings')||'{}')}catch(e){return {}}};
  const updateCalendarTitle=()=>{try{renderFamilyNameLabels()}catch(e){}};
  updateCalendarTitle();
 // Keep the page behind either calendar overlay stationary; only the overlay scrolls.
 /* 화면 잠금은 앱 전체가 하나의 카운터·위치를 같이 씀(두 잠금이 겹치면 맨 위로 튀던 문제) */
 const SL=window.__famSL||(window.__famSL={n:0,y:0});
 function lockPage(){if(SL.n++>0)return;SL.y=(document.body.style.position==='fixed'?(-parseInt(document.body.style.top||'0',10)||0):(window.scrollY||window.pageYOffset||0));document.body.dataset.lockScroll='1';document.body.style.position='fixed';document.body.style.top=`-${SL.y}px`;document.body.style.left='0';document.body.style.right='0';document.body.style.width='100%';document.body.style.overflow='hidden';}
 function unlockPage(){if(SL.n<=0){SL.n=0;return}if(--SL.n>0)return;document.body.style.position='';document.body.style.top='';document.body.style.left='';document.body.style.right='';document.body.style.width='';document.body.style.overflow='';delete document.body.dataset.lockScroll;window.scrollTo(0,SL.y);}
 const dayModal=$('calendarDayModal');if(dayModal){const mo=new MutationObserver(()=>{if(dayModal.style.display==='flex'&&!dayModal.dataset.pageLocked){dayModal.dataset.pageLocked='1';lockPage()}else if(dayModal.style.display!=='flex'&&dayModal.dataset.pageLocked){delete dayModal.dataset.pageLocked;unlockPage()}});mo.observe(dayModal,{attributes:true,attributeFilter:['style','class']});dayModal.addEventListener('touchmove',e=>{if(!e.target.closest('#calendarDayModal > div'))e.preventDefault()},{passive:false});}
 const oldOpen=window.openEntryModal;if(typeof oldOpen==='function')window.openEntryModal=function(date){lockPage();oldOpen(date);const f=$('calendarEntryForm');if(f){f.scrollTop=0;f.style.maxHeight='82vh';f.style.overflowY='auto'}const b=$('calendarEntryBackdrop');if(b&&!b.dataset.unlock){b.dataset.unlock='1';const close=()=>{if(b.style.display==='none'){unlockPage();b.dataset.unlock=''}};new MutationObserver(close).observe(b,{attributes:true,attributeFilter:['style']});}};
 const oldClose=window.closeEntryModal;if(typeof oldClose==='function')window.closeEntryModal=function(){oldClose();unlockPage()};
 // New time inputs accept digits only; display the hidden legacy time field for backwards compatibility.
 ['calendarEntryStartTime','calendarEntryEndTime'].forEach(id=>{const el=$(id);if(!el)return;el.addEventListener('input',()=>{el.value=el.value.replace(/\D/g,'').slice(0,4)});el.addEventListener('blur',()=>{if(el.value.length===4){const h=+el.value.slice(0,2),m=+el.value.slice(2);if(h>23||m>59)el.setCustomValidity('올바른 시간을 입력해 주세요.');else el.setCustomValidity('')}else el.setCustomValidity('')})});
 // The butter-yellow plus button opens the native color picker.
 if($('calendarAddButterColor')&&$('calendarEntryColorPicker'))$('calendarAddButterColor').onclick=()=>$('calendarEntryColorPicker').click();
})();
