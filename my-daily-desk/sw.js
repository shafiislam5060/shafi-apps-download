const prefix='shafi-my-daily-desk-', key=prefix+'c9eb4186995c', files=["./assets/hind-siliguri-bengali-400-normal-BUWZrY4C.woff2", "./assets/hind-siliguri-bengali-700-normal-NfPGKwiW.woff2", "./assets/hind-siliguri-extra-400-normal-DPBd7XDL.woff2", "./assets/hind-siliguri-extra-700-normal-CxusH_m0.woff2", "./assets/hind-siliguri-latin-400-normal-bVCnu5P1.woff2", "./assets/hind-siliguri-latin-700-normal-BEMyfGy1.woff2", "./assets/hind-siliguri-latin-ext-400-normal-CaEfs2kL.woff2", "./assets/hind-siliguri-latin-ext-700-normal-B5T0-9OK.woff2", "./assets/index-CiU8hFfc.js", "./assets/index-Ha5-eu-q.css", "./assets/plus-jakarta-sans-extra-400-normal-BWAhHcMY.woff2", "./assets/plus-jakarta-sans-extra-700-normal-D72oW901.woff2", "./assets/plus-jakarta-sans-latin-400-normal-DltAH6JV.woff2", "./assets/plus-jakarta-sans-latin-700-normal-cFkvzEPX.woff2", "./assets/plus-jakarta-sans-latin-ext-400-normal-UWX74Htj.woff2", "./assets/plus-jakarta-sans-latin-ext-700-normal-D0bh06zV.woff2", "./icon-180.png", "./icon-192.png", "./icon-512.png", "./index.html", "./iphone.js", "./manifest.webmanifest"];
const urls=new Set(files.map(f=>new URL(f,self.registration.scope).href));
self.oninstall=e=>e.waitUntil((async()=>{
const c=await caches.open(key);
for(let i=0;i<files.length;i+=8)await c.addAll(files.slice(i,i+8).map(f=>new Request(f,{cache:'reload'})));
})());
self.onactivate=e=>e.waitUntil((async()=>{
for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==key)await caches.delete(k);
await clients.claim();
})());
self.onmessage=e=>{if(e.data==='status')e.waitUntil((async()=>{const c=await caches.open(key);const set=new Set((await c.keys()).map(r=>r.url));e.ports[0].postMessage([...urls].every(u=>set.has(u)))})())};
self.onfetch=e=>{
const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
u.search='';if(u.href===self.registration.scope)u.pathname+='index.html';
if(urls.has(u.href))e.respondWith(caches.open(key).then(c=>c.match(u.href)).then(r=>r||fetch(e.request)));
};
