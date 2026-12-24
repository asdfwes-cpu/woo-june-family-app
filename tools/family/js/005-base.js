
window.famMNav=function(host,ym,onChange){if(!host)return;const [y,m]=ym.split('-').map(Number);host.className='fam-mnav';
 host.innerHTML='<button type="button" class="fam-mb" data-d="-1" aria-label="이전 달">‹</button><span class="fam-month">'+y+'년 '+m+'월</span><button type="button" class="fam-mb" data-d="1" aria-label="다음 달">›</button>';
 host.onclick=function(e){const b=e.target.closest('[data-d]');if(!b)return;const n=new Date(y,m-1+Number(b.dataset.d),1);onChange(n.getFullYear()+'-'+String(n.getMonth()+1).padStart(2,'0'))}};
window.famNowYM=function(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')};
window.famMoveMonth=function(d,ym){const [y,m]=ym.split('-').map(Number),last=new Date(y,m,0).getDate();return ym+'-'+String(Math.min(Number(d.slice(8,10))||1,last)).padStart(2,'0')};
