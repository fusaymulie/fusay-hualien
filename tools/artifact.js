// 產生 Claude 成品版（沒有內嵌地圖和 IG 預覽）：node tools/artifact.js 輸出路徑
const fs=require("fs"),path=require("path");const {ROOT}=require("./lib");
const out=process.argv[2];if(!out){console.error("請給輸出路徑");process.exit(1)}
let s=fs.readFileSync(path.join(ROOT,"index.html"),"utf8");
const a=s.indexOf("<style>\n.mapsec"),b=s.indexOf("<style>\n.bar{");
if(a>0&&b>a)s=s.slice(0,a)+s.slice(b);
s=s.replace("const EMBED=true;","const EMBED=false;");
// 預覽版：下拉選單就算正式網站先收起來，這裡也打開讓 Fusay 試
s=s.replace('<section class="w pick" aria-label="依類別找" hidden>','<section class="w pick" aria-label="依類別找">');
fs.writeFileSync(out,s);console.log("寫入 "+out);
