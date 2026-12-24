
(() => {
  const clock = document.getElementById('currentClock');
  const date = document.getElementById('today');
  if (!clock || !date) return;
  const parts = () => {
    const now = new Date();
    return {now, hour:now.getHours(), minute:now.getMinutes(), month:now.getMonth()+1, day:now.getDate()};
  };
  const update = () => {
    const p = parts();
    clock.textContent = `${String(p.hour).padStart(2,'0')}시 ${String(p.minute).padStart(2,'0')}분`;
    date.textContent = `${p.month}월 ${p.day}일`;
  };
  const say = message => {
    if (typeof window.speak === 'function') window.speak(message);
    else if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(message);
      utterance.lang = 'ko-KR'; utterance.rate = .9;
      window.speechSynthesis.speak(utterance);
    }
  };
  const koreanHour = h => ({1:'한',2:'두',3:'세',4:'네',5:'다섯',6:'여섯',7:'일곱',8:'여덟',9:'아홉',10:'열',11:'열한',12:'열두'})[h] || String(h);
  clock.addEventListener('click', () => {
    const p=parts(); const h=Number(p.hour); const period=h<12?'오전':'오후'; const h12=h%12||12;
    say(`${period} ${koreanHour(h12)}시 ${Number(p.minute)}분`);
  });
  clock.addEventListener('keydown', e => { if(e.key==='Enter'||e.key===' '){e.preventDefault();clock.click();} });
  date.addEventListener('click', () => {
    const p=parts(); say(`${Number(p.month)}월 ${Number(p.day)}일`);
  });
  date.addEventListener('keydown', e => { if(e.key==='Enter'||e.key===' '){e.preventDefault();date.click();} });
  update(); setInterval(update,1000);
})();
