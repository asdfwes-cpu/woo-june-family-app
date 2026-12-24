
(function(){
 const R=(k,d)=>{try{const v=JSON.parse(localStorage.getItem('family_'+k));return v==null?d:v}catch(e){return d}},S=(k,v)=>localStorage.setItem('family_'+k,JSON.stringify(v));
 const P=n=>String(n).padStart(2,'0'),DK=d=>`${d.getFullYear()}-${P(d.getMonth()+1)}-${P(d.getDate())}`,E=x=>String(x==null?'':x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const W='일월화수목금토',md=d=>{const x=new Date(d+'T12:00:00');return `${x.getMonth()+1}.${x.getDate()}(${W[x.getDay()]})`};
 const SHOPS=['쿠팡','마켓컬리','SSG'],role=()=>localStorage.getItem('famMyRole')||'';
 const tmr=(n=1)=>{const d=new Date();d.setDate(d.getDate()+n);return DK(d)};
 const T=m=>{try{window.toast&&window.toast(m)}catch(e){}};
 const reShop=()=>{try{window.renderShop&&window.renderShop()}catch(e){}try{window.renderHomeTasks&&window.renderHomeTasks()}catch(e){}};
 function add(o){const a=R('dawn',[]);const shops=o.shops&&o.shops.length?o.shops:['새벽배송'];const ids=[];shops.forEach((sh,i)=>{const id=Date.now().toString(36)+i;ids.push(id);a.push({id,shop:sh==='새벽배송'?'':sh,date:o.date,time:o.time||'07:00',items:i?[]:(o.items||[]),by:role(),done:false,at:Date.now()})});S('dawn',a);
  if(o.items&&o.items.length){const L=R('shopping',[]);L.forEach(x=>{if(o.items.includes(x.text))x.done=true});S('shopping',L)}
  /* 금액은 새벽배송 기록에만 남김 (가계부는 '나의 가계부' 앱에서) */
  reShop();draw()}
 function draw(){const h=document.getElementById('dawnList');if(!h)return;const a=R('dawn',[]).filter(x=>!x.done).sort((p,q)=>(p.date+p.time).localeCompare(q.date+q.time));
  h.innerHTML=a.map(x=>`<div class="dawn-card"><span>🚚</span><div><b>${E(x.shop||'새벽배송')}</b> · ${md(x.date)} ${E(x.time)}${(x.by||(x.items&&x.items.length))?`<small>${[x.by?x.by+' 주문':'',(x.items||[]).join(', ')].filter(Boolean).map(E).join(' · ')}</small>`:''}</div><button type="button" class="btn" data-dawn-del="${E(x.id)}">삭제</button></div>`).join('')}
 function sheet(pre){pre=pre||{};let shop=(pre.shops&&pre.shops[0])||'쿠팡';const open=R('shopping',[]).filter(x=>!x.done&&x.text);
  const w=document.createElement('div');w.className='fvc-wrap';
  w.innerHTML=`<div class="fvc-card dawn-sheet" role="dialog"><div class="fvc-title">🚚 새벽배송 등록</div>
  <label class="muted">어디서 시켰나요?</label><div class="cp-chips">${SHOPS.map(x=>`<button type="button" class="cp-chip${x===shop?' on':''}" data-ds="${x}">${x}</button>`).join('')}<button type="button" class="cp-chip${SHOPS.includes(shop)?'':' on'}" data-ds="*">직접 입력</button></div><input class="field" data-dshop placeholder="예: 홈플러스" ${SHOPS.includes(shop)?'hidden':''} value="${SHOPS.includes(shop)?'':E(shop)}">
  <div class="cp-two"><div><label class="muted">도착 날짜</label><input class="field" type="date" data-ddate value="${pre.date||tmr()}"></div><div><label class="muted">알림 시간</label><input class="field" type="time" data-dtime value="${pre.time||'07:00'}"></div></div>
  <label class="muted">금액 <small>적으면 나의 가계부에 붙여 넣을 문구를 복사해 줘요</small></label><input class="field" inputmode="numeric" data-damt placeholder="예: 55000" value="${pre.amount||''}">
  ${open.length?`<label class="muted">같이 산 것 <small>장보기에서 완료로 체크돼요</small></label><div class="dawn-items">${open.map(x=>`<label><input type="checkbox" value="${E(x.text)}"> ${E(x.text)}</label>`).join('')}</div>`:''}
  <div class="fvc-act"><button type="button" class="fb-secondary" data-dno>취소</button><button type="button" class="fb-primary" data-dok>저장</button></div></div>`;
  document.body.append(w);
  if(window.FamilyPickers){
   const dateInput=w.querySelector('[data-ddate]');
   const dateTrigger=FamilyPickers.date({input:dateInput,label:'도착 날짜'});
   if(dateTrigger){dateTrigger.style.fontSize='13px';dateTrigger.style.width='100%';}
  }
  w.onclick=e=>{const t=e.target,c=t.closest('[data-ds]');if(c){shop=c.dataset.ds;w.querySelectorAll('[data-ds]').forEach(b=>b.classList.toggle('on',b===c));const i=w.querySelector('[data-dshop]');i.hidden=shop!=='*';if(shop==='*')i.focus();return}
   if(t.closest('[data-dno]')||t===w){w.remove();return}
   if(t.closest('[data-dok]')){const sh=shop==='*'?w.querySelector('[data-dshop]').value.trim()||'새벽배송':shop,date=w.querySelector('[data-ddate]').value||tmr(),time=w.querySelector('[data-dtime]').value||'07:00',amount=+(w.querySelector('[data-damt]').value.replace(/\D/g,''))||0,items=[...w.querySelectorAll('.dawn-items input:checked')].map(x=>x.value);
    add({shops:[sh],date,time,amount,items});w.remove();T(`${md(date)} ${time}에 도착했는지 물어볼게요`);if(amount)setTimeout(()=>{if(window.famLedgerCopy)famLedgerCopy([{date:DK(new Date()),text:(sh&&sh!=='새벽배송'?sh+' ':'')+'장보기',amount,pay:'카드'}])},350)}}}
 // voice
 window.famDawnVoice=function(t){const hasDawn=/새벽\s*배송|새벽에\s*(와|온|도착)|배송\s*(시켰|와|온|올)/.test(t),shops=[];[['쿠팡',/쿠팡|로켓/],['마켓컬리',/컬리/],['SSG',/쓱|SSG|ssg|이마트/],['오아시스',/오아시스/]].forEach(([n,re])=>{if(re.test(t))shops.push(n)});
  const arrive=/(와|와요|온대|온다|오는|올\s*거|도착)/.test(t)&&shops.length;if(!hasDawn&&!arrive)return false;
  const amt=window.FamilyVoiceExtra&&FamilyVoiceExtra.amount?FamilyVoiceExtra.amount(t):0;
  const date=/모레/.test(t)?tmr(2):/내일/.test(t)?tmr(1):(new Date().getHours()<5&&/오늘/.test(t)&&!/시켰|주문/.test(t))?DK(new Date()):tmr(1);
  const orderDate=/어제/.test(t)?tmr(-1):DK(new Date());
  const items=R('shopping',[]).filter(x=>!x.done&&x.text&&t.includes(x.text.trim())).map(x=>x.text);
  const tm=t.match(/(\d{1,2})\s*시\s*(반|(\d{1,2})\s*분)?/),time=tm?`${P(+tm[1])}:${tm[2]==='반'?'30':P(+(tm[3]||0))}`:'07:00';
  const lines=[`🚚 ${shops.length?shops.join(', '):'새벽배송'} · ${md(date)} ${time}에 도착 확인 알림`];if(items.length)lines.push(`🛒 장보기 완료 체크: ${items.join(', ')}`);if(amt)lines.push(`💰 가계부 지출 · 식비 · ${amt.toLocaleString()}원`);
  const w=document.createElement('div');w.className='fvc-wrap';w.innerHTML=`<div class="fvc-card" role="dialog"><div class="fvc-ico">🚚</div><div class="fvc-title">이렇게 등록할까요?</div><p>${lines.map(E).join('<br>')}</p><div class="fvc-act"><button type="button" class="fb-secondary" data-vno>수정</button><button type="button" class="fb-primary" data-vok>등록</button></div></div>`;document.body.append(w);
  w.onclick=e=>{if(e.target.closest('[data-vok]')){w.remove();add({shops,date,time,amount:amt,items,orderDate});T('새벽배송'+(amt?'·가계부':'')+'에 등록했어요')}else if(e.target.closest('[data-vno]')){w.remove();sheet({shops,date,time,amount:amt})}else if(e.target===w)w.remove()};
  return true};
 // alarm
 let asking=false;
 function beep(){try{const A=new (window.AudioContext||window.webkitAudioContext)(),o=A.createOscillator(),g=A.createGain();o.connect(g);g.connect(A.destination);o.frequency.value=740;g.gain.value=.15;o.start();setTimeout(()=>{o.stop();A.close()},500)}catch(e){}}
 function check(){if(asking)return;const now=Date.now(),a=R('dawn',[]),x=a.find(x=>!x.done&&new Date(x.date+'T'+(x.time||'07:00')+':00').getTime()<=now&&(x.snz||0)<=now&&now-new Date(x.date+'T00:00:00').getTime()<2*864e5);if(!x)return;asking=true;
  const who=x.by?x.by+(/[가-힣]$/.test(x.by)&&((x.by.charCodeAt(x.by.length-1)-0xAC00)%28)?'이':'가')+' 시킨 ':'',msg=`${who}${x.shop||''} 새벽배송, 도착했나요?`.replace(/\s+/g,' ').trim();
  try{navigator.vibrate&&navigator.vibrate([300,150,300])}catch(e){}beep();try{window.Notification&&Notification.permission==='granted'&&new Notification('🚚 '+msg,{tag:'dawn'+x.id})}catch(e){}
  const w=document.createElement('div');w.className='fvc-wrap';w.innerHTML=`<div class="fvc-card" role="alertdialog"><div class="fvc-ico">🚚</div><div class="fvc-title">${E(msg)}</div>${x.items&&x.items.length?`<p>${E(x.items.join(', '))}</p>`:'<p>문 앞을 확인해 주세요.</p>'}<div class="fvc-act"><button type="button" class="fb-secondary" data-dn>안 왔어요</button><button type="button" class="fb-primary" data-dy>예, 정리했어요</button></div></div>`;document.body.append(w);
  w.onclick=e=>{const y=e.target.closest('[data-dy]'),n=e.target.closest('[data-dn]');if(!y&&!n)return;const b=R('dawn',[]),it=b.find(z=>z.id===x.id);if(it){if(y){it.done=true;it.doneBy=role();it.doneAt=Date.now()}else it.snz=Date.now()+30*60000;S('dawn',b)}w.remove();asking=false;draw();T(y?'정리 완료! 수고했어요':'30분 뒤에 다시 물어볼게요')}}
 document.addEventListener('click',e=>{if(e.target.closest('#dawnBtn')){sheet();return}const d=e.target.closest('[data-dawn-del]');if(d){S('dawn',R('dawn',[]).filter(x=>x.id!==d.dataset.dawnDel));draw()}});
 window.addEventListener('family-data-changed',e=>{if(e.detail&&e.detail.key==='family_dawn')draw()});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()});
 setInterval(check,30000);setTimeout(()=>{draw();check()},1500);
 window.famDawn={sheet,check,draw};
})();
