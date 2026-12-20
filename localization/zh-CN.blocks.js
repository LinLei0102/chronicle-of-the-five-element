/* 五行纪 汉化 · 整块长文本（被 <b> 拆散、需要重排语序的段落）
 * 在元素 textContent 归一化后匹配；命中即整块替换 innerHTML。
 */
(function () {
  window.I18N_BLOCKS = [
    /* 静室说明（含动态数字） */
    [/^Click a Task Box to pick a base task, then its target\. Each box runs independently; use \|\| \/ ▶ to pause or resume and × to clear one\. Boxes: (\d+) at the start, \+(\d+) per level of Void Splitting \(needs Library Lv (\d+); Max Level (\d+)\) and \+(\d+) at the Early stage of each realm from Qi Gathering to Tribulation Transcendence\. Now (\d+) of (\d+) \(Void Splitting (\d+)\/(\d+), Realm (\d+)\/(\d+)\)\.$/,
      '点击任务栏选择基础任务，再选目标。每个任务栏独立运行；用 || / ▶ 暂停或继续，用 × 清空。初始 $1 个，每级<b>分神术</b> +$2（需藏经阁 $3 级，最高 $4 级）；从聚气到渡劫，每个境界的初期阶段再 +$5。当前 $6/$7（分神术 $8/$9，境界 $10/$11）。'],

    /* 丹洞三类说明 */
    [/^Transmuted from Herbs and Monster Cores of the same tier \(any element\)\. Boosts Qi gained per Meditate\. One Qi Incense at a time, running alongside one Combat Elixir\.$/,
      '以<b>药草</b>与同阶妖兽内丹炼制（属性不限）。提升每次打坐所得灵气。同一时间只能有一种聚气香，可与一份战丹并行。'],
    [/^Transmuted from Herbs and Monster Cores of the same tier \(any element\)\. Boosts total Combat Power\. One Combat Elixir at a time, running alongside one Qi Incense\.$/,
      '以<b>药草</b>与同阶妖兽内丹炼制（属性不限）。提升总体战力。同一时间只能有一种战丹，可与一份聚气香并行。'],
    [/^Transmuted from Herbs and Monster Cores\. Pills are consumed at every stage advance: 2N, 3N and 5N Tier-N pills for Early→Middle, Middle→Late and Late→Peak, and N\+1 Tier-\(N\+1\) pills for Peak→next realm\.$/,
      '以<b>药草</b>与妖兽内丹炼制。每次进阶都会消耗丹药：初期→中期、中期→后期、后期→圆满分别需要 2N、3N、5N 颗 N 阶丹；圆满→下一境界则需要 N+1 颗（N+1）阶丹。'],

    /* 草堂说明 */
    [/^Uses Fish\. Boosts global task speed\. One Food buff at a time, running alongside one Drink\.$/,
      '消耗<b>鱼获</b>。提升全局任务速度。同一时间只能有一种菜肴增益，可与一份饮品并行。'],
    [/^Uses Herbs\. Boosts Mental & Physical Skill EXP gain\. One Drink buff at a time, running alongside one Food\.$/,
      '消耗<b>药草</b>。提升心法与体术经验。同一时间只能有一种饮品增益，可与一份菜肴并行。'],

    /* ===== v0.1.7 工具系统 ===== */
    [/^Crafted (\d+)\/80 · Refine levels (\d+)\/800\. Forge Tools in the Workshop\. Every Tool works passively and stacks across tiers \(\+25% of its base per refine level\)\.$/,
      '已打造 $1/80 · 精炼等级 $2/800。在工坊锻造工具。每件工具都被动生效并跨品阶叠加（每级精炼增加基础值的 +25%）。'],
    [/^Tools are passive: every Tool you forge keeps working in the background, and bonuses stack across all tiers \(\+25% of base per refine level, up to \+(\d+)\)\. They use matching materials; Tier 2\+ also needs Monster Cores\. Totals appear on the Tools tab \(bottom left\)\.$/,
      '工具为被动：你打造的每件工具都会在后台持续生效，加成跨所有品阶叠加（每级精炼 +25% 基础值，上限 +$1）。工具消耗对应材料；2 阶及以上还需妖兽内丹。合计值显示在左下角的<b>工具</b>页签。'],
    [/^Each refine level adds \+(\d+)% of the base\. Stacks across tiers\.$/,
      '每级精炼增加基础值的 +$1%。跨品阶叠加。'],
    [/^When a forged item or Tool reaches \+(\d+), the Forge task moves to the next unmaxed item you can forge \(all unlocked Tools first, Tier 1 → 10, then gear by tier, element and slot\)\.$/,
      '当某件装备或工具精炼至 +$1，锻造任务会自动转向下一件你能打造的未满级物品（先解锁全部工具，再按品阶 1→10、属性、部位的顺序打造装备）。'],
    [/^When a forged item reaches \+(\d+), the Forge task moves to the next unmaxed item you can forge \(all unlocked Tools first, then gear: Tier 1 → 10, then element, then slot\)\.$/,
      '当某件装备精炼至 +$1，锻造任务会自动转向下一件你能打造的未满级物品（先解锁全部工具，再打造装备：品阶 1→10、属性、部位）。'],
    [/^Forge or refine the selected equipment or Tool in the Workshop\.$/,
      '在工坊锻造或精炼所选装备或工具。'],

    /* ===== v0.1.7 共鸣 / 被动 ===== */
    [/^Weapon Resonance \(both hands match\): \+10% counter\. Armor Resonance \(Head, Body and Feet match\): \+15% counter\. Now: weapons (.+?), armor (.+?)\.$/,
      function (m, a, b) {
        var t = window.__I18N_T;
        return '武器共鸣（双手同属性）：+10% 克制。护甲共鸣（头、身、足同属性）：+15% 克制。当前：武器 ' + (t ? t(a) : a) + '，护甲 ' + (t ? t(b) : b) + '。';
      }],
    [/^Resonance: match Main Hand and Off Hand \(\+10% counter\) and\/or Head, Body and Feet \(\+15% counter\)\.$/,
      '共鸣：主手与副手同属性（+10% 克制），和/或头、身、足同属性（+15% 克制）。'],

    /* ===== v0.1.7 新自动化 ===== */
    [/^The chosen Task Box \(set it to Fight\) checks every other Forge and Transmute box each time a fight ends\. If one lacks a Monster Core and your Gate allows that tier, the hunter retargets the matching monster; otherwise it keeps fighting what it is on\.$/,
      '指定任务栏（设为「战斗」）会在每次战斗结束时检查其他所有锻造与炼丹栏。若某栏缺少妖兽内丹且你的山门允许该品阶，猎手会改而猎杀对应妖兽；否则继续攻击当前目标。'],
    [/^Click a skill to toggle it as a Focus target \(★\); several can be Focus\. Every Task Box set to Study automatically trains Focus skills first \(lowest level first\), rotates on level-up, and falls back to any unmaxed skill once all Focus skills are maxed\.$/,
      '点击技艺可将其设为专注目标（★），可同时专注多个。每个设为「研读」的任务栏都会优先修炼专注技艺（从最低级开始），升级后轮换；当所有专注技艺练满后，转为修炼任意未满级的技艺。'],
    [/^Click a skill to toggle it as a Focus target \(★\); several can be Focus\. Every Task Box set to Practice automatically trains Focus skills first \(lowest level first\), rotates on level-up, and falls back to any unmaxed skill once all Focus skills are maxed\.$/,
      '点击技艺可将其设为专注目标（★），可同时专注多个。每个设为「练功」的任务栏都会优先修炼专注技艺（从最低级开始），升级后轮换；当所有专注技艺练满后，转为修炼任意未满级的技艺。']
  ];
})();
