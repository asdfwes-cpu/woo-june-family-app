
/* 식단 추가: 스크롤해서 입력하지 않고 새 창(아래에서 올라오는 창)으로 */
(function(){const $=id=>document.getElementById(id);
 const setup=()=>{const dv=$('dietEntryView'),ab=$('mealsAddBtn');if(!dv||!ab||dv._modal)return!!dv&&!!ab;dv._modal=1;dv.classList.add('dv-modal');
  const nav=dv.querySelector('.meal-subnav-head');if(nav){nav.innerHTML='<b>식단 추가</b><button type="button" class="dv-x" aria-label="닫기">×</button>'}
  const md=$('mealDate'),lab=md&&md.previousElementSibling&&md.previousElementSibling.tagName==='LABEL'?md.previousElementSibling:null,tr=$('mealDateTrigger'),mo=$('mealOcrBtn')&&$('mealOcrBtn').closest('.mo-row'),hint=document.querySelector('#meals > p.muted');
  const top=document.createElement('div');top.className='dv-top';[hint,lab,tr,md,mo].forEach(e=>{if(e)top.append(e)});(nav||dv.firstChild)?(nav?nav.after(top):dv.prepend(top)):dv.append(top);
  const bd=document.createElement('div');bd.className='dv-bd';bd.hidden=true;document.body.append(bd);
  const open=v=>{dv.classList.toggle('open',v);bd.hidden=!v;document.documentElement.classList.toggle('dv-lock',v);if(v){dv.hidden=false;dv.scrollTop=0}};
  ab.addEventListener('click',()=>open(true));bd.addEventListener('click',()=>open(false));
  dv.addEventListener('click',e=>{if(e.target.closest('.dv-x'))open(false);if(e.target.closest('#saveMeals'))setTimeout(()=>open(false),350)});
  window.famDietOpen=open;return true};
 const go=()=>{if(!setup())setTimeout(go,400)};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(go,300));else setTimeout(go,300);
})();
