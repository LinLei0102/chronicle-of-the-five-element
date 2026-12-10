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
      '消耗<b>药草</b>。提升心法与体术经验。同一时间只能有一种饮品增益，可与一份菜肴并行。']
  ];
})();
