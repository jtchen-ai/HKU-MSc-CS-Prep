# LR-0007: 小红书 2025–2026 素材库全量审计与 L0010–L0015 大纲校准

- **Date**: 2026-12-03
- **Type**: Mission / Syllabus Realignment
- **Scope**: Lessons 0010–0015 & 12/11–12/13 Mock Sprint (Lessons 0001–0009 preserved untouched)
- **Status**: active

## Evidence & Trigger
Learner added two complete primary intel folders:
- `materials/小红书2026笔面试资料/` (48 first-hand posts + 23 transcribed original images covering 7 sessions of 27fall R1 from 11.14 to 11.29 across Beijing/Shenzhen/Shanghai + 12.02 first-batch push-offers)
- `materials/小红书2025笔面试资料/` (25 timestamp-verified 2025 posts + 27 transcribed original images + 13 official HKU CDS FAQs)

## Key Verified Findings That Changed the Plan
1. **27fall Format Locked (7/7 sessions)**: 45-min offline closed-book **25 English 5-option MCQs (Scantron card, NO calculator, NO handwritten coding problem, NO OS/CN)**, following a remarkably stable **Q1–Q25 slot blueprint** (`Q1–Q9` Math/Logic/Calculus, `Q10–Q19` Graph/Tree/Hash/Paradigms/OOP/Memory/Bitwise/Complexity, `Q20–Q25` Python semantics/Off-by-one bug/Recursion tracing). Online SEB rumor for HKU MSc(CS) was debunked.
2. **Same-Day All-English Group Interview**: Happens ~1 hour after the written test (must NOT be deferred until after 12/14!). High-frequency format: 1-min non-CV animal/element icebreaker + 60-sec project pitch & peer Q&A/summary + AI open discussion (strictly avoid memorized scripts).
3. **High-Frequency New Exam Topics Found in 11.15 Set B / 11.28–29 Shanghai / 25.11**:
   - **Math**: $x_1+x_2+x_3\le 6$ slack-variable Stars & Bars, $3^{100}\bmod 5$, Floor/Ceiling negative traps, `Inverse/Converse/Contrapositive`, $\lim_{x\to 0}\frac{e^{2x}-1-2x}{x^2}$, conjugate rationalization limits, Inflection Point ($f''$ sign change), $x^4-8x^2+C$ on $[0,4]$, $\ln(x^2+1)$ 2nd derivative, Bertrand's box paradox ($1/3$), mean/median shift, $E[X^2]$, geometric & Poisson Bayes.
   - **CS/Code**: Open addressing max load factor = `1`, Dijkstra negative-weight failure & complexity, Prim/Kruskal, AVL balance factor, Max-Heap parent index `(i-1)//2`, Huffman = Greedy, DP vs D&C commonality, Master Theorem $4T(n/2)+n$, Anagram $O(k)$, `Override vs Overload`, `Composition vs Inheritance`, `static`, `SQL DISTINCT`, `new` Heap vs Stack / Stack Overflow, `x & ~(1<<k)`, Python mutable default `target=[]`, `a += [num]` in-place, tuple-containing-list `t[0].append(5)` (valid! corrected author draft error), prime off-by-one `i*i < n` failing on `4`, `mid = low + (high-low)/2`, Ackermann `cal(2,3)=9`.

## Decisions Taken
- Keep **Lessons 0001–0009** completely intact (and all mastered evidence LR-0001–LR-0006 preserved).
- Realign **Lessons 0010–0015** into 6 dual-track (CS + Math) DeepTutor-style lessons finishing on **2026-12-10**:
  - **L0010 (12/05)** & **L0011 (12/06)**: Upgrade existing files with the newly discovered Q1–Q5 & Q10–Q17 real exam topics.
  - **L0012 (12/07)**: Bitwise + Complexity/Master Theorem (Q18–Q19) × Calculus extensions (Q8–Q9).
  - **L0013 (12/08)**: Python semantics traps (Q20–Q21) × Logic terms + weak-spot zeroing + Continuous/Normal distributions (Q6).
  - **L0014 (12/09)**: Off-by-one bugs + Recursive tracing/Ackermann (Q22–Q25) × Recurrences & Graph degree shortcuts (Q7/Q10).
  - **L0015 (12/10)**: Same-day all-English group interview playbook + Q1–Q25 slot review.
- Reserve **12/11–12/13** for 3 exact Q1–Q25 45-min timed mocks + spoken interview rehearsal.
