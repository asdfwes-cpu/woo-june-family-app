
(()=>{
 function sheet(sel,title){
  const bg=document.createElement('div');bg.className='fam-sheet-bg';
  const box=document.createElement('div');box.className='fam-sheet';
  box.innerHTML=`<h4>${title}</h4>`+[...sel.options].map(o=>`<button type="button" data-v="${o.value}" class="${o.value===sel.value?'on':''}"><i></i>${o.textContent}</button>`).join('');
  bg.appendChild(box);document.body.appendChild(bg);
  bg.onclick=e=>{if(e.target===bg){bg.remove();return}const b=e.target.closest('[data-v]');if(!b)return;sel.value=b.dataset.v;sel.dispatchEvent(new Event('change',{bubbles:true}));bg.remove()};
 }
 function wire(id,title){
  const sel=document.getElementById(id);if(!sel||sel.dataset.fs)return;sel.dataset.fs='1';
  const t=document.createElement('button');t.type='button';t.className='fam-sel';
  sel.style.display='none';sel.insertAdjacentElement('afterend',t);
  const sync=()=>{const o=sel.options[sel.selectedIndex];const s=o?o.textContent:'';if(t.textContent!==s)t.textContent=s};
  t.onclick=()=>sheet(sel,title);sel.addEventListener('change',sync);setInterval(sync,300);sync();
 }
 const go=()=>{wire('calendarRepeat','반복');wire('taskRepeat','반복')};
 go();window.addEventListener('load',go);
})();
