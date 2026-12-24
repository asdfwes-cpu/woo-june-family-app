
/* ===== 날짜가 바뀌면 화면 새로 고침: 앱을 며칠 켜 둔 채로 다시 열어도 '오늘' 식단·할 일·투약이 지난 날짜로 남지 않게 ===== */
(function(){
 const dk=()=>{try{return window.dayKey?dayKey():new Date().toISOString().slice(0,10)}catch(e){return ''}};let boot=dk();
 const busy=()=>{const a=document.activeElement;return !!(a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName)&&a.value)||!!document.querySelector('.fvc-wrap:not(.news-wrap),.fam-sheet-bg,.family-date-modal')};
 const check=()=>{if(document.visibilityState!=='visible')return;const d=dk();if(d&&boot&&d!==boot&&!busy()){boot=d;location.reload()}};
 document.addEventListener('visibilitychange',check);addEventListener('focus',check);addEventListener('pageshow',check);setInterval(check,60000);
})();
