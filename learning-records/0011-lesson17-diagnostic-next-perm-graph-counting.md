# LR-0011: Lesson 0017 错题同步与定向诊断（`next_permutation` / 完全图边数反推 / 树顶点度数和）

- **Date**: 2026-12-08
- **Lesson**: `0017-recursion-trace-and-graph-counting.html`（双轨：递归短代码追踪 × 图树计数与棋盘不变量）
- **Status**: active（待 3 题迁移验收与 12/11–12/13 模考复测后晋升 `mastered`）

## Diagnostic Weak Spots Captured (from Learner Screenshots)

1. **C++ `std::next_permutation` 下一个字典序排列（L0017 · Q3 · HKU 25.11.29 Prototype）**
   - **Problem**: `Applying C++ std::next_permutation once to the array [1, 2, 4, 3] produces which sequence?`
   - **Correct Answer**: **D (`[1, 3, 2, 4]`)**（高危干扰项：**A `[1, 3, 4, 2]`**，即只做前两步忘了反转后缀）。
   - **Root Misconception**: 死记「找点—交换—反转」步骤易遗漏第 3 步反转后缀，或找不到从右往左第一个升序拐点 `a[i] < a[i+1]`。
   - **Repair Strategy**: 「拼出严格更大、但大得最少的多位数」心智模型——把 `[1, 2, 4, 3]` 看作整数 `1243`：① 从右往左退，末尾 `43` 已降序最大动不了，停在第一个爬坡点 **`2 < 4`**（必须改百位 `2`）；② 从右侧 `[4, 3]` 挑比 `2` 大的**最小数 `3`** 交换得 `1342`；③ 百位已涨大局已定，把尾巴 `[4, 2]` **原地反转**成最小升序 `[2, 4]` → **`1324` (`[1, 3, 2, 4]`)**。

2. **完全无向图 $K_n$ 边数公式与反推顶点数（L0017 · Q6 · HKU 2026.11.29 沪 Exact）**
   - **Problem**: `A complete undirected graph has exactly 36 edges. How many vertices does this graph have?`
   - **Correct Answer**: **D (`9`)**。
   - **Root Misconception**: 混淆边数公式 $|E| = n(n-1)/2$（易漏掉 `/2` 当成 $n(n-1)=36$ 或 $n^2=36$ 误选 A `6`），或拆出 $n(n-1)=72=9\times 8$ 后误取较小因子 `8`（选 C）。
   - **Repair Strategy**: 「$n$ 人两两握手，每条握手线被两头各数一遍要除以 2」→ $|E| = \frac{n(n-1)}{2}$；遇到反推题**立刻先乘 2**：$2 \times 36 = 72$，拆成**相邻两整数乘积** $9 \times 8 = 72$，**取较大的那个数** $n = 9$。

3. **无向树所有顶点度数之和（L0017 · Q7 · HKU 2026.11.21 深 Exact）**
   - **Problem**: `What is the sum of the degrees of ALL vertices in an undirected tree with n vertices (n >= 1)?`
   - **Correct Answer**: **C (`2(n - 1)`)**（高危干扰项：**A `n - 1`** 为树的边数；**E `n(n - 1)`** 为完全图 $K_n$ 的度数和）。
   - **Root Misconception**: 把「树的边数 $|E| = n - 1$」直接当成「所有顶点度数之和」，忽略握手定理每条边贡献 **2** 个端点度数（$\sum \deg(v) = 2|E|$）。
   - **Repair Strategy**: ① 两步链条：**树有 $n - 1$ 条边 → 每条边两头各加 1 度 → 总度数 $= 2|E| = 2(n - 1)$**；② 考场 3 秒防坑神技：**代入最小特值 $n = 2$（`A—B`，度数和 `1+1=2`）与 $n = 3$（`A—B—C`，度数和 `1+2+1=4`）直接秒杀排除 A/B/D/E**。

## Transfer Verification Log

### Round 1 (2026-12-08 · Fresh Numbers T1–T3 → 1/3, Precision Root-Cause Isolated)
- **T2 (Complete graph `55` edges → `11` vertices)**: **Passed (C ✅)** — `55×2=110=11×10 → 11` cleanly applied! (1/2 passes toward closure; 1 more mock retest to close.)
- **T1 (`next_permutation` on `[2, 3, 5, 4, 1]` → answered `C [2,5,1,3,4]`, correct `B [2,4,1,3,5]`)**:
  - *Exact Micro-Bug Isolated*: Step 1 (finding pivot `3`) and Step 3 (ascending suffix) are **already mastered**! The ONLY slip was Step 2: swapping `3` with its right-hand peak neighbor `5` instead of scanning **from the far right** of `[5, 4, 1]` to stop at the **first number > `3` (`4`)**. (`25134` jumped over `24135`.)
- **T3 (Tree degree sum for `n = 15` → answered `E 30`, correct `D 28`)**:
  - *Exact Micro-Bug Isolated*: Handshaking `× 2` is **already mastered**! The ONLY slip was forgetting `− 1` before multiplying (`2 × 15 = 30` is a 15-edge cycle, whereas a 15-vertex tree has only `15 − 1 = 14` edges → `14 × 2 = 28`). Fixed order rule: **先减 1（算边数），再乘 2（算度数和）**。

### Round 2 (2026-12-08 · Micro-Repair Verification T1-R2 & T3-R2 → **2/2 Clean Sweep ✅**)
- **T1-R2 (`next_permutation` on `[1, 4, 6, 5, 2]` → answered `D [1, 5, 2, 4, 6]` ✅)**: Correctly skipped peak `6`, scanned from right to pick `5`, swapped `4 ↔ 5`, and reversed `[6, 4, 2] → [2, 4, 6]`! (**1/2 passed**)
- **T3-R2 (`20`-vertex undirected tree degree sum → answered `C 38` ✅)**: Correctly applied "先减 1 得 19 条边，再乘 2 得 38"! (**1/2 passed**)

## Pending Verification
- All 3 L0017 weak spots (`next_permutation`, Complete Graph $K_n$ reverse edge count, Undirected Tree Degree Sum) are now at **1/2 transfer passed**; schedule 1 spaced retrieval check in 12/11–12/13 Mock Exams to close to `mastered`.
- 确认 L0017 总得分及 L0012–L0016 当前进度，以及历史薄弱点（LR-0010）复测意愿。

## Implications for Next Sessions
- 立即用 3 道全新数字迁移题检验 `next_permutation`、完全图反推、树/图度数和三项是否真正形成提取强度（Storage Strength）。
- 全部 3 项纳入 **12/11–12/13 三套 45 分钟 Q1–Q25 全真模考** 高优先级间隔复测，连续 2 轮独立无提示全对才允许关闭。
