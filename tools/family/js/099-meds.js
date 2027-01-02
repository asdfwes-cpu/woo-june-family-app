
/* 엄마아빠 투약: 약 등록(먹는 때·기간·메모) → 오늘 먹을 약을 눌러 체크, 최근 7일 기록 */
(function(){
 const R=(k,d)=>{try{const v=JSON.parse(localStorage.getItem('family_'+k));return v==null?d:v}catch(e){return d}};
 const S=(k,v)=>{try{if(typeof save==='function')return save(k,v)}catch(e){}localStorage.setItem('family_'+k,JSON.stringify(v))};
 const E=x=>String(x==null?'':x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const P=n=>String(n).padStart(2,'0'),DK=d=>`${d.getFullYear()}-${P(d.getMonth()+1)}-${P(d.getDate())}`,TD=()=>DK(new Date());
 const WHO=[['mom','엄마'],['dad','아빠']],WDN=['일','월','화','수','목','금','토'];let who='mom',ptab='med';
 const T=m=>{try{window.toast?toast(m):null}catch(e){}};
 const AD=(ymd,n)=>{const d=new Date(ymd+'T12:00');d.setDate(d.getDate()+n);return DK(d)};
 const plans=()=>R('medPlans',[])||[],endOf=p=>p.end!==undefined?(p.end||'9999-12-31'):AD(p.start,(p.days||1)-1);
 const on=(p,t)=>t>=p.start&&t<=endOf(p)&&(!p.wd||!p.wd.length||p.wd.includes(new Date(t+'T12:00').getDay()));
 const rep=p=>p.wd&&p.wd.length?p.wd.slice().sort((a,b)=>((a+6)%7)-((b+6)%7)).map(i=>WDN[i]).join('·'):'매일';
 const per=p=>`${p.start.slice(5).replace('-','.')} ~ ${endOf(p)==='9999-12-31'?'계속':endOf(p).slice(5).replace('-','.')}`;
 const tf=t=>{const [h,m]=t.split(':').map(Number);return `${h<12?'오전':'오후'} ${h%12||12}:${P(m)}`};
 let sec=document.getElementById('pmeds');
 if(!sec){sec=document.createElement('section');sec.id='pmeds';sec.className='panel hidden';(document.querySelector('main')||document.body).append(sec)}
 const IC={scan:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#8b6fc9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z" fill="#f9d3e3"/><circle cx="12" cy="13" r="3.5" fill="#fff"/></svg>',
  my:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#8b6fc9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><g transform="rotate(-38 12 12)"><path d="M12 7H8a5 5 0 0 0 0 10h4z" fill="#e7dcf8"/><path d="M12 7h4a5 5 0 0 1 0 10h-4z" fill="#fbe4ee"/></g></svg>',
  bell:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#8b6fc9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z" fill="#fdf0c8"/><path d="M10 21h4"/></svg>'};
 /* ---------- 복약 기록 입력 (자녀투약과 같은 모양, 어른 약 기준) ---------- */
 const DR=[['ace','아세트아미노펜','타이레놀 등 · 성인 1회 500~1,000mg, 4~6시간 간격, 하루 최대 4,000mg이에요. 약 설명서를 꼭 확인해 주세요.'],['ibu','이부프로펜','부루펜 등 · 성인 1회 200~400mg, 하루 3~4회까지예요. 약 설명서를 꼭 확인해 주세요.'],['dex','덱시부프로펜','맥시부펜 등 · 성인 1회 300mg, 하루 2~4회까지예요. 약 설명서를 꼭 확인해 주세요.'],['custom','직접 입력','처방약이나 다른 약은 이름과 용량을 직접 적어 주세요.']];
 const RT=['알약','가루약','물약','주사','패치','기타'];
 const nowHM=()=>{const d=new Date();return `${P(d.getHours())}:${P(d.getMinutes())}`};
 const F={drug:'ace',name:'',dose:'',date:'',time:'',per:'',days:'',route:'알약'};
 const meds=()=>R('meds',[])||[];
 function formHTML(){const d=DR.find(x=>x[0]===F.drug)||DR[0];if(!F.date)F.date=TD();if(!F.time)F.time=nowHM();
  const rec=meds().filter(x=>x.child===who).sort((a,b)=>(b.date+b.time).localeCompare(a.date+a.time)).slice(0,6);
  return `<div class="pm-form"><label class="muted">약 종류</label><div class="cp-chips">${DR.map(([k,n])=>`<button type="button" class="cp-chip${F.drug===k?' on':''}" data-pmd="${k}">${n}</button>`).join('')}</div>
  ${F.drug==='custom'?`<label class="muted">약 이름</label><input id="pmName" class="field" maxlength="24" placeholder="예: 혈압약, 감기약" value="${E(F.name)}">`:''}
  <div class="cp-two"><div><label class="muted">1회 용량</label><input id="pmDose" class="field" maxlength="16" placeholder="예: 1정, 500mg" value="${E(F.dose)}"></div><div></div></div>
  <div class="md-hint">${d[2]}</div>
  <div class="cp-two"><div><label class="muted">날짜</label><input id="pmDate" type="date" class="field" value="${E(F.date)}"></div><div><label class="muted">시간</label><input id="pmTime" type="text" class="field" maxlength="5" value="${E(F.time)}"></div></div>
  <div class="cp-two"><div><label class="muted">1일 투여 횟수</label><input id="pmPer" class="field" inputmode="numeric" maxlength="1" placeholder="예: 3 (선택)" value="${E(F.per)}"></div><div><label class="muted">총 투여 기간 (일)</label><input id="pmDays" class="field" inputmode="numeric" maxlength="3" placeholder="예: 5 (선택)" value="${E(F.days)}"></div></div>
  <label class="muted">투여 방법</label><div class="cp-chips md-way">${RT.map(x=>`<button type="button" class="cp-chip${F.route===x?' on':''}" data-pmr="${x}">${x}</button>`).join('')}</div>
  <div class="md-hint">1일 횟수를 적으면 그만큼 복약 알람도 같이 만들어요.</div>
  <div class="cp-save"><button class="btn" type="button" id="pmSave">저장</button></div>
  ${rec.length?`<div class="st-h" style="margin-top:10px">최근 복약 기록</div><div class="pm-box">${rec.map(x=>`<div class="pm-day"><div class="pm-n"><b>${E(x.name||'약')}</b><small>${E(x.date.slice(5).replace('-','.'))} ${E(x.time||'')} · ${E([x.dose,x.route].filter(Boolean).join(' · '))}</small></div><button type="button" class="btn" data-pm-rdel="${E(x.id)}">삭제</button></div>`).join('')}</div>`:''}</div>`}
 function pmSave(){const d=DR.find(x=>x[0]===F.drug)||DR[0],name=F.drug==='custom'?F.name.trim():d[1];if(!name){T('약 이름을 적어 주세요');return}
  const tm=/^\d{1,2}:\d{2}$/.test(F.time)?F.time.padStart(5,'0'):nowHM(),date=(typeof normalizeFamilyDate==='function'&&normalizeFamilyDate(F.date))||TD(),per=Math.min(6,Math.max(0,parseInt(F.per,10)||0)),days=Math.max(0,parseInt(F.days,10)||0);
  const a=meds();a.push({id:Date.now().toString(36),child:who,date,time:tm,cls:'adult:'+name,drug:F.drug,name,ml:0,unit:'',dose:F.dose.trim(),conc:0,mg:0,weight:0,route:F.route,cat:'adult',sub:'',per:per||'',days:days||'',done:false});S('meds',a);
  if(per){const TT={1:['08:00'],2:['08:00','20:00'],3:['08:00','13:00','19:00'],4:['08:00','12:00','16:00','20:00'],5:['07:00','10:00','13:00','16:00','19:00'],6:['07:00','10:00','13:00','16:00','19:00','22:00']}[per];
   const pl=plans(),p={id:'p'+Date.now().toString(36),kid:who,name,dose:F.dose.trim(),route:F.route,times:TT,start:date,wd:[],done:{}};if(days)p.days=days;else p.end='';
   if(date===TD()){let k=0;TT.forEach((x,i)=>{if(x<=tm)k=i});p.done[date+'_'+k]=1}pl.push(p);S('medPlans',pl);try{famPlanSync()}catch(e){}}
  try{famHomeMed()}catch(e){}T(per?`저장했어요 · 복약 알람 하루 ${per}번도 만들었어요`:'복약 기록을 저장했어요');F.dose='';F.per='';F.days='';F.name='';F.time='';render()}
 function render(){window.__pmWho=who;const t=TD(),all=plans().filter(p=>p.kid===who),today=all.filter(p=>on(p,t));
  const wk=[];for(let i=6;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);const ds=DK(d),ps=all.filter(p=>on(p,ds));wk.push({d,need:ps.reduce((a,p)=>a+p.times.length,0),got:ps.reduce((a,p)=>a+p.times.filter((x,j)=>p.done&&p.done[ds+'_'+j]).length,0)})}
  sec.innerHTML=`<div class="row cp-head"><h2>💊 투약</h2></div>
  <div class="cp-chips" id="pmWho">${WHO.map(([k,n])=>`<button type="button" class="cp-chip${who===k?' on':''}" data-pmw="${k}">${n}</button>`).join('')}</div>
  <div class="md-seg" role="tablist"><button type="button" data-pmtab="med" class="${ptab==='med'?'on':''}">${IC.my}약</button><button type="button" data-pmtab="alarm" class="${ptab==='alarm'?'on':''}">${IC.bell}알람</button></div>
  <div${ptab==='med'?'':' hidden'}><label class="muted">약 불러오기</label><div class="md-tools pm-tools"><button type="button" class="btn" data-pm-scan>${IC.scan}처방전 촬영</button><button type="button" class="btn" data-pm-my>${IC.my}내 약 등록·사용</button></div>
  <div id="pmScanHost"></div>${formHTML()}
  <div class="st-h">오늘 먹을 약 <small>${new Date().getMonth()+1}.${new Date().getDate()}</small></div>
  <div class="pm-box">${today.length?today.map(p=>`<div class="pm-day"><div class="pm-n"><b>${E(p.name||'약')}</b><small>${E([p.dose,p.route].filter(Boolean).join(' · '))}</small></div><div class="pm-slots">${p.times.map((tm,j)=>{const d=p.done&&p.done[t+'_'+j];return `<button type="button" class="cp-chip${d?' on':''}" data-pm-take="${E(p.id)}" data-i="${j}">${d?'✓ ':''}${tf(tm)}</button>`}).join('')}</div></div>`).join(''):'<div class="cp-empty" style="padding:14px 0">오늘 먹을 약이 없어요. 복약 알람으로 등록해 보세요.</div>'}</div>
  <div class="st-h">최근 7일</div><div class="pm-wk">${wk.map(w=>`<div class="${w.need&&w.got>=w.need?'full':''}">${WDN[w.d.getDay()]}<b>${w.need?w.got+'/'+w.need:'-'}</b></div>`).join('')}</div></div>
  <div${ptab==='alarm'?'':' hidden'}><div class="md-tools"><button type="button" class="btn" data-pm-add>${IC.bell}알람 만들기</button></div><div class="st-h" style="margin-top:14px">복약 알람</div><div class="md-hint">알람 시간에 알려 주고, 홈 화면 복약 알람에 아이 약과 함께 보여요.</div>
  <div class="pm-box">${all.length?all.map(p=>`<div class="pm-day"><div class="pm-n"><b>${E(p.name||'약')}${p.dose?' · '+E(p.dose):''}</b><small>${p.times.map(tf).join(', ')} · ${rep(p)} 하루 ${p.times.length}회 · ${per(p)}</small></div><button type="button" class="btn" data-pm-del="${E(p.id)}">삭제</button></div>`).join(''):'<div class="cp-empty" style="padding:14px 0">등록한 복약 알람이 없어요.</div>'}</div></div>`;
  {const dEl=document.getElementById('pmDate');if(dEl&&window.FamilyPickers)try{FamilyPickers.date({input:dEl,triggerId:'pmDatePicker',label:'날짜 선택'});dEl.value=F.date}catch(e){}}
  const msg=document.getElementById('mdScanMsg'),host=document.getElementById('pmScanHost');if(msg&&host&&sec.contains(host)&&window.__pmScanMoved){host.append(msg)}}
 window.famPmRender=render;
 /* 처방전 촬영 결과 칸을 잠깐 이 화면으로 가져와 씀 (자녀투약 화면으로 가면 돌려놓음) */
 const msgHome=()=>{const m=document.getElementById('mdScanMsg'),f=document.getElementById('mdImpFile');if(m&&f&&m.previousElementSibling!==f)f.after(m);window.__pmScanMoved=false};
 const os=window.show;if(typeof os==='function')window.show=function(tab){if(tab!=='pmeds'){window.__pmWho=null;msgHome()}return os.apply(this,arguments)};
 const onF=e=>{const m={pmName:'name',pmDose:'dose',pmDate:'date',pmTime:'time',pmPer:'per',pmDays:'days'}[e.target.id];if(m)F[m]=e.target.value};sec.addEventListener('input',onF);sec.addEventListener('change',onF);
 sec.addEventListener('click',e=>{const t=e.target;const pt=t.closest('[data-pmtab]');if(pt){ptab=pt.dataset.pmtab;return render()}const pd=t.closest('[data-pmd]');if(pd){F.drug=pd.dataset.pmd;return render()}const pr=t.closest('[data-pmr]');if(pr){F.route=pr.dataset.pmr;return render()}
  if(t.closest('#pmSave'))return pmSave();const rd=t.closest('[data-pm-rdel]');if(rd){if(!confirm('이 복약 기록을 지울까요?'))return;S('meds',meds().filter(x=>x.id!==rd.dataset.pmRdel));return render()}
const wb=t.closest('[data-pmw]');if(wb){who=wb.dataset.pmw;return render()}
  if(t.closest('[data-pm-add]')){window.__pmWho=who;return window.famPlanSheet&&famPlanSheet({kid:who})}
  if(t.closest('[data-pm-my]')){const b=document.getElementById('mdMyBtn');return b&&b.click()}
  if(t.closest('[data-pm-scan]')){window.__pmWho=who;const m=document.getElementById('mdScanMsg'),h=document.getElementById('pmScanHost');if(m&&h){h.append(m);window.__pmScanMoved=true}const b=document.getElementById('mdScanBtn');return b&&b.click()}
  const dl=t.closest('[data-pm-del]');if(dl){if(!confirm('이 복약 알람을 지울까요?'))return;S('medPlans',plans().filter(x=>x.id!==dl.dataset.pmDel));try{famPlanSync()}catch(e){}return render()}
  const tk=t.closest('[data-pm-take]');if(tk){const a=plans(),p=a.find(x=>x.id===tk.dataset.pmTake);if(!p)return;p.done=p.done||{};const k=TD()+'_'+tk.dataset.i;if(p.done[k])delete p.done[k];else p.done[k]=1;S('medPlans',a);try{famHomeMed()}catch(e){}render()}});
 /* 복약 알람을 만들면 이 화면도 새로 */
 setInterval(()=>{if(!sec.classList.contains('hidden')&&!document.querySelector('.fvc-wrap')){const sig=JSON.stringify(plans().filter(p=>p.kid===who).map(p=>[p.id,p.done]));if(sig!==sec.__sig){sec.__sig=sig;render()}}},1500);
 window.familyPageRender=window.familyPageRender||{};window.familyPageRender.pmeds=render;
 /* 나의 가계부로 보낼 문구 복사 (새벽배송 금액 등) */
 window.famLedgerCopy=function(items){if(!items||!items.length)return;const md=ds=>`${+ds.slice(5,7)}/${+ds.slice(8)}`;
  const txt='[우준앱 장보기]\n'+items.map(x=>`${md(x.date)} ${x.text} ${Number(x.amount).toLocaleString('ko-KR')}원 (${x.pay||'카드'})`).join('\n');
  if(!confirm(`나의 가계부에 붙여 넣을 문구를 복사할까요?\n\n${txt}`))return;
  const ok=()=>T('복사했어요. 나의 가계부 › 문자 붙여넣기에 붙여 넣어 주세요');
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(ok).catch(fb);else fb();
  function fb(){const ta=document.createElement('textarea');ta.value=txt;document.body.append(ta);ta.select();try{document.execCommand('copy');ok()}catch(e){T('복사하지 못했어요')}ta.remove()}};
 /* 예전 가계부 기록 백업: 나의 가계부 › 백업·불러오기에서 고르면 지금 기록에 더해짐 */
 window.famLedgerExport=function(){const rows=R('ledger',[])||[];if(!rows.length){T('내보낼 가계부 기록이 없어요');return}
  const o={type:'woojun-family-ledger',v:1,at:Date.now(),rows,cats:R('ledgerCats',null),fixed:R('ledgerFixed',null),budgets:R('ledgerBudgets',null)};
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(o)],{type:'application/json'}));a.download=`우준앱_가계부_백업_${TD().replace(/-/g,'')}.json`;document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500);T(`가계부 기록 ${rows.length}건을 파일로 저장했어요`)};
 /* 설정 › 가족관리 아래에 백업 버튼 */
 const fsb=()=>{const g=[...document.querySelectorAll('.fs-group-title')].find(x=>x.textContent.trim()==='자녀관리');if(!g||document.getElementById('famLedgerExportBtn'))return;
  const d=document.createElement('div');d.className='fs-ledger-exp';d.innerHTML='<button type="button" class="btn" id="famLedgerExportBtn" style="width:100%;margin:6px 0 12px">예전 가계부 기록 내보내기 (나의 가계부로 옮기기)</button>';g.before(d);d.querySelector('button').onclick=()=>window.famLedgerExport()};
 /* 예전 가계부 기록 내보내기 버튼은 없앰 (함수는 남겨 둠) */
})();
