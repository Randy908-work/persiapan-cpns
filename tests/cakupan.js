/* Uji Phase 5.3: blueprint, cakupan subkonsep, kalibrasi kesulitan, keunikan soal, verifikasi kunci (hitungan,
   logika silogisme, pola figural), rubrik TKP, rujukan TWK, distribusi tryout, struktur modul, dan tampilan.
   Dijalankan oleh tests/jalankan.sh. Pemeriksaan logika dan pola di sini DITULIS ULANG terpisah dari kode web
   (bukan memanggil fungsi web) supaya kunci benar-benar diverifikasi secara independen. */
const {chromium}=require('playwright');
const res=[];const ok=(n,c,i='')=>res.push((c?'LULUS ':'GAGAL ')+n+(i?' — '+i:''));
const info=(n,i)=>res.push('INFO  '+n+' — '+i);
/* ---------- angka ---------- */
function angka(s){s=String(s).trim().replace(/−/g,'-').replace(/^Rp\s?/,'').replace(/\s*(orang|km\/jam|km|hari|jam|menit|liter|cm|m²|kg|buah|unit|tahun|bulan|minggu|lembar|kotak|halaman|kursi|meter|m|juta|rim|berkas|kasus|%)$/,'');
  if(/^-?\d+\/\d+$/.test(s)){const [a,b]=s.split('/');return a/b}
  if(/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(s))return +s.replace(/\./g,'').replace(',','.');
  if(/^-?\d+(,\d+)?$/.test(s))return +s.replace(',','.');
  return NaN}
/* ---------- logika kategoris (himpunan) ---------- */
function modelsKat(v){/* v: daftar term; huruf kecil = individu (tepat satu anggota). Setiap term tidak kosong. */
  const n=v.length,R=1<<n,out=[];
  for(let m=0;m<(1<<R);m++){if(m&1)continue;/* wilayah 0 (di luar semua term) tidak relevan, abaikan */
    let good=true;for(let t=0;t<n&&good;t++){let cnt=0;for(let r=1;r<R;r++)if((m>>r)&1&&(r>>t)&1)cnt++;
      if(cnt===0)good=false;if(v[t]===v[t].toLowerCase()&&cnt!==1)good=false}
    if(good)out.push(m)}
  return out}
function benarKat(st,v,m){const [f,a,b]=st.split(' '),ia=v.indexOf(a),ib=v.indexOf(b),R=1<<v.length;
  if(ia<0||ib<0)throw new Error('term tidak dikenal: '+st);
  let ab=false,anb=false;for(let r=1;r<R;r++){if(!((m>>r)&1))continue;if((r>>ia)&1){if((r>>ib)&1)ab=true;else anb=true}}
  return f==='all'?!anb:f==='no'?!ab:f==='some'?ab:f==='somenot'?anb:(()=>{throw new Error('bentuk tidak dikenal '+f)})()}
function cekLogika(L){/* {v,p,o} → indeks opsi yang benar */
  const prop=!!L.prop;let M;
  if(prop){const n=L.v.length;M=[];for(let m=0;m<(1<<n);m++){const env={};L.v.forEach((x,i)=>env[x]=!!((m>>i)&1));M.push(env)}}
  else M=modelsKat(L.v);
  const ev=(st,m)=>{if(prop){const f=new Function('imp','eq',...L.v,'return ('+st+')');return !!f((a,b)=>!a||b,(a,b)=>a===b,...L.v.map(x=>m[x]))}return benarKat(st,L.v,m)};
  if(L.eq){/* opsi yang setara dengan rumus eq di semua model */return {benar:L.o.map(o=>M.every(m=>ev(o,m)===ev(L.eq,m)))}}
  const sah=M.filter(m=>L.p.every(p=>ev(p,m)));if(!sah.length)return {err:'premis tidak konsisten'};
  const benar=L.o.map(o=>{if(o==='none')return null;if(o.startsWith('pos:')){const s=o.slice(4);return sah.some(m=>ev(s,m))&&!sah.every(m=>ev(s,m))}return sah.every(m=>ev(o,m))});
  const adaPasti=benar.some(x=>x===true);
  return {benar:benar.map((x,i)=>L.o[i]==='none'?!adaPasti:x)}}
/* ---------- pola figural (mesin independen) ---------- */
const SIM={circle:1,square:90,diamond:90,cross:90,hexagon:60,pentagon:72,star:72,triangle:120,arrow:360};
const POSK={TL:[28,28],TR:[72,28],BR:[72,72],BL:[28,72],C:[50,50]};
const LAY={1:[[50,50]],2:[[28,50],[72,50]],3:[[50,27],[27,72],[73,72]],4:[[28,28],[72,28],[28,72],[72,72]]};
const nrm=e=>{const fl=e.fl||'none',sh=e.sh,per=fl==='half'?360:(SIM[sh]||360),r=per===1?0:(((Math.round(e.r||0)%per)+per)%per);
  return [sh,fl,r,Math.round((e.s==null?1:e.s)*100),Math.round(e.x==null?50:e.x),Math.round(e.y==null?50:e.y)].join(':')};
const els=p=>p==null?null:(Array.isArray(p.el)?p.el:Array.isArray(p)?p:[p]);
const key=p=>els(p).map(nrm).sort().join('|');
const nxt=(c,v)=>{const i=c.indexOf(v);if(i<0)throw new Error('nilai '+v+' tidak ada di siklus '+c);return c[(i+1)%c.length]};
function apOp(op,E){/* E: array elemen (salinan) */
  const rot=(x,y,d)=>{const a=d*Math.PI/180,dx=x-50,dy=y-50;return [50+dx*Math.cos(a)-dy*Math.sin(a),50+dx*Math.sin(a)+dy*Math.cos(a)]};
  switch(op.a){
    case 'r':return E.map(e=>({...e,r:(e.r||0)+op.d}));
    case 'fl':return E.map(e=>({...e,fl:nxt(op.c,e.fl||'none')}));
    case 'inv':return E.map(e=>({...e,fl:(e.fl||'none')==='none'?'solid':(e.fl==='solid'?'none':e.fl)}));
    case 'sh':return E.map(e=>({...e,sh:nxt(op.c,e.sh)}));
    case 's':return E.map(e=>({...e,s:nxt(op.c,e.s==null?1:e.s)}));
    case 'pos':return E.map(e=>{const k=Object.keys(POSK).find(k=>POSK[k][0]===Math.round(e.x)&&POSK[k][1]===Math.round(e.y));const n=POSK[nxt(op.c,k)];return {...e,x:n[0],y:n[1]}});
    case 'n':{const n=E.length+op.d;return LAY[n].map(([x,y])=>({...E[0],x,y}))}
    case 'mirp':return E.map(e=>({...e,x:100-(e.x==null?50:e.x),r:e.sh==='arrow'?180-(e.r||0):-(e.r||0)}));
    case 'rotp':return E.map(e=>{const [x,y]=rot(e.x==null?50:e.x,e.y==null?50:e.y,op.d);return {...e,x,y,r:(e.r||0)+op.d}});
    case 'add':return E.concat([op.e]);
    case 'del':return E.slice(0,-1);
  }
  throw new Error('operasi tidak dikenal '+op.a)}
const apply=(ops,p)=>ops.reduce((E,op)=>apOp(op,E),els(p).map(e=>({...e})));
const kunciFig=(ops,p)=>key({el:apply(ops,p)});
function cekFigural(q){const A=q.aturan,F=q.fig,C=F?F.cells:[],O=q.fo,iss=[];
  const kO=O.map(key);if(new Set(kO).size!==5)iss.push('ada dua opsi gambar yang sama');
  let target=null;
  if(A.tp==='serial'){for(let i=0;i+1<C.length&&C[i+1]!=null;i++)if(kunciFig(A.ops,C[i])!==key(C[i+1]))iss.push('sel '+(i+2)+' tidak mengikuti aturan');
    const last=C.filter(x=>x!=null).slice(-1)[0];target=kunciFig(A.ops,last)}
  else if(A.tp==='analogi'){if(kunciFig(A.ops,C[0])!==key(C[1]))iss.push('gambar 2 bukan hasil aturan pada gambar 1');target=kunciFig(A.ops,C[2])}
  else if(A.tp==='matriks'){const n=C.length===4?2:3,at=(r,c)=>C[r*n+c];
    for(let r=0;r<n;r++)for(let c=0;c<n;c++){const x=at(r,c);if(x==null)continue;
      if(c+1<n&&at(r,c+1)!=null&&kunciFig(A.baris,x)!==key(at(r,c+1)))iss.push('baris '+(r+1)+' kolom '+(c+2)+' tidak sesuai');
      if(r+1<n&&at(r+1,c)!=null&&kunciFig(A.kolom,x)!==key(at(r+1,c)))iss.push('baris '+(r+2)+' kolom '+(c+1)+' tidak sesuai')}
    const t1=kunciFig(A.baris,at(n-1,n-2)),t2=kunciFig(A.kolom,at(n-2,n-1));if(t1!==t2)iss.push('aturan baris dan kolom memberi jawaban berbeda');target=t1}
  else if(A.tp==='klasifikasi'){const P=A.ciri,lolos=O.map(p=>{const E=els(p);
      if(P.fl)return E.every(e=>(e.fl||'none')===P.fl);if(P.n)return E.length===P.n;if(P.sisi)return E.every(e=>({triangle:3,square:4,diamond:4,pentagon:5,hexagon:6}[e.sh]||0)%2===(P.sisi==='genap'?0:1));
      if(P.dalam)return E.length===2&&Math.hypot((E[1].x||50)-(E[0].x||50),(E[1].y||50)-(E[0].y||50))<20;
      if(P.totalSisi)return E.reduce((t,e)=>t+({triangle:3,square:4,diamond:4,pentagon:5,hexagon:6}[e.sh]||0),0)===P.totalSisi;
      if(P.seragam)return E.every(e=>e.sh===E[0].sh);
      if(P.cermin)return key({el:apOp({a:'mirp'},E.map(e=>({...e})))})===key({el:E});throw new Error('ciri tidak dikenal')});
    const beda=lolos.map((x,i)=>x?-1:i).filter(i=>i>=0);if(beda.length!==1||beda[0]!==q.k)iss.push('gambar berbeda bukan tepat satu / bukan kunci: '+beda);return iss}
  else if(A.tp==='ketaksamaan'){const ref=F.cells[0],rots=[0,45,90,135,180,225,270,315].map(d=>kunciFig([{a:'rotp',d}],ref));
    const bukan=O.map((p,i)=>rots.includes(key(p))?-1:i).filter(i=>i>=0);if(bukan.length!==1||bukan[0]!==q.k)iss.push('opsi yang bukan rotasi acuan harus tepat satu dan sama dengan kunci: '+bukan);return iss}
  else iss.push('tipe aturan tidak dikenal');
  if(target!=null){const hit=kO.map((x,i)=>x===target?i:-1).filter(i=>i>=0);if(hit.length!==1||hit[0]!==q.k)iss.push('hasil aturan cocok dengan opsi '+hit+' (kunci '+q.k+')')}
  return iss}

(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8765/index.html?tamu');await p.waitForTimeout(300);
const D=await p.evaluate(()=>{const T=window.__T,out={};
  out.kalErr=T.KAL_ERR;out.bp=T.BP;out.ref=T.REF;
  out.q={};out.mods={};out.to=T.TRYOUTS.map(t=>({id:t.id,n:t.n,min:t.min,desc:t.desc,parts:t.parts.map(x=>[x.sub,x.qs.length]),unik:t.unik,baru:t.baru,items:t.items.map(it=>it.q.id||null)}));
  for(const k of ['twk','tiu','tkp']){out.q[k]=T.bankUnik(k).map(r=>{const q=r.q;return {id:r.id,latihan:r.latihan,sk:q.sk,pl:q.pl,lv:q.lv,dk:q.dk,lvLama:q.lvLama,t:q.t,q:q.q,o:q.o,k:q.k,sc:q.sc,rb:q.rb,e:q.e,s:q.s,ref:q.ref,cek:q.cek,ci:q.ci,dekat:q.dekat,cxy:q.cxy,lg:q.lg,aturan:q.aturan,fig:q.fig,fo:q.fo,p53:!!q.p53,ukur:q.ukur,kp:q.kp,tb:q.tb,pb:T.pbOK(k,q)}});
    const C=T.cakupan(k);out['ck_'+k]={pct:C.pct,unik:C.unik,unikLatihan:C.unikLatihan,pola:C.pola,polaTotal:C.polaTotal,lv:C.lv,pb:C.pb,kal:C.kal,dup:C.dup,rows:C.rows.map(r=>({id:r.id,nm:r.nm,kp:r.kp,st:r.st,n:r.n,materi:r.materi,contoh:r.contoh,pola:r.pola.length,polaTotal:r.polaTotal,lv:r.lv,pb:r.pb}))}}
  for(const id in T.MODUL){const M=T.MODUL[id];out.mods[id]={tujuan:M.tujuan.length,strategi:M.strategi.length,salah:M.salah.length,contoh:M.contoh.length,ring:M.ringkasan.length,tips:(M.tips||[]).length,sub:(T.SUBMAT[id]||[]).length,ex:M.contoh.map(c=>({sc:!!c.sc,k:c.k,o:c.o.length,opsi:c.opsi?c.opsi.length:0,rb:c.rb?c.rb.length:0,langkah:c.langkah.length}))}}
  out.figErr=T.FIG_ERR;
  /* Phase 5.3.1: kunci/skor soal yang diaudit, dibaca dari id kanonik (SETS lalu TRYOUTS tanpa skd-2) */
  const peta={};for(const k in T.SETS)T.SETS[k].forEach(s=>s.qs.forEach((q,i)=>{const id=q.id||s.id+'#'+(i+1);if(!(id in peta))peta[id]=q}));
  T.TRYOUTS.filter(t=>t.id!=='skd-2').forEach(t=>t.items.forEach((it,i)=>{const id=it.q.id||t.id+'#'+(i+1);if(!(id in peta))peta[id]=it.q}));
  out.qa531={err:T.QA531_ERR,ids:T.QA531?Object.keys(T.QA531):[],q:{}};
  out.qa531.ids.forEach(id=>{const q=peta[id];out.qa531.q[id]=q?{k:q.sc?'sc'+q.sc.join(''):q.k,st:q.qa531,eLama:!!q.eLama,e:q.e,o:q.o.length}:null});
  out.unit=T.cakupan('twk').unit.map(u=>({id:u.id,kp:u.kp,sk:u.sk,target:u.target,n:u.n,ok:u.ok}));return out});
/* C1 blueprint dan kalibrasi */
const all=['twk','tiu','tkp'].flatMap(k=>D.q[k].map(q=>({...q,sub:k})));
const skSet=k=>new Set(D.bp.sk[k].map(s=>s[0]));
const polaSet=(k,sk)=>new Set((D.bp.pola[k==='twk'?'twk':sk]||[]).map(x=>x[0]));
const band=dk=>{const s=[...String(dk)].reduce((a,c)=>a+(+c),0);return s<=3?'dasar':s<=6?'menengah':s<=9?'sulit':'hots'};
ok('C1 tidak ada entri kalibrasi yang yatim',!D.kalErr.length,D.kalErr.join('; '));
const noSk=all.filter(q=>!skSet(q.sub).has(q.sk));ok('C1 setiap soal punya subkonsep blueprint',!noSk.length,noSk.map(q=>q.id).slice(0,8).join(','));
const noPl=all.filter(q=>!polaSet(q.sub,q.sk).has(q.pl));ok('C1 setiap soal punya pola soal yang terdaftar',!noPl.length,noPl.map(q=>q.id+':'+q.pl).slice(0,8).join(','));
const badDk=all.filter(q=>!/^[012]{7}$/.test(q.dk||''));ok('C1 tujuh skor karakteristik (0–2) tersimpan di setiap soal',!badDk.length,badDk.map(q=>q.id).slice(0,8).join(','));
const badLv=all.filter(q=>q.lv!==band(q.dk));ok('C2 label kesulitan eksplisit dan konsisten dengan skor karakteristik',!badLv.length,badLv.map(q=>q.id+':'+q.lv+'≠'+band(q.dk)).slice(0,8).join(','));
const berubah=all.filter(q=>q.lvLama&&q.lvLama!==q.lv);info('C2 label lama yang dikoreksi setelah kalibrasi',berubah.length+' soal: '+berubah.slice(0,12).map(q=>q.id+' '+q.lvLama+'→'+q.lv).join(', '));
/* C3 cakupan */
for(const k of ['twk','tiu','tkp']){const C=D['ck_'+k];
  ok('C3 '+k.toUpperCase()+' semua subkonsep punya materi di modulnya',C.rows.every(r=>r.materi),C.rows.filter(r=>!r.materi).map(r=>r.id).join(','));
  ok('C3 '+k.toUpperCase()+' semua subkonsep punya contoh penerapan',C.rows.every(r=>r.contoh),C.rows.filter(r=>!r.contoh).map(r=>r.id).join(','));
  info('C3 '+k.toUpperCase()+' cakupan','materi '+C.pct.materi+'% · punya soal '+C.pct.latihan+'% · memenuhi target '+C.pct.target+'% · divalidasi '+C.pct.valid+'% · '+C.unik+' soal unik · pola '+C.pola+'/'+C.polaTotal+' · kesulitan '+JSON.stringify(C.lv)+' · pembahasan lolos '+C.pb+'/'+C.unik)}
/* C4 keunikan */
for(const k of ['twk','tiu','tkp']){const d=D['ck_'+k].dup;ok('C4 '+k.toUpperCase()+' tidak ada soal kembar persis',!d.persis.length,JSON.stringify(d.persis));ok('C4 '+k.toUpperCase()+' tidak ada soal yang hanya diubah redaksinya (kemiripan ≥ 80%)',!d.mirip.length,JSON.stringify(d.mirip))}
const ids=all.map(q=>q.id);ok('C4 ID soal unik',new Set(ids).size===ids.length);
/* C5 hitungan: cek dihitung ulang (tb = isi tabel soal sebagai angka); dekat = kunci adalah opsi terdekat; cxy = pasangan X,Y */
const num=all.filter(q=>q.cek);let numBad=[];num.forEach(q=>{let v;try{v=Function('tb','return ('+q.cek+')')(q.tb?q.tb.r.map(r=>r.map(angka)):null)}catch(e){numBad.push(q.id+': ekspresi rusak');return}
  const opt=q.o.map(angka);if(typeof v!=='number'||!isFinite(v)){numBad.push(q.id+': hasil bukan angka');return}
  if(q.dekat){const d=opt.map(x=>isNaN(x)?Infinity:Math.abs(x-v)),m=Math.min(...d);if(d[q.k]!==m||d.filter(x=>x===m).length>1)numBad.push(q.id+': '+v+' tidak paling dekat ke kunci '+q.o[q.k])}
  else{if(!(Math.abs(opt[q.k]-v)<1e-6))numBad.push(q.id+': hitung '+v+' ≠ kunci '+q.o[q.k]);
    const sama=opt.filter((x,i)=>i!==q.k&&Math.abs(x-v)<1e-6);if(sama.length)numBad.push(q.id+': opsi lain bernilai sama')}});
const xy=all.filter(q=>q.cxy);xy.forEach(q=>{let P;try{P=Function('return ('+q.cxy+')')()}catch(e){numBad.push(q.id+': cxy rusak');return}
  if(!Array.isArray(P)||!P.length){numBad.push(q.id+': cxy kosong');return}
  const rel=P.map(([x,y])=>Math.abs(x-y)<1e-9?'=':x>y?'>':'<'),u=[...new Set(rel)],want=u.length>1?'tidak dapat ditentukan':'X '+u[0]+' Y';
  const hit=q.o.map((o,i)=>o.includes(want)?i:-1).filter(i=>i>=0);if(hit.length!==1||hit[0]!==q.k)numBad.push(q.id+': hubungan '+want+' bukan kunci')});
ok('C5 kunci soal hitungan diverifikasi ulang dengan perhitungan ('+num.length+' hitung + '+xy.length+' X–Y)',!numBad.length&&num.length>=60,numBad.slice(0,6).join('; ')||String(num.length));
/* C6 logika */
const lg=all.filter(q=>q.lg);let lgBad=[];lg.forEach(q=>{try{const r=cekLogika(q.lg);if(r.err){lgBad.push(q.id+': '+r.err);return}const bnr=r.benar.map((x,i)=>x?i:-1).filter(i=>i>=0);if(bnr.length!==1||bnr[0]!==q.k)lgBad.push(q.id+': opsi benar '+bnr+' kunci '+q.k)}catch(e){lgBad.push(q.id+': '+e.message)}});
ok('C6 kunci silogisme/logika dibuktikan dengan semua model himpunan ('+lg.length+' soal)',!lgBad.length&&lg.length>=15,lgBad.slice(0,6).join('; ')||String(lg.length));
/* C6b analitis: ci = pencarian semua susunan (brute force) yang mengembalikan indeks opsi benar */
const an=all.filter(q=>q.ci);let anBad=[];an.forEach(q=>{let v;try{v=Function('return ('+q.ci+')')()}catch(e){anBad.push(q.id+': ekspresi rusak');return}if(v!==q.k)anBad.push(q.id+': pencarian memberi '+v+', kunci '+q.k)});
ok('C6 kunci penalaran analitis dibuktikan dengan pencarian semua susunan ('+an.length+' soal)',!anBad.length,anBad.join('; ')||String(an.length));
/* C7 figural */
ok('C7 data figural valid',!D.figErr.length,D.figErr.slice(0,4).join('; '));
const fig=all.filter(q=>q.fig||q.fo);const figNew=fig.filter(q=>q.p53);let figBad=[];
figNew.forEach(q=>{if(!q.aturan){figBad.push(q.id+': tanpa aturan');return}try{const iss=cekFigural(q);if(iss.length)figBad.push(q.id+': '+iss.join(', '))}catch(e){figBad.push(q.id+': '+e.message)}});
ok('C7 kunci figural baru diverifikasi dengan mesin pola independen ('+figNew.length+' soal)',!figBad.length&&figNew.length>=20,figBad.slice(0,6).join('; ')||String(figNew.length));
ok('C7 semua soal figural punya 5 opsi gambar',fig.every(q=>q.fo&&q.fo.length===5));
/* C8 TKP */
const tkp=D.q.tkp;const tkBad=tkp.filter(q=>!(q.sc&&q.sc.length===5&&q.sc.every(v=>Number.isInteger(v)&&v>=1&&v<=5)&&q.sc.filter(v=>v===5).length===1&&(q.k==null||q.sc[q.k]===5)&&q.rb&&q.rb.length===5&&q.rb.every(x=>String(x).trim().length>=15)));
ok('C8 rubrik TKP: skor 1–5, tepat satu skor 5 = kunci, alasan di kelima opsi',!tkBad.length,tkBad.map(q=>q.id).slice(0,8).join(','));
const kembar=tkp.filter(q=>new Set(q.sc).size<5);info('C8 soal TKP dengan skor kembar beralasan (diizinkan sejak Phase 5.3)',kembar.length+' soal: '+kembar.map(q=>q.id).join(', '));
const tkpNew=tkp.filter(q=>q.p53);ok('C8 kasus TKP baru menyebut kompetensi yang diukur dan pelajaran kasus',tkpNew.every(q=>q.ukur&&/Pelajaran/.test(q.e)),String(tkpNew.length));
/* C9 rujukan TWK */
const twk=D.q.twk;const salahBPK=twk.filter(q=>/23E/.test(q.e)&&/tindak ?lanjut|menindaklanjuti|ditindaklanjuti/i.test(q.e)&&!/(UU|Undang-Undang) Nomor 15 Tahun 2004 Pasal 20/.test(q.e));
ok('C9 tindak lanjut rekomendasi BPK dirujuk ke UU 15/2004 Pasal 20, bukan hanya Pasal 23E',!salahBPK.length,salahBPK.map(q=>q.id).join(','));
const refBad=all.filter(q=>q.ref&&q.ref.some(r=>!D.ref[r]));ok('C9 setiap rujukan regulasi menunjuk daftar REF yang sudah dicek',!refBad.length,refBad.map(q=>q.id).join(','));
ok('C9 setiap REF punya tautan resmi https',Object.values(D.ref).every(r=>/^https:\/\//.test(r.url)));
const perluReview=Object.entries(D.ref).filter(([k,r])=>/belum/.test(r.cek)).map(([k])=>k);info('C9 rujukan yang ditandai perlu review',perluReview.join(', ')||'tidak ada');
const tanpaRef=all.filter(q=>q.p53&&q.sub==='twk'&&/(UU|UUD|Undang-Undang)[^.]{0,40}Pasal/.test(q.e)&&!(q.ref&&q.ref.length));ok('C9 soal TWK baru yang mengutip pasal menyimpan rujukan resmi',!tanpaRef.length,tanpaRef.map(q=>q.id).join(','));
const foSama=all.filter(q=>q.fo&&new Set(q.o).size!==q.o.length);ok('C7 teks alternatif kelima opsi gambar berbeda (pembaca layar)',!foSama.length,foSama.map(q=>q.id).join(','));
/* C10 pembahasan */
const newQ=all.filter(q=>q.p53);const pbBad=newQ.filter(q=>!q.pb);ok('C10 semua soal baru lolos cek mutu pembahasan ('+newQ.length+' soal)',!pbBad.length,pbBad.map(q=>q.id).slice(0,8).join(','));
const twkNew=newQ.filter(q=>q.sub==='twk');ok('C10 pembahasan TWK baru memuat konsep, alasan, opsi lain, dan penerapan',twkNew.every(q=>/Konsep/.test(q.e)&&/Opsi lain/.test(q.e)&&/Penerapan/.test(q.e)),twkNew.filter(q=>!(/Konsep/.test(q.e)&&/Opsi lain/.test(q.e)&&/Penerapan/.test(q.e))).map(q=>q.id).slice(0,6).join(','));
const tiuNew=newQ.filter(q=>q.sub==='tiu');ok('C10 pembahasan TIU baru memuat informasi awal, metode, dan langkah',tiuNew.every(q=>/Diketahui|Informasi/.test(q.e)&&/Metode|Aturan|Konsep/.test(q.e)&&/Langkah/.test(q.e)),tiuNew.filter(q=>!(/Diketahui|Informasi/.test(q.e)&&/Metode|Aturan|Konsep/.test(q.e)&&/Langkah/.test(q.e))).map(q=>q.id).slice(0,6).join(','));
info('C10 soal lama yang pembahasannya belum lolos cek mutu (diperdalam bertahap)',all.filter(q=>!q.p53&&!q.pb).length+' soal');
/* C11 tryout */
const S1=D.to.find(t=>t.id==='skd-1'),S2=D.to.find(t=>t.id==='skd-2');
ok('C11 simulasi lengkap 30/35/45, 110 soal, 100 menit',[S1,S2].every(t=>t.n===110&&t.min===100&&JSON.stringify(t.parts)===JSON.stringify([['twk',30],['tiu',35],['tkp',45]])));
ok('C11 jumlah soal unik dihitung terpisah per tryout',D.to.every(t=>t.unik===t.n&&typeof t.baru==='number'),D.to.map(t=>t.id+':'+t.n+'/'+t.unik+'/baru '+t.baru).join(' '));
ok('C11 SKD 2 tidak disebut menambah soal unik (0 soal baru, deskripsi jujur)',S2.baru===0&&/bukan tambahan soal unik/.test(S2.desc),S2.baru+' | '+S2.desc);
/* C12 struktur modul */
const mods=Object.entries(D.mods);const modBad=mods.filter(([id,m])=>!(m.tujuan>=2&&m.strategi>=2&&m.salah>=1&&m.ring>=2&&m.tips>=2&&m.contoh>=2));
ok('C12 setiap modul: tujuan, strategi, tips, kesalahan umum, ringkasan, minimal dua contoh terurai',!modBad.length,modBad.map(([id,m])=>id+JSON.stringify(m)).slice(0,4).join(' '));
const exBad=mods.flatMap(([id,m])=>m.ex.map((x,j)=>[id+'-'+j,x])).filter(([id,x])=>!(x.o===5&&x.langkah>=1&&(x.sc?x.rb===5:x.opsi===5)));ok('C12 contoh terurai lengkap (5 opsi, langkah, alasan tiap opsi)',!exBad.length,exBad.map(x=>x[0]).join(','));
/* C13 tampilan */
await p.goto('http://localhost:8765/index.html?tamu#kurikulum-tiu');await p.waitForTimeout(250);await p.click('[data-kv="sk"]');await p.waitForTimeout(250);
const v=await p.evaluate(()=>({kart:!!document.querySelector('#app .kpi'),rows:document.querySelectorAll('#app details[id^="ck-"]').length,txt:document.querySelector('#app').innerText.slice(0,4000)}));
ok('C13 tampilan subkonsep & cakupan TIU (ringkasan + baris per subkonsep)',v.kart&&v.rows===D.bp.sk.tiu.length,v.rows+' baris');
await p.goto('http://localhost:8765/index.html?tamu#materi-tiu');await p.waitForTimeout(250);
const pm=await p.evaluate(()=>{const d=document.querySelector('#d-tiu-deret');if(d)d.open=true;return {peta:!!document.querySelector('.mpeta'),sub:document.querySelectorAll('.msub').length,tips:!!document.querySelector('.mtips')}});
ok('C13 modul menampilkan peta submateri, submateri, dan tips',pm.peta&&pm.sub>0&&pm.tips,JSON.stringify(pm));
/* jawab salah dua soal silogisme lalu cek rekomendasi */
await p.evaluate(()=>{const T=window.__T,P=T.P;let n=0;for(const st of T.SETS.tiu)st.qs.forEach((q,i)=>{if(q.sk==='v-silogisme'&&n<3){(P.ans[st.id]=P.ans[st.id]||{})[i]=(q.k+1)%5;n++}})});
await p.goto('http://localhost:8765/index.html?tamu#statistik');await p.waitForTimeout(300);
const rk=await p.evaluate(()=>{const t=document.querySelector('#app').innerText;return {ada:/Rekomendasi belajar/.test(t),silo:/Silogisme/.test(t),btn:document.querySelectorAll('[data-rk]').length}});
ok('C13 Statistik merekomendasikan subkonsep lemah (silogisme dijawab salah)',rk.ada&&rk.silo&&rk.btn>0,JSON.stringify(rk));
for(const w of [360,1366]){await p.setViewportSize({width:w,height:800});await p.goto('http://localhost:8765/index.html?tamu#kurikulum-twk');await p.waitForTimeout(200);await p.click('[data-kv="sk"]');await p.waitForTimeout(200);
  const sx=await p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);ok('C13 tanpa gulir samping di '+w+' px',sx<=1,String(sx))}
/* C15 Phase 5.3.1: audit soal lama, kunci terkunci, unit TWK */
const KS=JSON.parse(require('fs').readFileSync(require('path').join(__dirname,'kunci-531.json'),'utf8'));const QA=D.qa531;
ok('C15 overlay audit 5.3.1 terpasang tanpa galat',QA.err&&!QA.err.length&&QA.ids.length>=180,(QA.err||['QA531 tidak ada']).slice(0,4).join('; ')+' · '+QA.ids.length+' entri');
const idKS=Object.keys(KS).sort(),idQA=[...QA.ids].sort();ok('C15 snapshot kunci dan overlay audit memuat id yang persis sama',JSON.stringify(idKS)===JSON.stringify(idQA),idKS.filter(x=>!idQA.includes(x)).concat(idQA.filter(x=>!idKS.includes(x))).slice(0,6).join(','));
const hilang=Object.keys(KS).filter(id=>!QA.q[id]);ok('C15 setiap soal dalam snapshot kunci ikut diaudit',!hilang.length,hilang.slice(0,6).join(','));
const kUbah=Object.keys(KS).filter(id=>QA.q[id]&&String(QA.q[id].k)!==String(KS[id]));ok('C15 audit tidak mengubah kunci atau skor TKP ('+Object.keys(KS).length+' soal dibandingkan dengan snapshot sebelum audit)',!kUbah.length,kUbah.map(id=>id+':'+KS[id]+'→'+QA.q[id].k).slice(0,6).join(','));
const ST=['valid','koreksi-pembahasan','substantif','review-rubrik','ambigu-diperbaiki'];const stBad=QA.ids.filter(id=>!QA.q[id]||!ST.includes(QA.q[id].st)||!QA.q[id].eLama);
ok('C15 setiap soal yang diaudit berstatus kategori audit dan menyimpan pembahasan lama',!stBad.length,stBad.slice(0,6).join(','));
const lamaGagal=all.filter(q=>!q.p53&&!q.pb);ok('C15 semua soal lama lolos cek mutu pembahasan',!lamaGagal.length,lamaGagal.map(q=>q.id).slice(0,8).join(','));
const stN={};QA.ids.forEach(id=>{const x=QA.q[id]&&QA.q[id].st;stN[x]=(stN[x]||0)+1});info('C15 kategori audit',JSON.stringify(stN));
const skU=D.unit.flatMap(u=>u.sk),skT=D.bp.sk.twk.map(s=>s[0]);ok('C15 setiap subkonsep TWK masuk tepat satu unit pembelajaran',skU.length===new Set(skU).size&&skT.every(x=>skU.includes(x))&&skU.every(x=>skT.includes(x)),skT.filter(x=>!skU.includes(x)).join(','));
ok('C15 setiap unit TWK memakai kompetensi resmi',D.unit.every(u=>['nasionalisme','integritas','belanegara','konsensus','bahasa'].includes(u.kp)),D.unit.map(u=>u.kp).join(','));
info('C15 unit TWK memenuhi target',D.unit.filter(u=>u.ok).length+'/'+D.unit.length+' · '+D.unit.map(u=>u.id+' '+u.n+'/'+u.target).join(', '));
ok('C14 tidak ada error JavaScript',!errs.length,errs.slice(0,3).join(' | '));
console.log(res.join('\n'));await b.close();process.exitCode=res.some(r=>r.startsWith('GAGAL'))?1:0})().catch(e=>{console.log(res.join('\n'));console.error(e);process.exit(1)});
