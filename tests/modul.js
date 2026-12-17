// Uji tahap dua sumber (Al Faiz 2026 × The Master 2024/2025): modul terstruktur, soal baru, 21 unit kompetensi,
// verifikasi hitungan dan logika secara independen, skema data, profil SKD 2026, opsi 130 menit, tampilan modul.
const {chromium}=require('playwright');
const U='http://127.0.0.1:8765/index.html';
const res=[];const ok=(n,c,i='')=>res.push((c?'LULUS ':'GAGAL ')+n+(i?' — '+i:''));
(async()=>{const b=await chromium.launch();
const p=await b.newPage({viewport:{width:360,height:780}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(U+'?tamu');await p.waitForTimeout(300);
const D=await p.evaluate(()=>{const T=window.__T,o={};
 const secs=Object.entries(T.SUB).flatMap(([k,S])=>S.sections.map(s=>({k,id:s.id})));
 o.nSec=secs.length;o.noMod=secs.filter(s=>!T.MODUL[s.id]).map(s=>s.id);
 o.badMod=[];o.badEx=[];o.nEx=0;
 for(const s of secs){const M=T.MODUL[s.id];if(!M)continue;const d=T.modulData(s.id);
  const keys=['moduleId','subject','officialCompetency','sourceTopics','title','learningObjectives','sections','workedExamples','strategies','commonMistakes','summary','practiceQuestionIds','sourceReferences'];
  if(!d||keys.some(x=>!(x in d)))o.badMod.push(s.id+': skema');
  const komp=T.KUR.komp[s.k].map(c=>c[0]),tema=T.KUR.tema[s.k].map(t=>t.id);
  if(!komp.includes(M.komp))o.badMod.push(s.id+': kompetensi '+M.komp);
  if(!M.tema.length||M.tema.some(t=>!tema.includes(t)))o.badMod.push(s.id+': tema');
  if(M.tujuan.length<2||M.strategi.length<2||M.salah.length<1||M.ringkasan.length<2||M.ref.length<1||!M.pengantar)o.badMod.push(s.id+': isi kurang');
  if(!M.contoh.length)o.badMod.push(s.id+': tanpa contoh');
  M.contoh.forEach((c,j)=>{o.nEx++;const w=s.id+' contoh '+(j+1);
   if(!Array.isArray(c.o)||c.o.length!==5||new Set(c.o).size!==5)o.badEx.push(w+': opsi bukan 5 berbeda');
   if(!c.tahu||!c.tanya||!c.konsep||!c.alasan||!c.langkah||!c.langkah.length)o.badEx.push(w+': pembahasan tidak lengkap');
   if(c.sc){const iss=T.cekRubrik(c.sc,c.rb);if(iss.length)o.badEx.push(w+': '+iss.join(','))}
   else{if(!(c.k>=0&&c.k<5))o.badEx.push(w+': kunci');if(!c.opsi||c.opsi.length!==5)o.badEx.push(w+': alasan opsi')}
   if(c.fig&&(!c._cells||!c._fo||c._fo.length!==5))o.badEx.push(w+': figural')});
 }
 o.figErr=T.FIG_ERR.slice();
 // 21 unit kompetensi inti (5 TWK, 10 TIU, 6 TKP), soal latihan unik
 o.unit={};for(const k of ['twk','tiu','tkp'])T.KUR.komp[k].forEach(([c])=>{if(c!=='pendukung')o.unit[k+':'+c]=0});
 const seen=new Set();for(const k in T.SETS)T.SETS[k].forEach(s=>s.qs.forEach(q=>{if(seen.has(q))return;seen.add(q);const g=T.tagOf(k,q,s.id);if(o.unit[k+':'+g.komp]!=null)o.unit[k+':'+g.komp]++}));
 // soal baru tahap ini
 const NEW=['twk-kompetensi-1','tiu-verbal-2','tiu-numerik-2'];o.newBad=[];o.nNew=0;const ids=new Set();o.dupId=[];
 for(const k in T.SETS)T.SETS[k].forEach(s=>s.qs.forEach((q,i)=>{const sd=T.soalData(k,s.id,i);if(ids.has(sd.questionId))o.dupId.push(sd.questionId);ids.add(sd.questionId);
  if(!NEW.includes(s.id))return;o.nNew++;const w=s.id+' #'+(i+1);
  if(!q.id||!q.id.startsWith(s.id+'-'))o.newBad.push(w+': id');
  if(q.o.length!==5||new Set(q.o).size!==5)o.newBad.push(w+': opsi');
  if(!(q.k>=0&&q.k<5))o.newBad.push(w+': kunci');
  if(!T.KUR.komp[k].some(c=>c[0]===q.kp)||!T.KUR.tema[k].some(t=>t.id===q.tm)||!T.KUR.lv.some(l=>l[0]===q.lv)||!/^C[1-6]$/.test(q.kg))o.newBad.push(w+': tag');
  if(!q.e||q.e.length<120||!q.s||!/orisinal/i.test(q.s))o.newBad.push(w+': pembahasan/rujukan');
  if(/BKN/.test(q.s))o.newBad.push(w+': menyebut BKN')}));
 o.allSD=[];for(const k in T.SETS)T.SETS[k].forEach(s=>s.qs.forEach((q,i)=>{const d=T.soalData(k,s.id,i);['questionId','subject','officialCompetency','topic','difficulty','cognitiveLevel','questionType','question','options','answerKey','explanation','references'].forEach(f=>{if(d[f]==null||d[f]==='')o.allSD.push(s.id+'#'+(i+1)+' '+f)});if(d.questionType==='tkp-rubrik'&&!d.scoreRubric)o.allSD.push(s.id+' rubrik');if(d.questionType==='figural'&&!d.accessibilityDescription&&q.fig.tp!=='klasifikasi')o.allSD.push(s.id+' alt')}));
 o.allSD=o.allSD.slice(0,8);
 // profil
 const PG=T.PG,P26=T.SKD_PROFIL['cpns-2026'];
 o.prof=[PG===P26,P26.soal.twk,P26.soal.tiu,P26.soal.tkp,P26.durasi.umum,P26.durasi.netra,P26.maks.twk+P26.maks.tiu+P26.maks.tkp,P26.jalur.umum.min.twk,P26.jalur.umum.min.tiu,P26.jalur.umum.min.tkp,P26.bobot.benar,P26.bobot.salah,P26.bobot.kosong].join(',');
 o.full=T.TRYOUTS.map(t=>t.id+':'+T.fullTO(t)).join(',');
 o.dur=['skd-1','skd-2','kilat-1'].map(id=>{const t=T.findTO(id);return T.durTO(t,{})+'/'+T.durTO(t,{netra:true})}).join(',');
 o.ind=T.KUR.tema.tiu.find(t=>t.id==='analitis').mod.includes('tiu-induktif');
 return o});
ok('M1 setiap bab materi punya modul terstruktur (tidak ada bab duplikat)',D.nSec===32&&!D.noMod.length,D.nSec+' '+D.noMod.join(','));
ok('M1 modul lengkap: tujuan, pengantar, strategi, kesalahan, contoh, ringkasan, rujukan, skema data',!D.badMod.length,D.badMod.join('; '));
ok('M2 '+D.nEx+' contoh soal modul: 5 opsi berbeda, kunci, pembahasan bertahap, alasan tiap opsi, rubrik TKP valid',!D.badEx.length,D.badEx.join('; '));
ok('M2 gambar figural modul valid',!D.figErr.length,D.figErr.join('; '));
const kurang=Object.entries(D.unit).filter(([,n])=>n<5);
ok('M3 21 unit kompetensi inti, masing-masing minimal 5 soal latihan',Object.keys(D.unit).length===21&&!kurang.length,JSON.stringify(D.unit));
ok('M4 '+D.nNew+' soal baru: id unik, 5 opsi, kunci, tag kompetensi/tema/kesulitan/level kognitif, pembahasan, tanpa klaim BKN',D.nNew===34&&!D.newBad.length,D.newBad.join('; '));
ok('M4 questionId unik di seluruh bank',!D.dupId.length,D.dupId.slice(0,5).join(','));
ok('M4 skema soal (soalData) lengkap untuk semua soal lama dan baru',!D.allSD.length,D.allSD.join('; '));
ok('M8 profil SKD CPNS 2026 = 30/35/45, 100/130 menit, maks 550, ambang 65/80/166, bobot 5/0/0',D.prof==='true,30,35,45,100,130,550,65,80,166,5,0,0',D.prof);
ok('M8 opsi 130 menit hanya untuk paket SKD lengkap',D.full==='skd-1:true,skd-2:true,kilat-1:false,twk-1:false'&&D.dur==='100/130,100/130,27/27',D.full+' '+D.dur);
ok('M1 bab penalaran induktif terhubung ke tema Penalaran Analitis',D.ind);

// Verifikasi independen: jawaban di kunci = hasil hitung ulang di Node (bukan dari teks pembahasan)
const V=await p.evaluate(()=>{const T=window.__T,g=(set,i)=>{const s=Object.values(T.SETS).flat().find(x=>x.id===set);const q=s.qs[i];return q.o[q.k]},m=(id,j=0)=>{const c=T.MODUL[id].contoh[j];return c.o[c.k]};
 return {n:[g('tiu-numerik-2',0),g('tiu-numerik-2',1),g('tiu-numerik-2',2),g('tiu-numerik-2',3),g('tiu-numerik-2',4),g('tiu-numerik-2',5),g('tiu-numerik-2',6),g('tiu-numerik-2',7),g('tiu-numerik-2',8),g('tiu-numerik-2',9),g('tiu-numerik-2',10),g('tiu-numerik-2',11),g('tiu-numerik-2',12),g('tiu-numerik-2',13)],
  m:[m('tiu-pecahan'),m('tiu-xy'),m('tiu-deret'),m('tiu-perbandingan'),m('tiu-tabel'),m('tiu-strategi'),m('tiu-analitis')]}});
const fmt=x=>String(Math.round(x*100)/100).replace('.',',');
const rp=x=>'Rp'+x.toLocaleString('de-DE');
const xy=(X,Y)=>X>Y?'X > Y':X<Y?'X < Y':'X = Y';
const best=(rows,f)=>rows.reduce((a,r)=>f(r)>f(a)?r:a)[0];
const tb1=[['Pelatihan',120,96],['Sosialisasi',80,72],['Pengadaan',200,150],['Monitoring',50,46]];
const xyVar=()=>{const r=new Set([3,4,5].map(x=>xy(x*x,4*x)));return r.size>1?'Hubungan X dan Y tidak dapat ditentukan':[...r][0]};
const expN=[fmt(Math.sqrt(0.0144)+1.2**2-3/5),rp(Math.round(216000/(0.8*0.9))),fmt((2.25*4-1.5**2)/0.45),xy(3*17500/5,2*21000/4),xyVar(),xy(150/2.5,100/(1+36/60)),
 String(15+4),String(18-3),String(11+3),String(58+36),best(tb1,r=>r[2]/r[1]),String(tb1.reduce((a,r)=>a+r[1]-r[2],0)),
 best([['Ari',80,70],['Bima',66,92],['Citra',75,80],['Dewi',85,64],['Eko',78,74]],r=>0.6*r[1]+0.4*r[2]),String(135*6-(120+135+110+145+140))];
const badN=V.n.map((v,i)=>v===expN[i]?null:(i+1)+': '+v+'≠'+expN[i]).filter(Boolean);
ok('M5 kunci 14 soal Numerik Set 2 cocok dengan hitung ulang independen',!badN.length,badN.join('; '));
// analitis: cari semua susunan P,Q,R,S,T dengan syarat modul
const perm=a=>a.length<2?[a]:a.flatMap((x,i)=>perm(a.slice(0,i).concat(a.slice(i+1))).map(r=>[x,...r]));
const sus=perm(['P','Q','R','S','T']).filter(o=>{const pos=x=>o.indexOf(x)+1;return pos('S')===3&&pos('Q')===pos('P')+1&&pos('T')!==1&&pos('R')<pos('T')&&pos('P')===1});
const expM=[fmt(0.375*16+0.4/0.08-0.125*48),xy(0.75*(2/3)*120,0.25*240-0.2*50),String(34+32),String((15*24-15*8)/10),
 best([['Toko A',50,80],['Toko B',200,260],['Toko C',150,120],['Toko D',120,168],['Toko E',140,140]],r=>(r[2]-r[1])/r[1]),(49*51).toLocaleString('de-DE'),sus.length===1?sus[0][4]:'ambigu'];
const badM=V.m.map((v,i)=>v===expM[i]?null:i+': '+v+'≠'+expM[i]).filter(Boolean);
ok('M5 kunci contoh numerik dan analitis di modul cocok dengan hitung ulang (analitis: tepat satu susunan)',!badM.length,badM.join('; '));
// silogisme & logika: model dihitung terpisah, lalu opsi yang didukung model dibandingkan dengan kunci aktual (q.k)
const KL=await p.evaluate(()=>{const T=window.__T,q=id=>Object.values(T.SETS).flat().flatMap(s=>s.qs).find(x=>x.id===id).k;
 return {mod:T.MODUL['tiu-silogisme'].contoh[0].k,v2:q('tiu-verbal-2-02'),v3:q('tiu-verbal-2-03'),v4:q('tiu-verbal-2-04'),v5:q('tiu-verbal-2-05')}});
const satu=a=>a.filter(Boolean).length===1?a.indexOf(true):-1;
const models=(n,f)=>{const r=[];for(let m=0;m<1<<(3*n);m++){const el=[...Array(n)].map((_,i)=>[0,1,2].map(j=>!!(m>>(i*3+j)&1)));const x=f(el);if(x)r.push(x)}return r};
{ // contoh modul: P ⊂ S; ada S∩B. Opsi: A semua B⊂P, B ada P∩B, C mungkin B∩P, D tidak ada B∩P, E S⊂P
 const M=models(3,el=>{const e=el.map(([P,S,B])=>({P,S,B}));if(e.some(x=>x.P&&!x.S)||!e.some(x=>x.S&&x.B))return null;return e});
 const all=f=>M.every(f),any=f=>M.some(f);
 const sup=[all(e=>e.filter(x=>x.B).every(x=>x.P)),all(e=>e.some(x=>x.P&&x.B)),any(e=>e.some(x=>x.B&&x.P))&&!all(e=>!e.some(x=>x.B&&x.P)),all(e=>!e.some(x=>x.B&&x.P)),all(e=>e.filter(x=>x.S).every(x=>x.P))];
 ok('M6 contoh silogisme modul: hanya opsi “mungkin” yang didukung model himpunan, dan itu kuncinya',satu(sup)===KL.mod,JSON.stringify(sup)+' k='+KL.mod);
}
{ // Verbal Set 2 no. 2: L→T, T→W untuk semua; Dina (individu 0) ~W. Opsi: A L, B T, C ~T∧~L, D mungkin T, E semua ~L → ~W
 const M=models(3,el=>{const e=el.map(([L,T,W])=>({L,T,W}));if(e.some(x=>(x.L&&!x.T)||(x.T&&!x.W))||e[0].W)return null;return e});
 const all=f=>M.every(f),any=f=>M.some(f);
 const sup=[all(e=>e[0].L),all(e=>e[0].T),all(e=>!e[0].T&&!e[0].L),any(e=>e[0].T),all(e=>e.filter(x=>!x.L).every(x=>!x.W))];
 ok('M6 Verbal Set 2 no. 2: hanya “Dina tidak mendapat tunjangan dan tidak lulus” pasti, dan itu kuncinya',satu(sup)===KL.v2,JSON.stringify(sup)+' k='+KL.v2);
}
{ // no. 3: tanpa uji → tidak boleh; sebagian V tanpa uji. Opsi: A semua V tidak boleh, B sebagian V tidak boleh, C uji → boleh, D sebagian V pasti boleh, E semua V tanpa uji
 const M=models(3,el=>{const e=el.map(([V,U,O])=>({V,U,O}));if(e.some(x=>!x.U&&x.O)||!e.some(x=>x.V&&!x.U))return null;return e});
 const all=f=>M.every(f);
 const sup=[all(e=>e.filter(x=>x.V).every(x=>!x.O)),all(e=>e.some(x=>x.V&&!x.O)),all(e=>e.filter(x=>x.U).every(x=>x.O)),all(e=>e.some(x=>x.V&&x.O)),all(e=>e.filter(x=>x.V).every(x=>!x.U))];
 ok('M6 Verbal Set 2 no. 3: hanya “sebagian vendor X tidak boleh” pasti, dan itu kuncinya',satu(sup)===KL.v3,JSON.stringify(sup)+' k='+KL.v3);
}
{ // no. 4 dan 5: tabel kebenaran, opsi setara dibandingkan dengan kunci
 const imp=(a,b)=>!a||b,TT=[[0,0],[0,1],[1,0],[1,1]].map(([a,b])=>[!!a,!!b]);
 const f5=[(p,q)=>imp(q,p),(p,q)=>imp(!p,!q),(p,q)=>imp(!q,!p),(p,q)=>p&&!q,(p,q)=>p||!q];
 const eq5=f5.map(g=>TT.every(([p,q])=>g(p,q)===imp(p,q)));
 ok('M6 Verbal Set 2 no. 5: hanya opsi kunci yang setara dengan p → q (tabel kebenaran)',satu(eq5)===KL.v5,JSON.stringify(eq5)+' k='+KL.v5);
 // ingkaran (semua berkas terverifikasi ∧ terarsip) per berkas: A ~p∧~q, B ~p∧~q, C ~p∨~q, D ~p, E p∧~q
 const f4=[(a,b)=>!a&&!b,(a,b)=>!a&&!b,(a,b)=>!a||!b,(a,b)=>!a,(a,b)=>a&&!b];
 const eq4=f4.map(g=>TT.every(([a,b])=>g(a,b)===!(a&&b)));
 ok('M6 Verbal Set 2 no. 4: hanya opsi kunci yang setara dengan ingkaran (p ∧ q)',satu(eq4)===KL.v4,JSON.stringify(eq4)+' k='+KL.v4);
}
// Tampilan modul di HP
await p.goto(U+'?tamu#materi-tiu');await p.waitForTimeout(300);
const R=await p.evaluate(()=>({mod:document.querySelectorAll('details .mod').length,det:document.querySelectorAll('details').length}));
ok('M7 halaman Materi TIU menampilkan modul di setiap bab',R.mod===R.det&&R.det===13,JSON.stringify(R));
await p.evaluate(()=>{document.getElementById('d-tiu-pecahan').open=true});
const hid0=await p.$$eval('#d-tiu-pecahan .mstep > li[hidden]',x=>x.length);
await p.click('#d-tiu-pecahan [data-mnext]');
const hid1=await p.$$eval('#d-tiu-pecahan .mstep > li[hidden]',x=>x.length);
ok('M7 pembahasan bertahap: tombol Langkah berikutnya membuka satu langkah',hid1===hid0-1,hid0+'→'+hid1);
await p.click('#d-tiu-pecahan [data-mx$="|0"]');
const st=await p.evaluate(()=>{const b=document.querySelector('#d-tiu-pecahan .mex');return {key:(b.querySelector('.opt.key .l')||{}).textContent||'',wrong:!!b.querySelector('.opt.wrong'),hid:b.querySelectorAll('.mstep > li[hidden]').length}});
ok('M7 memilih opsi contoh menandai kunci dan membuka semua pembahasan',st.key==='B'&&st.wrong&&st.hid===0,JSON.stringify(st));
const ov=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
ok('M7 modul tanpa gulir samping di 360 px',!ov);
await p.click('#d-tiu-pecahan [data-kur]');await p.waitForTimeout(250);
const ku=await p.evaluate(()=>({h:location.hash,open:(document.getElementById('kg-pecahan')||{}).open===true,fokus:document.activeElement===document.querySelector('#kg-pecahan > summary')}));
ok('M7 tombol Latihan Materi membuka peta kurikulum di tema yang sama dan fokus ada di tema itu',ku.h==='#kurikulum-tiu'&&ku.open&&ku.fokus,JSON.stringify(ku));
await p.goto(U+'?tamu#materi-tkp');await p.waitForTimeout(300);
await p.evaluate(()=>{document.getElementById('d-tkp-pelayanan').open=true});
await p.click('#d-tkp-pelayanan [data-mall]');
const tk=await p.evaluate(()=>{const b=document.querySelector('#d-tkp-pelayanan .mex');return {sc:[...b.querySelectorAll('.msc')].filter(x=>!x.hidden).map(x=>x.textContent).join(''),rb:b.querySelectorAll('.mstep ul.rb li').length,bkn:/bukan kunci resmi BKN/.test(b.textContent)}});
ok('M7 contoh TKP menampilkan skor dan alasan kelima opsi, berlabel bukan kunci BKN',tk.sc.length===5&&tk.rb===5&&tk.bkn,JSON.stringify(tk));
// status "selesai dibaca" lama tetap memakai id bab yang sama
await p.evaluate(()=>{const o=JSON.parse(localStorage.getItem('skd-belajar-tamu')||'{}');o.read=Object.assign(o.read||{},{"tiu-pecahan":true,"tkp-radikal":true});localStorage.setItem('skd-belajar-tamu',JSON.stringify(o))});
await p.goto(U+'?tamu#materi-tiu');await p.reload();await p.waitForTimeout(300);
const rd=await p.evaluate(()=>document.querySelector('#d-tiu-pecahan .num').classList.contains('done'));
ok('M7 status selesai dibaca bab lama tetap terbaca',rd);
// Opsi 130 menit di tryout
await p.goto(U+'?tamu#to-skd-1');await p.waitForTimeout(300);
const t0=await p.evaluate(()=>document.querySelector('.kpi div:nth-child(2) b').textContent);
await p.click('[data-nt="1"]');await p.waitForTimeout(150);
const t1=await p.evaluate(()=>({m:document.querySelector('.kpi div:nth-child(2) b').textContent,jl:document.querySelector('[data-jl="afirmasi"]').getAttribute('aria-pressed')}));
await p.click('#startTO');await p.waitForTimeout(200);
const t2=await p.evaluate(()=>{const T=window.__T,st=T.P.to['skd-1'];return {netra:st.netra,left:Math.round(T.left(T.findTO('skd-1'),st)/60)}});
ok('M9 pilihan disabilitas sensorik netra: 130 menit, jalur Disabilitas, timer 130 menit',t0==='100'&&t1.m==='130'&&t1.jl==='true'&&t2.netra===true&&t2.left===130,JSON.stringify([t0,t1,t2]));
await p.evaluate(()=>{const T=window.__T,st=T.P.to['skd-1'];st.start-=125*60000;st.seen=Date.now()});
const t3=await p.evaluate(()=>{const T=window.__T;return Math.round(T.left(T.findTO('skd-1'),T.P.to['skd-1'])/60)});
ok('M9 setelah 125 menit, sisa waktu 5 menit (tidak habis di menit 100)',t3===5,String(t3));
await p.evaluate(()=>{const T=window.__T;delete T.P.to['skd-1']});
await p.goto(U+'?tamu#to-kilat-1');await p.waitForTimeout(250);
ok('M9 paket pendek tidak menampilkan opsi 130 menit',await p.evaluate(()=>!document.querySelector('[data-nt]')));
// pasangan 130 menit + jalur Disabilitas ditegakkan saat mulai, walau CFG.jalur berubah dari luar (mis. sinkron)
await p.evaluate(()=>{const o=JSON.parse(localStorage.getItem('skd-belajar-tamu')||'{}');o.cfg=Object.assign(o.cfg||{},{netra:true,jalur:'umum'});if(o.to)delete o.to['skd-1'];localStorage.setItem('skd-belajar-tamu',JSON.stringify(o))});
await p.goto(U+'?tamu#to-skd-1');await p.reload();await p.waitForTimeout(300);await p.click('#startTO');await p.waitForTimeout(150);
const t4=await p.evaluate(()=>{const st=window.__T.P.to['skd-1'];return {netra:st.netra,jalur:st.jalur}});
ok('M9 130 menit selalu berpasangan dengan jalur Disabilitas saat tryout dimulai',t4.netra===true&&t4.jalur==='afirmasi',JSON.stringify(t4));
await p.evaluate(()=>{const T=window.__T;delete T.P.to['skd-1']});
await p.goto(U+'?tamu#to-skd-2');await p.waitForTimeout(250);await p.click('[data-nt="0"]');await p.waitForTimeout(150);
ok('M9 kembali ke durasi umum: 100 menit',await p.evaluate(()=>document.querySelector('.kpi div:nth-child(2) b').textContent==='100'));
ok('M10 tidak ada error JavaScript',!errs.length,errs.join(' | '));
await b.close();
console.log(res.join('\n'));
const fail=res.filter(r=>r.startsWith('GAGAL')).length;console.log(`\n${res.length-fail}/${res.length} lulus`);process.exit(fail?1:0);
})();
