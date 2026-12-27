// Uji situs sebagai aplikasi terpasang (PWA). Memakai hasil scripts/build-pages.sh yang disajikan di subpath /persiapan-cpns/.
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');
const DIR=process.argv[2],PRE='/persiapan-cpns/';
const TIPE={'.html':'text/html','.js':'text/javascript','.png':'image/png','.webmanifest':'application/manifest+json'};
const res=[];const ok=(n,c,i='')=>res.push((c?'LULUS ':'GAGAL ')+n+(i?' — '+i:''));
let tunda=0,sisip=''; // tunda jawaban (ms) dan isi tambahan untuk meniru versi baru
let gantung=false; // true = server tidak pernah menjawab (sinyal lemah)
const srv=http.createServer((q,r)=>{if(gantung)return;
  const u=new URL(q.url,'http://x').pathname;if(!u.startsWith(PRE)){r.writeHead(404);return r.end()}
  const f=path.join(DIR,u.slice(PRE.length)||'index.html');
  if(!fs.existsSync(f)){r.writeHead(404);return r.end()}
  setTimeout(()=>{r.writeHead(200,{'content-type':TIPE[path.extname(f)]||'text/plain'});r.end(f.endsWith('index.html')?fs.readFileSync(f,'utf8')+sisip:fs.readFileSync(f))},tunda)});
(async()=>{await new Promise(k=>srv.listen(0,'127.0.0.1',k));
const U=`http://localhost:${srv.address().port}${PRE}`;
const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1366,height:768}});
await ctx.route(u=>u.hostname!=='localhost',r=>r.abort());
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(U+'?tamu');await p.waitForTimeout(300);
const cdp=await ctx.newCDPSession(p);
const m=await cdp.send('Page.getAppManifest');const man=JSON.parse(m.data);
ok('P manifest terbaca tanpa error',m.errors.length===0,JSON.stringify(m.errors));
ok('P id aplikasi sama dengan alamat situs live',man.id===PRE&&new URL(man.start_url,U).pathname===PRE);
const ie=(await cdp.send('Page.getInstallabilityErrors')).installabilityErrors.map(e=>e.errorId).filter(e=>e!=='in-incognito');
ok('P memenuhi syarat pemasangan Chrome/Edge',ie.length===0,ie.join(','));
for(const s of man.shortcuts){await p.goto(U+'?tamu#beranda');await p.goto(U+'?tamu'+new URL(s.url,U).hash);await p.waitForTimeout(150);
  ok('P pintasan '+s.name+' membuka halamannya',await p.evaluate(()=>!document.querySelector('.dash .focus')&&document.getElementById('app').innerText.length>100))}
// tombol pasang (event browser ditiru)
await p.goto(U+'?tamu#beranda');await p.waitForTimeout(150);
ok('P tanpa tawaran browser, ajakan pasang tidak muncul',await p.locator('[data-pasang]').count()===0);
const tawar=()=>p.evaluate(()=>{window.__n=window.__n||0;const e=new Event('beforeinstallprompt',{cancelable:true});e.prompt=async()=>{window.__n++};dispatchEvent(e)});
await tawar();ok('P ajakan pasang muncul di Beranda',await p.locator('#pasangB [data-pasang]').isVisible());
if(process.env.SHOT)await p.screenshot({path:process.env.SHOT+'/beranda.png'});
await p.click('#pasangB [data-pasang]');await p.waitForTimeout(100);
ok('P klik Pasang membuka dialog browser sekali',await p.evaluate(()=>window.__n)===1&&await p.locator('[data-pasang]').count()===0);
await tawar();await p.click('[data-pasang-tutup]');
ok('P Nanti menutup ajakan',await p.locator('#pasangB [data-pasang]').count()===0);
await p.goto(U+'?tamu#pengaturan');await p.waitForTimeout(150);
ok('P Pengaturan tetap menyediakan tombol dan panduan',await p.locator('#pasangS [data-pasang]').isVisible()&&(await p.locator('#pasangS').textContent()).includes('Windows, Edge'));
if(process.env.SHOT){await p.click('#pasangS summary');await p.screenshot({path:process.env.SHOT+'/pengaturan.png'});await p.setViewportSize({width:360,height:740});await p.screenshot({path:process.env.SHOT+'/hp-pengaturan.png'});await p.evaluate(()=>{localStorage.removeItem('skd-pasang-tutup');location.hash='#beranda'});await p.waitForTimeout(400);await p.screenshot({path:process.env.SHOT+'/hp-beranda.png'})}
// service worker: di situs live didaftarkan otomatis lewat https
await p.evaluate(async()=>{await navigator.serviceWorker.register('sw.js');await navigator.serviceWorker.ready});
await p.waitForFunction(()=>!!navigator.serviceWorker.controller);
await ctx.setOffline(true);await p.goto(U+'?tamu#tryout');await p.evaluate(()=>{window.__lama=1});await p.reload();await p.waitForTimeout(200);
ok('P terbuka tanpa internet (dokumen dimuat ulang)',await p.evaluate(()=>!window.__lama)&&(await p.locator('#app').innerText()).includes('Tryout'));
await ctx.setOffline(false);gantung=true;const t=Date.now();await p.goto(U+'?tamu#materi-twk',{waitUntil:'commit'});await p.reload({waitUntil:'domcontentloaded'});
ok('P terbuka dari salinan saat server tidak menjawab',(await p.locator('#app').innerText()).includes('TWK')&&Date.now()-t<15000,(Date.now()-t)+' ms');
gantung=false;tunda=6000;sisip='<!--versi-baru-->';await p.reload({waitUntil:'domcontentloaded'});
const dariSalinan=!(await p.content()).includes('versi-baru');tunda=0;await p.waitForTimeout(3500);
ok('P jawaban server yang terlambat tetap disimpan untuk pembukaan berikutnya',dariSalinan&&await p.evaluate(async()=>{const m=await caches.match(location.href.split('#')[0]);return !!m&&(await m.text()).includes('versi-baru')}));
ok('P tidak ada error JavaScript',errs.length===0,errs.join('|'));
console.log(res.join('\n'));await b.close();srv.closeAllConnections();srv.close();process.exit(res.some(x=>x.startsWith('GAGAL'))?1:0);
})().catch(e=>{console.log(res.join('\n'));console.log('GAGAL aplikasi.js: '+e.message);process.exit(1)});
