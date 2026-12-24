
/* 캘린더를 옆으로 밀면 한 달씩 넘어감 (왼쪽으로 밀면 다음 달) */
(()=>{const c=document.getElementById('monthCalendar');if(!c)return;let sx=0,sy=0,ok=false;
 /* 가로로 밀 때 브라우저가 화면을 가져가 버리지 않게(위아래 스크롤만 브라우저가 처리) */
 c.style.touchAction='pan-y';let lx=0,ly=0;
 const fin=()=>{if(!ok)return;ok=false;const dx=lx-sx,dy=ly-sy;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.3){const b=document.getElementById(dx<0?'nextMonth':'prevMonth');if(b)b.click()}};
 c.addEventListener('touchstart',e=>{if(e.touches.length!==1){ok=false;return}const t=e.touches[0];sx=lx=t.clientX;sy=ly=t.clientY;ok=true},{passive:true});
 c.addEventListener('touchmove',e=>{const t=e.touches[0];if(t){lx=t.clientX;ly=t.clientY}},{passive:true});
 c.addEventListener('touchend',e=>{const t=e.changedTouches[0];if(t){lx=t.clientX;ly=t.clientY}fin()},{passive:true});
 c.addEventListener('touchcancel',fin,{passive:true});
})();
