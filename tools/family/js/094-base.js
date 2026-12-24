
(()=> {
 const toggle=document.getElementById('lgCalcToggle'),panel=document.getElementById('lgCalcPanel'),display=document.getElementById('lgCalcDisplay'),keys=document.getElementById('lgCalcKeys'),use=document.getElementById('lgCalcUse'),amount=document.getElementById('lgAmt');
 if(!toggle||!panel||!display||!keys||!use||!amount)return;
 let expr='',result=null,justSolved=false;
 const show=()=>{display.textContent=expr||'0'};
 const isOp=c=>['+','-','*','/'].includes(c);
 const append=c=>{
   if(c==='C'){expr='';result=null;justSolved=false;show();return}
   if(c==='='){solve();return}
   if(/[0-9]/.test(c)){if(justSolved){expr='';justSolved=false}expr+=c;result=null;show();return}
   if(c==='.'){if(justSolved){expr='0.';justSolved=false;show();return}const part=expr.split(/[+\-*/()%]/).pop()||'';if(!part.includes('.'))expr+=(part?'':'0')+'.';result=null;show();return}
   if(c==='%'){if(expr&&!/[+\-*/.(]$/.test(expr)){expr+='%';result=null;justSolved=false;show()}return}
   if(c==='('){if(justSolved){expr='';justSolved=false}if(expr&&/[0-9)%]$/.test(expr))expr+='*';expr+='(';result=null;show();return}
   if(c===')'){const opens=(expr.match(/\(/g)||[]).length,closes=(expr.match(/\)/g)||[]).length;if(opens>closes&&!/[+\-*/.(]$/.test(expr)){expr+=')';result=null;show()}return}
   if(isOp(c)){if(!expr){if(c==='-')expr='-';show();return}if(/[+\-*/]$/.test(expr))expr=expr.slice(0,-1);expr+=c;result=null;justSolved=false;show()}
 };
 const solve=()=>{
   const s=expr.replace(/[+\-*/.]$/,'');if(!s)return;
   const tokens=s.match(/\d*\.?\d+|\d+\.?\d*|[()+\-*/%]/g)||[];if(tokens.join('')!==s)return;
   let i=0;
   const primary=()=>{let v;if(tokens[i]==='-'){i++;v=-primary()}else if(tokens[i]==='+'){i++;v=primary()}else if(tokens[i]==='('){i++;v=expression();if(tokens[i]!==')')throw 0;i++}else{const t=tokens[i++];if(!t||!/^\d*\.?\d+$/.test(t))throw 0;v=Number(t)}while(tokens[i]==='%'){i++;v/=100}return v};
   const term=()=>{let v=primary();while(tokens[i]==='*'||tokens[i]==='/'){const op=tokens[i++],b=primary();if(op==='/'&&b===0)throw 0;v=op==='*'?v*b:v/b}return v};
   const expression=()=>{let v=term();while(tokens[i]==='+'||tokens[i]==='-'){const op=tokens[i++],b=term();v=op==='+'?v+b:v-b}return v};
   try{const v=expression();if(i!==tokens.length||!Number.isFinite(v))return;result=v;expr=String(Math.round(v*1000000)/1000000);justSolved=true;show()}catch(_){}
 };
 toggle.addEventListener('click',()=>{const opening=panel.hidden;panel.hidden=!opening;toggle.setAttribute('aria-expanded',String(opening));toggle.classList.toggle('on',opening)});
 keys.addEventListener('click',e=>{const b=e.target.closest('[data-calc]');if(b)append(b.dataset.calc)});
 use.addEventListener('click',()=>{if(result===null)solve();if(result!==null&&Number.isFinite(result)){amount.value=String(Math.round(result));amount.dispatchEvent(new Event('input',{bubbles:true}));panel.hidden=true;toggle.setAttribute('aria-expanded','false');toggle.classList.remove('on')}});
 show();
})();
