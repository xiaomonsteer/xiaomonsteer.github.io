// Fake MSN Messenger core: contacts + fixed lines. Pure logic, no DOM.
// UI text lives in app.js (English). Chinese here is people content only:
// names, signatures, and the lines they say.
(function (root) {
  "use strict";

  var CONTACTS = [
    {
      id: "xiaobai", name: "小白女郎", status: "away",
      signature: "今天也要小心天上掉东西…", color: "#d6336c", replyMs: 1,
    },
    {
      id: "xiaohua", name: "小花女郎", status: "online",
      signature: "笑一笑，十年少～", color: "#e8590c", replyMs: 1,
    },
    {
      id: "xiaoqiang", name: "小强帅哥", status: "busy",
      signature: "今天练腿，勿扰（其实可扰）", color: "#1971c2", replyMs: 1.9,
    },
  ];

  var LINES = {
    xiaobai: {
      greeting: [
        "在的在的！刚从水坑里爬出来，鞋还湿着呜呜",
        "你来啦！我今天只摔了一跤，算超常发挥",
        "在呢在呢，刚才天上掉下来一个瓶子，差一厘米！",
      ],
      hello: [
        "你好呀你好呀，今天有没有被什么东西砸到？没有的话太好了",
        "哈喽～我刚躲过一群鸽子，心跳还没平",
      ],
      howru: [
        "还活着！膝盖有点青，但是活着！",
        "挺好的，就是袜子又只剩一只了，另一只不知道被风吹哪去了呜呜",
      ],
      food: [
        "说到吃，我刚买的包子掉地上了，滚了三圈，捡起来还能吃吗……",
        "我中午吃的面，汤洒了一身，现在整个人是牛肉味的",
      ],
      tired: [
        "累的话就躺下吧，我经常躺，地上凉快，就是容易被踩",
        "我也累，刚才追公交追了两条街，公交没追上，鞋跑掉一只",
      ],
      laugh: [
        "哈哈哈你一笑我也想笑，虽然不知道笑什么",
        "嘿嘿，你开心就好，我今天的倒霉都值了",
      ],
      bye: [
        "拜拜～路上小心水坑和天上掉的东西！",
        "嗯嗯你去忙吧，我去把湿鞋晾一下呜呜",
      ],
      weather: [
        "下雨天最怕了，伞永远在最需要的时候翻过去",
        "今天风好大，我的裙子差点飞走，幸好我抓住了……头发没抓住",
      ],
      work: [
        "工作什么的，我刚把文件洒了咖啡，正在一张张吹干呜呜",
        "老板说我很努力，就是努力的方向老是撞墙",
      ],
      sport: [
        "运动？我每天被鸽子追着跑，算有氧吧",
        "小强说带我健身，我去了，跑步机把我甩下来了",
      ],
      name_xiaohua: [
        "小花姐姐最好了！上次我摔倒她扶我，还分我一半奶茶",
        "小花呀，她笑起来像太阳，我倒霉的时候看看她就好了",
      ],
      name_xiaoqiang: [
        "小强哥人可好了，就是带我健身那次……不说了呜呜",
        "他说我太瘦要多吃，然后请我吃了三碗饭，我走不动了",
      ],
      name_xiaobai: [
        "我？我挺好的呀，就是门牙又磕了一下下",
        "叫我干嘛，我在躲瓶子呢",
      ],
      love: [
        "喜欢这种事……我先喜欢上不摔跤的自己吧呜呜",
        "哎呀别问我，我连自己的鞋都管不住",
      ],
      money: [
        "钱？我的钱包上周掉下水道了，现在用塑料袋装零钱",
        "发工资那天最开心，然后第二天就交了修鞋钱",
      ],
      game: [
        "游戏我玩扫雷，第一下就踩雷，小强说这是天赋",
        "俄罗斯方块我能玩，就是方块老往我头上掉，习惯了",
      ],
      help: [
        "你说你说，我能帮的一定帮，帮倒忙的概率……有点高",
        "需要我吗？我虽然倒霉，但跑腿很快的，被追出来的速度",
      ],
      sad: [
        "别难过啦，我给你讲个我今天的倒霉事，听完你就平衡了",
        "呜呜抱抱，我难过的时候就数门牙，数着数着就忘了",
      ],
      compliment: [
        "真的吗真的吗？我今天头发还翘着呢嘿嘿",
        "哎呀你夸我，我一会儿肯定要撞门框了，提前说谢谢",
      ],
      fallback: [
        "刚才有个瓶子从楼上掉下来，我躲开了！今天运气爆棚",
        "呜呜我的白裙子又沾上泥点了，明明走的是干路",
        "你说鸽子为什么总追我，是我长得像面包吗",
        "我新买的伞，第一次用就被风吹成喇叭了",
        "今天过马路特别顺利，一辆车都没溅我水，感动",
        "我的鞋带自己开了三次，我怀疑它想单飞",
        "刚才扶老奶奶过马路，结果她走得比我快",
        "我把钥匙锁屋里了，正在跟门锁商量",
        "吃冰棍的时候冰棍掉地上了，蚂蚁们开派对了",
        "我今天没摔跤！……等一下，刚才那下算吗",
        "你在干嘛呀，我在给膝盖贴创可贴，粉色的，好看",
        "风把我的作业吹走了，老师说这理由她听了八百遍",
      ],
      nudge: [
        "哇！吓我一跳，差点从椅子上掉下去",
        "别震啦别震啦，我的水杯要洒了呜呜",
        "我在我在！刚才在躲东西没看见",
      ],
      wink: [
        "哇闪闪的！是星星吗，我接住了",
        "嘿嘿这个好看，再来一个再来一个",
      ],
      idle: [
        "你还在吗？我刚又踩到水坑了，想跟你汇报一下",
        "喂喂，我新贴的创可贴是小熊图案的，你要看吗",
      ],
    },
    xiaohua: {
      greeting: [
        "哟，稀客呀～坐坐坐，我刚笑完一轮",
        "来啦来啦，今天心情不错，适合聊天",
        "在呢在呢，刚运动完……看别人运动完",
      ],
      hello: [
        "你好呀，今天有没有想我？想了就对了",
        "哈喽哈喽，声音大一点，我这边热闹",
      ],
      howru: [
        "好得很，吃得香睡得好，就是某人老发健身照片，烦",
        "我呀，状态满分，头发今天特别听话",
      ],
      food: [
        "吃！必须吃，我知道一家店，某人带我去过……就普通朋友那种去",
        "说到吃我可不困了，火锅还是烧烤，你选，我请客……AA",
      ],
      tired: [
        "累了就歇着，姐姐给你讲个笑话，保证你笑醒",
        "累什么累，起来活动活动，我陪你……我看着你活动",
      ],
      laugh: [
        "哈哈哈对对对，就是这个感觉",
        "你一笑我就想笑，传染性极强，离我远点……别真远",
      ],
      bye: [
        "去吧去吧，记得想我，不想也行，我会提醒你的",
        "拜拜～下次带点八卦来，没有八卦带奶茶也行",
      ],
      weather: [
        "天气这么好，不出去走走可惜了，我刚走完，某人陪的，顺路",
        "下雨天适合在家，煮点东西，看窗外发呆，多浪漫",
      ],
      work: [
        "工作嘛，认真做，摸鱼也要摸得优雅，像我这样",
        "我老板说我笑得太开心不像上班的，我说这叫氛围组",
      ],
      sport: [
        "健身啊，我去过，某人当教练，严格得要命……其实还挺温柔",
        "跑步我不行，散步我可以，走两小时不带喘的，真的",
      ],
      name_xiaoqiang: [
        "小强？哎呀你提他干嘛，他就……挺好的，普通的好",
        "他呀，昨天又练腿，今天走路像企鹅，哈哈哈别告诉他我说的",
        "问他干嘛，你是不是知道什么了？快说快说",
      ],
      name_xiaobai: [
        "小白那丫头，今天又摔了，我给她备了创可贴，一盒",
        "她呀，倒霉是真倒霉，可爱也是真可爱",
      ],
      name_xiaohua: [
        "叫我？姐姐在呢，有事说事，没事夸我",
        "我？状态好得很，你看我签名就知道了",
      ],
      love: [
        "喜欢啊……喜欢一个人是什么感觉呢，我好像有点懂了，哎呀不说了",
        "暧昧这种事，急不得，慢慢来才有意思，你说对吧",
      ],
      money: [
        "钱要花在刀刃上，比如新裙子，比如请某人吃饭……AA制",
        "发工资啦，今晚加菜，你来不来，不来我拍照片馋你",
      ],
      game: [
        "扫雷我玩得可好了，就是老踩雷，运气问题不是技术问题",
        "游戏嘛，开心最重要，输了就笑，赢了笑得更大声",
      ],
      help: [
        "说吧，姐姐能帮的都帮，帮不了的给你加油",
        "需要参谋吗？感情的、吃的、穿的，我都懂一点",
      ],
      sad: [
        "哎呀别丧，过来，姐姐给你讲个乐子，包好",
        "难过就吃点甜的，我这儿有糖，分你一半",
      ],
      compliment: [
        "哎呀嘴真甜，今天头发是新烫的，你眼光不错",
        "夸我的人多了，你是今天第一个，奖励一个笑脸",
      ],
      fallback: [
        "哈哈哈刚才小白又踩水坑了，我扶她的时候差点一起倒",
        "今天的云特别好看，我拍了十张，某人说像棉花糖",
        "我新买的裙子到了，转个圈给你看……看不见啊，那我形容一下",
        "某人今天发了健身照，我看了三遍，纯属学术研究",
        "笑一笑十年少，我感觉我已经年轻到十八了",
        "楼下奶茶店买一送一，我一个人喝两杯，快乐翻倍",
        "你猜我刚才看见什么了，一只猫在追自己的尾巴，追了五分钟",
        "周末打算去爬山，某人说他带路，我负责带零食",
        "我的波浪发今天特别蓬松，像刚出炉的面包",
        "刚学了个新笑话，讲给你听……算了，我先笑完",
        "生活嘛，开心最重要，不开心就吃火锅，还不开心就吃两顿",
        "哎呀我手机相册全是吃的，偶尔夹一张某人的……健身照",
      ],
      nudge: [
        "哎呀震我干嘛，我在呢在呢",
        "哈哈哈这个震动好玩，再震一下试试……别真震了",
        "来了来了，刚在笑，没看见",
      ],
      wink: [
        "哟，还会放电呢，跟谁学的",
        "哈哈哈这个wink我收下了，存起来",
      ],
      idle: [
        "人呢人呢，我刚有个八卦，过期不候哦",
        "喂，你再不说话我可去找某人聊天了啊",
      ],
    },
    xiaoqiang: {
      greeting: [
        "在的，刚练完一组，你说",
        "来啦？正好休息，聊两句",
        "在呢在呢，蛋白粉刚冲好",
      ],
      hello: [
        "你好你好，今天练了吗？没练也行，先聊",
        "哈喽，精神不错嘛",
      ],
      howru: [
        "稳得很，能吃能睡能深蹲",
        "挺好的，就是腿有点酸，练腿日的后遗症",
      ],
      food: [
        "吃！蛋白质要够，鸡胸肉了解一下，我有一百种做法",
        "火锅可以，鸳鸯锅，我吃清汤那边……偶尔也吃辣的",
      ],
      tired: [
        "累就休息，肌肉是在休息时长出来的，真的",
        "累了喝点水，睡一觉，明天又是好汉一条",
      ],
      laugh: [
        "哈哈哈可以可以，这个好笑",
        "笑就对了，心情好，肌肉长得快",
      ],
      bye: [
        "行，你忙，我去加练一组，回聊",
        "拜拜，记得拉伸，别学我上次拉伤",
      ],
      weather: [
        "天气好适合户外跑，我刚跑完五公里，稳",
        "下雨就在家练，自重训练，俯卧撑走起",
      ],
      work: [
        "工作认真干，干完来健身房，我带你",
        "上班坐久了记得起来活动，腰重要",
      ],
      sport: [
        "深蹲走起！姿势要对，重量慢慢加，别逞强",
        "今天练背，明天练腿，后天……休息，科学安排",
      ],
      name_xiaohua: [
        "小花？她……她挺好的，笑起来……咳，你问这个干嘛",
        "她昨天还说我走路像企鹅，我……我那是练腿后遗症",
        "别乱说啊，我们就是……经常一起吃饭而已",
      ],
      name_xiaobai: [
        "小白那丫头，我给她备了创可贴和跌打酒，操碎心",
        "她又摔了？严重吗，我这就过去……哦你说的是昨天啊",
      ],
      name_xiaoqiang: [
        "叫我？在呢，有事说",
        "我？稳得很，刚做完一组引体向上",
      ],
      love: [
        "喜欢这种事……得慢慢来，不能急，像练肌肉一样，咳",
        "我觉得吧，对一个人好，就多陪她吃饭，AA制那种……也不是非得AA",
      ],
      money: [
        "钱花在刀刃上，蛋白粉和鸡胸肉，稳",
        "工资到账，先囤一箱鸡蛋，健身人的快乐",
      ],
      game: [
        "扫雷我玩得稳，慢慢推，不踩雷",
        "俄罗斯方块？手速不行，我这手是举铁的",
      ],
      help: [
        "说，搬东西还是修东西，我都在行",
        "需要帮忙就喊我，力气管够",
      ],
      sad: [
        "别丧，走，陪你跑两圈，跑完就好了",
        "难过的时候就练一组，汗出透了，心里就亮了",
      ],
      compliment: [
        "嘿嘿，一般一般，练了几年而已",
        "你眼光不错，我这肌肉不夸张，刚刚好",
      ],
      fallback: [
        "今天深蹲破纪录了，稳！晚上加个鸡腿",
        "蛋白粉新口味到了，巧克力的，味道可以",
        "小白今天没摔跤，我奖励了她一个创可贴……备用的",
        "跑步的时候看见一只狗跑得比我快，我不服，明天再比",
        "练腿日之后下楼梯，那叫一个酸爽",
        "小花说我笑起来傻，我……我觉得还行吧",
        "健身房新来个小伙，卧推姿势不对，我去指导了一下",
        "鸡蛋涨价了，我囤了三板，稳",
        "今天拉伸做得好，浑身通透",
        "有人问我肌肉怎么练的，我说吃好睡好练好，就这么简单",
        "周末打算带小白去公园，她说她怕鸽子，我说我护着她",
        "刚称了体重，肌肉涨了，脂肪没涨，科学",
      ],
      nudge: [
        "哎哎哎，震得我蛋白粉都洒了",
        "在在在，刚在做组，没看见",
        "别震了别震了，我这就来",
      ],
      wink: [
        "这啥，闪一下……还挺好看",
        "收到收到，我回你一个……我不会发这个",
      ],
      idle: [
        "人呢？我刚练完一组，你还在吗",
        "喂，再不说话我可去练腿了啊",
      ],
    },
  };

  // Group banter scripts: three lines, one per person, in order.
  var GROUP_SCRIPTS = [
    [
      { from: "xiaobai", text: "你们都在呀，我刚躲过一个瓶子！" },
      { from: "xiaohua", text: "哈哈哈小白今天运气不错嘛" },
      { from: "xiaoqiang", text: "稳，继续保持，别往楼下走" },
    ],
    [
      { from: "xiaohua", text: "周末火锅，谁来？" },
      { from: "xiaoqiang", text: "我……我来，AA制，我带鸡胸肉" },
      { from: "xiaobai", text: "我来我来，我负责吃，顺便躲鸽子" },
    ],
    [
      { from: "xiaoqiang", text: "今天练腿，谁陪我" },
      { from: "xiaobai", text: "我不行，我腿上还有创可贴" },
      { from: "xiaohua", text: "我陪你散步，练腿就算了，哈哈哈" },
    ],
    [
      { from: "xiaobai", text: "呜呜我鞋又湿了" },
      { from: "xiaohua", text: "哎呀快换一双，姐姐这儿有备用的" },
      { from: "xiaoqiang", text: "我去买双新的，尺码发我" },
    ],
    [
      { from: "xiaohua", text: "某人今天走路像企鹅" },
      { from: "xiaoqiang", text: "那是练腿后遗症！……很像吗" },
      { from: "xiaobai", text: "像！但是可爱的那种像" },
    ],
    [
      { from: "xiaoqiang", text: "蛋白粉新口味，谁尝尝" },
      { from: "xiaohua", text: "巧克力的？那我勉为其难" },
      { from: "xiaobai", text: "我也要我也要，喝了能不摔跤吗" },
    ],
  ];

  var EMOTICONS = [":)", ":D", ";)", ":(", ":P", ":O", ":|", ":'(", "(Y)", "(N)", "<3", ":*"];

  // Keyword topics, checked in order. Names first: asking about a person
  // beats everything else.
  var TOPIC_RULES = [
    ["name_xiaobai", ["小白"]],
    ["name_xiaohua", ["小花"]],
    ["name_xiaoqiang", ["小强"]],
    ["bye", ["拜拜", "再见", "bye", "先走了", "下线"]],
    ["hello", ["你好", "哈喽", "hello", "hi", "在吗", "在不在", "早安", "早上好", "晚上好"]],
    ["howru", ["怎么样", "还好吗", "最近好", "好吗", "咋样"]],
    ["food", ["吃", "饭", "饿", "火锅", "烧烤", "奶茶", "包子", "面条"]],
    ["sport", ["健身", "运动", "跑步", "深蹲", "蛋白", "肌肉", "练腿", "锻炼"]],
    ["tired", ["累", "困", "想睡", "没精神"]],
    ["sad", ["难过", "伤心", "哭", "郁闷", "不开心", "丧"]],
    ["laugh", ["哈哈", "笑死", "好笑", "嘿嘿"]],
    ["weather", ["天气", "下雨", "下雪", "刮风", "好热", "好冷", "太阳"]],
    ["work", ["工作", "上班", "老板", "加班", "开会"]],
    ["love", ["喜欢", "暧昧", "恋爱", "女朋友", "男朋友", "表白"]],
    ["money", ["钱", "工资", "贵", "便宜", "买"]],
    ["game", ["游戏", "扫雷", "俄罗斯方块", "tetris", "玩"]],
    ["help", ["帮忙", "帮我", "救命", "怎么办", "求助"]],
    ["compliment", ["漂亮", "好看", "可爱", "帅", "美"]],
  ];

  function matchTopic(text) {
    var t = String(text || "").toLowerCase();
    for (var i = 0; i < TOPIC_RULES.length; i++) {
      var keys = TOPIC_RULES[i][1];
      for (var j = 0; j < keys.length; j++) {
        if (t.indexOf(keys[j]) >= 0) return TOPIC_RULES[i][0];
      }
    }
    return "fallback";
  }

  // Pick a line from a pool, never the same as last time (when avoidable).
  function pick(pool, last, rng) {
    if (!pool || !pool.length) return "";
    if (pool.length === 1) return pool[0];
    var r = (rng || Math.random)();
    var idx = Math.floor(r * pool.length) % pool.length;
    if (pool[idx] === last) idx = (idx + 1) % pool.length;
    return pool[idx];
  }

  // state: {last: {contactId: lastLineText}} mutated by caller via return.
  function reply(contactId, userText, lastLine, rng) {
    var book = LINES[contactId];
    if (!book) return { topic: "fallback", text: "" };
    var topic = matchTopic(userText);
    var pool = book[topic] || book.fallback;
    return { topic: topic, text: pick(pool, lastLine, rng) };
  }

  function specialLine(contactId, kind, lastLine, rng) {
    var book = LINES[contactId];
    if (!book || !book[kind]) return "";
    return pick(book[kind], lastLine, rng);
  }

  function groupScript(index) {
    var i = ((index % GROUP_SCRIPTS.length) + GROUP_SCRIPTS.length) % GROUP_SCRIPTS.length;
    return GROUP_SCRIPTS[i];
  }

  var NUDGE_COOLDOWN_MS = 8000;
  function canNudge(lastAt, now) {
    return !lastAt || now - lastAt >= NUDGE_COOLDOWN_MS;
  }

  var api = {
    CONTACTS: CONTACTS,
    LINES: LINES,
    GROUP_SCRIPTS: GROUP_SCRIPTS,
    EMOTICONS: EMOTICONS,
    matchTopic: matchTopic,
    pick: pick,
    reply: reply,
    specialLine: specialLine,
    groupScript: groupScript,
    canNudge: canNudge,
    NUDGE_COOLDOWN_MS: NUDGE_COOLDOWN_MS,
    contact: function (id) {
      for (var i = 0; i < CONTACTS.length; i++) if (CONTACTS[i].id === id) return CONTACTS[i];
      return null;
    },
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.MsnCore = api;
})(typeof window !== "undefined" ? window : globalThis);
