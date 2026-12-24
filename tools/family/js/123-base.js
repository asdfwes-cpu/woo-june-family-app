
/* 우리 테마 색 고르기: 기본(시스템) 색상 선택 창 대신 */
(()=>{
 const REC=['#F2A7B8','#F5B8A0','#F3D27A','#C8DE8C','#9FD8C2','#8FCDE0','#A7C4EE','#C3B2F0','#E59AC0','#F08F7F','#F5A35C','#E3C25A','#8FBF73','#4FB0AE','#7F95FF','#A989D8'];
 const h2r=h=>{h=h.replace('#','');return[0,2,4].map(i=>parseInt(h.substr(i,2),16))};
 const r2h=(r,g,b)=>'#'+[r,g,b].map(v=>Math.round(v).toString(16).padStart(2,'0')).join('').toUpperCase();
 const r2hsl=(r,g,b)=>{r/=255;g/=255;b/=255;const M=Math.max(r,g,b),m=Math.min(r,g,b),l=(M+m)/2;let h=0,s=0;if(M!==m){const d=M-m;s=l>.5?d/(2-M-m):d/(M+m);h=M===r?(g-b)/d+(g<b?6:0):M===g?(b-r)/d+2:(r-g)/d+4;h*=60}return[h,s*100,l*100]};
 const hsl2h=(h,s,l)=>{s/=100;l/=100;const k=n=>(n+h/30)%12,a=s*Math.min(l,1-l),f=n=>l-a*Math.max(-1,Math.min(k(n)-3,Math.min(9-k(n),1)));return r2h(f(0)*255,f(8)*255,f(4)*255)};
 const ok=v=>/^#[0-9a-fA-F]{6}$/.test(v);
 function open(inp){
  let v=(inp.value||'#829FB8').toUpperCase();if(!ok(v))v='#829FB8';let [H,S,L]=r2hsl(...h2r(v));
  const ov=document.createElement('div');ov.className='cpk-ov';
  ov.innerHTML=`<div class="cpk" role="dialog" aria-label="색 고르기"><div class="cpk-top"><h4>색 고르기</h4><div class="cpk-sw"></div><input class="cpk-hex" maxlength="7" inputmode="text" spellcheck="false"></div>
   <div class="cpk-r"><span>색</span><input type="range" min="0" max="360" step="1" data-k="h"></div>
   <div class="cpk-r"><span>선명하게</span><input type="range" min="0" max="100" step="1" data-k="s"></div>
   <div class="cpk-r"><span>밝기</span><input type="range" min="5" max="97" step="1" data-k="l"></div>
   <div class="cpk-rec">추천 색 · 누르면 거기서 다시 조절</div>
   <div class="cpk-sws">${REC.map(c=>`<button type="button" data-c="${c}" style="background:${c}" aria-label="${c}"></button>`).join('')}</div>
   <div class="cpk-b"><button type="button" class="x">취소</button><button type="button" class="ok">설정</button></div></div>`;
  document.body.appendChild(ov);
  const q=s=>ov.querySelector(s),sw=q('.cpk-sw'),hx=q('.cpk-hex'),rh=q('[data-k=h]'),rs=q('[data-k=s]'),rl=q('[data-k=l]');
  const paint=(fromHex)=>{const c=fromHex||hsl2h(H,S,L);v=c;sw.style.background=c;if(document.activeElement!==hx)hx.value=c;
   rh.value=H;rs.value=S;rl.value=L;
   rh.style.background='linear-gradient(90deg,'+[0,60,120,180,240,300,360].map(x=>hsl2h(x,Math.max(S,45),Math.min(Math.max(L,45),75))).join(',')+')';
   rs.style.background=`linear-gradient(90deg,${hsl2h(H,0,L)},${hsl2h(H,100,L)})`;
   rl.style.background=`linear-gradient(90deg,${hsl2h(H,S,8)},${hsl2h(H,S,50)},${hsl2h(H,S,96)})`;
   ov.style.setProperty('--cpkc',c);ov.querySelectorAll('.cpk-sws button').forEach(b=>b.classList.toggle('on',b.dataset.c===c))};
  const setHex=c=>{c=c.toUpperCase();[H,S,L]=r2hsl(...h2r(c));paint(c)};
  paint(v);
  [rh,rs,rl].forEach(r=>r.addEventListener('input',()=>{H=+rh.value;S=+rs.value;L=+rl.value;paint()}));
  hx.addEventListener('input',()=>{let t=hx.value.trim();if(t&&t[0]!=='#')t='#'+t;if(ok(t))setHex(t)});
  sw.onclick=()=>setHex(v);
  const close=()=>ov.remove();
  ov.addEventListener('click',e=>{const t=e.target;if(t===ov||t.closest('.x'))return close();const b=t.closest('[data-c]');if(b)return setHex(b.dataset.c);
   if(t.closest('.ok')){inp.value=v.toLowerCase();inp.dispatchEvent(new Event('input',{bubbles:true}));inp.dispatchEvent(new Event('change',{bubbles:true}));close()}});
 }
 window.famPickColor=open;
 document.addEventListener('click',e=>{const i=e.target&&e.target.closest&&e.target.closest('input[type=color]');if(!i||i.closest('.cpk'))return;e.preventDefault();e.stopPropagation();open(i)},true);
})();
