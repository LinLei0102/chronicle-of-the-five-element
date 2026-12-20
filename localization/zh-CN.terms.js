/* 五行纪 汉化 · 术语表（精确词条）
 * 键 = 游戏内英文原文，值 = 简体中文
 * 只翻展示文本；ID / 键名 / 存档字段一律不动。
 * 模板里可用 {n:e} 取“五行单字”义（木/火/土/金/水），{n:E} 取“木系/火系…”义。
 */
(function () {
  var T = {};
  var def = function (k, v) { T[k] = v; };
  var pairs = function (o) { for (var k in o) def(k, o[k]); };

  /* ---------- 五行 ---------- */
  pairs({ Wood: '木材', Fire: '火', Earth: '土', Metal: '金', Water: '水' });

  /* ---------- 资源 ---------- */
  pairs({
    Qi: '灵气', 'Spirit Stones': '灵石', Ore: '矿石', Stone: '石料', Leather: '皮革',
    Fish: '鱼获', Herbs: '药草', 'Monster Cores': '妖兽内丹', 'Breakthrough Pills': '破境丹',
    Essence: '精华', Materials: '材料', Provisions: '食料', Spoils: '战利品'
  });

  /* ---------- 区域 ---------- */
  pairs({
    Library: '藏经阁', House: '草堂', Dojo: '武馆', Garden: '药园',
    'Meditation Area': '静室', Workshop: '工坊', Grotto: '丹洞', Gate: '山门', Path: '山径'
  });
  pairs({ Forests: '森林', Desert: '荒漠', Mountains: '群山', Plains: '平原', Ocean: '沧海' });

  /* ---------- 任务 ---------- */
  pairs({
    Meditate: '打坐', Study: '研读', Practice: '练功', Gather: '采集', Cook: '烹饪',
    Build: '营建', Fight: '战斗', Tend: '培育', Forge: '锻造', Transmute: '炼丹', Empty: '空闲'
  });

  /* ---------- 技能 ---------- */
  pairs({
    "Heart's Eye": '心眼',
    'Spiritual Sense': '神识',
    'Clear Mirror Heart': '明镜心',
    'Primordial Qi Circulation': '太初行气',
    'Five Elements Harmony': '五行和合',
    'Earth-Vein Resonance': '地脉共鸣',
    'Void Splitting': '分神术',
    'Sword Arts': '剑法',
    'Iron Body': '铁骨功',
    'Lightness Skill': '轻身术',
    'Mountain-Splitting Palm': '开山掌',
    'Ten-Thousand Forgings Body': '万锻之躯'
  });
  pairs({ 'Mental Skill': '心法', 'Physical Skill': '体术' });

  /* ---------- 境界与阶段 ---------- */
  pairs({
    'Qi Gathering': '聚气', 'Foundation Establishment': '筑基', 'Core Formation': '结丹',
    'Nascent Soul': '元婴', 'Soul Transformation': '化神', 'Void Refinement': '炼虚',
    'Body Integration': '合体', Mahayana: '大乘', 'Tribulation Transcendence': '渡劫',
    'True Immortal': '真仙'
  });
  pairs({ Mortal: '凡人', Early: '初期', Middle: '中期', Late: '后期', Peak: '圆满' });
  pairs({
    'Qi Gathering Pill': '聚气丹', 'Foundation Pill': '筑基丹', 'Golden Core Pill': '凝金丹',
    'Nascent Soul Pill': '元婴丹', 'Soul Transformation Pill': '化神丹', 'Void Refinement Pill': '炼虚丹',
    'Body Integration Pill': '合体丹', 'Mahayana Pill': '大乘丹', 'Tribulation Pill': '渡劫丹',
    'True Immortal Pill': '真仙丹'
  });

  /* ---------- 品阶与部位 ---------- */
  var TIER = ['粗制', '坚实', '精良', '灵纹', '玉质', '天工', '虚空', '太初', '仙器', '道铸'];
  var TIEREN = ['Crude', 'Sturdy', 'Fine', 'Spirit', 'Jade', 'Celestial', 'Void', 'Primal', 'Immortal', 'Dao-Forged'];
  for (var i = 0; i < TIEREN.length; i++) def(TIEREN[i], TIER[i]);
  pairs({ 'Main Hand': '主手', 'Off Hand': '副手', Head: '头', Body: '身', Feet: '足' });

  var SLOTBASE = {
    rhand: ['Verdant Staff', 'Ember Gauntlets', 'Granite War Hammer', 'Gilded Straight Sword', 'Tidal Rope-Dart'],
    lhand: ['Willow Gourd', 'Cinder Seal', 'Boulder Bell', 'Gilded Mirror', 'Tidal Comb'],
    head: ['Leaf-Weave Cap', 'Ember Hood', 'Granite Cowl', 'Gilded Helm', 'Scale Crown'],
    body: ['Leaf-Weave Robe', 'Ember Robe', 'Granite Vest', 'Gilded Cuirass', 'Dragon-Scale Robe'],
    feet: ['Leaf Sandals', 'Ember Boots', 'Granite Greaves', 'Gilded Boots', 'Tide Sandals']
  };
  var SLOTZH = {
    rhand: ['青藤法杖', '赤焰拳套', '花岗战锤', '鎏金直剑', '潮汐绳镖'],
    lhand: ['柳木葫芦', '灰烬法印', '磐石铃', '鎏金宝镜', '潮汐梳'],
    head: ['叶织帽', '赤焰兜帽', '花岗头巾', '鎏金盔', '龙鳞冠'],
    body: ['叶织长袍', '赤焰长袍', '花岗甲衣', '鎏金胸甲', '龙鳞袍'],
    feet: ['叶履', '赤焰靴', '花岗胫甲', '鎏金靴', '潮生履']
  };
  for (var sl in SLOTBASE) {
    for (var e2 = 0; e2 < 5; e2++) {
      def(SLOTBASE[sl][e2], SLOTZH[sl][e2]);
      for (var ti = 0; ti < 10; ti++) def(TIEREN[ti] + ' ' + SLOTBASE[sl][e2], TIER[ti] + SLOTZH[sl][e2]);
    }
  }

  /* ---------- 妖兽 ---------- */
  pairs({
    'Forest Wolf': '林狼', 'Thorn Boar': '棘猪', 'Green-Fur Tiger': '青毛虎', 'Ancient Treant': '古树妖',
    'Jade-Bark Qilin': '玉皮麒麟', 'Verdant Thunder Stag': '青雷鹿', 'Spirit-Root Mammoth': '灵根猛犸',
    'World-Seed Guardian': '世种守卫', 'Bodhi Grove Sovereign': '菩提林主', 'Heavenly Wood Dragon': '天木龙',
    'Ember Fox': '余烬狐', 'Magma Lizard': '熔岩蜥', 'Flame Qilin': '炎麟', 'Vermilion Bird': '朱雀',
    'Cinder Phoenix': '灰烬凤', 'Lava-Core Salamander': '熔核鲵', 'Nine-Flame Peng': '九焰鹏',
    'Solar Furnace Lion': '日炉狮', 'Calamity Fire Roc': '灾炎大鹏', 'Sun-Crow Sovereign': '金乌王',
    'Rock Beetle': '岩甲虫', 'Stone Ape': '石猿', 'Granite Colossus': '花岗巨像', 'Earth-Dragon Tortoise': '地龙龟',
    'Mountain Titan': '山岳泰坦', 'Crystal-Vein Basilisk': '晶脉蛇蜥', 'Jade-Mountain Elephant': '玉山象',
    'Continent-Back Turtle': '负陆龟', 'Pillar-of-Heaven Giant': '擎天巨灵', 'Primordial Behemoth': '太初巨兽',
    'Iron-Beak Hawk': '铁喙鹰', 'Steel Rhino': '钢犀', 'Gilded Panther': '鎏金豹', 'Golden Lion': '金狮',
    'Jade-Steel Roc': '玉钢大鹏', 'Blade-Wing Mantis': '刃翼螳', 'Starmetal Boar': '星铁豕',
    'Ten-Thousand Sword Eagle': '万剑鹰', 'Cleaving-Light Qilin': '裂光麒麟', 'Heavenly White Tiger': '天罡白虎',
    'River Serpent': '江蛟', 'Reef Shark': '礁鲨', 'Azure Crocodile': '青鳄', 'Abyssal Leviathan': '深渊利维坦',
    'Tide Kraken': '潮汐海妖', 'Moon-Tide Whale': '月潮鲸', 'Storm-Sea Hydra': '风暴海蛇',
    'Nine-Current Turtle': '九流龟', 'Frost-Pearl Dragon': '寒珠龙', 'Azure Dragon King': '青龙王'
  });

  /* ---------- 首领 ---------- */
  pairs({
    'Thornmaw the Gnarled': '虬牙老怪', 'Verdant Matriarch': '翠蔓女君', 'Rotroot Warden': '腐根守卫',
    'Moss-Crown Behemoth': '苔冠巨兽', 'Sylvan Thunder Lord': '森雷之主', 'Bloom-Fang Empress': '花牙女帝',
    'Heartwood Colossus': '心木巨像', 'Evergreen Calamity': '长生之祸', 'Canopy Asura King': '树冠修罗王',
    'Yggdrasil Reborn': '建木重生',
    'Cinderjaw Hound': '灰颚猎犬', 'Magma-Hide Tyrant': '熔皮暴君', 'Blazewing Matron': '焰翼圣母',
    'Scorch-Crown Warlord': '焦冠军阀', 'Pyre Sovereign': '焚薪至尊', 'Ashen Sun Drake': '灰阳蛟龙',
    'Furnace-Heart Titan': '炉心泰坦', 'Nine-Sun Inferno Lord': '九阳炼狱主', 'Eclipse Flame Emperor': '蚀日炎皇',
    'Primal Ember Avatar': '太初炎灵',
    'Quarry Hulk': '采石巨魔', 'Cairn-Back Brute': '石塚蛮兽', 'Obsidian Warden': '黑曜守卫',
    'Fault-Line Juggernaut': '断层碾压者', 'Tremor Sovereign': '震地至尊', 'Geode Tyrant': '晶洞暴君',
    'Mountain-Heart Colossus': '山心巨像', 'Bedrock Calamity': '基岩之祸', 'Tectonic Emperor': '地壳帝',
    'Axis-of-World Titan': '天轴泰坦',
    'Rust-Fang Marauder': '锈牙掠夺者', 'Bladehide Warlord': '刃皮军阀', 'Gilded Executioner': '鎏金刽子手',
    'Ironclad Matriarch': '铁甲女君', 'Thousand-Edge Sovereign': '千锋至尊', 'Gleaming Star Tyrant': '辉星暴君',
    'Starforged Colossus': '铸星巨像', 'Sunder-Light Calamity': '裂光之祸', 'Celestial Blade Emperor': '天罡刃皇',
    'Origin Sword Avatar': '太初剑灵',
    'Brine Stalker': '咸涛潜行者', 'Tidecaller Matron': '唤潮圣母', 'Undertow Warlord': '暗流军阀',
    'Maelstrom Warden': '漩涡守卫', 'Riptide Sovereign': '激流至尊', 'Moonwave Tyrant': '月涛暴君',
    'Abyssal Colossus': '深渊巨像', 'Tsunami Calamity': '海啸之祸', 'Frozen-Depth Emperor': '寒渊帝',
    'Primordial Ocean Avatar': '太初海灵'
  });

  /* ---------- 首领遗物（前缀 + 器型） ---------- */
  var RTYPE = {
    Sword: '剑', Spear: '枪', Bell: '钟', Mirror: '镜', Pagoda: '塔', Cauldron: '炉', Seal: '印',
    Crown: '冠', Robe: '袍', Boots: '靴', Fan: '扇', Banner: '幡', Shield: '盾', Lantern: '灯'
  };
  pairs(RTYPE);
  var BRP = {
    wood: ['Greenleaf 翠叶', 'Thornwood 棘林', 'Mossheart 苔心', 'Bloomveil 花帷', 'Sylvan Thunder 森雷',
      'Heartwood 心木', 'Ancient Treant 古树', 'Evergreen 长生', 'Bodhi 菩提', 'World-Tree 建木'],
    fire: ['Ember 余烬', 'Cinderflame 灰焰', 'Magma-Core 熔核', 'Scarlet Sun 赤日', 'Pyre 焚薪',
      'Ashen Phoenix 灰凰', 'Furnace-Heart 炉心', 'Nine-Sun 九日', 'Eclipse 蚀日', 'Primal Flame 太初炎'],
    earth: ['Granite 花岗', 'Cairn 石塚', 'Obsidian 黑曜', 'Fault-Line 断层', 'Tremor 震地',
      'Geode 晶洞', 'Mountain-Heart 山心', 'Bedrock 基岩', 'Tectonic 地壳', 'World-Axis 天轴'],
    metal: ['Rustfang 锈牙', 'Bladehide 刃皮', 'Gilded 鎏金', 'Ironclad 铁甲', 'Thousand-Edge 千锋',
      'Starlight 星光', 'Starforged 铸星', 'Sunder-Light 裂光', 'Celestial 天罡', 'Origin-Steel 太初钢'],
    water: ['Brine 咸涛', 'Tidecaller 唤潮', 'Undertow 暗流', 'Maelstrom 漩涡', 'Riptide 激流',
      'Moonwave 月涛', 'Abyssal 深渊', 'Tsunami 海啸', 'Frozen-Depth 寒渊', 'Primordial-Sea 太初海']
  };
  for (var el in BRP) {
    for (var t3 = 0; t3 < BRP[el].length; t3++) {
      var raw = BRP[el][t3], cut = raw.lastIndexOf(' ');
      var spec = [raw.slice(0, cut), raw.slice(cut + 1)];
      for (var tk in RTYPE) def(spec[0] + ' ' + tk, spec[1] + RTYPE[tk]);
    }
  }
  for (var tk2 in RTYPE) T[tk2.toLowerCase()] = RTYPE[tk2];

  /* ---------- 药材 ---------- */
  pairs({
    'Spirit Grass': '灵草', 'Cinnabar Lotus': '朱砂莲', 'Earth Ginseng': '土参', 'Golden Orchid': '金兰',
    'Moon Water Lily': '月水莲', 'Jade Thunder Fungus': '玉雷菇', 'Phoenix Ash Blossom': '凤灰花',
    'Dragon-Bone Root': '龙骨根', 'Starmetal Fern': '星铁蕨', 'Nine-Sea Pearl Kelp': '九海珠藻'
  });

  /* ---------- 菜肴 / 茶酒 ---------- */
  pairs({
    'Steamed River Carp': '清蒸江鲤', 'Pan-Seared Silver Perch': '香煎银鲈', 'Braised Golden Sturgeon': '红烧金鲟',
    'Jade-Scale Eel Feast': '玉鳞鳗宴', 'Abyssal Dragon-Fish Banquet': '深渊龙鱼宴',
    'Immortal Leviathan Sashimi': '不朽利维坦刺身', 'Starlit Koi Hotpot': '星辉锦鲤锅',
    'Nine-Seas Dragon Banquet': '九海龙宴', 'Void-Tide Whale Feast': '虚潮鲸宴',
    'Chaos-Origin Carp Platter': '混沌源鲤拼盘',
    'Spirit-Grass Dew Tea': '灵草露茶', 'Mist-Leaf Green Brew': '雾叶绿酿', 'Cloud-Peak Oolong': '云峰乌龙',
    'Jade-Marrow Nectar': '玉髓甘露', 'Nine-Lotus Spirit Wine': '九莲灵酒', 'Celestial Peach Ambrosia': '仙桃琼浆',
    'Starlight Dew Tea': '星光露茶', 'Ninth-Heaven Jade Wine': '九天玉酿', 'Void-Bloom Nectar': '虚花甘露',
    'Dao-Origin Ambrosia': '道源琼浆'
  });

  /* ---------- 丹药 ---------- */
  pairs({
    'Dewdrop Qi Incense': '晨露聚气香', 'Jade Stream Qi Incense': '玉溪聚气香', 'Lotus Heart Qi Incense': '莲心聚气香',
    'Cloud-Sea Qi Incense': '云海聚气香', 'Nine-Heavens Qi Incense': '九天聚气香', 'Primordial Qi Incense': '太初聚气香',
    'Void-Mist Qi Incense': '虚雾聚气香', 'Thousand-Dao Qi Incense': '千道聚气香',
    'Tribulation-Smoke Qi Incense': '劫烟聚气香', 'Immortal Origin Qi Incense': '仙源聚气香',
    'Vigor Elixir': '壮气丹', 'Iron-Bone Elixir': '铁骨丹', 'Tiger-Marrow Elixir': '虎髓丹',
    'Dragon-Blood Elixir': '龙血丹', 'Thunderclap Elixir': '惊雷丹', 'Immortal War Elixir': '仙战丹',
    'Void-Rend Elixir': '裂虚丹', 'Mahayana War Elixir': '大乘战丹', 'Tribulation-Fire Elixir': '劫火丹',
    'Immortal Sovereign Elixir': '仙帝丹',
    'Qi Incense': '聚气香', 'Combat Elixir': '战丹', 'Elemental Talisman': '五行护符',
    'Breakthrough Pill': '破境丹'
  });
  var ELN = { wood: 'Wood', fire: 'Fire', earth: 'Earth', metal: 'Metal', water: 'Water' };
  var ELW = { wood: '木', fire: '火', earth: '土', metal: '金', water: '水' };
  for (var w in ELW) def(ELN[w] + ' Ward Talisman', ELW[w] + '系护符');

  /* ---------- 内丹（自动生成名） ---------- */
  for (var e3 in ELW) {
    for (var g = 0; g < 10; g++) def(ELN[e3] + ' Core T' + (g + 1), ELW[e3] + '系内丹 T' + (g + 1));
    def(ELN[e3] + ' Core (any)', ELW[e3] + '系任意阶内丹');
  }
  for (var g2 = 0; g2 < 10; g2++) def('Tier ' + (g2 + 1) + ' Core (any element)', '任意属性 T' + (g2 + 1) + ' 内丹');

  /* ---------- 属性 / 增益 / 界面 ---------- */
  pairs({
    'Qi per Meditate': '打坐灵气', 'Garden herb yield': '药园药草产出', 'Forge, Transmute & Cook speed': '锻造、炼丹与烹饪速度',
    'Attack power': '攻击力', 'Defense power': '防御力', 'Build cost reduction': '营建消耗降低',
    'Study & Practice EXP': '研读与练功经验', 'Monster Core drops': '妖兽内丹掉落', 'Gather yield': '采集产出',
    'Fight speed': '战斗速度', 'Loot (stones & core chance)': '掉落（灵石与内丹概率）',
    'Qi gain': '灵气获取', 'Crafting speed': '制作速度', 'Crafting cost': '制作消耗',
    'Gather speed': '采集速度', 'Build speed': '营建速度', 'Fight success': '战斗成功率',
    'Forge speed': '锻造速度', 'Tend speed': '培育速度', 'Loot / core drops': '掉落 / 内丹概率',
    'Qi Flow': '灵气流转', Insight: '悟性', Vigor: '勇力', 'Swift Hands': '疾手',
    Cultivation: '修炼', 'Cultivation Log': '修行日志', Inventory: '行囊', Equipment: '装备', Skills: '技艺',
    'Active Effects': '当前增益', 'Relic Shelf': '遗物架', Armory: '军械库', Wardrobe: '衣橱',
    Save: '保存', Load: '读取', Reset: '重置', Export: '导出', Import: '导入',
    'Dark Mode': '夜间模式', 'Light Mode': '日间模式',
    'Export Save': '导出存档', 'Import Save': '导入存档',
    Off: '关闭', Tier: '阶', Power: '战力',
    'Main Area': '主区域', 'Task Box': '任务栏', Level: '等级',
    'Any area': '任意区域', 'Outside Area': '野外区域', 'Buff Maintenance': '增益维持',
    'Gear power:': '装备战力：', 'Weapon Resonance:': '武器共鸣：', 'Base Power:': '基础战力：',
    'Active Effect': '当前效果', 'Currently Equipped': '当前装备',
    'Copy to clipboard': '复制到剪贴板', 'Random Elemental Boss': '随机五行首领',
    'Mental — Library': '心法 — 藏经阁', 'Physical — Dojo': '体术 — 武馆',
    'Test effect line': '测试效果行'
  });

  /* ---------- 标点（成本清单里被切开的逗号） ---------- */
  pairs({ ',': '、', ', ': '、' });

  /* ---------- 武器形制（共鸣被动） ---------- */
  pairs({
    Staff: '法杖', Gourd: '葫芦', Gauntlets: '拳套', 'War Hammer': '战锤', Bell: '铃',
    'Straight Sword': '直剑', 'Rope-Dart': '绳镖', Comb: '梳'
  });
  pairs({
    'Balanced Power and bonus Qi per Meditate': '战力均衡，并额外提升打坐所得灵气',
    'Peak Attack Power and Fight Speed, at the cost of Defense': '攻击力与战斗速度极高，但防御力偏低',
    'Peak Defense and resistance to Realm Suppression': '防御力极高，并抵抗境界压制',
    'High Precision (Success Rate) and bonus Spirit Stone / Core drops': '命中极高，并额外提升灵石与内丹掉落',
    'Smooths variance: higher minimum Success Rate and steadier Fight Timer': '抹平波动：提高最低成功率，战斗耗时更稳定'
  });

  /* ================= v0.1.7 上游新增：工具系统 / 共鸣重做 / 新自动化 ================= */

  /* ---------- 工具（8 种，含品阶前缀组合） ---------- */
  var TOOLBASE = ["Woodcutter's Axe", "Miner's Pickaxe", 'Quarry Chisel', 'Skinning Knife',
    'Spirit Fishing Rod', 'Spirit Brush', "Herbalist's Sickle", 'Tempering Weights'];
  var TOOLZH = ['樵斧', '矿镐', '采石凿', '剥皮刀', '灵钓竿', '灵笔', '药镰', '淬炼砝码'];
  for (var tb = 0; tb < TOOLBASE.length; tb++) {
    def(TOOLBASE[tb], TOOLZH[tb]);
    for (var tj = 0; tj < 10; tj++) def(TIEREN[tj] + ' ' + TOOLBASE[tb], TIER[tj] + TOOLZH[tb]);
  }
  pairs({
    'Forests (Wood) gather yield & speed': '森林（木）采集产出与速度',
    'Desert (Ore) gather yield & speed': '荒漠（火）矿石采集产出与速度',
    'Mountains (Stone) gather yield & speed': '群山（土）石料采集产出与速度',
    'Plains (Leather) gather yield & speed': '平原（金）皮革采集产出与速度',
    'Ocean (Fish) gather yield & speed': '沧海（水）鱼获采集产出与速度',
    'Garden (Herb) yield & Tend speed': '药园药草产出与培育速度',
    'Library (Study) Skill EXP gain': '藏经阁研读技能经验获取',
    'Dojo (Practice) Skill EXP gain': '武馆练功技能经验获取',
    Neutral: '无属性', Tool: '工具', Tools: '工具', Clear: '清除', tiers: '品阶', Forged: '已锻造',
    'Bonus at +0:': '精炼 +0 时：', 'Forged · Refine': '已锻造 · 精炼',
    'Tool bonus': '工具加成', 'Total from all tiers:': '所有品阶合计：'
  });

  /* ---------- 武器被动 / 共鸣加成短语 ---------- */
  pairs({
    'success pts': '成功率点', 'Spirit Stone': '灵石', 'Core drops': '内丹掉落',
    'Spirit Stone / Core drops': '灵石 / 内丹掉落',
    'Practice EXP (Dojo)': '练功经验（武馆）', 'Study EXP (Library)': '研读经验（藏经阁）',
    'Gather & Tend yield': '采集与培育产出', 'Gather and Tend yield': '采集与培育产出',
    'Crafting & Forge resource cost (total cap 75% with skills)': '制作与锻造资源消耗（含技能加成上限 75%）',
    'Crafting & Forge resource cost': '制作与锻造资源消耗',
    'Forge speed and craft/forge cost reduction': '锻造速度与制作/锻造消耗降低',
    'balanced Power, Success, Fight Speed and drops': '均衡战力、成功率、战斗速度与掉落',
    'bonus Qi per Meditate': '额外打坐灵气', 'Success Rate': '成功率',
    '1st · Combat': '第一 · 战斗', '2nd · Non-Combat': '第二 · 非战斗',
    'Matching Weapons': '匹配武器', 'matching weapons': '匹配武器',
    'Matching Equipment': '匹配装备', 'Counter bonus': '克制加成',
    'counter per piece': '每件克制', 'matching armor': '同属性护甲',
    'Armor Resonance': '护甲共鸣', 'Weapon Resonance': '武器共鸣',
    'Match both hands for Weapon Resonance (+10% counter)': '双手同属性触发武器共鸣（+10% 克制）',
    'match Head, Body and Feet for Armor Resonance (+15% counter)': '头、身、足同属性触发护甲共鸣（+15% 克制）',
    'Weapon Resonance (both hands match): +10% counter. Armor Resonance (Head, Body and Feet match): +15% counter.':
      '武器共鸣（双手同属性）：+10% 克制。护甲共鸣（头、身、足同属性）：+15% 克制。'
  });

  /* ---------- 新自动化 ---------- */
  pairs({
    'Focus Skills': '专注技能', 'Auto-Fight Core Hunter': '自动战斗·猎核',
    'Auto-Cook Box': '自动烹饪栏', 'Auto-Transmute Box': '自动炼丹栏',
    'Auto running': '自动运行中', 'Auto running: click the focused card again to stop.':
      '自动运行中：再次点击已选中的卡片即可停止。',
    'Focus a recipe and pick a box to start.': '选定配方并指定一个任务栏即可开始。',
    'The chosen Task Box': '指定任务栏', 'set it to Fight': '设为战斗',
    'Armor Resonance:': '护甲共鸣：', 'Matching weapons now:': '当前匹配武器：',
    'Total Tool Bonuses': '工具加成总计', 'Pause / Resume': '暂停 / 继续',
    'Language / 语言': '语言 / Language', 'Counters <TERM> monsters': '克制{0}妖兽',
    'Elemental Talisman': '五行护符', 'Ward Talisman': '护符', Talisman: '护符',
    'Success': '成功率', 'Combat': '战斗', 'Non-Combat': '非战斗',
    /* 武器 ARCH tag（1/2 战斗 / 2/2 非战斗） */
    '1/2: balanced Power, Success, Fight Speed and drops. 2/2: bonus Qi per Meditate': '1/2：均衡战力、成功率、战斗速度与掉落。2/2：额外打坐灵气',
    '1/2: Power. 2/2: Forge speed and craft/forge cost reduction': '1/2：战力。2/2：锻造速度与制作/锻造消耗降低',
    '1/2: Success Rate. 2/2: Practice EXP': '1/2：成功率。2/2：练功经验',
    '1/2: Fight Speed. 2/2: Gather and Tend yield': '1/2：战斗速度。2/2：采集与培育产出',
    '1/2: Spirit Stone and Core drops. 2/2: Study EXP': '1/2：灵石与内丹掉落。2/2：研读经验'
  });

  window.I18N_TERMS = T;
})();
