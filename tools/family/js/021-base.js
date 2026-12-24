
window.famPick=input=>{input.removeAttribute('capture');input.accept='image/*';input.click()};
window.FamilyPhotos={attach(input,{preview,max=5,square=false}={}){
 const cap=()=>typeof max==='function'?max():max;let list=[];
 input.multiple=true;input.accept='image/*';input.style.display='none';
 const btn=document.createElement('button');btn.type='button';btn.className='fp-btn';
 const thumbs=preview||document.createElement('div');thumbs.classList.add('fp-thumbs');
 input.after(btn);btn.after(thumbs);
 const compress=file=>new Promise(res=>{if(!file||!file.type.startsWith('image/'))return res('');const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas');if(square){const m=Math.min(im.width,im.height),S=Math.min(720,m);c.width=S;c.height=S;c.getContext('2d').drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,S,S)}else{const k=Math.min(1,1000/Math.max(im.width,im.height));c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height)}res(c.toDataURL('image/jpeg',.74))};im.onerror=()=>res('');im.src=r.result};r.onerror=()=>res('');r.readAsDataURL(file)});
 function render(){
  const room=cap();if(list.length>room)list=list.slice(0,Math.max(0,room));
  btn.innerHTML=`<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#8b6fc9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg> 사진 올리기 (${list.length}/${Math.max(room,list.length)})`;
  thumbs.innerHTML=list.map((u,i)=>`<span class="fp-th"><img src="${u}" alt="사진 ${i+1}"><button type="button" data-fp="${i}" aria-label="사진 삭제">×</button></span>`).join('');
 }
 thumbs.addEventListener('click',e=>{const b=e.target.closest('[data-fp]');if(b){list.splice(+b.dataset.fp,1);render()}});
 btn.onclick=()=>{if(list.length>=cap()){alert(`사진은 한 글에 최대 5장까지 올릴 수 있어요.`);return}famPick(input)};
 input.addEventListener('change',async()=>{const files=[...input.files];input.value='';for(const f of files){if(list.length>=cap()){alert('사진은 한 글에 최대 5장까지 올릴 수 있어요.');break}const d=await compress(f);if(d)list.push(d)}render()});
 render();
 return{get:()=>list.slice(),set(a){list=(a||[]).slice();render()},clear(){list=[];render()},refresh:render,open:()=>btn.click()};
}};
