// Uji aksesibilitas & tata letak dari temuan QA Phase 4 (MJ1, MJ2, m1–m6). Mode tamu, tanpa Firebase.
const {chromium}=require('playwright');
const U='http://127.0.0.1:8765/index.html';
const res=[];const ok=(n,c,i='')=>res.push((c?'LULUS ':'GAGAL ')+n+(i?' — '+i:''));
const act=p=>p.evaluate(()=>{const a=document.activeElement;return a?(a.id||a.dataset.o||a.dataset.j||a.className||a.tagName):''});
const inDlg=(p,id)=>p.evaluate(id=>document.getElementById(id).contains(document.activeElement),id);
// kontras WCAG antara warna teks dan latar terdekat yang tidak transparan
const contrast=(p,sel)=>p.evaluate(sel=>{const e=document.querySelector(sel);if(!e)return null;
  const rgb=c=>{const m=c.match(/[\d.]+/g).map(Number);return m};
  const L=([r,g,b])=>{const f=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return .2126*f(r)+.7152*f(g)+.0722*f(b)};
  let bg=null,n=e;while(n&&!bg){const c=getComputedStyle(n).backgroundColor;const v=rgb(c);if(v.length<4||v[3]>0.9)bg=v;else n=n.parentElement}
  const fg=rgb(getComputedStyle(e).color);const a=L(fg),b=L(bg||[255,255,255]);return Math.round((Math.max(a,b)+.05)/(Math.min(a,b)+.05)*100)/100},sel);
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844}});const p=await ctx.newPage();
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-14T09:00:00+07:00')});
// MJ1: dialog akhiri tryout & lembar daftar soal
await p.goto(U+'?tamu#to-kilat-1');await p.waitForTimeout(200);await p.click('#startTO');await p.waitForTimeout(150);
await p.focus('#gridBtn');await p.keyboard.press('Enter');await p.waitForTimeout(100);
ok('MJ1 lembar Daftar soal: role=dialog + aria-modal',await p.evaluate(()=>{const s=document.getElementById('sheet');return s.getAttribute('role')==='dialog'&&s.getAttribute('aria-modal')==='true'}));
ok('MJ1 lembar Daftar soal: fokus masuk ke dalam lembar',await inDlg(p,'sheet'),await act(p));
ok('MJ1 halaman belakang tidak bisa disentuh (inert) & scroll terkunci',await p.evaluate(()=>document.querySelector('.qbar').closest('[inert]')!==null&&document.documentElement.classList.contains('lock')));
for(let i=0;i<40;i++)await p.keyboard.press('Tab');ok('MJ1 Tab tidak keluar dari lembar',await inDlg(p,'sheet'),await act(p));
for(let i=0;i<5;i++)await p.keyboard.press('Shift+Tab');ok('MJ1 Shift+Tab tidak keluar dari lembar',await inDlg(p,'sheet'),await act(p));
await p.keyboard.press('Escape');await p.waitForTimeout(80);
ok('MJ1 Escape menutup lembar',await p.locator('#sheet').isHidden());
ok('MJ1 fokus kembali ke tombol pemanggil',await act(p)==='gridBtn',await act(p));
ok('MJ1 setelah ditutup, halaman tidak inert lagi',await p.evaluate(()=>!document.querySelector('[inert]')&&!document.documentElement.classList.contains('lock')));
await p.click('#gridBtn');await p.click('#endBtn');await p.waitForTimeout(80);
ok('MJ1 dialog Akhiri tryout: fokus di tombol "Kembali"',await act(p)==='cNo',await act(p));
for(let i=0;i<7;i++)await p.keyboard.press('Tab');ok('MJ1 Tab berputar di dalam dialog Akhiri tryout',await inDlg(p,'confirm'),await act(p));
await p.keyboard.press('Escape');await p.waitForTimeout(80);
ok('MJ1 Escape menutup dialog Akhiri tryout, tryout tetap berjalan',await p.locator('#confirm').isHidden()&&await p.evaluate(()=>!window.__T.P.to['kilat-1'].end));
ok('MJ1 fokus kembali ke tombol Daftar soal setelah dialog ditutup',await act(p)==='gridBtn',await act(p));
// klik latar
await p.click('#gridBtn');await p.mouse.click(195,20);await p.waitForTimeout(80);ok('MJ1 klik latar gelap menutup lembar',await p.locator('#sheet').isHidden());
// MJ2: fokus setelah memilih jawaban & pindah soal
await p.focus('[data-o="2"]');await p.keyboard.press('Space');await p.waitForTimeout(80);
ok('MJ2 tryout: fokus tetap di opsi yang dipilih',await act(p)==='2',await act(p));
await p.focus('#next');await p.keyboard.press('Enter');await p.waitForTimeout(80);
ok('MJ2 tryout: fokus tetap di tombol Berikutnya setelah pindah soal',await act(p)==='next',await act(p));
ok('MJ2 perpindahan soal diumumkan sekali lewat aria-live',await p.waitForFunction(()=>document.getElementById('live').textContent==='Soal 2 dari 30',null,{timeout:1000}).then(()=>true).catch(()=>false));
await p.click('#gridBtn');await p.focus('#sheet [data-j="9"]');await p.keyboard.press('Enter');await p.waitForTimeout(80);
ok('MJ2 pilih nomor dari lembar: fokus ke nomor soal baru',await p.evaluate(()=>document.activeElement.classList.contains('qmeta')&&document.activeElement.textContent.includes('Soal 10 / 30')));
const sid=await p.evaluate(()=>window.__T.SETS.twk[0].id);
await p.goto(U+'?tamu#soal-'+sid);await p.waitForTimeout(150);await p.focus('[data-o="1"]');await p.keyboard.press('Enter');await p.waitForTimeout(80);
ok('MJ2 latihan: fokus tetap di opsi yang dipilih (opsi terkunci lewat aria-disabled)',await act(p)==='1'&&await p.evaluate(()=>document.activeElement.getAttribute('aria-disabled')==='true'),await act(p));
const before=await p.evaluate(id=>JSON.stringify(window.__T.P.ans[id]),sid);await p.keyboard.press('Enter');await p.waitForTimeout(50);
ok('MJ2 latihan: opsi yang sudah terkunci tidak bisa mengganti jawaban',await p.evaluate(id=>JSON.stringify(window.__T.P.ans[id]),sid)===before);
await p.goto(U+'?tamu#beranda');await p.waitForTimeout(150);await p.focus('#nav [data-n="tryout"]');await p.keyboard.press('Enter');await p.waitForTimeout(150);
ok('MJ2 pindah halaman: fokus ke judul halaman baru',await p.evaluate(()=>document.activeElement.tagName==='H1'&&document.activeElement.textContent==='Tryout'));
await p.goto('about:blank');await p.goto(U+'?tamu#beranda');await p.waitForTimeout(150);
ok('MJ2 saat web pertama dibuka fokus tidak dipindah paksa',await p.evaluate(()=>document.activeElement===document.body));
await p.keyboard.press('Tab');ok('i6 tautan "Langsung ke konten" muncul di Tab pertama',await act(p)==='skip');
await p.keyboard.press('Enter');await p.waitForTimeout(80);ok('i6 tautan lewati memindahkan fokus ke konten tanpa mengganti halaman',await p.evaluate(()=>location.hash==='#beranda'&&document.activeElement.tagName==='H1'));
// editor kartu Update
await p.goto(U+'?tamu#pengaturan');await p.waitForTimeout(150);await p.focus('#addCard');await p.keyboard.press('Enter');await p.waitForTimeout(80);
ok('MJ1 editor kartu: fokus ke isian pertama',await act(p)==='eTag');
await p.keyboard.press('Escape');await p.waitForTimeout(80);ok('MJ1 editor kartu: Escape menutup dan fokus kembali',await p.locator('#ed').isHidden()&&await act(p)==='addCard',await act(p));
// m1: capaian TKP
await p.evaluate(()=>localStorage.clear());await p.goto('about:blank');await p.goto(U+'?tamu#beranda');await p.waitForTimeout(150);
const tk=await p.evaluate(()=>window.__T.SETS.tkp[0]);
await p.goto(U+'?tamu#soal-'+tk.id);await p.waitForTimeout(150);await p.click(`[data-o="${tk.qs[0].sc.indexOf(4)}"]`);
await p.goto(U+'?tamu#statistik');await p.waitForTimeout(150);let t=await p.locator('#app').innerText();
ok('m1 Statistik: TKP skor 4 = capaian 80%, bukan salah',/80%\s*capaian/.test(t)&&/skor 4\/5/.test(t),t.match(/TKP · [^\n]+\n[^\n]+/)?.[0]);
await p.goto(U+'?tamu#beranda');await p.waitForTimeout(150);t=await p.locator('#app').innerText();
ok('m1 Beranda: capaian latihan 80% dan kartu TKP capaian 80% (konsisten)',/80%\s*capaian latihan/.test(t)&&/capaian 80%/.test(t));
// m3
await p.goto(U+'?tamu#materi-twk');await p.waitForTimeout(150);
ok('m3 tombol TWK/TIU/TKP: grup tombol + aria-pressed (tanpa role=tablist)',await p.evaluate(()=>{const g=document.querySelector('.seg');return g.getAttribute('role')==='group'&&!document.querySelector('[role=tablist]')&&[...g.querySelectorAll('button')].some(x=>x.getAttribute('aria-pressed')==='true')}));
// m2 & m6
await p.goto(U+'?tamu#to-kilat-1');await p.goto(U+'?tamu#beranda');await p.waitForTimeout(150);
for(const [n,sel] of [['label "Tryout sedang berjalan"','.cont small'],['label "HARI"','.alert .cd small']]){const c=await contrast(p,sel);ok(`m2 kontras ${n} ≥ 4,5:1`,c>=4.5,String(c))}
ok('m6 label HARI ≥ 11 px dan kotak hitung mundur tetap 52 px',await p.evaluate(()=>parseFloat(getComputedStyle(document.querySelector('.alert .cd small')).fontSize)>=11&&document.querySelector('.alert .cd').getBoundingClientRect().height===52));
for(const sch of ['light','dark']){await p.emulateMedia({colorScheme:sch});await p.goto(U+'?tamu#update');await p.waitForTimeout(150);
 const cs=await p.evaluate(()=>[...document.querySelectorAll('.pg span')].length);const vals=[];for(let i=1;i<=cs;i++)vals.push(await contrast(p,`.pg div:nth-child(${i}) span`));
 ok(`m2 kontras angka TWK/TIU/TKP kartu Update (${sch}) ≥ 4,5:1`,vals.length===3&&vals.every(v=>v>=4.5),vals.join(', '))}
await p.emulateMedia({colorScheme:'light'});
// m4: tinggi layar < 500 px
await p.setViewportSize({width:683,height:384});await p.goto('about:blank');await p.goto(U+'?tamu#to-kilat-1');await p.waitForTimeout(200);if(await p.locator('#startTO').count()){await p.click('#startTO');await p.waitForTimeout(150)}
const m4=await p.evaluate(()=>{const top=document.querySelector('.qbar').getBoundingClientRect().height,dock=document.querySelector('.dock').getBoundingClientRect().height;return {top:Math.round(top),dock:Math.round(dock),timer:!!document.getElementById('timer').offsetParent,prog:!!document.querySelector('.qprog .bar').offsetParent,set:!!document.getElementById('fsBtn').offsetParent}});
ok('m4 layar 683×384: bilah atas + bawah ≤ 40% tinggi, timer/progres/tombol Aa tetap tampil',m4.top+m4.dock<=384*.4&&m4.timer&&m4.prog&&m4.set,JSON.stringify(m4));
await p.evaluate(()=>scrollTo(0,1e5));await p.waitForTimeout(80);
ok('m4 tombol bawah tidak menutupi soal/opsi terakhir',await p.evaluate(()=>{const o=[...document.querySelectorAll('.qmain .mut')].pop()||[...document.querySelectorAll('.opt')].pop();return o.getBoundingClientRect().bottom<=document.querySelector('.dock').getBoundingClientRect().top+1}));
// m5: panel nomor soal laptop 1366x768
await p.setViewportSize({width:1366,height:768});await p.goto('about:blank');await p.goto(U+'?tamu#to-kilat-1');await p.waitForTimeout(250);
const m5=await p.evaluate(()=>{const q=document.querySelector('.qside .qscroll'),btn=document.querySelector('.qside [data-endto]').getBoundingClientRect(),qb=q.getBoundingClientRect();
  const cover=[...q.querySelectorAll('.dot')].some(d=>{const r=d.getBoundingClientRect();return r.bottom>btn.top+1&&r.top<btn.bottom&&r.bottom<=qb.bottom+1&&r.top>=qb.top});
  return {cover,more:document.querySelector('.qside').classList.contains('more'),hint:!!document.querySelector('.qside .qmore').offsetParent,scroll:q.scrollHeight>q.clientHeight,btnBelow:btn.top>=qb.bottom-1}});
ok('m5 tombol Selesai ujian tidak menutupi nomor soal (berada di bawah daftar)',!m5.cover&&m5.btnBelow,JSON.stringify(m5));
ok('m5 tanda "gulir" tampil bila masih ada nomor di bawah',!m5.scroll||(m5.more&&m5.hint),JSON.stringify(m5));
await p.evaluate(()=>{const q=document.querySelector('.qside .qscroll');q.scrollTop=q.scrollHeight});await p.waitForTimeout(80);
ok('m5 semua nomor (sampai 30) bisa dicapai dan tanda gulir hilang di dasar',await p.evaluate(()=>{const d=document.querySelector('.qside [data-j="29"]').getBoundingClientRect(),q=document.querySelector('.qside .qscroll').getBoundingClientRect();return d.bottom<=q.bottom+1&&!document.querySelector('.qside').classList.contains('more')}));
await p.click('.qside [data-j="28"]');await p.waitForTimeout(150);
ok('m5 nomor aktif (29) tetap terlihat di panel setelah pindah soal',await p.evaluate(()=>{const d=document.querySelector('.qside .dot.cur').getBoundingClientRect(),q=document.querySelector('.qside .qscroll').getBoundingClientRect();return d.top>=q.top-1&&d.bottom<=q.bottom+1}));
ok('Tidak ada error JavaScript',errs.length===0,errs.join(' | '));
console.log(res.join('\n'));await b.close()})().catch(e=>{console.log(res.join('\n'));console.error(e);process.exit(1)});
