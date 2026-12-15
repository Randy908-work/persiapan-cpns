// Uji Phase 5.2: peta kurikulum, kategori soal, figural SVG, rubrik TKP, label tryout, kompatibilitas progres lama.
const {chromium}=require('playwright');
const U='http://127.0.0.1:8765/index.html';
const res=[];const ok=(n,c,i='')=>res.push((c?'LULUS ':'GAGAL ')+n+(i?' — '+i:''));
(async()=>{const b=await chromium.launch();
const p=await b.newPage({viewport:{width:360,height:780}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
// progres lama (sebelum Phase 5.2) harus tetap terbaca di key yang sama
await p.goto(U+'?tamu');await p.waitForTimeout(200);
await p.evaluate(()=>{const o={read:{"twk-pancasila":true,"twk-bahasa":true},ans:{"twk-dasar-1":{"0":2,"1":0}},pos:{"twk-dasar-1":2},days:{"2026-12-10":5},last:null,fs:17,to:{},toHist:{"kilat-1":[{d:"2026-12-10",tot:100,pass:false,jalur:"umum",by:{twk:30,tiu:30,tkp:40}}]}};localStorage.setItem('skd-belajar-tamu',JSON.stringify(o))});
await p.reload();await p.waitForTimeout(300);
const kept=await p.evaluate(()=>{const P=window.__T.P;return P.read["twk-bahasa"]===true&&P.ans["twk-dasar-1"]["1"]===0&&P.toHist["kilat-1"].length===1&&P.pos["twk-dasar-1"]===2});
ok('K1 progres, riwayat tryout, dan status bab lama tetap terbaca (key skd-belajar-tamu, id lama)',kept);
const T=await p.evaluate(()=>{const T=window.__T,out={};
 out.ids=Object.values(T.SETS).flat().map(s=>s.id);
 out.untag=[];for(const k in T.SETS)T.SETS[k].forEach(s=>s.qs.forEach((q,i)=>{const g=T.tagOf(k,q,s.id);if(!g.tema||!g.komp||!g.lv)out.untag.push(s.id+'#'+(i+1))}));
 out.untagTO=[];T.TRYOUTS.forEach(t=>t.items.forEach((it,i)=>{const g=T.tagOf(it.sub,it.q,t.id);if(!g.tema||!g.komp)out.untagTO.push(t.id+'#'+(i+1)+' '+it.q.t)}));
 out.komp={};for(const k of ['twk','tiu','tkp']){const valid=T.KUR.komp[k].map(c=>c[0]);out.komp[k]=valid.filter(c=>c!=='pendukung'&&!T.SETS[k].some(s=>s.qs.some(q=>T.tagOf(k,q,s.id).komp===c))&&!T.TRYOUTS.some(t=>t.items.some(it=>it.sub===k&&T.tagOf(k,it.q,t.id).komp===c)))}
 out.mod=[];for(const k in T.KUR.tema)T.KUR.tema[k].forEach(t=>t.mod.forEach(m=>{if(!T.SUB[k].sections.some(s=>s.id===m))out.mod.push(m)}));
 out.figErr=T.FIG_ERR.slice();
 out.valBaru=T.VAL_TKP.baru.filter(x=>!x.ok).map(x=>x.where+': '+x.iss.join(','));out.nBaru=T.VAL_TKP.baru.length;out.nLama=T.VAL_TKP.lama.length;out.nTKP=T.SETS.tkp.reduce((n,st)=>n+st.qs.length,0)+T.TRYOUTS.reduce((n,t)=>n+t.items.filter(it=>it.sub==='tkp').length,0);out.tkpIds=T.KUR.tema.tkp.map(t=>t.id);out.tkpTema={};T.SETS.tkp.forEach(st=>st.qs.forEach(q=>{const g=T.tagOf('tkp',q,st.id).tema;out.tkpTema[g]=(out.tkpTema[g]||0)+1}));out.lamaKembar=T.VAL_TKP.lama.filter(x=>!x.ok).length;
 const rub=T.SETS.tkp.find(s=>s.id==='tkp-rubrik-1');out.rubRaw=rub.qs.map(q=>q.sc.join(''));
 out.skd=T.TRYOUTS.find(t=>t.id==='skd-1');out.skd={n:out.skd.n,min:out.skd.min,parts:out.skd.parts.map(p=>p.sub+p.qs.length).join('/'),desc:out.skd.desc};
 out.short=T.TRYOUTS.filter(t=>t.id!=='skd-1').map(t=>t.desc);
 out.lv=[...new Set(Object.values(T.SETS).flat().flatMap(s=>s.qs.map(q=>q.lv)).filter(Boolean))].sort();
 return out});
ok('K2 id set lama tetap ada',['twk-dasar-1','twk-hots-1','twk-gaya-buku','tiu-gaya-buku','tkp-gaya-buku'].every(i=>T.ids.includes(i)));
ok('K2 set baru terdaftar sekali',['tiu-figural-1','tiu-numerik-1','twk-bahasa-1','tkp-rubrik-1'].every(i=>T.ids.filter(x=>x===i).length===1));
ok('K3 setiap soal latihan punya tema, kompetensi, dan tingkat kesulitan',!T.untag.length,T.untag.join(', '));
ok('K3 setiap soal tryout punya tema dan kompetensi',!T.untagTO.length,T.untagTO.slice(0,5).join(', '));
ok('K3 semua kompetensi resmi 674/2026 punya minimal satu soal',Object.values(T.komp).every(a=>!a.length),JSON.stringify(T.komp));
ok('K3 soal lama dipetakan lewat rujukannya (beasiswa → UUD 1945, konjungsi → kalimat efektif)',await p.evaluate(()=>{const T=window.__T,f=s=>{for(const t of T.TRYOUTS)for(const it of t.items)if(it.q.q.includes(s))return T.tagOf('twk',it.q,t.id).tema};return f('beasiswa')==='uud'&&f('konjungsinya')==='efektif'}));
ok('K3 semua modul di peta kurikulum ada di materi',!T.mod.length,T.mod.join(', '));
ok('K3 empat tingkat kesulitan dipakai',JSON.stringify(T.lv)===JSON.stringify(['dasar','hots','menengah','sulit']),T.lv.join(','));
ok('K4 data figural valid (tanpa elemen ditolak)',!T.figErr.length,T.figErr.join('; '));
ok('K5 semua soal TKP punya rubrik eksplisit yang lolos validasi (60 lama + 31 baru)',T.nBaru===T.nTKP&&T.nBaru===91&&T.nLama===0&&!T.valBaru.length,T.nBaru+'/'+T.nTKP+' '+T.valBaru.join('; '));
ok('K5 skor rubrik baru tidak dinormalisasi (sama dengan yang ditulis)',T.rubRaw.join(',')==='31254,15324,52134,21453,12435,23514',T.rubRaw.join(','));
ok('K5 tidak ada lagi soal TKP dengan skor kembar',T.lamaKembar===0,String(T.lamaKembar));
ok('K5 setiap tema TKP punya minimal 6 soal latihan',T.tkpIds.length===6&&T.tkpIds.every(id=>(T.tkpTema[id]||0)>=6),JSON.stringify(T.tkpTema));
ok('K6 Tryout SKD 1 = TWK 30, TIU 35, TKP 45, 110 soal, 100 menit',T.skd.n===110&&T.skd.min===100&&T.skd.parts==='twk30/tiu35/tkp45');
ok('K6 tryout pendek berlabel simulasi singkat',T.short.every(d=>/Simulasi singkat/.test(d)&&/Bukan simulasi CAT lengkap/.test(d)));
// figural di layar HP
await p.goto(U+'?tamu#soal-tiu-figural-1');await p.waitForTimeout(250);
const f=await p.evaluate(()=>{const fig=document.querySelector('.fig');return {img:fig&&fig.getAttribute('role')==='img',alt:fig?fig.getAttribute('aria-label'):'',cells:document.querySelectorAll('.fig .pn').length,svgOpt:document.querySelectorAll('.opt .fo svg').length,sr:[...document.querySelectorAll('.opt .sr')].map(x=>x.textContent),hidden:[...document.querySelectorAll('.fig svg,.opt svg')].every(s=>s.getAttribute('aria-hidden')==='true'),ov:document.documentElement.scrollWidth>innerWidth,raw:document.querySelectorAll('.fig script,.fig foreignObject,.opt foreignObject').length}});
ok('K7 matriks 3×3 tampil sebagai gambar dengan deskripsi',f.img&&f.cells===9&&/Matriks 3 kali 3/.test(f.alt)&&/tanda tanya/.test(f.alt),f.alt.slice(0,80));
ok('K7 lima opsi bergambar + teks untuk pembaca layar',f.svgOpt===5&&f.sr.length===5&&new Set(f.sr).size===5);
ok('K7 SVG dekoratif disembunyikan dari pembaca layar, tanpa konten mentah',f.hidden&&f.raw===0);
ok('K7 tidak ada gulir samping di layar 360 px',!f.ov);
await p.click('[data-o="2"]');await p.waitForTimeout(200);
ok('K8 jawaban figural dinilai dan disimpan di set yang sama',await p.evaluate(()=>window.__T.P.ans['tiu-figural-1'][0]===2&&/Benar/.test(document.getElementById('fb').innerText)));
ok('K8 pembahasan figural menjelaskan aturan pola',await p.evaluate(()=>/Aturan baris/.test(document.getElementById('fb').innerText)));
// TKP rubrik
await p.goto(U+'?tamu#soal-tkp-rubrik-1');await p.waitForTimeout(250);await p.click('[data-o="0"]');await p.waitForTimeout(200);
const tk=await p.evaluate(()=>({t:document.getElementById('fb').innerText,pts:window.__T.setStat(window.__T.SETS.tkp.find(s=>s.id==='tkp-rubrik-1')).pts}));
ok('K9 TKP: skor sesuai rubrik penyusun (opsi A = 3)',tk.pts===3,String(tk.pts));
ok('K9 TKP: alasan tiap opsi + kompetensi + bukan kunci resmi BKN',/A · skor 3/.test(tk.t)&&/E · skor 4/.test(tk.t)&&/Kompetensi yang diukur/.test(tk.t)&&/bukan kunci resmi BKN/.test(tk.t));
// tabel
await p.goto(U+'?tamu#soal-tiu-numerik-1');await p.waitForTimeout(250);await p.evaluate(()=>document.querySelector('.qside [data-j="7"]').click());await p.waitForTimeout(250);
ok('K10 soal tabel menampilkan tabel data',await p.evaluate(()=>document.querySelectorAll('.qcard table.tb tbody tr').length===4));
// peta kurikulum
await p.goto(U+'?tamu#kurikulum-tiu');await p.waitForTimeout(250);
const kt=await p.locator('#app').innerText();
ok('K11 peta TIU menampilkan 11 tema buku',await p.evaluate(()=>document.querySelectorAll('#app details').length===11));
ok('K11 tema figural punya materi, contoh, latihan, pembahasan, progres',await p.evaluate(()=>{const d=document.getElementById('kg-figural9');return d&&d.querySelectorAll('.ck.y').length>=4}));
await p.click('[data-kv="komp"]');await p.waitForTimeout(150);
ok('K11 filter kompetensi resmi (verbal/numerik/figural)',/Figural · penalaran matriks/.test(await p.locator('#app').innerText()));
const nRef=await p.evaluate(()=>document.querySelectorAll('[data-qref]').length);
await p.click('[data-kv="lv"]');await p.waitForTimeout(150);
const nRef2=await p.evaluate(()=>document.querySelectorAll('[data-qref]').length);
ok('K11 satu soal muncul sekali per pengelompokan (tanpa duplikasi)',nRef===nRef2&&nRef===await p.evaluate(()=>window.__T.SETS.tiu.reduce((a,s)=>a+s.qs.length,0)),nRef+' vs '+nRef2);
await p.evaluate(()=>{document.getElementById('kg-hots').open=true});await p.click('#kg-hots [data-qref]');await p.waitForTimeout(250);
ok('K11 ketuk soal membuka set aslinya',/^#soal-/.test(await p.evaluate(()=>location.hash)));
await p.goto(U+'?tamu#kurikulum-tkp');await p.waitForTimeout(250);
ok('K12 peta TKP menampilkan validasi rubrik',/Validasi rubrik TKP/.test(await p.locator('#app').innerText()));
await p.goto(U+'?tamu#kurikulum-twk');await p.waitForTimeout(250);await p.click('[data-kv="tema"]');await p.waitForTimeout(150);
ok('K12 peta TWK menampilkan 8 tema',await p.evaluate(()=>document.querySelectorAll('#app details').length===8));
await p.goto(U+'?tamu#materi-twk');await p.waitForTimeout(250);
ok('K13 submateri Bahasa Indonesia baru tampil, bab lama tetap',await p.evaluate(()=>['d-twk-bahasa','d-twk-bhs-gagasan','d-twk-bhs-efektif','d-twk-bhs-ejaan'].every(id=>document.getElementById(id))));
ok('Tidak ada error JavaScript',!errs.length,errs.join(' | '));
console.log(res.join('\n'));await b.close();process.exitCode=res.some(r=>r.startsWith('GAGAL'))?1:0})();
