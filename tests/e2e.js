const {chromium}=require('playwright');
const U='http://127.0.0.1:8765/index.html';
const res=[];const ok=(name,cond,info='')=>{res.push((cond?'LULUS ':'GAGAL ')+name+(info?' — '+info:''));};
(async()=>{const b=await chromium.launch();
const ctx=await b.newContext({viewport:{width:390,height:844}});const p=await ctx.newPage();
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-14T09:00:00+07:00')});
// S1 tamu
await p.goto(U+'?tamu');await p.waitForTimeout(300);
ok('S1 beranda tamu tampil',await p.locator('#app').innerText().then(t=>t.length>100));
ok('S1 tamu tidak memuat Firebase',await p.evaluate(()=>!performance.getEntriesByType('resource').some(r=>/firebase/.test(r.name))));
await p.goto(U+'?tamu#update');await p.waitForTimeout(200);
ok('S1 Update tamu langsung terfokus ke jurusan Randy',await p.evaluate(()=>/Ilmu Politik \+ Ilmu Pemerintahan/.test(document.querySelector('header p').innerText)&&!!document.getElementById('u-jur')&&!document.getElementById('u-bpk')));
await p.goto(U+'?tamu#materi-twk');await p.waitForTimeout(200);
ok('S1 materi TWK terbuka',(await p.locator('#app').innerText()).includes('TWK'));
const sid=await p.evaluate(()=>window.__T.SETS.twk[0].id);
await p.goto(U+'?tamu#soal-'+sid);await p.waitForTimeout(200);
const k0=await p.evaluate(id=>window.__T.SETS.twk.find(s=>s.id===id).qs[0].k,sid);
await p.click(`[data-o="${k0}"]`);await p.waitForTimeout(100);
ok('S1 jawaban latihan langsung dinilai',(await p.locator('#fb').innerText()).includes('Benar'));
await p.click('#next');await p.click(`[data-o="${(await p.evaluate(id=>window.__T.SETS.twk.find(s=>s.id===id).qs[1].k,sid)+1)%5}"]`);
await p.reload();await p.waitForTimeout(200);
const st=await p.evaluate(id=>{const s=window.__T.SETS.twk.find(s=>s.id===id);return window.__T.setStat(Object.assign({},s))},sid);
ok('S1 progres latihan tetap setelah refresh',st.n===2&&st.c===1&&st.pts===5,JSON.stringify(st));
ok('S1 tersimpan di key tamu, bukan key akun',await p.evaluate(()=>!!localStorage.getItem('skd-belajar-tamu')&&!localStorage.getItem('skd-belajar-v1')));
await p.goto(U+'?tamu#hasil-'+sid);await p.waitForTimeout(200);
ok('S1 halaman hasil latihan',(await p.locator('#app').innerText()).includes('1 benar dari'));
// TKP latihan result shows scores
const tk=await p.evaluate(()=>window.__T.SETS.tkp[0].id);
await p.goto(U+'?tamu#soal-'+tk);await p.waitForTimeout(150);
const sc0=await p.evaluate(id=>window.__T.SETS.tkp.find(s=>s.id===id).qs[0].sc,tk);
const pick=sc0.indexOf(3);await p.click(`[data-o="${pick}"]`);
await p.goto(U+'?tamu#hasil-'+tk);await p.waitForTimeout(150);
const tkTxt=await p.locator('#app').innerText();
ok('B TKP latihan: hasil menampilkan skor 3, bukan "salah"',tkTxt.includes('skor 3')&&tkTxt.includes('skor 3/'),'');

// S3 tryout kilat
await p.goto(U+'?tamu#to-kilat-1');await p.waitForTimeout(200);
ok('B pilihan jalur tampil',await p.locator('[data-jl]').count()===3);
await p.click('#startTO');await p.waitForTimeout(150);
const T=await p.evaluate(()=>window.__T.findTO('kilat-1').items.map(it=>({sub:it.sub,k:it.q.k,sc:it.q.sc})));
// plan: TWK all correct (10), TIU: 4 correct, 4 wrong, 2 skip; TKP: pick score 3 for 9, skip 1
const plan=T.map((it,i)=>{if(it.sub==='twk')return it.k;if(it.sub==='tiu'){const j=i-10;return j<4?it.k:j<8?(it.k+1)%5:null}const j=i-20;return j<9?it.sc.indexOf(3):null});
const expect={twk:50,tiu:20,tkp:27};expect.tot=97;
for(let i=0;i<T.length;i++){
  if(plan[i]!=null){await p.click(`[data-o="${plan[i]}"]`);}
  if(i===5){await p.click('#flag');}
  if(i===12){ // refresh mid-tryout
    const before=await p.locator('#timer').innerText();await p.clock.fastForward(60000);await p.reload();await p.waitForTimeout(200);
    const after=await p.locator('#timer').innerText();ok('C timer tidak kembali ke awal setelah refresh',after!=='27:00'&&after<=before,before+' → '+after);
    ok('C jawaban tetap setelah refresh',await p.evaluate(()=>Object.keys(window.__T.P.to['kilat-1'].ans).length)===13);
    // back to previous
    await p.click('#prev');ok('C bisa kembali ke soal sebelumnya',(await p.locator('.qmeta').innerText()).includes('Soal 12 / 30'));await p.click('#next');
  }
  if(i<T.length-1)await p.click('#next');
}
ok('C tanda ragu tersimpan',await p.evaluate(()=>!!window.__T.P.to['kilat-1'].flag[5]));
// rollback clock: should not gain time
const lb=await p.evaluate(()=>{const T=window.__T.findTO('kilat-1'),st=window.__T.P.to['kilat-1'];return window.__T.left(T,st)});
await p.clock.setSystemTime(new Date(Date.now()-3600*1000));
const la=await p.evaluate(()=>{const T=window.__T.findTO('kilat-1'),st=window.__T.P.to['kilat-1'];return window.__T.left(T,st)});
ok('C mundurkan jam perangkat tidak menambah waktu',la<=lb+1,Math.round(lb)+'s → '+Math.round(la)+'s');
// finish by clicking Selesai
await p.click('#next');await p.click('#cYes');await p.waitForTimeout(200);
const txt=await p.locator('#app').innerText();
const r=await p.evaluate(()=>{const T=window.__T.findTO('kilat-1');return window.__T.scoreTO(T,window.__T.P.to['kilat-1'])});
ok('B skor TWK = hitung manual (10×5=50)',r.by.twk.s===expect.twk,''+r.by.twk.s);
ok('B skor TIU = hitung manual (4×5=20, salah/kosong 0)',r.by.tiu.s===expect.tiu,''+r.by.tiu.s);
ok('B skor TKP = hitung manual (9×3=27, kosong 0)',r.by.tkp.s===expect.tkp,''+r.by.tkp.s);
ok('B total = 97',r.tot===97,''+r.tot);
ok('B status ambang umum (TIU 20<23, TKP 27<37 → belum)',r.pass===false&&r.by.twk.ok===true&&r.by.tiu.ok===false);
ok('B hasil tampil: "Belum memenuhi" dan kosong terhitung',txt.includes('Belum memenuhi ambang batas')&&txt.includes('2 kosong')&&txt.includes('1 kosong'));
// double finish
await p.evaluate(()=>{window.__T.finishTO('kilat-1',true);window.__T.finishTO('kilat-1',false)});
ok('C selesai dua kali tidak menghitung ganda',await p.evaluate(()=>window.__T.P.toHist['kilat-1'].length)===1);
// cumlaude jalur on a fresh attempt computed
const rc=await p.evaluate(()=>{const T=window.__T.findTO('skd-1');return [window.__T.ambangTO(T,'umum'),window.__T.ambangTO(T,'cumlaude'),window.__T.ambangTO(T,'afirmasi')]});
ok('B ambang SKD penuh sesuai KepmenPANRB 674/2026',JSON.stringify(rc[0].sub)==='{"twk":65,"tiu":80,"tkp":166}'&&rc[1].total===311&&rc[1].sub.tiu===85&&rc[2].total===286&&rc[2].sub.tiu===60,JSON.stringify(rc));
// timeout auto-finish skd-1 
await p.goto(U+'?tamu#to-skd-1');await p.waitForTimeout(150);await p.click('[data-jl="cumlaude"]');await p.click('#startTO');await p.waitForTimeout(100);
await p.click('[data-o="0"]');
await p.clock.fastForward(101*60*1000);await p.waitForTimeout(300);
const t2=await p.evaluate(()=>({end:!!window.__T.P.to['skd-1'].end,timeout:window.__T.P.to['skd-1'].timeout,jalur:window.__T.P.to['skd-1'].jalur,h:location.hash,used:window.__T.P.to['skd-1'].end-window.__T.P.to['skd-1'].start}));
ok('C waktu habis → otomatis dikumpulkan, durasi tidak lebih dari 100 menit',t2.end&&t2.timeout&&t2.used<=100*60000,JSON.stringify(t2));
ok('B jalur cum laude tercatat & total ambang 311 tampil',t2.jalur==='cumlaude'&&(await p.locator('#app').innerText()).includes('/311'));
// responsive
for(const [w,h] of [[360,740],[390,844],[768,1024],[1366,768],[1920,1080]]){await p.setViewportSize({width:w,height:h});
 for(const hs of ['#beranda','#tryout','#to-kilat-1','#materi-tkp','#statistik']){await p.goto(U+'?tamu'+hs);await p.waitForTimeout(120);
  const ov=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(ov>1)ok(`E tidak ada scroll samping ${w}px ${hs}`,false,ov+'px');}}
ok('E tidak ada scroll samping di 360–1920 px (5 halaman)',!res.some(x=>x.startsWith('GAGAL E')));
await p.setViewportSize({width:390,height:844});await p.goto(U+'?tamu#to-kilat-1');await p.waitForTimeout(150);await p.screenshot({path:'/tmp/hp-tryout.png',fullPage:true});
await p.goto(U+'?tamu#to-skd-1');await p.waitForTimeout(150);await p.screenshot({path:'/tmp/hp-hasil.png',fullPage:false});
// D tampilan: sidebar di laptop, navigasi bawah di HP, panel nomor soal, reduced motion
await p.setViewportSize({width:1366,height:800});await p.goto(U+'?tamu#beranda');await p.waitForTimeout(150);
ok('D laptop: navigasi jadi bilah samping',await p.evaluate(()=>{const r=document.getElementById('nav').getBoundingClientRect();return r.left===0&&r.height>=700&&r.width<300}));
await p.goto(U+'?tamu#to-twk-1');await p.waitForTimeout(150);await p.click('#startTO');await p.waitForTimeout(150);
ok('D laptop: panel nomor soal tampil di samping saat tryout',await p.evaluate(()=>{const a=document.querySelector('.qside');return !!a&&a.getBoundingClientRect().width>200}));
await p.setViewportSize({width:390,height:844});await p.goto(U+'?tamu#beranda');await p.waitForTimeout(150);
ok('D HP: navigasi bawah 5 menu',await p.evaluate(()=>{const n=document.getElementById('nav'),r=n.getBoundingClientRect();return r.bottom===innerHeight&&n.querySelectorAll('[data-n]').length===5}));
await p.emulateMedia({reducedMotion:'reduce'});await p.goto(U+'?tamu#tryout');await p.waitForTimeout(150);
ok('D prefers-reduced-motion mematikan animasi',await p.evaluate(()=>getComputedStyle(document.querySelector('#app>main')).animationName==='none'&&getComputedStyle(document.querySelector('.bar i')||document.body).animationName==='none'));
await p.emulateMedia({reducedMotion:'no-preference'});
ok('Tidak ada error JavaScript',errs.length===0,errs.join(' | '));
console.log(res.join('\n'));await b.close()})().catch(e=>{console.log(res.join('\n'));console.error(e);process.exit(1)});
