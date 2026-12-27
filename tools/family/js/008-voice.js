
(()=>{const init=()=>{
 const button=document.getElementById('familyVoiceInputBtn');
 const status=document.getElementById('familyVoiceStatus');
 if(!button||button.dataset.bound==='1')return;button.dataset.bound='1';
 const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition;
 let cur=null;
 button.addEventListener('click',()=>{
  /* 한 번 더 누르면 닫기: 듣는 중이면 멈추고, 음성 확인 창이 떠 있으면 닫아요 */
  if(cur){try{cur.abort()}catch(e){}cur=null;button.classList.remove('on');status.textContent='음성 명령을 닫았어요';setTimeout(()=>{if(status.textContent==='음성 명령을 닫았어요')status.textContent=''},1500);return}
  const sh=document.querySelector('.family-voice-sheet');if(sh){sh.remove();status.textContent='';return}
  if(!SpeechRecognition){status.textContent='음성 인식을 지원하지 않는 브라우저예요.';return;}
  const recognition=new SpeechRecognition();recognition.lang='ko-KR';recognition.interimResults=false;recognition.maxAlternatives=5;
  cur=recognition;button.classList.add('on');status.textContent='듣고 있어요… (한 번 더 누르면 닫기)';
  recognition.onresult=e=>{const r0=e.results?.[0],alts=r0?[...Array(r0.length)].map((_,i)=>(r0[i].transcript||'').trim()).filter(Boolean):[];let phrase=alts[0]||'';try{const ns=[familyProfile.firstName,familyProfile.secondName,familyProfile.thirdName,familyProfile.fourthName].filter(n=>n&&n.length>=2);if(ns.length&&!ns.some(n=>phrase.includes(n))){const a=alts.find(x=>ns.some(n=>x.includes(n)));if(a)phrase=a}}catch(_){}status.textContent=phrase?`인식: ${phrase}`:'음성을 인식하지 못했어요.';if(phrase)window.dispatchEvent(new CustomEvent('family-voice-command',{detail:{text:phrase}}));};
  recognition.onerror=e=>{status.textContent=e.error==='not-allowed'?'마이크 권한을 허용해 주세요.':'음성 인식에 실패했어요.';};
  recognition.onend=()=>{if(cur===recognition)cur=null;button.classList.remove('on');if(/^듣고 있어요/.test(status.textContent))status.textContent='';};
  try{recognition.start();}catch{cur=null;button.classList.remove('on');status.textContent='음성 인식을 시작하지 못했어요.';}
 });
};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();})();
