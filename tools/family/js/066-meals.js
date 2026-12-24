
(()=>{
 const $=id=>document.getElementById(id);
 /* 식단표: 기록 보기 ↔ 저장 자리 바꾸기 */
 (function mv(n){const t=$('mealsPageTitle'),sv=$('saveMeals'),h=$('mealsRecBtn');if(!t||!sv||!h){if(n<40)setTimeout(()=>mv(n+1),150);return}
  const p=document.querySelector('#meals>p.muted');if(p)p.textContent='가족 모두 아침·점심·저녁으로 입력해요. 아이는 설정에 입력한 경우에만 보여요.';})(0);
 /* 등원복 */
 (()=>{const c=$('clothes'),d=$('clothDay');if(!c||!d)return;
  if(!d.querySelector('option[value=""]')){const o=document.createElement('option');o.value='';o.textContent='요일';d.insertBefore(o,d.firstChild)}
  let chosen=false;d.addEventListener('change',()=>{chosen=true});d.value='';
  const p=[...c.querySelectorAll('p.muted')].find(x=>x.textContent.includes('일요일마다'));if(p)c.appendChild(p);
  const sc=$('saveCloth');if(sc)sc.addEventListener('click',e=>{if(!d.value){e.stopImmediatePropagation();e.preventDefault();alert('요일을 선택해 주세요.')}},true);
  const os=window.show;window.show=function(t){const r=os.apply(this,arguments);if((t==='clothes'||t==='home')&&!chosen)d.value='';return r};
 })();
 /* 화살표 · 버튼 그라데이션 */
 const ARROW=/^[‹›<>〈〉❮❯◀▶]$/;
 function pass(){
  document.querySelectorAll('button').forEach(el=>{if(ARROW.test((el.textContent||'').trim()))el.classList.add('fam-arrow')});
 }
 let q=0;const sched=()=>{clearTimeout(q);q=setTimeout(pass,120)};
 new MutationObserver(sched).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class','hidden']});
 window.addEventListener('load',sched);sched();
})();
