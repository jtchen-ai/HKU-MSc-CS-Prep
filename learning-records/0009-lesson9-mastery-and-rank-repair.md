# LR-0009: Lesson 0009 实战验收（7/8 = 87.5% · 算法范式与特征值全过，修复 Q8 秩无解 & 巩固 Q6）

- **Date**: 2026-12-03
- **Lesson**: `lessons/0009-algorithm-paradigms.html` (+ `comics/lesson09/`)
- **Score**: **7 / 8 (87.5%)** — Passed ≥85% bar on first attempt!
- **Status**: active

## Verified Mastery (Passed Cleanly)
- **Q1**: Branch and Bound definition (`prune entire subtrees` via bounds) ✅
- **Q2**: Why 0-1 Knapsack fails value-to-weight greedy (`unused leftover capacity`) ✅
- **Q3**: Coin change `{25, 10, 1}` for 33 (`9 − 6 = 3 fewer coins`) ✅
- **Q4**: Merge Sort guaranteed $O(n\log n)$ worst-case ✅
- **Q5**: Shortest-duration-first greedy scheduling ✅
- **Q7**: 2×2 Eigenvalues via `tr(A)` & `det(A)` (`[[4,1],[2,3]]` → `2` and `5`) ✅

## Targeted Repair Items
1. **Q8 (Missed — `rank(A) = 2`, `rank([A|b]) = 3` → `No solution`)**:
   - *Repair strategy*: Concrete 2-equation contradiction (`x + y = 5` and `x + y = 7` → row reduction yields `0x + 0y = 2`, meaning `A` loses a row so `rank(A)` drops while `[A|b]` keeps a non-zero right-hand side so `rank([A|b])` stays larger → impossible / inconsistent).
2. **Q6 (Correct but self-reported shaky — Hash Set duplicate check $O(n)$)**:
   - *Repair strategy*: Compare all 3 methods for duplicate checking side-by-side (nested pairs $O(n^2)$ vs sort-then-scan $O(n\log n)$ vs Hash Set single pass $n \times O(1) = O(n)$) so the intuition clicks immediately.
