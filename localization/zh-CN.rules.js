/* 五行纪 汉化 · 手写规则：日志整行（保留 <b> 标签）+ 少量兜底替换
 * 替换函数里用 window.__I18N_T(...) 翻译捕获到的英文名。
 */
(function () {
  function t(s) { var f = window.__I18N_T; return f ? f(s) : s; }

  window.I18N_LOG_RULES = [
    /* ---- 开场 ---- */
    [/^You wake in a drafty hut at the foot of a nameless mountain\. The sect is yours to raise, one plank and one stone at a time\.$/,
      '你在无名山脚下的一间漏风小屋里醒来。宗门由你一手筑起，一板一石，皆出自你手。'],
    [/^Click the task bar in the <b>(.+?)<\/b> to choose what to do\. Try <b>(.+?)<\/b> on your <b>(.+?)<\/b>, then <b>(.+?)<\/b> new areas with what you bring home\.$/,
      function (m, a, b, c, d) {
        return '在<b>' + t(a) + '</b>中点击任务栏选择要做的事。先试试在<b>' + t(c) + '</b>上<b>' + t(b) + '</b>，再用带回的材料<b>' + t(d) + '</b>新的区域。';
      }],

    /* ---- 采集 / 烹饪 / 采药 ---- */
    [/^You return from the (.+?) with an armful of (.+?)\.$/, function (m, a, b) {
      return '你从' + t(a) + '带回了一捧' + t(b) + '。';
    }],
    [/^You finish a plate of <b>(.+?)<\/b>\. (.+)$/, function (m, a, b) {
      return '你吃完了一盘<b>' + t(a) + '</b>。' + t(b);
    }],
    [/^You drain a cup of <b>(.+?)<\/b>\. (.+)$/, function (m, a, b) {
      return '你饮尽一杯<b>' + t(a) + '</b>。' + t(b);
    }],
    [/^Your first <b>(.+?)<\/b> is ready for harvest\. (.+)$/, function (m, a, b) {
      return '你培育的第一株<b>' + t(a) + '</b>可以采收了。' + t(b);
    }],

    /* ---- 营建 ---- */
    [/^The <b>(.+?)<\/b> is raised to level (\d+)\.$/, function (m, a, b) {
      return '「' + t(a) + '」已升至 ' + b + ' 级。';
    }],

    /* ---- 打造 / 精炼 ---- */
    [/^The <b>(.+?)<\/b> is enshrined in the Armory \(\+(.+?)% (.+?)\)\.$/, function (m, a, b, c) {
      return '<b>' + t(a) + '</b>已入军械库（' + t(c) + ' +' + b + '%）。';
    }],
    [/^You forge a <b>(.+?)<\/b>\. (.+?) qi hums in the metal\.$/, function (m, a, b) {
      return '你打造了<b>' + t(a) + '</b>。' + t(b) + '之气在金属中低鸣。';
    }],
    [/^The <b>(.+?)<\/b> is refined to \+(\d+)\.$/, function (m, a, b) {
      return '<b>' + t(a) + '</b>已精炼至 +' + b + '。';
    }],

    /* ---- 丹药 ---- */
    [/^You swallow a <b>(.+?)<\/b>\. (.+)$/, function (m, a, b) {
      return '你吞下一枚<b>' + t(a) + '</b>。' + t(b);
    }],
    [/^You activate a <b>(.+?)<\/b>\. (.+)$/, function (m, a, b) {
      return '你激活了<b>' + t(a) + '</b>。' + t(b);
    }],
    [/^A <b>(.+?)<\/b> condenses in the cauldron\. (.+)$/, function (m, a, b) {
      return '丹炉中凝成一颗<b>' + t(a) + '</b>。' + t(b);
    }],

    /* ---- 技能 / 任务栏 ---- */
    [/^Your <b>(.+?)<\/b> reaches level (\d+)\.$/, function (m, a, b) {
      return '你的<b>' + t(a) + '</b>达到 ' + b + ' 级。';
    }],
    [/^Your mind divides\. A new Task Box awakens in the <b>(.+?)<\/b> \((\d+)\/(\d+)\)\.$/, function (m, a, b, c) {
      return '神魂分裂，<b>' + t(a) + '</b>中浮现新的任务栏（' + b + '/' + c + '）。';
    }],
    [/^Your mind divides\. A new Task Box awakens in the (.+?) \((\d+)\/(\d+)\)\.$/, function (m, a, b, c) {
      return '神魂分裂，' + t(a) + '中浮现新的任务栏（' + b + '/' + c + '）。';
    }],

    /* ---- 突破 ---- */
    [/^Heaven shakes\. You break through into <b>(.+?)<\/b>!$/, function (m, a) {
      return '天地震动，你突破至<b>' + t(a) + '</b>！';
    }],
    [/^Your cultivation deepens to the <b>(.+?)<\/b> stage of (.+?)\.$/, function (m, a, b) {
      return '你的修为深入到' + t(b) + '的<b>' + t(a) + '</b>。';
    }],
    [/^You stand at the pinnacle of Soul Transformation\. Beyond lies only the Dao itself\.$/,
      '你已立于化神的巅峰。再往前，唯有大道本身。'],
    [/^Your realm deepens\. Another Task Box awakens in the Meditation Area\.$/,
      '境界加深，静室中又浮现一个任务栏。'],
    [/^You return from closed-door cultivation\. (\d+) minute\(s\) have passed in the sect\.$/, '你自闭关中醒来。宗门内已过去 $1 分钟。'],

    /* ---- 战斗 ---- */
    [/^Victory over <b>(.+?)<\/b> ×(\d+) \(\+(\d+) spirit stones(.*?)\)\. You were forced to retreat from <b>(.+?)<\/b> ×(\d+)\.$/,
      function (m, a, b, c, d, e, f) {
        return '战胜<b>' + t(a) + '</b> ×' + b + '（+' + c + ' 灵石' + coreNote(d) + '）。你被迫从<b>' + t(e) + '</b>处撤退 ×' + f + '。';
      }],
    [/^Victory over <b>(.+?)<\/b> ×(\d+) \(\+(\d+) spirit stones(.*?)\)\.$/,
      function (m, a, b, c, d) {
        return '战胜<b>' + t(a) + '</b> ×' + b + '（+' + c + ' 灵石' + coreNote(d) + '）。';
      }],
    [/^You were forced to retreat from <b>(.+?)<\/b> ×(\d+)\.$/, function (m, a, b) {
      return '你被迫从<b>' + t(a) + '</b>处撤退 ×' + b + '。';
    }],

    /* ---- 装备 ---- */
    [/^You don your best <b>(.+?)<\/b> set \((\d+)\/(\d+) slots\)\. Nothing forged yet for: (.+?) \(left as is\)\.$/,
      function (m, a, b, c, d) {
        return '你换上了最好的<b>' + t(a) + '</b>系套装（' + b + '/' + c + ' 件）。尚未打造的部位：' + t(d) + '（保持原样）。';
      }],
    [/^You don your best <b>(.+?)<\/b> set \((\d+)\/(\d+) slots\)\.$/, function (m, a, b, c) {
      return '你换上了最好的<b>' + t(a) + '</b>系套装（' + b + '/' + c + ' 件）。';
    }],
    [/^You have no <b>(.+?)<\/b> gear to equip\. Forge some in the Workshop\.$/, function (m, a) {
      return '你没有可装备的<b>' + t(a) + '</b>系装备。去工坊打造一些吧。';
    }],

    /* ---- 自动锻造 ---- */
    [/^Auto-Advance Forge: moving on to <b>(.+?)<\/b>\.$/, function (m, a) {
      return '自动精炼：转向<b>' + t(a) + '</b>。';
    }],
    [/^Auto-Advance Forge: another box finished that item\. Moving on to <b>(.+?)<\/b>\.$/, function (m, a) {
      return '自动精炼：另一任务栏已完成该物品，转向<b>' + t(a) + '</b>。';
    }],
    /* ---- v0.1.7 焦点 / 自动轮换 / 核心猎手 ---- */
    [/^Focus: Task Box turns to <b>(.+?)<\/b>\.$/, function (m, a) {
      return '专注：任务栏转向<b>' + t(a) + '</b>。';
    }],
    [/^Auto-rotation: <b>(.+?)<\/b> is mastered\. Your attention turns to <b>(.+?)<\/b>\.$/, function (m, a, b) {
      return '自动轮换：<b>' + t(a) + '</b>已练满。你的注意力转向<b>' + t(b) + '</b>。';
    }],
    [/^Auto-rotation: <b>(.+?)<\/b> is mastered\. (\d+) Task Boxes turn to <b>(.+?)<\/b>\.$/, function (m, a, b, c) {
      return '自动轮换：<b>' + t(a) + '</b>已练满。' + b + ' 个任务栏转向<b>' + t(c) + '</b>。';
    }],
    [/^Auto-rotation: (\d+) Task Boxes turn to <b>(.+?)<\/b>\.$/, function (m, a, b) {
      return '自动轮换：' + a + ' 个任务栏转向<b>' + t(b) + '</b>。';
    }],
    [/^Auto-Fight Core Hunter: Task Box (\d+) turns to <b>(.+?)<\/b> to supply cores for Task Box (\d+)\.$/, function (m, a, b, c) {
      return '自动战斗·猎核：任务栏 ' + a + ' 转向<b>' + t(b) + '</b>，为任务栏 ' + c + ' 补给内丹。';
    }],
    [/^Auto-Advance Forge: every item your Workshop can forge is now at \+(\d+)\. The forge falls quiet\.$/,
      '自动精炼：工坊能打造的所有物品都已 +$1，炉火归于沉寂。'],

    /* ---- 增益消散 ---- */
    [/^The effect of <b>(.+?)<\/b> fades\.$/, function (m, a) {
      return '<b>' + t(a) + '</b>的效力消散了。';
    }],

    /* ---- 存档 ---- */
    [/^Progress saved\.$/, '进度已保存。'],
    [/^Save string imported\. The sect remembers\.$/, '存档串已导入，宗门记得这一切。'],
    [/^Import failed: the save string is invalid or corrupted\. Your current progress is untouched\.$/,
      '导入失败：存档串无效或已损坏，你的进度没有被改动。'],
    [/^No saved game found\.$/, '未找到存档。'],
    [/^You recall the saved tablet\. \(Loaded\)$/, '你忆起了那块玉简。（已读取）'],
    [/^Loading failed: (.+)$/, '读取失败：$1'],
    [/^Saving failed: (.+)$/, '保存失败：$1']
  ];

  function coreNote(s) {
    if (!s) return '';
    var m = /^,\s*\+(\d+)\s+core(s?)$/.exec(s);
    if (m) return '，+' + m[1] + ' 内丹';
    return s;
  }

  /* 少数需要按上下文重排的节点级规则，优先于模板 */
  window.I18N_RULES = [
    /* 逗号开头的成本续段（前一项被 <span class="lack"> 包走时） */
    [/^, (.+)$/, function (m, rest) { return '、' + t(rest); }],
    /* 元素名后紧跟的五行单字是原版的装饰，中文层合并成一个字 */
    [/(Wood|Fire|Earth|Metal|Water) ([\u6728\u706b\u571f\u91d1\u6c34])/g, function (m, e, c) { return c; }],
    [/^Wood → Wood$/, '木系 → 木材'],
    [/^Fire → Ore$/, '火系 → 矿石'],
    [/^Earth → Stone$/, '土系 → 石料'],
    [/^Metal → Leather$/, '金系 → 皮革'],
    [/^Water → Fish$/, '水系 → 鱼获']
  ];

  /* 区域繁体副名的去重改由 DOM 规则处理（.ah > .cn），
     这里留空表，避免“译名恰好等于副名”时被二次清空（草堂/工坊/丹洞 曾因此消失）。 */
  window.I18N_CJK = {};
})();
