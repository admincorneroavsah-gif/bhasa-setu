// Change the version number (v2 → v3…) every time you replace the model or edit the app.
const C='bhasha-setu-v3',F=['./','index.html','manifest.json','icon-192.png','icon-512.png','lib/tf.min.js','lib/speech-commands.min.js','model/model.json','model/metadata.json','model/weights.bin'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(f=>c.add(f).catch(()=>{})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x))))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
