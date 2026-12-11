# Fusay 嚴選花東好吃好玩懶人包

https://fusaymulie.github.io/fusay-hualien/

© 2026 Fusay Mulie（[@fusaymulie](https://www.instagram.com/fusaymulie/)）版權所有，詳見 [LICENSE](LICENSE)。
內容未經同意請勿轉載、重製或商業使用；歡迎直接分享網址。

## 維護說明

- 網站就是 `index.html`。店家資料在 `const D=[ … ];`，每列：
  `[分區, 集數, 店名, 類型, 推薦, 地址／備註, IG 影片代碼, Google 搜尋字, 營業時間, 店家 IG]`
- 標題在 `const TT`，顯示名稱在 `const SHOW`，座標在 `const GEO`（key 是 Google 搜尋字）。
- 改完執行：
  - `node tools/validate.js`：檢查資料和程式
  - `node tools/places-csv.js`：更新 `places.csv`（Google 我的地圖透過試算表讀這個檔）
- `tools/seen.json`：自動加入新影片時，已經看過的 IG 影片代碼。
