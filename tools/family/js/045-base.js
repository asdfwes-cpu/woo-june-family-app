
window.FamilyPrompt=function({title,value='',placeholder='',onOk}){
 document.querySelector('.family-voice-sheet')?.remove();
 const w=document.createElement('div');w.className='family-voice-sheet';
 w.innerHTML=`<div class="fvs-card" role="dialog" aria-label="${title}"><div class="fvs-head">${title}</div><input id="fpInput" maxlength="80" placeholder="${placeholder}"><div class="fvs-act fvs-act-right"><button type="button" id="fpCancel">취소</button><button type="button" id="fpOk" class="pri">저장</button></div></div>`;
 document.body.appendChild(w);const i=w.querySelector('#fpInput');i.value=value;
 const close=()=>w.remove(),ok=()=>{close();onOk(i.value)};
 w.onclick=e=>{if(e.target===w)close()};w.querySelector('#fpCancel').onclick=close;w.querySelector('#fpOk').onclick=ok;
 i.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();ok()}});setTimeout(()=>{i.focus();i.select()},50);
};
