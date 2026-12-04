# LR-0008: Lesson 0008 诊断记录（5/8 · 树还原与矩阵乘法首过，3 处薄弱点定位）

- **Date**: 2026-12-03
- **Lesson**: `lessons/0008-trees-and-complexity.html` (Dual-Track CS + Linear Algebra Part 1)
- **Score**: **5 / 8 (62.5%)** — Below 85% mastery gate (`M3.2` set to `in_progress`)
- **Status**: active

## Verified Strengths (Passed on First Attempt)
- **Q1**: BST In-order traversal produces non-decreasing order ✅
- **Q2**: Pre-order + In-order → Post-order reconstruction transfer (`[P,Q,S,T,R]` + `[S,Q,T,P,R]` → `S,T,Q,R,P`) ✅
- **Q3**: Multiplicative loop `k *= 3` → $O(\log n)$ ✅
- **Q5**: Nested loop `if (i == j) ans += i` complexity trap → $O(n^2)$ ✅
- **Q7**: Matrix multiplication dimensions $A_{3\times 2} B_{2\times 5}$ → $AB$ is $3\times 5$, $BA$ undefined ✅

## Diagnosed Gaps & Root Causes
1. **Q4 (`j += i` Harmonic Series → picked `Theta(n^2)` instead of `Theta(n log n)`)**:
   - *Misconception*: Seeing two nested loops triggered the automatic heuristic "nested loop = $O(n^2)$" without noticing the step size is `j += i` (not `j++`).
   - *Repair strategy*: Concrete $n = 12$ trace showing iteration counts shrinking `12 + 6 + 4 + 3 + ...` → $n(1 + \frac{1}{2} + \dots + \frac{1}{n}) = \Theta(n\log n)$.
2. **Q6 (Kahn's Algorithm Cycle Detection — reported "不会")**:
   - *Misconception*: Prior Lesson 0007 Kahn concept still abstract.
   - *Repair strategy*: Switched modality to 3-node deadlock (`A → B ↔ C`, popped $1 < 3$). Needs learner verification on 5-node transfer check.
3. **Q8 (3×3 Upper-Triangular Determinant — picked `D: 14` instead of `A: -24`)**:
   - *Misconception*: Inline array notation `[[2, 5, 9], [0, -3, 7], [0, 0, 4]]` obscured the 3×3 triangular zero pattern and main diagonal product shortcut.
   - *Repair strategy*: Render stacked 3×3 matrix explicitly showing the lower-left zeros and main diagonal $2 \times (-3) \times 4 = -24$, followed by a fresh transfer check.

## Next Action
- Verify transfer checks for Q4, Q6, and Q8 before marking `M3.2` mastered or promoting `Harmonic Series` / `Triangular Determinant` to `GLOSSARY.md`.
