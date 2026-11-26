// הכתובת הזו כבר לא בשימוש (26.11). מוחק את עצמו, כדי שהטלפון לא יציג דף ישן מהזיכרון.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.map(x=>caches.delete(x)))).then(()=>self.registration.unregister()))});
