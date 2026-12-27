const C="skd-v3";
const INTI=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png"];
// cache:"reload" supaya versi baru tidak terisi salinan lama dari cache HTTP browser.
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(INTI.map(u=>new Request(u,{cache:"reload"})))));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
  const u=e.request.url,lokal=u.startsWith(self.location.origin),buka=e.request.mode==="navigate";
  if(!lokal&&!u.includes("fonts.g")&&!u.includes("/firebasejs/"))return;
  const simpanan=()=>caches.match(e.request).then(m=>m||(buka?caches.match("./index.html"):undefined));
  let salinan=null;
  const jaringan=fetch(e.request,lokal?{cache:"no-cache"}:undefined).then(r=>{if(r.ok)salinan=r.clone();return r});
  // Didaftarkan langsung supaya unduhan dan penyimpanan versi baru selesai walau halaman sudah dijawab dari salinan.
  e.waitUntil(jaringan.then(()=>salinan&&caches.open(C).then(c=>c.put(e.request,salinan))).catch(()=>{}));
  // Membuka aplikasi saat sinyal lemah: setelah 4 detik pakai salinan di perangkat, versi baru tetap diunduh di belakang.
  const lambat=buka?new Promise(ok=>setTimeout(ok,4000)).then(simpanan).then(m=>m||jaringan):null;
  e.respondWith((lambat?Promise.race([jaringan,lambat]):jaringan).catch(()=>simpanan().then(m=>m||Response.error())))});
