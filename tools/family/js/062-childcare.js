
(()=>{
 const K=window.FamilyKids;if(!K)return;const {kids,kidName,gKey,today,nowT,esc,confirmSheet,toast}=K;const pad=n=>String(n).padStart(2,'0');
 const ko={'영':0,'일':1,'이':2,'삼':3,'사':4,'오':5,'육':6,'칠':7,'팔':8,'구':9};
 const D={'영':0,'일':1,'이':2,'삼':3,'사':4,'오':5,'육':6,'칠':7,'팔':8,'구':9};
 const amtMatch=s=>{const m=s.match(/[일이삼사오육칠팔구십백천만\d,\.]+\s*원|(?:^|\s)[만천]\s*원/);return m?m[0]:''};
 const amount=s=>{
  const m=amtMatch(s);if(!m)return 0;const t=m.replace(/[\s원,]/g,'');let total=0,sec=0,cur='';
  const flush=()=>{if(cur!==''){sec+=parseFloat(cur);cur=''}};
  for(const c of t){
   if(/[\d\.]/.test(c))cur+=c;
   else if(c in D){flush();cur=String(D[c])}
   else if(c==='십'||c==='백'||c==='천'){const mul={'십':10,'백':100,'천':1000}[c];sec+=(cur===''?1:parseFloat(cur))*mul;cur=''}
   else if(c==='만'){flush();total+=(sec||1)*10000;sec=0}
  }
  flush();return Math.round(total+sec);
 };
 const timeOf=s=>{const m=s.match(/(오전|오후|아침|저녁|밤|새벽)?\s*(\d{1,2})\s*시\s*(?:(\d{1,2})\s*분|반)?/);if(!m)return nowT();let h=+m[2],mi=m[3]?+m[3]:(/시\s*반/.test(s)?30:0);const ap=m[1];if((ap==='오후'||ap==='저녁'||ap==='밤')&&h<12)h+=12;if((ap==='오전'||ap==='새벽')&&h===12)h=0;return `${pad(h%24)}:${pad(mi)}`};
 const dateOf=s=>{const d=new Date();if(/어제/.test(s))d.setDate(d.getDate()-1);else if(/그저께|엊그제/.test(s))d.setDate(d.getDate()-2);return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`};
 /* 아이 이름 찾기: ① 정확히 일치 ② 첫째·둘째 ③ 비슷한 발음(자모 비교, 예: 연중·연준이→연준) — 못 찾으면 '' */
 const jamo=w=>[...String(w)].map(c=>{const n=c.charCodeAt(0)-44032;if(n<0||n>11171)return c;return String.fromCharCode(4352+Math.floor(n/588),4449+Math.floor(n%588/28))+(n%28?String.fromCharCode(4519+n%28-1):'')}).join('');
 const lev=(a,b)=>{const d=Array.from({length:a.length+1},(_,i)=>[i]);for(let j=1;j<=b.length;j++)d[0][j]=j;for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[a.length][b.length]};
 const kidHit=s=>{s=String(s||'');const ks=kids(),f=ks.find(x=>x.n&&s.includes(x.n));if(f)return f.k;const S=s.replace(/\s+/g,'');if(/(첫\s*[째재쨰]|큰\s*애|큰\s*아이|첫\s*아이)/.test(s))return 'first';if(/(둘\s*[째재쨰]|두\s*[째재]|작은\s*애|작은\s*아이)/.test(s))return 'second';if(/셋\s*[째재]/.test(s))return 'third';if(/넷\s*[째재]/.test(s))return 'fourth';if(/(동생|막내)/.test(S)){const ks2=kids();return ks2[ks2.length-1].k}
  /* 비슷한 이름 구분: 이름끼리 같은 글자(돌림자)는 가볍게, 다른 글자는 무겁게 비교 (태리·태오 → 리/오, 다솔·다정 → 솔/정) */
  const toks=(s.match(/[가-힣]{2,5}/g)||[]).map(w=>(w.length>2?w.replace(/(이가|이는|이도|이랑|이한테|이를|이야|이의|한테|에게|이|가|는|도|랑|를|야|아|의)$/,''):w)).filter(w=>w.length>=2);
  const ns=ks.filter(x=>x.n&&x.n.length>=2&&/^[가-힣]+$/.test(x.n));if(!ns.length||!toks.length)return '';
  const syl=c=>{const n=c.charCodeAt(0)-44032;return n<0||n>11171?[c,'','']:[Math.floor(n/588),Math.floor(n%588/28),n%28]};
  const sim=(a,b)=>{if(a===b)return 1;const x=syl(a),y=syl(b);let d=0;for(let i=0;i<3;i++)if(x[i]!==y[i])d++;return d===1?.6:d===2?.2:0};
  const score=(w,x)=>{if(w.length!==x.n.length)return 0;let t=0,W=0;[...x.n].forEach((c,i)=>{const shared=ns.some(o=>o!==x&&o.n[i]===c);const wt=shared?.25:1;W+=wt;t+=wt*sim(w[i],c)});return W?t/W:0};
  let best=null;
  toks.forEach(w=>{const sc=ns.map(x=>({k:x.k,v:score(w,x)})).sort((p,q)=>q.v-p.v),top=sc[0],gap=top.v-(sc[1]?sc[1].v:0);if(top.v>=.6&&gap>=.2&&(!best||top.v>best.v))best=top});
  return best?best.k:''};
 const kidOf=s=>kidHit(s)||'first';
 /* 그 기록 종류(수유 등)를 켜 둔 아이가 한 명뿐이면 그 아이로 */
 const kidForType=(s,type)=>{const hit=kidHit(s);let off=rd('tlTypeOff',{});const offOf=k=>Array.isArray(off)?off:((off&&off[k])||[]);const on=kids().filter(x=>!offOf(x.k).includes(type)).map(x=>x.k);if(hit&&on.includes(hit))return hit;if(on.length===1)return on[0];return hit||'first'};
 const rd=(k,d)=>{try{const v=localStorage.getItem('family_'+k);return v?JSON.parse(v):d}catch{return d}};
 const sv=(k,v)=>save(k,v);
 const won=n=>Number(n).toLocaleString('ko-KR')+'원';
 const sheet=(title,lines,onOk)=>confirmSheet({title:title+' · 저장 전에 확인해 주세요. 실행할까요?',lines,okText:'예',noText:'아니오',onOk});
 function ledger(t){
  const amt=amount(t);if(!/(가계부|지출|수입|저축|월급|용돈|썼|샀|결제|입금)/.test(t)||!amt)return false;
  const kind=/(저축|적금)/.test(t)?'sav':/(수입|월급|용돈|입금|받았)/.test(t)?'in':'out';
  const pay=kind==='out'?(/카드/.test(t)?'card':/현금/.test(t)?'cash':'card'):'';
  const C=rd('ledgerCats',null)||{out:{main:['식비','육아','생활','교통','의료','기타'],sub:{}},in:{main:[],sub:{}},sav:{main:[],sub:{}}};
  const cur=C[kind]||{main:[],sub:{}};let main=cur.main.find(x=>t.includes(x))||'',sub='';
  if(main)sub=(cur.sub[main]||[]).find(x=>t.includes(x))||'';
  else for(const m of cur.main){const s=(cur.sub[m]||[]).find(x=>t.includes(x));if(s){main=m;sub=s;break}}
  if(!main&&kind==='out'){const map={'식비':/(밥|점심|저녁|커피|마트|장봤|외식|간식)/,'육아':/(기저귀|분유|병원|학원|어린이집)/,'교통':/(택시|버스|지하철|주유)/,'의료':/(약국|약값)/};for(const [m,re] of Object.entries(map))if(re.test(t)&&cur.main.includes(m)){main=m;break}}
  const item=t.replace(/(가계부|지출|수입|저축|추가|등록|해줘|해 줘|카드로|현금으로|카드|현금|으로|에서|오늘|어제|그저께)/g,' ').replace(amtMatch(t),' ').replace(/\s+/g,' ').trim()||sub||main||({out:'지출',in:'수입',sav:'저축'})[kind];
  const date=dateOf(t),KN={out:'지출',in:'수입',sav:'저축'};
  sheet('가계부',[{k:'구분',v:KN[kind]},{k:'날짜',v:date},{k:'분류',v:[main,sub].filter(Boolean).join(' › ')||'미분류'},...(pay?[{k:'결제',v:pay==='card'?'카드':'현금'}]:[]),{k:'내용',v:item},{k:'금액',v:won(amt)}],()=>{const a=rd('ledger',[]);a.push({id:Date.now().toString(36),date,kind,main,sub,pay,item,amount:String(amt)});sv('ledger',a);toast('가계부에 저장했어요.');if(window.familyPageRender&&!document.getElementById('ledger').classList.contains('hidden'))familyPageRender.ledger()});
  return true;
 }
 /* 수면: "연준이 잠들었어" → 잠든 시각 기록 / "연준이 일어났어" → 그 기록에 깬 시각·잔 시간 채우기 */
 function sleepVoice(t){
  const S1=/(잠\s*들|재웠|재우기\s*시작|자러\s*갔|코\s*자|낮잠\s*(?:시작|들|자|잔다)|밤잠\s*(?:시작|들|자|잔다)|(?:지금부터|이제부터|이제|방금|지금)\s*(?:자|잔다|자요|자네|잠잔다)\s*$|자기\s*시작|잠\s*(?:잔다|자요|자)\s*$|(?:^|\s)(?:자|잔다|자요)\s*$)/,W1=/(깼|깨어났|일어났|기상)/;
  const isS=S1.test(t),isW=!isS&&W1.test(t);if(!isS&&!isW)return false;
  /* "오분 전", "십오 분 전", "한 시간 전" 같은 한글 숫자도 숫자로 */
  {const N={'한':1,'두':2,'세':3,'네':4,'다섯':5,'여섯':6,'일곱':7,'여덟':8,'아홉':9,'열':10},S={'일':1,'이':2,'삼':3,'사':4,'오':5,'육':6,'칠':7,'팔':8,'구':9};const sk=w=>{let v=0,m=w.match(/^([이삼사오육칠팔구])?십([일이삼사오육칠팔구])?$/);if(m)return (m[1]?S[m[1]]:1)*10+(m[2]?S[m[2]]:0);return S[w]||0};
   t=t.replace(/(^|[^가-힣])(한|두|세|네|다섯|여섯|일곱|여덟|아홉|열)\s*(시간|분)\s*(쯤\s*)?전/g,(z,p,w,u,q)=>p+N[w]+u+' '+(q||'')+'전').replace(/(^|[^가-힣])([이삼사오육칠팔구]?십[일이삼사오육칠팔구]?|[일이삼사오육칠팔구])\s*(분|시간)\s*(쯤\s*)?전/g,(z,p,w,u,q)=>{const v=sk(w);return v?p+v+u+' '+(q||'')+'전':z})}
  if(/\d+\s*(분|시간)\s*(동안|잤|을\s*잤)/.test(t))return false;
  const rel=t.match(/(\d+)\s*(분|시간)\s*(?:전|쯤\s*전)/),t2=t.replace(/\d+\s*(분|시간)\s*(?:전|쯤\s*전)(에)?/g,'');
  let date=dateOf(t),time=timeOf(t2);if(rel){const d=new Date(Date.now()-(+rel[1])*(rel[2]==='시간'?3600000:60000));time=`${pad(d.getHours())}:${pad(d.getMinutes())}`;date=`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`}
  const kid=kidForType(t,'sleep'),p=rd('tlSleep',{});
  /* 기록 화면에서 직접 잠든 시각만 적은 경우도 이어서 끝내기: 끝난 시각이 없는 최근 수면 기록 */
  if(!p[kid]){const lo=rd('timeline',[]).filter(x=>x.child===kid&&x.type==='sleep'&&!x.end&&x.time&&Date.now()-new Date(`${x.date}T${x.time}:00`).getTime()<30*3600e3).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time)).pop();if(lo)p[kid]={date:lo.date,time:lo.time,id:lo.id}}
  const q=p[kid];
  const ref=()=>{try{if(window.familyPageRender&&!document.getElementById('timeline').classList.contains('hidden'))familyPageRender.timeline()}catch(e){}};
  if(isS){
   sheet('육아 기록',[{k:'아이',v:kidName(kid)},{k:'종류',v:'수면 시작'},{k:'날짜',v:date},{k:'잠든 시각',v:FamilyTime.fmt(time)}],()=>{
    const a=rd('timeline',[]),id=Date.now().toString(36);a.push({id,child:kid,date,time,end:'',type:'sleep',sub:'',amount:'',memo:''});sv('timeline',a);
    const pp=rd('tlSleep',{});pp[kid]={date,time,id};sv('tlSleep',pp);ref();toast(`잠든 시각을 기록했어요. 깨면 "${kidName(kid)} 일어났어"라고 말해 주세요.`)});
   return true}
  if(!q&&isW&&!kidHit(t)){const op2={...p};rd('timeline',[]).forEach(x=>{if(x.type==='sleep'&&!x.end&&x.time&&Date.now()-new Date(`${x.date}T${x.time}:00`).getTime()<30*3600e3)op2[x.child]=op2[x.child]||{time:x.time}});const open=Object.keys(op2).filter(k=>op2[k]&&op2[k].time);if(open.length===1)return sleepVoice(kidName(open[0])+' '+t)}
  if(!q){if(!/(잠|낮잠)/.test(t)&&!kids().some(x=>t.includes(x.n))&&!/^\s*(?:방금\s*|지금\s*|아까\s*)?(?:깼|일어났|기상)/.test(t))return false;toast(`${kidName(kid)} 잠든 기록이 없어요. 잠들 때 "${kidName(kid)} 잠들었어"라고 말해 주세요.`);return true}
  const st0=new Date(`${q.date}T${q.time}:00`);let en=new Date(`${date}T${time}:00`);if(en<st0)en=new Date(en.getTime()+864e5);
  const mins=Math.max(1,Math.round((en-st0)/60000)),dur=mins>=60?`${Math.floor(mins/60)}시간${mins%60?' '+mins%60+'분':''}`:`${mins}분`;
  sheet('육아 기록',[{k:'아이',v:kidName(kid)},{k:'종류',v:'수면'},{k:'잠든 시각',v:FamilyTime.fmt(q.time)},{k:'일어난 시각',v:FamilyTime.fmt(time)},{k:'잔 시간',v:dur}],()=>{
   const a=rd('timeline',[]),o=q.id&&a.find(x=>x.id===q.id);
   if(o){o.end=time;o.amount=String(mins)}else a.push({id:Date.now().toString(36),child:kid,date:q.date,time:q.time,end:time,type:'sleep',sub:'',amount:String(mins),memo:''});
   sv('timeline',a);const pp=rd('tlSleep',{});delete pp[kid];sv('tlSleep',pp);ref();toast(`${kidName(kid)} ${dur} 잤어요. 수면 기록을 마쳤어요.`)});
  return true;
 }
 function timeline(t){
  if(/(타이레놀|부루펜|맥시부펜|약\s*먹|투약|해열제|아세트|챔프|이부프로펜)/.test(t))return false;
  if(/(사야|사자|사\s*와|사다\s*놔|떨어졌|주문|장보기|장바구니|살게|샀어|사\s*왔)/.test(t))return false;
  const m=t.match(/(분유|모유|수유|젖병|이유식|대변|응가|똥|설사|초록변|녹변|황금변|무른변|묽은\s*변|된변|변\s*봤|소변|쉬|오줌|기저귀|수면|잤|낮잠|간식|(?<![가-힣])죽(?=\s*(?:을|도|만|조금|반)?\s*(?:먹|줬|떠)))/);if(!m)return false;
  const rel=t.match(/(\d+)\s*(분|시간)\s*(?:전|쯤\s*전)/),t2=t.replace(/\d+\s*(분|시간)\s*(?:전|쯤\s*전)(에)?/g,'');
  const w=m[1],date=dateOf(t);let kid=kidOf(t);let time=timeOf(t2.replace(/\d+\s*시간/g,' '));if(rel){const d=new Date(Date.now()-(+rel[1])*(rel[2]==='시간'?3600000:60000));time=`${pad(d.getHours())}:${pad(d.getMinutes())}`}let type,sub='',amt='';
  const memoM=t.match(/(초록변|녹변|황금변|무른변|묽은\s*변|된변|설사)/);let memo=memoM?memoM[1].replace(/\s/g,''):'';
  const ml=t2.match(/(\d+)\s*(ml|mL|밀리|미리|cc|씨씨)/),mn=t2.match(/(\d+)\s*분(?!유)/),g=t2.match(/(\d+)\s*(g|그램|그람)/),hr=t2.match(/(\d+)\s*시간/);
  if(/(분유|젖병)/.test(w)||/(수유)/.test(w)&&!/모유/.test(t)&&ml){type='milk';sub='formula';amt=ml?ml[1]:''}
  else if(/모유/.test(w)||(/수유/.test(w)&&/모유|분\b/.test(t)&&!ml)){type='milk';sub='breast';amt=mn&&!/시/.test(mn[0])?mn[1]:''}
  else if(/수유/.test(w)){type='milk';sub=ml?'formula':'breast';amt=ml?ml[1]:(mn?mn[1]:'')}
  else if(/(이유식|죽)/.test(w)){type='food';amt=g?g[1]:'';if(w==='죽'&&!memo)memo='죽'}
  else if(/간식/.test(w)){type='snack';const it=t.replace(/(간식|으로|으로는|먹었어|먹었음|먹였어|먹임|먹었다|줬어|했어|오늘|방금|아까|지금|\d+\s*(분|시간)\s*전에?)/g,' ').replace(new RegExp(kids().map(x=>x.n).filter(Boolean).join('|')||'^$','g'),' ').replace(/[이가는을를]\s/g,' ').replace(/\s+/g,' ').trim();if(it)memo=it}
  else if(/(대변|응가|똥|설사|초록변|녹변|황금변|무른변|묽은\s*변|된변|변\s*봤)/.test(w))type='poop';
  else if(/(소변|쉬|오줌)/.test(w))type='pee';
  else if(/기저귀/.test(w))type=/(대변|응가|똥)/.test(t)?'poop':'pee';
  else{type='sleep';amt=hr?String(+hr[1]*60):(mn?mn[1]:'')}
  const N={milk:'수유',food:'이유식',snack:'간식',poop:'대변',pee:'소변',sleep:'수면'};kid=kidForType(t,type);
  const lines=[{k:'아이',v:kidName(kid)},{k:'종류',v:N[type]+(sub?' · '+(sub==='formula'?'분유':'모유'):'')},{k:'날짜',v:date},{k:'시간',v:FamilyTime.fmt(time)}];
  if(memo&&type!=='snack')lines.push({k:'메모',v:memo});
  const prepOnly=amt&&((type==='milk'&&sub!=='breast')||type==='food')&&/(탔|타\s*놨|타\s*놓|타\s*줬|탄\s*거|준비|만들었|데웠|담았)/.test(t)&&!/(먹었|먹였|마셨|다\s*먹)/.test(t);
  if(amt)lines.push({k:prepOnly?(type==='food'?'준비한 양':'탄 양'):'양',v:amt+(type==='food'?'g':type==='sleep'?'분':sub==='breast'?'분':'ml')+(prepOnly?' · 남은 양은 나중에 “40 남았어”':'')});
  if(type==='snack'&&memo)lines.push({k:'간식',v:memo});
  sheet('육아 기록',lines,()=>{const a=rd('timeline',[]);a.push({id:Date.now().toString(36),child:kid,date,time,type,sub,amount:amt,memo,...(prepOnly?{prep:String(amt)}:{}),...(type==='snack'&&memo?{snack:memo}:{})});sv('timeline',a);toast('육아 기록에 저장했어요.');if(window.familyPageRender&&!document.getElementById('timeline').classList.contains('hidden'))familyPageRender.timeline()});
  return true;
 }
 function med(t){
  const brands=[[/(타이레놀|아세트|챔프|트라세트|해열제)/,'apap'],[/(부루펜|이부프로펜|이브)/,'ibu'],[/(맥시부펜|덱시부프로펜)/,'dexi']];
  const b=brands.find(x=>x[0].test(t));if(!b)return false;
  const ml=t.match(/(\d+(?:\.\d+)?)\s*(ml|mL|밀리|미리|cc|씨씨)/);
  const o={kid:kidOf(t),drug:b[1],date:dateOf(t),time:timeOf(t)};if(ml)o.ml=ml[1];
  if(window.familyMedPrefill){familyMedPrefill(o);toast('투약 화면에 채워 두었어요. 5 Right 점검 후 저장해 주세요.')}return true;
 }
 function growth(t){
  const mh=t.match(/키\s*(?:가|는)?\s*(\d+(?:\.\d+)?)/),mw=t.match(/(?:몸무게|체중)\s*(?:가|는)?\s*(\d+(?:\.\d+)?)/),mc=t.match(/머리\s*둘레\s*(?:가|는)?\s*(\d+(?:\.\d+)?)/);
  if(!mh&&!mw&&!mc)return false;const kid=kidOf(t),date=dateOf(t);
  const lines=[{k:'아이',v:kidName(kid)},{k:'날짜',v:date}];if(mh)lines.push({k:'키',v:mh[1]+'cm'});if(mw)lines.push({k:'몸무게',v:mw[1]+'kg'});if(mc)lines.push({k:'머리둘레',v:mc[1]+'cm'});
  sheet('성장발달',lines,()=>{let all={};try{all=JSON.parse(localStorage.getItem('growthMeasurements')||'{}')}catch{}const key=gKey[kid],list=all[key]||[];list.push({id:'g'+Date.now(),date,height:mh?+mh[1]:'',weight:mw?+mw[1]:'',head:mc?+mc[1]:''});all[key]=list;sv('growthMeasurements',all);try{localStorage.setItem('growthMeasurements',JSON.stringify(all))}catch{}toast('성장 기록을 저장했어요.');try{if(typeof renderGrowth==='function')renderGrowth()}catch{}});
  return true;
 }
 function ingredient(t){
  const m=t.match(/(.+?)\s*(?:을|를)?\s*처음\s*먹/);if(!m)return false;const name=m[1].replace(/(오늘|어제|아기|우리|이|가|은|는)\s*$/,'').trim().split(/\s+/).pop();if(!name)return false;const date=dateOf(t);
  const kd=kids().find(x=>t.includes(x.n)),child=kd?kd.k:'second';sheet('식재료',[{k:'아이',v:kidName(child)},{k:'식재료',v:name},{k:'처음 먹은 날',v:date}],()=>{let a=[];try{a=JSON.parse(localStorage.getItem('ingredients')||localStorage.getItem('family_ingredients')||'[]')}catch{}a.push({name,date,child});try{localStorage.setItem('ingredients',JSON.stringify(a));localStorage.setItem('family_ingredients',JSON.stringify(a))}catch{}toast('식재료를 저장했어요.')});
  return true;
 }
 function open(t){const map=[[/(타임라인|육아\s*기록)/,'timeline'],[/(가계부)/,'ledger'],[/(투약)/,'meds'],[/(성장)/,'growth']];if(!/(열어|보여|이동|가줘|켜)/.test(t))return false;const f=map.find(x=>x[0].test(t));if(!f)return false;show(f[1]);return true}
 const planCmd=t=>{const per=t.match(/하루\s*(\d)\s*(번|회)/),days=t.match(/(\d{1,2})\s*일\s*(동안|치|간)/);if(window.famPlanSheet){show('meds');window.famPlanSheet({kid:kidOf(t),per:per?+per[1]:undefined,days:days?+days[1]:undefined})}return true};
 const scanCmd=t=>{show('meds');setTimeout(()=>{try{const b=document.getElementById('mdScanBtn');b&&b.click()}catch(e){}},300);toast('처방전 촬영 버튼을 눌러 주세요');return true};
 const periodStart=t=>{const d=dateOf(t),a=rd('menstrualRecords',null);if(typeof recordPeriodStart!=='function')return false;const rows=(typeof menstrualRecords==='function'?menstrualRecords():[]);if(rows.some(r=>r.start===d)){toast('이미 기록된 생리 시작일이에요');return true}if(rows.some(r=>!r.end)){toast('종료일이 없는 생리 기록이 있어요. 먼저 종료일을 기록해 주세요');return true}recordPeriodStart(d);toast(d+' 생리 시작일을 기록했어요');try{renderMonthPage()}catch(e){}return true};
 const periodEnd=t=>{const d=dateOf(t);if(typeof recordPeriodEnd!=='function')return false;const rows=(typeof menstrualRecords==='function'?menstrualRecords():[]);if(!rows.some(r=>!r.end)){toast('종료일을 기록할 생리 기간이 없어요');return true}recordPeriodEnd(d);toast(d+' 생리 종료일을 기록했어요');try{renderMonthPage()}catch(e){}return true};
 const bought=t=>{if(amount(t))return false;const m=t.match(/(.+?)\s*(?:을|를|도|은|는|이|가)?\s*(샀어|샀다|샀음|사왔어|사 왔어|구매했어|구입했어|장 봤어|장봤어|주문했어)/);if(!m)return false;
  const names=m[1].replace(/(오늘|어제|방금|아까|이미|드디어|그리고|다)\s/g,' ').split(/\s*(?:,|이랑|하고|및|그리고)\s*|\s+/).map(x=>x.replace(/[()]/g,'').trim()).filter(Boolean);if(!names.length)return false;
  const a=read('shopping',[]),hit=[];names.forEach(tok=>{const c2=[tok,tok.replace(/(이랑|랑|와|과|도|을|를)$/,'')].filter(Boolean);const it=a.find(x=>!x.done&&x.text&&!hit.includes(x)&&c2.some(n=>x.text.trim()===n))||a.find(x=>!x.done&&x.text&&!hit.includes(x)&&c2.some(n=>n.length>=2&&(x.text.includes(n)||n.includes(x.text.trim()))));if(it)hit.push(it)});if(!hit.length)return false;
  hit.forEach(it=>{it.done=true});save('shopping',a);try{renderShop()}catch(e){}try{window.renderHomeTasks&&window.renderHomeTasks()}catch(e){}toast(hit.map(x=>`'${x.text}'`).join(', ')+' 체크했어요');return true};
 const taskDone=t=>{const m=t.match(/(.+?)\s*(?:을|를|도|은|는|이|가)?\s*(했어|했다|끝냈어|끝났어|완료했어|다 했어)/);if(!m)return false;const name=m[1].replace(/(오늘|어제|방금|아까|이미|드디어|다)/g,' ').trim().split(/\s+/).pop();if(!name||name.length<2)return false;
  const a=read('tasks',[]),it=a.find(x=>!x.done&&x.text&&x.text.includes(name));if(!it)return false;it.done=true;it.completedAt=dayKey();save('tasks',a);try{renderTasks();renderHomeTasks()}catch(e){}toast(`'${it.text}' 완료했어요`);return true};
 /* 여러 명령을 한 번에 말하면 가장 앞에 말한 것만 따릅니다 */
 const FIRST=[[/(약|복약)\s*알람/,planCmd],[/(처방전|약\s*봉투|약봉투)/,scanCmd],[/생리\s*(시작|했|터졌|터짐)/,periodStart],[/생리\s*(끝|종료|마쳤|멈췄)/,periodEnd]];
 const first=t=>{let best=null;FIRST.forEach(([re,fn])=>{const m=t.match(re);if(m&&(best==null||m.index<best.i))best={i:m.index,fn}});return best?best.fn(t):false};
 /* 예) 이유식 200g 준비했는데 50g 남았어 / 분유 160 탔는데 30 남았어 → 먹은 양 계산해서 저장 */

 /* 예) (아까 “분유 180 탔어” 하고) “연준이 분유 40 남았어” → 가장 최근 분유 기록에 남은 양 넣고 먹은 양 다시 계산 */
 function leftLater(t){
  if(!/남(았|김|겼|겨|아|음|긴|기)/.test(t)||/(준비|탔|타서|만들|데웠|담았|원|만\s*원|시간|분\s*남)/.test(t)||(!/\d/.test(t)&&!(/(분유|이유식|젖병)/.test(t)&&/(하나도\s*안\s*남|안\s*남)/.test(t))))return false;
  const named=/(이유식|분유|젖병|우유|맘마)/.test(t)||/(^|\s)(분|부뉴|분우)(\s|$)/.test(t);if(!named&&!/\d/.test(t))return false;if(!named&&!/^\S{0,6}\s*\d+(\.\d+)?\s*(ml|미리|밀리|cc|g|그램)?\s*(정도|쯤)?\s*남/.test(t.replace(/^(연우|연준|첫째|둘째|큰애|작은애)\S*\s*/,'')))return false;
  const ns=[...t.replace(/(\d{1,2})\s*시(\s*\d{1,2}\s*분)?/g,' ').matchAll(/(\d+(?:\.\d+)?)/g)].map(m=>+m[1]),l=/(다\s*먹|하나도\s*안|안\s*남)/.test(t)?0:ns[0];if(l==null)return false;
  const food=/이유식/.test(t),kid=kidForType(t,food?'food':'milk'),now=Date.now(),a=rd('timeline',[]),at=x=>new Date(`${x.date}T${x.time||'00:00'}`).getTime();
  const c=a.filter(x=>x.child===kid&&(food?x.type==='food':x.type==='milk'&&(x.sub||'formula')!=='breast')&&now-at(x)<10*3600e3&&at(x)<=now+600e3).sort((x,y)=>at(y)-at(x))[0];
  if(!c){if(!named)return false;toast(`${kidName(kid)} ${food?'이유식':'분유'} 기록을 먼저 찾지 못했어요. “분유 180 탔는데 40 남았어”처럼 말해 주세요.`);return true}
  const p=+String(c.prep||c.amount||'').replace(/[^\d.]/g,'');if(!p){toast('탄 양이 없는 기록이에요. 육아 기록에서 탄 양을 넣어 주세요.');return true}
  if(l>p){toast(`남은 양이 탄 양(${p})보다 많아요. 다시 말해 주세요.`);return true}
  const before=localStorage.getItem('family_timeline'),e=Math.round((p-l)*10)/10,u=food?'g':'ml';c.prep=String(p);c.left=String(l);c.amount=String(e);sv('timeline',a);
  try{if(window.familyPageRender&&!document.getElementById('timeline').classList.contains('hidden'))familyPageRender.timeline()}catch(x){}
  const E=x=>String(x).replace(/[&<>"]/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch])),w=document.createElement('div');w.className='fvc-wrap';
  w.innerHTML=`<div class="fvc-card" role="dialog"><div class="fvc-title">남은 양을 넣었어요</div><div class="fvc-lines"><div class="fvc-line"><b>아이</b><span>${E(kidName(kid))}</span></div><div class="fvc-line"><b>${food?'이유식':'분유'}</b><span>${E(e)}${u} 먹었어요<small>탄 양 ${E(p)}${u} − 남은 양 ${E(l)}${u}</small></span></div><div class="fvc-line"><b>기록</b><span>${E(c.date===dateOf('')?'오늘':c.date.slice(5).replace('-','.'))} ${E(FamilyTime.fmt(c.time||''))}<small>그 기록을 고쳤어요</small></span></div></div><div class="fvc-act"><button type="button" class="fb-secondary" data-undo>되돌리기</button><button type="button" class="fb-primary" data-x>확인</button></div></div>`;
  document.body.append(w);w.onclick=ev=>{if(ev.target.closest('[data-undo]')){try{before==null?localStorage.removeItem('family_timeline'):sv('timeline',JSON.parse(before));familyPageRender&&!document.getElementById('timeline').classList.contains('hidden')&&familyPageRender.timeline()}catch(x){}w.remove();toast('되돌렸어요.');return}if(ev.target===w||ev.target.closest('[data-x]'))w.remove()};
  return true;
 }
 function leftover(t){
  if(!/(이유식|분유|젖병)/.test(t)||!/(준비|탔|타|만들|데웠|담았|떠)/.test(t)||!/(남았|남김|남겼|남아|남음)/.test(t))return false;
  const t2=t.replace(/(\d{1,2})\s*시(\s*\d{1,2}\s*분)?/g,' '),ns=[...t2.matchAll(/(\d+(?:\.\d+)?)\s*(?:g|그램|그람|ml|mL|밀리|미리|cc|씨씨)?/gi)].map(m=>+m[1]);if(ns.length<2)return false;
  const food=/이유식/.test(t),u=food?'g':'ml',p=ns[0],l=ns[1];if(l>p){toast('남은 양이 준비한 양보다 많아요. 다시 말해 주세요.');return true}
  const e=Math.round((p-l)*10)/10,kid=kidOf(t),date=dateOf(t),d=new Date(),time=timeOf(t)||`${pad(d.getHours())}:${pad(d.getMinutes())}`;
  const before=localStorage.getItem('family_timeline'),a=rd('timeline',[]);a.push({id:Date.now().toString(36),child:kid,date,time,type:food?'food':'milk',sub:food?'':'formula',amount:String(e),prep:String(p),left:String(l),memo:'',detail:[]});sv('timeline',a);
  try{if(window.familyPageRender&&!document.getElementById('timeline').classList.contains('hidden'))familyPageRender.timeline()}catch(x){}
  const E=x=>String(x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),w=document.createElement('div');w.className='fvc-wrap';
  w.innerHTML=`<div class="fvc-card" role="dialog"><div class="fvc-title">불러주신 정보는 저장됐어요</div><div class="fvc-lines"><div class="fvc-line"><b>아이</b><span>${E(kidName(kid))}</span></div><div class="fvc-line"><b>${food?'이유식':'분유'}</b><span>${E(e)}${u} 먹었어요<small>준비 ${E(p)}${u} − 남김 ${E(l)}${u}</small></span></div><div class="fvc-line"><b>시간</b><span>${E(date===dateOf('')?'오늘':date.slice(5).replace('-','.'))} ${E(FamilyTime.fmt(time))}<small>육아 기록에 저장</small></span></div></div><p>자세한 정보는 추가로 입력해 주세요.</p><div class="fvc-act"><button type="button" class="fb-secondary" data-undo>되돌리기</button><button type="button" class="fb-primary" data-x>확인</button></div></div>`;
  document.body.append(w);w.onclick=ev=>{if(ev.target.closest('[data-undo]')){try{before==null?localStorage.removeItem('family_timeline'):sv('timeline',JSON.parse(before));familyPageRender&&!document.getElementById('timeline').classList.contains('hidden')&&familyPageRender.timeline()}catch(x){}w.remove();toast('저장을 취소했어요.');return}if(ev.target===w||ev.target.closest('[data-x]'))w.remove()};
  return true;
 }
 /* 예) 연우 공부 시작할게 / 공부 다 했어 / 공부 끝났어 */
 function study(t){
  if(!/공부/.test(t))return false;const end=/(다\s*했|끝났|끝냈|끝났어|마쳤|끝|그만)/.test(t),go=!end&&/(시작|할게|할께|한다|해볼게|하러|들어가)/.test(t);if(!end&&!go)return false;
  const tl=rd('timeline',[]),p=rd('tlStudy',{}),open=k=>{const q=p[k];return q&&tl.find(x=>x.id===q.id&&!x.end)?q:null},now=new Date(),hm=`${pad(now.getHours())}:${pad(now.getMinutes())}`,kx=kids().find(x=>t.includes(x.n));
  const ref=()=>{try{if(window.familyPageRender&&!document.getElementById('timeline').classList.contains('hidden'))familyPageRender.timeline()}catch(e){}};
  if(go){const kid=kidOf(t);if(open(kid)){toast(`${kidName(kid)} 공부 타이머가 이미 돌아가고 있어요.`);return true}const id=Date.now().toString(36),date=dateOf('');tl.push({id,child:kid,date,time:hm,end:'',dur:'',type:'study',sub:'',amount:'',memo:'',detail:[]});p[kid]={id,date,time:hm};sv('timeline',tl);sv('tlStudy',p);ref();toast(`${kidName(kid)} 공부 타이머를 시작했어요. 화이팅!`);return true}
  const kid=kx?kx.k:Object.keys(p).find(k=>open(k));if(!kid||!open(kid)){toast('시작한 공부 타이머가 없어요. "공부 시작할게"라고 먼저 말해 주세요.');return true}
  const q=p[kid],o=tl.find(x=>x.id===q.id),m=Math.max(1,Math.round((now-new Date(`${q.date}T${q.time}:00`))/60000));o.end=hm;o.dur=o.amount=String(m);delete p[kid];sv('timeline',tl);sv('tlStudy',p);ref();
  const dt=m>=60?`${Math.floor(m/60)}시간${m%60?' '+m%60+'분':''}`:m+'분',w=document.createElement('div');w.className='fvc-wrap';
  w.innerHTML=`<div class="fvc-card" role="dialog"><div class="fvc-title">불러주신 정보는 저장됐어요</div><div class="fvc-lines"><div class="fvc-line"><b>아이</b><span>${kidName(kid)}</span></div><div class="fvc-line"><b>공부</b><span>${dt}<small>${FamilyTime.fmt(q.time)} ~ ${FamilyTime.fmt(hm)} 육아 기록에 저장</small></span></div></div><p>수고했어요! 자세한 정보는 추가로 입력해 주세요.</p><div class="fvc-act"><button type="button" class="fam-act" data-x>확인</button></div></div>`;
  document.body.append(w);w.onclick=e=>{if(e.target===w||e.target.closest('[data-x]'))w.remove()};return true;
 }
 /* 식재료 반응 사전 — 예) 오늘 연준이 계란 식재료 테스트했는데 입을 꾹 다물고 열어 주지 않았어. 알러지는 없었고 안 좋아하는 거 같아 */
 const IR={
  low1:/(싫어|뱉|거부|고개\s*(?:를\s*)?돌|울었|입을?\s*(?:꾹\s*)?다물|안\s*열|열어\s*주지\s*않|안\s*먹으려)/,
  low2:/(안\s*좋아하는\s*(?:거\s*같|것\s*같|듯)|별로|잘\s*안\s*먹|조금만\s*먹|깨작)/,
  high5:/(더\s*달|싹\s*비|다\s*먹었|엄청\s*잘\s*먹|너무\s*잘\s*먹)/,
  high4:/(잘\s*먹|좋아해|좋아하더|맛있게|잘\s*받아)/,
  algY:/(두드러기|발진|빨개|붉어|토했|게웠|간지러|가려워|부었|알[러레]르?지\s*(?:가|도)?\s*(?:있|생|났|올라|반응\s*있))/,
  algN:/(알[러레]르?기|알러지|두드러기|발진)[^.,]{0,8}(없었|없고|없어|없음|괜찮|안\s*났|안\s*올라)/,
  trig:/(식재료|테스트|처음\s*먹|먹여\s*봤|줘\s*봤)/
 };
 window.FamilyIngMemory=IR;
 function ingReact(t){
  if(!IR.trig.test(t))return false;const lo1=IR.low1.test(t),lo2=IR.low2.test(t),hi5=IR.high5.test(t),hi4=!/안\s*좋아/.test(t)&&IR.high4.test(t),aN=IR.algN.test(t),aY=!aN&&IR.algY.test(t);
  if(!(lo1||lo2||hi5||hi4||aN||aY))return false;
  const kd=kids().find(x=>t.includes(x.n)),child=kd?kd.k:'second',skip=new Set(['오늘','어제','처음','이유식','우리','아기',...kids().map(x=>x.n)]);
  let name='';{const re=/([가-힣A-Za-z]+?)(?:이|가|을|를|은|는)?\s*(?:식재료|테스트|처음\s*먹)/g;let m;while((m=re.exec(t))){const w=m[1].replace(/(이|가|을|를)$/,'');if(w&&!skip.has(w)&&!kids().some(x=>w.startsWith(x.n))){name=w;break}}}
  if(!name)return false;
  const rating=lo1?1:lo2?2:hi5?5:hi4?4:0,date=dateOf(t);
  let memo=t;{const m=memo.match(/(테스트\s*했는데|테스트\s*해\s*봤는데|먹여\s*봤는데|먹였는데|줘\s*봤는데|줬는데|먹었는데)\s*/);if(m)memo=memo.slice(m.index+m[0].length)}
  memo=memo.replace(/[^.,]*?(알[러레]르?기|알러지)[^.,]*?(없었고|없었어|없고|없어요|없어|괜찮았고|괜찮았어)[.,]?\s*/,'').replace(/([.,])(?=[^\s\d])/g,'$1 ').replace(/\s+/g,' ').trim();
  const K=['ingredients','family_ingredients','family_timeline'],snap={};K.forEach(k=>snap[k]=localStorage.getItem(k));
  let a=[];try{a=JSON.parse(localStorage.getItem('ingredients')||localStorage.getItem('family_ingredients')||'[]')}catch{}
  let it=a.slice().reverse().find(x=>x.name===name&&(x.child||'second')===child);const isNew=!it;
  if(!it){it={name,date,child,category:'기타'};a.push(it)}
  const AT=[[/두드러기/,'두드러기'],[/입\s*(?:주변|주위|가)?[^.,]{0,4}(빨개|붉어)/,'입 주변 빨개짐'],[/(발진|붉어|빨개)/,'붉어짐·발진'],[/(간지러|가려)/,'가려움'],[/(부었|부어|붓)/,'입술·눈 부음'],[/(토했|게웠|구토)/,'구토'],[/설사/,'설사'],[/(기침|쌕쌕)/,'기침·쌕쌕거림']],at=[];if(aY)AT.forEach(([re,n])=>{if(re.test(t)&&!(n==='붉어짐·발진'&&at.includes('입 주변 빨개짐')&&!/발진/.test(t))&&!at.includes(n))at.push(n)});
  if(aN)it.allergy=false;if(aY){it.allergy=true;it.allergyTypes=[...new Set([...(it.allergyTypes||[]),...at])]}if(rating)it.rating=rating;
  if(memo){it.memo=it.memo&&it.memo!=='음성으로 임시 등록'&&!it.memo.includes(memo)?it.memo+' / '+memo:memo}
  try{localStorage.setItem('ingredients',JSON.stringify(a));localStorage.setItem('family_ingredients',JSON.stringify(a))}catch{}
  let refused=false;if(lo1&&/(거부|다물|안\s*열|열어\s*주지\s*않|뱉|안\s*먹으려)/.test(t)){refused=true;const tl=rd('timeline',[]),d=new Date();tl.push({id:Date.now().toString(36),child,date,time:date===dateOf('')?`${pad(d.getHours())}:${pad(d.getMinutes())}`:'',type:'food',sub:'',amount:'0',memo:`${name} · 거부`,detail:[]});sv('timeline',tl)}
  try{if(window.familyPageRender&&!document.getElementById('timeline').classList.contains('hidden'))familyPageRender.timeline()}catch(e){}
  const E=x=>String(x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),w=document.createElement('div');w.className='fvc-wrap';
  const L=[['아이',kidName(child),''],['식재료',name,isNew?'식재료에 새로 등록했어요':'등록된 식재료에 반응을 채웠어요'],['알레르기',aY?'있음'+(at.length?' · '+at.join(', '):''):aN?'없음':'미입력',''],['선호도',rating?'★'.repeat(rating):'미입력',''],...(memo?[['메모',memo,'']]:[]),...(refused?[['이유식','0g · 거부','육아 기록에도 남겼어요']]:[])];
  w.innerHTML=`<div class="fvc-card" role="dialog"><div class="fvc-title">불러주신 정보는 저장됐어요</div><div class="fvc-lines">${L.map(l=>`<div class="fvc-line"><b>${E(l[0])}</b><span>${E(l[1])}${l[2]?`<small>${E(l[2])}</small>`:''}</span></div>`).join('')}</div><p>자세한 정보는 추가로 입력해 주세요.</p><div class="fvc-act"><button type="button" class="fb-secondary" data-undo>되돌리기</button><button type="button" class="fb-primary" data-x>확인</button></div></div>`;
  document.body.append(w);w.onclick=e=>{if(e.target.closest('[data-undo]')){K.forEach(k=>{try{snap[k]==null?localStorage.removeItem(k):localStorage.setItem(k,snap[k])}catch(x){}});try{sv('timeline',JSON.parse(snap.family_timeline||'[]'))}catch(x){}w.remove();toast('저장을 취소했어요.');return}if(e.target===w||e.target.closest('[data-x]'))w.remove()};
  return true;
 }
 function foodIng(t){
  if(!/이유식/.test(t)||!/식재료/.test(t))return false;
  const nm=(t.match(/([가-힣A-Za-z]+?)\s*(?:을|를|이|가)?\s*식재료/)||[])[1];const name=nm&&!/이유식|오늘|어제/.test(nm)?nm:'';
  const am=(t.replace(/(\d{1,2})\s*시/g,' ').match(/(\d+(?:\.\d+)?)\s*(?:g|그램|미리|ml)?/i)||[])[1]||'';
  const kd=kids().find(x=>t.includes(x.n)),child=kd?kd.k:'second',date=dateOf(t),d=new Date(),time=(typeof timeOf==='function'&&timeOf(t))||`${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`;
  if(!name&&!am)return false;
  if(name){let a=[];try{a=JSON.parse(localStorage.getItem('ingredients')||localStorage.getItem('family_ingredients')||'[]')}catch{}if(!a.some(x=>x.name===name&&x.child===child))a.push({name,date,child,category:'기타',memo:'음성으로 임시 등록'});try{localStorage.setItem('ingredients',JSON.stringify(a));localStorage.setItem('family_ingredients',JSON.stringify(a))}catch{}}
  const tl=rd('timeline',[]);tl.push({id:Date.now().toString(36),child,date,time,type:'food',amount:am,memo:name});sv('timeline',tl);
  try{if(window.familyPageRender&&!document.getElementById('timeline').classList.contains('hidden'))familyPageRender.timeline()}catch(e){}
  const w=document.createElement('div');w.className='fvc-wrap';const E=x=>String(x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  w.innerHTML=`<div class="fvc-card" role="dialog"><div class="fvc-title">불러주신 정보는 저장됐어요</div><div class="fvc-lines"><div class="fvc-line"><b>아이</b><span>${E(kidName(child))}</span></div>${name?`<div class="fvc-line"><b>식재료</b><span>${E(name)}<small>식재료에 임시 등록했어요</small></span></div>`:''}<div class="fvc-line"><b>이유식</b><span>${am?E(am)+'g':'양 미입력'}<small>${E(date.slice(5).replace('-','.'))} ${E(time)} 육아 기록에 저장</small></span></div></div><p>자세한 정보는 추가로 입력해 주세요.</p><div class="fvc-act"><button type="button" class="fam-act" data-x>닫기</button></div></div>`;
  document.body.append(w);w.onclick=e=>{if(e.target===w||e.target.closest('[data-x]'))w.remove()};return true;
 }
 /* ===== 음성 복합 명령 사전 (여러 기록을 한 번에 저장) =====
   예) 어제랑 오늘 황금색 대변 봤어 / 지금 소변이랑 대변 같이 봤어 / 연우 성장호르몬 주사 맞았어
       해열제 지금 먹었어 / 열 38.5도 나서 해열제 먹였어 */
 const VM={
  day:[[/(그저께|그제|엊그제)/,-2],[/어제/,-1],[/(오늘|지금|방금|아까)/,0]],
  pee:/(소변|오줌|쉬야|쉬\s*(?:했|봤|쌌|를|도|랑|하고))/,
  poop:/(대변|응가|똥|(?<!소)변\s*(?:봤|을|도)|황금변|녹변|초록변|무른변|묽은\s*변|된변|설사)/,
  color:[[/황금/,'황금색'],[/(녹색|녹변|초록)/,'녹색'],[/갈색/,'갈색']],
  form:[[/(묽|무른|설사)/,'묽어요'],[/(딱딱|된변|단단)/,'딱딱해요']],
  peeDet:[[/(진해|진한)/,'진해요'],[/냄새/,'냄새나요']],
  inj:/(성장\s*호르몬|성장\s*주사|호르몬\s*주사|자가\s*주사|주사)/,
  injPlan:/(성장|호르몬|주사|GH|지노트로핀|그로트로핀|싸이젠|유트로핀|노디트로핀|진트로핀)/i,
  fever:/(해열제|타이레놀|챔프|세토펜|아세트아미노펜|부루펜|이부프로펜|맥시부펜|덱시부프로펜|애니펜)/,
  feverPlan:/(해열|타이레놀|챔프|세토펜|아세트|부루펜|이부|맥시|덱시|애니펜)/,
  drugOf:[[/(맥시부펜|덱시)/,'dexi','nsaid'],[/(부루펜|이부프로펜|애니펜)/,'ibu','nsaid'],[/(타이레놀|챔프|세토펜|아세트)/,'apap','apap']],
  took:/(먹었|먹였|먹임|복용|맞았|맞췄|맞혔|놨|놓았|투약)/,
  temp:/(\d{2}(?:\.\d)?)\s*도(?:\s*(\d)\s*부)?/
 };
 window.FamilyVoiceMemory=VM;
 function multi(t){
  const pk=(L,s)=>L.filter(x=>x[0].test(s)).map(x=>x[1]);
  const hasPee=VM.pee.test(t),hasPoop=VM.poop.test(t),inj=VM.inj.test(t)&&VM.took.test(t),fev=VM.fever.test(t)&&VM.took.test(t);
  let temp='';{const m=t.match(VM.temp);if(m){const v=+m[1]+(m[2]?+m[2]/10:0);if(v>=34&&v<=43)temp=String(Math.round(v*10)/10)}}
  let offs=[...new Set(VM.day.filter(x=>x[0].test(t)).map(x=>x[1]))].sort((a,b)=>a-b);if(!offs.length)offs=[0];
  const n=[hasPee,hasPoop,inj,fev,!!temp].filter(Boolean).length;
  if(!(inj||fev||temp||n>=2||((hasPee||hasPoop)&&offs.length>1)))return false;
  const ymd=o=>{const d=new Date();d.setDate(d.getDate()+o);return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`},td=ymd(0),now=new Date(),nowT=`${pad(now.getHours())}:${pad(now.getMinutes())}`,said=timeOf(t);
  const kx=(()=>{const f=kids().find(x=>t.includes(x.n));return f?f.k:/첫째/.test(t)?'first':/둘째/.test(t)?'second':/셋째/.test(t)?'third':/넷째/.test(t)?'fourth':''})();
  const keys=['timeline','meds','medPlans'],snap={};keys.forEach(k=>snap[k]=localStorage.getItem('family_'+k));
  const tl=rd('timeline',[]),meds=rd('meds',[]),plans=rd('medPlans',[]),lines=[];let seq=0,kid=kx||'first',planHit=false;const nid=()=>Date.now().toString(36)+(seq++);
  const pOn=(p,d)=>{const e=p.end!==undefined?(p.end||'9999-12-31'):(()=>{const x=new Date(p.start+'T12:00:00');x.setDate(x.getDate()+(p.days||1)-1);return `${x.getFullYear()}-${pad(x.getMonth()+1)}-${pad(x.getDate())}`})();return d>=p.start&&d<=e&&(!p.wd||!p.wd.length||p.wd.includes(new Date(d+'T12:00:00').getDay()))};
  const findPlan=re=>plans.find(p=>(!kx||p.kid===kx)&&re.test(p.name||'')&&pOn(p,td));
  const tick=p=>{const mn=now.getHours()*60+now.getMinutes(),c=p.times.map((x,i)=>{const [h,m]=x.split(':').map(Number);return {i,at:h*60+m}}).filter(o=>!(p.done&&p.done[td+'_'+o.i])),up=c.filter(o=>o.at>=mn-60).sort((a,b)=>a.at-b.at),pa=c.filter(o=>o.at<mn-60).sort((a,b)=>b.at-a.at),best=(up[0]||pa[0]||{i:-1}).i;if(best<0)return '';p.done=p.done||{};p.done[td+'_'+best]=1;p.fired=p.fired||{};p.fired[td+'_'+best]=1;planHit=true;return p.times[best]};
  const fmt=x=>x?FamilyTime.fmt(x):'시간 미입력',dd=d=>d===td?'오늘':d.slice(5).replace('-','.');
  // 1) 주사 / 해열제 (오늘이면 복약 알람 한 타임 끄고 체크)
  [[inj,VM.injPlan,'주사'],[fev,VM.feverPlan,'해열제']].forEach(([hit,re,kind])=>{if(!hit)return;const date=ymd(offs[offs.length-1]),p=date===td?findPlan(re):null;if(p&&!kx)kid=p.kid;
   const spoken=(t.match(kind==='주사'?VM.inj:VM.fever)||[''])[0].replace(/\s/g,''),name=p&&p.name?p.name:kind==='주사'?(/성장|호르몬/.test(spoken)?'성장호르몬 주사':spoken==='자가주사'?'자가주사':'주사'):spoken,dg=VM.drugOf.find(x=>x[0].test(name));
   const ml=t.match(/(\d+(?:\.\d+)?)\s*(ml|mL|밀리|미리|cc|씨씨)/),time=said||(date===td?nowT:''),slot=p?tick(p):'';
   meds.push({id:nid(),child:kid,date,time,cls:dg?dg[2]:'custom:'+name,drug:dg?dg[1]:'custom',name,ml:ml?+ml[1]:0,unit:ml?'mL':'',dose:ml?ml[1]+'mL':(p&&p.dose)||'',conc:0,mg:0,weight:0,route:kind==='주사'?'주사':'물약',cat:kind==='해열제'?'fever':'cold',sub:'',per:'',days:'',done:false,voice:1});
   lines.push({k:kind==='주사'?'주사':'투약',v:`${name}${ml?' '+ml[1]+'mL':p&&p.dose?' '+p.dose:''}`,s:`${dd(date)} ${fmt(time)} 투약 기록에 저장${slot?` · ${FamilyTime.fmt(slot)} 복약 알람 체크(오늘 알람 끔)`:''}`})});
  // 2) 체온
  if(temp){const date=ymd(offs[offs.length-1]),time=said||(date===td?nowT:'');tl.push({id:nid(),child:kid,date,time,type:'temp',sub:'',amount:temp,memo:fev?'해열제 먹임':'',detail:[]});lines.push({k:'체온',v:temp+'℃',s:`${dd(date)} ${fmt(time)} 투약 기록에 저장`})}
  // 3) 소변 / 대변 (날짜 여러 개면 날짜마다)
  [[hasPee,'pee','소변',pk(VM.peeDet,t)],[hasPoop,'poop','대변',pk(VM.form,t).concat(pk(VM.color,t))]].forEach(([hit,type,nm,det])=>{if(!hit)return;offs.forEach(o=>{const date=ymd(o),time=said||(o===0?nowT:'');tl.push({id:nid(),child:kid,date,time,type,sub:'',amount:'',memo:'',detail:det});lines.push({k:nm,v:dd(date)+(det.length?' · '+det.join(', '):''),s:`${fmt(time)} 육아 기록에 저장`})})});
  if(!lines.length)return false;
  sv('timeline',tl);sv('meds',meds);if(planHit)sv('medPlans',plans);
  try{const R=window.familyPageRender;if(R){if(!document.getElementById('timeline').classList.contains('hidden'))R.timeline();if(!document.getElementById('meds').classList.contains('hidden'))R.meds()}window.famRenderHomeMed&&famRenderHomeMed()}catch(e){}
  const E=x=>String(x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const w=document.createElement('div');w.className='fvc-wrap';
  w.innerHTML=`<div class="fvc-card" role="dialog"><div class="fvc-title">불러주신 정보는 저장됐어요</div><div class="fvc-lines"><div class="fvc-line"><b>아이</b><span>${E(kidName(kid))}</span></div>${lines.map(l=>`<div class="fvc-line"><b>${E(l.k)}</b><span>${E(l.v)}<small>${E(l.s)}</small></span></div>`).join('')}</div><p>자세한 정보는 추가로 입력해 주세요.</p><div class="fvc-act"><button type="button" class="fb-secondary" data-undo>되돌리기</button><button type="button" class="fb-primary" data-x>확인</button></div></div>`;
  document.body.append(w);
  w.onclick=e=>{if(e.target.closest('[data-undo]')){keys.forEach(k=>{try{snap[k]==null?localStorage.removeItem('family_'+k):sv(k,JSON.parse(snap[k]))}catch(x){}});try{const R=window.familyPageRender;R&&!document.getElementById('timeline').classList.contains('hidden')&&R.timeline();window.famRenderHomeMed&&famRenderHomeMed()}catch(x){}w.remove();toast('저장을 취소했어요.');return}if(e.target===w||e.target.closest('[data-x]'))w.remove()};
  return true;
 }
 /* 음성 문장 다듬기: 한글 숫자·여러 말투를 기록하기 좋은 말로 바꿈 (원래 문장은 일정 등록용으로 그대로 둠) */
 const KD={영:0,공:0,일:1,이:2,삼:3,사:4,오:5,육:6,륙:6,칠:7,팔:8,구:9};
 const krNum=w=>{w=w.replace(/\s+/g,'');let [a,b]=w.split('점');let tot=0,cur=0;for(const c of a){if(c in KD)cur=KD[c];else{const u={십:10,백:100,천:1000}[c];tot+=(cur||1)*u;cur=0}}tot+=cur;if(b){let f='';for(const c of b)f+=KD[c]??'';if(f)tot=parseFloat(tot+'.'+f)}return tot};
 function voiceNorm(t){let s=' '+String(t)+' ';
  s=s.replace(/(?<![가-힣])([일이삼사오육륙칠팔구십백천]+(?:\s*점\s*[영공일이삼사오육칠팔구]+)?)(?=\s*(?:ml|mL|밀리|미리|cc|씨씨|그램|g|분|시간|도|$|\s|먹|마셨))/g,(m,w)=>/[십백천점]/.test(w)||w.length>1?String(krNum(w)):m);
  s=s.replace(/우유(?=\s*\d{2,3}\s*(?:ml|mL|밀리|미리|cc)?\s*(?:먹|마셨|마심|다))/g,'분유');s=s.replace(/맘마/g,'분유').replace(/젖\s*(?=(?:먹|물|줬|을|도))/g,'모유 ').replace(/쭈쭈/g,'모유');
  s=s.replace(/(?:큰\s*거|큰\s*일|응아|끙아|똥\s*기저귀)/g,'응가').replace(/(?:작은\s*거|쉬\s*기저귀)/g,'쉬');
  s=s.replace(/(체온|열)\s*(?:이|은|는|이가|을)?\s*(3\d(?:\.\d)?)(?!\s*도|\d|\.)/g,'$1 $2도');
  s=s.replace(/(분유|젖병|수유)([^0-9]{0,8}?)(\d{2,3})(?!\s*(?:ml|mL|밀리|미리|cc|씨씨|분|시|그램|g|도|\d|\.))/g,'$1$2$3ml');
  s=s.replace(/(\d+)\s*시간\s*반/g,(m,h)=>`${+h*60+30}분`);
  return s.replace(/\s+/g,' ').trim()}
 window.FamilyVoiceNorm=voiceNorm;
 window.FamilyVoiceExtra={amount,handle(text){text=voiceNorm(String(text||'').trim());if(!text)return false;try{return first(text)||(window.famDawnVoice&&famDawnVoice(text))||study(text)||ingReact(text)||multi(text)||leftover(text)||leftLater(text)||bought(text)||open(text)||med(text)||growth(text)||foodIng(text)||ingredient(text)||sleepVoice(text)||timeline(text)||taskDone(text)}catch(e){console.error(e);return false}},timeOf};
})();
