// Skenario 2: login/logout/sinkron dengan Firebase TIRUAN (modul palsu, bukan Firebase produksi)
const {chromium}=require('playwright');
const U='http://127.0.0.1:8765/index.html';
const res=[];const ok=(n,c,i='')=>res.push((c?'LULUS ':'GAGAL ')+n+(i?' — '+i:''));
const APP=`export function initializeApp(c){return {c}}`;
const AUTH=`const S=window.__FAKE;let cbs=[];
export function getAuth(){return {}}
export class GoogleAuthProvider{}
export function onAuthStateChanged(a,cb){cbs.push(cb);setTimeout(()=>cb(S.user),0)}
export async function signInWithPopup(){S.user=S.next;localStorage.setItem('__fakeUser',JSON.stringify(S.user));cbs.forEach(cb=>cb(S.user));return {user:S.user}}
export async function signOut(){S.user=null;localStorage.removeItem('__fakeUser');cbs.forEach(cb=>cb(null))}`;
const FS=`const S=window.__FAKE;
export function getFirestore(){return {}}
export function doc(db,c,id){return c+'/'+id}
export function serverTimestamp(){return 'ts'}
function allowed(p){const u=S.user;return u&&u.email===S.allowed&&p==='users/'+u.uid}
export async function getDoc(p){if(!allowed(p)){const e=new Error('denied');e.code='permission-denied';throw e}
  const db=JSON.parse(localStorage.getItem('__fakeDB')||'{}');const d=db[p];return {exists:()=>!!d,data:()=>d}}
export async function setDoc(p,data,o){if(S.offline){const e=new Error('unavailable');e.code='unavailable';throw e}
  if(!allowed(p)){const e=new Error('denied');e.code='permission-denied';throw e}
  const db=JSON.parse(localStorage.getItem('__fakeDB')||'{}');db[p]=Object.assign({},db[p]||{},data);localStorage.setItem('__fakeDB',JSON.stringify(db))}`;
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844}});
await ctx.route(/gstatic\.com\/firebasejs\/.*\/firebase-app\.js/,r=>r.fulfill({contentType:'text/javascript',body:APP,headers:{'access-control-allow-origin':'*'}}));
await ctx.route(/gstatic\.com\/firebasejs\/.*\/firebase-auth\.js/,r=>r.fulfill({contentType:'text/javascript',body:AUTH,headers:{'access-control-allow-origin':'*'}}));
await ctx.route(/gstatic\.com\/firebasejs\/.*\/firebase-firestore\.js/,r=>r.fulfill({contentType:'text/javascript',body:FS,headers:{'access-control-allow-origin':'*'}}));
await ctx.addInitScript(()=>{window.__FAKE={allowed:'randy@x.com',user:JSON.parse(localStorage.getItem('__fakeUser')||'null'),next:{uid:'R',email:'randy@x.com',displayName:'Randy',photoURL:''}}});
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
const R={uid:'R',email:'randy@x.com',displayName:'Randy',photoURL:''},X={uid:'X',email:'lain@x.com',displayName:'Lain',photoURL:''};
await p.goto(U);await p.waitForTimeout(400);
ok('S2 layar login tampil',await p.locator('#gIn').count()===1);
await p.click('#gIn');await p.waitForTimeout(400);
ok('S2 profil wajib setelah login pertama',await p.locator('#pSave').count()===1);
await p.fill('#pNama','Randy');await p.click('#pJen [data-j="S1"]');await p.selectOption('#pJur','Ilmu Politik');await p.click('#pSave');await p.waitForTimeout(400);
const sid=await p.evaluate(()=>window.__T.SETS.twk[0].id);
await p.goto(U+'#soal-'+sid);await p.waitForTimeout(300);await p.click('[data-o="0"]');await p.waitForTimeout(3600);
let db=await p.evaluate(()=>JSON.parse(localStorage.getItem('__fakeDB')||'{}'));
ok('S2 progres terkirim ke akun (≈3 detik)',!!db['users/R']&&JSON.parse(db['users/R'].progres).ans[sid][0]===0);
// logout
await p.goto(U+'#pengaturan');await p.waitForTimeout(300);await p.click('#aOut');await p.waitForTimeout(500);
ok('S2 logout: data lokal akun dihapus setelah tersinkron',await p.evaluate(()=>!localStorage.getItem('skd-belajar-v1')));
// login again
await p.click('#gIn');await p.waitForTimeout(500);
ok('S2 login lagi: progres kembali dari akun',await p.evaluate(id=>{const s=JSON.parse(localStorage.getItem('skd-belajar-v1'));return s&&s.ans[id]&&s.ans[id][0]===0},sid));
// sync failure message
await p.evaluate(()=>window.__FAKE.offline=true);
await p.goto(U+'#soal-'+sid);await p.waitForTimeout(300);await p.click('#next');await p.click('[data-o="1"]');
const toastTxt=await p.waitForSelector('.toast:has-text("Gagal sinkron")',{timeout:6000}).then(()=>true).catch(()=>false);
ok('S2 sinkron gagal → pesan informatif',toastTxt);
ok('S2 sinkron gagal → progres tetap di perangkat',await p.evaluate(id=>JSON.parse(localStorage.getItem('skd-belajar-v1')).ans[id][1]===1,sid));
await p.evaluate(()=>window.__FAKE.offline=false);
await p.goto(U+'#soal-'+sid);await p.waitForTimeout(200);await p.click('#next');await p.click('#next');await p.click('[data-o="2"]');
const back=await p.waitForSelector('.toast:has-text("berhasil lagi")',{timeout:6000}).then(()=>true).catch(()=>false);
ok('S2 sinkron pulih → pesan berhasil',back);
// denied account while Randy has unsynced local data
await p.evaluate(()=>window.__FAKE.offline=true);
await p.click('#next');await p.click('[data-o="3"]');await p.waitForTimeout(300);
await p.evaluate(()=>{window.__FAKE.offline=false});const snap=await p.evaluate(id=>JSON.stringify(JSON.parse(localStorage.getItem('skd-belajar-v1')).ans[id]),sid);
// force switch to other account: sign out via SDK only (simulate session expired), then login as X
await p.evaluate(x=>{window.__FAKE.next=x;window.__FAKE.user=null;localStorage.removeItem('__fakeUser')},X);
await p.reload();await p.waitForTimeout(500);await p.evaluate(x=>{window.__FAKE.next=x},X);
if(await p.locator('#gIn').count())await p.click('#gIn');await p.waitForTimeout(500);
ok('S4 akun lain (email tidak diizinkan) ditolak',(await p.locator('#app').innerText()).includes('belum diizinkan'));
await p.click('#gOut');await p.waitForTimeout(500);
ok('S4 keluar dari akun ditolak TIDAK menghapus progres Randy yang belum tersinkron',await p.evaluate(a=>{const s=JSON.parse(localStorage.getItem('skd-belajar-v1')||'null');return !!s&&JSON.stringify(s.ans[a[0]])===a[1]},[sid,snap]));
await p.evaluate(x=>{window.__FAKE.next=x},R);await p.click('#gIn');await p.waitForTimeout(600);
db=await p.evaluate(()=>JSON.parse(localStorage.getItem('__fakeDB')||'{}'));
ok('S2 Randy login lagi → progres lokal terbaru ikut terkirim',JSON.stringify(JSON.parse(db['users/R'].progres).ans[sid])===snap);
// account switch allowed user Y (simulate 2 allowed? emulate other uid allowed)
await p.evaluate(()=>{window.__FAKE.allowed='y@x.com'});
await p.evaluate(()=>{window.__FAKE.next={uid:'Y',email:'y@x.com',displayName:'Y',photoURL:''};window.__FAKE.user=null;localStorage.removeItem('__fakeUser')});
await p.reload();await p.waitForTimeout(400);await p.evaluate(()=>{window.__FAKE.allowed='y@x.com';window.__FAKE.next={uid:'Y',email:'y@x.com',displayName:'Y',photoURL:''}});await p.click('#gIn');await p.waitForTimeout(600);
ok('S2 ganti akun: progres akun sebelumnya dicadangkan, tidak hilang',await p.evaluate(()=>!!localStorage.getItem('skd-cadangan-R')));
ok('S2 ganti akun: akun baru tidak melihat progres akun lama',await p.evaluate(id=>{const s=JSON.parse(localStorage.getItem('skd-belajar-v1'));return !s.ans[id]},sid));
// reset keeps profile
await p.evaluate(()=>window.__FAKE.allowed='randy@x.com');
ok('Tidak ada error JavaScript',errs.length===0,errs.join(' | '));
console.log(res.join('\n'));await b.close()})().catch(e=>{console.log(res.join('\n'));console.error(e);process.exit(1)});
