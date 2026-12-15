const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.goto('file://'+process.argv[2]+'?tamu');
const r=await p.evaluate(()=>{const T=window.__T,out=[];
 const chk=(where,q)=>{const iss=[];
  if(!q.q||!q.q.trim())iss.push('teks soal kosong');
  if(!Array.isArray(q.o)||q.o.length!==5)iss.push('opsi bukan 5');
  if(new Set(q.o.map(x=>x.trim().toLowerCase())).size!==q.o.length)iss.push('opsi kembar');
  if(q.sc){const s=[...q.sc].sort().join();if(s!=='1,2,3,4,5')iss.push('skor TKP bukan 1-5: '+q.sc);if(q.k!=null&&q.sc[q.k]!==5)iss.push('k TKP != skor 5')}
  else if(!(q.k>=0&&q.k<5))iss.push('kunci di luar rentang');
  if(!q.e||q.e.length<15)iss.push('pembahasan kosong/pendek');
  if(iss.length)out.push(where+' ['+q.t+'] '+q.q.slice(0,60)+' :: '+iss.join('; '))};
 let n=0;for(const k in T.SETS)T.SETS[k].forEach(s=>s.qs.forEach((q,i)=>{n++;chk(s.id+'#'+(i+1),q)}));
 T.TRYOUTS.forEach(t=>t.items.forEach((it,i)=>{n++;chk(t.id+'#'+(i+1),it.q)}));
 // duplicates (soal figural dibedakan oleh gambarnya, bukan hanya teks perintahnya)
 const seen={};for(const k in T.SETS)T.SETS[k].forEach(s=>s.qs.forEach((q,i)=>{{const key=q.q+(q.fig?JSON.stringify([q.fig,q.fo]):'');(seen[key]=seen[key]||[]).push(s.id+'#'+(i+1))}}));
 T.TRYOUTS.filter(t=>t.id!=='twk-1').forEach(t=>t.items.forEach((it,i)=>{(seen[it.q.q]=seen[it.q.q]||[]).push(t.id+'#'+(i+1))}));
 const dup=Object.entries(seen).filter(([q,v])=>v.length>1).map(([q,v])=>v.join(',')+' :: '+q.slice(0,50));
 const sizes=T.TRYOUTS.map(t=>t.id+': '+t.parts.map(p=>p.sub+p.qs.length).join('/')+' amb='+JSON.stringify(t.amb));
 return {n,out,dup,sizes}});
console.log(JSON.stringify(r,null,1));await b.close()})();
