const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.goto('file://'+process.argv[2]+'?tamu');
const r=await p.evaluate(()=>{const T=window.__T,out=[];
 const chk=(where,q)=>{const iss=[];
  if(!q.q||!q.q.trim())iss.push('teks soal kosong');
  if(!Array.isArray(q.o)||q.o.length!==5)iss.push('opsi bukan 5');
  if(new Set(q.o.map(x=>x.trim().toLowerCase())).size!==q.o.length)iss.push('opsi kembar');
  if(q.sc){/* Phase 5.3: skor kembar di bawah 5 boleh (beralasan di rb); tetap 5 bilangan bulat 1–5 dan tepat satu skor 5 */if(q.sc.length!==5||q.sc.some(v=>!Number.isInteger(v)||v<1||v>5)||q.sc.filter(v=>v===5).length!==1)iss.push('skor TKP tidak valid: '+q.sc);if(q.k!=null&&q.sc[q.k]!==5)iss.push('k TKP != skor 5');if(new Set(q.sc).size<q.sc.length&&!(Array.isArray(q.rb)&&q.rb.length===5&&q.rb.every(x=>typeof x==='string'&&x.trim().length>=10)))iss.push('skor kembar tanpa alasan per opsi (rb)')}
  else if(!(q.k>=0&&q.k<5))iss.push('kunci di luar rentang');
  if(!q.e||q.e.length<15)iss.push('pembahasan kosong/pendek');
  if(iss.length)out.push(where+' ['+q.t+'] '+q.q.slice(0,60)+' :: '+iss.join('; '))};
 let n=0;for(const k in T.SETS)T.SETS[k].forEach(s=>s.qs.forEach((q,i)=>{n++;chk(s.id+'#'+(i+1),q)}));
 T.TRYOUTS.forEach(t=>t.items.forEach((it,i)=>{n++;chk(t.id+'#'+(i+1),it.q)}));
 // duplicates (soal figural dibedakan oleh gambarnya). Rujukan ke objek soal yang sama (twk-1, skd-2) bukan duplikat.
 const seen={},obj=new Set(),add=(q,where)=>{if(obj.has(q))return;obj.add(q);const key=q.q+(q.fig?JSON.stringify([q.fig,q.fo]):'');(seen[key]=seen[key]||[]).push(where)};
 for(const k in T.SETS)T.SETS[k].forEach(s=>s.qs.forEach((q,i)=>add(q,s.id+'#'+(i+1))));
 T.TRYOUTS.forEach(t=>t.items.forEach((it,i)=>add(it.q,t.id+'#'+(i+1))));
 const dup=Object.entries(seen).filter(([q,v])=>v.length>1).map(([q,v])=>v.join(',')+' :: '+q.slice(0,50));
 const sizes=T.TRYOUTS.map(t=>t.id+': '+t.parts.map(p=>p.sub+p.qs.length).join('/')+' amb='+JSON.stringify(t.amb));
 return {n,unik:obj.size,out,dup,sizes}});
console.log(JSON.stringify(r,null,1));await b.close();
/* Phase 5.3: uji bank sekarang GAGAL bila ada soal bermasalah atau duplikat (dulu hanya dicetak). */
if(r.out.length||r.dup.length){console.log('GAGAL bank soal: '+r.out.length+' masalah, '+r.dup.length+' duplikat');process.exit(1)}else console.log('LULUS bank soal: '+r.unik+' soal unik, tanpa masalah dan duplikat')})();
