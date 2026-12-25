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
  scenarios: { who: string; title: string; text: string; shot?: { src: string; alt: string } }[];
  mock: { channel: string; messages: Msg[] };
  /** 專屬頁首屏的產品畫面（實際畫面）；沒有時才用手繪示意 */
  heroShot?: { src: string; alt: string };
  /** 深入說明：依原廠功能頁整理改寫，放在站內，不再連到原廠 */
  details: { title: string; text: string; items?: string[] }[];
  faq: { q: string; a: string }[];
  /** 站內延伸閱讀 */
  more: { label: string; path: string }[];
  /** 原廠功能頁：只當作資料來源紀錄，頁面上不放連結 */
  source: string;
  /** 原廠產品畫面：src 是 src/assets/shots/ 裡的檔名（不含副檔名） */
  shots?: { src: string; alt: string; caption: string }[];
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
    heroShot: { src: 'channel-project', alt: '專案頻道裡的討論、檔案與語音更新' },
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
      { who: '專案團隊', title: '一個專案一個頻道', text: '需求、設計稿、測試結果與上線通知都在同一個頻道，專案結束後封存，紀錄完整保留。', shot: { src: 'channels-ui-zh', alt: '頻道與對話串的畫面' } },
      { who: '新進同仁', title: '第一天就跟上進度', text: '加入頻道後往回讀就能了解來龍去脈，不必等人交接一疊信件。', shot: { src: 'recap', alt: '每日重點把頻道的更新整理成摘要' } },
      { who: '主管', title: '想知道狀況時自己看', text: '公開頻道讓進度攤在陽光下，不用再開會問「現在做到哪了」。', shot: { src: 'ai-search-answer', alt: '用搜尋直接問專案狀況並得到整理好的答案' } },
    ],
    mock: {
      channel: 'proj-官網改版',
      messages: [
        { who: '小安', color: A, time: '09:12', text: '首頁設計稿更新了，請大家看一下 👀', reactions: ['👍 4', '🎉 2'] },
        { who: '阿哲', color: B, time: '09:20', text: '手機版的選單我下午補上，明天可以進測試。' },
        { who: 'Mia', color: G, time: '09:31', text: '上線檢查清單放在頻道的 Canvas 裡了，有缺的請直接補。' },
      ],
    },
    details: [
      {"title": "頻道怎麼整理工作", "text": "頻道是一個彈性又透明的協作空間。對話依團隊、專案或主題分開，討論、檔案分享與自動化流程都在同一處進行，需要多少頻道就建立多少。", "items": ["依團隊、專案或主題各開一個頻道", "訊息、檔案與流程都留在頻道裡", "頻道數量沒有上限"]},
      {"title": "頻道和私訊怎麼分", "text": "私訊是你和一位或幾位對象之間的對話，像在小房間裡談事情。頻道則是把相關的人集合到同一個空間，圍繞共同的目標工作，可以設為公開或私人。", "items": ["新加入的成員可以往回讀過去的訊息", "加入與離開頻道都很簡單", "離開之後還是找得回來"]},
      {"title": "和公司外部的人共用頻道", "text": "用對方的電子郵件就能邀請其他公司的人共用頻道，這就是 Slack Connect。邀請與接受邀請是否需要管理員核准，依雙方公司的 Slack 設定而定。"},
      {"title": "頻道裡的 AI 與 Salesforce", "text": "Slack AI 可以直接在頻道與對話串裡整理重點，包括整個頻道的每日要點回顧。Salesforce 頻道則把客戶資料帶進頻道，讓團隊圍繞同一位客戶或同一筆商機協作。這些功能的可用範圍依方案而定。"},
    ],
    faq: [
      {"q": "什麼時候用頻道，什麼時候用私訊？", "a": "只和少數幾個人有關、不需要留給其他人看的事，用私訊。需要一群人一起推進、之後還會有人回頭查的事，放在頻道。頻道裡的紀錄，後來加入的人也讀得到。"},
      {"q": "怎麼邀請其他公司的人進頻道？", "a": "用對方的電子郵件寄出共用頻道的邀請即可。你寄出的邀請可能需要管理員核准；對方能不能接受，也要看對方公司的 Slack 設定。"},
      {"q": "頻道的 AI 摘要會用哪一種語言？", "a": "AI 會依照你在個人語言偏好設定裡選的語言回應。原廠列出的支援語言包含繁體與簡體中文、英文、法文、德文、日文、韓文、葡萄牙文與西班牙文。"},
    ],
    more: [{"label": "還在用 LINE 群組談公事？", "path": "slack-vs-line/"}, {"label": "Slack AI 怎麼整理頻道", "path": "ai/#slack-ai"}],
    source: 'https://slack.com/features/channels',
    shots: [
      { src: "channels-ui-zh", alt: "中文介面的 Slack 頻道畫面，左邊是頻道訊息，右邊展開一則訊息的對話串", caption: "頻道裡的每則訊息都可以展開對話串，討論留在原訊息底下，不會洗掉其他話題。" },
      { src: "channel-project", alt: "名為 project-acme 的專案頻道，訊息裡有語音片段、畫板文件與表情符號回應", caption: "一個專案一個頻道：語音片段、文件與討論都集中在同一個地方。" },
    ],
  },
  {
    key: 'slack-connect',
    heroShot: { src: 'connect-channel-zh', alt: '和外部夥伴共用的頻道' },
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
      { who: '業務與客戶成功', title: '每個客戶一個共用頻道', text: '客戶的問題在頻道裡提出，相關同事都看得到，回覆速度比信件快。', shot: { src: 'connect-customer-channel', alt: '客戶專屬的共用頻道' } },
      { who: '專案經理', title: '和外包團隊同步', text: '需求變更、交付檔案與驗收意見都留在共用頻道，不怕漏信。', shot: { src: 'agentforce-external-channel', alt: '和外部團隊共用的頻道' } },
      { who: 'IT 管理員', title: '外部連線看得見', text: '誰和哪家公司連線都有紀錄，離職或專案結束時可以中斷連線。', shot: { src: 'connect-invite-zh', alt: '加入外部頻道的邀請需經管理員核准' } },
    ],
    mock: {
      channel: 'ext-客戶-導入專案',
      messages: [
        { who: '客戶 PM', color: R, time: '14:02', text: '下週二的教育訓練可以改成線上嗎？' },
        { who: '小安', color: A, time: '14:05', text: '可以，我把 Huddle 連結放在這個頻道，當天直接加入。', reactions: ['🙏 1'] },
        { who: '阿哲', color: B, time: '14:11', text: '訓練用的範例工作區也準備好了。' },
      ],
    },
    details: [
      {"title": "四個步驟開始", "text": "從建立頻道到開始協作，流程很短，對方接受邀請也不複雜。", "items": ["建立一個新頻道並命名", "邀請合作夥伴、廠商或客戶加入，並記得通知對方", "對方接受邀請後，你會收到通知", "傳出第一則訊息，開始協作"]},
      {"title": "共用頻道，或先從私訊開始", "text": "可以邀請公司外部的人共用頻道，也可以先不開頻道，直接寄出互傳私訊的邀請，用起來和一般私訊一樣。"},
      {"title": "只開放需要協作的頻道", "text": "Slack Connect 採用和 Slack 相同的安全與合規標準。你不需要讓對方進入整個工作區，只要開放要一起工作的頻道。", "items": ["由你決定合作夥伴能加入哪些空間", "由你決定對方看得到、能分享哪些內容", "管理員可以掌握組織的資料並監看外部存取"]},
      {"title": "哪些團隊用得上", "text": "只要工作需要和公司外部的人來回確認，都適合用共用頻道取代信件往返。", "items": ["業務：和潛在客戶溝通", "客戶成功與客服：經營客戶關係、處理客戶問題", "行銷與採購：和代理商、廠商與供應商共事", "業務發展：和合作夥伴推動共同計畫"]},
    ],
    faq: [
      {"q": "Slack Connect 和一般頻道差在哪裡？", "a": "一般頻道是公司內部的人一起工作的地方。Slack Connect 讓你用同樣的方式和公司外部的人合作，而且只需要開放要協作的那個頻道，不必給對方整個工作區的權限。"},
      {"q": "比電子郵件安全嗎？", "a": "原廠的說法是：管理員可以掌控組織的資料並監看外部存取；在頻道裡工作，團隊只會收到已驗證成員傳來的訊息與檔案，不像電子郵件容易收到垃圾信與釣魚信。"},
      {"q": "資料存放在哪裡？有加密嗎？", "a": "Slack 託管在 Amazon Web Services 環境，預設的資料存放地是美國。透過 data residency 功能，可以為特定類型的靜態資料選擇存放區域。傳輸中與靜態的資料都會加密。可用範圍依方案而定。"},
    ],
    more: [{"label": "管理員必知：外部協作怎麼管", "path": "admin/#external"}, {"label": "Slack 的安全性", "path": "security/"}],
    source: 'https://slack.com/connect',
    shots: [
      { src: "connect-channel-zh", alt: "中文介面的 Slack Connect 頻道，輸入框上方提示頻道裡有 7 位外部人員", caption: "和外部夥伴共用的頻道會清楚標示外部人員人數，發言前就知道誰看得到。" },
      { src: "connect-invite-zh", alt: "中文介面的外部頻道邀請卡片，顯示正在等待管理員核准，旁邊是外部交流選單", caption: "加入外部頻道的邀請要經過管理員核准，選單裡可以管理組織、工作空間與邀請。" },
      { src: "connect-customer-channel", alt: "名為 account-beta 的客戶專屬頻道，提示有 5 位外部人員，右下角是進行中的 Huddle", caption: "客戶專屬頻道裡可以直接開 Huddle，畫面會提示頻道中有幾位外部人員。" },
    ],
  },
  {
    key: 'huddles',
    heroShot: { src: 'huddle', alt: '在頻道裡進行的 Huddle，右側是對話串' },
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
    details: [
      {"title": "從語音開始，需要再加畫面", "text": "每一場 Huddle 都從純語音對話開始。需要更深入討論時，再開視訊、分享螢幕，或在 Huddle 的對話串裡傳訊息。", "items": ["開啟視訊", "分享螢幕畫面", "在 Huddle 對話串傳訊息與連結", "用表情符號回應、換背景與效果"]},
      {"title": "在原本工作的地方發起", "text": "Huddle 從你正在工作的頻道或私訊發起，按一下對話標題上的耳機圖示就開始。桌上型電腦、行動裝置與 iPad 都可以發起或加入。"},
      {"title": "分享過的內容會留下來", "text": "在 Huddle 裡分享的連結、文件與訊息，結束時會自動儲存在 Slack 裡，之後隨時可以回頭查看。"},
      {"title": "AI 會議記錄", "text": "開啟之後，Slack 的 AI 會幫你做筆記，讓你專心對話。Huddle 結束時，重點摘要、行動項目與發言內容已經整理好。這項功能的可用範圍依方案而定。", "items": ["有人開啟 AI 記錄時，所有與會者都會收到通知", "通知會持續顯示，直到 Huddle 結束或有人停止記錄", "沒有人開啟，AI 就不會記錄", "iOS 與 Android 的行動應用程式都支援"]},
    ],
    faq: [
      {"q": "什麼時候適合開 Huddle？", "a": "適合非正式的線上討論或臨時的工作會議，例如快速問一個問題、一起腦力激盪、排除問題，或共同修改簡報與文件。"},
      {"q": "誰看得到 AI 整理的會議記錄與逐字稿？", "a": "AI 記錄會存成一份 Canvas，進行 Huddle 的那個頻道或私訊裡的所有成員都能查看，也可以再分享到其他對話。逐字稿內嵌在這份 Canvas 裡，能開啟 Canvas 的人才看得到，而且不會出現在搜尋結果中。"},
      {"q": "Huddle 有人數或時間限制嗎？", "a": "人數與時間上限依方案而定。歡迎告訴我們團隊的使用情況，我們協助你對照方案。"},
    ],
    more: [{"label": "用 Slack 少開幾場會", "path": "fewer-meetings/"}, {"label": "Slack AI 的摘要與會議筆記", "path": "ai/#slack-ai"}],
    source: 'https://slack.com/features/huddles',
    shots: [
      { src: "huddle", alt: "Huddle 進行中的畫面，左邊是四位與會者的視訊，右邊是對話串，下方顯示 AI notes are on", caption: "Huddle 進行時可以同時開對話串、分享畫面，並開啟 AI 會議筆記。" },
    ],
  },
  {
    key: 'clips',
    heroShot: { src: 'clips-illustration-zh', alt: 'Clips 錄製語音與影像訊息的示意圖' },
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
    details: [
      {"title": "可以錄什麼", "text": "直接在 Slack 裡錄下語音、影片或螢幕畫面，用來傳達最新消息、公告與操作說明。一段 Clip 最長五分鐘。", "items": ["錄影時可以開啟或關閉攝影機", "視訊背景可以模糊處理", "分享螢幕，邊操作邊說明"]},
      {"title": "照自己的方式看", "text": "收到的人可以在方便的時間、用習慣的方式觀看或收聽，需要時可以重複播放。", "items": ["加快或放慢播放速度", "開啟字幕", "快速瀏覽逐字稿"]},
      {"title": "用 Clip 回覆 Clip", "text": "頻道或私訊裡的每個人都能傳送與播放 Clip，也可以自己錄一段，在對話串裡回覆。"},
      {"title": "什麼時候錄一段", "text": "不需要所有人同時到齊的事，貼一段語音或影片就好。人在外面、打字不方便的時候，用錄的也比較快。"},
    ],
    faq: [
      {"q": "一段 Clip 可以錄多久？", "a": "最長五分鐘。"},
      {"q": "什麼情況適合用 Clip，而不是開會？", "a": "更新進度、公告與操作示範這類單向說明，不需要大家同時在線上。錄成 Clip 貼到頻道，每個人有空再看，有問題在對話串回覆。"},
      {"q": "看的人可以調整播放方式嗎？", "a": "可以。能加快、放慢、暫停，也能開關字幕或直接讀逐字稿，並且可以重複觀看。"},
    ],
    more: [{"label": "用 Slack 少開幾場會", "path": "fewer-meetings/"}],
    source: 'https://slack.com/features/clips',
    shots: [
      { src: "clips-illustration-zh", alt: "兩個人看著 Slack 頻道裡一段影片片段的示意插圖", caption: "原廠示意圖：把想說的話錄成片段貼進頻道，對方有空再看。" },
      { src: "channel-project", alt: "專案頻道裡的一則語音片段，下方有 View full transcript 連結", caption: "貼進頻道的語音片段可以直接播放，也能展開完整逐字稿。" },
    ],
  },
  {
    key: 'canvas',
    heroShot: { src: 'canvases', alt: 'Canvas 總覽與範本' },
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
      { who: '專案團隊', title: '專案首頁', text: '把目標、時程、負責人與重要連結放在頻道 Canvas，新加入的人先看這份。', shot: { src: 'slackbot-canvas', alt: '為專案建立計畫 Canvas' } },
      { who: '人資與主管', title: '新人到職指南', text: '把第一週要做的事、要加入的頻道整理成一份 Canvas。', shot: { src: 'canvas-template-onboarding', alt: '新人到職的 Canvas 範本' } },
      { who: '所有人', title: '會議記錄', text: '開會時直接在 Canvas 記錄，會後大家在同一份文件上補充。', shot: { src: 'canvas-template-variables', alt: '會議簡報 Canvas 範本與欄位' } },
    ],
    mock: {
      channel: 'proj-官網改版',
      messages: [
        { who: 'Mia', color: G, time: '09:31', text: '📄 專案首頁', card: { title: 'Canvas：官網改版', lines: ['目標：12 月底前上線新版首頁', '時程：設計 → 開發 → 測試 → 上線', '☑ 設計稿定稿　☐ 手機版測試'] } },
        { who: '小安', color: A, time: '09:40', text: '我把設計稿連結補進去了。' },
      ],
    },
    details: [
      {"title": "一份 Canvas 可以放什麼", "text": "Canvas 是在 Slack 裡建立、整理與分享資訊的地方，各種內容都能放進同一份文件。", "items": ["文字、檔案、圖片與影片", "其他工具的連結預覽", "嵌入 Workflow，讓大家更容易找到自動化流程", "嵌入 List，例如把專案計畫放進專案簡介"]},
      {"title": "三種建立方式", "text": "從個人筆記到整個組織共用的說明文件都適用。", "items": ["頻道與私訊內建：每個頻道與私訊都有自己的 Canvas，在桌面版對話右上角的 Canvas 圖示開啟", "獨立的 Canvas：從側欄的「新建」建立，可以從空白開始，也可以套用範本", "交給流程：由 Workflow 自動建立或更新 Canvas，把流程標準化"]},
      {"title": "不離開 Slack 就能一起編輯", "text": "在 Canvas 裡用留言與對話串和相關的人一起修改，不必另外開一套文件工具，也不用傳附件來回確認。"},
      {"title": "接上其他工具與 AI", "text": "在 Canvas 裡可以看到常用應用程式的連結預覽，並直接對 Salesforce、Jira、Figma 等工具裡的項目採取行動。Slack 的 AI 也能在 Canvas 中協助擬定專案計畫、發想點子或產生重點摘要，可以參考既有的對話，也可以從頭寫起。AI 功能的可用範圍依方案而定。"},
    ],
    faq: [
      {"q": "Canvas 和一般的雲端文件有什麼不同？", "a": "Canvas 就在 Slack 裡，掛在頻道或私訊旁邊。討論和文件放在同一個地方，還能嵌入 Workflow 與 List，適合放這個頻道最常被問、最常要找的資訊。"},
      {"q": "怎麼建立 Canvas？", "a": "每個頻道與私訊都內建一份 Canvas，在桌面版開啟對話後，按右上角的 Canvas 圖示即可。要建立獨立的 Canvas，從側欄的「新建」選擇 Canvas。可建立的數量依方案而定。"},
      {"q": "放在 Canvas 裡的內容安全嗎？", "a": "Canvas 遵循 Slack 的安全措施，並可搭配 Enterprise Key Management、資料外洩防護、資料保留與法務保留等合規工具使用。這些工具的可用範圍依方案而定。"},
    ],
    more: [{"label": "用 Lists 追蹤專案與待辦", "path": "features/lists/"}, {"label": "Slack 的 AI 功能", "path": "ai/"}],
    source: 'https://slack.com/features/canvas',
    shots: [
      { src: "canvas-template-onboarding", alt: "畫板範本挑選畫面，左側是範本清單，右側預覽 Employee Onboarding 範本與待辦核取清單", caption: "從範本建立畫板：新人到職、專案規劃、一對一會議紀錄都有現成的起點。" },
      { src: "canvas-template-variables", alt: "名為 Executive Briefing 的畫板範本，欄位用變數表示，旁邊是填寫表單", caption: "自訂範本可以放變數，使用時填表單就能產生一份新的畫板。" },
      { src: "canvases", alt: "Canvases 總覽頁，上方是範本，下方列出近期的畫板", caption: "所有畫板集中在同一頁，可以依自己建立或他人分享篩選。" },
    ],
  },
  {
    key: 'lists',
    heroShot: { src: 'lists-tracker-zh', alt: '清單與項目對話串' },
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
      { who: '行銷團隊', title: '活動籌備清單', text: '場地、講者、宣傳素材各有負責人與期限，進度不用再一個個問。', shot: { src: 'lists-table-zh', alt: '清單的表格檢視：工作、負責人、到期日與狀態' } },
      { who: 'IT 與行政', title: '內部申請追蹤', text: '同事用表單提出申請，自動變成清單項目，處理狀態公開透明。', shot: { src: 'lists-item-zh', alt: '清單項目卡片：技術請求的負責人、優先順序與狀態' } },
      { who: '小型專案', title: '輕量的專案管理', text: '不需要完整專案管理工具的小任務，直接在頻道旁邊管理。', shot: { src: 'lists-board-zh', alt: '清單的看板檢視，依狀態分欄' } },
    ],
    mock: {
      channel: 'team-行銷',
      messages: [
        { who: 'Mia', color: G, time: '13:05', text: '📋 年度活動籌備', card: { title: 'List：年度活動', lines: ['場地確認　小安　已完成', '講者邀請　阿哲　進行中', '報名頁面　Mia　未開始'] } },
        { who: '阿哲', color: B, time: '13:20', text: '講者那項我更新了狀態，還差一位回覆。' },
      ],
    },
    details: [
      {"title": "從開始到結束都在 Slack 裡追蹤", "text": "團隊可以在 Lists 裡建立、追蹤與管理專案，不必為了更新進度切換到另一套應用程式。被指派工作的人，在同一個地方就能看到需要的背景資訊。", "items": ["追蹤交付項目", "指派負責人", "掌握到期日"]},
      {"title": "從個人待辦到跨部門專案", "text": "Lists 適合各種規模的工作清單。", "items": ["個人的待辦事項", "小團隊的行動項目", "跨職能專案團隊的所有交付項目", "客戶導入時程、員工到職、產品發布"]},
      {"title": "用流程收集與分類請求", "text": "Workflow 也能在 Lists 裡使用。把例行工作自動化、連結應用程式，讓清單成為收集、排定優先順序與處理請求的地方。"},
      {"title": "和 Canvas、Slack Connect 搭配", "text": "List 可以嵌入 Canvas，例如把專案計畫的清單直接放進專案簡介。也可以透過 Slack Connect 把清單分享給合作夥伴與客戶，和外部團隊一起管理工作。"},
    ],
    faq: [
      {"q": "Lists 可以拿來管理專案嗎？", "a": "可以。團隊能一起追蹤交付項目、指派負責人、掌握到期日並在項目上協作。原廠舉的例子包含客戶導入時程與行動項目、員工到職、產品發布。"},
      {"q": "各部門會怎麼用 Lists？", "a": "原廠列出的用法：業務團隊規劃交易策略、準備客戶會議；客服團隊用標準化的回應流程彙整並解決事件；行銷團隊在規劃活動時追蹤交付項目並指派負責人；處理內部請求的團隊則用來收集、排序與管理收到的請求。"},
      {"q": "清單可以分享給公司外部的人嗎？", "a": "可以，透過 Slack Connect 就能和合作夥伴與客戶共用清單。可用範圍依方案而定。"},
    ],
    more: [{"label": "30 個自動化點子", "path": "automation/"}, {"label": "Workflow Builder 流程自動化", "path": "features/workflow-builder/"}],
    source: 'https://slack.com/features/task-list',
    shots: [
      { src: "lists-tracker-zh", alt: "中文介面的清單「帳戶追蹤工具」，每列有工作名稱與狀態，右側展開對話串", caption: "清單的每個項目都有自己的對話串，討論跟著項目走。" },
      { src: "lists-board-zh", alt: "中文介面的清單「客戶事件」，以看板檢視分成進行中、已解決、已封鎖三欄", caption: "同一份清單可以切換成看板檢視，依狀態分欄。" },
      { src: "lists-table-zh", alt: "中文介面的清單表格，欄位有工作、負責人、到期日、狀態與檔案", caption: "表格檢視：負責人、到期日、狀態與附件一目了然。" },
      { src: "lists-item-zh", alt: "中文介面的清單項目卡片「技術請求」，顯示負責人、優先順序星等與狀態", caption: "單一項目的詳細內容：負責人、優先順序與狀態都是可自訂的欄位。" },
    ],
  },
  {
    key: 'workflow-builder',
    heroShot: { src: 'workflow-builder-publish', alt: '在 Workflow Builder 發布請假流程' },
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
      { who: '團隊主管', title: '每日站會提醒', text: '每天早上九點自動在頻道提醒大家回報進度，回覆集中在對話串。', shot: { src: 'automation-checkin', alt: '流程每天在頻道發出進度回報提醒' } },
      { who: 'IT 服務台', title: '報修與申請', text: '同事填表單報修，流程自動通知負責人並建立追蹤項目。', shot: { src: 'workflow-ticket-notifier', alt: '流程把新的報修單通知送進頻道' } },
      { who: '人資', title: '新人到職流程', text: '新成員加入頻道時，自動傳送歡迎訊息與到職須知。', shot: { src: 'automation-workflow-menu', alt: '頻道裡的到職歡迎訊息與可啟動的流程選單' } },
    ],
    mock: {
      channel: 'team-產品',
      messages: [
        { who: '每日站會', color: K, time: '09:00', text: '早安！請在對話串回報：昨天完成什麼、今天要做什麼、有沒有卡住。', app: true, reactions: ['✅ 6'] },
        { who: '請假申請', color: K, time: '10:15', text: '收到一筆新的申請：', app: true, card: { title: '表單回覆', lines: ['申請人：阿哲', '日期：12/30', '狀態：等待主管核准'] } },
      ],
    },
    details: [
      {"title": "流程是怎麼跑起來的", "text": "可以把 Workflow 想成一連串的動作與回應。每個流程都在觸發條件成立時啟動，接著依序執行你設定的步驟。", "items": ["自動觸發：例如排定的日期與時間", "由人觸發：有人做了某個動作才啟動", "步驟可以是傳送訊息、請人填自訂表單", "也可以用連接器的步驟，把資料送到其他工具"]},
      {"title": "簡單或複雜的流程都能做", "text": "從只有一個步驟的小工作，到有多重分支的流程都能處理。Workflow 內建條件邏輯，最多支援 15 個條件，適合事件分類、轉送請求與核准作業。"},
      {"title": "把其他工具接進流程", "text": "Workflow Builder 內建 Salesforce 與 70 種以上應用程式的連接器，可以把資訊自動送到 Jira、Salesforce、Google 試算表等工具。需要更進一步時，可以用 Slack API 寫自訂步驟。"},
      {"title": "請 AI 幫忙做流程", "text": "沒有技術背景也沒關係，把需求告訴 AI，它會幫你建立流程。流程裡還可以加入「產生 AI 回應」步驟：用日常用語寫提示，並連結 Slack 裡的知識來源，讓回應符合情境。AI 功能的可用範圍依方案而定。"},
      {"title": "讓團隊找得到流程", "text": "做好的流程可以放在團隊平常工作的地方。", "items": ["在訊息裡傳送流程", "嵌入 Canvas", "在頻道裡加上書籤"]},
    ],
    faq: [
      {"q": "要會寫程式才能用嗎？", "a": "不用。Workflow Builder 是為非技術人員設計的，用選單與設定就能組出流程，也可以直接請 AI 幫你建立。需要更進階的整合時，才會用到 Slack API。"},
      {"q": "有哪些常見的流程範例？", "a": "原廠列出的例子包含：和新成員分享資訊、把休假單送交核准、提交支援單，以及向同事徵求意見回饋。"},
      {"q": "可以把流程連到其他服務嗎？", "a": "可以。透過連接器，流程能把資訊自動傳到 Jira、Salesforce、Google 試算表等工具。"},
    ],
    more: [{"label": "30 個自動化點子", "path": "automation/"}, {"label": "Slack Code：我們能幫你寫的部分", "path": "slack-code/"}],
    source: 'https://slack.com/features/workflow-automation',
    shots: [
      { src: "workflow-steps-zh", alt: "中文介面的工作流程設計示意，說明透過表單接收意見回饋，再把回應傳送到頻道並記錄在清單", caption: "原廠示意圖：用表單收集意見，回應自動送到頻道並寫進清單，最後發布工作流程。" },
      { src: "workflow-builder-publish", alt: "Workflow Builder 裡名為 PTO Request 的流程，包含按鈕判斷與傳送訊息步驟，右上角是 Publish 按鈕", caption: "請假申請流程：設定核准按鈕與通知訊息後按 Publish 就能上線。" },
      { src: "workflow-approval-form", alt: "名為 Start Approval 的表單，欄位包含核准名稱、要核准的內容、核准人與張貼位置", caption: "簽核流程的表單：指定核准人、需要幾位核准，以及結果要貼到哪個頻道。" },
      { src: "automation-templates", alt: "Workflow templates 範本清單，有 Incident response、Collect information、Weekly reminder 等", caption: "內建範本可以直接套用再調整。" },
    ],
  },
  {
    key: 'integrations',
    heroShot: { src: 'integrations-apps-zh', alt: 'Slack 裡的應用程式頁' },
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
      { who: '工程團隊', title: '開發通知進頻道', text: '程式碼合併、部署結果與監控警示送到團隊頻道，所有人同步看到。', shot: { src: 'slack-code-pr-mobile', alt: '手機上收到 pull request 的審查通知' } },
      { who: '使用 Jira 的團隊', title: 'Slack × Jira', text: '在頻道裡收到工作項目更新、直接建立工作項目。鈦坦科技同時是 Atlassian 代理，兩邊都能協助。', shot: { src: 'workflow-jira-issue', alt: '在 Slack 裡建立 Jira 工作項目的步驟' } },
      { who: '業務單位', title: '文件協作', text: '貼上雲端文件連結就能預覽，權限申請也在 Slack 裡處理。', shot: { src: 'integrations-work-objects-zh', alt: '貼上連結後顯示的文件與紀錄預覽卡片' } },
    ],
    mock: {
      channel: 'dev-部署通知',
      messages: [
        { who: 'Deploy Bot', color: K, time: '15:02', text: '✅ production 部署成功（v2.4.1）', app: true },
        { who: 'Jira Cloud', color: B, time: '15:10', text: '工作項目狀態更新：', app: true, card: { title: 'WEB-128 首頁改版', lines: ['狀態：進行中 → 待驗收', '負責人：阿哲'] } },
        { who: '小安', color: A, time: '15:14', text: '收到，我來驗收。' },
      ],
    },
    details: [
      {"title": "常見的整合類型", "text": "原廠依用途列出幾個常見類別，以下是各類別的例子。", "items": ["專案管理：Notion", "客戶支援：Salesforce Service Cloud、Zendesk、Freshdesk", "CRM：Salesforce Sales Cloud、HubSpot、ZoomInfo", "檔案管理：Google 雲端硬碟、Dropbox", "開發工具：GitHub、GitLab、PagerDuty、AWS Chatbot"]},
      {"title": "在對話裡直接處理：工作物件", "text": "工作物件讓應用程式的資料不再只是一條連結。在對話裡就能看到來自 Asana、PagerDuty、Box、Highspot 等應用程式的互動式預覽，並直接編輯紀錄、把工作標示為完成或核准請求。"},
      {"title": "把 Agent 也接進來", "text": "Agentforce、ChatGPT、Claude、Notion、Slackbot、Writer 等 Agent 可以連結到你在 Slack 裡的對話與資料，在你平常工作的地方提供協助。你也可以透過 MCP 伺服器，把常用的工具連結到 Slackbot。"},
      {"title": "安裝與管理", "text": "在 Slack Marketplace 找到應用程式後，按「新增至 Slack」並依提示安裝或連結帳號。管理時從工作區名稱開啟選單，選「設定與管理」，再選「管理應用程式」。", "items": ["為每個已安裝的應用程式設定權限", "不需要的整合可以移除", "定期檢查整合是否還符合團隊需要"]},
      {"title": "自己開發", "text": "公司有自訂工具或特定流程時，可以用 Workflow Builder 建立自己的流程，或用 Slack API 開發整合內部工具、流程與資料的應用程式與 Agent。"},
    ],
    faq: [
      {"q": "接上應用程式與 AI 之後，資料安全嗎？", "a": "原廠的說明是：你傳送的訊息與檔案都經過加密，公司還可以自行掌控加密金鑰。Slack 不會用你的資料訓練 AI 模型，AI 只會處理你本來就能存取的訊息，並且只在 Slack 的系統內運作。"},
      {"q": "可以安裝幾個應用程式？", "a": "可安裝的數量依方案而定。另外，部分應用程式本身需要另外付費或訂閱。"},
      {"q": "公司內部的系統也能接進 Slack 嗎？", "a": "可以，用 Slack API 就能開發。鈦坦科技是軟體開發公司，這部分我們可以實際動手協助。"},
    ],
    more: [{"label": "Slack Code 與自訂 Agent", "path": "slack-code/"}, {"label": "管理員必知：App 怎麼審", "path": "admin/#apps"}],
    source: 'https://slack.com/integrations',
    shots: [
      { src: "integrations-apps-zh", alt: "中文介面的應用程式頁，列出 ChatGPT、Claude、Cursor、Notion、Vercel 等應用程式", caption: "應用程式頁集中列出工作空間可用的工具與 AI 應用程式。" },
      { src: "integrations-work-objects-zh", alt: "中文介面的連結應用程式示意，Salesforce 報價、GitHub 任務與 Google 簡報以卡片形式展開", caption: "貼上其他系統的連結會展開成卡片，在 Slack 裡就能看到重點並跳回原系統。" },
      { src: "integrations-agents-zh", alt: "中文介面的訊息輸入框，輸入 @ 之後出現 Notion、Claude、ChatGPT、Agentforce 等代理選單", caption: "在輸入框用 @ 就能呼叫已安裝的 AI 代理。" },
    ],
  },
  {
    key: 'salesforce',
    heroShot: { src: 'salesforce-record-in-slack', alt: '在 Slack 裡檢視 Salesforce 的商機紀錄' },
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
      { who: '業務團隊', title: '客戶頻道', text: '重要客戶各有頻道，商機進度與客戶對話都在裡面。', shot: { src: 'salesforce-lead-notification', alt: '客戶頻道裡的 Salesforce 紀錄' } },
      { who: '客服團隊', title: '案件協作', text: '遇到需要其他部門協助的案件，把相關的人拉進來一起處理。', shot: { src: 'agentforce-channel-expert', alt: '頻道對話串裡一起處理問題' } },
      { who: '管理層', title: '即時掌握', text: '不用等週報，在頻道就能看到重要客戶的最新狀況。', shot: { src: 'agent-pipeline-card', alt: 'Agent 在對話裡提供的商機總覽卡片' } },
    ],
    mock: {
      channel: 'acct-重點客戶',
      messages: [
        { who: '小安', color: A, time: '11:02', text: '客戶下週要看報價，誰可以幫我確認授權數量？' },
        { who: 'Agentforce', color: B, time: '11:03', text: '我可以搜尋資料、摘要紀錄並草擬信件。需要我整理這個客戶的最新紀錄嗎？', app: true },
        { who: 'Mia', color: G, time: '11:10', text: '數量我確認過了，已更新在紀錄裡。' },
      ],
    },
    details: [
      {"title": "在對話裡使用客戶資料", "text": "在 Slack 裡就能搜尋客戶資料並採取行動，包括查看指標、把工作自動化與更新紀錄。客戶有新的活動時，團隊也能直接在 Slack 收到通知。"},
      {"title": "Salesforce 頻道", "text": "Salesforce 頻道是專門為特定客戶、商機或服務案件開的頻道，把相關的團隊、CRM 資料與對話放在同一個空間，而且同時存在於 Salesforce 與 Slack 裡。", "items": ["在頻道裡取得即時更新", "針對商機討論策略", "直接編輯紀錄"]},
      {"title": "Slackbot 與 Agentforce", "text": "Slackbot 了解你的工作內容與合作對象，能把對話整理成 CRM 紀錄、記下後續步驟並讓資料保持最新。它也會替每項工作找出合適的 Agent、應用程式或流程。Agentforce 的 Agent 則可以在 Slack 裡監看流程、找出知識並執行後續步驟。"},
      {"title": "各部門的對應方案", "text": "Salesforce 為不同部門提供可以直接在 Slack 裡使用的方案。實際可用的項目依方案與授權而定。", "items": ["Agentforce Sales：業務代表、主管與 Agent 在同一個工作空間推進交易", "Agentforce 服務：把 Service Cloud 的資料、流程與知識延伸到各團隊", "Agentforce IT 服務：用對話式自助服務支援員工", "Tableau Next：在 Slack 取得即時指標", "Flow：不寫程式，把 Salesforce 資料帶進 Slack 並自動化流程"]},
    ],
    faq: [
      {"q": "把 CRM 放進 Slack 是什麼意思？", "a": "客戶資訊在平常工作的地方就看得到，不必另外登入系統。傳一則訊息就能更新交易資訊、記錄客戶通話，並和團隊分享分析結果。"},
      {"q": "AI 在這裡能幫團隊做什麼？", "a": "原廠舉的例子有三個：通話前先把很長的對話整理成摘要、依照討論內容草擬後續追蹤訊息，以及快速找出客戶紀錄相關問題的答案。"},
      {"q": "Salesforce 頻道和一般頻道有什麼不同？", "a": "一般頻道只有對話。Salesforce 頻道另外帶有客戶資料與 CRM 的快速操作，並把團隊的討論連回客戶紀錄，適合圍繞特定客戶、商機或案件協作。"},
    ],
    more: [{"label": "在 Slack 裡開始用 Agentforce", "path": "agentforce/"}, {"label": "Slackbot 實戰與提示詞", "path": "slackbot/"}],
    source: 'https://slack.com/salesforce-slack-integration',
    shots: [
      { src: "salesforce-record-in-slack", alt: "Slack 裡開啟的 Salesforce 商機紀錄，顯示階段、金額與快速動作按鈕", caption: "Salesforce 商機紀錄直接在 Slack 裡開啟，可以記錄通話、更新商機。" },
      { src: "salesforce-lead-notification", alt: "客戶頻道裡由 Salesforce App 貼出的新名單通知，列出職稱、公司、名單來源等欄位", caption: "新名單進來時自動通知到客戶頻道，欄位內容一起帶入。" },
    ],
  },
  {
    key: 'enterprise',
    heroShot: { src: 'security-private-zh', alt: '只有本人可以檢視的私人內容' },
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
    details: [
      {"title": "傳輸與儲存都加密", "text": "資料在用戶端與服務之間傳輸時加密，存放在正式環境的資料庫、檔案與備份也加密。", "items": ["傳輸中：TLS 1.2 以上", "靜態資料：以符合 FIPS 140-2 的標準加密", "Enterprise Key Management：用自己的金鑰管理加密"]},
      {"title": "資料放在哪裡", "text": "Slack 託管在 Amazon Web Services 環境，預設的資料存放地是美國。客戶資料在共用的基礎架構上以邏輯方式彼此區隔；透過 data residency，可以為特定類型的靜態資料選擇存放區域。"},
      {"title": "Slack 內部的存取控管", "text": "原廠人員能接觸到什麼，同樣有嚴格限制。", "items": ["依職務授權，只能存取工作上確實需要的資料", "存取存放客戶資料的正式環境一律需要多因素驗證", "正式環境的管理存取與特權指令都會留下紀錄"]},
      {"title": "AI 與資料", "text": "Slack 不會用你的資料訓練 AI 模型。AI 只會處理你本來就能存取的訊息，並且只在 Slack 的系統內運作。"},
      {"title": "刪除、備份與事件應變", "text": "使用者刪除資料或管理員設定的保留期限到期時，資料會從正式系統移除。完整備份至少每天一次。發生安全事件時依嚴重程度分級處理，受影響的客戶會收到通知。"},
    ],
    faq: [
      {"q": "Slack 會拿我們的資料訓練 AI 嗎？", "a": "不會。原廠說明 Slack 不會用客戶資料訓練 AI 模型，AI 也只會處理使用者本來就有權限存取的訊息。"},
      {"q": "可以指定資料存放的地區嗎？", "a": "可以透過 data residency 為特定類型的靜態資料選擇存放區域。這項功能的可用範圍依方案而定，我們會協助你確認。"},
      {"q": "管理員實際上要設定哪些東西？", "a": "角色與權限、App 審批、資料保留、匯出與帳號生命週期等。我們把這些整理成「管理員必知」九個主題，公開分享。"},
    ],
    more: [{"label": "Slack 的安全性：完整整理", "path": "security/"}, {"label": "管理員必知：九個主題", "path": "admin/"}],
    source: 'https://slack.com/trust',
    shots: [
      { src: "security-private-zh", alt: "中文介面的私人檔案與畫板示意，標示只有你可以檢視，旁邊有 AICPA SOC 標章", caption: "原廠示意圖：私人內容只有本人看得到，服務通過 SOC 稽核。" },
      { src: "enterprise-search-results", alt: "企業搜尋結果頁，左側依 Slack、Google Drive、Jira Cloud 等來源分類，部分結果標示 Only visible to you", caption: "企業搜尋跨多個系統找資料，結果依每個人的權限顯示。" },
    ],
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
