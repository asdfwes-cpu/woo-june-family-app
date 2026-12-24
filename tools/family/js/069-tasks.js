
(()=>{
 /* 반복 할 일: 완료한 뒤 다음 주기에 다시 노출 */
 const p2=n=>String(n).padStart(2,'0'),ymd=d=>`${d.getFullYear()}-${p2(d.getMonth()+1)}-${p2(d.getDate())}`;
 function due(x,today){if(!x.done||!x.completedAt||!x.repeat||x.repeat==='none')return false;
  const [y,m,d]=x.completedAt.split('-').map(Number);let nx;
  if(x.repeat==='daily')nx=new Date(y,m-1,d+1);else if(x.repeat==='weekly')nx=new Date(y,m-1,d+7);else nx=new Date(y,m,d);
  return today>=ymd(nx)}
 window.famTaskRollover=function(){try{const a=read('tasks',[]),t=dayKey();let ch=false;a.forEach(x=>{if(due(x,t)){x.done=false;delete x.completedAt;ch=true}});
  if(ch){save('tasks',a);if(window.renderHomeTasks)window.renderHomeTasks();if(typeof renderTasks==='function')renderTasks()}}catch(e){}};
 const os=window.show;if(typeof os==='function')window.show=function(){const r=os.apply(this,arguments);famTaskRollover();return r};
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)famTaskRollover()});
 setInterval(famTaskRollover,60000);window.addEventListener('load',()=>setTimeout(famTaskRollover,300));
})();
