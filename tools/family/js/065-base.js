
(()=>{
 const $=id=>document.getElementById(id);
 const hid=()=>((familyProfile&&familyProfile.hidden)||{});
 const kids=()=>(a=>{const g=(()=>{try{const g=JSON.parse(localStorage.getItem('family_kidsGone')||'[]');return Array.isArray(g)?g:[]}catch(e){return []}})(),b=a.filter(x=>!g.includes(x[0]));return b.length?b:a})([['first',familyProfile.firstName||'첫째'],['second',familyProfile.secondName||'둘째']].concat((familyProfile.thirdName||familyProfile.thirdDob)?[['third',familyProfile.thirdName||'셋째']]:[]).concat((familyProfile.fourthName||familyProfile.fourthDob)?[['fourth',familyProfile.fourthName||'넷째']]:[]).filter(([k])=>!hid()['k_ingredients_'+k]));
 window.ingChild=window.ingChild||'second';
 function renderIngKids(){
  const v=$('ingredientEntryView');if(!v)return;let h=$('ingKids');if(!h){h=document.createElement('div');h.id='ingKids';h.className='cp-chips';h.style.margin='4px 0 10px';v.insertBefore(h,v.firstChild);
   h.onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;window.ingChild=b.dataset.k;renderIngKids();window.refreshIngredientBirthAge&&window.refreshIngredientBirthAge();window.renderIngredients&&window.renderIngredients()}}
  const list=kids();if(!list.some(x=>x[0]===window.ingChild))window.ingChild=list[0]?list[0][0]:'first';
  const cur=list.find(x=>x[0]===window.ingChild);document.querySelectorAll('[data-ingredient-nav] b').forEach(nb=>{if(cur)nb.textContent=cur[1]+' 식재료 입력'});
  h.innerHTML=list.map(([k,n])=>`<button type="button" class="cp-chip ${k===window.ingChild?'on':''}" data-k="${k}">${String(n).replace(/[<>&]/g,'')}</button>`).join('');
 }
 const b=$('addIngredient');
 if(b){const o=b.onclick;b.onclick=function(){
  const rd=k=>{try{const a=JSON.parse(localStorage.getItem(k)||'[]');return Array.isArray(a)?a:[]}catch{return[]}};
  const before=Math.max(rd('ingredients').length,rd('family_ingredients').length),ei=window.__bulkIngredientEdit,cur=window.ingChild;
  const r=o&&o.apply(this,arguments);
  ['ingredients','family_ingredients'].forEach(k=>{const a=rd(k);let ch=false;if(ei!=null&&a[ei]&&!a[ei].child){a[ei].child=cur;ch=true}a.forEach((x,i)=>{if(i>=before&&!x.child){x.child=cur;ch=true}});if(ch)try{localStorage.setItem(k,JSON.stringify(a))}catch{}});
  window.renderIngredients&&window.renderIngredients();return r}}
 const om=window.familyMealsDest;window.familyMealsDest=function(d){const r=om&&om.apply(this,arguments);if(d==='ingredient'){renderIngKids();window.renderIngredients&&window.renderIngredients()}return r};
 renderIngKids();
})();
