# Fusay 嚴選花東好吃好玩懶人包

https://fusaymulie.github.io/fusay-hualien/

© 2026 Fusay Mulie（[@fusaymulie](https://www.instagram.com/fusaymulie/)）版權所有，詳見 [LICENSE](LICENSE)。
內容未經同意請勿轉載、重製或商業使用；歡迎直接分享網址。

## 維護說明

- 網站就是 `index.html`。店家資料在 `const D=[ … ];`，每列：
  `[分區, 集數, 店名, 類型, 推薦, 地址／備註, IG 影片代碼, Google 搜尋字, 營業時間, 店家 IG]`
- Google 搜尋字要精準：寫「Google 地圖上的店名 + 完整地址（含郵遞區號）」，例如 `迷路咖啡 976花蓮縣光復鄉大進村糖廠街19號`。先在 Google 地圖確認搜得到那家店本身（不是附近地標），`GEO` 座標用那家店在 Google 地圖上的位置。找不到店的，先問 Fusay。
- 標題在 `const TT`，顯示名稱在 `const SHOW`，座標在 `const GEO`（key 是 Google 搜尋字）。
- 改完執行：
  - `node tools/validate.js`：檢查資料和程式
  - `node tools/places-csv.js`：更新 `places.csv`（Google 我的地圖透過試算表讀這個檔）
- 「花蓮怎麼玩」行程在 `const TRIPS`（`"天數-情境"`：兩天一夜／三天兩夜 × couple 情侶／family 家人／kids 親子／pet 寵物友善）。每站 `[時段, 店名, 補充, "?"]`，`"?"` 是待確認。`TRIP_ON=false` 時正式網站不顯示；`node tools/preview.js` 會產生打開行程的預覽版 `preview.html`。
- `tools/seen.json`：自動加入新影片時，已經看過的 IG 影片代碼。
