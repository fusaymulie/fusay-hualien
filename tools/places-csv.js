// 由 index.html 產生 places.csv（Google 我的地圖透過試算表讀這個檔）：node tools/places-csv.js
const fs=require("fs"),path=require("path");const {ROOT,load}=require("./lib");
const {D,TT,SHOW,DISP}=load();
const q=v=>'"'+String(v).replace(/"/g,'""')+'"';
const rows=[["名稱","標題","分區","地點","Fusay 推薦","店家instagram","Fusay影片介紹🎬"]].concat(D.map(d=>[SHOW[d[2]]||d[2],TT[d[2]]||"",DISP[d[0]]||d[0],d[7],d[4],d[9]?"https://www.instagram.com/"+d[9]+"/":"","https://www.instagram.com/p/"+d[6]+"/"]));
fs.writeFileSync(path.join(ROOT,"places.csv"),rows.map(r=>r.map(q).join(",")).join("\n"));
console.log("places.csv："+D.length+" 列");
