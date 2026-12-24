
/* ===== 육아 기록 계산기: 가계부와 같은 그림·버튼 ===== */
(function(){
 let cx='',cv='';const K=['C','(',')','⌫','7','8','9','÷','4','5','6','×','1','2','3','−','0','00','.','+'];
 const ev=()=>{const x=cx.replace(/÷/g,'/').replace(/×/g,'*').replace(/−/g,'-');if(!x||!/^[\d+\-*/(). ]+$/.test(x)){cv='';return}try{const v=Function('return ('+x+')')();cv=isFinite(v)?String(Math.round(v*10)/10):''}catch(e){cv=''}};
 const disp=()=>{const d=document.querySelector('#tlKPad .cd');if(d)d.innerHTML=`${(cx||'0').replace(/</g,'&lt;')}<small>${cv!==''?'= '+Number(cv).toLocaleString('ko-KR'):''}</small>`};
 const draw=()=>{const p=document.getElementById('tlKPad');p.innerHTML=`<div class="cd"></div><div class="ck2">${K.map(k=>`<button type="button" class="${'÷×−+'.includes(k)?'op':k==='C'||k==='⌫'?'fn':''}" data-tck="${k}">${k}</button>`).join('')}</div><button type="button" class="btn tcuse" data-tcuse>양에 넣기</button>`;disp()};
 document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#tlCalcKBtn,[data-tck],[data-tcuse]');if(!b)return;const p=document.getElementById('tlKPad'),a=document.getElementById('tlAmt');
  if(b.id==='tlCalcKBtn'){p.hidden=!p.hidden;if(!p.hidden){cx=a.value&&+a.value?String(a.value):'';ev();draw()}return}
  if(b.dataset.tck){const k=b.dataset.tck;if(k==='C')cx='';else if(k==='⌫')cx=cx.slice(0,-1);else cx+=k;ev();disp();return}
  if(b.hasAttribute('data-tcuse')){if(cv===''){window.toast?toast('계산식을 확인해 주세요'):0;return}a.value=String(Math.max(0,+cv));a.dispatchEvent(new Event('input',{bubbles:true}));a.dispatchEvent(new Event('change',{bubbles:true}));p.hidden=true}});
})();
