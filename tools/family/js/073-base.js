
(()=>{
 /* 최종 팔레트: 색 정의는 CSS([data-pal]), 여기서는 역할만 지정 */
 const MAP={'244,237,252|224,210,245':'lav','241,236,249|223,212,242':'lav','239,235,249|220,211,242':'lav','236,226,249|224,210,245':'lav','253,241,246|244,219,232':'pink','251,233,242|239,201,221':'pink','217,201,245|244,182,210':'pink','255,247,214|247,231,168':'butter','255,249,222|246,225,154':'butter','251,243,216|245,229,169':'butter','251,244,215|246,230,165':'butter','249,245,254|236,226,249':'pale'};

const OV=[['[data-ev-mv],.lgdc-nav .btn,[data-tl-mv]','pink'],['.tl-open','lav'],['.tl-sheet [data-x]','pale'],['[data-pm-scan],[data-pm-my],[data-pm-add]','white'],['#pmSave','lav'],['[data-pm-rdel]','pale'],['[data-pm-del]','pale'],['.lgh-sheet [data-ok],.lgh-sheet [data-see],.lgh-sheet [data-xl],[data-st-new],[data-ev-new],[data-sv-new],[data-ac-new],[data-st-copy]','lav'],['.lgh-sheet [data-x],[data-st-edit],.lgh-menu [data-sd-set]','pale'],['.lgh-sheet [data-del],[data-st-close]','pink'],['#micPermissionLater','pale'],['#micPermissionAllow','lav'],['.hw-mv','pale'],['#tvLimitEdit','pale'],['#tvGo,.tw-go','lav'],['#tvStop,.tw-stop','pink'],['.tvm-again','pale'],['.tvm-ok','lav'],['#calOcrBtn','blush'],['#calSmsBtn','pink'],['.ci-card [data-ci="go"]','lav'],['.ci-opt','lav'],['.ci-paste','pale'],['.ci-row [data-ci="go"]','lav'],['.fam-wg .fw-btn,.fw-quick .fw-save','lav'],['.fw-quick .fq-hold','pink'],['.fq-holdbtn','pink'],['#todayMonth','blush'],['.md-tl-foot [data-mt="cancel"]','pale'],['.md-tl-foot [data-mt="dodel"],.md-tl-foot [data-mt="dosave"]','lav'],['#meds.md-view #mdModeBtn,#mdWriteBtn','blush'],['#backFromMenstrual,#menstrualStartToday,#calendarAddFromDetail,.cal-add2','pink'],['#menstrualSaveStart,#menstrualSaveEnd,#menstrualHistory [data-period-delete],[data-scan-use],[data-plan-del]','lav'],['[data-scan-plan]','blush'],['#mdScanBtn,#mdTempHead,#mdPlanBtn,#mdMyBtn','white'],['#growthNav [data-growth-view="chart"]','blush'],['#mdModeBtn,#mdGraphBtn,#growthNav [data-growth-view="records"]','pink'],['.tile.pink','pink'],['#prevMonth,#nextMonth,#lgPrev,#lgNext,.fam-mb,.family-date-month button','pink'],['#profileAddThird','pale'],['#profileAddDday','lav'],['#growth [data-growth-child]','white'],['.fp-btn,[data-md-temp]','white'],['#calendarSearchToggle,#calendarModalClose,.ingredient-pane-back,#ingredientBulkBar button,#tlWPrev,#tlWNext,#syncGoogleLogin,#syncCreateFamily,#syncJoinFamily,#syncPermBtn,#syncWidgetBtn,#syncLogout,#ingredientModeChoice [data-ing-mode]:first-child','lav'],['#calendarSearchClear,#ingredientFilters button','white'],['#mealsRecBtn','pink'],['#saveMeals,#addIngredient','lav'],['#calendarAllDay,#cancelCalendarEntry','pale'],['#mealEntryChoice [data-meal-dest].selected','sel'],['.lgcm-h [data-ord]','lav'],['.lgcm-f [data-sv]','pale'],['.lgcm-f [data-x]','lav'],['#clothChildTabs button:not(.active)','white'],['.family-date-actions [data-cancel]','pale'],['.family-date-actions [data-ok]','lav'],['#lgSms','pink'],['#tlModeBtn','pink'],['#mdModeBtn','pink'],['#familyVoiceInputBtn,.pf-close,.fvs-again [data-fvs-ex]','pale'],['.fvs-again [data-fvs-mic]','lav'],['#openFamilyProfile,[data-mo-alb],#pfReg2Add,#hwOpen,#stConnect,#cdActs [data-cd="cancel"],.cd-ed,#tlStudyStop,#tlChkAlb,#cdActs [data-cd="del"]','lav'],['#lgRcpt','blush'],['#tlDetBtn,.fb-primary','lav'],['#tlCfg,.md-pl-clr,#mealOcrBtn,[data-mo-cam],.meal-split,#gwHoldBtn,.tl-cfg [data-x],#tlCalcBtn,.dev-nav .btn,#tlStudyGo,#tlChkCam,#tlVacAdd,#cdActs [data-cd="edit"]','pale'],['#mdWriteBtn','blush'],['.lgcm-pick','white'],['[data-pok]','lav'],['[data-pno]','pale'],['#footInsta','blush'],['.fb-secondary','pale'],['#mdMyImp,[data-my-edit],[data-my-delsel],[data-mh-react]','pale'],['[data-mh-recipe],[data-rc-add],[data-rparse],[data-ralb]','lav'],['[data-rpaste],[data-rfile],[data-rcam],[data-rpdel]','pale'],['#mdMyAdd,[data-my-use]','lav'],['#syncShareInvite,#syncQrInvite','pale'],['.apku [data-later]','pale'],['.apku [data-go]','lav'],['.perm-help [data-open-set]','lav'],['#tlSleepStart','pale'],['#tlSleepWake','lav'],['#lgCatBtn','pale'],['#lgSave','lav'],['[data-lg-hact="edit"]','pale'],['[data-lg-hact="cancel"]','pale'],['[data-lg-hact="save"]','pale'],['[data-lg-hact="bulkdel"]','lav'],['[data-lg-hact="del"]','lav'],['#addShop','lav'],['.mc-tools [data-mc-rot]','pale'],['.mc-tools [data-mc-all]','lav'],['.lg-fx-add','lav'],['[data-mm-react]','pale'],['[data-mm-open],[data-mm-add]','lav'],['.lg-fx-step .btn','pink']];
 const FRONT=new Set(['취소','수정']),BACK=new Set(['저장','삭제','추가','완료','닫기']);
 const key=e=>{const c=getComputedStyle(e),m=[...(c.backgroundImage+' '+c.backgroundColor).matchAll(/rgba?\(([^)]+)\)/g)].map(x=>x[1].split(',').slice(0,3).map(v=>+v.trim()).join(','));return m.length>=2?m[0]+'|'+m[1]:''};
 function flat(e){
  if(e.hasAttribute('data-calendar-color')||e.closest('.tile')||e.matches('.fam-swatch,[data-color],.calendar-color-swatch,#calendarEntryColor *'))return '';
  const c=getComputedStyle(e);if(c.backgroundImage!=='none')return '';
  const m=c.backgroundColor.match(/rgba?\(([^)]+)\)/);if(!m)return '';const v=m[1].split(',').map(Number);if(v.length>3&&v[3]<.9)return '';
  const [r,g,b]=v,mx=Math.max(r,g,b),mn=Math.min(r,g,b);
  if(mn>=246)return e.tagName==='BUTTON'?'white':'';
  if(mx-mn<12)return '';
  let h;if(mx===r)h=((g-b)/(mx-mn)+6)%6*60;else if(mx===g)h=((b-r)/(mx-mn)+2)*60;else h=((r-g)/(mx-mn)+4)*60;
  if(h>=35&&h<75)return 'butter';
  if(h>=240&&h<290)return 'lav';
  if(h>=290||h<15)return mx-mn>6&&mx>200?'pink':'';
  return '';
 }
 const SEL='button,.btn,.cp-chip,.tab,.cal-cell b',ACT=new Set(['수정','삭제','취소','저장','닫기','추가','완료']);
 const skip=e=>!!e.closest('.fam-sheet');
 function mark(b){const t=(b.textContent||'').trim();if((ACT.has(t)||b.matches('#mealsRecBtn,#tlModeBtn,#mdModeBtn,#lgRcpt,#lgSms,#menstrualStartToday,#backFromMenstrual,#calendarModalClose,.fp-btn,#profileSave,.fb-primary,.fb-secondary,#tlCfg'))&&b.matches('button,.btn,.tab')&&!b.classList.contains('fam-act'))b.classList.add('fam-act')}
 function role(e){
  const t=(e.textContent||'').trim();
  const ON=/(^|\s)(on|active|selected)(\s|$)/;
  if(e.matches('.tile')&&(ON.test(e.className)||e.classList.contains('is-active')))return 'butter';
  const ov=OV.find(o=>e.matches(o[0]));if(ov)return ['lav','butter','white'].includes(ov[1])&&ON.test(e.className)&&!e.classList.contains('fam-act')&&!e.closest('.tile')?'sel':ov[1];
  if(e.classList.contains('fam-act')){
   const partner=[...(e.parentElement?e.parentElement.children:[])].some(s=>s!==e&&s.classList&&s.classList.contains('fam-act')&&s.offsetParent);
   if(partner&&FRONT.has(t))return 'pale';
   if(BACK.has(t))return 'lav';
  }
  if(e.matches('.family-date-grid button.selected,.cal-cell.selected b'))return 'pink';
  if(/(^|\s)(on|active|selected)(\s|$)/.test(e.className)&&!e.classList.contains('fam-act')&&e.matches('.cp-chip,[data-growth-child],#clothChildTabs button'))return 'sel';
  const r=MAP[key(e)]||flat(e);
  return (r==='lav'||r==='butter')&&/(^|\s)(on|active|selected)(\s|$)/.test(e.className)&&!e.classList.contains('fam-act')&&!e.closest('.tile')?'sel':r;
 }
 /* 한 번에: 표시 -> 기존 색 해제 -> 역할 계산 -> 적용 (중간에 화면이 그려지지 않음) */
 function apply(els){
  els=els.filter(e=>!skip(e));
  els.forEach(e=>{mark(e);e.removeAttribute('data-pal')});
  const res=els.map(role);
  els.forEach((e,i)=>{if(res[i])e.setAttribute('data-pal',res[i])});
  els.forEach(bdr);
 }
 /* 흰 그라데이션 = 옅은 테두리(bw), 색 있는 버튼 = 테두리 없음(bc) */
 const rgbs=v=>[...String(v).matchAll(/rgba?\(([^)]+)\)/g)].map(m=>m[1].split(',').map(Number)).filter(a=>a.length<4||a[3]>0.05);
 function bdr(el){
  if(!el.matches('button,.btn,.cp-chip'))return;
  const set=(w,c)=>{ if(el.classList.contains('bw')!==w)el.classList.toggle('bw',w); if(el.classList.contains('bc')!==c)el.classList.toggle('bc',c); };
  if(el.classList.contains('tile')||el.closest('.tile')){set(false,true);return}
  const cs=getComputedStyle(el),c=rgbs(cs.backgroundImage+' '+cs.backgroundColor);
  if(!c.length){set(false,false);return}
  const white=c.every(v=>Math.min(v[0],v[1],v[2])>=238);
  set(white,!white);
 }
 const run=()=>apply([...document.querySelectorAll(SEL)]);
 /* 새로 생기거나 바뀐 버튼은 그리기 전에 바로 처리 */
 new MutationObserver(ms=>{
  const set=new Set(),add=n=>{if(n.nodeType!==1)return;if(n.matches(SEL))set.add(n);n.querySelectorAll(SEL).forEach(x=>set.add(x))};
  ms.forEach(m=>{if(m.type==='childList'){m.addedNodes.forEach(add);if(m.target.nodeType===1&&m.target.matches(SEL))set.add(m.target)}else add(m.target)});
  [...set].forEach(e=>{const p=e.parentElement;if(p)[...p.children].forEach(x=>{if(x.matches(SEL))set.add(x)})});
  if(window.famLayout)window.famLayout();
  if(set.size)apply([...set]);
 }).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class','hidden']});
 document.addEventListener('click',()=>Promise.resolve().then(run),true);setInterval(run,1500);run();
})();
