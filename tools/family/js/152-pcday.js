/* 넓은 컴퓨터(body.pc3)에서만: 위쪽 반반(제목·날짜 | 앱 버튼·날씨), 가운데 '오늘 하루' 시간순 */
/* 화면 테마: 베이지(be) / 연보라(lav). 안 고르면 패드·컴퓨터는 베이지, 폰은 연보라. 기기마다 따로 기억 */
(()=>{const K='famPadTheme',H=document.documentElement,get=()=>{try{return localStorage.getItem(K)||''}catch(e){return ''}},paint=()=>{const v=get(),now=v||(document.body&&document.body.classList.contains('pc3')?'be':'lav');H.classList.toggle('th-lav',v==='lav');H.classList.toggle('th-be',v==='be');const m=document.querySelector('meta[name="theme-color"]');if(m)m.content=now==='be'?(document.body&&document.body.classList.contains('pc3')?'#fffcf6':'#fff5e7'):'#f6f1fc';document.querySelectorAll('#fsTheme [data-th]').forEach(b=>{const o=b.dataset.th===now;b.classList.toggle('on',o);b.setAttribute('aria-pressed',o?'true':'false')})};
 document.addEventListener('click',e=>{const t=e.target.closest&&e.target;if(!t)return;const b=t.closest('#fsTheme [data-th]');if(b){try{localStorage.setItem(K,b.dataset.th)}catch(x){}paint()}else if(t.closest('#openFamilyProfile'))paint()});paint();setTimeout(paint,1500)})();
(()=>{
 const $=id=>document.getElementById(id),E=x=>String(x==null?'':x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const pad=n=>String(n).padStart(2,'0'),DK=(d=new Date())=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
 const RD=(k,d)=>{try{const v=JSON.parse(localStorage.getItem('family_'+k)||'null');return v==null?d:v}catch(e){return d}};
 const mn=v=>{const m=String(v||'').match(/^(\d{1,2}):(\d{2})/);return m?+m[1]*60+ +m[2]:null},hm=m=>`${Math.floor(m/60)}:${pad(m%60)}`;
 const dur=m=>{m=Math.max(0,Math.round(m));const h=Math.floor(m/60),r=m%60;return h?h+'시간'+(r?' '+r+'분':''):r+'분'};
 const on=()=>document.body.classList.contains('pc3'),hid=()=>{try{return (familyProfile&&familyProfile.hidden)||{}}catch(e){return {}}};
 const PEN='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19l1-4L16.5 4.5a2 2 0 0 1 3 3L9 18z" fill="#fbdc7c" stroke="#b98a9c" stroke-width="1.6" stroke-linejoin="round"/></svg>';
 /* 시작 시각과 끝난 시각 사이의 세로 물결 */
 const WV='<svg class="wv" viewBox="0 0 8 14" role="img" aria-label="부터"><path d="M4 1.2C1.4 3.4 1.4 5 4 7s2.6 3.6 0 5.8"/></svg>';
 /* ---- 틀 ---- */
 const build=()=>{if($('pcT'))return;const L=$('ipadLeft');if(!L)return;
  const t=document.createElement('div');t.id='pcT';t.innerHTML='<div id="pcTL"></div><div id="pcTR"><div id="pcTiles"></div><button type="button" id="pcWx" aria-label="날씨 자세히 보기"></button></div>';
  const c=document.createElement('div');c.id='pcD';const d=document.createElement('div');d.id='homeDayPanel';d.innerHTML='<h3><span id="pcDayT">오늘 하루</span><button type="button" class="btn" id="pcDayB" hidden>오늘로</button></h3><div id="pcDay"></div>';c.append(d);
  L.before(t,c);const x=document.createElement('button');x.type='button';x.id='pcX';x.textContent='닫기';x.onclick=()=>{back();setCal('');window.show&&show('calendar')};L.prepend(x);
  /* 홈 버튼(마이크 옆): 세 칸(캘린더·오늘 하루·위젯)은 홈에서만. 캘린더 버튼은 캘린더 | 고른 날짜 상세 두 페이지 */
  const hb=document.createElement('button');hb.type='button';hb.id='pcHome';hb.className='btn';hb.textContent='홈';hb.onclick=()=>{back();setCal('');window.show&&show('calendar')};const hw=document.createElement('div');hw.className='fh-widget fh-home';hw.append(hb);const hl=document.querySelector('#familyMainHeader .family-header-layout');if(hl)hl.append(hw);
  const pg=document.createElement('div');pg.id='pcC';d.parentElement.after(pg);
  t.addEventListener('click',e=>{const b=e.target.closest('#pcTiles .tile');if(!b)return;back();setCal(b.dataset.open==='calendar'?'cal':'')},true);
  /* 캘린더에서 날짜를 고르면(상세 칸의 날짜가 바뀌면) 가운데 요약도 그 날짜로 */
  $('pcDayB').onclick=()=>{const m=$('todayMonth');if(m)m.click();if(pick){pick='';try{selectedCalendarDate=DK();showDateDetailsPage(DK())}catch(x){}day(1)}};
  const dd=$('detailDate');if(dd)new MutationObserver(()=>{const v=(dd.textContent.match(/\d{4}-\d{2}-\d{2}/)||[''])[0],n=v&&v!==DK()?v:'';if(n!==pick){pick=n;day(1)}}).observe(dd,{childList:true,characterData:true,subtree:true});
  $('pcWx').onclick=()=>$('pcTR').classList.toggle('wxo');
  document.addEventListener('click',e=>{if(!e.target.closest('#pcTR'))$('pcTR').classList.remove('wxo')});
  d.addEventListener('click',e=>{const b=e.target.closest('[data-pgo]');if(!b)return;try{openRow(b.dataset.pgo,(ROWS[+b.dataset.pi]||{}).ref)}catch(x){console.error(x);show(b.dataset.pgo)}});
 };
 let hold=null,pick='',ROWS=[],mealBack=0;
 /* 누른 기록을 찾아 가운데로 옮기고 잠깐 색으로 표시 */
 let hitN=0;const flash=(find,top)=>{const me=++hitN,clr=()=>document.querySelectorAll('.pc-hit').forEach(e=>e.classList.remove('pc-hit'));clr();
  /* 화면이 열리면서 다시 그려지거나 맨 위로 올라가도 표시가 남게 몇 번 다시 맞춤 */
  [60,250,500,850,1300].forEach(t=>setTimeout(()=>{if(me!==hitN)return;const L=[].concat(find()||[]).filter(e=>e&&e.offsetHeight);if(!L.length)return;if(!L[0].classList.contains('pc-hit')){clr();L.forEach(e=>e.classList.add('pc-hit'))}
   const box=L[0].closest('#ipadLeft,#pcC,#ipadRight');if(!box||hitS===me)return;const r=L[0].getBoundingClientRect(),b=box.getBoundingClientRect();if(top)box.scrollTop+=r.top-b.top-14;else if(r.top<b.top+20||r.bottom>b.bottom-20)box.scrollTop+=r.top-b.top-(b.height-r.height)/2},t));
  setTimeout(()=>{if(me===hitN)clr()},7000)};
 /* 사람이 직접 움직이면 자동 스크롤은 그만 */
 let hitS=0;['touchmove','wheel'].forEach(k=>document.addEventListener(k,()=>{hitS=hitN},{passive:true,capture:true}));
 const mealDay=d=>{const md=$('mealDate');if(!md)return;selectedMealDate=d;md.value=d;md.dispatchEvent(new Event('input',{bubbles:true}));md.dispatchEvent(new Event('change',{bubbles:true}));selectedMealDate=d;try{mealEditLoadedDate=d}catch(x){}renderMealEditor(mealsForDate(d))};
 /* 다른 버튼으로 옮겨 가면 날짜를 오늘로 되돌림(지난 날짜에 잘못 적지 않게) */
 const back=()=>{if(window.famTlUnstay)famTlUnstay();if(mealBack){mealBack=0;try{mealDay(DK())}catch(x){}}};
 const Q=v=>window.CSS&&CSS.escape?CSS.escape(String(v)):String(v);
 /* 오늘 하루의 한 줄 → 쓰는 화면이 아니라 그 기록이 보이는 화면 */
 const openRow=(g,f)=>{const T=pick||DK();f=f||{};
  if(g==='calendar'){selectedCalendarDate=T;show('calendar');setCal('cal');showDateDetailsPage(T);return flash(()=>document.querySelector(`#pcC [data-ci="${Q(f.i)}"]`),f.dy)}
  setCal('');back();
  if(g==='timeline'){show('timeline');if(f.id&&window.famTlShow)famTlShow(f.id,f.date,f.kid);return flash(()=>{const b=document.querySelector(`#tlList [data-tl-edit="${Q(f.id)}"]`);return b&&b.closest('.tl-r')})}
  if(g==='meals'){show('meals');mealDay(T);mealBack=T!==DK()?1:0;return flash(()=>[...document.querySelectorAll(`#mealEditor .meal-entry[data-time="${Q(f.k)}"]`)].filter(e=>e.value.trim()).map(e=>e.closest('.meal-row')))}
  if(g==='meds'){const ad=f.kid==='mom'||f.kid==='dad';show(ad?'pmeds':'meds');if(ad){const w=document.querySelector(`#pmWho [data-pmw="${f.kid}"]`);if(w)w.click()}else if(window.__medKidGo)__medKidGo(f.kid);return flash(()=>ad?(b=>b&&b.closest('.pm-day'))(document.querySelector(`#pmeds [data-pm-take="${Q(f.id)}"]`)||document.querySelector(`#pmeds [data-pm-del="${Q(f.id)}"]`)):(b=>b&&b.closest('.md-plan'))(document.querySelector(`#mdPlans [data-plan-del="${Q(f.id)}"]`)))}
  if(g==='tasks'){show('tasks');return flash(()=>(b=>b&&b.closest('.item'))(document.querySelector(`#taskList [data-taskedit="${Q(f.i)}"]`)))}
  show(g)};
 const fix=()=>{const B=document.body.classList;if(B.contains('pcal')&&$('home')&&!$('pcA').contains($('home')))$('pcA').prepend($('home'));};
 function setCal(v){const B=document.body.classList;if(!on())v='';const panel=$('detailDate')&&$('detailDate').closest('.meal-card'),home=$('home');if(!panel||!home||!$('pcC'))return;
  const was=B.contains('pcal');B.toggle('pcal',v==='cal');
  if(v==='cal'){if(!hold){hold=document.createComment('detail');panel.before(hold)}if(!$('pcC').contains(panel))$('pcC').append(panel)}else if(hold){hold.replaceWith(panel);hold=null}
  if(was&&!v&&on()&&window.famApplyHomeOrder)famApplyHomeOrder();fix();if(was||v)day(1)}
 window.famPcCal=setCal;window.famPcCalFix=fix;
 /* 제목 줄은 컴퓨터에서만 왼쪽 위 칸으로, 아니면 원래 자리로 */
 window.famPcFrame=want=>{build();const h=$('familyMainHeader');if(!h||!$('pcT'))return;if(!want)setCal('');if(want)$('pcTL').append(h);else if($('pcTL').contains(h))document.body.prepend(h);if(want){wx();day(1)}};
 /* ---- 날씨 한 줄 ---- */
 const G=(b)=>`<svg viewBox="0 0 24 24" aria-hidden="true">${b}</svg>`,CL=(y=0)=>`<path d="M7 ${18.5-y}a4 4 0 0 1 0-8 5.2 5.2 0 0 1 10-1 4.5 4.5 0 0 1 0 9z" fill="#f0e4f3" stroke="#b99ac0" stroke-width="1.5" stroke-linejoin="round"/>`;
 const SUN='<circle cx="12" cy="12" r="5" fill="#fbdc7c" stroke="#d9a84a" stroke-width="1.5"/><path d="M12 2.5v2.4M12 19v2.5M2.5 12h2.4M19 12h2.5M5.3 5.3 7 7M17 17l1.7 1.7M18.7 5.3 17 7M7 17l-1.7 1.7" stroke="#d9a84a" stroke-width="1.6" stroke-linecap="round"/>';
 const ic=(c,h)=>[71,73,75,77,85,86].includes(c)?G(CL(4)+'<path d="M8 18.5h.01M12 20.5h.01M16 18.5h.01" stroke="#b99ac0" stroke-width="2.8" stroke-linecap="round"/>'):c>=51?G(CL(4)+'<path d="M8.5 17.5l-1 3M12.5 17.5l-1 3M16.5 17.5l-1 3" stroke="#9db7dd" stroke-width="1.8" stroke-linecap="round"/>'):[3,45,48].includes(c)?G(CL()):[1,2].includes(c)?G('<circle cx="16" cy="8" r="4" fill="#fbdc7c" stroke="#d9a84a" stroke-width="1.4"/>'+CL()):h!=null&&(h<6||h>=19)?G('<path d="M19 14.5A7.8 7.8 0 0 1 9.5 5 7.8 7.8 0 1 0 19 14.5z" fill="#fbe9ae" stroke="#d9a84a" stroke-width="1.5" stroke-linejoin="round"/>'):G(SUN);
 const nm=c=>c>=95?'천둥번개':[71,73,75,77,85,86].includes(c)?'눈':c>=51?'비':[3,45,48].includes(c)?'흐림':[1,2].includes(c)?'구름 조금':'맑음',R=n=>Math.round(n);
 const SHIRT=G('<path d="M8.5 4 3.5 7l2 4 2-.8V20h9v-9.8l2 .8 2-4-5-3c-.6 1.6-1.8 2.4-3.5 2.4S9.1 5.6 8.5 4z" fill="#e3d3f3" stroke="#a98bc4" stroke-width="1.5" stroke-linejoin="round"/>');
 const wx=()=>{const b=$('pcWx');if(!b)return;const w=window.famWxNow&&famWxNow();if(!w){b.innerHTML='<span class="wn">날씨를 보려면 설정에서 지역을 넣어 주세요</span>';return}
  const now=Date.now(),hr=(w.hr||[]).filter(x=>new Date(x[0]).getTime()>now).filter((x,i)=>i%2===0).slice(0,4);
  const day=(l,x,c)=>x?`<span class="wi ${c}"><small>${l}</small>${ic(x.code)}${R(x.min)}~${R(x.max)}도</span>`:'',f=(window.famWxFit&&famWxFit(w))||{},nm2=window.famWxName?famWxName():'';
  const one=(x,i)=>{const h=+x[0].slice(11,13);return `<span class="wi h${i+1}"><small>${h}시</small>${ic(x[2],h)}${R(x[1])}도</span>`},mm=w.min!=null;
  /* .wL: 컴퓨터 한 줄 / .wP: 패드 — 지역·날씨 | 지금 | 최저·최고 | 시간별과 옷차림 | 내일·모레 (홈에서는 간단히) */
  b.innerHTML=`<span class="wL">${nm2?`<span class="wr">${E(nm2)}</span>`:''}<span class="wn"><b>${R(w.cur)}도</b> ${nm(w.code)}</span>${mm?`<span class="wm"><small>최저</small> <i>${R(w.min)}도</i> <small>최고</small> <em>${R(w.max)}도</em></span>`:''}${hr.map(one).join('')}${day('내일',w.tom,'tm')}${day('모레',w.d2,'d2')}</span>`
   +`<span class="wP"><span class="p1">${nm2?`<span class="wr">${E(nm2)}</span>`:''}<span class="pn">${nm(w.code)}</span></span><b class="p2">${R(w.cur)}도</b><span class="p3 wm"><span class="pn">${nm(w.code)}</span>${mm?`<span><small>최저</small> <i>${R(w.min)}도</i></span><span><small>최고</small> <em>${R(w.max)}도</em></span>`:''}</span><span class="p4">${[hr[1],hr[3]].filter(Boolean).map(one).join('')}</span>${f.fit?`<span class="p5">${SHIRT}<span>${E(f.fit)}</span></span>`:''}<span class="p6">${day('내일',w.tom,'tm')}${day('모레',w.d2,'d2')}</span><span class="p7">${f.dust?`<span>${E(f.dust)}</span>`:''}${day('내일',w.tom,'tm')}${f.rain?`<small>${E(f.rain)}</small>`:''}</span></span>`};
 window.famPcWx=()=>{if(on())wx()};
 /* ---- 오늘 하루 ---- */
 const items=()=>{const T=pick||DK(),H=hid(),out=[],add=(m,t,c,a,b,memo,go,done,col,e,ref,pics)=>out.push({ref,pics,e:mn(e)!=null&&t?hm(mn(e)):'',m,t,c,a,b,memo:String(memo||'').trim(),go,done,col:/^#[0-9a-fA-F]{6}$/.test(col||'')?col:''});
  if(!H.t_timeline)try{(window.famDayRows?famDayRows(T):[]).forEach(r=>add(mn(r.t)??1439,mn(r.t)!=null?hm(mn(r.t)):'',{milk:'y',food:'l',sleep:'l',poop:'p',pee:'p'}[r.type]||'y',r.a,r.b,r.memo,'timeline',false,'',r.e,{id:r.id,date:r.date,kid:r.kid}))}catch(e){console.error(e)}
  if(!H.t_calendar)try{calendarEntriesForDate(T).forEach(x=>{if(x.type==='period')return;const s=x.allDay?null:mn(x.startTime||x.time),note=typeof famDayNote==='function'?famDayNote(x,T):'',pics=window.famDyPics?famDyPics(x,T):null;add(s??-1,s!=null?hm(s):'종일','y',x.text||x.title||'일정',x.location||'',pics!=null?'':[note,x.memo].filter((v,i,a)=>v&&a.indexOf(v)===i).join('\n'),'calendar',false,x.color||'#829FB8',s!=null&&mn(x.endTime)!==s?x.endTime:'',{i:x._index,dy:pics!=null},pics)})}catch(e){}
  if(!H.medalarm)try{RD('medPlans',[]).forEach(p=>{if(window.famPlanOn&&famPlanOn(p,T))(p.times||[]).forEach((tm,i)=>{const dn=!!(p.done&&p.done[T+'_'+i]);add(mn(tm)??1438,mn(tm)!=null?hm(mn(tm)):'','p',`${window.famKidName?famKidName(p.kid):''} ${p.name||'투약'}`.trim(),[p.dose,dn?'먹었어요':''].filter(Boolean).join(' · '),p.memo,'meds',dn,'','',{id:p.id,kid:p.kid,i})})})}catch(e){}
  if(!H.t_meals)try{const d=mealsForDate(T)||{},by={};
   /* 육아 기록에 적은 이유식·간식은 식단표에도 저절로 들어가므로, 같은 아이의 같은 메뉴는 육아 기록 줄 하나만 보여 줌 */
   const nz=v=>String(v||'').replace(/\s*\d+(?:\.\d+)?\s*(g|ml|개)?\s*$/i,'').replace(/\s+/g,''),had={};if(!H.t_timeline)(RD('timeline',[])||[]).forEach(x=>{if(!x||x.date!==T||!['food','snack'].includes(x.type))return;const n=window.famKidName?famKidName(x.child):x.child,h=had[n]=had[n]||new Set();[...(Array.isArray(x.foods)?x.foods.map(o=>o&&o.m):[]),...String(x.foodMenu||x.item||'').split(','),x.foodMenu].forEach(m=>{const q=nz(m);if(q)h.add(q)})});Object.keys(d).forEach(n=>{const p=d[n];if(p&&typeof p==='object')['아침','점심','저녁','간식'].forEach(k=>{const v=String(p[k]||'').split(',').map(z=>z.trim()).filter(z=>z&&!(had[n]&&had[n].has(nz(z)))).join(', ');if(v){(by[k]=by[k]||[]);if(!by[k].includes(v))by[k].push(v)}})});Object.entries({아침:480,점심:720,간식:930,저녁:1080}).forEach(([k,m])=>{if(by[k])add(m,k,'l',by[k].join(' / '),pick?'식단':'오늘 식단','','meals',false,'','',{k})})}catch(e){}
  if(!H.t_tasks)try{RD('tasks',[]).forEach((x,ti)=>{if(!x||(x.done&&!pick)||x.date!==T)return;const s=mn(x.time);add(s??1440,s!=null?hm(s):'할 일','y',x.text,'',x.memo,'tasks',!!x.done,'','',{i:ti})})}catch(e){}
  return out};
 const since=()=>{const now=Date.now(),L=RD('timeline',[]),seen=new Set(),o=[];(Array.isArray(L)?L:[]).filter(x=>x&&x.type==='milk'&&x.date&&mn(x.time)!=null).map(x=>({x,at:new Date(x.date+'T'+hm(mn(x.time)).padStart(5,'0')+':00').getTime()})).filter(v=>v.at<=now&&now-v.at<864e5).sort((a,b)=>b.at-a.at).forEach(v=>{if(seen.has(v.x.child))return;seen.add(v.x.child);o.push(`${window.famKidName?famKidName(v.x.child)+' ':''}${v.x.sub==='breast'?'모유':'분유'} 먹은 지 ${dur((now-v.at)/60000)}`)});return hid().t_timeline?[]:o};
 let last='',seen=0;
 const day=first=>{const b=$('pcDay');if(!b||!on())return;const n=new Date(),nm2=n.getHours()*60+n.getMinutes(),L=items().sort((a,b)=>a.m-b.m),i=L.findIndex(x=>x.m>nm2),nowRow={now:1,t:hm(nm2),c:'p',a:'지금',b:since().join('\n')};if(!pick)L.splice(i<0?L.length:i,0,nowRow);const pd=pick&&new Date(pick+'T12:00:00');$('pcDayT').textContent=pick?`${pd.getMonth()+1}월 ${pd.getDate()}일 (${'일월화수목금토'[pd.getDay()]})`:'오늘 하루';$('pcDayB').hidden=!pick;
  ROWS=L;const h=`<div class="pd">${L.map((x,xi)=>`<div class="pdr${x.now?' now':''}${x.done?' done':''}${x.e?' end':''}"${x.go?` data-pgo="${x.go}" data-pi="${xi}" role="button" tabindex="0"`:''}><em>${E(x.t)}${x.e?WV+E(x.e):''}</em><u class="k${x.c}"${x.col?` style="background:${x.col}"`:''}></u><span>${E(x.a)}</span>${x.b?`<small>${E(x.b)}</small>`:''}${x.memo?`<p>${PEN}<span>${E(x.memo)}</span></p>`:''}${x.pics!=null?`<b class="dyb"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h11a2 2 0 0 1 2 2v14H8a2 2 0 0 1-2-2z" fill="#f9d3e0" stroke="#b9798f" stroke-width="1.7" stroke-linejoin="round"/><path d="M9.5 4v16M12.5 9h3.5" stroke="#b9798f" stroke-width="1.7" stroke-linecap="round"/></svg>일기${x.pics}</b>`:''}</div>`).join('')}</div>${pick?(L.length?'':'<div class="pdn">이날은 적은 내용이 없어요</div>'):L.length<2?'<div class="pdn">오늘 적은 기록과 일정이 시간 순서로 여기에 보여요</div>':''}`;
  if(h!==last){last=h;b.innerHTML=h}
  if(pick){if(first)$('pcD').scrollTop=0}else if(first||!seen){seen=1;requestAnimationFrame(()=>{const D=$('pcD'),c=b.querySelector('.now');if(!D||!c||!D.contains(c)||D.clientHeight<50)return;const y=c.getBoundingClientRect().top-D.getBoundingClientRect().top+D.scrollTop;if(y+c.offsetHeight>D.clientHeight*.8)D.scrollTop=Math.max(0,y-D.clientHeight*.45)})}};
 window.famPcDay=day;let tm=0;const soon=()=>{clearTimeout(tm);tm=setTimeout(()=>day(),250)};
 window.addEventListener('family-data-changed',soon);window.addEventListener('storage',soon);document.addEventListener('visibilitychange',()=>{if(!document.hidden)soon()});setInterval(()=>day(),30000);
})();
