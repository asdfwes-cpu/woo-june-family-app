
(()=>{
 const restoreHome=()=>{
  const home=document.getElementById('home');
  if(home){
   document.querySelectorAll('main section').forEach(s=>s.classList.toggle('hidden',s.id!=='home'));
  }
  try{if(typeof window.renderMonthPage==='function')window.renderMonthPage();}catch(e){}
  try{if(typeof window.showDateDetailsPage==='function'&&typeof window.dayKey==='function')window.showDateDetailsPage(window.dayKey());}catch(e){}
  try{if(typeof window.renderHomeMeals==='function')window.renderHomeMeals();}catch(e){}
  try{if(typeof window.renderHomeAnniversaries==='function')window.renderHomeAnniversaries();}catch(e){}
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',restoreHome,{once:true});
 else restoreHome();
})();
