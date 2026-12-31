/* 넓은 컴퓨터(body.pc3)에서만: 위쪽 반반(제목·날짜 | 앱 버튼·날씨), 가운데 '오늘 하루' 시간순 */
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
  L.before(t,c);const x=document.createElement('button');x.type='button';x.id='pcX';x.textContent='닫기';x.onclick=()=>{setCal('');window.show&&show('calendar')};L.prepend(x);
  /* 홈 버튼(마이크 옆): 세 칸(캘린더·오늘 하루·위젯)은 홈에서만. 캘린더 버튼은 캘린더 | 고른 날짜 상세 두 페이지 */
  const hb=document.createElement('button');hb.type='button';hb.id='pcHome';hb.className='btn';hb.textContent='홈';hb.onclick=()=>{setCal('');window.show&&show('calendar')};const hw=document.createElement('div');hw.className='fh-widget fh-home';hw.append(hb);const hl=document.querySelector('#familyMainHeader .family-header-layout');if(hl)hl.append(hw);
  const pg=document.createElement('div');pg.id='pcC';d.parentElement.after(pg);
  t.addEventListener('click',e=>{const b=e.target.closest('#pcTiles .tile');if(!b)return;setCal(b.dataset.open==='calendar'?'cal':'')},true);
  /* 캘린더에서 날짜를 고르면(상세 칸의 날짜가 바뀌면) 가운데 요약도 그 날짜로 */
  $('pcDayB').onclick=()=>{const m=$('todayMonth');if(m)m.click();if(pick){pick='';try{selectedCalendarDate=DK();showDateDetailsPage(DK())}catch(x){}day(1)}};
  const dd=$('detailDate');if(dd)new MutationObserver(()=>{const v=(dd.textContent.match(/\d{4}-\d{2}-\d{2}/)||[''])[0],n=v&&v!==DK()?v:'';if(n!==pick){pick=n;day(1)}}).observe(dd,{childList:true,characterData:true,subtree:true});
  $('pcWx').onclick=()=>$('pcTR').classList.toggle('wxo');
  document.addEventListener('click',e=>{if(!e.target.closest('#pcTR'))$('pcTR').classList.remove('wxo')});
  d.addEventListener('click',e=>{const b=e.target.closest('[data-pgo]');if(!b)return;const g=b.dataset.pgo;if(g==='calendar'){try{const T=pick||DK();selectedCalendarDate=T;show('calendar');setCal('cal');showDateDetailsPage(T)}catch(x){}return}show(g)});
 };
 let hold=null,pick='';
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
  const day=(l,x)=>x?`<span class="wi"><small>${l}</small>${ic(x.code)}${R(x.min)}~${R(x.max)}도</span>`:'';
  b.innerHTML=`<span class="wn"><b>${R(w.cur)}도</b> ${nm(w.code)}</span>`+hr.map(x=>{const h=+x[0].slice(11,13);return `<span class="wi"><small>${h}시</small>${ic(x[2],h)}${R(x[1])}도</span>`}).join('')+day('내일',w.tom)+day('모레',w.d2);
  /* 패드에서는 앱 버튼 줄만큼 키워서 아랫줄에 옷차림 */
  const f=window.famWxFit&&famWxFit(w);if(f)b.innerHTML+=`<span class="wo"><span class="wof">${SHIRT}${E(f.fit)}</span><small>${f.more.map(E).join(' <br>')}</small></span>`};
 window.famPcWx=()=>{if(on())wx()};
 /* ---- 오늘 하루 ---- */
 const items=()=>{const T=pick||DK(),H=hid(),out=[],add=(m,t,c,a,b,memo,go,done,col,e)=>out.push({e:mn(e)!=null&&t?hm(mn(e)):'',m,t,c,a,b,memo:String(memo||'').trim(),go,done,col:/^#[0-9a-fA-F]{6}$/.test(col||'')?col:''});
  if(!H.t_timeline)try{(window.famDayRows?famDayRows(T):[]).forEach(r=>add(mn(r.t)??1439,mn(r.t)!=null?hm(mn(r.t)):'',{milk:'y',food:'l',sleep:'l',poop:'p',pee:'p'}[r.type]||'y',r.a,r.b,r.memo,'timeline',false,'',r.e))}catch(e){console.error(e)}
  if(!H.t_calendar)try{calendarEntriesForDate(T).forEach(x=>{if(x.type==='period')return;const s=x.allDay?null:mn(x.startTime||x.time),note=typeof famDayNote==='function'?famDayNote(x,T):'';add(s??-1,s!=null?hm(s):'종일','y',x.text||x.title||'일정',x.location||'',[note,x.memo].filter((v,i,a)=>v&&a.indexOf(v)===i).join('\n'),'calendar',false,x.color||'#829FB8',s!=null&&mn(x.endTime)!==s?x.endTime:'')})}catch(e){}
  if(!H.medalarm)try{RD('medPlans',[]).forEach(p=>{if(window.famPlanOn&&famPlanOn(p,T))(p.times||[]).forEach((tm,i)=>{const dn=!!(p.done&&p.done[T+'_'+i]);add(mn(tm)??1438,mn(tm)!=null?hm(mn(tm)):'','p',`${window.famKidName?famKidName(p.kid):''} ${p.name||'투약'}`.trim(),[p.dose,dn?'먹었어요':''].filter(Boolean).join(' · '),p.memo,'meds',dn)})})}catch(e){}
  if(!H.t_meals)try{const d=mealsForDate(T)||{},by={};Object.keys(d).forEach(n=>{const p=d[n];if(p&&typeof p==='object')['아침','점심','저녁','간식'].forEach(k=>{const v=String(p[k]||'').trim();if(v){(by[k]=by[k]||[]);if(!by[k].includes(v))by[k].push(v)}})});Object.entries({아침:480,점심:720,간식:930,저녁:1080}).forEach(([k,m])=>{if(by[k])add(m,k,'l',by[k].join(' / '),pick?'식단':'오늘 식단','','meals')})}catch(e){}
  if(!H.t_tasks)try{RD('tasks',[]).forEach(x=>{if(!x||(x.done&&!pick)||x.date!==T)return;const s=mn(x.time);add(s??1440,s!=null?hm(s):'할 일','y',x.text,'',x.memo,'tasks',!!x.done)})}catch(e){}
  return out};
 const since=()=>{const now=Date.now(),L=RD('timeline',[]),seen=new Set(),o=[];(Array.isArray(L)?L:[]).filter(x=>x&&x.type==='milk'&&x.date&&mn(x.time)!=null).map(x=>({x,at:new Date(x.date+'T'+hm(mn(x.time)).padStart(5,'0')+':00').getTime()})).filter(v=>v.at<=now&&now-v.at<864e5).sort((a,b)=>b.at-a.at).forEach(v=>{if(seen.has(v.x.child))return;seen.add(v.x.child);o.push(`${window.famKidName?famKidName(v.x.child)+' ':''}${v.x.sub==='breast'?'모유':'분유'} 먹은 지 ${dur((now-v.at)/60000)}`)});return hid().t_timeline?[]:o};
 let last='',seen=0;
 const day=first=>{const b=$('pcDay');if(!b||!on())return;const n=new Date(),nm2=n.getHours()*60+n.getMinutes(),L=items().sort((a,b)=>a.m-b.m),i=L.findIndex(x=>x.m>nm2),nowRow={now:1,t:hm(nm2),c:'p',a:'지금',b:since().join('\n')};if(!pick)L.splice(i<0?L.length:i,0,nowRow);const pd=pick&&new Date(pick+'T12:00:00');$('pcDayT').textContent=pick?`${pd.getMonth()+1}월 ${pd.getDate()}일 (${'일월화수목금토'[pd.getDay()]})`:'오늘 하루';$('pcDayB').hidden=!pick;
  const h=`<div class="pd">${L.map(x=>`<div class="pdr${x.now?' now':''}${x.done?' done':''}${x.e?' end':''}"${x.go?` data-pgo="${x.go}" role="button" tabindex="0"`:''}><em>${E(x.t)}${x.e?WV+E(x.e):''}</em><u class="k${x.c}"${x.col?` style="background:${x.col}"`:''}></u><span>${E(x.a)}</span>${x.b?`<small>${E(x.b)}</small>`:''}${x.memo?`<p>${PEN}<span>${E(x.memo)}</span></p>`:''}</div>`).join('')}</div>${pick?(L.length?'':'<div class="pdn">이날은 적은 내용이 없어요</div>'):L.length<2?'<div class="pdn">오늘 적은 기록과 일정이 시간 순서로 여기에 보여요</div>':''}`;
  if(h!==last){last=h;b.innerHTML=h}
  if(pick){if(first)$('pcD').scrollTop=0}else if(first||!seen){seen=1;requestAnimationFrame(()=>{const D=$('pcD'),c=b.querySelector('.now');if(!D||!c||!D.contains(c)||D.clientHeight<50)return;const y=c.getBoundingClientRect().top-D.getBoundingClientRect().top+D.scrollTop;if(y+c.offsetHeight>D.clientHeight*.8)D.scrollTop=Math.max(0,y-D.clientHeight*.45)})}};
 window.famPcDay=day;let tm=0;const soon=()=>{clearTimeout(tm);tm=setTimeout(()=>day(),250)};
 window.addEventListener('family-data-changed',soon);window.addEventListener('storage',soon);document.addEventListener('visibilitychange',()=>{if(!document.hidden)soon()});setInterval(()=>day(),30000);
})();
