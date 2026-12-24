
(()=>{
 const $=id=>document.getElementById(id);
 // Rebuild the home overview with separate, independent task and shopping checkboxes.
 window.renderHomeTasks=function(){
   const taskHost=$('homeTaskList'),shopHost=$('homeShoppingList');
   if(taskHost){const all=read('tasks',[]),visible=all.filter(taskIsVisibleOnHome);taskHost.innerHTML=visible.length?visible.map(x=>{const i=all.indexOf(x);return `<label class="item" style="display:flex;align-items:center;gap:7px"><input type="checkbox" data-independent-task="${i}" ${x.done?'checked':''}><span style="flex:1">${escapeHtml(x.text)}</span></label>`}).join(''):'<div class="muted">등록된 할 일이 없어요.</div>';taskHost.querySelectorAll('[data-independent-task]').forEach(b=>b.onchange=()=>{const a=read('tasks',[]),x=a[Number(b.dataset.independentTask)];if(!x)return;x.done=b.checked;if(b.checked)x.completedAt=dayKey();else delete x.completedAt;save('tasks',a);window.renderHomeTasks();if(typeof renderTasks==='function')renderTasks()})}
   if(shopHost){const a=read('shopping',[]);shopHost.innerHTML=a.length?a.map((x,i)=>`<label class="item" style="display:flex;align-items:center;gap:7px"><input type="checkbox" data-independent-shop="${i}" ${x.done?'checked':''}><span style="flex:1">${escapeHtml(x.text)}</span></label>`).join(''):'<div class="muted">살 물건이 없어요.</div>';shopHost.querySelectorAll('[data-independent-shop]').forEach(b=>b.onchange=()=>{const list=read('shopping',[]),x=list[Number(b.dataset.independentShop)];if(!x)return;x.done=b.checked;save('shopping',list);window.renderHomeTasks();if(typeof window.renderShop==='function')window.renderShop()})}
 };
 const priorShow=window.show;if(typeof priorShow==='function'&&!window.__independentHomeLists){window.__independentHomeLists=true;window.show=function(tab){const r=priorShow.apply(this,arguments);if(tab==='home')window.renderHomeTasks();return r;}}
 window.renderHomeTasks();
})();
