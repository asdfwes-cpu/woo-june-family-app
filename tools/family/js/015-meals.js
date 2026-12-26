
(function(){
 const L={calendarEntries:'일정',mealsByDate:'식단표',meals:'식단',mealNotes:'식단 메모',mealSplit:'식단표',timeline:'육아 기록',tlSleep:'수면 기록',tlStudy:'공부 기록',tasks:'할 일',shopping:'장보기',dawn:'새벽배송',meds:'약',medPlans:'투약 일정',myDrugs:'내 약',ledger:'가계부 내역',ledgerBudget:'가계부 예산',ledgerCats:'가계부 분류',ingredients:'식재료',recipes:'레시피',menstrualRecords:'생리 기록',clothesByWeek:'등원복',clothes:'옷',clothesWeek:'등원복',special:'기념일',development:'발달 체크',devChecks:'발달 체크',dev:'발달 체크',oral:'구강 기록',tagline:'대표 한마디',profileSettings:'가족 설정'};
 const J=s=>{try{return JSON.parse(s)}catch(e){return null}};
 const fin=w=>{const c=String(w||'').replace(/[”"')\s]+$/,'').slice(-1).charCodeAt(0);return c>=0xAC00&&c<=0xD7A3?(c-0xAC00)%28!==0:false};
 const ga=w=>w+(fin(w)?'이':'가'),eul=w=>w+(fin(w)?'을':'를');
 const ttl=x=>{if(!x||typeof x!=='object')return '';const v=x.shop||x.title||x.name||x.text||x.memo||x.item||x.content||x.label||'';return String(v).trim().slice(0,14)};
 const idOf=x=>{if(!x||typeof x!=='object')return JSON.stringify(x);if(x.id!=null)return '#'+x.id;const v=x.text||x.name||x.title||x.item;return v!=null?'k:'+v:JSON.stringify(x)};
 window.famActDiff=function(keys,oldD,newD){const out=[];keys.forEach(fk=>{const k=String(fk).replace(/^family_/,'');if(!L[k])return;const o=J(oldD&&oldD[fk]),n=J(newD&&newD[fk]);if(JSON.stringify(o)===JSON.stringify(n))return;let v='edit',t='';const empty=x=>x==null||(Array.isArray(x)&&!x.length)||(typeof x==='object'&&!Object.keys(x).length)||x==='';
  if(Array.isArray(n)||Array.isArray(o)){const oa=Array.isArray(o)?o:[],na=Array.isArray(n)?n:[],os=new Set(oa.map(idOf)),ns=new Set(na.map(idOf)),add=na.filter(x=>!os.has(idOf(x))),del=oa.filter(x=>!ns.has(idOf(x)));if(add.length&&add.length>=del.length){v=del.length?'edit':'add';t=ttl(add[0])}else if(del.length&&!add.length){v='del';t=ttl(del[0])}else{v='edit';const pr=x=>oa.find(y=>idOf(y)===idOf(x)),dn=na.find(x=>{const p=pr(x);return p&&!p.done&&x.done});if(dn){v='done';t=ttl(dn)}else{const ch=na.find(x=>{const p=pr(x);return p&&JSON.stringify(p)!==JSON.stringify(x)});t=ttl(ch)}}}
  else if(empty(o))v='add';else if(empty(n))v='del';
  if(!out.some(x=>x.k===k&&x.v===v))out.push({k,v,t})});return out};
 const verb={add:'등록했어요',edit:'수정했어요',del:'삭제했어요'};
 function line(it,who){const lb=L[it.k]||'기록';if(it.k==='dawn'){const sh=it.t||'';return it.v==='add'?ga(who)+' '+(sh?sh+' ':'')+'새벽배송을 주문했어요':it.v==='done'?ga(who)+' '+(sh?sh+' ':'')+'새벽배송을 정리했어요':it.v==='del'?ga(who)+' '+(sh?sh+' ':'')+'새벽배송을 지웠어요':''}if(it.k==='mealsByDate'||it.k==='mealSplit'||it.k==='meals')return it.v==='del'?ga(who)+' '+eul(lb)+' 삭제했어요':ga(lb)+' 업데이트되었어요';if(it.v==='done')return ga(who)+' '+(it.t?'“'+it.t+'” ':'')+eul(lb)+' 완료했어요';const obj=it.t?lb+' “'+it.t+'”':lb;return ga(who)+' '+eul(obj)+' '+verb[it.v]}
 const E=x=>String(x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 let tm=null;
 function show(){const pend=J(localStorage.getItem('famActPend'))||[];const pop=document.getElementById('famActPop');if(!pop)return;const fresh=pend.filter(a=>Date.now()-a.at<6*3600e3);if(!fresh.length){localStorage.removeItem('famActPend');return}
  const lines=[];fresh.forEach(a=>{const who=a.role||'가족';(a.items||[]).forEach(it=>{const s=line(it,who);if(s&&!lines.includes(s))lines.push(s)})});if(!lines.length){localStorage.removeItem('famActPend');return}
  const roles=[...new Set(fresh.map(a=>a.role||'가족'))];document.getElementById('famActAv').textContent=roles.length>1?'가족':roles[0];
  document.getElementById('famActLs').innerHTML=lines.slice(0,4).map(s=>'<div>'+E(s)+'</div>').join('')+(lines.length>4?'<div>외 '+(lines.length-4)+'건</div>':'');
  const last=Math.max(...fresh.map(a=>a.at)),mi=Math.round((Date.now()-last)/60000);document.getElementById('famActTm').textContent=mi<1?'방금':mi<60?mi+'분 전':Math.round(mi/60)+'시간 전';
  pop.hidden=false;requestAnimationFrame(()=>pop.classList.add('show'));clearTimeout(tm);tm=setTimeout(hide,7000)}
 function hide(){const pop=document.getElementById('famActPop');if(!pop)return;localStorage.removeItem('famActPend');pop.classList.remove('show');setTimeout(()=>{pop.hidden=true},380)}
 window.famActRecv=function(acts,dev){if(localStorage.getItem('famPopOff')==='1')return;const seen=+localStorage.getItem('famActSeen')||0;const mine=String(localStorage.getItem('famMyRole')||'');const myUid=window.__famUid||'';const nw=(acts||[]).filter(a=>a&&a.at>seen&&a.dev!==dev&&!(mine&&a.role===mine)&&!(myUid&&a.uid===myUid));const top=(acts||[]).reduce((m,a)=>Math.max(m,a&&a.at||0),seen);localStorage.setItem('famActSeen',String(top));if(!nw.length)return;const pend=(J(localStorage.getItem('famActPend'))||[]).concat(nw.reverse());localStorage.setItem('famActPend',JSON.stringify(pend.slice(-10)));show()};
 window.famActShow=show;
 document.addEventListener('click',e=>{if(e.target.closest('#famActX'))hide()});
 // role settings
 const PRE=['엄마','아빠','나','남편'];
 function drawRole(){const r=localStorage.getItem('famMyRole')||'',custom=r&&!PRE.includes(r);document.querySelectorAll('#frChips .fr-chip').forEach(b=>{const f=b.dataset.fr;b.classList.toggle('on',f==='*'?custom:f===r);if(f==='*')b.textContent=custom?r:'직접 추가'});const w=document.getElementById('frInWrap');if(w&&!custom&&w.dataset.open!=='1')w.hidden=true;const p=document.getElementById('frPopOn');if(p)p.checked=localStorage.getItem('famPopOff')!=='1'}
 function setRole(r){localStorage.setItem('famMyRole',r);drawRole();try{window.famRoleChanged&&window.famRoleChanged(r)}catch(e){}if(window.toast)window.toast('이 기기는 “'+r+'”(으)로 표시돼요')}
 document.addEventListener('click',e=>{const b=e.target.closest('#frChips .fr-chip');if(b){const w=document.getElementById('frInWrap');if(b.dataset.fr==='*'){w.hidden=false;w.dataset.open='1';const i=document.getElementById('frIn');const r=localStorage.getItem('famMyRole')||'';i.value=PRE.includes(r)?'':r;i.focus()}else{w.hidden=true;w.dataset.open='';setRole(b.dataset.fr)}return}
  if(e.target.closest('#frInSave')){const v=document.getElementById('frIn').value.trim();if(!v){document.getElementById('frIn').focus();return}const w=document.getElementById('frInWrap');w.hidden=true;w.dataset.open='';setRole(v)}});
 document.addEventListener('change',e=>{if(e.target&&e.target.id==='frPopOn'){localStorage.setItem('famPopOff',e.target.checked?'0':'1');try{window.famPushReReg&&window.famPushReReg()}catch(_){}}});
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>{drawRole();show()});else{drawRole();show()}
})();
