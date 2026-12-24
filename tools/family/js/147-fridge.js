
(()=>{
 const K=[['meals','식단표','t_meals'],['shopping','장보기','t_shopping'],['fridge','냉장고','t_fridge']];
 const KEY='famKitTab';
 const hid=()=>{try{return (window.familyProfile&&familyProfile.hidden)||{}}catch(e){return {}}};
 const on=()=>K.filter(k=>!hid()[k[2]]);
 const grid=document.getElementById('homeAppGrid');if(!grid)return;
 const tile=document.createElement('button');tile.type='button';tile.id='kitchenTile';tile.className='tile lav';
 tile.innerHTML='<div class="ico"><svg viewBox="0 0 48 48" aria-hidden="true"><path class="f3" d="M10 22 h28 v12 q0 7 -7 7 H17 q-7 0 -7 -7Z"/><path class="s" d="M10 22 h28 M6 25 h4 M38 25 h4"/><path class="f2" d="M19 22 q0 -5 5 -5 q5 0 5 5Z"/><path class="s" d="M17 13 q-2 -3 0 -6 M24 12 q-2 -3 0 -6 M31 13 q-2 -3 0 -6"/><circle class="f1" cx="19" cy="31" r="1.8"/><circle class="f1" cx="29" cy="31" r="1.8"/><path class="s" d="M22 34 q2 1.5 4 0"/></svg></div><strong>작은부엌</strong>';
 const ref=grid.querySelector('[data-open="meals"]');grid.insertBefore(tile,ref||null);
 const bar=document.createElement('div');bar.className='kit-tabs';bar.hidden=true;bar.setAttribute('role','tablist');
 const paint=(cur)=>{const L=on();bar.innerHTML=L.map(k=>'<button type="button" role="tab" data-kit="'+k[0]+'" class="'+(k[0]===cur?'on':'')+'" aria-selected="'+(k[0]===cur)+'">'+k[1]+'</button>').join('')};
 const place=(tab,ing)=>{const sec=document.getElementById(tab);const isK=K.some(k=>k[0]===tab)&&!ing&&on().length>1&&sec;
  tile.classList.toggle('selected',K.some(k=>k[0]===tab));
  if(!isK){bar.hidden=true;return}
  paint(tab);if(sec.previousElementSibling!==bar)sec.before(bar);bar.hidden=false;try{localStorage.setItem(KEY,tab)}catch(e){}};
 const wrap=()=>{const o=window.show;if(typeof o!=='function'||o.__kit)return;const w=function(tab){const r=o.apply(this,arguments);try{place(tab,tab==='ingredients')}catch(e){}return r};w.__kit=1;window.show=w};
 wrap();setTimeout(wrap,0);window.addEventListener('load',()=>setTimeout(wrap,50));
 tile.addEventListener('click',()=>{wrap();const L=on();if(!L.length)return;let t='';try{t=localStorage.getItem(KEY)||''}catch(e){}if(!L.some(k=>k[0]===t))t=L[0][0];window.show(t)});
 bar.addEventListener('click',e=>{const b=e.target.closest('[data-kit]');if(!b)return;wrap();window.show(b.dataset.kit);window.scrollTo({top:Math.max(0,bar.getBoundingClientRect().top+scrollY-70)})});
 const vis=()=>{const n=on().length;const off=!n;if(off){tile.style.display='none';tile.dataset.famOff='1'}else{tile.style.display='';delete tile.dataset.famOff}};
 const wa=()=>{const o=window.applyFamilyFeatures;if(typeof o!=='function'||o.__kit)return;const w=function(){const r=o.apply(this,arguments);try{vis();window.recolorFamilyTiles&&recolorFamilyTiles()}catch(e){}return r};w.__kit=1;window.applyFamilyFeatures=w};
 wa();setTimeout(()=>{wa();vis();try{window.recolorFamilyTiles&&recolorFamilyTiles()}catch(e){}},0);
})();
