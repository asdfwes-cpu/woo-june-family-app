
(()=>{
 const $q=id=>document.getElementById(id);
 const pad=n=>String(n).padStart(2,'0');
 const iso=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
 const today=()=>{try{return new Date(dayKey()+'T12:00:00')}catch{return new Date()}};
 const DOW={'일':0,'월':1,'화':2,'수':3,'목':4,'금':5,'토':6};
 const KO_NUM={'한':1,'두':2,'세':3,'네':4,'다섯':5,'여섯':6,'일곱':7,'여덟':8,'아홉':9,'열':10,'열한':11,'열두':12};
 const addDays=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
 function parse(raw){
  let t=raw.replace(/\s+/g,' ').trim(),rest=t,base=today(),date=null,time='',allDay=false;
  const cut=re=>{const m=rest.match(re);if(m)rest=rest.replace(re,' ');return m};
  let m;
  if(cut(/하루\s*종일/))allDay=true;
  if(m=cut(/(오늘|내일|모레|글피)/))date=addDays(base,{오늘:0,내일:1,모레:2,글피:3}[m[1]]);
  else if(m=cut(/(이번\s*주|다음\s*주|담주|다다음\s*주)?\s*(일|월|화|수|목|금|토)요일/)){
   const wk=(m[1]||'').replace(/\s/g,''),d0=new Date(base),cur=d0.getDay(),want=DOW[m[2]];
   const monday=addDays(d0,-((cur+6)%7)),off=wk==='다음주'||wk==='담주'?7:wk==='다다음주'?14:0;
   date=addDays(monday,off+((want+6)%7));
   if(!wk&&date<d0)date=addDays(date,7);
  }
  else if(m=cut(/(\d{1,2})\s*월\s*(\d{1,2})\s*일/)){date=new Date(base.getFullYear(),+m[1]-1,+m[2],12);if(date<addDays(base,-30))date.setFullYear(date.getFullYear()+1)}
  else if(m=cut(/(?:이번\s*달\s*)?(\d{1,2})\s*일(?!정)/)){date=new Date(base.getFullYear(),base.getMonth(),+m[1],12)}
  let ap='';
  if(m=cut(/(오전|오후|아침|저녁|밤|새벽|낮)?\s*(\d{1,2}|한|두|세|네|다섯|여섯|일곱|여덟|아홉|열한|열두|열)\s*시\s*(반|(\d{1,2})\s*분)?/)){
   let h=isNaN(+m[2])?KO_NUM[m[2]]:+m[2],mi=m[3]==='반'?30:(m[4]?+m[4]:0);ap=m[1]||'';
   if(/오후|저녁|밤/.test(ap)&&h<12)h+=12;else if(/오전|아침|새벽/.test(ap)&&h===12)h=0;else if(!ap&&h>=1&&h<=6)h+=12;
   time=`${pad(h)}:${pad(mi)}`;
  }
  rest=rest.replace(/\s+/g,' ').trim();
  const ty={};let type='calendar',text=rest;
  const mealM=t.match(/(아침|점심|저녁)\s*(?:은|에|으로)?\s*(.+?)\s*(?:먹었|먹을|먹어|먹자|먹기|식단|이야|예요|로|으로)?\s*(?:$|먹)/);
  if(/(샀|사\s*왔|사옴)\S*\s*$/.test(t)&&!/(사야|살\s*거|사러|살게|사자|일정)/.test(t)){type='fridge';text=rest.replace(/\s*(을|를|도)?\s*(샀|사\s*왔|사옴)\S*\s*$/,'').trim()}
  else if(/사야|사자|사와|사다|구매|장보기|떨어졌|살게|살\s*거|살래|사러|사려고|산다|사요|주문/.test(t)&&!/일정/.test(t)){
   type='shopping';text=rest.replace(/(좀|을|를|도)?\s*(사야\s*(해|돼|함|겠다|지)?|사자|사와야?\s*(해|돼)?|사다\s*놔|구매\s*(해야\s*해|하기)?|장보기\s*(에)?\s*(추가|등록)?|떨어졌어?|살게|살\s*거(야|예요|에요)?|살래|사러\s*(가야\s*(해|돼))?|사려고|산다|사요|주문(해야\s*해)?)\s*\.?$/,'').replace(/(을|를)\s*$/,'').trim();
   text=text.replace(/(장바구니|장보기)에?\s*/,'').trim();
  }else if(/(?:아침|점심|저녁)/.test(rest)&&(/(먹|식단|메뉴)/.test(t)||!time)&&!allDay&&!/일정|약속|예약|모임/.test(t)){
   type='meal';
  }else if(/할\s*일|해야|하기|챙기기|처리|제출|납부|결제|전화/.test(t)&&!/일정|약속/.test(t)&&!time&&!allDay){
   type='task';text=rest.replace(/(할\s*일(로|에)?\s*(추가|등록)?|해야\s*(해|돼|함|지)|등록(해\s*줘)?|추가(해\s*줘)?)\s*\.?$/,'').trim();
  }
  if(type==='calendar')text=rest.replace(/(일정|약속)?\s*(을|를)?\s*(추가|등록|잡아|넣어|저장)\s*(해\s*줘|해줘|해|줘|해주세요)?\s*\.?$/,'').replace(/\s*(이|가)\s*있(어|다|음)\s*$/,'').replace(/\s*(에|으로|로)\s*$/,'').trim();
  text=text.replace(/^(에|은|는|이|가|에서)\s+/,'').replace(/[\s.,]+$/,'').trim();
  const out={raw,type,text,date:iso(date||base),time,allDay,hasDate:!!date};
  if(type==='meal'){
   const mm=t.match(/(아침|점심|저녁)/)[1];let who='엄마·아빠';
   try{if(familyProfile.firstName&&t.includes(familyProfile.firstName))who=familyProfile.firstName;else if(familyProfile.secondName&&t.includes(familyProfile.secondName))who=familyProfile.secondName;else if(familyProfile.thirdName&&t.includes(familyProfile.thirdName))who=familyProfile.thirdName;else if(familyProfile.fourthName&&t.includes(familyProfile.fourthName))who=familyProfile.fourthName}catch{}
   const slot=who===(window.familyProfile&&familyProfile.secondName)?mm:mm;
   let food=t.replace(/(오늘|내일|모레|어제)|(아침|점심|저녁)|(은|는|에|으로|로)?\s*(먹었어|먹었다|먹을래|먹을 거야|먹어|먹자|먹기|식단|메뉴)?\s*(추가|등록)?(해\s*줘|해줘)?\s*\.?$/g,' ');
   if(who!=='엄마·아빠')food=food.replace(who,' ');
   out.person=who;out.slot=slot;out.text=food.replace(/\s+/g,' ').replace(/^(은|는|에|이|가)\s/,'').trim();
   if(/어제/.test(t)){out.date=iso(addDays(base,-1))}
  }
  return out;
 }
 const SPLIT=t=>String(t||'').split(/\s*[,，、]\s*|\s+(?:그리고|및|또)\s+|(?<=[가-힣])(?:이랑|랑|하고)\s+/).map(x=>x.trim().replace(/(을|를|도)$/,'').trim()).filter(Boolean);
 const LABEL={calendar:'📅 일정',task:'📝 할 일',shopping:'🛒 장보기',fridge:'🧊 냉장고',meal:'🍚 식단',feed:'🍼 수유'};
 function sheet(p){
  document.querySelector('.family-voice-sheet')?.remove();
  const w=document.createElement('div');w.className='family-voice-sheet';
  w.innerHTML=`<div class="fvs-card" role="dialog" aria-label="음성 등록 확인"><div class="fvs-head">음성 등록 확인</div><div class="fvs-raw">“${p.raw.replace(/</g,'&lt;')}”</div><div class="fvs-again"><span>다시 말하고 싶으면 마이크를 눌러 주세요.</span><button type="button" data-fvs-mic aria-label="다시 말하기"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="#7c5fc0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3" fill="#efe7fb"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M9 21h6"/></svg></button><button type="button" data-fvs-ex>예시</button></div>
  <div class="fvs-types">${Object.keys(LABEL).map(k=>`<button type="button" data-t="${k}" class="${k===p.type?'on':''}">${LABEL[k]}</button>`).join('')}</div>
  <label>내용<input id="fvsText" value="${p.text.replace(/"/g,'&quot;')}"></label>
  <div id="fvsMulti" class="fvs-multi" hidden><div class="fvs-ml">내용 <small>한 칸에 하나씩</small></div><div id="fvsRows"></div><button type="button" id="fvsAddRow" class="fvs-add">+ 한 줄 더</button></div>
  <div class="fvs-row"><label>날짜<input id="fvsDate" type="date" value="${p.date}"></label><label class="fvs-time">시간<input id="fvsTime" type="time" value="${p.time}"></label></div>
  <label class="fvs-chk"><input id="fvsAll" type="checkbox" ${p.allDay?'checked':''}> 하루종일</label>
  <div class="fvs-meal" id="fvsMealInfo"></div>
  <div class="fvs-act"><button type="button" id="fvsCancel">취소</button><button type="button" id="fvsOk" class="pri">등록</button></div></div>`;
  document.body.appendChild(w);
  w.querySelector('[data-fvs-mic]').onclick=()=>{w.remove();setTimeout(()=>{const b=document.getElementById('familyVoiceInputBtn');b&&b.click()},120)};w.querySelector('[data-fvs-ex]').onclick=()=>{window.famVoiceHelp&&famVoiceHelp()};
  const sync=()=>{const fr=w.querySelector('.fvs-row');if(fr)fr.style.display=p.type==='feed'?'none':'';w.querySelector('.fvs-time').style.display=p.type==='calendar'?'':'none';if(fr)fr.style.display=p.type==='feed'||p.type==='fridge'?'none':'';w.querySelector('.fvs-chk').style.display=p.type==='calendar'?'':'none';
   $q('fvsMealInfo').style.cssText=p.type==='feed'||p.type==='fridge'||p.type==='shopping'?'font-size:11.5px;color:#a79bb3':'';   $q('fvsMealInfo').textContent=p.type==='meal'?`${p.person} · ${p.slot}`:p.type==='shopping'?'칸마다 하나씩 장보기에 들어가요':p.type==='fridge'?'분류에 맞춰 냉장고 · 냉동실 · 실온에 넣어요 · 예) 계란이랑 두부 샀어':p.type==='feed'?'육아 기록 수유로 넣어요 · 예) 둘째 분유 40 남았어 / 연준 분유 160':'';
   w.querySelectorAll('[data-t]').forEach(b=>b.classList.toggle('on',b.dataset.t===p.type));const sh=p.type==='shopping',tl=$q('fvsText').closest('label');if(sh&&!$q('fvsMulti').dataset.on){$q('fvsMulti').dataset.on='1';const its=SPLIT($q('fvsText').value);rowsDraw(its.length?its:['']);}if(!sh&&$q('fvsMulti').dataset.on){$q('fvsText').value=rowsGet().join(', ');delete $q('fvsMulti').dataset.on}tl.style.display=sh?'none':'';$q('fvsMulti').style.display=sh?'grid':'none'};
  const rowsGet=()=>[...w.querySelectorAll('#fvsRows input')].map(i=>i.value.trim()).filter(Boolean);
  const rowsDraw=a=>{$q('fvsRows').innerHTML=a.map((v,i)=>`<div class="fvs-r"><input value="${String(v).replace(/"/g,'&quot;')}" placeholder="예) 기저귀"><button type="button" data-rx="${i}" aria-label="지우기">×</button></div>`).join('')};
  w.addEventListener('click',e=>{const x=e.target.closest('[data-rx]');if(x){const a=[...w.querySelectorAll('#fvsRows input')].map(i=>i.value);a.splice(+x.dataset.rx,1);rowsDraw(a.length?a:['']);return}if(e.target.closest('#fvsAddRow')){const a=[...w.querySelectorAll('#fvsRows input')].map(i=>i.value);a.push('');rowsDraw(a);const ins=w.querySelectorAll('#fvsRows input');ins[ins.length-1].focus()}});
  sync();
  w.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{p.type=b.dataset.t;sync()});
  w.onclick=e=>{if(e.target===w)w.remove()};
  $q('fvsCancel').onclick=()=>w.remove();
  $q('fvsOk').onclick=()=>{p.text=p.type==='shopping'&&$q('fvsMulti').dataset.on?rowsGet().join(', '):$q('fvsText').value.trim();p.date=$q('fvsDate').value||p.date;p.time=$q('fvsTime').value;p.allDay=$q('fvsAll').checked;
   if(!p.text){$q('fvsText').focus();return}
   if(p.type==='feed'){let t=p.text;if(!/(분유|모유|이유식|젖병)/.test(t))t=t.replace(/(^|\s)(분|부뉴|분우)(?=\s|$)/,'$1분유');if(!/(분유|모유|이유식|젖병)/.test(t))t='분유 '+t;if(/\d/.test(t)&&!/남|먹|마셨|먹였|탔/.test(t))t+=' 먹었어';w.remove();if(!(window.FamilyVoiceExtra&&FamilyVoiceExtra.handle(t)))(()=>{const st=$q('familyVoiceStatus');if(st)st.textContent='수유 기록으로 바꾸지 못했어요. 육아 기록에서 직접 넣어 주세요.'})();return}
   if(p.type==='fridge'){w.remove();const t=/(냉장|냉동|실온|김치)/.test(p.text)?p.text+' 넣어':p.text+' 샀어';if(!(window.FamilyVoiceExtra&&FamilyVoiceExtra.handle(t))){const st=$q('familyVoiceStatus');if(st)st.textContent='냉장고에 넣지 못했어요. 냉장고에서 직접 넣어 주세요.'}return}
   commit(p);w.remove()};
  setTimeout(()=>$q('fvsText').focus(),50);
 }
 function commit(p){
  const st=$q('familyVoiceStatus');
  if(p.type==='calendar'){
   const a=read('calendarEntries',[]);
   a.push({type:'event',text:p.text,date:p.date,endDate:'',time:p.allDay?'':p.time,startTime:p.allDay?'':p.time,endTime:'',allDay:p.allDay,color:(typeof calendarColor!=='undefined'&&calendarColor)||'#8b5cf6',memo:'음성 등록',location:'',visibility:'private',repeat:'none',repeatEnd:''});
   save('calendarEntries',a);
   try{selectedCalendarDate=p.date;shownPageMonth=new Date(p.date+'T12:00:00');renderMonthPage()}catch{}
  }else if(p.type==='task'){const a=read('tasks',[]);a.push({text:p.text,done:false,date:p.date});save('tasks',a);try{renderTasks();renderHomeTasks()}catch{}}
  else if(p.type==='shopping'){const a=read('shopping',[]);/* “기저귀랑 아기 로션”, “우유, 두부 그리고 계란” → 하나씩 따로 */const its=p.text.split(/\s*[,，、]\s*|\s+(?:그리고|및|또)\s+|(?<=[가-힣])(?:이랑|랑|하고)\s+/).map(x=>x.trim().replace(/(을|를|도)$/,'').trim()).filter(Boolean);const have=new Set(a.filter(x=>!x.done).map(x=>x.text));(its.length?its:[p.text]).forEach(t=>{if(!have.has(t))a.push({text:t,done:false,date:p.date})});save('shopping',a);try{renderShop()}catch{}p.text=(its.length?its:[p.text]).join(', ')}
  else{const all=read('mealsByDate',{}),d=mealsForDate(p.date);d[p.person]=d[p.person]||{};d[p.person][p.slot]=p.text;all[p.date]=d;save('mealsByDate',all);if(p.date===dayKey())save('meals',d);try{renderHomeMeals()}catch{}}
  if(st){st.textContent=`등록했어요: ${LABEL[p.type]} ${p.text}`;setTimeout(()=>{if(st.textContent.startsWith('등록했어요'))st.textContent=''},4000)}
 }
 window.FamilyVoiceRegister={parse,open:t=>sheet(parse(t))};
 window.addEventListener('family-voice-command',e=>{const t=e.detail&&e.detail.text;if(!t)return;/* 사야·살 거·산다 → 수유·냉장고보다 장보기 먼저 */const buy=/사야|사자|살게|살\s*거|살래|사러|사려고|산다|사요|사\s*와야|구매|장보기|떨어졌/.test(t)&&!/(샀|사\s*왔)/.test(t);if(!buy&&window.FamilyVoiceExtra&&FamilyVoiceExtra.handle(t))return;sheet(parse(t))});
})();
