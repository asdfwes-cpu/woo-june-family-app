(function(){var h=document.documentElement;h.classList.add('fam-boot');var done=function(){h.classList.remove('fam-boot')};document.addEventListener('DOMContentLoaded',done);setTimeout(done,6000);
/* 브라우저 기본 알림창(woojun-family.web.app 내용:) 대신 앱 테마 알림 */
var q=[];window.alert=function(m){q.push(String(m==null?'':m));if(q.length===1)show()};
function show(){if(!document.body){document.addEventListener('DOMContentLoaded',show,{once:true});return}
 var w=document.createElement('div');w.className='fam-alert';w.setAttribute('role','alertdialog');
 w.innerHTML='<div class="fam-alert-card"><div class="fam-alert-msg"><i>💜</i><span></span></div><div class="fam-alert-act"><button type="button">확인</button></div></div>';
 w.querySelector('span').textContent=q[0];document.body.appendChild(w);var b=w.querySelector('button');setTimeout(function(){try{b.focus()}catch(e){}},30);
 var close=function(){w.remove();q.shift();if(q.length)show()};b.onclick=close;w.onclick=function(e){if(e.target===w)close()};}
/* 브라우저 기본 확인 창 대신 테마 확인 창: 처음엔 창을 띄우고 멈췄다가, ‘확인’을 누르면 같은 곳을 한 번 더 눌러 그대로 이어서 실행 */
var ok=null,tg=null;document.addEventListener('click',function(e){if(!ok)tg=e.target},true);
window.confirm=function(m){m=String(m==null?'':m);if(ok===m){ok=null;return true}var t=tg;
 var del=/삭제|지울|지워|뺄까/.test(m),parts=m.split('\n'),w=document.createElement('div');w.className='fam-alert';w.setAttribute('role','alertdialog');
 w.innerHTML='<div class="fam-alert-card"><div class="fam-alert-msg"><i>💜</i><span></span></div><div class="fam-alert-act" style="gap:8px"><button type="button" data-n style="background:#f3edfb">취소</button><button type="button" data-y>'+(del?(/지울|지워/.test(m)?'지우기':/뺄까/.test(m)?'빼기':'삭제'):'확인')+'</button></div></div>';
 w.querySelector('span').textContent=m;document.body.appendChild(w);
 w.onclick=function(e){var y=e.target.closest&&e.target.closest('[data-y]');if(e.target===w||(e.target.closest&&e.target.closest('[data-n]'))){w.remove();return}if(y){w.remove();if(t&&t.isConnected){ok=m;t.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true}));ok=null}}};
 return false};
})();