/* Guarda la app en el teléfono para que abra sin internet. Con internet busca la versión nueva y la deja lista. */
const V='rutina-f01dbf174a',BASE=['./','./index.html','./manifest.webmanifest','./icono-180.png','./icono-512.png'];
const OPC=['./nube.js','./app.enc']; /* solo existen en la web final (nube y app cifrada) */ /* solo existe si la web usa la nube */
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(BASE.map(u=>new Request(u,{cache:'reload'}))).then(()=>Promise.all(OPC.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{})))))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('rutina-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(caches.open(V).then(async c=>(await c.match(r,{ignoreSearch:true}))||(r.mode==='navigate'&&await c.match('./index.html'))||fetch(r)))});
