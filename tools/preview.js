// 產生預覽版 preview.html（打開「花蓮怎麼玩」並顯示「待確認」）：node tools/preview.js
const fs=require("fs"),path=require("path");const {ROOT}=require("./lib");
let s=fs.readFileSync(path.join(ROOT,"index.html"),"utf8");
const flag="const TRIP_ON=false,PREVIEW=false;";
if(!s.includes(flag))throw new Error("index.html 裡找不到 "+flag);
s=s.replace(flag,"const TRIP_ON=true,PREVIEW=true;")
 .replace("<head>",'<head>\n<meta name="robots" content="noindex">')
 .replace(/<title>/,"<title>預覽｜");
fs.writeFileSync(path.join(ROOT,"preview.html"),s);
console.log("寫入 preview.html");
