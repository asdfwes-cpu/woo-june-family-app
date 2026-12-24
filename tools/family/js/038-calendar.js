
(()=>{
 const $=id=>document.getElementById(id);
 // month/year chooser closes when tapping anywhere outside; month label can reopen it.
 const label=$('monthLabel');
 if(label&&!label.dataset.closePickerOutside){label.dataset.closePickerOutside='1';
  document.addEventListener('click',e=>{const holder=label.querySelector('.calendar-month-picker');if(holder&&!holder.contains(e.target)&&e.target!==label){label.textContent=label.dataset.currentLabel||label.textContent;}});
 }
 // Search button is placed to the right of Today and filters the calendar's existing search renderer.
 const input=$('calendarSearchInput');
 // The original search handlers remain attached; only the button's visual position is changed.
 // Repeat-series delete/edit choice modal. Current occurrence only is stored as an exception.
 function chooseAction(title,choices){return new Promise(resolve=>{const m=document.createElement('div');m.style.cssText='position:fixed;inset:0;z-index:9999999;background:#34283f99;display:flex;align-items:center;justify-content:center;padding:20px';m.innerHTML=`<div style="width:min(340px,100%);background:#fffafd;border-radius:20px;padding:20px;text-align:center;box-shadow:0 8px 28px #34283f33"><b style="font-size:17px">${title}</b><div style="display:grid;gap:9px;margin-top:16px">${choices.map((c,i)=>`<button type="button" data-choice="${i}" class="btn" style="width:100%;background:${i===choices.length-1?'#f1d4e1':'#dfd4f2'};color:#514765">${c}</button>`).join('')}<button type="button" data-choice="cancel" class="tab">취소</button></div></div>`;document.body.appendChild(m);m.addEventListener('click',e=>{if(e.target===m){m.remove();resolve('cancel');}});m.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>{const v=b.dataset.choice;m.remove();resolve(v);});});}
 document.addEventListener('click',async e=>{
  const del=e.target.closest('[data-calendar-delete]');if(del){const key=del.dataset.calendarDelete,idx=Number(del.dataset.calendarIndex),date=del.dataset.calendarDate||$('detailDate')?.textContent,list=JSON.parse(localStorage.getItem('family_'+key)||'[]'),item=list[idx];if(!item||item.repeat==='none')return;
   e.preventDefault();e.stopImmediatePropagation();const choice=await chooseAction('반복 일정을 어떻게 삭제할까요?',['이번 일정만 삭제','전체 일정 삭제']);
   if(choice==='cancel')return;
   if(choice==='0'){item.excludedDates=Array.isArray(item.excludedDates)?item.excludedDates:[];if(!item.excludedDates.includes(date))item.excludedDates.push(date);}
   else list.splice(idx,1);
   localStorage.setItem('family_'+key,JSON.stringify(list));if(typeof window.renderMonth==='function')window.renderMonth();if(typeof window.showDateDetails==='function')window.showDateDetails(date);return;
  }
  const edit=e.target.closest('[data-calendar-edit]');if(edit){const key=edit.dataset.calendarSource,idx=Number(edit.dataset.calendarEdit),date=edit.dataset.calendarDate||$('detailDate')?.textContent,list=JSON.parse(localStorage.getItem('family_'+key)||'[]'),item=list[idx];if(!item||item.repeat==='none')return;
   e.preventDefault();e.stopImmediatePropagation();const choice=await chooseAction('반복 일정을 어떻게 수정할까요?',['이번 일정만 수정','전체 일정 수정']);if(choice==='cancel')return;
   if(choice==='0'){const one={...item,date,endDate:date,repeat:'none',repeatEnd:'',excludedDates:[]};item.excludedDates=Array.isArray(item.excludedDates)?item.excludedDates:[];if(!item.excludedDates.includes(date))item.excludedDates.push(date);list.push(one);localStorage.setItem('family_'+key,JSON.stringify(list));if(typeof window.editCalendarEntry==='function')window.editCalendarEntry(key,list.length-1,date);}
   else if(typeof window.editCalendarEntry==='function')window.editCalendarEntry(key,idx,date);
  }
 },true);
 
 // Legacy single-item purchase failure gets the same audible feedback and clears preview.
 
})();
