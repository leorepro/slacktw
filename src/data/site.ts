// 全站共用設定：品牌名稱、聯絡方式、導覽列都集中在這裡維護。

export const site = {
  // ⚠ 品牌名稱沿用 GO Jira 的命名方式，可在這裡一次改掉
  name: 'GO Slack｜新加坡商鈦坦科技',
  shortName: 'GO Slack',
  company: '新加坡商鈦坦科技',
  tagline: '只代理自己每天在用的產品，把 Slack 帶進你的團隊',
  homeTitle: 'GO Slack｜新加坡商鈦坦科技｜Slack 購買、授權與導入',
  homeDescription:
    '想購買 Slack 或了解 Slack 的功能？鈦坦科技是 Salesforce 代理商，在 Salesforce 的產品裡只專注 Slack：頻道、Huddles、Canvas、Workflow Builder 與 Slack AI，一次看懂。',
  description:
    '新加坡商鈦坦科技是 Salesforce 代理商，只專注代理自己每天在用的 Slack。這裡用中文整理 Slack 的功能、AI 與方案，並提供授權洽詢。',
  // ⚠ 代理資格的正式名稱請依 Salesforce 核發的文件調整
  partnerLabel: 'Salesforce 代理商',
  partnerNote: '專注 Slack',
};

export const contact = {
  // ⚠ 目前沿用鈦坦科技的洽詢專線；Slack 若有獨立窗口請更換
  phone: '02-7723-6686',
  phoneHref: 'tel:+886277236686',
  // ⚠ Slack 洽詢表單的網址。留空時，全站的「聯絡我們」按鈕會連到站內的 /contact/ 頁。
  formUrl: '',
};

export const nav = [
  { label: '功能', path: 'features/', dropdown: true },
  { label: 'AI', path: 'ai/' },
  { label: 'Slack Code', path: 'slack-code/' },
  { label: '管理員必知', path: 'admin/' },
  { label: '資源', path: 'resources/' },
  { label: '方案', path: 'plans/' },
] as const;

// 相關網站：鈦坦科技的其他官方網站
export const related = [
  { label: 'GO Jira｜鈦坦科技 Atlassian 代理', url: 'https://jira.titansoft.com.tw/' },
  { label: '鈦坦科技官網', url: 'https://www.titansoft.com/tw' },
  { label: 'Slack 原廠網站', url: 'https://slack.com/' },
  { label: 'Slack 服務狀態', url: 'https://slack-status.com/' },
];

// 資源：分享型內容。頁尾列前六項，/resources/ 列全部。
export const resources = [
  { label: 'Slack Code：和 Agent 一起開發', path: 'slack-code/', icon: 'bot', tone: 'green', group: '我們的兩大特色', desc: 'code channel 怎麼運作、在頻道裡完成 pull request、開發者 API 與管理員設定。' },
  { label: '管理員必知', path: 'admin/', icon: 'shield', tone: 'red', group: '我們的兩大特色', desc: '權限、App 審批、AI 資料安全、治理工具、保留政策與帳號管理，九個主題一次看。' },
  { label: 'Slackbot 實戰與提示詞', path: 'slackbot/', icon: 'chat', tone: 'yellow', group: 'AI 與 Agent', desc: '可以直接拿去用的提示詞範例，以及團隊使用 Slackbot 的方式。' },
  { label: 'Slack 最新功能', path: 'whats-new/', icon: 'sparkle', tone: 'aubergine', group: '產品動態', desc: '每月功能更新的中文重點，以及原廠近期的產品更新文章。' },
  { label: 'LINE 群組還是 Slack', path: 'slack-vs-line/', icon: 'swap', tone: 'green', group: '評估與比較', desc: '用 LINE 群組談公事常見的六個狀況，以及 Slack 的做法。' },
  { label: 'Slack 與 Teams 比較', path: 'slack-vs-teams/', icon: 'swap', tone: 'blue', group: '評估與比較', desc: '依 Slack 原廠比較指南整理的六個面向，以及評估時可以問的問題。' },
  { label: '用 Slack 的 AI 改變工作的方式', path: 'ai-at-work/', icon: 'sparkle', tone: 'yellow', group: 'AI 與 Agent', desc: '從摘要、搜尋到 Agent，整理 AI 在日常工作中的用法。' },
  { label: '如何開始使用 Agentforce', path: 'agentforce/', icon: 'bot', tone: 'blue', group: 'AI 與 Agent', desc: 'Agentforce 在 Slack 裡能做什麼、怎麼開始。' },
  { label: '脈絡是 AI 的關鍵', path: 'context/', icon: 'search', tone: 'aubergine', group: 'AI 與 Agent', desc: '為什麼工作脈絡決定 AI 與 Agent 有沒有用。' },
  { label: '讓工作更順的 11 個 Slack 用法', path: 'tips/', icon: 'hash', tone: 'aubergine', group: '導入與應用', desc: '給剛開始用 Slack 的人：十一個馬上用得到的做法。' },
  { label: '用 Slack 少開一點會', path: 'fewer-meetings/', icon: 'headphones', tone: 'green', group: '導入與應用', desc: '哪些會議可以改用頻道、Huddle、Clip 與 Canvas 取代。' },
  { label: '在 Slack 自動化工作的點子', path: 'automation/', icon: 'bolt', tone: 'red', group: '導入與應用', desc: '依部門整理、可以直接套用的自動化做法。' },
  { label: '研究：對話脈絡與 Agent 的生產力', path: 'agentic-research/', icon: 'doc', tone: 'green', group: '評估與比較', desc: '對話脈絡如何提升知識工作者與開發者的生產力，研究重點整理。' },
  { label: 'Slack 的安全性', path: 'security/', icon: 'shield', tone: 'red', group: '評估與比較', desc: '給資安、IT 與法遵人員：Slack 在資料保護、存取控制與合規上的做法。' },
  { label: '已經在用 Microsoft 365，還需要 Slack 嗎', path: 'slack-with-microsoft/', icon: 'grid', tone: 'blue', group: '評估與比較', desc: 'Slack 怎麼和 Microsoft 的工具一起用。' },
  { label: '第三方研究怎麼看 Slack', path: 'research/', icon: 'doc', tone: 'blue', group: '評估與比較', desc: 'IDC 與 Forrester 研究的重點整理，向主管說明時可以參考。' },
];
