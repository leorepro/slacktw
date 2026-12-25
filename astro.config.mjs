import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 純靜態網站，放在 GitHub Pages（自訂網域 slack.tw，見 public/CNAME）。
export default defineConfig({
  site: 'https://slack.tw',
  base: '/',
  trailingSlash: 'always',
  // 404 頁不放進 sitemap；產生的檔案是 /sitemap-index.xml（robots.txt 會指向它）
  integrations: [sitemap({ filter: (page) => !/\/404\/?$/.test(page) })],
});
