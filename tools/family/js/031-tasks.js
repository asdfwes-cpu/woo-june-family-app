
(()=>{
 const $=id=>document.getElementById(id);
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

 // Shorten only the large home tile label; preserve its destination and subtitle.
 const taskTile=document.querySelector('#homeAppGrid [data-open="tasks"] strong');
 if(taskTile)taskTile.textContent='할 일';

 // The clothing week display and input are Monday-Friday only. Existing weekend records are preserved.
 const originalRenderWeek=window.renderWeek||renderWeek;
 window.renderWeek=function(){
   const result=originalRenderWeek.apply(this,arguments);
   const host=$('week');
   if(host){
     const cards=[...host.children];cards.slice(5).forEach(node=>node.remove());
     host.style.gridTemplateColumns='repeat(5,minmax(0,1fr))';
   }
   return result;
 };
 if(typeof window.renderWeek==='function')window.renderWeek();

 
 

 // Show checkboxes in the home shopping summary and keep them synchronized with the shopping list.
 
 
 
 
 window.renderHomeTasks();

 
 
 
 
 
})();
