
/* TV 시청 시간 관리: 하루 최대 시간 · 타이머 · 누적 · 다 쓰면 음성+알람 (육아 기록 카드 + 홈 위젯) */
(()=>{
 const $=id=>document.getElementById(id);
 const E=x=>String(x==null?'':x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const pad=n=>String(n).padStart(2,'0'),iso=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`,hm=d=>`${pad(d.getHours())}:${pad(d.getMinutes())}`;
 const J=(k,d)=>{try{const v=JSON.parse(localStorage.getItem('family_'+k)||'null');return v==null?d:v}catch(e){return d}};
 const put=(k,v)=>{try{if(typeof save==='function')save(k,v);else localStorage.setItem('family_'+k,JSON.stringify(v))}catch(x){localStorage.setItem('family_'+k,JSON.stringify(v))}};
 const num=x=>{const n=parseFloat(String(x==null?'':x).replace(/[^\d.]/g,''));return isNaN(n)?0:n};
 const tt=m=>{try{toast(m)}catch(e){}};
 const prof=()=>(typeof familyProfile!=='undefined'?familyProfile:{})||{};
 const allKids=()=>{let ks=[];try{ks=window.FamilyKids?FamilyKids.kids():[]}catch(e){}if(!ks.length){const P=prof();ks=[{k:'first',n:P.firstName||'첫째'},{k:'second',n:P.secondName||'둘째'}]}return ks};
 const nameOf=k=>(allKids().find(x=>x.k===k)||{n:'아이'}).n;
 const callName=n=>{const c=String(n||'').slice(-1).charCodeAt(0)-44032;return n+(c>=0&&c<=11171&&c%28?'아':'야')};
 const tvKids=()=>{const h=prof().hidden||{},off=J('tlTypeOff',{}),offOf=k=>Array.isArray(off)?off:((off&&off[k])||[]);return allKids().filter(x=>!h['k_timeline_'+x.k]&&!offOf(x.k).includes('tv'))};
 const durTx=m=>{m=Math.max(0,Math.round(m));const h=Math.floor(m/60),mm=m%60;return h?(h+'시간'+(mm?' '+mm+'분':'')):mm+'분'};
 const clockTx=s=>{s=Math.max(0,Math.ceil(s));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return h?`${h}:${pad(m)}:${pad(x)}`:`${m}:${pad(x)}`};
 const ptime=v=>{v=String(v||'').replace(/\D/g,'');if(v.length===3)v='0'+v;if(v.length!==4)return '';const h=+v.slice(0,2),m=+v.slice(2);return h<=23&&m<=59?`${pad(h)}:${pad(m)}`:''};
 const at=(t,base)=>{const d=new Date(base||Date.now());const [h,m]=t.split(':').map(Number);d.setHours(h,m,0,0);return d.getTime()};

 /* ---------- 데이터 ---------- */
 const limitOf=k=>{const v=J('tvLimit',{})[k];return v==null?120:+v};
 const runs=()=>J('tvRun',{})||{};
 const setRuns=r=>put('tvRun',r);
 function recMin(x){const a=num(x.amount)||num(x.dur);if(a)return a;if(x.time&&x.end){const [h1,m1]=x.time.split(':').map(Number),[h2,m2]=x.end.split(':').map(Number);return ((h2*60+m2)-(h1*60+m1)+1440)%1440}return 0}
 function watched(k){const td=iso(new Date());let m=(J('timeline',[])||[]).filter(x=>x&&x.child===k&&x.type==='tv'&&x.date===td).reduce((t,x)=>t+recMin(x),0);const r=runs()[k];if(r&&iso(new Date(r.start))===td)m+=Math.max(0,(Date.now()-r.start)/60000);return m}
 const remain=k=>Math.max(0,limitOf(k)-watched(k));

 /* ---------- 소리 · 음성 ---------- */
 let AC=null,loop=null;
 const unlock=()=>{try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){}};
 function tone(f,ms,v){try{unlock();const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(v||.18,AC.currentTime);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+ms/1000);o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+ms/1000)}catch(e){}}
 const chime=()=>{tone(880,260);setTimeout(()=>tone(1175,380),220)};
 function alarmOn(){alarmOff();const ring=()=>{tone(988,180,.22);setTimeout(()=>tone(784,180,.22),220);setTimeout(()=>tone(988,180,.22),440);try{navigator.vibrate&&navigator.vibrate([300,150,300])}catch(e){}};ring();loop=setInterval(ring,1800);setTimeout(alarmOff,60000)}
 function alarmOff(){if(loop){clearInterval(loop);loop=null}}
 function speak(t){try{if(!('speechSynthesis' in window))return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='ko-KR';u.rate=.95;u.pitch=1.05;const v=speechSynthesis.getVoices().find(x=>/ko/i.test(x.lang));if(v)u.voice=v;speechSynthesis.speak(u)}catch(e){}}

 /* ---------- 아이콘 (앱 테마) ---------- */
 const TVG='<path d="M17 9 l7 7 l7-7" fill="none" stroke="#8b6fc9" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><rect x="5" y="15" width="38" height="25" rx="7" fill="#e7dcf8" stroke="#8b6fc9" stroke-width="2.4"/><rect x="10" y="20" width="22" height="15" rx="4" fill="#fbe1ec"/><path d="M13.5 24 q2-2 4 0" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/><circle cx="37.5" cy="23.5" r="2" fill="#f4a7c6"/><circle cx="37.5" cy="30.5" r="2" fill="#f7dc8f"/><path d="M13 40.5 l-2 3 M35 40.5 l2 3" stroke="#8b6fc9" stroke-width="2.4" stroke-linecap="round"/>';
 const TV=s=>`<svg class="tv-ic" viewBox="0 0 48 48" width="${s}" height="${s}" aria-hidden="true">${TVG}</svg>`;
 const CLK=s=>`<svg class="tv-ic" viewBox="0 0 48 48" width="${s}" height="${s}" aria-hidden="true"><path d="M9 13 a6 6 0 0 1 9-5 M39 13 a6 6 0 0 0 -9-5" fill="#f7dc8f" stroke="#8b6fc9" stroke-width="2.4" stroke-linecap="round"/><circle cx="24" cy="26" r="15" fill="#fff6d8" stroke="#8b6fc9" stroke-width="2.4"/><path d="M24 17.5 V26 l6 4" fill="none" stroke="#e88fb4" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="24" cy="26" r="1.8" fill="#8b6fc9"/><path d="M14 40 l-3 3.5 M34 40 l3 3.5" stroke="#8b6fc9" stroke-width="2.4" stroke-linecap="round"/></svg>`;
 const NO=s=>`<svg viewBox="0 0 96 96" width="${s}" height="${s}" aria-hidden="true"><circle cx="48" cy="48" r="42" fill="#fff4f8" stroke="#f0a9c7" stroke-width="6"/><g transform="translate(19.2 17) scale(1.2)">${TVG}</g><path d="M18.3 18.3 L77.7 77.7" stroke="#f0a9c7" stroke-width="6" stroke-linecap="round" opacity=".92"/></svg>`;

 /* ---------- 시작 · 멈춤 · 기록 ---------- */
 function start(k,o){
  unlock();const r=runs();if(r[k]){tt(nameOf(k)+' TV 타이머가 이미 돌아가고 있어요');return}
  if(remain(k)<=0){bigAlert(k,true);return}
  const now=Date.now();let st=now,target=null;
  if(o&&o.s){const s=at(o.s);if(s<=now&&now-s<12*3600e3)st=s}
  if(o&&o.e){let e=at(o.e);if(e<=st)e+=864e5;if(e>now)target=e;else{tt('종료 시각이 이미 지났어요');return}}
  else if(o&&o.m==='rest')target=null;
  else if(o&&o.m)target=now+o.m*60000;
  r[k]={start:st,target,prog:(o&&o.prog)||''};setRuns(r);
  {const n=nameOf(k),lt=now+remain(k)*60000,ft=target?Math.min(target,lt):lt;window.famNativeAlarm&&famNativeAlarm('tv_'+k+'_'+st,ft,`📺 ${callName(n)}, TV 끌 시간이야`,target&&target<=lt?'타이머가 끝났어요':'오늘 볼 수 있는 TV 시간을 다 봤어요','tab=timeline')}
  try{Notification&&Notification.permission==='default'&&Notification.requestPermission()}catch(e){}
  tt(target?`${hm(new Date(target))}까지 타이머를 맞췄어요`:'TV 시간을 재기 시작했어요');paintAll();tick();
 }
 function stop(k,when,silent){
  const r=runs(),x=r[k];if(!x)return;delete r[k];setRuns(r);window.famNativeCancel&&famNativeCancel('tv_'+k+'_'+x.start);
  const end=Math.min(when||Date.now(),Date.now()),mins=Math.max(1,Math.round((end-x.start)/60000));
  const a=J('timeline',[])||[];a.push({id:Date.now().toString(36),child:k,date:iso(new Date(x.start)),time:hm(new Date(x.start)),end:hm(new Date(end)),dur:String(mins),amount:String(mins),type:'tv',sub:'',memo:'',prog:x.prog||'',detail:[]});put('timeline',a);
  try{if(window.familyPageRender&&!$('timeline').classList.contains('hidden'))familyPageRender.timeline()}catch(e){}
  if(!silent)tt(`${nameOf(k)} TV ${durTx(mins)} 본 걸로 저장했어요`);paintAll();
 }
 function firedKey(k){const f=J('tvFired',{})||{};return (f[iso(new Date())]||{})[k]}
 function setFired(k){const f=J('tvFired',{})||{},d=iso(new Date());Object.keys(f).forEach(x=>{if(x!==d)delete f[x]});(f[d]=f[d]||{})[k]=limitOf(k);put('tvFired',f)}
 function tick(){
  const r=runs(),now=Date.now();
  Object.keys(r).forEach(k=>{const x=r[k];if(!x)return;
   const lim=limitOf(k),w=watched(k);
   if(w>=lim){const over=(w-lim)*60000;stop(k,now-over,true);if(firedKey(k)!==lim){setFired(k);bigAlert(k)}return}
   if(x.target&&now>=x.target){stop(k,x.target,true);shortAlert(k)}});
  paintLive();
 }
 function shortAlert(k){chime();const n=nameOf(k);speak(`${callName(n)}, 타이머가 끝났어. TV 끌 시간이야.`);tt(`${n} 타이머가 끝났어요`);try{if(Notification.permission==='granted')new Notification('⏰ TV 타이머 끝',{body:`${n} · 오늘 남은 시간 ${durTx(remain(k))}`,tag:'tvt'+k})}catch(e){}}
 function bigAlert(k,again){
  const n=nameOf(k),lim=limitOf(k),msg=`${callName(n)}, 오늘 볼 수 있는 TV 시간 ${durTx(lim)}을 다 봤어. 이제 TV 끄고 다른 놀이 하자!`;
  document.querySelectorAll('.tvm').forEach(x=>x.remove());
  const w=document.createElement('div');w.className='tvm';w.innerHTML=`<div class="c" role="alertdialog" aria-label="오늘 TV 시간 끝"><div class="ic">${NO(92)}</div><div class="tt">오늘 TV 시간 끝!</div><div class="ds">${E(callName(n))}, 오늘 볼 수 있는 TV 시간<br><b>${E(durTx(lim))}</b>을 다 봤어.<br>이제 TV 끄고 다른 놀이 하자!</div><div class="act"><button type="button" class="btn tvm-again">다시 듣기</button><button type="button" class="btn tvm-ok">TV 껐어</button></div></div>`;
  document.body.append(w);if(!again)alarmOn();speak(msg);
  try{if(Notification.permission==='granted')new Notification('📺 오늘 TV 시간 끝!',{body:msg,tag:'tvl'+k,requireInteraction:true})}catch(e){}
  w.onclick=e=>{if(e.target.closest('.tvm-again')){alarmOff();speak(msg);return}if(e.target.closest('.tvm-ok')){alarmOff();try{speechSynthesis.cancel()}catch(x){}w.remove()}};
 }
 function limitSheet(k){
  const cur=limitOf(k),w=document.createElement('div');w.className='fvc-wrap';
  w.innerHTML=`<div class="fvc-card fq-card" role="dialog" aria-label="하루 최대 TV 시간"><div class="fvc-title">${TV(20)} ${E(nameOf(k))} 하루 최대 TV 시간</div><div class="tvl-sel"><select class="field" data-q="h">${[0,1,2,3,4,5,6].map(h=>`<option value="${h}"${Math.floor(cur/60)===h?' selected':''}>${h}시간</option>`).join('')}</select><select class="field" data-q="m">${[0,10,20,30,40,50].map(m=>`<option value="${m}"${cur%60===m?' selected':''}>${m}분</option>`).join('')}</select></div><div class="md-hint">오늘 본 시간 ${E(durTx(watched(k)))}</div><div class="fvc-act"><button type="button" class="fb-secondary" data-x>취소</button><button type="button" class="fb-primary" data-ok>저장</button></div></div>`;
  document.body.append(w);
  w.onclick=e=>{if(e.target===w||e.target.closest('[data-x]')){w.remove();return}if(!e.target.closest('[data-ok]'))return;const v=(+w.querySelector('[data-q="h"]').value)*60+(+w.querySelector('[data-q="m"]').value);if(v<10){tt('10분 이상으로 정해 주세요');return}const L=J('tvLimit',{})||{};L[k]=v;put('tvLimit',L);w.remove();paintAll();tt(`${nameOf(k)} 하루 최대 ${durTx(v)}로 정했어요`)};
 }

 /* ---------- 육아 기록 › TV 시청 카드 ---------- */
 const curKid=()=>{const b=document.querySelector('#tlKids .cp-chip.on');return b?b.dataset.k:'first'};
 const tvOn=()=>{const t=$('timeline');return t&&!t.classList.contains('hidden')&&t.classList.contains('tl-write')&&!!document.querySelector('#tlTypes [data-k="tv"].on')};
 let cardKid='';
 function card(){
  const tl=$('timeline'),rw=$('tlRangeWrap');if(!tl||!rw)return;const on=tvOn();tl.classList.toggle('tv-on',on);
  let c=$('tvCard');if(!on){if(c)c.remove();cardKid='';return}
  const k=curKid();if(c&&cardKid===k){live();return}
  if(c)c.remove();cardKid=k;
  c=document.createElement('div');c.id='tvCard';c.className='tvq';
  c.innerHTML=`<div class="h"><b>${TV(20)} <span data-tv="name"></span> 오늘 TV 시간</b><button type="button" class="btn" id="tvLimitEdit"></button></div><div class="bar"><i data-tv="bar"></i></div><div class="nums"><span>오늘 본 시간 <b data-tv="w"></b></span><span class="left">남은 시간 <b data-tv="r"></b></span></div>
  <div class="t">${CLK(15)} 타이머로 보기</div><div class="row" data-tv="chips"><button type="button" class="cp-chip" data-m="30">30분</button><button type="button" class="cp-chip" data-m="60">1시간</button><button type="button" class="cp-chip" data-m="rest">남은 시간 모두</button></div>
  <div class="tm">시작<input class="field" data-tv="s" inputmode="numeric" maxlength="5" placeholder="1430">~ 종료<input class="field" data-tv="e" inputmode="numeric" maxlength="5" placeholder="1430"><span class="tot" data-tv="tot">총 -</span><button type="button" class="btn go" id="tvGo">▶ 시작</button></div>
  <div class="run" data-tv="run" hidden><div><div class="big" data-tv="cd"></div><small data-tv="sub"></small></div><button type="button" class="btn" id="tvStop">■ 그만 보기</button></div>
  <div class="note">설정한 타이머 시간이 다 되거나 하루 최대 시간이 되면 알려줘요.<br>육아기록에 자동으로 저장돼요.</div>`;
  rw.insertAdjacentElement('beforebegin',c);
  const q=x=>c.querySelector('[data-tv="'+x+'"]');
  const sync=()=>{const s=ptime(q('s').value),e=ptime(q('e').value);[['s','tlStart'],['e','tlEnd']].forEach(([a,b])=>{const t=$(b);if(t&&t.value!==q(a).value){t.value=q(a).value;t.dispatchEvent(new Event('input',{bubbles:true}))}});
   if(s&&e){const m=((+e.slice(0,2)*60+ +e.slice(3))-(+s.slice(0,2)*60+ +s.slice(3))+1440)%1440;q('tot').textContent='총 '+durTx(m)}else q('tot').textContent='총 -';
   if(e)c.querySelectorAll('[data-m]').forEach(x=>x.classList.remove('on'))};
  const ts=$('tlStart'),te=$('tlEnd');if(ts&&ts.value)q('s').value=ts.value;if(te&&te.value)q('e').value=te.value;
  c.addEventListener('input',e=>{if(e.target.matches('[data-tv="s"],[data-tv="e"]'))sync()});sync();
  c.addEventListener('click',e=>{const ch=e.target.closest('[data-m]');if(ch){const was=ch.classList.contains('on');c.querySelectorAll('[data-m]').forEach(x=>x.classList.remove('on'));if(!was){ch.classList.add('on');q('e').value='';sync()}return}
   if(e.target.closest('#tvLimitEdit')){limitSheet(cardKid);return}
   if(e.target.closest('#tvGo')){const m=(c.querySelector('[data-m].on')||{}).dataset;const o={prog:($('tlProg')||{}).value||''};const s=ptime(q('s').value),en=ptime(q('e').value);if(en){o.e=en;if(s)o.s=s}else if(m&&m.m)o.m=m.m==='rest'?'rest':+m.m;else if(s)o.s=s;start(cardKid,o);return}
   if(e.target.closest('#tvStop')){stop(cardKid);return}});
  live();
 }
 function live(){
  const c=$('tvCard');if(!c)return;const k=cardKid,q=x=>c.querySelector('[data-tv="'+x+'"]'),lim=limitOf(k),w=watched(k),r=runs()[k];
  q('name').textContent=nameOf(k);const le=$('tvLimitEdit');if(le)le.textContent=`하루 최대 ${durTx(lim)} · 바꾸기`;
  q('w').textContent=durTx(w);q('r').textContent=durTx(Math.max(0,lim-w));q('bar').style.width=Math.min(100,lim?w/lim*100:0)+'%';
  q('run').hidden=!r;$('tvGo').disabled=!!r;
  if(r){const now=Date.now(),toLim=(lim-w)*60,toT=r.target?(r.target-now)/1000:Infinity;q('cd').textContent=clockTx(Math.min(toLim,toT));q('sub').textContent=r.target&&toT<=toLim?`시청 중 · ${hm(new Date(r.target))}에 타이머 끝`:'시청 중 · 오늘 남은 시간까지'}
 }

 /* ---------- 홈 위젯 ---------- */
 function panel(){
  if($('homeTvPanel'))return $('homeTvPanel');const ref=$('homeGrowthPanel')||$('homeLedgerPanel')||$('homeBabyPanel')||$('hgFam');if(!ref)return null;
  const d=document.createElement('div');d.className='panel fam-wg';d.id='homeTvPanel';d.innerHTML=`<b>📺 TV 시청</b><div class="tw-body"></div>`;ref.parentNode.insertBefore(d,ref.nextSibling);
  d.querySelector('b').innerHTML=`${TV(18)} TV 시청`;
  d.addEventListener('click',e=>{const kd=e.target.closest('[data-tk]');if(!kd){const t=document.querySelector('[data-open="timeline"]');if(t&&getComputedStyle(t).display!=='none')t.click();return}
   const k=kd.dataset.tk,ch=e.target.closest('[data-wm]');
   if(ch){const was=ch.classList.contains('on');kd.querySelectorAll('[data-wm]').forEach(x=>x.classList.remove('on'));if(!was)ch.classList.add('on');return}
   if(e.target.closest('[data-wgo]')){const m=kd.querySelector('[data-wm].on');start(k,m?{m:+m.dataset.wm}:{});return}
   if(e.target.closest('[data-wstop]')){stop(k);return}
});
  try{window.famApplyHomeOrder&&famApplyHomeOrder()}catch(e){}
  return d;
 }
 let wKey='';
 function widget(){
  const d=panel();if(!d)return;const h=prof().hidden||{},bw=J('babyWidget',{})||{},ks=tvKids().filter(x=>(bw[x.k]||{}).tv!==false),off=h.homeBaby||h.t_timeline||!ks.length;d.style.display=off?'none':'';if(off)return;
  const rr=runs(),key=ks.map(x=>x.k+':'+!!rr[x.k]+':'+limitOf(x.k)).join('|');const b=d.querySelector('.tw-body');
  if(key!==wKey||!b.children.length){wKey=key;b.innerHTML=ks.length?ks.map(x=>`<div class="tw-kid" data-tk="${x.k}"><div class="tw-top"><b class="hb-name">${E(x.n)}</b><span class="tw-sum">최대 <b class="tw-max">${E(durTx(limitOf(x.k)))}</b> · 오늘 <b data-ww></b></span></div>${rr[x.k]?`<div class="tw-run"><span class="big" data-wcd></span><small data-wsub></small><button type="button" class="btn tw-stop" data-wstop>그만</button></div>`:`<div class="tw-row"><button type="button" class="cp-chip" data-wm="30">30분</button><button type="button" class="cp-chip" data-wm="60">1시간</button><button type="button" class="btn tw-go" data-wgo>▶ 시작</button></div>`}</div>`).join(''):'<div class="muted">육아 기록에서 TV 시청을 켜면 여기에 보여요.</div>'}
  b.querySelectorAll('[data-tk]').forEach(el=>{const k=el.dataset.tk,lim=limitOf(k),w=watched(k),r=rr[k];el.querySelector('[data-ww]').textContent=durTx(w);el.classList.toggle('tw-full',w>=lim);
   if(r){const now=Date.now(),toLim=(lim-w)*60,toT=r.target?(r.target-now)/1000:Infinity;el.querySelector('[data-wcd]').textContent=clockTx(Math.min(toLim,toT));el.querySelector('[data-wsub]').textContent=r.target&&toT<=toLim?'타이머':'남은 시간'}});
 }

 const paintLive=()=>{live();widget()};
 const paintAll=()=>{wKey='';card();widget()};
 window.famTv={start,stop,watched,remain,limitOf,limitSheet};
 panel();
 document.addEventListener('click',()=>setTimeout(()=>{card();widget()},60));
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()});
 window.addEventListener('storage',e=>{if(/family_(tvRun|tvLimit|timeline)/.test(e.key||''))paintAll()});
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>{panel();paintAll()});else paintAll();
 window.addEventListener('load',()=>{panel();paintAll()});
 setInterval(tick,1000);
})();
