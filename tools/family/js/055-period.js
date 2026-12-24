
(()=>{
 const $=id=>document.getElementById(id);
 const setText=(id,v)=>{const e=$(id);if(e)e.textContent=v};
 // Menstrual labels and controls
 const start=$('menstrualStartText'),end=$('menstrualEndText');
 if(start){const l=start.previousElementSibling;if(l)l.textContent='생리 시작일';}
 if(end){const l=end.previousElementSibling;if(l&&l.tagName==='LABEL')l.textContent='생리 종료일';}
 setText('menstrualSaveStart','저장');setText('menstrualSaveEnd','저장');
 // Keep today's action beside the menstrual heading, right aligned.
 const menstrual=$('menstrual'),heading=menstrual?.querySelector(':scope > .row'),today=$('menstrualStartToday');
 if(heading&&today&&!heading.contains(today)){heading.appendChild(today);today.style.marginLeft='auto';}
 // Calendar month label toggles year/month selectors; clicking outside closes them.
 const label=$('monthLabel');
 const closePickers=()=>['yearSelect','monthSelect','calendarYearSelect','calendarMonthSelect'].forEach(id=>$(id)?.classList.add('hidden'));
 if(label&&!label.dataset.pickToggle){label.dataset.pickToggle='1';label.setAttribute('role','button');label.tabIndex=0;
  const open=()=>{const y=$('yearSelect')||$('calendarYearSelect'),m=$('monthSelect')||$('calendarMonthSelect');if(y&&m){y.classList.remove('hidden');m.classList.remove('hidden');}};
  label.addEventListener('click',e=>{e.stopPropagation();const y=$('yearSelect')||$('calendarYearSelect');if(y&&!y.classList.contains('hidden'))closePickers();else open();});
  label.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open();}});
  document.addEventListener('click',e=>{if(!e.target.closest('#monthLabel')&&!e.target.closest('#yearSelect')&&!e.target.closest('#monthSelect')&&!e.target.closest('#calendarYearSelect')&&!e.target.closest('#calendarMonthSelect'))closePickers();});
 }
 // Search opens from the magnifier and filters as the user types using the app's existing search renderer.
 $('calendarSearchToggle')?.addEventListener('click',()=>{const i=$('calendarSearchInput');if(i){i.classList.remove('hidden');i.focus();}});
 $('calendarSearchInput')?.addEventListener('input',()=>{if(typeof renderMonthPage==='function')renderMonthPage();});
 // Shorter all-day bar and consistent time placeholder.
 ['calendarEntryStartTime','calendarEntryEndTime'].forEach(id=>{const e=$(id);if(e)e.placeholder='숫자4자리';});
 const allDay=$('calendarAllDay');if(allDay){const sync=()=>allDay.classList.toggle('active',allDay.getAttribute('aria-pressed')==='true'||allDay.dataset.active==='true');sync();allDay.addEventListener('click',()=>setTimeout(sync,0));}
 // Speak attendance first, then invite the child to tap the proverb after one second.
 const proverb=$('todayProverbCard');
 if(proverb&&!proverb.dataset.finalTapSpeech){proverb.dataset.finalTapSpeech='1';const say=()=>{const t=$('todayProverbText')?.textContent||'',m=$('todayProverbMeaning')?.textContent||'';if(typeof speak==='function')speak(t+'. '+m);};proverb.onclick=say;proverb.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();say();}};}
 // Remove stale automatic greeting timers and provide the requested two-stage sequence.
 
 
 
})();
