// Fake AOL core: keywords, channels, mail, chat room. Pure data + logic.
// UI text is English. Chinese here is people content only: sender names,
// mail they wrote, chat-room lines. News headlines are English with
// Chinese names inside.
(function (root) {
  "use strict";

  // Keyword -> desktop window id (or special view).
  var KEYWORDS = {
    paint: "win-paint",
    draw: "win-paint",
    minesweeper: "win-mine",
    mines: "win-mine",
    calculator: "win-calc",
    calc: "win-calc",
    notepad: "win-note",
    notes: "win-note",
    msn: "win-msn",
    messenger: "win-msn",
    chat: "aol-chat",
    mail: "aol-mail",
    email: "aol-mail",
    news: "aol-news",
    network: "win-net",
    neighbors: "win-net",
    dial: "win-dial",
    modem: "win-dial",
    home: "aol-home",
    help: "aol-help",
    keywords: "aol-help",
    buddy: "aol-home",
    xiaobai: "ext:/xiaobai/",
    countdown: "ext:/countdown/",
    tetris: "ext:/tetris/",
  };

  function routeKeyword(word) {
    var k = String(word || "").trim().toLowerCase().replace(/\s+/g, "");
    if (!k) return null;
    return KEYWORDS[k] || null;
  }

  var CHANNELS = [
    {
      id: "news", name: "News", icon: "📰",
      stories: [
        { head: "大肚黄 diet plan still classified, sources say",
          body: "The famous diet plan remains locked. Officials refuse to comment. Lunch was served anyway." },
        { head: "小白 steps in third puddle today, witnesses confirm",
          body: "The puddle was small. The splash was not. A spare pair of socks has been sent to the scene." },
        { head: "Local desktop adds four new windows, nobody can stop it",
          body: "Residents report the desktop now contains chat, mail, neighbors and a modem. Experts call it 1995." },
      ],
    },
    {
      id: "sports", name: "Sports", icon: "🏆",
      stories: [
        { head: "小强 leg day declared a local holiday",
          body: "Stairs everywhere reported a quiet day. The champion walked like a penguin and smiled." },
        { head: "小企鹅 fish stock hits record high",
          body: "Inventory reached 999 fish. Analysts say the penguin is, quote, very proud." },
      ],
    },
    {
      id: "money", name: "Money", icon: "💰",
      stories: [
        { head: "Egg prices up, 小强 stockpiles three trays",
          body: "Protein futures rose for the third week. Chicken breast remains a strong buy." },
        { head: "大肚黄 belly futures steady at 512 GB",
          body: "Growth continues at lunch speed. Investors are advised to bring snacks." },
      ],
    },
    {
      id: "fun", name: "Entertainment", icon: "🎬",
      stories: [
        { head: "小花 laugh rated most contagious in town",
          body: "Health officials confirm: one laugh leads to another. No cure is wanted." },
        { head: "木子李 releases 47th unsent letter, fans moved",
          body: "The letter was not sent. Critics call it his most honest work yet." },
      ],
    },
    {
      id: "weather", name: "Weather", icon: "🌦",
      stories: [
        { head: "Puddle warning issued for 小白 route",
          body: "Expect scattered puddles and one falling bottle. Carry spare socks." },
        { head: "South Pole: cold, fish excellent",
          body: "小企鹅 reports clear skies and a moving iceberg. Dress warm." },
      ],
    },
  ];

  // Mail written by the desktop people (Chinese content).
  var MAILS = [
    {
      id: "m1", from: "大肚黄", subject: "周末来吃饭！",
      body: "周末我下厨，卤肉饭加炸鸡腿。\n你带肚子来就行，别的都不用带。\n\n减肥的人不要回这封邮件。\n\n—— 大肚黄",
      unread: true,
    },
    {
      id: "m2", from: "木子李", subject: "寄你一首诗",
      body: "新诗一首，寄给你：\n\n桌面有邻居，邻居有电脑。\n电脑里有诗，诗里有远方。\n\n写得不好，见笑。\n\n—— 木子李",
      unread: true,
    },
    {
      id: "m3", from: "小企鹅", subject: "鱼的照片寄到了",
      body: "鱼的照片在我的共享文件夹里，冰山照片那一栏。\n真鱼寄了两条给大肚黄，他说先冻着。\n\n南极冷，但是快乐。\n\n—— 小企鹅",
      unread: true,
    },
    {
      id: "m4", from: "小白女郎", subject: "救命，我的鞋又湿了",
      body: "呜呜，我的鞋又湿了。\n这次是左脚，上次是右脚，很公平。\n\n你有多余的袜子吗？粉色的最好。\n\n—— 小白",
      unread: false,
    },
  ];

  // Fixed reply letters, one per sender, after you reply.
  var MAIL_REPLIES = {
    "大肚黄": { subject: "Re: 周末来吃饭！", body: "收到！那我多做一锅。\n你负责吃，我负责添饭，分工明确。\n\n—— 大肚黄" },
    "木子李": { subject: "Re: 寄你一首诗", body: "你回信了，我很高兴。\n这封我寄出去了，是第 48 封，终于寄出去一封。\n\n—— 木子李" },
    "小企鹅": { subject: "Re: 鱼的照片寄到了", body: "照片好看吧。\n下次寄一条真鱼给你，冻得硬硬的，像冰棍。\n\n—— 小企鹅" },
    "小白女郎": { subject: "Re: 救命，我的鞋又湿了", body: "袜子收到了！粉色的！\n我今天穿着它，一次都没摔，神奇袜子。\n\n—— 小白" },
  };

  function replyFor(from) {
    return MAIL_REPLIES[from] || { subject: "Re: Hello", body: "收到啦，谢谢你回信！\n\n—— " + from };
  }

  // Chat room regulars and their fixed lines (people content).
  var ROOM_PEOPLE = [
    { name: "CoolCat95", color: "#c2255c" },
    { name: "Dragon88", color: "#1971c2" },
    { name: "MeiMei_88", color: "#e8590c" },
    { name: "Sk8erBoi", color: "#2b8a3e" },
    { name: "LuckyStar", color: "#7048e8" },
    { name: "NoodleKing", color: "#a61e4d" },
  ];
  var ROOM_LINES = [
    { from: "CoolCat95", text: "有人吗有人吗，刚拨号上来，56k 就是快" },
    { from: "Dragon88", text: "56k？我才 33.6，你别炫耀了" },
    { from: "MeiMei_88", text: "哈哈哈我妈妈刚才拿起电话，我掉线了" },
    { from: "Sk8erBoi", text: "谁玩扫雷，我刚破纪录，99 秒" },
    { from: "NoodleKing", text: "深夜放毒，我刚吃完一碗牛肉面" },
    { from: "LuckyStar", text: "A/S/L？开玩笑的，聊点别的" },
    { from: "CoolCat95", text: "我家的猫踩键盘，打出一串乱码发给我朋友了" },
    { from: "Dragon88", text: "下载一首歌要半小时，谁懂" },
    { from: "MeiMei_88", text: "楼上+1，我下载到 99% 断线了" },
    { from: "Sk8erBoi", text: "明天考试，我还在聊天室，我完了" },
    { from: "NoodleKing", text: "考试算什么，面要趁热吃" },
    { from: "LuckyStar", text: "大家晚安，我妈喊我睡觉了" },
  ];
  var ROOM_REPLIES = [
    { from: "CoolCat95", text: "哟，新人说话了，欢迎欢迎" },
    { from: "MeiMei_88", text: "哈哈哈说得对" },
    { from: "Dragon88", text: "+1" },
    { from: "NoodleKing", text: "聊饿了，我去煮面" },
    { from: "LuckyStar", text: "这个话题我喜欢，继续继续" },
    { from: "Sk8erBoi", text: "666" },
  ];

  function roomLine(index) {
    var i = ((index % ROOM_LINES.length) + ROOM_LINES.length) % ROOM_LINES.length;
    return ROOM_LINES[i];
  }
  function roomReply(index) {
    var i = ((index % ROOM_REPLIES.length) + ROOM_REPLIES.length) % ROOM_REPLIES.length;
    return ROOM_REPLIES[i];
  }

  // Mail state helpers (pure): state is {read:{}, deleted:{}, extra:[...]}
  function visibleMails(state) {
    state = state || {};
    var deleted = state.deleted || {};
    var read = state.read || {};
    var base = MAILS.filter(function (m) { return !deleted[m.id]; }).map(function (m) {
      return Object.assign({}, m, { unread: m.unread && !read[m.id] });
    });
    var extra = (state.extra || []).filter(function (m) { return !deleted[m.id]; });
    return extra.concat(base);
  }
  function unreadCount(state) {
    return visibleMails(state).filter(function (m) { return m.unread; }).length;
  }

  var api = {
    KEYWORDS: KEYWORDS,
    routeKeyword: routeKeyword,
    CHANNELS: CHANNELS,
    MAILS: MAILS,
    replyFor: replyFor,
    ROOM_PEOPLE: ROOM_PEOPLE,
    ROOM_LINES: ROOM_LINES,
    roomLine: roomLine,
    roomReply: roomReply,
    visibleMails: visibleMails,
    unreadCount: unreadCount,
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.AolCore = api;
})(typeof window !== "undefined" ? window : globalThis);
