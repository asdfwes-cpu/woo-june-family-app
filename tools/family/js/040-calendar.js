
(()=>{
 const $=id=>document.getElementById(id);let last=0,chosen='';
 const ok=c=>/^#[0-9a-fA-F]{6}$/.test(c||'');
 function syncFirst(c){const b=document.querySelector('#calendarColorSwatches [data-calendar-color]');if(b){b.dataset.calendarColor=c;b.style.background=c}}
 function setColor(c){
  c=String(c).toUpperCase();if(!ok(c))return;chosen=c;
  const inp=$('calendarEntryColor'),pk=$('calendarEntryColorPicker');
  if(pk&&pk.value.toUpperCase()!==c)pk.value=c;
  if(inp){inp.value=c;inp.style.setProperty('--calendar-selected-color',c);inp.style.borderColor=c;inp.dispatchEvent(new Event('input',{bubbles:true}))}
  syncFirst(c);
  document.querySelectorAll('#calendarColorSwatches [data-calendar-color]').forEach((b,i)=>{const cur=i===0;b.classList.toggle('is-current',cur);b.style.borderColor=cur?'#594765':'transparent'});
 }
 const h=e=>{
  const b=e.target&&e.target.closest?e.target.closest('#calendarColorSwatches [data-calendar-color]'):null;if(!b)return;
  const now=Date.now();if(e.type==='click'&&now-last<600)return;if(e.type==='pointerup')last=now;
  setColor(b.dataset.calendarColor);
 };
 document.addEventListener('pointerup',h,true);document.addEventListener('click',h,true);window.famCalSetColor=setColor;
 /* 창을 새로 열 때: 앞에서 고른 색은 잊고, 칸에 적힌 색으로 미리보기만 맞춘다 */window.famCalColorFresh=()=>{chosen='';const i=$('calendarEntryColor');if(i){i.dispatchEvent(new Event('input',{bubbles:true}));const c=i.value.toUpperCase();document.querySelectorAll('#calendarColorSwatches [data-calendar-color]').forEach(b=>{b.style.borderColor=b.dataset.calendarColor.toUpperCase()===c?'#594765':'transparent'})}};
 const pk=$('calendarEntryColorPicker');
 if(pk){['input','change'].forEach(t=>pk.addEventListener(t,()=>setColor(pk.value)))}
 const inp=$('calendarEntryColor');
 if(inp)inp.addEventListener('input',e=>{if(e.isTrusted){const v=inp.value.trim();chosen=ok(v)?v.toUpperCase():''}});
 document.addEventListener('click',e=>{
  if(e.target&&e.target.closest&&e.target.closest('#saveCalendarEntry')&&ok(chosen)&&inp)inp.value=chosen;
 },true);
 const form=$('calendarEntryForm');
 if(form&&'MutationObserver'in window)new MutationObserver(()=>{if(form.classList.contains('hidden'))chosen=''}).observe(form,{attributes:true,attributeFilter:['class']});
})();
