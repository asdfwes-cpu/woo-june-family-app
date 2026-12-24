
/* 등원복·준비물: 월~금 칸을 누르면 그 요일이 골라지고, 그날 적어 둔 내용이 입력칸에 들어와 바로 고칠 수 있음 */
(function(){
 const $=id=>document.getElementById(id),D=['월','화','수','목','금'];
 const cur=(kind,day)=>{try{const wk=weekKey(clothTarget());if(kind==='c')return String(clothesForWeek(wk,activeClothChild)[day]||'');const all=read('clothesPrepByWeek',{}),key=wk+(activeClothChild==='first'?'':'@'+activeClothChild);return String((all[key]||{})[day]||'')}catch(e){return ''}};
 const mark=(wid,day)=>{const w=$(wid);if(!w)return;[...w.querySelectorAll('.day')].forEach((el,i)=>el.classList.toggle('picked',D[i]===day))};
 const pick=(kind,day,focus)=>{const sel=$(kind==='c'?'clothDay':'clothPrepDay'),inp=$(kind==='c'?'clothText':'clothSupplies');if(!sel||!inp)return;
  if(sel.value!==day){sel.value=day;sel.dispatchEvent(new Event('change',{bubbles:true}))}
  inp.value=cur(kind,day);inp.dataset.filled=inp.value;mark(kind==='c'?'week':'weekSupplies',day);
  const b=$(kind==='c'?'clothDayBtn':'clothPrepDayBtn');if(b)b.textContent=day+'요일';
  if(focus){try{inp.focus({preventScroll:true});const n=inp.value.length;inp.setSelectionRange(n,n)}catch(e){}}};
 document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;const box=t.closest('#week .day,#weekSupplies .day');if(!box)return;
  const w=box.parentElement,i=[...w.querySelectorAll('.day')].indexOf(box);if(i<0||i>4)return;pick(w.id==='week'?'c':'p',D[i],true)});
 /* 위 '요일' 버튼으로 골라도 같은 칸이 표시되고 내용이 채워짐 */
 document.addEventListener('change',e=>{const t=e.target;if(!t)return;
  if(t.id==='clothDay'&&t.value){const i=$('clothText');if(i&&(!i.value.trim()||i.value===i.dataset.filled)){i.value=cur('c',t.value);i.dataset.filled=i.value}mark('week',t.value)}
  if(t.id==='clothPrepDay'&&t.value)mark('weekSupplies',t.value)});
 /* 다시 그려진 뒤에도 고른 칸 표시 유지 */
 const keep=()=>{const a=$('clothDay'),b=$('clothPrepDay');if(a)mark('week',a.value);if(b)mark('weekSupplies',b.value)};
 const go=()=>{['week','weekSupplies'].forEach(id=>{const w=$(id);if(w)new MutationObserver(keep).observe(w,{childList:true})})};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
