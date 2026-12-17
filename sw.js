// Aucun cache de données privées ni de jetons Google.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{
  let p={};try{p=e.data?.json()||{};}catch{}
  e.waitUntil(self.registration.showNotification('Laura Beauty Pro',{
    body:p.body==='Tes notifications fonctionnent ♡'?p.body:'Nouvelle réservation ♡ Ouvre ton agenda pour les détails.',
    icon:new URL('pro-icon.png',self.registration.scope).href,
    tag:typeof p.tag==='string'?p.tag.slice(0,100):'lb-notice',
    data:{url:new URL('./',self.registration.scope).href}
  }));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil((async()=>{
    const url=new URL('./',self.registration.scope).href;
    const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true});
    const client=windows.find(c=>c.url===url||c.url===url+'index.html');
    if(client){await client.focus();return;}
    await self.clients.openWindow(url);
  })());
});
