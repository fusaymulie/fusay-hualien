// 檢查 index.html 的資料和程式沒有壞掉：node tools/validate.js
const vm=require("vm");const {load,loadTrips}=require("./lib");
const {s,D,GEO,AREAS}=load(),{t:tripHtml,FIX,LIKE}=loadTrips();
const errs=[],warn=[],names=new Set(),areas=new Set(AREAS.map(a=>a[0]).concat(["遊程"]));
D.forEach((d,i)=>{const n=`第 ${i+1} 列（${d&&d[2]}）`;
  if(!Array.isArray(d)||d.length!==10){errs.push(n+"欄位數不是 10");return}
  if(!areas.has(d[0]))errs.push(n+"分區不存在："+d[0]);
  if(!/^[A-Za-z0-9_-]{8,}$/.test(d[6]))errs.push(n+"影片代碼不對："+d[6]);
  if(!d[2]||!d[7])errs.push(n+"缺店名或 Google 搜尋字");
  if(names.has(d[2]))errs.push(n+"店名重複");names.add(d[2]);
  if(!GEO[d[7]])warn.push(n+"沒有座標，地圖放大時會略過");});
// 下拉選單的類別（CAT）：店名都要在 D 裡
{const cm=s.match(/const CAT=(\{.*?\});/);if(!cm)errs.push("找不到 CAT（下拉選單類別）");
  else for(const [c,l] of Object.entries(Function("return "+cm[1])()))for(const n of l)if(!names.has(n))errs.push(`類別「${c}」找不到店名：`+n)}
// 遊程推薦（TOURS）、三天兩夜怎麼玩（TRIP3）：店名都要在 D 裡
for(const [k,label] of [["TOURS","遊程推薦"],["TRIP3","三天兩夜怎麼玩"]]){const tm=s.match(new RegExp(`const ${k}=(\\[[\\s\\S]*?\\])\\.map`));
  if(!tm){errs.push(`找不到 ${k}（${label}）`);continue}
  Function("return "+tm[1])().forEach(t=>{if(!names.has(t[0]))errs.push(label+"找不到店名："+t[0])})}
// 花蓮怎麼玩（trip/index.html）：FIX、LIKE 裡的店名都要在 D 裡（店名改了要一起改）
for(const n of Object.keys(FIX))if(!names.has(n))errs.push("行程規劃 FIX 找不到店名："+n);
for(const [k,list] of Object.entries(LIKE))for(const n of list)if(!names.has(n))errs.push(`行程規劃 LIKE.${k} 找不到店名：`+n);
if(!Object.keys(LIKE).length)errs.push("trip/index.html 找不到 LIKE");
[...tripHtml.matchAll(/<script>([\s\S]*?)<\/script>/g)].forEach((m,i)=>{try{new vm.Script(m[1])}catch(e){errs.push(`trip/index.html 第 ${i+1} 個 <script> 語法錯誤：`+e.message)}});
[...s.matchAll(/<script>([\s\S]*?)<\/script>/g)].forEach((m,i)=>{try{new vm.Script(m[1])}catch(e){errs.push(`第 ${i+1} 個 <script> 語法錯誤：`+e.message)}});
warn.forEach(w=>console.log("提醒："+w));
if(errs.length){errs.forEach(e=>console.error("錯誤："+e));process.exit(1)}
console.log(`OK：${D.length} 個地點`);
