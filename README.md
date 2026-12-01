# 文化創意產業學系 · 榮譽牆

展示與查詢歷屆學生得獎作品的繁體中文靜態網站。直接開啟 `public/index.html` 即可預覽。

## 更新作品

在 `public/works.js` 編輯作品清單。每筆使用唯一的 `id`，填寫作品名稱 `title`、西元得獎年度 `year`、類別 `category`、作者或團隊 `author`、競賽名稱 `competition`、獎項 `award` 與作品介紹 `description`。網站會從作品資料產生篩選選項。

現有六筆皆為示範。匯入正式資料時，刪除示範紀錄，並以核定系名更新 `public/index.html`。封面圖請置於 `public/images/`，例如設定 `image: "images/work.webp"` 與 `imageAlt: "作品封面描述"`。沒有圖片時會顯示文字封面。

## GitHub 與 Render

將這個資料夾中的檔案推送至獨立的 GitHub 儲存庫，使 `render.yaml` 位於儲存庫根目錄。

在 [Render Dashboard](https://dashboard.render.com/) 選擇 **New → Blueprint** 並連接該儲存庫。也可選 **New → Static Site** 手動設定，Build Command 為 `test -f public/index.html`，Publish Directory 為 `public`。部署成功後，Render 會提供 `onrender.com` 網址。後續推送到連結的分支會觸發自動部署。
