
(()=>{
 const $=id=>document.getElementById(id);
 // Closing the add form releases the fixed background scroll lock.
 
 
 // Put memo before location, preserving both labels and their inputs.
 const extra=document.querySelector('.calendar-extra-fields');if(extra){const labels=[...extra.querySelectorAll('label')],memoLabel=labels.find(x=>x.textContent.includes('메모')),locLabel=labels.find(x=>x.textContent.includes('위치'));const memo=$('calendarEntryMemo'),loc=$('calendarEntryLocation');if(memoLabel&&memo&&locLabel&&loc){extra.insertBefore(memoLabel,locLabel);extra.insertBefore(memo,locLabel);extra.insertBefore(locLabel,extra.querySelector('textarea')||null);extra.appendChild(loc);}}
})();
