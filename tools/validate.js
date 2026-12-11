// 檢查 index.html 的資料和程式沒有壞掉：node tools/validate.js
const vm=require("vm");const {load}=require("./lib");
const {s,D,GEO,AREAS}=load();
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
[...s.matchAll(/<script>([\s\S]*?)<\/script>/g)].forEach((m,i)=>{try{new vm.Script(m[1])}catch(e){errs.push(`第 ${i+1} 個 <script> 語法錯誤：`+e.message)}});
warn.forEach(w=>console.log("提醒："+w));
if(errs.length){errs.forEach(e=>console.error("錯誤："+e));process.exit(1)}
console.log(`OK：${D.length} 個地點`);
