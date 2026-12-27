
(()=>{
 const $=id=>document.getElementById(id),pad=n=>String(n).padStart(2,'0');
 const SVG={"calendar": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><rect class=\"f3\" x=\"8\" y=\"11\" width=\"32\" height=\"28\" rx=\"4\" transform=\"rotate(-1.5 24 25)\"/><path class=\"s\" d=\"M9 19.5 q15 1.2 30 -.3\"/><path class=\"s\" d=\"M16 8v6M32 8.5v5.5\"/><circle class=\"f2\" cx=\"19\" cy=\"28\" r=\"2.4\"/><circle class=\"f1\" cx=\"29\" cy=\"30\" r=\"2.4\"/></svg>", "heart": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><path class=\"f2\" d=\"M24 40 C8 29 7 17 15 14.5 C20 13 23 16 24 19 C26 15 30 12.5 34 14.5 C41 18 40 29 24 40Z\"/><path class=\"s\" d=\"M16 20 q2-3 5-2\"/></svg>", "bowl": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><path class=\"f1\" d=\"M7 24 q.5 14 17 14.5 q16.5 -.6 17 -14.5 Z\"/><path class=\"s\" d=\"M14 42h20\"/><path class=\"s\" d=\"M17 9 q-3 4 0 7 M25 7 q-3 4 0 8 M32 10 q-2.5 3 0 6\"/></svg>", "cart": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><path class=\"s\" d=\"M6 10 h6 l4 20 h20 l4 -14 H14\"/><circle class=\"f2\" cx=\"19\" cy=\"37\" r=\"3.2\"/><circle class=\"f1\" cx=\"33\" cy=\"37.5\" r=\"3.2\"/><path class=\"f3\" d=\"M18 18 h20 l-2.5 9 H19.5Z\"/></svg>", "coin": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><circle class=\"f1\" cx=\"24\" cy=\"24\" r=\"16\" /><circle class=\"s\" cx=\"24.5\" cy=\"24\" r=\"10.5\" stroke-dasharray=\"3 2.5\"/><path class=\"s\" d=\"M24 17v14M20 21 q4-3 8 0 M20 27.5 q4 3 8 0\"/></svg>", "sprout": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><path class=\"s\" d=\"M24 41 V22\"/><path class=\"f3\" d=\"M24 24 C14 24 9 18 9 11 C18 10 24 15 24 24Z\"/><path class=\"f1\" d=\"M24 28 C33 28 39 22 39 15 C30 14 24 19 24 28Z\"/><path class=\"s\" d=\"M14 41h20\"/></svg>", "carrot": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><path class=\"f1\" d=\"M32 17 C37 22 24 40 12 42 C13 30 25 14 32 17Z\" transform=\"rotate(8 24 28)\"/><path class=\"s\" d=\"M22 27l4 1.5M19 34l4 1\"/><path class=\"f3\" d=\"M33 15 C32 9 36 6 40 6 C40 10 38 14 33 15Z\"/><path class=\"f3\" d=\"M33 15 C28 10 29 6 32 4 C35 7 35 11 33 15Z\"/></svg>", "capsule": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><g transform=\"rotate(-38 24 24)\"><path class=\"f2\" d=\"M24 14 H14 a10 10 0 0 0 0 20 H24Z\"/><path class=\"f3\" d=\"M24 14 H34 a10 10 0 0 1 0 20 H24Z\"/></g><path class=\"s\" d=\"M14 20 q1.5-2 4-2.5\"/></svg>", "bottle": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><path class=\"f1\" d=\"M17 18 q-3 3 -3 8 v12 q0 4 4 4 h12 q4 0 4 -4 V26 q0 -5 -3 -8Z\"/><path class=\"f2\" d=\"M20 18 v-5 q0 -3 4 -3 q4 0 4 3 v5Z\"/><path class=\"s\" d=\"M14 29h6M14 34h6\"/></svg>", "shirt": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><path class=\"f3\" d=\"M17 8 q7 5 14 0 l10 6 -5 8 -4 -2 v21 H16 V20 l-4 2 -5 -8Z\"/><path class=\"s\" d=\"M21 18 q3 2 6 0\"/><circle class=\"f1\" cx=\"24\" cy=\"30\" r=\"2\"/></svg>", "note": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><path class=\"f1\" d=\"M10 8 h22 l6 6 v26 H10Z\"/><path class=\"s\" d=\"M32 8v7h6M16 22h16M16 29h12\"/></svg>", "cloud": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><path class=\"f3\" d=\"M14 36 C7 36 6 27 12 25 C12 17 23 14 27 20 C34 18 40 25 36 31 C38 36 33 37 30 36Z\"/></svg>", "flower": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><circle class=\"f1\" cx=\"24\" cy=\"24\" r=\"4.5\"/><path class=\"f2\" d=\"M24 19.5 C20 12 26 8 28 13 C34 10 38 16 29 20Z\"/><path class=\"f2\" d=\"M28.5 24 C37 22 40 28 34 31 C36 37 29 38 28 29Z\"/><path class=\"f2\" d=\"M24 28.5 C28 36 22 40 20 35 C14 38 10 32 19 28Z\"/><path class=\"f2\" d=\"M19.5 24 C11 26 8 20 14 17 C12 11 19 10 20 19Z\"/></svg>", "mic": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><rect class=\"f3\" x=\"17\" y=\"7\" width=\"14\" height=\"22\" rx=\"7\"/><path class=\"s\" d=\"M11 24 q0 12 13 12 q13 0 13 -12M24 36v6M18 42h12\"/></svg>", "sun": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><circle class=\"f1\" cx=\"22\" cy=\"22\" r=\"8\"/><path class=\"s\" d=\"M22 6v4M22 34v4M6 22h4M34 22h4M11 11l3 3M30 30l3 3M33 11l-3 3M11 33l3-3\"/><path class=\"f3\" d=\"M24 39 C19 39 19 33 24 32 C25 27 33 27 35 32 C41 32 41 39 36 39Z\"/></svg>", "search": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><circle class=\"f3\" cx=\"21\" cy=\"21\" r=\"12\"/><path class=\"s\" d=\"M30 30 l11 11\"/></svg>"};
 Object.assign(SVG,{fridge:"<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><rect class=\"f3\" x=\"13\" y=\"6\" width=\"22\" height=\"36\" rx=\"5\" transform=\"rotate(-1.5 24 24)\"/><path class=\"s\" d=\"M13.5 19.5q10.5 .8 21-.3\"/><path class=\"s\" d=\"M18 11v4M18 24v6\"/><circle class=\"f1\" cx=\"29\" cy=\"12\" r=\"1.8\"/><circle class=\"f2\" cx=\"29\" cy=\"30\" r=\"2\"/></svg>"});
 Object.assign(SVG,{gear:"<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\"><circle class=\"f3\" cx=\"24\" cy=\"24\" r=\"9\"/><circle class=\"s\" cx=\"24\" cy=\"24\" r=\"3.5\"/><path class=\"s\" d=\"M24 6v6M24 36v6M6 24h6M36 24h6M11 11l4 4M33 33l4 4M37 11l-4 4M15 33l-4 4\"/></svg>"});
 const MAP={'🥕':'carrot','⚙':'gear','📅':'calendar','📆':'calendar','🗓':'calendar','👕':'shirt','💗':'heart','💖':'heart','🧸':'heart','📝':'note','🛒':'cart','🍚':'bowl','🍽':'bowl','🥣':'bowl','☁':'cloud','📈':'sprout','🌱':'sprout','🍼':'bottle','💊':'capsule','💰':'coin','🎙':'mic','🌸':'flower','🌤':'sun','🔍':'search','🧊':'fridge'};
 const RE=/^(\s*)([📅📆🗓👕💗💖🧸📝🛒🍚🍽🥣☁📈🌱🍼💊💰🎙🌸🌤🔍🥕⚙🧊])️?\s*/u;
 const SKIP=new Set(['SCRIPT','STYLE','TEXTAREA','OPTION','TITLE']);
 let obs;
 function iconize(){
  if(obs)obs.disconnect();
  try{
   const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentElement;if(!p||SKIP.has(p.tagName)||!RE.test(n.nodeValue)||p.closest('.tile,#familyMainTitle,.hico,svg'))return NodeFilter.FILTER_REJECT;return NodeFilter.FILTER_ACCEPT}});
   const list=[];while(w.nextNode())list.push(w.currentNode);
   list.forEach(n=>{const m=n.nodeValue.match(RE),key=MAP[m[2]];if(!key||!SVG[key])return;const s=document.createElement('span');s.className='hico';s.setAttribute('aria-hidden','true');s.innerHTML=SVG[key];n.parentNode.insertBefore(s,n);const rest=n.nodeValue.slice(m[0].length);if(rest)n.nodeValue=rest;else n.remove()});
  }catch(e){console.error(e)}
  if(obs)obs.observe(document.body,{childList:true,subtree:true,characterData:true});
 }
 let q=false;obs=new MutationObserver(()=>{if(q)return;q=true;requestAnimationFrame(()=>{q=false;iconize()})});
 iconize();
 /* 디데이 */
 window.renderFamilyDayCounts=function(){
  const box=$('familyDayCounts');if(!box)return;const p=familyProfile,t=new Date();t.setHours(12,0,0,0);
  const cnt=d=>d?Math.floor((t-new Date(d+'T12:00:00'))/86400000)+1:0,fm=n=>n.toLocaleString('ko-KR')+'일';
  const L1=[],L2=[],L3=[];
  const m=cnt(p.marriageDate);if(m>0)L1.push('결혼 '+fm(m));
  [[p.firstName,p.firstDob],[p.secondName,p.secondDob],[p.thirdName,p.thirdDob],[p.fourthName,p.fourthDob]].forEach(([n,d])=>{const c=cnt(d);if(n&&c>0)L2.push(n+' '+fm(c))});
  (p.ddays||[]).forEach(x=>{const c=cnt(x.date);if(!x.name||!x.date)return;L3.push(c>0?`${x.name} ${fm(c)}`:`${x.name} D-${1-c}`)});
  box.textContent='';[L1,L2,L3].forEach(l=>{if(!l.length)return;const d=document.createElement('div');d.textContent=l.join(' · ');box.appendChild(d)});
 };
 renderFamilyDayCounts();
 /* 설정: 디데이 추가 행 */
 const ddRow=(x={})=>{const r=document.createElement('div');r.className='dd-row';r.innerHTML='<input class="field dd-n" maxlength="12" placeholder="이름"><input class="field family-date-input dd-d" inputmode="numeric" maxlength="10" placeholder="YYYY.MM.DD" autocomplete="off"><button type="button" class="btn">삭제</button>';
  r.querySelector('.dd-n').value=x.name||'';const d=r.querySelector('.dd-d');d.value=x.date?x.date.replace(/-/g,'.'):'';
  d.addEventListener('input',()=>{const g=d.value.replace(/\D/g,'').slice(0,8);d.value=g.length===8?g.slice(0,4)+'.'+g.slice(4,6)+'.'+g.slice(6):g});
  r.querySelector('button').onclick=()=>r.remove();return r};
 const renderDd=()=>{const h=$('profileDdays');if(!h)return;h.textContent='';(familyProfile.ddays||[]).forEach(x=>h.append(ddRow(x)))};
 $('profileAddDday')&&($('profileAddDday').onclick=()=>$('profileDdays').append(ddRow()));
 const origSave=$('profileSave').onclick;
 $('profileSave').onclick=function(){
  const rows=[...document.querySelectorAll('#profileDdays .dd-row')].map(r=>({name:r.querySelector('.dd-n').value.trim(),raw:r.querySelector('.dd-d').value.trim()}));
  const bad=rows.some(r=>r.name&&r.raw&&!normalizeFamilyDate(r.raw));if(bad){alert('디데이 날짜는 YYYY.MM.DD 형식으로 입력해 주세요.');return}
  familyProfile.ddays=rows.filter(r=>r.name&&normalizeFamilyDate(r.raw)).map(r=>({name:r.name.slice(0,12),date:normalizeFamilyDate(r.raw)}));
  return origSave.call(this);
 };
 /* 설정: 자녀별 하위 버튼 */
 const kidsList=()=>(a=>{const g=(()=>{try{const g=JSON.parse(localStorage.getItem('family_kidsGone')||'[]');return Array.isArray(g)?g:[]}catch(e){return []}})(),b=a.filter(x=>!g.includes(x[0]));return b.length?b:a})([['first',familyProfile.firstName||'첫째'],['second',familyProfile.secondName||'둘째']].concat((familyProfile.thirdName||familyProfile.thirdDob)?[['third',familyProfile.thirdName||'셋째']]:[]).concat((familyProfile.fourthName||familyProfile.fourthDob)?[['fourth',familyProfile.fourthName||'넷째']]:[]));
 const renderKidSubs=()=>document.querySelectorAll('[data-kidfeat]').forEach(h=>{const f=h.dataset.kidfeat;h.innerHTML=kidsList().map(([k,n])=>`<label class="fs-toggle"><input type="checkbox" data-feature="k_${f}_${k}"><span>${n.replace(/[<>&]/g,'')}</span></label>`).join('')});
 const origLoad=window.loadFamilyFeatureChecks;
 window.loadFamilyFeatureChecks=function(){renderKidSubs();renderDd();return origLoad&&origLoad.apply(this,arguments)};
})();
