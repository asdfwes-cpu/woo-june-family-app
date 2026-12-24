
/* 자녀관리 켜기/끄기(자녀 없는 가족) + 첫째·둘째 삭제 */
(function(){
 const R=k=>{try{return JSON.parse(localStorage.getItem('family_'+k)||'null')}catch(e){return null}};
 const S=(k,v)=>{try{if(typeof save==='function')return save(k,v)}catch(e){}localStorage.setItem('family_'+k,JSON.stringify(v))};
 window.famNoKids=()=>R('kidsOff')===true;
 const KIDW_FEAT=['homeBaby','homeGrowth','homeTv'];
 function apply(){const off=famNoKids();document.body.classList.toggle('no-kids',off);
  const t=[...document.querySelectorAll('.fs-group-title')].find(x=>x.textContent.trim()==='자녀관리');if(t){t.classList.add('kid-only');const n=t.nextElementSibling;if(n&&n.classList.contains('fs-toggles'))n.classList.add('kid-only')}
  KIDW_FEAT.forEach(f=>{const i=document.querySelector(`.fs-hw-title + .fs-toggles input[data-feature="${f}"]`);if(i)i.closest('.fs-toggle').classList.add('kid-only')});
  ['profileFirstBox','profileSecondBox','profileThirdBox','profileFourthBox'].forEach(id=>{const e=document.getElementById(id);if(e)e.classList.add('kid-only')});
  const ad=document.getElementById('profileAddThird');if(ad)ad.classList.add('kid-only');
  const ck=document.getElementById('profileKidsOn');if(ck)ck.checked=!off;
  const g=R('kidsGone')||[];['first','second'].forEach(k=>{const e=document.getElementById(k==='first'?'profileFirstBox':'profileSecondBox');if(e)e.hidden=g.includes(k)});
  if(ad&&g.length)ad.hidden=false;
  try{if(window.famHomeApply)famHomeApply()}catch(e){}}
 window.famKidsApply=apply;
 document.addEventListener('change',e=>{if(e.target&&e.target.id==='profileKidsOn'){S('kidsOff',!e.target.checked);apply();try{window.dispatchEvent(new Event('resize'))}catch(x){}}});
 document.addEventListener('click',e=>{const d=e.target.closest('[data-kdel]');if(d){e.preventDefault();const k=d.dataset.kdel,g=R('kidsGone')||[],nm=(document.getElementById(k==='first'?'profileFirstName':'profileSecondName')||{}).value||(k==='first'?'첫째':'둘째');
   const left=['first','second'].filter(x=>!g.includes(x)&&x!==k).length+(document.getElementById('profileThirdBox')&&!document.getElementById('profileThirdBox').hidden?1:0)+(document.getElementById('profileFourthBox')&&!document.getElementById('profileFourthBox').hidden?1:0);
   if(!left){alert('자녀가 한 명도 없게 되면 아래 "자녀관리 사용"을 꺼 주세요.');return}
   if(!confirm(`'${nm}'을(를) 자녀 목록에서 뺄까요?\n지금까지의 기록은 지워지지 않아요. 자녀 추가를 누르면 다시 보여요.`))return;
   if(!g.includes(k))g.push(k);S('kidsGone',g);apply();return}
  const ad=e.target.closest('#profileAddThird');if(ad){const g=R('kidsGone')||[];if(g.length){e.stopImmediatePropagation();e.preventDefault();const k=g.shift();S('kidsGone',g);apply();const i=document.getElementById(k==='first'?'profileFirstName':'profileSecondName');if(i)i.focus()}}},true);
 new MutationObserver(()=>{const m=document.getElementById('familyProfileModal');if(m&&m.style.display==='flex'&&!m.__kd){m.__kd=1;apply()}if(m&&m.style.display!=='flex')m.__kd=0}).observe(document.body,{attributes:true,subtree:true,attributeFilter:['style']});
 apply();setTimeout(apply,800);
})();
