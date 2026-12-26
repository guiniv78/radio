self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('push',function(e){e.waitUntil(self.registration.showNotification('Clima',{body:'Hay una actualización',icon:'icono.png',tag:'clima',renotify:true}))});
self.addEventListener('notificationclick',function(e){e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(function(c){return c.length?c[0].focus():self.clients.openWindow('./')}))});
