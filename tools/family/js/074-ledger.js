
(()=>{
 const $=id=>document.getElementById(id);
 function layout(){
  /* 가계부: 설정을 저장 왼쪽으로, 머리줄에는 홈으로만, 월 라벨 누르면 월 이동 */
  const lgSave=$('lgSave'),cat=$('lgCatBtn');
  if(lgSave&&cat&&!lgSave.parentElement.classList.contains('lg-rt')){const g=document.createElement('div');g.className='lg-rt';lgSave.parentElement.insertBefore(g,lgSave);g.appendChild(cat);g.appendChild(lgSave);cat.classList.add('fam-act')}
  const hb=document.querySelector('#ledger .lg-headbtns');if(hb){const home=hb.querySelector('[data-cp-home]');if(home&&hb.parentElement){hb.parentElement.appendChild(home);hb.remove()}}
  const lm=$('lgMonth');if(lm&&!lm.dataset.mv){lm.dataset.mv='1';lm.addEventListener('click',()=>lm.__noop&&lm.__noop())}
 }
 /* 할 일 / 장보기: 수정 누르면 제목 자리에 입력칸이 나와 바로 수정 */
 function edit(btn,key,attr,after){
  const i=+btn.dataset[attr],item=btn.closest('.item'),span=item.querySelector('span');
  if(item.querySelector('.fam-inline'))return;
  const a=JSON.parse(localStorage.getItem('family_'+key)||'[]');if(!a[i])return;
  const inp=document.createElement('input');inp.className='field fam-inline';inp.value=a[i].text;
  span.style.display='none';span.insertAdjacentElement('afterend',inp);inp.focus();inp.setSelectionRange(inp.value.length,inp.value.length);
  let done=false;
  const commit=()=>{if(done)return;done=true;const v=inp.value.trim();if(v){a[i].text=v;localStorage.setItem('family_'+key,JSON.stringify(a))}after()};
  inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();commit()}if(e.key==='Escape'){done=true;after()}});
  inp.addEventListener('blur',commit);
 }
 document.addEventListener('click',e=>{
  const t=e.target.closest('[data-taskedit]');if(t){e.preventDefault();edit(t,'tasks','taskedit',()=>{try{renderTasks()}catch{}try{renderHomeTasks()}catch{}});return}
  const sh=e.target.closest('[data-shopedit]');if(sh){e.preventDefault();edit(sh,'shopping','shopedit',()=>{try{renderShop()}catch{}})}
 },true);
 window.famLayout=layout;setInterval(layout,500);layout();
})();
