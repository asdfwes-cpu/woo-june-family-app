
(()=>{
 const stars=document.getElementById('newIngredientStars');
 if(!stars)return;
 stars.innerHTML=Array.from({length:5},(_,i)=>`<button type="button" class="${i<3?'selected':''}" data-rating="${i+1}" aria-label="${i+1}점">★</button>`).join('');
 stars.addEventListener('click',e=>{
  const b=e.target.closest('[data-rating]');if(!b)return;
  window.famSetStars(+b.dataset.rating);
 });
 window.famSetStars=n=>stars.querySelectorAll('[data-rating]').forEach(x=>x.classList.toggle('selected',+x.dataset.rating<=n));
})();
