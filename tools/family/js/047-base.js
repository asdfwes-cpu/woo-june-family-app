
window.FamilySelect=function(sel){
 if(!sel||sel.dataset.fsel)return;sel.dataset.fsel='1';
 const open=()=>{
  /* 팝업 대신: 누른 칸 바로 아래에 목록이 펼쳐지고 그 자리에서 고름 */
  const old=document.querySelector('.fsel-drop');if(old){const same=old._sel===sel;old._close();if(same)return}
  const d=document.createElement('div');d.className='fsel-drop';d._sel=sel;d.setAttribute('role','listbox');
  d.innerHTML=[...sel.options].map((o,i)=>`<button type="button" role="option" data-i="${i}" class="${o.selected?'on':''}">${o.textContent}</button>`).join('');
  document.body.appendChild(d);
  const place=()=>{const r=sel.getBoundingClientRect(),h=d.offsetHeight,vh=innerHeight;d.style.left=r.left+'px';d.style.width=r.width+'px';d.style.top=((r.bottom+6+h>vh&&r.top-6-h>0)?(r.top-6-h):(r.bottom+6))+'px'};
  place();sel.classList.add('fsel-open');
  const out=e=>{if(!d.contains(e.target)&&e.target!==sel)close()};
  const close=()=>{d.remove();sel.classList.remove('fsel-open');document.removeEventListener('pointerdown',out,true);removeEventListener('scroll',place,true);removeEventListener('resize',close)};
  d._close=close;
  setTimeout(()=>document.addEventListener('pointerdown',out,true),0);addEventListener('scroll',place,true);addEventListener('resize',close);
  d.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{sel.selectedIndex=+b.dataset.i;sel.dispatchEvent(new Event('change',{bubbles:true}));sel.dispatchEvent(new Event('input',{bubbles:true}));close()});
 };
 const stop=e=>{e.preventDefault();e.stopPropagation();sel.blur();open()};
 sel.addEventListener('mousedown',stop);sel.addEventListener('touchend',stop,{passive:false});
 sel.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){stop(e)}});
};
['calendarRepeat','calendarVisibility','calendarEntryType'].forEach(id=>FamilySelect(document.getElementById(id)));
