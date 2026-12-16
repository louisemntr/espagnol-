const C="es-v2",F=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!=="cfg").map(x=>caches.delete(x))))));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)))});
self.addEventListener("periodicsync",e=>{if(e.tag==="daily")e.waitUntil((async()=>{const c=await caches.open("cfg"),r=await c.match("cfg");if(!r)return;const s=await r.json(),n=new Date(),d=n.getFullYear()+"-"+String(n.getMonth()+1).padStart(2,"0")+"-"+String(n.getDate()).padStart(2,"0"),[h,m]=s.t.split(":");if(s.on&&s.last!==d&&n.getHours()*60+n.getMinutes()>=h*60+ +m)await self.registration.showNotification("¡Hora de español! 🇪🇸",{body:"Ta série du jour t’attend.",icon:"icon-192.png",tag:"daily"})})())});
self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(clients.openWindow("./"))});
