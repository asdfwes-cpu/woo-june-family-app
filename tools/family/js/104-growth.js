
/* ===== 앱 화면은 확대 안 되게 + 성장 그래프만 두 손가락 확대/축소 (문서 전체에서 한 번만 받음) ===== */
(function(){
 /* iOS 사파리 확대 막기 */document.addEventListener('gesturestart',e=>e.preventDefault(),{passive:false});
 /* 두 손가락 확대는 성장 그래프에서만 */document.addEventListener('touchmove',e=>{if(e.touches.length>1&&!(e.target.closest&&e.target.closest('#growthChart .gr-sc')))e.preventDefault()},{passive:false});
})();
/* ===== 성장: 그래프 점을 누르면 그때 백분위(대략), 누적 기록 칩 ===== */
(function(){
 /* 2017 소아청소년 성장도표 50백분위(M)에 나이별 대략적인 퍼짐(S)·치우침(L)을 붙여 백분위를 어림함 — 참고용 */
 const SD={height:{L:1,S:[[0,.038],[12,.035],[24,.037],[36,.039],[60,.041],[72,.042]]},weight:{L:-.3,S:[[0,.13],[12,.11],[24,.115],[36,.12],[60,.13],[72,.135]]},head:{L:1,S:[[0,.035],[12,.029],[36,.028],[72,.028]]}};
 const lerp=(a,x)=>{if(x<=a[0][0])return a[0][1];for(let i=1;i<a.length;i++)if(x<=a[i][0]){const p=a[i-1],q=a[i];return p[1]+(q[1]-p[1])*(x-p[0])/(q[0]-p[0])}return a[a.length-1][1]};
 const ncdf=z=>{const t=1/(1+.2316419*Math.abs(z)),d=.3989423*Math.exp(-z*z/2),p=d*t*(.3193815+t*(-.3565638+t*(1.781478+t*(-1.821256+t*1.330274))));return z>0?1-p:p};
 window.famGrowthPct=(field,day,v)=>{try{const mo=(day-1)*12/365.2425,M=lerp(growthMedian[field],mo),S=lerp(SD[field].S,mo),L=SD[field].L,z=L?(Math.pow(v/M,L)-1)/(L*S):Math.log(v/M)/S;return Math.max(1,Math.min(99,Math.round(ncdf(z)*100)))}catch(e){return null}};
 let tip=null,tipAt=0;const hide=()=>{if(tip&&Date.now()-tipAt>350){tip.remove();tip=null}};
 document.addEventListener('click',e=>{const c=e.target.closest&&e.target.closest('[data-gp]');if(!c){if(tip&&!tip.contains(e.target))hide();return}
  if(tip){tip.remove();tip=null}tipAt=Date.now();const [f,day,v,date,u,lab]=c.dataset.gp.split('|'),pc=famGrowthPct(f,+day,+v),r=c.getBoundingClientRect();
  tip=document.createElement('div');tip.className='gr-tip';tip.innerHTML=`<div class="gt-top"><b>${date.replaceAll('-','.')}</b><span>생후 ${day}일</span></div><div class="gt-top"><span>${lab} ${v}${u}</span>${pc!=null?`<em>약 ${pc}백분위</em>`:''}</div>`;
  document.body.append(tip);const w=tip.offsetWidth,h=tip.offsetHeight;let l=r.left+r.width/2-w/2,t=r.top-h-8;l=Math.max(8,Math.min(innerWidth-w-8,l));if(t<8)t=r.bottom+8;tip.style.left=l+'px';tip.style.top=t+'px'},true);
 addEventListener('scroll',hide,true);
 document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-grmode]');if(!b)return;window.grAll=b.dataset.grmode==='all';if(window.grRecRender)grRecRender()});
})();
/* ===== 날짜 고르기: 아직 기본(안드로이드) 달력이 뜨는 날짜 칸도 모두 우리 테마 달력(FamilyPickers)으로 ===== */
(function(){
 const conv=el=>{if(!window.FamilyPickers||el.dataset.fp||el.type!=='date'||el.classList.contains('hidden')||el.getAttribute('aria-hidden')==='true')return;try{FamilyPickers.date({input:el,label:'날짜 선택'})}catch(e){}};
 const scan=r=>{(r.querySelectorAll?r.querySelectorAll('input[type=date]'):[]).forEach(conv);if(r.matches&&r.matches('input[type=date]'))conv(r)};
 new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>n.nodeType===1&&scan(n)))).observe(document.documentElement,{childList:true,subtree:true});
 const go=()=>scan(document);if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(go,300));else setTimeout(go,300);
})();
