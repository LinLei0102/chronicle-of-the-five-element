# 五行纪 · 中文层（Chronicle of the Five Elements 汉化）

《五行纪》是一个单文件网页修仙放置游戏（原版：<https://github.com/LinLei0102/chronicle-of-the-five-element>）。
本仓库是它的复刻分支，在**不改动游戏源码**的前提下增加了一层简体中文汉化（运行时覆盖层，路线 O）。

## 在线试玩

- 游戏：<https://linlei0102.github.io/chronicle-of-the-five-element/>（GitHub Pages，直接跑中文层）
- 终局存档导入页：<https://linlei0102.github.io/chronicle-of-the-five-element/save/import.html>

## 快速开始

1. 双击或浏览器打开 `index.html`（file:// 直接可跑，无需构建、无需服务器）。
2. 默认就是中文。
3. 想对照英文原文：右上角 **⚙ 设置 → 语言 / Language → English**，页面会刷新并逐字还原上游文本；切回「中文」同理。

> 语言开关存在独立键 `i18n_lang`，与游戏存档键 `dao_of_the_sect_v1` 完全隔离，切换不会动你的进度。

## 目录结构

```
index.html                 # 上游游戏本体（仅末尾新增 7 行 <script> 引用）
localization/
  i18n.js                  # 覆盖层引擎：词典/模板/规则/块 → DOM；设置面板与中英切换
  zh-CN.terms.js           # 精确词条（名称、术语）1395 条　+ 骨架模板 545 条
  zh-CN.t1.js              # 骨架模板 1/3：HUD、面板、任务栏、通用提示
  zh-CN.t2.js              # 骨架模板 2/3：提示框、装备、遗物、妖兽
  zh-CN.t3.js              # 骨架模板 3/3：区域氛围、技能说明、菜肴丹药文案
  zh-CN.t4.js              # 骨架模板 4：新档/早中期分支（突破按钮、任务栏 next、空军械库、消耗清单）
  zh-CN.blocks.js          # 整块长文本（被 <b> 拆散、需要重排语序的段落）
  zh-CN.rules.js           # 手写规则：日志整行 38 条 + 少量兜底替换 + 区域副名映射
docs/术语表.md             # 游戏名定译、绝对不译清单、必译统一表、标点规范
```

## 实现原理（为什么改了显示却没改代码）

所有可见文本最终都会落进 DOM，或经由三个 HTML 出口（`tip()` 气泡、`modalBody()` 弹窗、`appendLog()` 日志）。
覆盖层在游戏脚本之后加载，做四件事：

1. **命中链**：精确词条 → 手写规则 → 有序骨架模板（按字面量长度降序，越具体越先命中）→ 原样保留（自然降级，绝不输出 `[key]` 给玩家看）。
2. **槽位语法**：模板键里的 `<TERM>` 是名字槽、`<N>` 是数字槽；中文值用 `{0}` `{1}` 引用。
   - `{0:e}` 取五行单字义（木/火/土/金/水），`{0:E}` 取「木系/火系…」。
   - 因为中文可以重排语序，英文里的 `+8% Study EXP` 会译成「研读经验 +8%」，而不是硬贴原顺序。
3. **三个 HTML 出口挂钩**：`tip` / `modalBody` / `appendLog` 的返回值先整块翻译再落 DOM；日志整行走 `zh-CN.rules.js` 里的正则（保留 `<b>` 标签、捕获的名字再回查词典），所以「战胜<b>青龙王</b> ×4（+36930 灵石，+4 内丹）」这类拼接句也能保住语序。
4. **DOM 兜底**：`MutationObserver` 只处理本次变更的子树（记录级，不整树重扫），配合字符串缓存与「已译产物集合」防回环；`innerHTML` 大块重建（网格、遗物架、军械库）也覆盖。

翻译只作用于**展示文本**：ID、键名、存档字段、`T5` 这类内部标记、以及 base64 存档串一律不动。

## 跟版（上游更新后怎么维护）

1. `git remote add upstream https://github.com/LinLei0102/chronicle-of-the-five-element.git`
2. `git fetch upstream` 后合并（本仓库只改了 `index.html` 末尾的 script 引用并新增 `localization/`，冲突面极小）。
3. 新增文案不会报错，只会降级成英文。按下面顺序补：
   - 单句/标签 → 加进 `zh-CN.t1~t3.js`（骨架模板）；
   - 名词（新妖兽、新装备、新丹药） → 加进 `zh-CN.terms.js`；
   - 日志新句子 → 加进 `zh-CN.rules.js` 的 `I18N_LOG_RULES`；
   - 被 `<b>` 拆散又必须重排语序的段落 → 加进 `zh-CN.blocks.js`。
4. 自检：打开页面按 F12，`I18N.translate('待查英文')` 可看命中结果；`I18N.probe(s)` 会列出命中的模板。

## 术语与译名

游戏名定译为 **《五行纪》**；五行、境界、区域、属性等统一译法见 [docs/术语表.md](docs/术语表.md)。

## 验收

漏译扫描、英文模式逐字回归、性能与存档导入的实测数据见交付目录的 `reports/验收报告.md`；
终局存档与免安装导入页在 `save/`（`import.html` 双击即用）。

## 目录（补充）

```
save/import.html            # 终局存档导引页（可先备份再覆盖，或游戏内粘贴 DAO1 串）
save/endgame-v0.1.5.json    # 真仙圆满 · 九区域满级 · 遗物 50/50
save/endgame-v0.1.5.dao1.txt
```

## 致谢

游戏设计与实现归原作者 LinLei0102；本仓库只提供中文层，不修改玩法数值。
