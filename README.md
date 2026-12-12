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
- 「花蓮怎麼玩」行程是另一個網址：`trip/index.html`（https://fusaymulie.github.io/fusay-hualien/trip/ ，可用 `#2-couple`、`#3-kids` 指定行程）。行程寫在它的 `const TRIPS`（`"天數-情境"`：2 兩天一夜／3 三天兩夜 × couple 情侶／family 家人／kids 親子／pet 寵物友善），每站 `[時段, 店名, 補充]`，店名要跟懶人包 D 的店名一樣。店家介紹、影片、地圖、公休日都從懶人包讀，懶人包改了行程頁就跟著改。懶人包本身不放行程。
- 寵物友善：懶人包資料有寫「寵物友善」才算，沒寫就不是。行程頁會自動標上；寵物友善行程只能排這些店（`node tools/validate.js` 會檢查）。
- `tools/seen.json`：自動加入新影片時，已經看過的 IG 影片代碼。
