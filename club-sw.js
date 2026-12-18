// Portée dédiée à booking.html ; aucun cache ni jeton privé.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{
  // Le contenu est volontairement générique, même si le serveur change.
  e.waitUntil(self.registration.showNotification('Laura Beauty Club',{
    body:'Petit rappel ♡ Un rendez-vous approche. Consulte ton espace Beauty Club.',
    icon:new URL('club-icon.png',self.registration.scope).href,
    tag:'lb-club-reminder'
  }));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil((async()=>{
    const base=new URL(self.registration.scope);
    const windows=await self.clients.matchAll({type:'window',includeUncontrolled:false});
    const client=windows.find(c=>{const u=new URL(c.url);return u.origin===base.origin&&u.pathname===base.pathname;});
    if(client){await client.focus();return;}
    await self.clients.openWindow(base.href);
  })());
});
