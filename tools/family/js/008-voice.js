
(()=>{const init=()=>{
 const button=document.getElementById('familyVoiceInputBtn');
 const status=document.getElementById('familyVoiceStatus');
 if(!button||button.dataset.bound==='1')return;button.dataset.bound='1';
 const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition;
 button.addEventListener('click',()=>{
  if(!SpeechRecognition){status.textContent='음성 인식을 지원하지 않는 브라우저예요.';return;}
  const recognition=new SpeechRecognition();recognition.lang='ko-KR';recognition.interimResults=false;recognition.maxAlternatives=5;
  button.disabled=true;status.textContent='듣고 있어요…';
  recognition.onresult=e=>{const r0=e.results?.[0],alts=r0?[...Array(r0.length)].map((_,i)=>(r0[i].transcript||'').trim()).filter(Boolean):[];let phrase=alts[0]||'';try{const ns=[familyProfile.firstName,familyProfile.secondName,familyProfile.thirdName,familyProfile.fourthName].filter(n=>n&&n.length>=2);if(ns.length&&!ns.some(n=>phrase.includes(n))){const a=alts.find(x=>ns.some(n=>x.includes(n)));if(a)phrase=a}}catch(_){}status.textContent=phrase?`인식: ${phrase}`:'음성을 인식하지 못했어요.';if(phrase)window.dispatchEvent(new CustomEvent('family-voice-command',{detail:{text:phrase}}));};
  recognition.onerror=e=>{status.textContent=e.error==='not-allowed'?'마이크 권한을 허용해 주세요.':'음성 인식에 실패했어요.';};
  recognition.onend=()=>{button.disabled=false;if(status.textContent==='듣고 있어요…')status.textContent='';};
  try{recognition.start();}catch{button.disabled=false;status.textContent='음성 인식을 시작하지 못했어요.';}
 });
};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();})();
