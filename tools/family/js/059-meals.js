
(()=>{
 const $=id=>document.getElementById(id);
 // 식단표 첫 화면: 두 기능 중 하나를 선택한 뒤 해당 화면만 표시
 const meals=$('meals'), editor=$('mealEditor'), history=$('toggleMealHistory')?.closest('.meal-card'), ingredients=$('ingredientManager');
 if(meals&&editor&&ingredients&&!$('mealEntryChoice')){
   const choice=document.createElement('div');choice.id='mealEntryChoice';choice.className='meal-entry-choice';
   const childName=()=>{try{return String(familyProfile?.secondName||'둘째').trim()||'둘째'}catch(_){return '둘째'}};
   choice.innerHTML='<button type="button" data-meal-dest="diet"><span style="font-size:28px">🍚</span><strong>전체 식단표 입력</strong><small>가족별 식사 메뉴를 날짜별로 기록해요.</small></button><button type="button" data-meal-dest="ingredient"><strong>'+childName()+' 식재료 입력</strong><small>첫 도입일과 먹은 반응, 선호도를 기록해요.</small></button>';
   const intro=meals.querySelector('p.muted');intro?.after(choice);
   const dietView=document.createElement('div');dietView.id='dietEntryView';dietView.className='meal-entry-view';
   const ingView=document.createElement('div');ingView.id='ingredientEntryView';ingView.className='meal-entry-view';
   const dietNav=document.createElement('div');dietNav.className='meal-subnav meal-subnav-head';dietNav.innerHTML='<b>🍚 전체 식단표 입력</b>';
   const ingNav=document.createElement('div');ingNav.className='meal-subnav meal-subnav-head';ingNav.dataset.ingredientNav='1';ingNav.innerHTML='<b>'+childName()+' 식재료 입력</b>';
   editor.before(dietView);dietView.append(dietNav,editor);if(history)history.remove();
   ingredients.before(ingView);ingView.append(ingNav,ingredients);
   dietView.hidden=true;ingView.hidden=true;
   const mealDate=$('mealDate'),mealDateLabel=mealDate?.previousElementSibling,saveMeals=$('saveMeals');
   if(saveMeals){const r=document.createElement('div');r.className='meal-save-row';r.append(saveMeals);dietView.append(r)}
   if(mealDate)mealDate.hidden=true;if($('mealDateTrigger'))$('mealDateTrigger').hidden=true;if(mealDateLabel)mealDateLabel.hidden=true;
   const resetMealMenu=()=>{dietView.hidden=false;ingView.hidden=true;choice.hidden=false;choice.querySelectorAll('button').forEach((x,i)=>x.classList.toggle('selected',i===0));if(mealDate)mealDate.hidden=false;if($('mealDateTrigger'))$('mealDateTrigger').hidden=false;if(mealDateLabel)mealDateLabel.hidden=false;if(saveMeals)saveMeals.style.display='';if(history)history.hidden=true;const rb=$('mealsRecBtn');if(rb)rb.textContent='식단표 기록';const els=[ingredients.querySelector('.ingredient-list-head'),$('ingredientFilters'),$('ingredientBulkBar'),$('ingredientList')];els.forEach(x=>{if(x)x.hidden=true});};
   resetMealMenu();
   choice.addEventListener('click',e=>{const b=e.target.closest('[data-meal-dest]');if(!b)return;choice.querySelectorAll('button').forEach(x=>x.classList.toggle('selected',x===b));const isDiet=b.dataset.mealDest==='diet';{const rb=$('mealsRecBtn');if(rb)rb.textContent=isDiet?'기록 보기':'식재료 기록';const ab=document.getElementById('mealsAddBtn');if(ab)ab.hidden=!isDiet}dietView.hidden=!isDiet;ingView.hidden=isDiet;{const fr=document.getElementById('mealFridgeRec');if(fr)fr.style.display=isDiet?'':'none'}if(mealDate)mealDate.hidden=!isDiet;if($('mealDateTrigger'))$('mealDateTrigger').hidden=!isDiet;if(mealDateLabel)mealDateLabel.hidden=!isDiet;if(saveMeals)saveMeals.style.display=isDiet?'':'none';ingNav.querySelector('b').textContent=''+childName()+' 식재료 입력';if(history)history.hidden=true;if(!isDiet){const mode=$('ingredientModeChoice'),inputPane=$('ingredientInputPane'),managePane=$('ingredientManagePane');if(mode)mode.hidden=true;if(inputPane)inputPane.hidden=false;if(managePane)managePane.hidden=true;}});
   const escapeHistory=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
   const makeHistoryScreen=(id,title)=>{
     let screen=$(id);if(screen)return screen;
     screen=document.createElement('div');screen.id=id;screen.className='family-history-screen';
     screen.innerHTML=`<div class="family-history-inner"><div class="family-history-head"><strong>${title}</strong><button type="button" class="fam-act" data-history-close>닫기</button></div><div data-history-nav></div><select data-history-month hidden></select><div data-history-results></div></div>`;
     document.body.append(screen);screen.addEventListener('click',e=>{if(e.target===screen||e.target.closest('[data-history-close]'))screen.hidden=true;});
     const msel=screen.querySelector('[data-history-month]');screen._sync=()=>{const v=/^\d{4}-\d{2}$/.test(msel.value)?msel.value:famNowYM();famMNav(screen.querySelector('[data-history-nav]'),v,ym=>{if(![...msel.options].some(o=>o.value===ym))msel.add(new Option(ym,ym));msel.value=ym;screen._render?.();screen._sync()})};
     return screen;
   };
   const monthOptions=dates=>{
     const months=[...new Set(dates.filter(Boolean).map(d=>String(d).slice(0,7)))].sort().reverse();
     return months.length?months:['기록 없음'];
   };
   const REACT=['맛있게 먹었어요','보통이에요','조금 남겼어요','안 먹었어요'];
   const mealNoteSheet=(key,label,done)=>{
     const notes=read('mealNotes',{})||{},cur=notes[key]||{};let r=cur.r||'';
     const w=document.createElement('div');w.className='fvc-wrap mh-sheet';
     w.innerHTML=`<div class="fvc-card" role="dialog"><div class="fvc-title">${escapeHistory(label.trim())}</div><label class="muted">어땠어요?</label><div class="cp-chips" data-r></div><label class="muted">한 줄 메모</label><input class="field" data-m maxlength="60" placeholder="예: 국물까지 다 먹었어요" value="${escapeHistory(cur.m||'')}"><div class="fvc-act"><button type="button" class="fam-act" data-no>취소</button><button type="button" class="fam-act" data-ok>저장</button></div></div>`;
     document.body.append(w);
     const draw=()=>{const h=w.querySelector('[data-r]');h.innerHTML=REACT.map(x=>`<button type="button" class="cp-chip ${x===r?'on':''}" data-k="${x}">${x}</button>`).join('');h.onclick=e=>{const b=e.target.closest('[data-k]');if(b){r=r===b.dataset.k?'':b.dataset.k;draw()}}};draw();
     w.querySelector('[data-no]').onclick=()=>w.remove();w.onclick=e=>{if(e.target===w)w.remove()};
     w.querySelector('[data-ok]').onclick=()=>{const m=w.querySelector('[data-m]').value.trim(),a=read('mealNotes',{})||{};if(r||m)a[key]={r,m,menu:label.trim()};else delete a[key];save('mealNotes',a);w.remove();done&&done()};
   };
   const openMealReact=()=>{
     const sc=makeHistoryScreen('mealReactScreen','💬 반응 보기'),res=sc.querySelector('[data-history-results]');
     const nav=sc.querySelector('[data-history-nav]');nav.hidden=false;
     if(!sc.querySelector('.mr-tools'))nav.insertAdjacentHTML('beforebegin',`<div class="mr-tools">
       <div class="cp-chips mr-main-tabs" data-mr-view>
         <button type="button" class="cp-chip on" data-view="food">음식별</button>
         <button type="button" class="cp-chip" data-view="reaction">반응별</button>
         <button type="button" class="cp-chip" data-view="date">날짜별</button>
       </div>
       <input class="field" data-mr-q placeholder="음식·이름 검색">
       <div class="cp-chips" data-mr-sub></div>
     </div>`);
     const qi=sc.querySelector('[data-mr-q]'),sub=sc.querySelector('[data-mr-sub]');
     sc._view=sc._view||'food';sc._f=sc._f||'';sc._ym=sc._ym||famNowYM();
     const getRows=()=>{
       const recs=read('mealsByDate',{})||{},nn=read('mealNotes',{})||{},rows=[];
       Object.keys(nn).sort().reverse().forEach(k=>{
         const n=nn[k];if(!n||!n.r)return;
         const parts=k.split('|'),[d,p,t]=parts,v=recs[d]?.[p]?.[t];if(!v)return;
         const menu=n.menu||parts.slice(3).join('|')||splitMealMenuNames(v)[0]||v;
         rows.push({key:k,date:d,person:p,time:t,menu,reaction:n.r,memo:n.m||''});
       });
       return rows;
     };
     const drawSub=()=>{
       if(sc._view==='food'){sub.innerHTML='';qi.placeholder='음식 이름 검색';nav.hidden=true;}
       else if(sc._view==='reaction'){
         nav.hidden=true;qi.placeholder='음식·이름 검색';
         sub.innerHTML=[['','전체'],...REACT.map(x=>[x,x])].map(([v,l])=>`<button type="button" class="cp-chip ${sc._f===v?'on':''}" data-mr="${escapeHistory(v)}">${escapeHistory(l)}</button>`).join('');
       }else{
         qi.placeholder='음식·이름 검색';nav.hidden=false;
         famMNav(nav,sc._ym,ym=>{sc._ym=ym;sc._render()});sub.innerHTML='';
       }
     };
     sc._render=()=>{
       const q=qi.value.trim(),rows=getRows();
       sc.querySelectorAll('[data-view]').forEach(b=>b.classList.toggle('on',b.dataset.view===sc._view));drawSub();
       if(sc._view==='food'){
         const allMenuSet=new Set(),allMeals=read('mealsByDate',{})||{},legacy=read('meals',{})||{};
         Object.values(allMeals).forEach(day=>Object.values(day||{}).forEach(person=>Object.values(person||{}).forEach(v=>splitMealMenuNames(v).forEach(n=>allMenuSet.add(n)))));
         Object.values(legacy).forEach(person=>Object.values(person||{}).forEach(v=>splitMealMenuNames(v).forEach(n=>allMenuSet.add(n))));
         const groups=[...allMenuSet].filter(n=>!q||n.includes(q)).sort((a,b)=>a.localeCompare(b,'ko'));
         res.innerHTML=groups.length?groups.map(menu=>{const rr=rows.filter(x=>x.menu===menu);return `<section class="mr-food-group"><div class="mr-food-head"><b>${escapeHistory(menu)}</b><small>${rr.length?rr.length+'건 반응 기록':'반응 기록 없음'}</small></div>${rr.map(x=>`<div class="mr-food-detail"><span class="mr-food-meta"><b class="mr-food-person">${escapeHistory(x.person)}</b></span><b class="mr-food-reaction">${escapeHistory(x.reaction)}</b></div>`).join('')}</section>`}).join(''):'<p class="muted">해당하는 메뉴가 없어요.</p>';
         return;
       }
       let filtered=rows;
       if(sc._view==='reaction')filtered=filtered.filter(x=>(!sc._f||x.reaction===sc._f)&&(!q||`${x.menu} ${x.person}`.includes(q)));
       else filtered=filtered.filter(x=>x.date.slice(0,7)===sc._ym&&(!q||`${x.menu} ${x.person}`.includes(q)));
       res.innerHTML=filtered.length?filtered.map(x=>`<div class="mr-row"><span><b>${escapeHistory(x.menu)}</b><small> · ${escapeHistory(x.person)}${sc._view==='date'?` · ${x.date.replaceAll('-','.')} ${escapeHistory(x.time)}`:''}</small></span><small>${escapeHistory(x.reaction)}</small></div>`).join(''):'<p class="muted">해당하는 반응 기록이 없어요.</p>';
     };
     sc.querySelector('[data-mr-view]').onclick=e=>{const b=e.target.closest('[data-view]');if(!b)return;sc._view=b.dataset.view;sc._f='';sc._render()};
     sub.onclick=e=>{const b=e.target.closest('[data-mr]');if(b){sc._f=b.dataset.mr;sc._render()}};qi.oninput=sc._render;sc.hidden=false;sc._render();
   };
   /* ===== 레시피: 직접 쓰기 / 글자·문서 인식(붙여넣기·파일) / 사진 촬영 ===== */
   const RE=escapeHistory,rcList=()=>read('recipes',[])||[],rcSave=a=>save('recipes',a);
   const rcParse=txt=>{const L=String(txt||'').replace(/\r/g,'').split('\n').map(x=>x.replace(/^[\s>*•·\-–]+/,'').trim()).filter(Boolean);if(!L.length)return null;
     const E_=String.raw`(?=$|[\s:：\])])`,isIng=new RegExp(`^\\[?(재료|준비물|ingredients?)${E_}`,'i'),isStep=new RegExp(`^\\[?(만드는\\s*방법|만드는\\s*법|조리\\s*방법|조리\\s*법|조리\\s*순서|만들기|방법|순서|how\\s*to|directions?)${E_}`,'i'),isMemo=new RegExp(`^\\[?(팁|tip|메모|참고)${E_}`,'i');
     let title=L[0].replace(/^[\[(【<「]+|[\])】>」]+$/g,'').trim().replace(/^(레시피|요리명|제목)\s*[:：]?\s*/,'').replace(/\s*(레시피|만들기)$/,'')||'레시피',sec='',ing=[],st=[],memo=[];
     L.slice(1).forEach(x=>{if(isIng.test(x)){sec='i';const r=x.replace(isIng,'').replace(/^[\]\s:：]+/,'');if(r)ing.push(...r.split(/[,，、]/).map(y=>y.trim()).filter(Boolean));return}if(isStep.test(x)){sec='s';const r=x.replace(isStep,'').replace(/^[\]\s:：]+/,'');if(r)st.push(r);return}if(isMemo.test(x)){sec='m';const r=x.replace(isMemo,'').replace(/^[\s:：]+/,'');if(r)memo.push(r);return}
       const y=x.replace(/^(\d+|[①-⑳])\s*[.)．、]?\s*/,'');
       if(sec==='i')ing.push(...(/[,，、]/.test(y)&&y.length<80?y.split(/[,，、]/).map(z=>z.trim()).filter(Boolean):[y]));else if(sec==='s')st.push(y);else if(sec==='m')memo.push(y);
       else if(/\d+(\.\d+)?\s*(g|kg|ml|L|큰술|작은술|숟가락|스푼|컵|개|알|장|줌|꼬집|T|t|cc|모)\b|약간|적당량|조금/.test(y)&&y.length<40)ing.push(y);else st.push(y)});
     return {title,ing:ing.join('\n'),steps:st.join('\n'),memo:memo.join(' ')}};
   const rcShrink=file=>new Promise(res=>{if(!file||!/^image\//.test(file.type))return res('');const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,1000/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',.76))};im.onerror=()=>res('');im.src=r.result};r.readAsDataURL(file)});
   const rcSheet=(id,mode0,menuName='')=>{
     const old=id?rcList().find(x=>x.id===id):null;let mode=mode0||'write',photo=old&&old.photo||'';
     const w=document.createElement('div');w.className='fvc-wrap rc-wrap';
     w.innerHTML=`<div class="fvc-card rc-card" role="dialog"><div class="fvc-title">${old?'레시피 수정':'레시피 등록'}</div><div class="cp-chips rc-modes"><button type="button" class="cp-chip" data-rm="write">✍️ 직접 쓰기</button><button type="button" class="cp-chip" data-rm="text">📄 글자 인식</button><button type="button" class="cp-chip" data-rm="photo">📷 사진 촬영</button></div>
      <div class="rc-box" data-rb="text" hidden><textarea class="field" data-rt rows="5" placeholder="블로그·메모·문자에서 복사한 레시피 글을 붙여넣어 주세요."></textarea><div class="rc-btns"><button type="button" class="btn" data-rpaste>붙여넣기</button><button type="button" class="btn" data-rfile>문서 불러오기</button><button type="button" class="btn" data-rparse>자동 정리</button></div><div class="md-hint">재료·만드는 법을 알아서 나눠서 아래 칸에 채워 드려요.</div></div>
      <div class="rc-box" data-rb="photo" hidden><div class="rc-btns"><button type="button" class="btn" data-rcam>카메라로 촬영</button><button type="button" class="btn" data-ralb>앨범에서 선택</button></div><div class="md-hint">사진 속 글자는 갤러리의 ‘텍스트 추출’로 복사한 뒤 글자 인식에 붙여넣으면 자동으로 정리돼요.</div></div>
      <div class="rc-photo" data-rp hidden><img alt="레시피 사진"><button type="button" class="btn" data-rpdel>사진 빼기</button></div>
      <label class="muted">요리 이름</label><input class="field" data-rf="title" maxlength="40" placeholder="예: 소고기 애호박죽" value="${RE(old&&old.title||menuName||'')}">
      <label class="muted">재료</label><textarea class="field" data-rf="ing" rows="3" placeholder="한 줄에 하나씩&#10;예: 소고기 20g">${RE(old&&old.ing||'')}</textarea>
      <label class="muted">만드는 법</label><textarea class="field" data-rf="steps" rows="4" placeholder="한 줄에 한 단계씩">${RE(old&&old.steps||'')}</textarea>
      <label class="muted">메모</label><input class="field" data-rf="memo" maxlength="80" placeholder="예: 연준이가 잘 먹어요" value="${RE(old&&old.memo||'')}">
      <input type="file" data-rcamf accept="image/*" capture="environment" hidden><input type="file" data-ralbf accept="image/*" hidden><input type="file" data-rdocf accept=".txt,.md,.csv,.html,.htm,text/*" hidden>
      <div class="fvc-act"><button type="button" class="fam-act" data-x>취소</button><button type="button" class="fam-act" data-rsave>저장</button></div></div>`;
     document.body.append(w);const q=x=>w.querySelector(x),f=k=>q(`[data-rf="${k}"]`);
     const draw=()=>{w.querySelectorAll('[data-rm]').forEach(b=>b.classList.toggle('on',b.dataset.rm===mode));w.querySelectorAll('[data-rb]').forEach(b=>b.hidden=b.dataset.rb!==mode);const p=q('[data-rp]');p.hidden=!photo;if(photo)p.querySelector('img').src=photo};draw();
     const fill=o=>{if(!o){toast('정리할 글이 없어요.');return}['title','ing','steps'].forEach(k=>{if(o[k])f(k).value=o[k]});if(o.memo&&!f('memo').value)f('memo').value=o.memo;mode='write';draw();toast('레시피를 정리했어요. 확인 후 저장해 주세요.')};
     const setPhoto=async file=>{const d=await rcShrink(file);if(d){photo=d;draw()}};
     q('[data-rcamf]').onchange=e=>setPhoto(e.target.files[0]);q('[data-ralbf]').onchange=e=>setPhoto(e.target.files[0]);
     q('[data-rdocf]').onchange=e=>{const fl=e.target.files[0];if(!fl)return;const r=new FileReader();r.onload=()=>{let t=String(r.result||'');if(/html?$/i.test(fl.name)){const d=document.createElement('div');d.innerHTML=t.replace(/<(script|style)[\s\S]*?<\/\1>/gi,'').replace(/<br\s*\/?>|<\/(p|li|div|h\d)>/gi,'\n');t=d.textContent}q('[data-rt]').value=t;fill(rcParse(t))};r.readAsText(fl)};
     w.onclick=async e=>{const t=e.target;
       const m=t.closest('[data-rm]');if(m){mode=m.dataset.rm;draw();return}
       if(t.closest('[data-rpaste]')){try{const x=await navigator.clipboard.readText();if(x){q('[data-rt]').value=x;fill(rcParse(x))}else toast('복사한 글이 없어요.')}catch(er){q('[data-rt]').focus();toast('글 칸을 길게 눌러 붙여넣어 주세요.')}return}
       if(t.closest('[data-rfile]')){q('[data-rdocf]').click();return}
       if(t.closest('[data-rparse]')){fill(rcParse(q('[data-rt]').value));return}
       if(t.closest('[data-rcam]')){q('[data-rcamf]').click();return}
       if(t.closest('[data-ralb]')){q('[data-ralbf]').click();return}
       if(t.closest('[data-rpdel]')){photo='';draw();return}
       if(t.closest('[data-rsave]')){const v={title:f('title').value.trim(),ing:f('ing').value.trim(),steps:f('steps').value.trim(),memo:f('memo').value.trim(),photo};if(!v.title){toast('요리 이름을 적어 주세요.');f('title').focus();return}
         const a=rcList();if(old){const x=a.find(y=>y.id===old.id);if(x)Object.assign(x,v)}else a.unshift({id:'rc'+Date.now().toString(36),date:dayKey(),...v});
         try{rcSave(a)}catch(er){toast('저장 공간이 부족해요. 사진을 빼고 저장해 주세요.');return}w.remove();toast('레시피를 저장했어요.');const sc=$('mealRecipeScreen');sc&&sc._render&&sc._render();return}
       if(t===w||t.closest('[data-x]'))w.remove()};
   };
   const rcView=id=>{const x=rcList().find(y=>y.id===id);if(!x)return;const w=document.createElement('div');w.className='fvc-wrap rc-wrap';
     const ing=x.ing?x.ing.split('\n').filter(Boolean):[],st=x.steps?x.steps.split('\n').filter(Boolean):[];
     w.innerHTML=`<div class="fvc-card rc-card rc-view" role="dialog"><div class="fvc-title">${RE(x.title)}</div>${x.photo?`<img class="rc-vimg" src="${x.photo}" alt="${RE(x.title)} 사진">`:''}${ing.length?`<div class="rc-h">재료</div><div class="rc-ing">${ing.map(i=>`<span>${RE(i)}</span>`).join('')}</div>`:''}${st.length?`<div class="rc-h">만드는 법</div><ol class="rc-steps">${st.map(i=>`<li>${RE(i)}</li>`).join('')}</ol>`:''}${x.memo?`<div class="rc-h">메모</div><p>${RE(x.memo)}</p>`:''}<div class="fvc-act"><button type="button" class="fam-act" data-redit>수정</button><button type="button" class="fam-act" data-x>닫기</button></div></div>`;
     document.body.append(w);w.onclick=e=>{const t=e.target;if(t.closest('[data-redit]')){w.remove();rcSheet(id);return}
       if(t===w||t.closest('[data-x]'))w.remove()}};
   const openRecipes=()=>{
     const old=$('mealRecipeSearchPopup');if(old){old.remove();return}
     const w=document.createElement('div');w.id='mealRecipeSearchPopup';w.className='fvc-wrap rc-wrap rc-book-wrap';
     w.innerHTML=`<div class="fvc-card rc-card rc-book-card" role="dialog" aria-label="레시피 북">
       <div class="rc-book-head"><div class="fvc-title">📖 레시피</div><div class="rc-book-head-actions"><button type="button" class="fam-act" data-recipe-mode data-pal="lav">선택 삭제</button><button type="button" class="fam-act rc-btn-a" data-x>닫기</button></div></div>
       <div class="rc-book-search"><input class="field" data-recipe-query placeholder="요리·재료 검색"><button type="button" class="fam-act rc-btn-a" data-recipe-search>검색</button></div>
       <div class="rc-book-list" data-recipe-results></div>
     </div>`;
     document.body.append(w);
     const q=w.querySelector('[data-recipe-query]'),results=w.querySelector('[data-recipe-results]'),modeBtn=w.querySelector('[data-recipe-mode]');
     const norm=x=>String(x||'').trim().toLocaleLowerCase();
     let searched=false,selecting=false,selected=new Set();
     const extractNames=value=>{
       const out=[];
       const walk=v=>{
         if(v==null)return;
         if(typeof v==='string'||typeof v==='number'){out.push(...splitMealMenuNames(String(v)));return}
         if(Array.isArray(v)){v.forEach(walk);return}
         if(typeof v==='object'){
           const preferred=['menu','menus','name','title','value','text','food','foods','items'];
           let used=false;preferred.forEach(k=>{if(k in v){used=true;walk(v[k])}});
           if(!used)Object.values(v).forEach(walk);
         }
       };
       walk(value);return out;
     };
     const getMealNames=()=>{
       const names=new Set(),mealRecords=read('mealsByDate',{})||{},legacy=read('meals',{})||{};
       const visit=obj=>Object.values(obj||{}).forEach(person=>Object.values(person||{}).forEach(v=>extractNames(v).forEach(n=>{if(n)names.add(n)})));
       visit(mealRecords);visit(legacy);return [...names].sort((a,b)=>a.localeCompare(b,'ko'));
     };
     const renderList=(term='')=>{
       const recipes=rcList().slice().sort((a,b)=>String(a.title||'').localeCompare(String(b.title||''),'ko'));
       const filteredRecipes=recipes.filter(x=>!term||norm(x.title).includes(norm(term))||norm(x.ing).includes(norm(term))||norm(x.steps).includes(norm(term)));
       if(!searched){
         modeBtn.textContent=selecting?(selected.size?`선택 삭제 (${selected.size})`:'선택 삭제'):'선택 삭제';
         results.innerHTML=recipes.length?recipes.map(recipe=>`<div class="rc-book-item">${selecting?`<label class="rc-select-check"><input type="checkbox" data-recipe-check="${RE(recipe.id)}" ${selected.has(recipe.id)?'checked':''}><span></span></label>`:''}<div class="rc-book-item-info"><b>${RE(recipe.title||'이름 없는 레시피')}</b><small>저장된 레시피</small></div><button type="button" class="fam-act rc-btn-a" data-recipe-open="${RE(recipe.id)}">레시피 보기</button></div>`).join(''):'<div class="muted rc-book-empty">아직 등록한 레시피가 없어요.</div>';
         return;
       }
       if(!term){results.innerHTML='<div class="muted rc-book-empty">검색어를 입력해 주세요.</div>';return}
       const meals=getMealNames(),filteredMeals=meals.filter(n=>norm(n).includes(norm(term)));
       const names=[...new Set([...filteredRecipes.map(x=>x.title),...filteredMeals])];
       if(!names.length){results.innerHTML='<div class="muted rc-book-empty">검색 결과가 없어요.</div>';return}
       results.innerHTML=names.map(name=>{
         const recipe=recipes.find(x=>norm(x.title)===norm(name));
         const isMeal=meals.some(n=>norm(n)===norm(name));
         return `<div class="rc-book-item"><div class="rc-book-item-info"><b>${RE(name)}</b><small>${recipe?'저장된 레시피':(isMeal?'식단에 입력한 메뉴':'검색한 메뉴')}</small></div>${recipe?`<button type="button" class="fam-act rc-btn-a" data-recipe-open="${RE(recipe.id)}">레시피 보기</button>`:`<button type="button" class="fam-act rc-btn-a" data-recipe-add="${RE(name)}">레시피 등록하기</button>`}</div>`;
       }).join('');
     };
     const renderHeader=()=>{modeBtn.textContent=searched?'목록으로':(selecting?(selected.size?`선택 삭제 (${selected.size})`:'선택 삭제'):'선택 삭제');if(searched)modeBtn.dataset.pal='o';else modeBtn.removeAttribute('data-pal');};
     renderList();
     modeBtn.onclick=()=>{
       if(searched){searched=false;selecting=false;selected.clear();q.value='';renderList();renderHeader();return}
       if(!selecting){selecting=true;selected.clear();renderList(q.value.trim());renderHeader();return}
       if(!selected.size){selecting=false;renderList();renderHeader();return}
       if(!confirm(`선택한 레시피 ${selected.size}개를 삭제할까요?`))return;
       rcSave(rcList().filter(x=>!selected.has(x.id)));selected.clear();selecting=false;searched=false;q.value='';renderList();renderHeader();toast('선택한 레시피를 삭제했어요.');
     };
     q.addEventListener('input',()=>{if(searched)renderList(q.value.trim())});
     const doSearch=()=>{const term=q.value.trim();if(!term){searched=true;selecting=false;selected.clear();renderList('');renderHeader();return}searched=true;selecting=false;selected.clear();renderList(term);renderHeader()};
     w.querySelector('[data-recipe-search]').onclick=doSearch;
     q.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();doSearch()}});
     results.addEventListener('change',e=>{
       const cb=e.target.closest('[data-recipe-check]');if(!cb)return;
       if(cb.checked)selected.add(cb.dataset.recipeCheck);else selected.delete(cb.dataset.recipeCheck);
       renderHeader();
     });
     results.addEventListener('click',e=>{
       const open=e.target.closest('[data-recipe-open]');if(open){rcView(open.dataset.recipeOpen);return}
       const add=e.target.closest('[data-recipe-add]');if(add)rcSheet(null,'write',add.dataset.recipeAdd);
     });
     w.onclick=e=>{if(e.target===w||e.target.closest('[data-x]'))w.remove()};
   };
   const openMealHistory=()=>{
     const screen=makeHistoryScreen('mealHistoryScreen','🍚 식단표 기록 보기');
     const T=['아침','점심','저녁'];
     const PEOPLE=d=>[...famMP(d,(read('mealsByDate',{})||{})[d]||{},0).map(n=>[n,T]),...(famReg('first')?[[familyProfile.firstName,T]]:[]),...(famReg('second')?[[familyProfile.secondName,T]]:[]),...(familyProfile.thirdName?[[familyProfile.thirdName,T]]:[]),...(familyProfile.fourthName?[[familyProfile.fourthName,T]]:[])];
     const loadRec=()=>{const all=read('mealsByDate',{}),legacy=read('meals',{}),r={...all};if(Object.keys(legacy).length&&!Object.keys(all).length)r[dayKey()]=legacy;return r};
     let records=loadRec();
     const dateList=()=>Object.keys(records).filter(d=>Object.values(records[d]||{}).some(person=>Object.values(person||{}).some(v=>String(v||'').trim()))).sort((a,b)=>b.localeCompare(a));
     let dates=dateList();
     const select=screen.querySelector('[data-history-month]'),results=screen.querySelector('[data-history-results]');
     select.innerHTML=monthOptions(dates).map(m=>`<option value="${m}">${m==='기록 없음'?m:m.replace('-','년 ' )+'월'}</option>`).join('');
     if(!screen.querySelector('[data-mh-react]'))screen.querySelector('[data-history-close]').insertAdjacentHTML('beforebegin','<button type="button" class="btn" data-mh-react>반응 보기</button><button type="button" class="btn" data-mh-recipe>레시피</button>');
     screen._edit=null;
     screen.querySelector('[data-mh-react]').onclick=e=>{e.stopPropagation();openMealReact()};screen.querySelector('[data-mh-recipe]').onclick=e=>{e.stopPropagation();openRecipes()};
     const notes=()=>read('mealNotes',{})||{};
     screen._render=()=>{
       records=loadRec();dates=dateList();
       const month=select.value,list=dates.filter(d=>d.slice(0,7)===month),nn=notes();
       results.innerHTML=list.length?list.map(d=>{
         const people=records[d]||{};
         if(screen._edit===d)return `<article class="family-history-card" data-edit-card="${d}"><div class="family-history-card-head"><b>${d}</b></div>${PEOPLE(d).map(([p,ts])=>`<div class="mh-erow"><b>${escapeHistory(p||'가족')}</b></div>${ts.map(t=>`<div class="mh-erow2"><span>${t}</span><input class="field" data-ef="${escapeHistory(p)}|${t}" value="${escapeHistory(people[p]?.[t]||'')}" placeholder="${t} 메뉴"></div>`).join('')}`).join('')}<div class="mh-ebtns"><button type="button" class="fam-act" data-meal-ecancel>취소</button><button type="button" class="fam-act" data-meal-esave="${d}">저장</button></div></article>`;
         /* 표 모양: 줄=사람, 칸=아침·점심·저녁. 메뉴는 쉼표마다 한 줄씩 */
         const TT=['아침','점심','저녁'],rows=[];
         PEOPLE(d).forEach(([person])=>{const pm=people[person]||{};if(!TT.some(t=>pm[t]))return;
           rows.push(`<div class="mh-row"><b class="mh-who">${escapeHistory(person||'가족')}</b>${TT.map(t=>{const v=pm[t];if(!v)return '<span class="mh-cell mh-none">-</span>';const nk=d+'|'+person+'|'+t,nt=nn[nk];const RC=rcList();return `<span class="mh-cell mh-meal" data-mh="${escapeHistory(nk)}">${splitMealMenuNames(v).map(x=>{const n2=nn[nk+'|'+x],hasR=RC.some(r=>(r.title||'').trim()===x);return `<i data-mm="${escapeHistory(x)}"${hasR?' class="has-rc"':''}>${escapeHistory(x)}${n2&&n2.r?`<em class="mh-r">${escapeHistory(n2.r)}</em>`:''}</i>`}).join('')}${nt&&nt.m?`<span class="mh-note">${escapeHistory(nt.m)}</span>`:''}</span>`}).join('')}</div>`)});
         const dd=new Date(d+'T12:00:00'),dLab=`${dd.getMonth()+1}월 ${dd.getDate()}일 <small>${'일월화수목금토'[dd.getDay()]}요일</small>`;
         return `<article class="family-history-card mh-card"><div class="family-history-card-head"><b>${dLab}</b><div><button type="button" class="fam-act" data-meal-edit="${d}">수정</button><button type="button" class="fam-act" data-meal-delete="${d}">삭제</button></div></div><div class="mh-table"><div class="mh-row mh-hd"><span></span>${TT.map(t=>`<span>${t}</span>`).join('')}</div>${rows.join('')}</div></article>`;
       }).join(''):'<p class="muted">선택한 달에 저장된 식단 기록이 없어요.</p>';
     };
     results.onclick=e=>{
       const mh=e.target.closest('[data-mh]');if(mh){
         const parts=mh.dataset.mh.split('|'),d=parts[0],person=parts[1],time=parts[2],raw=(records[d]||{})[person]?.[time]||'';
         const menus=splitMealMenuNames(raw);if(!menus.length)return;
         /* 메뉴 하나를 누르면: 그 메뉴의 반응 기록 / 레시피 보기·저장 */
         const mm=e.target.closest('[data-mm]');if(mm){const menu=mm.dataset.mm,rc=rcList().find(r=>(r.title||'').trim()===menu),key=d+'|'+person+'|'+time+'|'+menu,cur=((read('mealNotes',{})||{})[key]||{});
           const w2=document.createElement('div');w2.className='fvc-wrap mh-sheet';
           w2.innerHTML=`<div class="fvc-card" role="dialog"><div class="fvc-title">${escapeHistory(menu)}</div><p class="muted">${escapeHistory(person)} · ${escapeHistory(time)}${cur.r?` · ${escapeHistory(cur.r)}`:''}</p><div class="mh-mm-acts"><button type="button" class="btn" data-pal="pale" data-mm-react>반응 기록</button>${rc?`<button type="button" class="btn" data-pal="lav" data-mm-open>레시피 보기</button>`:`<button type="button" class="btn" data-pal="lav" data-mm-add>레시피 저장</button>`}</div><div class="fvc-act"><button type="button" class="fam-act" data-x>닫기</button></div></div>`;
           document.body.append(w2);w2.onclick=ev=>{if(ev.target===w2||ev.target.closest('[data-x]')){w2.remove();return}
             if(ev.target.closest('[data-mm-react]')){w2.remove();mealNoteSheet(key,menu,()=>screen._render());return}
             if(ev.target.closest('[data-mm-open]')){w2.remove();rcView(rc.id);return}
             if(ev.target.closest('[data-mm-add]')){w2.remove();rcSheet(null,'write',menu);return}};return}
         const w=document.createElement('div');w.className='fvc-wrap mh-sheet';
         w.innerHTML=`<div class="fvc-card" role="dialog"><div class="fvc-title">${escapeHistory(time)} 메뉴 선택</div><p class="muted">반응을 기록할 메뉴를 선택해 주세요.</p><div class="cp-chips" data-menu-pick>${menus.map(m=>`<button type="button" class="cp-chip" data-menu-choice="${escapeHistory(m)}">${escapeHistory(m)}</button>`).join('')}</div><div class="fvc-act"><button type="button" class="fam-act" data-x>닫기</button></div></div>`;
         document.body.append(w);w.onclick=ev=>{const b=ev.target.closest('[data-menu-choice]');if(b){const menu=b.dataset.menuChoice;w.remove();const key=d+'|'+person+'|'+time+'|'+menu;mealNoteSheet(key,menu,()=>screen._render());return}if(ev.target===w||ev.target.closest('[data-x]'))w.remove()};return
       }
       const edit=e.target.closest('[data-meal-edit]'),del=e.target.closest('[data-meal-delete]'),sv=e.target.closest('[data-meal-esave]'),cn=e.target.closest('[data-meal-ecancel]');
       if(edit){const d=edit.dataset.mealEdit;screen.hidden=true;const md=$('mealDate');selectedMealDate=d;if(md){md.value=d;md.dispatchEvent(new Event('input',{bubbles:true}));md.dispatchEvent(new Event('change',{bubbles:true}))}selectedMealDate=d;mealEditLoadedDate=d;renderMealEditor(mealsForDate(d));const ed=$('mealEditor');if(ed)ed.scrollIntoView({block:'start',behavior:'smooth'});const [yy,mm,dd]=d.split('-');if(typeof window.toast==='function')window.toast(`${+mm}월 ${+dd}일 식단을 불러왔어요. 고친 뒤 저장을 눌러 주세요.`);return}
       if(cn){screen._edit=null;screen._render();return}
       if(sv){const d=sv.dataset.mealEsave,all=read('mealsByDate',{});all[d]=all[d]&&typeof all[d]==='object'?all[d]:{};results.querySelectorAll('[data-ef]').forEach(i=>{const [p,t]=i.dataset.ef.split('|');(all[d][p]=all[d][p]||{})[t]=i.value.trim()});save('mealsByDate',all);if(d===dayKey())save('meals',all[d]);screen._edit=null;screen._render();if(typeof renderHomeMeals==='function')renderHomeMeals();return}
       if(del){const date=del.dataset.mealDelete;if(!confirm(date+' 식단 기록을 삭제할까요?'))return;const data=read('mealsByDate',{});delete data[date];save('mealsByDate',data);if(date===dayKey())save('meals',{});openMealHistory();if(typeof renderHomeMeals==='function')renderHomeMeals();}
     };
     screen.hidden=false;screen._render();screen._sync();
   };
   const openIngredientHistory=()=>{
     const screen=makeHistoryScreen('ingredientHistoryScreen','식재료 입력 기록 보기');
     screen.querySelector('.family-history-head').innerHTML='<strong>식재료 입력 기록 보기</strong>';
     if(!screen.querySelector('.ing-hacts'))screen.querySelector('[data-history-nav]').insertAdjacentHTML('afterend','<div class="ing-hacts"><button type="button" class="fam-act" data-ing-hedit>수정</button><button type="button" class="fam-act" data-ing-hclose>닫기</button></div>');
     const parse=k=>{try{const v=JSON.parse(localStorage.getItem(k)||'[]');return Array.isArray(v)?v:[]}catch{return []}};
     const months=()=>monthOptions(getIngredients().map(x=>x.date||'').filter(Boolean)),select=screen.querySelector('[data-history-month]'),results=screen.querySelector('[data-history-results]');
     select.innerHTML=months().map(m=>`<option value="${m}">${m==='기록 없음'?m:m.replace('-','년 ')+'월'}</option>`).join('');
     const CATS=['곡류','채소','과일','버섯','육류','해산물','달걀','콩·두부','유제품','견과·씨앗','양념','기타'];window.ING_CATS=CATS;
     screen._edit=false;screen._mode=screen._mode||'date';
     if(!screen.querySelector('.ing-modebar')){screen.querySelector('[data-history-nav]').insertAdjacentHTML('beforebegin','<div class="cp-chips ing-modebar">'+[['date','전체보기'],['month','월별'],['cat','분류순'],['pref','선호도순'],['names','이름만']].map(m=>`<button type="button" class="cp-chip" data-ing-mode2="${m[0]}">${m[1]}</button>`).join('')+'<button type="button" class="cp-chip ing-sb" data-ing-sch aria-label="검색"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15 15l5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button></div><input class="field ing-sq" data-ing-q placeholder="식재료 이름·메모로 찾기" hidden>');screen.querySelector('[data-ing-q]').addEventListener('input',e=>{screen._q=e.target.value.trim();screen._render()});
       screen.querySelector('.ing-modebar').onclick=e=>{if(e.target.closest('[data-ing-sch]')){const q=screen.querySelector('[data-ing-q]');q.hidden=!q.hidden;if(q.hidden){q.value='';screen._q=''}else q.focus();e.target.closest('[data-ing-sch]').classList.toggle('on',!q.hidden);return screen._render()}const b=e.target.closest('[data-ing-mode2]');if(!b)return;screen._mode=b.dataset.ingMode2;screen._render()}}
     const groups=(list,mode,fn)=>{if(mode==='month')return list.map(fn).join('');
       if(mode==='date'){const ds=[...new Set(list.map(x=>x.date||'날짜 미입력'))];return ds.map(d=>`<h4 class="ing-grp">${escapeHistory(d.replaceAll('-','.'))} <span>${list.filter(x=>(x.date||'날짜 미입력')===d).length}</span></h4>`+list.filter(x=>(x.date||'날짜 미입력')===d).map(fn).join('')).join('')}
       const key=mode==='cat'?x=>x.category||'기타':x=>String(Math.max(0,Math.min(5,+x.rating||0)));
       const order=mode==='cat'?CATS.concat([...new Set(list.map(key))].filter(c=>!CATS.includes(c))):['5','4','3','2','1','0'];
       const head=k=>mode==='cat'?escapeHistory(k):(+k?'★'.repeat(+k):'선호도 미입력');
       return order.filter(k=>list.some(x=>key(x)===k)).map(k=>`<h4 class="ing-grp">${head(k)} <span>${list.filter(x=>key(x)===k).length}</span></h4>`+list.filter(x=>key(x)===k).map(fn).join('')).join('')};
     const eb=screen.querySelector('[data-ing-hedit]');
     screen._render=()=>{
       const mode=screen._mode,month=select.value,all=getIngredients().map((x,i)=>({...x,_i:i})),list=all.filter(x=>mode!=='month'||(x.date||'').slice(0,7)===month).filter(x=>!screen._q||(String(x.name||'')+' '+String(x.memo||'')).includes(screen._q)).sort((a,b)=>(b.date||'').localeCompare(a.date||''));screen.querySelector('[data-history-nav]').hidden=mode!=='month';screen.querySelectorAll('[data-ing-mode2]').forEach(b=>b.classList.toggle('on',b.dataset.ingMode2===mode));
       eb.classList.toggle('on',screen._edit);eb.textContent=screen._edit?'저장':'수정';
       if(!list.length){results.innerHTML='<p class="muted">'+(mode==='month'?'선택한 달에':'아직')+' 저장된 식재료 기록이 없어요.</p>';return}
       if(mode==='names'&&!screen._edit){/* 이름만: 같은 식재료는 한 번만, 분류별로 칩 나열 */
         const by={};list.slice().sort((a,b)=>(a.date||'').localeCompare(b.date||'')).forEach(x=>{const n=String(x.name||'').trim();if(!n)return;const c=x.category||'기타';(by[c]=by[c]||{});const o=by[c][n]||(by[c][n]={n,first:x.date||'',cnt:0,r:0,alg:false});o.cnt++;o.r=Math.max(o.r,+x.rating||0);if(x.allergy)o.alg=true});
         const cats=CATS.concat(Object.keys(by).filter(c=>!CATS.includes(c))).filter(c=>by[c]);const tot=cats.reduce((a,c)=>a+Object.keys(by[c]).length,0);
         results.innerHTML=`<p class="ing-ntot">지금까지 먹어 본 식재료 <b>${tot}가지</b></p>`+cats.map(c=>{const it=Object.values(by[c]).sort((a,b)=>a.n.localeCompare(b.n,'ko'));return `<h4 class="ing-grp">${escapeHistory(c)} <span>${it.length}</span></h4><div class="ing-names">${it.map(o=>`<span class="ing-name${o.alg?' alg':''}" title="처음 ${escapeHistory(o.first)}">${escapeHistory(o.n)}${o.cnt>1?`<i>${o.cnt}</i>`:''}</span>`).join('')}</div>`}).join('')+`<p class="muted ing-nhint">숫자는 먹은 횟수예요 · 분홍 테두리는 알레르기 반응이 있었던 식재료예요</p>`;return}
       const cardOf=x=>{
         if(!screen._edit)return `<article class="family-history-card"><div class="family-history-card-head"><b>${escapeHistory(x.date||'날짜 미입력')} · ${escapeHistory(x.name||'')}</b></div><div class="family-history-meta">${escapeHistory(x.category||'기타')} ${x.age?`· ${escapeHistory(x.age)}일`:''} · 선호도 ${'★'.repeat(Math.max(0,Math.min(5,+x.rating||0)))}</div>${x.allergy?`<div class="family-history-note">알레르기 반응 있음${window.famAlg?famAlg.label(x):''}</div>`:''}${x.memo?`<div class="family-history-note">${escapeHistory(x.memo)}</div>`:''}</article>`;
         const cats=CATS.includes(x.category)?CATS:[...CATS,x.category].filter(Boolean);
         return `<article class="family-history-card" data-i="${x._i}"><div class="ing-erow"><input class="field" data-f="name" maxlength="24" value="${escapeHistory(x.name||'')}" placeholder="식재료명"><button type="button" class="fam-act" data-ing-del="${x._i}">삭제</button></div><div class="ing-erow"><input class="field" data-f="date" value="${escapeHistory(x.date||'')}"><input class="field" data-f="age" inputmode="numeric" maxlength="4" value="${escapeHistory(x.age||'')}" placeholder="도입 일수"></div><div class="ing-erow"><button type="button" class="field ing-catb" data-catb>${escapeHistory(x.category||'기타')} <span aria-hidden="true">⌄</span></button><span class="ing-rate" role="group" aria-label="선호도">${[1,2,3,4,5].map(n=>`<span role="button" tabindex="0" data-rn="${n}" class="${n<=(+x.rating||0)?'on':''}" aria-label="별 ${n}개">★</span>`).join('')}</span></div><div class="ing-erow"><label class="ing-chk"><input type="checkbox" data-f="allergy" ${x.allergy?'checked':''}>알레르기 반응 있음</label></div><div class="ing-alg"${x.allergy?'':' hidden'}>${window.famAlg?famAlg.html(x.allergyTypes||[],x.allergyEtc||'',true):''}</div><input class="field" data-f="memo" maxlength="80" value="${escapeHistory(x.memo||'')}" placeholder="메모"></article>`};
       results.innerHTML=groups(list,mode,cardOf);
       if(screen._edit)results.querySelectorAll('[data-f="date"]').forEach(i=>{try{FamilyPickers.date({input:i,label:'날짜 선택'})}catch(e){}});
     };
     if(!results._alg){results._alg=1;results.addEventListener('alg-change',e=>{const card=e.target.closest('[data-i]');if(!card)return;const a=getIngredients(),x=a[+card.dataset.i];if(!x)return;x.allergyTypes=e.detail.types;saveIngredients(a)})}
     results.onchange=e=>{const f=e.target.closest('[data-f]'),card=e.target.closest('[data-i]');if(!f||!card)return;const a=getIngredients(),x=a[+card.dataset.i];if(!x)return;const k=f.dataset.f;x[k]=f.type==='checkbox'?f.checked:k==='rating'?+f.value:f.value.trim();saveIngredients(a);if(k==='date'){select.innerHTML=months().map(m=>`<option value="${m}">${m==='기록 없음'?m:m.replace('-','년 ')+'월'}</option>`).join('');if(![...select.options].some(o=>o.value===(x.date||'').slice(0,7)))select.value=select.options[0].value;else select.value=(x.date||'').slice(0,7);screen._render();screen._sync()}};
     results.onclick=e=>{{const cb=e.target.closest('[data-catb]');if(cb){const card=cb.closest('[data-i]');const old=results.querySelector('.ing-catpop');if(old){const same=old.previousElementSibling===cb.parentElement;old.remove();if(same)return}const a=getIngredients(),x=a[+card.dataset.i];cb.parentElement.insertAdjacentHTML('afterend',`<div class="ing-catpop">${CATS.map(c=>`<button type="button" data-catpick="${c}" class="${(x&&x.category||'기타')===c?'on':''}">${c}</button>`).join('')}</div>`);return}const cp=e.target.closest('[data-catpick]');if(cp){const card=cp.closest('[data-i]'),a=getIngredients(),x=a[+card.dataset.i];if(x){x.category=cp.dataset.catpick;saveIngredients(a)}screen._render();return}}const rn=e.target.closest('[data-rn]'),rc=e.target.closest('[data-i]');if(rn&&rc){const a=getIngredients(),x=a[+rc.dataset.i];if(x){const n=+rn.dataset.rn;x.rating=(+x.rating||0)===n?0:n;saveIngredients(a);screen._render()}return}const del=e.target.closest('[data-ing-del]');if(del&&deleteIngredient(+del.dataset.ingDel)){select.innerHTML=months().map(m=>`<option value="${m}">${m==='기록 없음'?m:m.replace('-','년 ')+'월'}</option>`).join('');screen._render();screen._sync()}};
     eb.onclick=()=>{if(screen._edit){screen._edit=false;screen._render();try{screen._sync()}catch(e){}alert('저장되었습니다');return}screen._edit=true;screen._render()};
     screen.querySelector('[data-ing-hclose]').onclick=()=>{if(screen._edit){screen._edit=false;screen._render()}else screen.hidden=true};
     screen.hidden=false;screen._render();screen._sync();
   };
   $('mealsRecBtn')?.addEventListener('click',()=>{if(dietView.hidden)openIngredientHistory();else openMealHistory()});
   document.querySelectorAll('[data-open="meals"]').forEach(btn=>btn.addEventListener('click',resetMealMenu,true));
 }
 {const o=window.show;if(typeof o==='function')window.show=function(){document.querySelectorAll('.family-history-screen').forEach(e=>{e.hidden=true});return o.apply(this,arguments)}}
 // 식재료: 개별 버튼 제거, 체크 선택 후 일괄 작업
 let bulkMode=false;
 const bulkBar=document.createElement('div');bulkBar.className='ingredient-bulkbar';bulkBar.id='ingredientBulkBar';
 bulkBar.innerHTML='<button type="button" id="ingredientBulkToggle">선택 관리</button><button type="button" id="ingredientSelectAll" hidden>전체 선택</button><button type="button" id="ingredientBulkEdit" hidden>선택 수정</button><button type="button" id="ingredientBulkDelete" hidden>선택 삭제</button><span id="ingredientSelectedCount" class="muted"></span>';
 $('ingredientList')?.before(bulkBar);bulkBar.hidden=true;
 const ingForm=$('ingredientManager')?.querySelector('.ingredient-form'),ingListHead=$('ingredientManager')?.querySelector('.ingredient-list-head'),ingFilters=$('ingredientFilters'),ingList=$('ingredientList');
 if(ingForm&&ingList&&!$('ingredientModeChoice')){
   const mode=document.createElement('div');mode.id='ingredientModeChoice';mode.className='ingredient-mode-choice';mode.innerHTML='<button type="button" data-ing-mode="input">식재료 입력</button><button type="button" data-ing-mode="manage">식재료 관리</button>';
   document.querySelector('#ingredientEntryView .meal-subnav-head')?.after(mode);
   const inputPane=document.createElement('div');inputPane.id='ingredientInputPane';inputPane.className='ingredient-pane';inputPane.hidden=true;ingForm.before(inputPane);inputPane.append(ingForm);
   const managePane=document.createElement('div');managePane.id='ingredientManagePane';managePane.className='ingredient-pane';managePane.hidden=true;ingListHead?.before(managePane);
   const back=document.createElement('button');back.type='button';back.className='ingredient-pane-back';back.textContent='← 식재료 메뉴';back.dataset.ingBack='1';managePane.append(back);
   [ingListHead,ingFilters,bulkBar,ingList].forEach(el=>{if(el)managePane.append(el)});
   const inputBack=document.createElement('button');inputBack.type='button';inputBack.className='ingredient-pane-back';inputBack.textContent='← 식재료 메뉴';inputBack.dataset.ingBack='1';inputPane.prepend(inputBack);
   mode.hidden=true;inputPane.hidden=false;managePane.hidden=true;mode.addEventListener('click',e=>{const b=e.target.closest('[data-ing-mode]');if(!b)return;mode.hidden=true;inputPane.hidden=b.dataset.ingMode!=='input';managePane.hidden=b.dataset.ingMode!=='manage';});
   document.querySelector('#ingredientEntryView')?.addEventListener('click',e=>{if(!e.target.closest('[data-ing-back]'))return;inputPane.hidden=true;managePane.hidden=true;mode.hidden=false;});
 }
 function getIngredients(){
   const parse=k=>{try{const v=JSON.parse(localStorage.getItem(k)||'[]');return Array.isArray(v)?v:[]}catch(e){return []}};
   const legacy=parse('ingredients'),newer=parse('family_ingredients'),merged=[...legacy];
   newer.forEach(x=>{if(!merged.some(y=>(y.name||'')===(x.name||'')&&(y.date||'')===(x.date||'')))merged.push(x)});
   return merged;
 }
 function saveIngredients(a){try{localStorage.setItem('ingredients',JSON.stringify(a));localStorage.setItem('family_ingredients',JSON.stringify(a))}catch(e){}}
 const escI=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function drawIngredients(){
   const list=$('ingredientList');if(!list)return;
   const all=getIngredients();$('ingredientCount').textContent=`총 ${all.filter(x=>(x.child||'second')===(window.ingChild||'second')).length}개`;
   const filter=document.querySelector('#ingredientFilters button.active')?.dataset.ingredientFilter||'전체';
   const visible=all.map((x,i)=>({...x,_i:i})).filter(x=>(x.child||'second')===(window.ingChild||'second')&&(filter==='전체'||x.category===filter));
   list.innerHTML=visible.length?visible.map(x=>`<article class="ingredient-card" style="padding:13px;border:1px solid #eee5f1;border-radius:15px;background:#fffaff"><div style="display:flex;justify-content:space-between;gap:8px;padding-right:${bulkMode?'24px':'0'}"><b>${(x.name||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}</b>${bulkMode?`<input class="bulk-check" type="checkbox" data-ing-select="${x._i}" aria-label="선택">`:''}</div><div class="ingredient-meta"><span class="ingredient-badge">${escI(x.category||'기타')}</span> ${escI(x.date||'도입일 미입력')} ${x.age?`· ${escI(x.age)}일`:''}</div><div style="color:#dfb64d;letter-spacing:2px">${'★'.repeat(Math.max(0,Math.min(5,+x.rating||0)))}<span style="color:#ded9e2">${'★'.repeat(5-Math.max(0,Math.min(5,+x.rating||0)))}</span></div>${x.allergy?`<span class="ingredient-badge" style="background:#fff0f0;color:#bd6570">알레르기 반응 있음${window.famAlg?famAlg.label(x):''}</span>`:''}${x.memo?`<div class="ingredient-card-note">${escI(x.memo)}</div>`:''}<div class="ingredient-card-actions"><button type="button" data-ing-edit="${x._i}">수정</button><button type="button" data-ing-del="${x._i}">삭제</button></div></article>`).join(''):'<div class="muted">아직 기록한 식재료가 없어요.</div>';
   const ids=['ingredientSelectAll','ingredientBulkEdit','ingredientBulkDelete'];ids.forEach(id=>$(id).hidden=!bulkMode);$('ingredientBulkToggle').textContent=bulkMode?'선택 관리 닫기':'선택 관리';
   const n=list.querySelectorAll('[data-ing-select]:checked').length;$('ingredientSelectedCount').textContent=bulkMode?`${n}개 선택됨`:'';
 }
 window.renderFamilyIngredientRecords=drawIngredients;window.renderIngredients=drawIngredients;drawIngredients();$('ingredientFilters')?.addEventListener('click',e=>{const b=e.target.closest('[data-ingredient-filter]');if(!b)return;$('ingredientFilters').querySelectorAll('button').forEach(x=>x.classList.toggle('active',x===b));drawIngredients();});
 $('ingredientBulkToggle')?.addEventListener('click',()=>{bulkMode=!bulkMode;drawIngredients()});
 $('ingredientSelectAll')?.addEventListener('click',()=>{document.querySelectorAll('[data-ing-select]').forEach(x=>x.checked=true);drawSelectedCount()});
 $('ingredientList')?.addEventListener('change',e=>{if(e.target.matches('[data-ing-select]'))drawSelectedCount()});
 function drawSelectedCount(){const n=document.querySelectorAll('[data-ing-select]:checked').length;$('ingredientSelectedCount').textContent=`${n}개 선택됨`}
 $('ingredientBulkDelete')?.addEventListener('click',()=>{const ids=[...document.querySelectorAll('[data-ing-select]:checked')].map(x=>+x.dataset.ingSelect);if(!ids.length){alert('삭제할 식재료를 선택해 주세요.');return}if(!confirm(`선택한 ${ids.length}개 식재료를 삭제할까요?`))return;const a=getIngredients().filter((_,i)=>!ids.includes(i));saveIngredients(a);drawIngredients()});
 function editIngredient(i){const x=getIngredients()[i];if(!x)return;$('newIngredient').value=x.name||'';$('newIngredientDate').value=x.date||'';if($('ingredientDateTrigger'))$('ingredientDateTrigger').textContent=x.date?x.date.replaceAll('-','.'):'날짜 선택';$('newIngredientAge').value=x.age||'';$('newIngredientCategory').value=x.category||'';window.refreshIngredientCategoryPicker&&window.refreshIngredientCategoryPicker();$('newIngredientAllergy').checked=!!x.allergy;if(window.famAlg){famAlg.draw($('newIngAlgBox'),x.allergyTypes||[],x.allergyEtc||'');$('newIngAlgBox').hidden=!x.allergy}$('newIngredientMemo').value=x.memo||'';window.famSetStars&&famSetStars(+x.rating||3);window.__bulkIngredientEdit=i;const btn=$('addIngredient');if(btn)btn.textContent='저장';document.querySelectorAll('.family-history-screen').forEach(el=>el.hidden=true);if($('ingredientInputPane')){$('ingredientInputPane').hidden=false;$('ingredientManagePane').hidden=true;$('ingredientModeChoice').hidden=true}document.querySelector('#ingredientEntryView .ingredient-form')?.scrollIntoView({behavior:'smooth',block:'start'})}
 function deleteIngredient(i){const x=getIngredients()[i];if(!x||!confirm(`'${x.name||'식재료'}' 기록을 삭제할까요?`))return false;saveIngredients(getIngredients().filter((_,k)=>k!==i));drawIngredients();return true}
 $('ingredientBulkEdit')?.addEventListener('click',()=>{const ids=[...document.querySelectorAll('[data-ing-select]:checked')].map(x=>+x.dataset.ingSelect);if(ids.length!==1){alert('수정할 식재료를 한 개만 선택해 주세요.');return}editIngredient(ids[0])});
 $('ingredientList')?.addEventListener('click',e=>{const ed=e.target.closest('[data-ing-edit]'),del=e.target.closest('[data-ing-del]');if(ed)editIngredient(+ed.dataset.ingEdit);else if(del)deleteIngredient(+del.dataset.ingDel)});
 // 새 식재료 추가 핸들러를 수정/추가 공통 저장으로 교체
 let add=$('addIngredient');
 if(add){const cleanAdd=add.cloneNode(true);add.replaceWith(cleanAdd);add=cleanAdd;add.onclick=()=>{const name=$('newIngredient').value.trim();if(!name){alert('식재료명을 입력해 주세요.');return}const a=getIngredients(),date=$('newIngredientDate').value,category=$('newIngredientCategory').value;if(!category){alert('식재료 분류를 선택해 주세요.');$('ingredientCategoryTrigger')?.focus();return}const item={name,date,age:$('newIngredientAge').value,category,rating:(document.querySelectorAll('#newIngredientStars button.selected').length||3),allergy:$('newIngredientAllergy').checked,allergyTypes:$('newIngredientAllergy').checked&&window.famAlg?famAlg.get($('newIngAlgBox')).types:[],allergyEtc:$('newIngredientAllergy').checked&&window.famAlg?famAlg.get($('newIngAlgBox')).etc:'',memo:$('newIngredientMemo').value.trim()};if(Number.isInteger(window.__bulkIngredientEdit)){a[window.__bulkIngredientEdit]=item;window.__bulkIngredientEdit=null}else a.push(item);saveIngredients(a);['newIngredient','newIngredientAge','newIngredientMemo'].forEach(id=>$(id).value='');$('newIngredientAllergy').checked=false;if(window.famAlg){famAlg.draw($('newIngAlgBox'),[],'');$('newIngAlgBox').hidden=true}$('newIngredientDate').value='';categorySelect.value='';window.refreshIngredientCategoryPicker&&window.refreshIngredientCategoryPicker();if($('ingredientDateTrigger'))$('ingredientDateTrigger').textContent='날짜 선택';add.textContent='저장';bulkMode=false;drawIngredients();};}
 {const ad=$('addIngredient');if(ad&&!ad.parentElement.classList.contains('meal-save-row')){const r=document.createElement('div');r.className='meal-save-row';ad.before(r);r.append(ad)}}
 // 기존 별점 변수/클릭 상태에서 현재 선택값 읽기
 const stars=$('newIngredientStars');if(stars){stars.addEventListener('click',e=>{const r=e.target.closest('[data-rating]');if(r)window.__ingredientRating=+r.dataset.rating})}
 const ingredientDateTrigger=FamilyPickers.date({input:$('newIngredientDate'),triggerId:'ingredientDateTrigger',label:'날짜 선택'});if($('newIngredientDate')&&!$('newIngredientDate').value){$('newIngredientDate').value=dayKey();if(ingredientDateTrigger)ingredientDateTrigger.textContent=dayKey().replaceAll('-','.');}

 // 선택한 자녀의 현재 태어난 지 일수 표시
 function refreshIngredientBirthAge(){
   const box=$('ingredientBirthAgeBadge');if(!box)return;
   const p=typeof familyProfile!=='undefined'&&familyProfile?familyProfile:{};
   const key=window.ingChild||'second';
   const birth=({first:p.firstDob,second:p.secondDob,third:p.thirdDob,fourth:p.fourthDob})[key]||'';
   const name=({first:p.firstName,second:p.secondName,third:p.thirdName,fourth:p.fourthName})[key]||({first:'첫째',second:'둘째',third:'셋째',fourth:'넷째'})[key];
   if(!birth){box.textContent=name+' 생년월일 미등록';return}
   const a=new Date(birth+'T12:00:00'),b=new Date(new Date().toISOString().slice(0,10)+'T12:00:00');
   const days=Math.floor((b-a)/86400000)+1;
   box.textContent=days>0?`${name} 태어난 지 ${days}일`:`${name} 생년월일을 확인해 주세요`;
 }
 function ingAgeAuto(){const inp=$('newIngredientAge'),dv=$('newIngredientDate')?.value;if(!inp||!dv)return;
   const p=typeof familyProfile!=='undefined'&&familyProfile?familyProfile:{},key=window.ingChild||'second';
   const birth=({first:p.firstDob,second:p.secondDob,third:p.thirdDob,fourth:p.fourthDob})[key]||'';if(!birth)return;
   const n=Math.floor((new Date(dv+'T12:00:00')-new Date(birth+'T12:00:00'))/86400000)+1;inp.value=n>0?n:''}
 window.ingAgeAuto=ingAgeAuto;['input','change'].forEach(ev=>$('newIngredientDate')?.addEventListener(ev,ingAgeAuto));
 window.refreshIngredientBirthAge=()=>{refreshIngredientBirthAge();ingAgeAuto()};window.refreshIngredientBirthAge();
 // 테마에 맞춘 분류 선택 메뉴: 자동분류 없이 명시적으로 선택
 const categorySelect=$('newIngredientCategory'),categoryTrigger=$('ingredientCategoryTrigger'),categoryMenu=$('ingredientCategoryMenu');
 if(categorySelect&&categoryTrigger&&categoryMenu){
   const categoryNames=[...categorySelect.options].filter(o=>o.value).map(o=>o.value);
   const closeCategoryMenu=()=>{categoryMenu.hidden=true;categoryTrigger.setAttribute('aria-expanded','false')};
   const paintCategoryMenu=()=>{
     categoryMenu.innerHTML=categoryNames.map(v=>`<button type="button" role="option" aria-selected="${categorySelect.value===v}" class="${categorySelect.value===v?'selected':''}" data-ing-category="${v}">${v}</button>`).join('');
     categoryTrigger.innerHTML=`${categorySelect.value||'분류 선택'} <span aria-hidden="true">⌄</span>`;
   };
   paintCategoryMenu();
   categoryTrigger.addEventListener('click',()=>{
     const open=categoryMenu.hidden;categoryMenu.hidden=!open;categoryTrigger.setAttribute('aria-expanded',String(open));
   });
   categoryMenu.addEventListener('click',e=>{
     const b=e.target.closest('[data-ing-category]');if(!b)return;
     categorySelect.value=b.dataset.ingCategory;paintCategoryMenu();closeCategoryMenu();
   });
   document.addEventListener('click',e=>{if(!e.target.closest('.ingredient-category-field'))closeCategoryMenu()});
   window.refreshIngredientCategoryPicker=paintCategoryMenu;
 }

 const mealDateInput=$('mealDate');const mealDateTrigger=FamilyPickers.date({input:mealDateInput,triggerId:'mealDateTrigger',label:'식단 날짜 선택'});
 if(mealDateTrigger)mealDateTrigger.hidden=true;
 if(mealDateInput){const syncSelectedMealDate=()=>{const picked=normalizeMealDate(mealDateInput.value);if(!picked)return;selectedMealDate=picked;mealEditLoadedDate='';renderMealEditor({});};mealDateInput.addEventListener('input',syncSelectedMealDate);mealDateInput.addEventListener('change',syncSelectedMealDate);if(!normalizeMealDate(mealDateInput.value)){mealDateInput.value=selectedMealDate||dayKey();}}
})();
