# LR-0010: L0010–L0015 阶段薄弱点诊断与定向修复清单（GC 循环引用 / 逻辑四姐妹 / 主定理 / 无穷等比 / C 传参）

- **Date**: 2026-12-06
- **Lessons Touched**: `0010-hashing-and-probing.html`、`0011-memory-gc-and-oop.html`、`0013-master-theorem-and-derivatives.html`、`0014-python-copy-and-logic.html`、`0015-python-scope-and-normal.html`
- **Status**: active（待复测验收后晋升 `mastered`）

## Diagnostic Weak Spots Captured (Must Enter 12/11–12/13 Mock Spaced Review)

1. **Mark-and-Sweep GC 与孤立循环引用 `E ↔ F`（L0011 · Q16–Q17 必考）**
   - **Evidence**: Spaced Review Q6 误选 **D (`Neither object is freed until stack frames end`)**；正解为 **A (`Both E and F stay unmarked and are reclaimed`)**。
   - **Root Misconception**: 将 GC 的堆可达性判断与栈帧生命周期混为一谈，且尚未把「牵绳可达（Mark-and-Sweep 免疫循环引用）」与「数绳子（Reference Counting 会被环坑死）」彻底区分。
   - **Repair Strategy**: ① 大白话心智模型「牵绳大扫除（只扫堆不碰栈，顺绳摸不到 `E↔F` 当场一锅端，根本不用等栈帧结束）」；② 同步将第 11 课漫画按 V2 零负担标准重画，其中第 2 话（5 页）专攻本题与选项 D/B 排雷。

2. **英文逻辑四姐妹：`Inverse` vs `Contrapositive`（L0014 · Q6 · HKU 2026.11.29 沪原题）**
   - **Evidence**: Q6 问 `p → q` 的 **inverse**，误选 **C (`¬q → ¬p`，实际是 Contrapositive)**；正解为 **B (`¬p → ¬q`)**。
   - **Root Misconception**: 英文术语词形相近导致「否命题（Inverse）」与「逆否命题（Contrapositive）」互换。
   - **Repair Strategy**: 词根 1 秒锚定——**`In-` 开头（Inverse）= 原地两边加否定 `¬p → ¬q`**；**`Con-verse`（像 reverse 倒车）= 只颠倒顺序 `q → p`**；**名字最长的 `Contrapositive` = 又颠倒又加否 `¬q → ¬p`（且与原命题等价）**。

3. **主定理 Master Theorem：`T(n) = a·T(n/b) + f(n)`（L0013 · Q19 · HKU 2026.11.29 沪原题）**
   - **Evidence**: 练习做错，反馈公式中 `n^(log_b a)` 与递归树表述偏抽象。
   - **Root Misconception**: 被符号 `a^(log_b n) = n^(log_b a)` 占用工作记忆，未转化为可无脑执行的 3 步算术流程。
   - **Repair Strategy**: 「包工头拆活」具体数字演练（`n=8` 时 `4T(n/2)+n` 各层工作量 `8 → 16 → 32 → 64 = n²`）＋ 考场 3 步口诀：① 问 **`b` 的几次方等于 `a`** 得出底层次方；② 与加号后老板的次方比大小；③ **谁大听谁，打平手就多乘一个 `log n`**。

4. **无穷等比级数求和 & 欧几里得算法直观（L0010 · Q8 · 已记录）**
   - **Evidence**: L0010 测验 `6/8 (75%)`，Q8 `1 + 1/3 + 1/9 + ...` 误选 `4/3`（正解 `1/(1 − 1/3) = 3/2`）；欧几里得交互实验已重构为可视化铺方砖步进器。

5. **C / C++ 函数参数传递：按值传递 vs 指针传递 vs 引用传递（L0015 · Q5 · HKU 25 题库原题）**
   - **Evidence**: L0015 测验总分 **4 / 8 (50%)**；反馈未学过 C 传参；Q5 `void inc(int x) { x += 1; }` 调 `inc(n)`（`n = 5`）误选 **A (`n becomes 6 because C passes by reference`)**，正解为 **B (`n stays 5 because C passes int by value`)**。
   - **Root Misconception**: 尚不熟悉 C 语言默认只有 **按值传递（Pass by Value，传复印件）**，与指针传递（`int *p` + `&n`，传门牌钥匙）及 C++ 引用传递（`int &x`，起外号）的区别。
   - **Repair Strategy**: 「复印件 vs 家门地址钥匙 vs 外号」三格速记对照 + 1 秒判别口诀（**纯 C 看到 `int x` 无 `*` 号，外面变量永远不动！看到 `int *p` + `inc(&n)` + `*p += 1` 或 C++ 的 `int &x` 才会改外面！**），纳入 12/11–12/13 模考复测。

6. **连续随机变量单点概率 `P(X = c) = 0`（PDF vs CDF）与正态分布 `68-95-99.7` 经验法则（L0015 · Q7 & Q8）**
   - **Evidence**: 反馈未学过；① Q7 `μ = 70, σ = 10` 求 `[50, 90]` 比例误选 **A (`50%`)**，正解为 **D (`95%`，`μ ± 2σ`)**；② Q8 连续随机变量 `P(X = 3)` 误选 **C (`F(3)`)**，正解为 **A (`0`)**。（注：L0015 总分 `4/8`，另有一道错题待确认题号。）
   - **Root Misconception**: ① 将连续分布的大写 CDF `F(3) = P(X ≤ 3)`（累计到 3 的面积）误当成单点概率 `P(X = 3)`；② 尚未建立用标准差 `σ` 当“步长尺子”数步数套 `68-95-99.7` 的直觉。
   - **Repair Strategy**: ① 飞镖/身高精确到小数点后无穷位模型——单点宽度为 0 面积恒为 **`0`**，`f(3)` 是高度、`F(3)` 是左边累计面积 `P(X ≤ 3)`；② 以 `μ` 为中心、`σ` 为 1 步，背死 `±1σ → 68%`、`±2σ → 95%`、`±3σ → 99.7%`。

## Implications for Next Sessions
- 后续任何新课与 **12/11–12/13 三套全真 Q1–Q25 模考** 必须高优先级穿插复测上述 6 项薄弱点，直到连续 2 轮独立无提示全对才允许关闭。
- 讲解风格坚持 **先大白话具体小数演透、后贴英文考卷术语**（避免一上来铺抽象希腊字母与符号推导）。
