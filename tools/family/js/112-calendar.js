
/* ===== 캘린더 색: 전에 쓴 색 다시 쓰기 + 색 이름표(생일·병원 등) ===== */
(function(){
 const $=id=>document.getElementById(id),E=x=>String(x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const J=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')||d}catch(e){return d}};
 const ok=c=>/^#[0-9a-fA-F]{6}$/.test(c||''),PAL=['#C9B6F2','#F4A7C6','#F6D98A','#A8D8C8','#9FC3E8','#F2B8A2','#829FB8'];let edit=false,adding=false,hist=false;
 /* 이름표별 저장된 내역: 같은 색으로 저장한 일정·기념일을 날짜순으로 */
 const RL={daily:'매일',weekly:'매주',monthly:'매달',yearly:'매년',lunar:'매년(음력)'};
 function histHtml(tags){const a=J('family_calendarEntries',[]);
  return `<div class="ccm-hist">${tags.map(t=>{const col=String(t.c).toUpperCase();const L=a.map((x,i)=>({x,i})).filter(o=>o.x&&String(o.x.color||'').toUpperCase()===col&&(o.x.text||'').trim()).sort((p,q)=>String(p.x.date||'').slice(5).localeCompare(String(q.x.date||'').slice(5)));
   return `<div class="ccmh-g"><div class="ccmh-n"><i style="background:${t.c}"></i>${E(t.n)} <small>${L.length}개</small></div>${L.length?L.map(({x,i})=>{const d=String(x.date||''),an=x.type==='anniversary';return `<button type="button" class="ccmh-it" data-ccmhi="${i}" data-d="${E(d)}"><span class="ccmh-d">${d?`${+d.slice(5,7)}월 ${+d.slice(8,10)}일`:'날짜 없음'}</span><span class="ccmh-t">${E(x.text)}</span><em class="${an?'an':'ev'}">${an?'기념일':'일정'}</em>${x.repeat&&x.repeat!=='none'?`<small class="ccmh-r">${RL[x.repeat]||'반복'}</small>`:`<small class="ccmh-r">${d.slice(2,4)}년</small>`}</button>`}).join(''):'<div class="ccmh-none">이 색으로 저장한 내용이 아직 없어요</div>'}</div>`}).join('')}</div>`}
 const cur=()=>String(($('calendarEntryColor')||{}).value||'').toUpperCase();
 function used(){/* 일정에 쓴 색 (최근 일정 순) + 그 색을 쓴 일정 이름 */const m=new Map();const a=J('family_calendarEntries',[]);for(let i=a.length-1;i>=0;i--){const x=a[i];const c=String(x&&x.color||'').toUpperCase();if(!ok(c)||PAL.includes(c))continue;if(!m.has(c))m.set(c,[]);const L=m.get(c);if(x.text&&L.length<3&&!L.includes(x.text))L.push(x.text)}return [...m.entries()].slice(0,10)}
 function draw(){const h=$('calColorMine');if(!h)return;const tags=J('family_calColorTags',[]),u=used(),c=cur();
  h.innerHTML=`${u.length?`<div class="ccm-h">전에 쓴 색 <small>눌러서 다시 쓰기</small></div><div class="ccm-used">${u.map(([col,ns])=>`<button type="button" class="ccm-u${col===c?' on':''}" data-ccm="${col}" title="${E(ns.join(', '))}"><i style="background:${col}"></i><span>${E(ns[0]||col)}</span></button>`).join('')}</div>`:''}
  <div class="ccm-h">색 이름표 <small>자주 쓰는 색에 이름을 붙여 두세요</small>${tags.length?`<span class="ccm-btns"><button type="button" class="ccm-e${hist?' on':''}" data-ccmh>${hist?'닫기':'내역'}</button><button type="button" class="ccm-e" data-ccme>${edit?'완료':'편집'}</button></span>`:''}</div>
  <div class="ccm-tags">${tags.map((t,i)=>`<button type="button" class="ccm-t${edit?' del':''}${t.c===c&&!edit?' on':''}" data-ccmt="${i}"><i style="background:${t.c}"></i>${E(t.n)}${edit?' ✕':''}</button>`).join('')}<button type="button" class="ccm-t add" data-ccma>＋ 지금 색 저장</button></div>
  ${hist&&tags.length?histHtml(tags):''}
  ${adding?`<div class="ccm-in"><i style="background:${ok(c)?c:'#ccc'}"></i><input class="field" id="ccmName" maxlength="10" placeholder="예: 생일, 병원, 여행"><button type="button" class="btn" data-ccms>저장</button></div>`:''}`;
  if(adding)setTimeout(()=>{const n=$('ccmName');n&&n.focus()},50)}
 const apply=c=>{if(window.famCalSetColor)famCalSetColor(c);else{const i=$('calendarEntryColor');if(i){i.value=c;i.dispatchEvent(new Event('input',{bubbles:true}))}}setTimeout(draw,30)};
 document.addEventListener('click',e=>{const t=e.target;if(!t.closest||!t.closest('#calColorMine'))return;let b;
  if(b=t.closest('[data-ccm]'))return apply(b.dataset.ccm);
  if(t.closest('[data-ccme]')){edit=!edit;return draw()}
  if(t.closest('[data-ccma]')){if(!ok(cur())){alert('먼저 색을 골라 주세요.');return}adding=!adding;return draw()}
  if(t.closest('[data-ccmh]')){hist=!hist;return draw()}
  if(b=t.closest('[data-ccmhi]')){const i=+b.dataset.ccmhi;hist=false;if(typeof window.editCalendarEntry==='function')window.editCalendarEntry('calendarEntries',i,b.dataset.d||'');setTimeout(draw,60);return}
  if(t.closest('[data-ccms]')){const n=($('ccmName').value||'').trim();if(!n){$('ccmName').focus();return}const a=J('family_calColorTags',[]).filter(x=>x.n!==n);a.push({n,c:cur()});localStorage.setItem('family_calColorTags',JSON.stringify(a));adding=false;return draw()}
  if(b=t.closest('[data-ccmt]')){const a=J('family_calColorTags',[]),x=a[+b.dataset.ccmt];if(!x)return;if(edit){if(!confirm(`‘${x.n}’ 이름표를 지울까요?`))return;a.splice(+b.dataset.ccmt,1);localStorage.setItem('family_calColorTags',JSON.stringify(a));if(!a.length)edit=false;return draw()}return apply(x.c)}});
 document.addEventListener('keydown',e=>{if(e.target&&e.target.id==='ccmName'&&e.key==='Enter'){e.preventDefault();const b=document.querySelector('[data-ccms]');b&&b.click()}});
 document.addEventListener('input',e=>{if(e.target&&(e.target.id==='calendarEntryColor'||e.target.id==='calendarEntryColorPicker'))setTimeout(draw,30)});
 document.addEventListener('pointerup',e=>{if(e.target&&e.target.closest&&e.target.closest('#calendarColorSwatches'))setTimeout(draw,60)});
 const go=()=>{const f=$('calendarEntryForm');if(!f)return setTimeout(go,500);new MutationObserver(()=>{if(!f.classList.contains('hidden')){edit=false;adding=false;draw()}}).observe(f,{attributes:true,attributeFilter:['class']});draw()};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
/* ===== 캘린더 반복: 반복 방식 설명 + 계속 반복/종료일 + 음력 매년 ===== */
(function(){
 const $=id=>document.getElementById(id),WD=['일','월','화','수','목','금','토'];let mode='forever';
 function sync(){const r=$('calendarRepeat'),box=$('calRepBox');if(!r||!box)return;const v=r.value||'none';box.hidden=v==='none';if(v==='none')return;
  const ds=($('calendarEntryStartDate')&&$('calendarEntryStartDate').value)||window.selectedCalendarDate||'';const d=ds?new Date(ds+'T12:00:00'):null;let h='';
  if(d){const m=d.getMonth()+1,dd=d.getDate();
   if(v==='daily')h='<b>매일</b> 반복돼요';else if(v==='weekly')h=`<b>매주 ${WD[d.getDay()]}요일</b>마다 반복돼요`;else if(v==='monthly')h=`<b>매달 ${dd}일</b>마다 반복돼요`;else if(v==='yearly')h=`<b>매년 ${m}월 ${dd}일</b>마다 반복돼요`;
   else if(v==='lunar'){const l=window.famLunarOf?famLunarOf(ds):'';if(l){const [lm,ld]=l.replace(/^윤/,'').split('.');h=`<b>음력 ${lm}월 ${ld}일</b>마다 반복돼요${l.startsWith('윤')?'<br>(윤달 날짜라 보통 달의 같은 날로 반복해요)':''}`}else h='이 폰에서는 음력을 계산할 수 없어요'}}
  $('calRepHint').innerHTML=h;const end=$('calendarRepeatEnd');if(end&&end.value)mode='until';
  document.querySelectorAll('#calRepBox [data-rp]').forEach(b=>b.classList.toggle('on',b.dataset.rp===mode));$('calRepEndWrap').hidden=mode!=='until'}
 window.calRepSync=sync;
 document.addEventListener('click',e=>{const b=e.target.closest('#calRepBox [data-rp]');if(!b)return;mode=b.dataset.rp;if(mode==='forever'){const end=$('calendarRepeatEnd');if(end){end.value='';end.dispatchEvent(new Event('change',{bubbles:true}))}}sync()});
 document.addEventListener('change',e=>{if(e.target&&/^(calendarRepeat|calendarEntryStartDate|calendarRepeatEnd)$/.test(e.target.id))sync()});
 document.addEventListener('input',e=>{if(e.target&&/^(calendarRepeat|calendarEntryStartDate)$/.test(e.target.id))sync()});
 const go=()=>{const f=$('calendarEntryForm');if(!f)return setTimeout(go,500);new MutationObserver(()=>{if(!f.classList.contains('hidden')){const end=$('calendarRepeatEnd');mode=end&&end.value?'until':'forever';sync()}}).observe(f,{attributes:true,attributeFilter:['class']});setInterval(()=>{if(!f.classList.contains('hidden'))sync()},1500)};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
