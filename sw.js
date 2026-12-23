// شغّال أونلاين دايمًا: الصفحة بتتجاب من النت كل مرة عشان أي تحديث يوصل على طول
self.addEventListener('install',function(e){ self.skipWaiting() });
self.addEventListener('activate',function(e){ e.waitUntil(self.clients.claim()) });
self.addEventListener('fetch',function(e){ if(e.request.method!=='GET') return; e.respondWith(fetch(e.request).catch(function(){ return caches.match(e.request) })) });
