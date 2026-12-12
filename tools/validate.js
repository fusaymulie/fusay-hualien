// 檢查 index.html 的資料和程式沒有壞掉：node tools/validate.js
const vm=require("vm");const {load,loadTrips}=require("./lib");
const {s,D,GEO,AREAS,NOTE}=load(),{t:tripHtml,TRIPS}=loadTrips();
const errs=[],warn=[],names=new Set(),areas=new Set(AREAS.map(a=>a[0]).concat(["遊程"]));
D.forEach((d,i)=>{const n=`第 ${i+1} 列（${d&&d[2]}）`;
  if(!Array.isArray(d)||d.length!==10){errs.push(n+"欄位數不是 10");return}
  if(!areas.has(d[0]))errs.push(n+"分區不存在："+d[0]);
  if(!/^[A-Za-z0-9_-]{8,}$/.test(d[6]))errs.push(n+"影片代碼不對："+d[6]);
  if(!d[2]||!d[7])errs.push(n+"缺店名或 Google 搜尋字");
  if(names.has(d[2]))errs.push(n+"店名重複");names.add(d[2]);
  if(!GEO[d[7]])warn.push(n+"沒有座標，地圖放大時會略過");});
const tm=s.match(/const TOURS=(\[[\s\S]*?\])\.map/);
if(tm)Function("return "+tm[1])().forEach(t=>{if(!names.has(t[0]))errs.push("遊程找不到店名："+t[0])});
// 花蓮怎麼玩（trip/index.html）：每一站的店名都要在 D 裡；寵物友善行程只能排資料有寫「寵物友善」的店
const row=n=>D.find(d=>d[2]===n),isPet=d=>/寵物友善/.test([d[3],d[4],d[5],NOTE[d[2]]||""].join(" "));
for(const [k,t] of Object.entries(TRIPS)){if(!/^[23]-(couple|family|kids|pet)$/.test(k))errs.push("行程代碼不對："+k);
  const pet=k.endsWith("-pet"),chk=(n,where)=>{const d=row(n);if(!d)errs.push(`行程 ${k} ${where}找不到店名：`+n);else if(pet&&!isPet(d))errs.push(`行程 ${k} ${where}不是寵物友善（資料沒寫）：`+n)};
  (t.days||[]).forEach((day,i)=>day[1].forEach(x=>chk(x[1],`第 ${i+1} 天`)));
  if(t.stay&&t.stay[1])chk(t.stay[1],"住宿")}
[...tripHtml.matchAll(/<script>([\s\S]*?)<\/script>/g)].forEach((m,i)=>{try{new vm.Script(m[1])}catch(e){errs.push(`trip/index.html 第 ${i+1} 個 <script> 語法錯誤：`+e.message)}});
[...s.matchAll(/<script>([\s\S]*?)<\/script>/g)].forEach((m,i)=>{try{new vm.Script(m[1])}catch(e){errs.push(`第 ${i+1} 個 <script> 語法錯誤：`+e.message)}});
warn.forEach(w=>console.log("提醒："+w));
if(errs.length){errs.forEach(e=>console.error("錯誤："+e));process.exit(1)}
console.log(`OK：${D.length} 個地點`);
