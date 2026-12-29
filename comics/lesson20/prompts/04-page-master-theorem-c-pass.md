---
page: 4
type: page
slug: master-theorem-c-pass
output: 04-page-master-theorem-c-pass.png
aspect_ratio: "3:4"
style: ohmsha (manga + warm)
character_ref: characters/characters.png
---

[CHARACTER REFERENCE]
Maintain exact character appearances matching `characters/characters.png`:
- 哆啦A梦 (Doraemon): Round blue robotic cat (#2B95E5), red nose, red collar with golden bell, white belly with 4D pocket.
- 大雄 (Nobita): Short black hair, round glasses, yellow polo shirt (#F6C945), navy shorts (#2B5B9E).

[PAGE CONTENT — PAGE 4: 个人旧雷清零 ③④（主定理 3 步口诀 × 纯 C 传参）]
Full-color Japanese Ohmsha educational manga page (`manga` + `warm`), 3:4 vertical portrait, crisp white gutters, clean 2×2 grid of 4 balanced panels. Top row clears Weak Spot ③ (Master Theorem); bottom row clears Weak Spot ④ (C Pass-by-Value vs Pointer/Ref).

PANEL 1 (Top-left):
- Header tag (amber pill): `旧雷 ③ 主定理 Master Theorem`
- Scene: 哆啦A梦 wears a cute bright yellow construction foreman hard hat and points with a baton at a clean wooden sign:
  - Formula header: `T(n) = aT(n/b) + f(n)`
  - Three big clean numbered steps:
    `① 问 b 几次方 = a`
    `② 比加号后 f(n)`
    `③ 大胜，平手乘 log n！`
- Speech bubble (Doraemon): `包工头三步口诀，告别抽象符号！`

PANEL 2 (Top-right):
- Scene: Fun visual arena metaphor! For `4T(n/2) + n`, a glowing sign calculates `2² = 4 → n²`. On a mini champion podium, a giant muscular glowing **`n²`** lifts a golden trophy over tiny surprised **`n`**, while a bright badge on the corner shows `平手 → × log n`. 大雄 cheers with sparkling eyes!
- Speech bubble (Nobita): `n² 打赢 n，答案直接 Θ(n²)！`

PANEL 3 (Bottom-left):
- Header tag (sky-blue pill): `旧雷 ④ 纯 C 传参`
- Scene: Visual metaphor of a cute glowing photocopy machine! Outside the room sits an original treasure box labeled **`n = 5`** with a shiny lock. A paper photocopy labeled **`int x`** slides into a room labeled **`void inc(int x)`**, where `x` gets scribbled into `6`, while the original box **`n = 5`** outside remains completely untouched!
- Speech bubble (Doraemon): `纯 C 无 * 号，只传复印件，外面不变！`

PANEL 4 (Bottom-right):
- Scene: 哆啦A梦 hands 大雄 two gleaming golden master tools:
  - A golden house key labeled **`C: int *p (&n)`**
  - A glowing nickname badge labeled **`C++: int &x`**
- The unlocked box behind them happily flips **`n: 5 → 6`**!
- Speech bubble (Nobita): `有 *p 或 C++ &x 才改外面！`

[QUALITY & LETTERING RULES]
- Large, ultra-legible Simplified Chinese text and exact code/math labels (`T(n)=aT(n/b)+f(n)`, `4T(n/2)+n`, `n²`, `log n`, `void inc(int x)`, `n = 5`, `*p`, `&x`).
- Zero clutter, clean gutters, zero watermarks.
