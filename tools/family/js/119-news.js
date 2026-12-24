
/* 앱을 켜 둔 채 새 버전이 올라오면: 다시 볼 때(화면 켤 때) 확인해서 ‘새로 보기’ 안내 */
(function(){const CUR=(document.documentElement.innerHTML.match(/const NEWS=\{ver:'([^']+)'/)||[])[1];if(!CUR)return;let shown=false,last=0;
 async function chk(){if(shown||Date.now()-last<60000)return;last=Date.now();try{const r=await fetch(location.pathname,{cache:'no-store'});if(!r.ok)return;const t=await r.text(),m=t.match(/const NEWS=\{ver:'([^']+)'/);if(m&&m[1]!==CUR)bar()}catch(e){}}
 function bar(){if(shown)return;shown=true;const w=document.createElement('div');w.className='wupd';w.innerHTML='<span><b>새 버전이 나왔어요</b><small>눌러서 바로 바꿔요</small></span><button type="button">새로 보기</button>';
  w.onclick=()=>{try{navigator.serviceWorker&&navigator.serviceWorker.getRegistrations().then(a=>a.forEach(x=>x.update()))}catch(e){}location.reload()};document.body.append(w)}
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')chk()});setInterval(()=>{if(document.visibilityState==='visible')chk()},30*60000);setTimeout(chk,8000)})();
