const CORE="saat-core-v146",IMG="saat-img-v1";
const FILES=["./","index.html","jafr.html","jafr_rd.js?v=2","rati.html","hisab.html","aamaal.html","talash.html","talash.json","gh.json","rj.json","chap.json","stars.json","data.json","ramooz.html","aamil.html","aamil.js?v=9","kutub.js?v=2","milap.html","basat.js?v=1","qawaid.html","qawaid.js?v=4","qawaid.js?v=6","qawaid.js?v=7","shams.html","shams.js?v=3","aamil_chals.js?v=2","ramooz_auto.js?v=13","ramooz_auto2.js?v=5","ramooz_auto3.js?v=16","ramooz_auto.js?v=14","ramooz_auto3.js?v=18","ramooz_amal.js?v=1","asman.html","library.html","lib/pdf.min.js","lib/pdf.worker.min.js","lib/fonts/noto-nastaliq-urdu-arabic-400-normal.woff2","lib/fonts/noto-nastaliq-urdu-arabic-700-normal.woff2","lib/fonts/noto-nastaliq-urdu-latin-400-normal.woff2","sky.js","lunar.js","book.js","kam.js?v=33","ghayat.js?v=2","tabi.js?v=2","ghmoon.js?v=2","ghayat.html","gh.json","astronomy.min.js","data.json","stars.json","chap.json","rj.json","manifest.json","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CORE).then(c=>Promise.all(FILES.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("saat-core")&&k!==CORE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=="GET"||u.origin!==location.origin)return;
  if((u.pathname.includes("/i/")||u.pathname.includes("/q/")||u.pathname.includes("/r/")||u.pathname.includes("/g/")||u.pathname.includes("/j/")||u.pathname.includes("/rd/")||u.pathname.includes("/gsrc/"))){
    e.respondWith(caches.open(IMG).then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(n=>{if(n.ok)c.put(e.request,n.clone());return n}))));
    return;
  }
  // network first for app files so updates arrive, fall back to cache offline
  e.respondWith(fetch(e.request,{cache:"no-cache"}).then(n=>{const cp=n.clone();caches.open(CORE).then(c=>c.put(e.request,cp));return n}).catch(()=>caches.match(e.request)));
});
