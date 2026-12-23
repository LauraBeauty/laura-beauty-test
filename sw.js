// Aucun cache de données privées ni de jetons Google.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{
  let p={};try{p=e.data?.json()||{};}catch{}
  const referral=p.kind==='referral'||p.body==='Nouvelle inscription parrainée ♡ Ouvre Fidélité pour les détails.';
  e.waitUntil(self.registration.showNotification('Laura Beauty Pro',{
    body:referral?'Nouvelle inscription parrainée ♡ Ouvre Fidélité pour les détails.':['Tes notifications fonctionnent ♡','Rendez-vous annulé ♡ Ouvre ton agenda pour les détails.'].includes(p.body)?p.body:'Nouvelle réservation ♡ Ouvre ton agenda pour les détails.',
    icon:new URL('pro-icon.png',self.registration.scope).href,
    tag:typeof p.tag==='string'?p.tag.slice(0,100):'lb-notice',
    data:{referral,url:new URL('./',self.registration.scope).href}
  }));
});
self.addEventListener('notificationclick',e=>{
  const referral=e.notification.data?.referral===true;
  e.notification.close();
  e.waitUntil((async()=>{
    const base=new URL('./',self.registration.scope);
    const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true});
    const client=windows.find(c=>{
      const u=new URL(c.url);
      return u.origin===base.origin&&(u.pathname===base.pathname||u.pathname===base.pathname+'index.html');
    });
    if(client){await client.focus();client.postMessage({type:referral?'LB_OPEN_REFERRALS':'LB_OPEN_AGENDA'});return;}
    base.searchParams.set('ouvrir',referral?'parrainages':'agenda');
    await self.clients.openWindow(base.href);
  })());
});
