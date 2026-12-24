
(()=>{let sx=0,sy=0,card=null;
 document.addEventListener('pointerdown',e=>{card=e.target.closest('.family-date-card,.family-month-card');if(card){sx=e.clientX;sy=e.clientY}},true);
 document.addEventListener('pointerup',e=>{if(!card)return;const dx=e.clientX-sx,dy=e.clientY-sy,c=card;card=null;if(Math.abs(dx)<40||Math.abs(dx)<Math.abs(dy)*1.5)return;
  const date=c.classList.contains('family-date-card');const b=c.querySelector(dx<0?(date?'[data-next]':'[data-yf]'):(date?'[data-prev]':'[data-yb]'));if(b)b.click()},true);
})();
