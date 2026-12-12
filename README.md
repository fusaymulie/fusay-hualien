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
- 「花蓮怎麼玩」行程規劃是另一個網址：`trip/index.html`（https://fusaymulie.github.io/fusay-hualien/trip/ ）。懶人包本身不放行程。
  - 流程（Fusay 定的）：1 天數（兩天一夜／三天兩夜）→ 2 跟誰去（獨旅／情侶／家人／親子）→ 3 附加（寵物友善、手作體驗，可不選）→ 4 想玩的地點（懶人包的分區，可複選）。每天照「早午餐 →（手作體驗）→ 下午茶 → 晚餐」排。
  - 店家都從懶人包讀，懶人包每週更新，行程就跟著更新。時段依「類型」和營業時間自動分；例外寫在 `FIX`。跟誰去先排哪幾間寫在 `LIKE`（越前面越優先），不適合的條件寫在 `NO`（例如三人成團不排給獨旅、情侶；大人限定、含酒精不排給親子）。
  - 每天的地點照地理順序分；每個時段列出這天地點裡符合的店讓使用者選：只有一間就直接放，好幾間就讓他選（先選好 Fusay 推薦優先的一間），下午茶可以選好幾間。
  - 一天裡只往前走、不回頭（不會早上鳳林、中午光復、晚上又回鳳林）；這天的地點沒有，才往下一天的地點找。同一間店整趟只出現一次；沒有符合的店會顯示「附近沒有符合的店」。
  - 網址會記住選項和使用者點選的店，例如 `#days=2&who=couple&add=pet,diy&area=hualien-city,shoufeng&pick=0T~代號*代號`（代號是店名算出來的短碼）；頁面上有「複製這個行程的網址」。
- 寵物友善：懶人包資料有寫「寵物友善」才算，沒寫就不是。行程頁會自動標上；選了寵物友善，就只排這些店。
- `tools/seen.json`：自動加入新影片時，已經看過的 IG 影片代碼。
