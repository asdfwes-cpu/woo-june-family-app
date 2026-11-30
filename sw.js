self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
/* 공유하기(사진·문자)로 들어온 내용을 잠깐 보관했다가 앱에서 캘린더 자동 추가로 열기 */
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
