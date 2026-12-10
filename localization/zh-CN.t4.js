/* 五行纪 汉化 · 骨架模板（分片 4）：新档 / 早中期分支补漏
 * 覆盖：突破按钮、任务栏提示 next 分支、空军械库、建造消耗列表、装备被动摘要、停滞原因
 */
(window.I18N_TEMPLATES = window.I18N_TEMPLATES || []).push(
  /* ---- 顶部修炼条 ---- */
  ['Qi <N> / <N>', '灵气 {0} / {1}'],
  ['Breakthrough (<N> × T<N> Pill)', '突破（{0} × T{1} 丹）'],
  ['Breakthrough (<N> × T<N> Pills)', '突破（{0} × T{1} 丹）'],
  ['Breakthrough', '突破'],

  /* ---- 任务栏提示 ---- */
  ['Task Boxes <N>/<N> · Void Splitting <N>/<N> · Realm <N>/<N> · next: <TERM>', '任务栏 {0}/{1} · 分神术 {2}/5 · 境界 {4}/9 · 下一个：{6}'],
  ['<TERM> Lv <N> or <TERM> (Early)', '{0} {1} 级 或 {2}（初期）'],
  ['<TERM> (Early)', '{0}（初期）'],
  ['<TERM> Lv <N>', '{0} {1} 级'],
  ['Build here', '在此营建'],
  ['<N>: Build here', '任务栏 {0}：在此营建'],
  ['✓ Task Box <N>: Build here', '✓ 任务栏 {0}：在此营建'],
  ['Task Box <N>: Build here', '任务栏 {0}：在此营建'],

  /* ---- 停滞原因 ---- */
  ['Stalled: <TERM>', '停滞：{0}'],
  ['<TERM> not built', '{0} 未营建'],
  ['Max level', '已达最高等级'],
  ['Lacking materials', '材料不足'],

  /* ---- 建造 / 消耗列表 ---- */
  ['. Next level costs: <TERM>.', '。下一级消耗：{0}。'],
  ['. Next level costs: <N> <TERM>,', '。下一级消耗：{0} {1}、'],
  ['. Next level costs: <N> <TERM>', '。下一级消耗：{0} {1}'],
  ['Lv <N> → <N> · <N> <TERM>,', '等级 {0} → {1} · {2} {3}、'],
  ['Lv <N> → <N> · <N> <TERM>', '等级 {0} → {1} · {2} {3}'],
  ['. Next level costs:', '。下一级消耗：'],
  ['Next level costs: <TERM>.', '下一级消耗：{0}。'],
  ['Next level:', '下一级：'],
  ['<N> <TERM>.', '{0} {1}。'],
  ['<N> <TERM>,', '{0} {1}、'],
  ['<N> <TERM>', '{0} {1}'],
  ['Level <N> areas must be built before use.', '{0} 级区域需先营建后才能使用。'],
  ['Lv <N> → <N> · <TERM>', '等级 {0} → {1} · {2}'],
  ['Lv <N> → <N>', '等级 {0} → {1}'],
  ['Requires <TERM>', '需要{0}'],
  ['Requires a built <TERM>.', '需要先营建{0}。'],
  ['Requires a built <TERM>', '需要先营建{0}'],
  ['Next level: <N> <TERM>,', '下一级：{0} {1}、'],
  ['Next level: <N> <TERM>', '下一级：{0} {1}'],

  /* ---- 锁定的品阶按钮 ---- */
  ['Tier <N> 🔒', '{0} 阶 🔒'],
  ['Requires Gate Lv <N>', '需要山门 {0} 级'],

  /* ---- 装备摘要 ---- */
  ['Affinity: none', '亲和：无'],
  ['Affinity: <TERM> — counters <TERM> monsters', '亲和：{0:E} — 克制{1:E}妖兽'],
  ['Affinity: <TERM>, <TERM> — counters <TERM>, <TERM> monsters', '亲和：{0:E}、{1:E} — 克制{2:E}、{3:E}妖兽'],
  ['Affinity: <TERM>, <TERM>, <TERM> — counters <TERM>, <TERM>, <TERM> monsters', '亲和：{0:E}、{1:E}、{2:E} — 克制{3:E}、{4:E}、{5:E}妖兽'],
  ['Affinity: <TERM>', '亲和：{0:E}'],
  ['Affinity:', '亲和：'],
  ['Resonance: match Main Hand and Off Hand elements, then add matching Head/Body/Feet (+<N>% counter each).', '共鸣：让主手与副手属性一致，再配齐同属性的头、身、足（每件 +{0}% 克制）。'],
  ['Resonance:', '共鸣：'],
  ['+<N>% Power (balanced)', '战力 +{0}%（均衡）'],
  ['+<N>% Power (Attack)', '战力 +{0}%（攻击）'],
  ['-<N> success pts (lower Defense)', '成功率 -{0} 点（防御降低）'],
  ['+<N> success pts (Defense)', '成功率 +{0} 点（防御）'],
  ['+<N> success pts (Precision)', '成功率 +{0} 点（精准）'],
  ['Resists <N>% of Realm Suppression', '抵抗 {0}% 境界压制'],
  ['Timer variance -<N>%', '计时波动 -{0}%'],
  ['Success floor <N>%', '成功率下限 {0}%'],
  ['<TERM> / Core drops', '{0} / 内丹掉落'],
  ['(Tier <N> +<N> + Tier <N> +<N> stacking <N>% + <N>%)', '（{0} 阶 +{1} 与 {2} 阶 +{3} 叠加 {4}% + {5}%）'],
  ['(Tier <N>, <N>%)', '（{0} 阶，{1}%）'],
  ['T<N> · <TERM> · Power <N>', 'T{0} · {1:E} · 战力 {2}'],
  ['T<N> · <TERM> · Power <N> · <TERM>,', 'T{0} · {1:E} · 战力 {2} · {3}、'],
  ['T<N> · <TERM> · Power <N> · <TERM>', 'T{0} · {1:E} · 战力 {2} · {3}'],
  ['(uses <TERM>; higher tiers need elemental cores from stronger monsters). Equip your gear in the Wardrobe.', '（消耗{0}；更高阶需要更强妖兽的五行内丹）。装备可在衣橱中更换。'],
  ['Boss Relic · Tier <N> · <TERM> · <TERM>', '首领遗物 · {0} 阶 · {1} · {2}'],

  /* ---- 突破气泡（随境界变化，第一轮终局采不到） ---- */
  /* ---- 底部自动保存状态（save() 每 15 秒写一次 textContent） ---- */
  ['Auto-saved <N>:<N>:<N>', '已自动保存 {0}:{1}:{2}'],
  ['Auto-saved', '已自动保存'],
  ['Auto-save failed', '自动保存失败'],
  ['Click again to confirm', '再点一次确认'],
  ['Invalid save string — nothing was changed.', '存档串无效 — 未做任何改动。'],

  ['Qi needed:', '所需灵气：'],
  ['Also consumes', '另需消耗'],
  ['<N> × <TERM>', '{0} × {1}'],
  ['(have <N>)', '（库存 {0}）'],
  ['Transmute it in the <TERM> (Lv <N>): <TERM>', '在{0}（{1} 级）炼制：{2}'],
  ['There is nowhere left to climb.', '已无更高处可攀。'],
  ['Pinnacle', '巅峰'],

  /* ---- 境界气泡 ---- */
  ['Cultivation Realm', '修炼境界'],
  ['<TERM> (Tier <N>)', '{0}（{1} 阶）'],
  ['Realm Tier:', '境界层级：'],
  ['. Each realm has Early, Middle, Late and Peak stages.', '。每个境界都分初期、中期、后期、圆满四个阶段。'],
  ['Skill EXP bonus:', '技能经验加成：'],
  ['from Cultivation Realm', '来自修炼境界'],
  ['Every realm has Early, Middle, Late and Peak stages.', '每个境界都分初期、中期、后期、圆满四个阶段。'],

  /* ---- 空衣橱 / 空军械库 ---- */
  ['Nothing forged for this selection yet. Forge gear from a Task Box (Forge).', '此分类下尚未打造装备。可用任务栏的「锻造」来制作。'],
  ['Crafted <N>/<N> · Refine levels <N>/<N>. Every piece you forge is enshrined here forever and grants its passive even when unequipped (+<N>% of its base per refine level).', '已打造 {0}/{1} · 精炼等级 {2}/{3}。你打造的每件装备都会永久收录于此，即使未装备也提供被动（每级精炼再加强基础值的 {4}%）。'],
  ['Crafted', '已打造'],
  ['· Refine levels', '· 精炼等级'],
  ['. Every piece you forge is enshrined here forever and grants its passive even when unequipped (+<N>% of its base per refine level).', '。你打造的每件装备都会永久收录于此，即使未装备也提供被动（每级精炼再加强基础值的 {0}%）。'],
  ['Armory Bonuses', '军械库加成'],
  ['Forge gear in the Workshop to begin your collection.', '在工坊打造装备，开始你的收藏。'],

  /* ---- 首领试炼区（未在主弹窗出现时的备用文案） ---- */
  ['Boss Trials — Random Elemental Bosses', '首领试炼 — 随机五行首领'],
  ['A sixth area: every fight summons one of the five elemental bosses of the tier at random (<N> bosses, <N> relics). <N>% relic chance per victory.', '第六区域：每次战斗都会随机召唤该阶五系首领之一（共 {0} 位首领、{1} 件遗物）。每次胜利有 {2}% 概率获得遗物。'],
  ['<N> bosses, <N> relics', '{0} 位首领，{1} 件遗物'],

  /* ---- 被 <span class="lack"> 拆开的前缀碎片 ---- */
  ['Lv <N> → <N> ·', '等级 {0} → {1} ·'],
  ['T<N> · Power <N> ·', 'T{0} · 战力 {1} ·'],
  ['· Power <N> ·', '· 战力 {0} ·'],
  ['T<N> · Power <N> · <TERM>', 'T{0} · 战力 {1} · {2}'],
  ['T<N> · Power <N> · <TERM>,', 'T{0} · 战力 {1} · {2}、'],
  [',', '、']
);
