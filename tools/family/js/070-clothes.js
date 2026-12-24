
[['clothDay','clothDayBtn'],['clothPrepDay','clothPrepDayBtn']].forEach(([dId,bId])=>{
 /* 요일 고르기 (등원복·준비물 같은 모양). 아무것도 안 골랐으면 '요일' */
 const d=document.getElementById(dId),b=document.getElementById(bId);if(!d||!b)return;d.selectedIndex=-1;
 const N={월:'월요일',화:'화요일',수:'수요일',목:'목요일',금:'금요일'};let pop=null;
 const sync=()=>{const t=d.value?N[d.value]:'요일';if(b.textContent!==t)b.textContent=t};
 const close=()=>{if(pop){pop.remove();pop=null}};
 const place=()=>{if(!pop)return;const r=b.getBoundingClientRect(),h=pop.offsetHeight,w=pop.offsetWidth,g=4,below=innerHeight-r.bottom,above=r.top;let top=below>=h+g?r.bottom+g:above>=h+g?r.top-h-g:Math.max(8,Math.min(innerHeight-h-8,r.bottom+g));let left=Math.max(8,Math.min(innerWidth-w-8,r.left));pop.style.top=top+'px';pop.style.left=left+'px'};
 b.onclick=e=>{e.stopPropagation();if(pop)return close();pop=document.createElement('div');pop.className='cloth-pop';
  pop.innerHTML=Object.entries(N).map(([k,v])=>`<button type="button" data-d="${k}" class="${d.value===k?'on':''}">${v}</button>`).join('');
  pop.onclick=ev=>{ev.stopPropagation();const x=ev.target.closest('[data-d]');if(!x)return;d.value=x.dataset.d;d.dispatchEvent(new Event('change',{bubbles:true}));sync();close()};
  document.body.appendChild(pop);place()};
 document.addEventListener('click',close);window.addEventListener('resize',close);window.addEventListener('scroll',close,true);setInterval(sync,400);sync();
});
