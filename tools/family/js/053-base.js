
(() => {
  const $ = id => document.getElementById(id);
  const escape = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  // Home overview: the existing mission design is untouched; tasks and shopping are shown in two columns.
  const oldHomeTasks = window.renderHomeTasks;
  window.renderHomeTasks = function(){
    if (typeof oldHomeTasks === 'function') oldHomeTasks();
    const taskHost=$('homeTaskList'), shopHost=$('homeShoppingList');
    if(taskHost){
      const tasks=(read('tasks',[])||[]).filter(taskIsVisibleOnHome);
      taskHost.innerHTML=tasks.length?tasks.map(x=>{
        const i=(read('tasks',[])||[]).indexOf(x);
        return `<label class="item ${x.done?'done':''}"><input type="checkbox" data-home-overview-task="${i}" ${x.done?'checked':''}><span style="flex:1;text-decoration:${x.done?'line-through':'none'}">${escape(x.text)}</span></label>`;
      }).join(''):'<div class="muted">등록된 할 일이 없어요.</div>';
      taskHost.querySelectorAll('[data-home-overview-task]').forEach(input=>input.onchange=()=>{
        const list=read('tasks',[]),item=list[Number(input.dataset.homeOverviewTask)]; if(!item)return;
        item.done=input.checked; if(input.checked)item.completedAt=dayKey();else delete item.completedAt;
        save('tasks',list); window.renderHomeTasks(); if(typeof renderTasks==='function')renderTasks();
      });
    }
    if(shopHost){
      const items=read('shopping',[])||[];
      const order=items.map((x,i)=>i).sort((a,b)=>(items[a].done?1:0)-(items[b].done?1:0));
      shopHost.innerHTML=items.length?order.map(i=>{const x=items[i];return `<label class="item ${x.done?'done':''}" style="display:flex;align-items:flex-start;gap:6px"><input type="checkbox" data-home-shop="${i}" ${x.done?'checked':''}><span style="flex:1;text-decoration:${x.done?'line-through':'none'};opacity:${x.done?.55:1}">${escapeHtml(x.text)}</span></label>`}).join(''):'<div class="muted">살 물건이 없어요.</div>';
      shopHost.querySelectorAll('[data-home-shop]').forEach(box=>box.onchange=()=>{const list=read('shopping',[]),it=list[Number(box.dataset.homeShop)];if(!it)return;it.done=box.checked;save('shopping',list);if(typeof window.renderShop==='function')window.renderShop();else window.renderHomeTasks()});
    }
  };
  const oldRenderShop=window.renderShop;
  if(typeof oldRenderShop==='function')window.renderShop=function(){oldRenderShop.apply(this,arguments);window.renderHomeTasks();};
  const oldShow=window.show;
  if(typeof oldShow==='function'&&!window.__homeOverviewRefresh){window.__homeOverviewRefresh=true;window.show=function(tab){const result=oldShow.apply(this,arguments);if(tab==='home')window.renderHomeTasks();return result;};}
  window.renderHomeTasks();

  // Click the displayed month/year to choose either value directly.
  const label=$('monthLabel');
  if(label&&!label.dataset.pickerBound){
    label.dataset.pickerBound='1';
    label.addEventListener('click',()=>{
      if(label.querySelector('select'))return;
      const y=shownPageMonth.getFullYear(),m=shownPageMonth.getMonth();
      label.dataset.currentLabel=label.textContent;const holder=document.createElement('span');holder.className='calendar-month-picker';
      const years=Array.from({length:31},(_,i)=>y-15+i);
      holder.innerHTML=`<select aria-label="년도">${years.map(v=>`<option value="${v}" ${v===y?'selected':''}>${v}년</option>`).join('')}</select><select aria-label="월">${Array.from({length:12},(_,i)=>`<option value="${i}" ${i===m?'selected':''}>${i+1}월</option>`).join('')}</select><button type="button" class="btn" data-calendar-picker-apply>이동</button>`;
      label.textContent='';label.appendChild(holder);
      const selects=holder.querySelectorAll('select');
      const apply=()=>{shownPageMonth=new Date(Number(selects[0].value),Number(selects[1].value),1);renderMonthPage();};
      holder.querySelector('[data-calendar-picker-apply]').addEventListener('click',apply);
      selects[0].focus();
    });
  }


})();
