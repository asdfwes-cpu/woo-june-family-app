
(() => {
  const $id = id => document.getElementById(id);
  const todayKey = () => {
    const d=new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  };

  const clothes=$id('familyClothesShortcut');
  if(clothes) clothes.onclick=()=>show('clothes');
  // Remove legacy navigation affordances if any earlier rendering pass recreated them.
  document.querySelectorAll('.tabs, .home-return').forEach(el=>el.remove());
  if($id('goHome')) $id('goHome').remove();

  // Keep both child-facing labels tied to the editable first-child profile field.
  
  
  

  
  

  // Ingredient records: edit mode adds checkboxes and turns Add into one bulk-delete action.
  let ingredientEditMode=false;
  const ingredientEditButton=$id('toggleIngredientEdit'),ingredientActionButton=$id('addIngredient');
  if(ingredientEditButton) ingredientEditButton.onclick=()=>{
    ingredientEditMode=!ingredientEditMode;
    ingredientEditButton.textContent=ingredientEditMode?'수정완료':'수정';
    if(ingredientActionButton)ingredientActionButton.textContent=ingredientEditMode?'선택 삭제':'저장';
    window.renderIngredients();
  };
  window.renderIngredients=function(){
    const list=$id('ingredientList');if(!list)return;
    const entries=read('ingredients',[]).map((entry,i)=>({index:i,obj:typeof entry==='string'?{name:entry,date:''}:entry})).sort((a,b)=>{const da=a.obj.date||'9999-99-99',db=b.obj.date||'9999-99-99';return da.localeCompare(db)||a.index-b.index;});
    list.style.display='grid';list.style.gridTemplateColumns='repeat(2,minmax(0,1fr))';list.style.gap='7px';
    list.innerHTML=entries.length?entries.map(({index,obj})=>{
      const date=obj.date?`${obj.date.replaceAll('-','.') } · `:'';
      return `<div class="item" style="display:flex;align-items:center;gap:5px;min-width:0;white-space:nowrap;overflow:hidden;padding:8px 5px;border:1px solid #eee7f4;border-radius:10px;background:#fffafd">${ingredientEditMode?`<input type="checkbox" data-ingredient-check="${index}" aria-label="${escapeHtml(obj.name||'')} 선택" style="flex:0 0 17px;width:17px;height:17px;margin:0">`:''}<span style="font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0">${date}${escapeHtml(obj.name||'')}</span></div>`;
    }).join(''):'<div class="muted" style="grid-column:1/-1">아직 기록한 식재료가 없어요.</div>';
  };
  if($id('newIngredientDate'))$id('newIngredientDate').value=todayKey();
  if(ingredientActionButton)ingredientActionButton.onclick=()=>{
    if(ingredientEditMode){
      const selected=[...($id('ingredientList')?.querySelectorAll('[data-ingredient-check]:checked')||[])].map(x=>Number(x.dataset.ingredientCheck));
      if(!selected.length){alert('삭제할 식재료를 선택해 주세요.');return;}
      if(!confirm(`선택한 ${selected.length}개 식재료 기록을 삭제할까요?`))return;
      const remove=new Set(selected),current=read('ingredients',[]).filter((_,i)=>!remove.has(i));save('ingredients',current);window.renderIngredients();return;
    }
    const name=($id('newIngredient')?.value||'').trim(),date=$id('newIngredientDate')?.value||todayKey();
    if(!name)return;const entries=read('ingredients',[]);entries.push({name,date});save('ingredients',entries);
    $id('newIngredient').value='';$id('newIngredientDate').value=todayKey();window.renderIngredients();
  };
  window.renderIngredients();

  // The first-child labels and review button remain correct when the app is reopened.
  
})();
