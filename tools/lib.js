// 讀 index.html 裡的資料（D、TT、SHOW、DISP、GEO、AREAS、NOTE）
const fs=require("fs"),path=require("path");
const ROOT=path.join(__dirname,"..");
function load(file=path.join(ROOT,"index.html")){
  const s=fs.readFileSync(file,"utf8");
  const get=(re,name)=>{const m=s.match(re);if(!m)throw new Error("index.html 裡找不到 "+name);return m[1]};
  const ev=t=>Function('"use strict";return ('+t+")")();
  return {s,
    D:ev(get(/const D=(\[[\s\S]*?\n\]);/,"D")),
    TT:ev(get(/const TT=(\{[\s\S]*?\});/,"TT")),
    SHOW:ev(get(/const SHOW=(\{[\s\S]*?\});/,"SHOW")),
    DISP:ev(get(/const DISP=(\{[^}]*\});/,"DISP")),
    GEO:ev(get(/const GEO=(\{.*?\});/,"GEO")),
    AREAS:ev(get(/const AREAS=(\[.*?\]);/,"AREAS")),
    NOTE:(m=>m?ev(m[1]):{})(s.match(/const NOTE=(\{[\s\S]*?\});/))};
}
// 「花蓮怎麼玩」行程（trip/index.html 的 TRIPS）
function loadTrips(file=path.join(ROOT,"trip","index.html")){
  if(!fs.existsSync(file))return {t:"",TRIPS:{}};
  const t=fs.readFileSync(file,"utf8"),m=t.match(/const TRIPS=(\{[\s\S]*?\n\});/);
  return {t,TRIPS:m?Function('"use strict";return ('+m[1]+")")():{}};
}
module.exports={ROOT,load,loadTrips};
