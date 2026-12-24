
(()=>{
 const $=id=>document.getElementById(id);
 // Save the family profile directly before legacy handlers run. This guarantees
 // that a family name can be saved even if an unrelated render routine fails.
 const saveButton=$('profileSave');
 if(saveButton&&!saveButton.dataset.prioritySaveFix){
   saveButton.dataset.prioritySaveFix='1';
   saveButton.addEventListener('click',()=>{
     const val=id=>($(id)?.value||'').trim();
     const normalize=v=>{
       if(!v)return '';
       let x=String(v).trim().replace(/\s+/g,'');
       if(/^\d{8}$/.test(x))x=x.slice(0,4)+'-'+x.slice(4,6)+'-'+x.slice(6,8);
       x=x.replace(/년|월/g,'-').replace(/일/g,'').replace(/[./]/g,'-');
       const m=x.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);if(!m)return '';
       const y=+m[1],mo=+m[2],d=+m[3],dt=new Date(y,mo-1,d);
       return dt.getFullYear()===y&&dt.getMonth()===mo-1&&dt.getDate()===d
         ?`${y}-${String(mo).padStart(2,'0')}-${String(d).padStart(2,'0')}`:'';
     };
     const raw=[val('profileMarriageDate'),val('profileFirstDob'),val('profileSecondDob')];
     const dates=raw.map(normalize);
     if(raw.some((v,i)=>v&&!dates[i])){
       // Let the original validation display its existing message.
       return;
     }
     let profile={};
     try{profile=JSON.parse(localStorage.getItem('family_profileSettings')||'{}')||{}}catch(_){}
     Object.assign(profile,{
       familyName:val('profileFamilyName')||'우리',
       marriageDate:dates[0],
       firstName:val('profileFirstName')||'첫째',firstDob:dates[1],
       secondName:val('profileSecondName')||'둘째',secondDob:dates[2]
     });
     try{
       localStorage.setItem('family_profileSettings',JSON.stringify(profile));
       const check=JSON.parse(localStorage.getItem('family_profileSettings')||'{}');
       if(check.familyName!==profile.familyName)throw new Error('저장 확인 실패');
     }catch(e){alert('가족 이름을 저장하지 못했어요. 브라우저 저장 공간을 확인해 주세요.');return;}
      try{Object.assign(familyProfile,{familyName:profile.familyName});renderFamilyNameLabels();}catch(_){}
   },true);
 }
 // Make cancel use the same button base shape as save.
 const cancel=$('cancelCalendarEntry');if(cancel){cancel.classList.remove('tab');cancel.classList.add('btn');}
 // Keep shared/private selector compact beside the event/anniversary selector.
 const form=$('calendarEntryForm'),heading=form?.querySelector('.calendar-entry-heading');
 const visibility=$('calendarVisibility');
 if(heading&&visibility){
   if(visibility.parentElement!==heading)heading.appendChild(visibility);
   visibility.style.width='126px';visibility.style.maxWidth='126px';
   visibility.style.flex='0 1 126px';visibility.style.margin='0';
 }
})();
