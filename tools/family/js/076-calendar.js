
/* 캘린더 자동 추가: 예약 캡처 사진(OCR) · 문자 붙여넣기 · 공유하기로 받은 내용 */
(()=>{
 const $=id=>document.getElementById(id);
 const E=x=>String(x==null?'':x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const pad=n=>String(n).padStart(2,'0'),iso=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
 const tt=m=>{try{toast(m)}catch(e){}};

 /* ---------- 글자에서 예약 정보 찾기 ---------- */
 function parse(raw){
  const text=String(raw||'').replace(/\r/g,'').replace(/[“”]/g,'"').replace(/[ \t ]+/g,' ');
  const one=text.replace(/\n+/g,' ');
  const now=new Date(),Y=now.getFullYear();
  /* 날짜 */
  let date='',di=-1;const fix=(y,m,d)=>{m=+m;d=+d;if(m<1||m>12||d<1||d>31)return '';let yy=y?+y:Y;if(yy<100)yy+=2000;let dt=new Date(yy,m-1,d);if(!y&&dt<new Date(now.getFullYear(),now.getMonth(),now.getDate()-30))dt=new Date(yy+1,m-1,d);return iso(dt)};
  const DP=[/(20\d\d|\d\d)\s*[.\-/년]\s*(\d{1,2})\s*[.\-/월]\s*(\d{1,2})\s*일?/,/(\d{1,2})\s*월\s*(\d{1,2})\s*일/,/(?:^|[^\d.])(\d{1,2})\s*[./]\s*(\d{1,2})\s*\(\s*[월화수목금토일]/];
  for(const [i,re] of DP.entries()){const m=one.match(re);if(m){date=i===0?fix(m[1],m[2],m[3]):fix('',m[1],m[2]);if(date){di=m.index;break}}}
  if(!date){const r=one.match(/(오늘|내일|모레)/);if(r){const d=new Date();d.setDate(d.getDate()+({오늘:0,내일:1,모레:2})[r[1]]);date=iso(d);di=r.index}}
  /* 시간 (날짜 뒤에 있는 것 우선) */
  const T=[];let m;
  const re1=/(오전|오후|AM|PM|am|pm|아침|낮|저녁|밤)?\s*(\d{1,2})\s*:\s*(\d{2})(?!\d)/g;while((m=re1.exec(one)))T.push({i:m.index,ap:m[1]||'',h:+m[2],mi:+m[3]});
  const re2=/(오전|오후|아침|낮|저녁|밤)?\s*(\d{1,2})\s*시\s*(?:(\d{1,2})\s*분|(반))?/g;while((m=re2.exec(one)))T.push({i:m.index,ap:m[1]||'',h:+m[2],mi:m[4]?30:(m[3]?+m[3]:0)});
  const norm=t=>{let h=t.h;if(/오후|PM|pm|저녁|밤/.test(t.ap)&&h<12)h+=12;if(/낮/.test(t.ap)&&h<7)h+=12;if(/오전|AM|am|아침/.test(t.ap)&&h===12)h=0;return h<=23&&t.mi<=59?`${pad(h)}:${pad(t.mi)}`:''};
  T.sort((a,b)=>a.i-b.i);const tv=T.map(t=>({...t,v:norm(t)})).filter(t=>t.v);
  const after=tv.filter(t=>di<0||t.i>=di);const pick=after[0]||tv[0];let time=pick?pick.v:'',endTime='';
  if(pick){const rest=tv.filter(t=>t.i>pick.i);const nx=rest[0];if(nx&&one.slice(pick.i,nx.i).match(/[~∼\-–]|부터/)&&nx.i-pick.i<25)endTime=nx.v;if(endTime<=time){const eh=+endTime.slice(0,2);if(eh<12&&eh+12<=23&&`${pad(eh+12)}${endTime.slice(2)}`>time)endTime=`${pad(eh+12)}${endTime.slice(2)}`}}
  /* 업체·장소 */
  const lines=text.split('\n').map(s=>s.trim()).filter(Boolean);
  const br=[...text.matchAll(/\[([^\]\n]{2,25})\]/g)].map(x=>x[1].trim()).filter(x=>!/(web\s*발신|국외발신|국제발신|광고|알림|안내|예약|확정|변경|취소|캐치테이블|테이블링|네이버|카카오|naver|kakao|야놀자|여기어때|굿닥|똑닥|코레일|레츠코레일|SRT)/i.test(x));
  const lab=(k)=>{for(const l of lines){const r=l.match(new RegExp('(?:'+k+')\\s*[:：]?\\s*(.+)'));if(r&&r[1].trim().length>1)return r[1].trim().replace(/^[:：\-\s]+/,'')}return ''};
  let place=lab('장소|위치|주소|지점|매장|병원명|업체명|병원|매장명|상호');
  const biz=(br[0]||'').replace(/^[^가-힣A-Za-z]+/,'')||(one.match(/([가-힣A-Za-z0-9]{2,15}(?:소아청소년과|소아과|이비인후과|피부과|안과|치과|한의원|의원|병원|클리닉|센터|키즈카페|미용실|헤어|식당|레스토랑|카페|호텔|펜션|리조트|스튜디오|학원|어린이집|유치원))/)||[])[1]||'';
  const lp=place;if(!place&&biz)place=biz;
  /* 기차·비행기 */
  let kind='';const tr=one.match(/(KTX|SRT|ITX|무궁화|새마을)[^\n]{0,30}?([가-힣]{2,6})\s*(?:→|->|-|~|에서)\s*([가-힣]{2,6})/);
  if(tr)kind=`${tr[1]} ${tr[2]}→${tr[3]}`;
  const fl=!kind&&one.match(/([가-힣]{2,6}|[A-Z]{3})\s*(?:→|->)\s*([가-힣]{2,6}|[A-Z]{3})/);if(fl&&/(항공|편명|탑승|flight)/i.test(one))kind=`✈️ ${fl[1]}→${fl[2]}`;
  /* 제목 */
  const what=/(진료|접종|검진|검사)/.test(one)?'진료 예약':/(예약)/.test(one)?'예약':/(방문|상담)/.test(one)?'방문':'';
  let title=kind||[lp||biz,what].filter(Boolean).join(' ')||lab('예약명|상품명|프로그램|메뉴|서비스')||(lines.find(l=>/[가-힣]{2,}/.test(l)&&!/(web\s*발신|광고)/i.test(l))||'').slice(0,30)||'예약 일정';
  title=title.replace(/^\s*\[[^\]]*\]\s*/,'').trim().slice(0,40);
  const ppl=one.match(/(\d{1,2})\s*(명|인)(?![가-힣])/);
  const memo=[ppl?`${ppl[1]}${ppl[2]}`:'',text.trim().slice(0,160)].filter(Boolean).join(' · ');
  return {title,date,time,endTime,place:place.slice(0,40),memo};
 }
 window.famParseBooking=parse;

 /* ---------- 글자 읽기(OCR) ---------- */
 function loadT(){return window.Tesseract?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js';s.onload=ok;s.onerror=()=>no(new Error('load'));document.head.appendChild(s)})}
 function shrink(f){return new Promise((ok,no)=>{const u=URL.createObjectURL(f),im=new Image();im.onload=()=>{const m=1800,r=Math.min(1,m/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*r);c.height=Math.round(im.height*r);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c)};im.onerror=()=>{URL.revokeObjectURL(u);no(new Error('img'))};im.src=u})}
 async function ocr(file,msg){msg('사진에서 글자를 읽는 중이에요… (처음엔 조금 걸려요)');await loadT();const c=await shrink(file);const r=await Tesseract.recognize(c,'kor+eng');c.width=c.height=0;return (r.data&&r.data.text)||''}

 /* ---------- 시트: 고르기 → 확인 ---------- */
 function wrap(html){const w=document.createElement('div');w.className='fvc-wrap';w.innerHTML=`<div class="fvc-card fq-card ci-card" role="dialog">${html}</div>`;document.body.append(w);return w}
 function chooser(){
  const w=wrap(`<div class="fvc-title">📥 캘린더 자동 추가</div><p class="ci-p">예약 화면 캡처나 예약 문자를 넣으면 날짜·시간·장소를 찾아서 일정으로 만들어 드려요.</p><div class="ci-opts"><button type="button" class="btn ci-opt" data-ci="img">📷 캡처 사진 고르기</button><button type="button" class="btn ci-opt" data-ci="txt">💬 문자 붙여넣기</button></div><div class="ci-txt" hidden><textarea class="field" rows="5" data-q="txt" placeholder="예약 문자 내용을 붙여넣어 주세요.&#10;예: [우리소아과] 12월 3일(수) 오후 2시 30분 진료 예약이 확정되었습니다."></textarea><div class="ci-row"><button type="button" class="btn ci-paste" data-ci="paste">클립보드에서 붙여넣기</button><button type="button" class="btn fw-btn" data-ci="go">읽기</button></div></div><div class="md-hint ci-msg"></div><input type="file" accept="image/*" data-q="file" hidden><div class="fvc-act"><button type="button" class="fb-secondary" data-x>닫기</button></div>`);
  const q=k=>w.querySelector('[data-q="'+k+'"]'),msg=t=>w.querySelector('.ci-msg').textContent=t;
  q('file').onchange=async()=>{const f=q('file').files[0];if(!f)return;w.querySelectorAll('button').forEach(b=>b.disabled=true);try{const t=await ocr(f,msg);w.remove();review(parse(t),t,'사진')}catch(e){msg('읽지 못했어요. 인터넷 연결을 확인하거나 문자 붙여넣기를 써 주세요.');w.querySelectorAll('button').forEach(b=>b.disabled=false)}q('file').value=''};
  w.onclick=async e=>{const b=e.target.closest('[data-ci]');
   if(e.target===w||e.target.closest('[data-x]')){w.remove();return}if(!b)return;const k=b.dataset.ci;
   if(k==='img'){const f=q('file');if(window.famPick)famPick(f);else f.click();return}
   if(k==='txt'){w.querySelector('.ci-txt').hidden=false;setTimeout(()=>q('txt').focus(),30);return}
   if(k==='paste'){try{const t=await navigator.clipboard.readText();if(t){q('txt').value=t;msg('붙여넣었어요. 읽기를 눌러 주세요.')}else msg('클립보드가 비어 있어요.')}catch(er){msg('여기에 길게 눌러서 붙여넣어 주세요.');q('txt').focus()}return}
   if(k==='go'){const t=q('txt').value.trim();if(!t){msg('문자 내용을 넣어 주세요.');return}w.remove();review(parse(t),t,'문자')}};
 }
 function review(p,raw,src){
  const w=wrap(`<div class="fvc-title">📅 이렇게 넣을까요?</div><p class="ci-p">${E(src)}에서 찾은 내용이에요. 틀린 곳은 고쳐 주세요.</p><label class="muted">제목</label><input class="field" data-q="title" value="${E(p.title)}"><div class="cp-two"><div><label class="muted">날짜</label><input class="field" type="date" data-q="date" value="${E(p.date)}"></div><div><label class="muted">시간</label><input class="field" type="time" data-q="time" value="${E(p.time)}"></div></div><label class="muted">장소</label><input class="field" data-q="place" value="${E(p.place)}" placeholder="장소 (선택)"><label class="muted">메모</label><textarea class="field" rows="3" data-q="memo">${E(p.memo)}</textarea>${p.date?'':'<div class="md-hint ci-warn">날짜를 찾지 못했어요. 날짜를 골라 주세요.</div>'}<div class="fvc-act"><button type="button" class="fb-secondary" data-x>취소</button><button type="button" class="fb-primary" data-ok>캘린더에 저장</button></div>`);
  const q=k=>w.querySelector('[data-q="'+k+'"]');
  w.onclick=e=>{if(e.target===w||e.target.closest('[data-x]')){w.remove();return}
   if(!e.target.closest('[data-ok]'))return;const title=q('title').value.trim(),date=q('date').value,time=q('time').value;
   if(!title){q('title').focus();return}if(!date){q('date').focus();tt('날짜를 골라 주세요');return}
   let a=[];try{a=JSON.parse(localStorage.getItem('family_calendarEntries')||'[]')||[]}catch(x){}
   a.push({type:'event',text:title,date,endDate:'',time,startTime:time,endTime:p.endTime&&time?p.endTime:'',allDay:!time,color:'#b79be6',memo:q('memo').value.trim(),location:q('place').value.trim(),visibility:'private',repeat:'none',repeatEnd:'',sticker:''});
   try{if(typeof save==='function')save('calendarEntries',a);else localStorage.setItem('family_calendarEntries',JSON.stringify(a))}catch(x){localStorage.setItem('family_calendarEntries',JSON.stringify(a))}
   w.remove();
   try{selectedCalendarDate=date;shownPageMonth=new Date(date+'T12:00:00')}catch(x){}
   try{if(typeof window.show==='function')window.show('calendar')}catch(x){}
   try{renderMonthPage();showDateDetailsPage(date)}catch(x){}try{renderHomeAnniversaries()}catch(x){}
   tt('캘린더에 일정을 넣었어요');};
 }
 window.famCalImport=chooser;

 /* ---------- 공유하기로 들어온 내용 (APK/설치 앱) ---------- */
 async function fromShare(){
  const u=new URL(location.href);if(!u.searchParams.has('share'))return;
  const clean=()=>{try{history.replaceState(null,'',location.pathname)}catch(e){}};
  let text=[u.searchParams.get('title'),u.searchParams.get('text'),u.searchParams.get('url')].filter(Boolean).join('\n'),file=null;
  try{const c=await caches.open('fam-share');const r=await c.match('/__share/meta');if(r){const m=await r.json();text=[m.title,m.text,m.url].filter(Boolean).join('\n')||text;const f=await c.match('/__share/file');if(f){const b=await f.blob();file=new File([b],'share',{type:b.type||'image/png'})}await c.delete('/__share/meta');await c.delete('/__share/file')}}catch(e){}
  clean();
  if(file){const w=wrap('<div class="fvc-title">📥 공유받은 사진</div><div class="md-hint ci-msg">사진에서 글자를 읽는 중이에요…</div>');try{const t=await ocr(file,s=>{w.querySelector('.ci-msg').textContent=s});w.remove();openForm();setTimeout(()=>fill(parse(t+'\n'+text)),300)}catch(e){w.remove();tt('사진을 읽지 못했어요')}return}
  if(text.trim()){openForm();setTimeout(()=>fill(parse(text)),300)}
 }

 /* ---------- 일정 추가 폼에 채우기 ---------- */
 function fill(p){
  const set=(id,v)=>{const e=$(id);if(!e||v==null)return;e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))};
  if(p.title)set('calendarEntryText',p.title);if(p.date){set('calendarEntryStartDate',p.date);set('calendarEntryEndDate',p.date)}
  const ad=$('calendarAllDay');
  if(p.time){if(ad&&(ad.dataset.active==='true'||ad.getAttribute('aria-pressed')==='true'))ad.click();set('calendarEntryStartTime',p.time.replace(':',''));set('calendarEntryEndTime',p.endTime?p.endTime.replace(':',''):'')}
  if(p.place)set('calendarEntryLocation',p.place);
  if(p.memo){const m=$('calendarEntryMemo');set('calendarEntryMemo',(m&&m.value.trim()?m.value.trim()+'\n':'')+p.memo)}
  const msg=$('calCiMsg');if(msg)msg.textContent=p.date?`📅 ${+p.date.slice(5,7)}월 ${+p.date.slice(8)}일 (${'일월화수목금토'[new Date(p.date+'T12:00:00').getDay()]})${p.time?' '+p.time+(p.endTime?'~'+p.endTime:''):''} 일정으로 읽었어요. 확인하고 저장해 주세요.`:'날짜를 찾지 못했어요. 캘린더에서 날짜를 먼저 고른 뒤 저장해 주세요.';
  const f=$('calendarEntryText');if(f)f.scrollIntoView({block:'center',behavior:'smooth'});
 }
 function openForm(){try{if(typeof window.show==='function')window.show('calendar')}catch(e){}const f=$('calendarEntryForm');if(f&&f.classList.contains('hidden')){const b=$('calendarAddFromDetail');if(b)b.click()}}
 function smsSheet(){
  const w=wrap(`<div class="fvc-title">💬 문자 인식</div><p class="ci-p">예약 문자를 붙여넣으면 날짜·시간·장소를 찾아서 채워 드려요.</p><textarea class="field" rows="6" data-q="txt" placeholder="예: [우리소아과] 12월 3일(수) 오후 2시 30분 진료 예약이 확정되었습니다."></textarea><div class="ci-row"><button type="button" class="btn ci-paste" data-ci="paste">클립보드에서 붙여넣기</button></div><div class="md-hint ci-msg"></div><div class="fvc-act"><button type="button" class="fb-secondary" data-x>취소</button><button type="button" class="fb-primary" data-ci="go">읽기</button></div>`);
  const q=w.querySelector('[data-q="txt"]'),msg=t=>w.querySelector('.ci-msg').textContent=t;setTimeout(()=>q.focus(),30);
  w.onclick=async e=>{if(e.target===w||e.target.closest('[data-x]')){w.remove();return}const b=e.target.closest('[data-ci]');if(!b)return;
   if(b.dataset.ci==='paste'){try{const t=await navigator.clipboard.readText();if(t){q.value=t;msg('붙여넣었어요. 읽기를 눌러 주세요.')}else msg('클립보드가 비어 있어요.')}catch(er){msg('입력칸을 길게 눌러서 붙여넣어 주세요.');q.focus()}return}
   if(b.dataset.ci==='go'){const t=q.value.trim();if(!t){msg('문자 내용을 넣어 주세요.');return}w.remove();fill(parse(t))}};
 }
 function formButtons(){
  const form=$('calendarEntryForm');if(!form||$('calOcrBtn'))return;const head=form.querySelector('.calendar-entry-heading');if(!head)return;
  const d=document.createElement('div');d.className='ci-formrow';
  d.innerHTML='<button type="button" class="btn" id="calOcrBtn"><svg class="lg-ic" viewBox="0 0 24 24" fill="none" stroke="#8b6fc9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z" fill="#f9d3e3"/><circle cx="12" cy="13" r="3.2" fill="#fff"/></svg>촬영</button><button type="button" class="btn" id="calSmsBtn"><svg class="lg-ic" viewBox="0 0 24 24" fill="none" stroke="#8b6fc9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v11H11l-5 4v-4H4z" fill="#e7dcf8"/><path d="M8 9h8M8 12h5"/></svg>문자 인식</button><input type="file" accept="image/*" id="calOcrFile" hidden>';
  head.insertAdjacentElement('afterend',d);const m=document.createElement('div');m.id='calCiMsg';m.className='md-hint';d.insertAdjacentElement('afterend',m);
  const file=$('calOcrFile'),msg=t=>{m.textContent=t};
  $('calOcrBtn').onclick=()=>{if(window.famPick)famPick(file);else file.click()};
  $('calSmsBtn').onclick=smsSheet;
  file.onchange=async()=>{const f=file.files[0];if(!f)return;const b=$('calOcrBtn');b.disabled=true;try{const t=await ocr(f,msg);fill(parse(t))}catch(e){msg('읽지 못했어요. 인터넷 연결을 확인하거나 문자 인식을 써 주세요.')}file.value='';b.disabled=false};
 }
 window.famCalFill=fill;

 function init(){
  formButtons();
  fromShare();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
