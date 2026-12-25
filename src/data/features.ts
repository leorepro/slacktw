// Slack 功能資料：首頁分頁、功能總覽頁與每個功能的專屬頁（/features/<key>/）都讀這個檔案。
// 功能名稱與說明依 slack.com/features 的現行內容整理（2026 年 12 月查閱）；方案差異請見 /plans/。

export type Tone = 'aubergine' | 'blue' | 'green' | 'yellow' | 'red';

export type Msg = {
  who: string;
  /** 頭像底色 */
  color: string;
  time: string;
  text: string;
  reactions?: string[];
  /** 訊息下方的卡片：摘要、筆記、清單項目等 */
  card?: { title: string; lines: string[] };
  app?: boolean;
};

export type Feature = {
  key: string;
  /** Slack 原廠的功能名稱（英文） */
  name: string;
  /** 中文說法 */
  zh: string;
  group: GroupKey;
  icon: string;
  tone: Tone;
  /** 卡片與選單上的一行說明 */
  role: string;
  /** 專屬頁的大標題 */
  headline: string;
  summary: string;
  points: { title: string; text: string }[];
  scenarios: { who: string; title: string; text: string }[];
  mock: { channel: string; messages: Msg[] };
  /** 原廠功能頁 */
  source: string;
};

export type GroupKey = 'collab' | 'knowledge' | 'automation' | 'ai' | 'enterprise';

export const groups: { key: GroupKey; tab: string; name: string; headline: string; description: string; tone: Tone }[] = [
  {
    key: 'collab',
    tab: '溝通協作',
    name: '溝通 協作',
    headline: '對話有地方放，事情才找得回來',
    description: '把工作上的對話從信箱與私人訊息搬到頻道，再加上語音、視訊與錄影，同步與非同步都在同一個地方。',
    tone: 'aubergine',
  },
  {
    key: 'knowledge',
    tab: '知識與專案',
    name: '知識 與專案',
    headline: '文件與待辦，就放在討論旁邊',
    description: '不用為了寫文件或追進度再開另一套工具。Canvas 與 Lists 直接長在頻道裡，討論到哪、紀錄到哪。',
    tone: 'blue',
  },
  {
    key: 'automation',
    tab: '自動化與整合',
    name: '自動化 與整合',
    headline: '重複的事交給流程，常用的工具接進來',
    description: '不寫程式也能把例行工作變成流程，並把團隊原本在用的工具接進 Slack，少切幾次視窗。',
    tone: 'green',
  },
  {
    key: 'ai',
    tab: 'AI',
    name: 'AI 與 Agent',
    headline: '讓 AI 讀完你沒時間讀的訊息',
    description: 'Slack 內建的 AI 會整理頻道、對話串與會議，回答你的問題；Agent 則直接在頻道與私訊裡和你一起工作。',
    tone: 'yellow',
  },
  {
    key: 'enterprise',
    tab: '安全與管理',
    name: '安全 與管理',
    headline: '企業需要的控管，一開始就在裡面',
    description: '資料預設加密，並提供身分驗證、稽核紀錄與金鑰管理等企業級控管，讓 IT 與資安團隊放心。',
    tone: 'red',
  },
];

// 頭像底色
const A = '#611f69', B = '#1264a3', G = '#007a5a', Y = '#b8860b', R = '#c01e4f', K = '#454245';

export const features: Feature[] = [
  {
    key: 'channels',
    name: 'Channels',
    zh: '頻道',
    group: 'collab',
    icon: 'hash',
    tone: 'aubergine',
    role: '依團隊、專案、主題整理對話',
    headline: '每個專案都有自己的頻道，對話不再散落各處',
    summary:
      '頻道是 Slack 的核心。把對話依團隊、專案或主題分開，相關的人、訊息與檔案都在同一個地方；新成員加入就能往回讀，不用再請人轉寄信件。',
    points: [
      { title: '公開與私人頻道', text: '公開頻道讓整個組織都能搜尋與加入；需要保密的主題再用私人頻道。' },
      { title: '對話串', text: '針對單一訊息展開討論，主頻道維持乾淨，回覆也不會斷線。' },
      { title: '可搜尋的紀錄', text: '頻道裡的訊息與檔案都能搜尋，過去的決策有跡可循。' },
      { title: '釘選與分頁', text: '把重要訊息、文件與連結固定在頻道上方，第一眼就看得到。' },
    ],
    scenarios: [
      { who: '專案團隊', title: '一個專案一個頻道', text: '需求、設計稿、測試結果與上線通知都在同一個頻道，專案結束後封存，紀錄完整保留。' },
      { who: '新進同仁', title: '第一天就跟上進度', text: '加入頻道後往回讀就能了解來龍去脈，不必等人交接一疊信件。' },
      { who: '主管', title: '想知道狀況時自己看', text: '公開頻道讓進度攤在陽光下，不用再開會問「現在做到哪了」。' },
    ],
    mock: {
      channel: 'proj-官網改版',
      messages: [
        { who: '小安', color: A, time: '09:12', text: '首頁設計稿更新了，請大家看一下 👀', reactions: ['👍 4', '🎉 2'] },
        { who: '阿哲', color: B, time: '09:20', text: '手機版的選單我下午補上，明天可以進測試。' },
        { who: 'Mia', color: G, time: '09:31', text: '上線檢查清單放在頻道的 Canvas 裡了，有缺的請直接補。' },
      ],
    },
    source: 'https://slack.com/features/channels',
  },
  {
    key: 'slack-connect',
    name: 'Slack Connect',
    zh: '跨公司協作',
    group: 'collab',
    icon: 'link',
    tone: 'blue',
    role: '和客戶、供應商在同一個頻道工作',
    headline: '和外部夥伴協作，不必再靠信件來回',
    summary:
      'Slack Connect 讓你邀請客戶、供應商與合作夥伴進到同一個頻道。雙方各自用自己的 Slack 工作區，溝通方式和內部一樣，但權限與資料仍由各自的管理員控管。',
    points: [
      { title: '共用頻道', text: '兩個以上的組織共用同一個頻道，訊息、檔案與對話串都在裡面。' },
      { title: '跨公司私訊', text: '直接傳訊息給外部聯絡人，不用另外加通訊軟體好友。' },
      { title: '管理員核准', text: '由管理員決定誰可以建立外部連線、可以和哪些組織連線。' },
      { title: '各自保有控管', text: '每個組織保有自己的資料保存與安全政策。' },
    ],
    scenarios: [
      { who: '業務與客戶成功', title: '每個客戶一個共用頻道', text: '客戶的問題在頻道裡提出，相關同事都看得到，回覆速度比信件快。' },
      { who: '專案經理', title: '和外包團隊同步', text: '需求變更、交付檔案與驗收意見都留在共用頻道，不怕漏信。' },
      { who: 'IT 管理員', title: '外部連線看得見', text: '誰和哪家公司連線都有紀錄，離職或專案結束時可以中斷連線。' },
    ],
    mock: {
      channel: 'ext-客戶-導入專案',
      messages: [
        { who: '客戶 PM', color: R, time: '14:02', text: '下週二的教育訓練可以改成線上嗎？' },
        { who: '小安', color: A, time: '14:05', text: '可以，我把 Huddle 連結放在這個頻道，當天直接加入。', reactions: ['🙏 1'] },
        { who: '阿哲', color: B, time: '14:11', text: '訓練用的範例工作區也準備好了。' },
      ],
    },
    source: 'https://slack.com/connect',
  },
  {
    key: 'huddles',
    name: 'Huddles',
    zh: '即時語音與視訊',
    group: 'collab',
    icon: 'headphones',
    tone: 'green',
    role: '在頻道裡隨時開始的語音／視訊',
    headline: '兩分鐘講得完的事，不用約一場會議',
    summary:
      'Huddles 是直接在頻道或私訊裡開始的語音與視訊對話。想到就開、講完就散，可以分享畫面；結束後，過程中分享的連結與筆記會留在原本的對話裡。',
    points: [
      { title: '一鍵開始', text: '在頻道或私訊按一下就開始，不用產生會議連結、不用寄邀請。' },
      { title: '分享畫面', text: '邊看畫面邊討論，適合一起看設計稿、程式碼或報表。' },
      { title: '紀錄留在對話裡', text: 'Huddle 中傳的訊息與連結，結束後仍留在對話串。' },
      { title: 'AI 會議筆記', text: '開啟後，Slack AI 會整理摘要與待辦事項（需含 AI 功能的方案）。' },
    ],
    scenarios: [
      { who: '工程團隊', title: '卡住時直接講', text: '打字來回十分鐘講不清楚的問題，開 Huddle 分享畫面三分鐘解決。' },
      { who: '遠距團隊', title: '保留辦公室的隨口一問', text: '在頻道開著 Huddle，有空的人隨時加入，像走到同事座位旁邊。' },
      { who: '沒參加的人', title: '看筆記就跟上', text: '會後的 AI 筆記留在頻道裡，沒到場的人也知道結論與待辦。' },
    ],
    mock: {
      channel: 'team-產品',
      messages: [
        { who: 'Mia', color: G, time: '10:40', text: '🎧 Huddle 進行中：小安、阿哲、Mia' },
        { who: 'Slack AI', color: K, time: '11:05', text: 'Huddle 結束，已整理筆記：', app: true, card: { title: 'Huddle 筆記', lines: ['結論：付款流程本週五上線', '待辦：阿哲補上錯誤訊息文案', '待辦：Mia 通知客服團隊'] } },
      ],
    },
    source: 'https://slack.com/features/huddles',
  },
  {
    key: 'clips',
    name: 'Clips',
    zh: '錄音與錄影訊息',
    group: 'collab',
    icon: 'video',
    tone: 'red',
    role: '用錄影代替一場會議',
    headline: '錄一段影片說明，大家有空再看',
    summary:
      'Clips 讓你在 Slack 裡錄下聲音、影像或螢幕畫面，直接貼到頻道或私訊。不用配合彼此的時間，對方可以在方便的時候看，再用對話串回覆。',
    points: [
      { title: '錄音、錄影、錄螢幕', text: '在訊息輸入框就能開始錄，不需要另外的錄影工具。' },
      { title: '非同步溝通', text: '跨時區或行程滿檔時，不必為了五分鐘的說明約會議。' },
      { title: '留在脈絡裡', text: '影片就在相關的頻道與對話串中，之後找得到。' },
      { title: '用對話串回應', text: '看完直接在影片下方回覆，討論集中在同一處。' },
    ],
    scenarios: [
      { who: '產品經理', title: '功能展示', text: '錄一段操作畫面說明新功能，貼到頻道讓所有人看，不用開說明會。' },
      { who: '工程師', title: '回報問題', text: '把出錯的步驟錄下來，比寫一長串文字描述更清楚。' },
      { who: '主管', title: '每週更新', text: '用兩分鐘影片說明本週重點，團隊有空再看。' },
    ],
    mock: {
      channel: 'team-設計',
      messages: [
        { who: '小安', color: A, time: '16:20', text: '▶ 新版結帳流程走一遍（2:14）', card: { title: '影片訊息', lines: ['螢幕錄影＋旁白', '有空再看，用對話串回覆'] } },
        { who: '阿哲', color: B, time: '16:48', text: '看完了，第二步的按鈕位置我有個想法，回在對話串。' },
      ],
    },
    source: 'https://slack.com/features/clips',
  },
  {
    key: 'canvas',
    name: 'Canvas',
    zh: '文件',
    group: 'knowledge',
    icon: 'doc',
    tone: 'blue',
    role: '放在頻道裡的文件',
    headline: '文件就在討論旁邊，不用再到處找連結',
    summary:
      'Canvas 是 Slack 內建的文件。可以放文字、檔案、圖片與影片，掛在頻道或私訊上，也可以獨立存在。會議記錄、專案說明、新人指南都能寫在這裡，和對話放在一起。',
    points: [
      { title: '頻道 Canvas', text: '每個頻道都能有自己的 Canvas，放這個頻道最重要的資訊。' },
      { title: '多種內容', text: '文字、檢查清單、檔案、圖片、影片與連結都能放進同一份文件。' },
      { title: '一起編輯', text: '多人共同編輯與留言，不用再傳附件來回修改。' },
      { title: '範本', text: '從範本開始，快速建立會議記錄、專案簡介等常用文件。' },
    ],
    scenarios: [
      { who: '專案團隊', title: '專案首頁', text: '把目標、時程、負責人與重要連結放在頻道 Canvas，新加入的人先看這份。' },
      { who: '人資與主管', title: '新人到職指南', text: '把第一週要做的事、要加入的頻道整理成一份 Canvas。' },
      { who: '所有人', title: '會議記錄', text: '開會時直接在 Canvas 記錄，會後大家在同一份文件上補充。' },
    ],
    mock: {
      channel: 'proj-官網改版',
      messages: [
        { who: 'Mia', color: G, time: '09:31', text: '📄 專案首頁', card: { title: 'Canvas：官網改版', lines: ['目標：12 月底前上線新版首頁', '時程：設計 → 開發 → 測試 → 上線', '☑ 設計稿定稿　☐ 手機版測試'] } },
        { who: '小安', color: A, time: '09:40', text: '我把設計稿連結補進去了。' },
      ],
    },
    source: 'https://slack.com/features/canvas',
  },
  {
    key: 'lists',
    name: 'Lists',
    zh: '清單與任務',
    group: 'knowledge',
    icon: 'list',
    tone: 'yellow',
    role: '在 Slack 裡追蹤專案與待辦',
    headline: '待辦事項不再淹沒在訊息裡',
    summary:
      'Lists 讓你直接在 Slack 裡管理專案與待辦事項。每個項目可以指定負責人、期限與狀態，並有自己的對話串；討論與進度放在一起，不必再複製貼上到另一套工具。',
    points: [
      { title: '負責人、期限、狀態', text: '每個項目都有清楚的欄位，誰負責、何時完成一目了然。' },
      { title: '項目對話串', text: '針對單一項目討論，相關對話跟著項目走。' },
      { title: '多種檢視', text: '同一份清單可以用表格或看板的方式查看。' },
      { title: '搭配流程', text: '和 Workflow Builder 搭配，把申請表單送進清單統一處理。' },
    ],
    scenarios: [
      { who: '行銷團隊', title: '活動籌備清單', text: '場地、講者、宣傳素材各有負責人與期限，進度不用再一個個問。' },
      { who: 'IT 與行政', title: '內部申請追蹤', text: '同事用表單提出申請，自動變成清單項目，處理狀態公開透明。' },
      { who: '小型專案', title: '輕量的專案管理', text: '不需要完整專案管理工具的小任務，直接在頻道旁邊管理。' },
    ],
    mock: {
      channel: 'team-行銷',
      messages: [
        { who: 'Mia', color: G, time: '13:05', text: '📋 年度活動籌備', card: { title: 'List：年度活動', lines: ['場地確認　小安　已完成', '講者邀請　阿哲　進行中', '報名頁面　Mia　未開始'] } },
        { who: '阿哲', color: B, time: '13:20', text: '講者那項我更新了狀態，還差一位回覆。' },
      ],
    },
    source: 'https://slack.com/features/task-list',
  },
  {
    key: 'workflow-builder',
    name: 'Workflow Builder',
    zh: '流程自動化',
    group: 'automation',
    icon: 'bolt',
    tone: 'green',
    role: '不寫程式的流程自動化',
    headline: '每週都要做一次的事，交給流程',
    summary:
      'Workflow Builder 讓任何人都能把例行工作變成自動化流程，不需要寫程式。設定觸發條件與接下來的步驟，例如收表單、傳訊息、通知負責人，或把資料送到其他工具。',
    points: [
      { title: '不用寫程式', text: '用拖拉與選單組出流程，業務單位自己就能維護。' },
      { title: '多種觸發方式', text: '可以由連結、排程、表情符號回應或有人加入頻道來啟動。' },
      { title: '表單收集資料', text: '用表單收集申請內容，再自動送到指定的頻道或人。' },
      { title: '用一句話產生流程', text: '描述想自動化的事，AI 幫你產生流程草稿，再自行調整（需含 AI 功能的方案）。' },
    ],
    scenarios: [
      { who: '團隊主管', title: '每日站會提醒', text: '每天早上九點自動在頻道提醒大家回報進度，回覆集中在對話串。' },
      { who: 'IT 服務台', title: '報修與申請', text: '同事填表單報修，流程自動通知負責人並建立追蹤項目。' },
      { who: '人資', title: '新人到職流程', text: '新成員加入頻道時，自動傳送歡迎訊息與到職須知。' },
    ],
    mock: {
      channel: 'team-產品',
      messages: [
        { who: '每日站會', color: K, time: '09:00', text: '早安！請在對話串回報：昨天完成什麼、今天要做什麼、有沒有卡住。', app: true, reactions: ['✅ 6'] },
        { who: '請假申請', color: K, time: '10:15', text: '收到一筆新的申請：', app: true, card: { title: '表單回覆', lines: ['申請人：阿哲', '日期：12/30', '狀態：等待主管核准'] } },
      ],
    },
    source: 'https://slack.com/features/workflow-automation',
  },
  {
    key: 'integrations',
    name: 'Apps and Integrations',
    zh: '應用程式整合',
    group: 'automation',
    icon: 'grid',
    tone: 'aubergine',
    role: '把常用工具接進 Slack',
    headline: '把團隊原本在用的工具接進來',
    summary:
      'Slack 可以連接 Google Drive、Office 365 等常用工具，Slack Marketplace 上有超過 2,600 個應用程式。通知、核准與查詢都能在 Slack 裡完成，也可以用 API 打造自己的應用。',
    points: [
      { title: '2,600+ 應用程式', text: 'Slack Marketplace 上有超過 2,600 個應用程式可以安裝。' },
      { title: '通知集中', text: '各系統的通知送到對應的頻道，不用一個個登入查看。' },
      { title: '在 Slack 裡操作', text: '不離開 Slack 就能核准申請、建立工單、查看檔案預覽。' },
      { title: '自己開發', text: '用 Slack API 把公司內部系統接進來。' },
    ],
    scenarios: [
      { who: '工程團隊', title: '開發通知進頻道', text: '程式碼合併、部署結果與監控警示送到團隊頻道，所有人同步看到。' },
      { who: '使用 Jira 的團隊', title: 'Slack × Jira', text: '在頻道裡收到工作項目更新、直接建立工作項目。鈦坦科技同時是 Atlassian 代理，兩邊都能協助。' },
      { who: '業務單位', title: '文件協作', text: '貼上雲端文件連結就能預覽，權限申請也在 Slack 裡處理。' },
    ],
    mock: {
      channel: 'dev-部署通知',
      messages: [
        { who: 'Deploy Bot', color: K, time: '15:02', text: '✅ production 部署成功（v2.4.1）', app: true },
        { who: 'Jira Cloud', color: B, time: '15:10', text: '工作項目狀態更新：', app: true, card: { title: 'WEB-128 首頁改版', lines: ['狀態：進行中 → 待驗收', '負責人：阿哲'] } },
        { who: '小安', color: A, time: '15:14', text: '收到，我來驗收。' },
      ],
    },
    source: 'https://slack.com/integrations',
  },
  {
    key: 'salesforce',
    name: 'Salesforce in Slack',
    zh: 'Salesforce 整合',
    group: 'automation',
    icon: 'cloud',
    tone: 'blue',
    role: '在 Slack 裡使用 CRM 資料',
    headline: '客戶資料與團隊對話，放在同一個地方',
    summary:
      'Slack 是 Salesforce 旗下的產品，兩者可以直接整合。業務與客服團隊在 Slack 裡就能看到客戶資料、圍繞客戶協作，並使用 Agentforce 的 Agent 協助處理工作。',
    points: [
      { title: 'CRM 資料進到對話', text: '在 Slack 裡查看與討論 Salesforce 的客戶資料，不用來回切換。' },
      { title: '圍繞客戶協作', text: '業務、客服與產品在同一個頻道討論同一個客戶。' },
      { title: 'Agentforce', text: 'Slack 是 Agentforce 的對話介面，Agent 可以在頻道、對話串與私訊裡工作。' },
      { title: '同一家原廠', text: '整合由原廠維護，不必自行串接。' },
    ],
    scenarios: [
      { who: '業務團隊', title: '客戶頻道', text: '重要客戶各有頻道，商機進度與客戶對話都在裡面。' },
      { who: '客服團隊', title: '案件協作', text: '遇到需要其他部門協助的案件，把相關的人拉進來一起處理。' },
      { who: '管理層', title: '即時掌握', text: '不用等週報，在頻道就能看到重要客戶的最新狀況。' },
    ],
    mock: {
      channel: 'acct-重點客戶',
      messages: [
        { who: '小安', color: A, time: '11:02', text: '客戶下週要看報價，誰可以幫我確認授權數量？' },
        { who: 'Agentforce', color: B, time: '11:03', text: '我可以搜尋資料、摘要紀錄並草擬信件。需要我整理這個客戶的最新紀錄嗎？', app: true },
        { who: 'Mia', color: G, time: '11:10', text: '數量我確認過了，已更新在紀錄裡。' },
      ],
    },
    source: 'https://slack.com/salesforce-slack-integration',
  },
  {
    key: 'enterprise',
    name: 'Security & Admin',
    zh: '安全與管理',
    group: 'enterprise',
    icon: 'shield',
    tone: 'red',
    role: '加密、身分驗證與合規',
    headline: '資安與合規的要求，Slack 都有對應的控管',
    summary:
      'Slack 預設會加密傳輸中與儲存中的資料，並提供企業需要的身分驗證、稽核與合規功能。可用的控管項目依方案而不同，我們會協助你對照需求。',
    points: [
      { title: '預設加密', text: '資料在傳輸中與儲存時都會加密。' },
      { title: '合規認證', text: 'Slack 取得 SOC 2、SOC 3、ISO/IEC 27001 等認證，並符合 GDPR。' },
      { title: 'Enterprise Key Management', text: '用自己的金鑰管理資料加密，並保有金鑰使用紀錄（加購項目）。' },
      { title: '企業級控管', text: '資料落地、稽核紀錄、法務保留、資訊屏障與資料外洩防護等功能，依方案提供。' },
    ],
    scenarios: [
      { who: 'IT 管理員', title: '統一管理帳號', text: '搭配公司的身分驗證系統管理登入與帳號生命週期。' },
      { who: '資安團隊', title: '稽核與調查', text: '用稽核紀錄追蹤管理操作與存取行為。' },
      { who: '法遵單位', title: '資料保存政策', text: '依公司規定設定訊息與檔案的保存期限。' },
    ],
    mock: {
      channel: 'it-公告',
      messages: [
        { who: 'IT 管理員', color: K, time: '08:30', text: '本週起登入改用公司的單一登入，請依信件說明完成設定。', reactions: ['👍 12'] },
        { who: '安全通知', color: R, time: '08:31', text: '管理設定已更新：', app: true, card: { title: '稽核紀錄', lines: ['已啟用：單一登入', '已更新：外部連線核准規則'] } },
      ],
    },
    source: 'https://slack.com/trust',
  },
];

// AI 相關功能集中在 /ai/ 一頁介紹；這裡的資料給首頁分頁與選單使用。
export const aiItems = [
  { name: 'Slack AI', role: '摘要、每日重點與會議筆記', icon: 'sparkle', anchor: 'slack-ai' },
  { name: 'Enterprise Search', role: '一個搜尋列找遍各系統', icon: 'search', anchor: 'enterprise-search' },
  { name: 'Agentforce 與 Agent', role: '在頻道裡工作的 AI Agent', icon: 'bot', anchor: 'agents' },
  { name: 'Slackbot', role: '你的個人 AI 助理', icon: 'chat', anchor: 'slackbot' },
];

export const byGroup = (g: GroupKey) => features.filter((f) => f.group === g);
export const getFeature = (key: string) => features.find((f) => f.key === key)!;
