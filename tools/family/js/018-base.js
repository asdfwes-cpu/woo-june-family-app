
/* 식재료 알레르기 반응 종류 */
(function(){
 const E=x=>String(x==null?'':x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const L=['두드러기','붉어짐·발진','입 주변 빨개짐','가려움','입술·눈 부음','구토','설사','기침·쌕쌕거림','기타'];
 const html=(sel,etc,inline)=>`<div class="ing-alg-h">어떤 반응이었나요? <small>여러 개 골라도 돼요</small></div><div class="cp-chips">${L.map(x=>`<button type="button" class="cp-chip${(sel||[]).includes(x)?' on':''}" data-alg="${x}">${x}</button>`).join('')}</div><input class="field" ${inline?'data-f="allergyEtc"':'data-alg-etc'} maxlength="30" placeholder="기타 반응을 적어 주세요" value="${E(etc||'')}"${(sel||[]).includes('기타')?'':' hidden'}>`;
 const get=box=>({types:box?[...box.querySelectorAll('[data-alg].on')].map(b=>b.dataset.alg):[],etc:box&&(box.querySelector('[data-alg-etc],[data-f="allergyEtc"]')||{}).value?box.querySelector('[data-alg-etc],[data-f="allergyEtc"]').value.trim():''});
 const label=x=>{const t=(x.allergyTypes||[]).map(v=>v==='기타'&&x.allergyEtc?x.allergyEtc:v);return t.length?E(' · '+t.join(', ')):''};
 window.famAlg={L,html,get,label,draw:(box,sel,etc)=>{if(box)box.innerHTML=html(sel,etc,false)}};
 document.addEventListener('click',e=>{const b=e.target.closest('.ing-alg [data-alg]');if(!b)return;b.classList.toggle('on');const box=b.closest('.ing-alg'),et=box.querySelector('[data-alg-etc],[data-f="allergyEtc"]');if(et)et.hidden=!box.querySelector('[data-alg="기타"].on');box.dispatchEvent(new CustomEvent('alg-change',{bubbles:true,detail:get(box)}))});
 document.addEventListener('change',e=>{const c=e.target;if(c.id==='newIngredientAllergy'){const b=document.getElementById('newIngAlgBox');if(b)b.hidden=!c.checked}else if(c.matches&&c.matches('[data-f="allergy"]')){const card=c.closest('[data-i]'),b=card&&card.querySelector('.ing-alg');if(b)b.hidden=!c.checked}});
 const init=()=>{const b=document.getElementById('newIngAlgBox');if(b&&!b.innerHTML)window.famAlg.draw(b,[],'')};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
