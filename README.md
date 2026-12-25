# GO Slack｜slack.tw

新加坡商鈦坦科技的 Slack 代理網站。以 [Astro](https://astro.build) 產生靜態網站，部署在 GitHub Pages（自訂網域 `slack.tw`）。
設計系統移植自 GO Jira（jira.titansoft.com.tw），配色改為 Slack 的茄紫色系。

## 開發

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # 輸出到 dist/
```

## 結構

| 路徑 | 內容 |
| --- | --- |
| `src/data/site.ts` | 站名、聯絡方式、導覽、資源清單（⚠ 標記的是待確認的預留值） |
| `src/data/features.ts` | 十個 Slack 功能的內容，`/features/<key>/` 由這裡產生 |
| `src/pages/` | 各頁面：首頁、AI、Slack Code、管理員必知、Slackbot、方案、比較、研究等 |
| `src/components/` | 頁首、頁尾、Slack 視窗示意（`SlackWindow`）、圖示等 |
| `src/styles/global.css` | 移植自 GO Jira 的設計層 |
| `src/styles/slack.css` | Slack 站專屬樣式（色調、表格、知識卡等） |
| `public/` | `CNAME`、`robots.txt`、favicon |

## 內容原則

- 功能、方案與數字只寫原廠或研究資料中有的內容，並標明來源；方案內容以原廠公告為準，不放價格。
- 示意對話為 CSS 繪製的虛構範例；`src/assets/shots/` 的產品畫面取自 Slack 原廠指南。不使用原廠素材中的人物照片、客戶名稱與引言。
- 比較頁（LINE、Teams）只陳述可查證的差異，並註明觀點來源。

## 部署

推送到 `main` 後，`.github/workflows/deploy.yml` 會建置並發布到 GitHub Pages。
Sitemap 由 `@astrojs/sitemap` 產生（`/sitemap-index.xml`），`robots.txt` 已指向它。
