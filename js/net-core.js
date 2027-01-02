// Fake Network Neighborhood core: three neighbor computers and their
// shared files. Pure data + path logic, no DOM, no real network.
// Chinese here is people content only: computer names, signatures,
// file names and file contents. Property field names are English.
(function (root) {
  "use strict";

  function txt(id, name, size, date, content) {
    return { id: id, type: "txt", name: name, size: size, date: date, content: content };
  }
  function img(id, name, scene, size, date) {
    return { id: id, type: "img", name: name, scene: scene, size: size, date: date };
  }
  function folder(id, name, children) {
    return { id: id, type: "folder", name: name, children: children };
  }

  var COMPUTERS = [
    {
      id: "daduhuang", name: "大肚黄", status: "online",
      signature: "共享了：菜单和肚子",
      props: [
        ["Computer name", "大肚黄"],
        ["System", "BellyOS 95"],
        ["Memory", "512 MB"],
        ["Belly", "512 GB"],
        ["Processor", "Runs at lunch speed"],
        ["Shared", "Menu and belly"],
      ],
      children: [
        txt("menu", "深夜食堂菜单.txt", "2 KB", "1995-10-13",
          "深夜食堂菜单（大肚黄亲笔）\n\n" +
          "1. 卤肉饭 —— 肉要多，饭要少，肚子说了算\n" +
          "2. 红烧牛肉面 —— 牛肉大块，面条筋道\n" +
          "3. 炸鸡腿 —— 外皮脆，里面嫩，一次两个起\n" +
          "4. 珍珠奶茶 —— 珍珠多加，糖全糖\n\n" +
          "备注：减肥的人不要看，看了不负责。"),
        txt("belly", "肚子尺寸记录.txt", "1 KB", "1995-11-02",
          "肚子尺寸记录\n\n" +
          "一月：98 cm（过年吃的）\n" +
          "二月：99 cm（元宵吃的）\n" +
          "三月：98 cm（称坏了，一定是称坏了）\n" +
          "四月：100 cm（破百！值得庆祝，吃一顿）\n\n" +
          "结论：肚子很稳定，稳定增长。"),
        folder("foodpics", "好吃的照片", [
          img("burger", "汉堡.bmp", "burger", "48 KB", "1995-09-21"),
          img("noodles", "拉面.bmp", "noodles", "52 KB", "1995-09-28"),
          img("cake", "蛋糕.bmp", "cake", "44 KB", "1995-10-05"),
        ]),
        txt("fridge", "冰箱库存.txt", "1 KB", "1995-11-20",
          "冰箱库存（实时更新）\n\n" +
          "鸡蛋：12 个\n火腿：3 根\n可乐：5 罐\n" +
          "昨天的剩菜：1 盒（今天必须吃掉）\n" +
          "小企鹅寄来的鱼：2 条（先冻着）\n\n" +
          "警告：布丁是我的，谁动谁胖。"),
        { id: "diet", type: "locked", name: "减肥计划（绝密）.txt", size: "1 KB", date: "1995-01-01" },
      ],
    },
    {
      id: "muzili", name: "木子李", status: "away",
      signature: "共享了：诗和远方",
      props: [
        ["Computer name", "木子李"],
        ["System", "PoetOS 95"],
        ["Memory", "256 MB"],
        ["Books", "8,000"],
        ["Processor", "Poem-powered"],
        ["Shared", "Poems and faraway places"],
      ],
      children: [
        txt("poems", "打油诗三首.txt", "2 KB", "1995-08-15",
          "打油诗三首（木子李）\n\n" +
          "《夜宵》\n肚子咕咕叫，冰箱灯光照。\n剩菜热一热，快乐没烦恼。\n\n" +
          "《邻居》\n大肚黄做饭香，小企鹅寄鱼忙。\n小白又摔跤，小花笑声扬。\n\n" +
          "《远方》\n远方有座山，山上有座庙。\n庙里没和尚，只有我和猫。"),
        txt("split", "木子李拆字研究.txt", "3 KB", "1995-07-30",
          "木子李拆字研究（阶段性成果）\n\n" +
          "木 + 子 = 李。\n李 = 木子，木子 = 李。\n\n" +
          "研究结论：我的名字是一个闭环，\n" +
          "拆开了还是我，合上了也是我。\n\n" +
          "下一步计划：研究大肚黄为什么肚子大。\n" +
          "初步猜想：吃得多。"),
        folder("faraway", "远方照片", [
          img("mountain", "山.bmp", "mountain", "61 KB", "1995-06-18"),
          img("sea", "海.bmp", "sea", "57 KB", "1995-06-25"),
        ]),
        txt("letter", "未寄出的信.txt", "2 KB", "1995-05-20",
          "未寄出的信\n\n" +
          "你好吗？\n" +
          "这封信写了三年了，一直没寄。\n" +
          "不是忘了地址，是每次写完都觉得，\n" +
          "下一封会写得更好。\n\n" +
          "—— 木子李\n" +
          "（注：这是第 47 封未寄出的信）"),
      ],
    },
    {
      id: "xiaoqie", name: "小企鹅", status: "online", slow: true,
      signature: "共享了：冰和鱼",
      props: [
        ["Computer name", "小企鹅"],
        ["System", "IceOS 95"],
        ["Memory", "128 MB (cold)"],
        ["Fish", "999"],
        ["Processor", "Runs cool"],
        ["Shared", "Ice and fish"],
      ],
      children: [
        txt("diary", "南极日记.txt", "3 KB", "1995-12-01",
          "南极日记（小企鹅）\n\n" +
          "第 1 天：冷。\n" +
          "第 2 天：还是冷，鱼好吃。\n" +
          "第 3 天：冰山漂走了，我的新家在移动。\n" +
          "第 4 天：大肚黄说要来做客，我把鱼藏起来了。\n" +
          "第 5 天：冷，但是快乐。"),
        txt("fish", "鱼的库存.txt", "1 KB", "1995-12-10",
          "鱼的库存\n\n" +
          "小鱼干：200 条\n大鱼：50 条\n" +
          "寄给大肚黄的：2 条（已寄）\n" +
          "寄给木子李的：1 条（他说要写诗感谢）\n" +
          "自己吃的：剩下的全部\n\n" +
          "备注：库存创新高，骄傲。"),
        folder("icepics", "冰山照片", [
          img("iceberg", "冰山.bmp", "iceberg", "66 KB", "1995-11-11"),
          img("penguin", "企鹅.bmp", "penguin", "49 KB", "1995-11-18"),
        ]),
        txt("fridge2", "冰箱使用说明.txt", "2 KB", "1995-10-30",
          "冰箱使用说明（小企鹅版）\n\n" +
          "1. 打开门。\n" +
          "2. 把鱼放进去。\n" +
          "3. 关上门。\n" +
          "4. 想吃的时候打开门，鱼还在。\n\n" +
          "高级技巧：\n" +
          "冰箱里很冷，和我家一样，\n" +
          "所以我经常站在冰箱前面想家。"),
      ],
    },
  ];

  function computer(id) {
    for (var i = 0; i < COMPUTERS.length; i++) if (COMPUTERS[i].id === id) return COMPUTERS[i];
    return null;
  }

  // Path is an array of ids: [] = Entire Network, [pcId], [pcId, folderId].
  // Returns the node at the path, or null. Root is a synthetic node.
  function findNode(path) {
    if (!path || !path.length) return { id: "", type: "root", name: "Entire Network", children: COMPUTERS };
    var node = computer(path[0]);
    if (!node) return null;
    node = { id: node.id, type: "pc", name: node.name, children: node.children, pc: node };
    for (var i = 1; i < path.length; i++) {
      var next = null;
      var kids = node.children || [];
      for (var j = 0; j < kids.length; j++) if (kids[j].id === path[i]) next = kids[j];
      if (!next) return null;
      node = next;
    }
    return node;
  }

  function listChildren(path) {
    var node = findNode(path);
    return node && node.children ? node.children : [];
  }

  // Explorer-style address text for a path. Names are content; the
  // "Entire Network" part is UI English.
  function addressText(path) {
    if (!path || !path.length) return "Entire Network";
    var parts = [];
    var pc = computer(path[0]);
    if (!pc) return "Entire Network";
    parts.push("\\\\" + pc.name);
    var node = pc;
    for (var i = 1; i < path.length; i++) {
      var kids = node.children || [];
      var next = null;
      for (var j = 0; j < kids.length; j++) if (kids[j].id === path[i]) next = kids[j];
      if (!next) break;
      parts.push(next.name);
      node = next;
    }
    return parts.join("\\");
  }

  function parentPath(path) {
    return path && path.length ? path.slice(0, -1) : [];
  }

  var api = {
    COMPUTERS: COMPUTERS,
    computer: computer,
    findNode: findNode,
    listChildren: listChildren,
    addressText: addressText,
    parentPath: parentPath,
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.NetCore = api;
})(typeof window !== "undefined" ? window : globalThis);
