# LR-0012: Lesson 0016 线性递推错题诊断（Q6 $b_n = 2b_{n-1}-1$ 误选 $2^n+2$）

- **Date**: 2026-12-09
- **Lesson**: `0016-off-by-one-and-recurrences.html`（双轨：代码找 Bug 全套 × 递推数列与交错求和）
- **Status**: active（待 2 题迁移验证与 12/11–12/13 模考复测关闭）

## Diagnostic Weak Spot Captured

1. **一阶线性递推通项与 `n = 1, 2, 3` 必检习惯（L0016 · Q6 · HKU 2026.11.15 京 Set B Exact）**
   - **Problem**: `A sequence satisfies b₁ = 3 and bₙ = 2bₙ₋₁ − 1 for all n ≥ 2. What is the closed-form formula for bₙ?`
   - **Learner Answer**: **C (`2ⁿ + 2`)** ❌ | **Correct Answer**: **B (`2ⁿ + 1`)** ✅
   - **Root Misconception**:
     1. **移回常数混淆或下标错位**：做不动点平移 $b_n - 1 = 2(b_{n-1} - 1)$ 时把首项差 $b_1 - 1 = 2$ 误当成最后加回的常数 `+2`（应加回不动点 $r = 1$）；或心算初值时错把 $n = 0$ 代入（$2^0 + 2 = 3$）而非 $n = 1$（$2^1 + 2 = 4 \neq 3$）。
     2. **未执行「前 3 项代入验算」**：若先手算 $b_1=3, b_2=5, b_3=9$，代入 `n = 1` 即可 2 秒秒杀 C (`2¹+2=4≠3`)，再验 `n = 3` 可排除匹配前两项的线性陷阱 E (`2n+1`)。
   - **Repair Strategy**:
     - **考场选择题双保险**：① 4 秒手算前 3 项（$b_1, b_2, b_3$）；② 逐个代入 `n = 1`（特别注意 $2^1 = 2$ 不是 $1$！）→ 留下的再验 `n = 2` 与 **`n = 3`**（专杀线性干扰项）。
     - **不动点法防错**：先求 $r = a r + d$；移项减 $r$ 成等比数列；**最后加回的永远是刚才减掉的不动点 $r$**，不是首项差！

## Transfer Verification Log

### Round 1 (2026-12-09 · Fresh Recurrences R1 & R2 → **2/2 Clean Sweep ✅**)
- **R1 ($c_1 = 4, c_n = 3c_{n-1} - 2$ → answered `D 3ⁿ + 1` ✅)**: Cleanly bypassed both the `n=1` slip (`3ⁿ + 2`) and the `n=1,2` linear trap (`6n - 2`).
- **R2 ($a_1 = 5, a_n = 2a_{n-1} - 3$ → answered `A 2ⁿ + 3` ✅)**: Handled non-unit fixed point `r = 3` and verified through `n = 3` (`5, 7, 11`).
- **Status**: **1/2 transfer passed ✅**; schedule 1 spaced retrieval check in 12/11–12/13 Mock Exams (Q7 slot) to close.

## Implications for Next Sessions
- 纳入 12/11–12/13 模考 Q7 槽位复测，通过后正式关闭；同时向用户确认 L0016 其余 7 题（尤其是代码找 Bug Q1–Q5 与交错求和 Q7/Q8）得分情况。
