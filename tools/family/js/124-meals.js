
/* 식단 입력: 팝업 없이 식단관리 화면에 바로 보여요 (식단 추가 버튼은 숨김) */
(function(){const $=id=>document.getElementById(id);
 const setup=()=>{const dv=$('dietEntryView'),ab=$('mealsAddBtn');if(!dv||!ab||dv._modal)return!!dv&&!!ab;dv._modal=1;ab.style.display='none';
  const nav=dv.querySelector('.meal-subnav-head');if(nav){nav.hidden=true;nav.style.display='none'}
  const md=$('mealDate'),lab=md&&md.previousElementSibling&&md.previousElementSibling.tagName==='LABEL'?md.previousElementSibling:null,tr=$('mealDateTrigger'),mo=$('mealOcrBtn')&&$('mealOcrBtn').closest('.mo-row'),hint=document.querySelector('#meals > p.muted');
  const top=document.createElement('div');top.className='dv-top';[hint,lab,tr,md,mo].forEach(e=>{if(e)top.append(e)});(nav||dv.firstChild)?(nav?nav.after(top):dv.prepend(top)):dv.append(top);
  const open=v=>{if(!v)return;try{window.show&&show('meals')}catch(e){}dv.hidden=false;setTimeout(()=>dv.scrollIntoView({block:'start',behavior:'smooth'}),60)};
  window.famDietOpen=open;return true};
 const go=()=>{if(!setup())setTimeout(go,400)};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(go,300));else setTimeout(go,300);
})();
