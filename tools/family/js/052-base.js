
(()=>{
 const button=document.getElementById('familyClothesShortcut');
 const sync=()=>{const section=document.getElementById('clothes');if(button&&section)button.classList.toggle('is-active',!section.classList.contains('hidden'));};
 const prior=window.show;
 if(typeof prior==='function'&&!window.__clothesButterActive){window.__clothesButterActive=true;window.show=function(){const result=prior.apply(this,arguments);setTimeout(sync,0);return result;};}
 document.addEventListener('click',()=>setTimeout(sync,0),true);sync();
})();
