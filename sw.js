self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
/* 공유하기(사진·문자)로 들어온 내용을 잠깐 보관했다가 앱에서 캘린더 자동 추가로 열기 */
/* 앱 화면(index.html) 빨리 열기: 인터넷이 느리면(3초) 지난번에 받아 둔 화면을 먼저 보여 주고, 새 버전은 뒤에서 받아 둠 */
const SHELL='fam-shell-v1';
self.addEventListener('fetch',e=>{
  const r=e.request,uu=new URL(r.url);
  if(r.method==='GET'&&r.mode==='navigate'&&uu.origin===self.location.origin&&(uu.pathname==='/'||uu.pathname==='/index.html')){
    e.respondWith((async()=>{
      const c=await caches.open(SHELL);
      const net=fetch(r).then(res=>{if(res&&res.ok&&(res.headers.get('content-type')||'').includes('text/html'))c.put('/',res.clone());return res});
      e.waitUntil(net.catch(()=>{}));
      const old=await c.match('/');
      if(!old)return net;
      return Promise.race([net.catch(()=>old),new Promise(ok=>setTimeout(()=>ok(old),3000))]);
    })());
    return;
  }
});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method==='POST'&&u.pathname==='/share-target'){
    e.respondWith((async()=>{
      try{
        const f=await e.request.formData(),c=await caches.open('fam-share');
        const meta={title:f.get('title')||'',text:f.get('text')||'',url:f.get('url')||''};
        await c.put('/__share/meta',new Response(JSON.stringify(meta),{headers:{'Content-Type':'application/json'}}));
        const file=f.get('image');
        if(file&&file.size)await c.put('/__share/file',new Response(file,{headers:{'Content-Type':file.type||'image/png'}}));
        else await c.delete('/__share/file');
      }catch(err){}
      return Response.redirect('/?share=1',303);
    })());
  }
});

/* ===== 앱 꺼져도 알람 (서버 푸시) ===== */
self.addEventListener('push',e=>{
  let d={};
  try{const j=e.data?e.data.json():{};d=j.data||j.notification||j}catch(x){}
  const title=d.title||'우리가족AI비서';
  /* 내가(같은 역할·같은 계정) 다른 기기에서 올린 일정 알림은 내 폰에 띄우지 않음 */
  const mine=()=>caches.open('fam-me').then(c=>c.match('/__me')).then(r=>r?r.json():{}).catch(()=>({}));
  e.waitUntil(Promise.all([self.clients.matchAll({type:'window',includeUncontrolled:true}),mine()]).then(([cs,me])=>{
    if(cs.some(c=>c.visibilityState==='visible'))return; // 앱 화면이 켜져 있으면 앱이 직접 울림
    if(me&&((me.uid&&d.uid&&d.uid===me.uid)||(me.role&&d.role&&d.role===me.role)))return;
    if(me&&me.role){const t=(title+' '+(d.body||'')).replace(/\s+/g,' ');const R=me.role.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');if(new RegExp('(^|\\s|\\[)'+R+'(가|이|님이|님|께서)?\\s*[^ ]*\\s*(일정|기록|등록|추가|수정|바꿨|지웠|올렸|적었)').test(t)&&!/약|알람|복용|투약/.test(t))return}
    return self.registration.showNotification(title,{
      body:d.body||'',tag:d.tag||undefined,renotify:!!d.tag,
      icon:'/icon-192.png',badge:'/icon-192.png',
      vibrate:[300,150,300,150,300],requireInteraction:true,
      data:{url:d.url||'/'}
    });
  }));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  const url=(e.notification.data&&e.notification.data.url)||'/';
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{
    for(const c of cs)if('focus' in c)return c.focus();
    return self.clients.openWindow(url);
  }));
});
