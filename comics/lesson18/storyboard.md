---
title: "港大 CS 备考漫画 · 第 18 课：底层硬核大补漏！"
topic: "HKU MSc(CS) 27fall Lesson 0018 — Two's Complement, Memory Hierarchy/Flash, BFS/DFS & Linked List, AVL & Max-Heap, Inequality Stars-and-Bars, Negative Floor/Ceiling, P1 Exam Tricks"
narrative_approach: "gadget-driven-educational-manga"
recommended_style: "ohmsha (manga + warm)"
recommended_layout: "standard-3to4-panel-portrait"
aspect_ratio: "3:4"
language: "zh"
page_count: 9
generated: "2026-12-09"
---

# 港大 CS 备考漫画 · 第 18 课：底层硬核大补漏！— Storyboard

【漫画规格单】
- Language: Simplified Chinese dialogue + English HKU CS technical terms
- Style: Ohmsha (Japanese Educational Manga Guide), Full Color, Warm Tone
- Layout: 3:4 Vertical Portrait (3–4 clean panels per page, generous margins, zero cluttered text walls)
- Characters: 哆啦A梦 (Mentor, Role B) & 大雄 (Student / HKU Exam Candidate, Role A)
- Character Reference: `characters/characters.png`
- Page Count: 9 pages (`00-cover.png` + `01` to `08`)

---

## Cover (`00-cover.png`)

**Filename**: `00-cover.png`
**Core Message**: 哆啦A梦带大雄用可视化道具一次扫清港大 CS 笔试底层硬核盲区！

**Visual Design**:
- Top Banner Badge: Small crisp pill badge `HKU MSc(CS) 27fall · 备考收官补漏`
- Main Title (bold manga display lettering, deep navy outline with warm yellow/white fill): `港大 CS 备考漫画 · 第 18 课`
- Subtitle Ribbon (sky-blue & warm-gold banner): `底层硬核大补漏！补码 × 闪存 × 树堆 × 不等式隔板`
- Main Composition: Dynamic hero illustration on a warm sunlit sky-blue radial burst background. Center-left: **Doraemon** smiling energetically, raising a glowing cyan holographic binary cube (`11111111 = -1`) in his left hand and holding a shiny miniature golden **AVL Balance Scale** (`|hL-hR| ≤ 1`) in his right hand. Center-right: **Nobita** pumping his fists excitedly with sparkling eyes behind his round glasses, holding two sharpened HB pencils (`HB`) and a cheat sheet. Floating lightly in the corners: a cute glowing Flash USB crystal, colorful candies with wooden dividers, and a mini number line (`-3 ← -2.3 → -2`).
- Bottom Corner Pill: `哆啦A梦 × 大雄 · 考场必胜图解版`

---

## Page 1 / 8 (`01-page-twos-complement-intro.png`)

**Filename**: `01-page-twos-complement-intro.png`
**Narrative Title**: `第 1 话：神秘的 8 位时钟轮盘`
**Core Message**: 理解二进制补码（Two's Complement）如何消灭 `-0` 并统一加减法；牢记 8 位补码范围 `[-128, +127]` 与 `-1 = 11111111`。
**Panel Count**: 4

### Panel Breakdown
- **Panel 1 (Top wide, 1/4 height)**:
  - Scene: Nobita sitting at his desk staring at an HKU exam question sheet with spiral panic eyes (`@_@`), floating `+0? -0?` icons around his head.
  - Dialogue (Nobita): `为什么计算机用补码？-0 和减法怎么算呀！`
- **Panel 2 (Mid-Left, 1/3 height)**:
  - Scene: Doraemon dramatically pulls a gleaming holographic circular clock ring gadget out of his 4D pocket with warm golden sparkles.
  - Gadget Label Banner: `【8 位时钟轮盘】Two's Complement`
  - Dialogue (Doraemon): `看这招！把 8 位二进制绕成一个圆！`
- **Panel 3 (Mid-Right, 1/3 height — Key Visual Metaphor)**:
  - Scene: Clean, super-legible diagram of the **8 位时钟轮盘** floating in warm glowing air:
    - 12 o'clock: `00000000 (0)`
    - Clockwise down to 5 o'clock: `01111111 (+127)`
    - 7 o'clock right next to it (red dashed boundary): `10000000 (-128)`
    - 11 o'clock (one step counter-clockwise from 0, bold red arrow `-1`): `11111111 (-1)`
- **Panel 4 (Bottom wide, 1/4 height)**:
  - Scene: Nobita spinning the glowing ring with sparkling "原来如此！" epiphany starburst, Doraemon nodding happily beside a crisp blue summary card.
  - Dialogue (Nobita): `原来 0 倒退一步就是 -1 = 11111111！`
  - Summary Box: `8位补码范围：[-128, +127] · 只有一个 0 · 减法直接变加法！`

---

## Page 2 / 8 (`02-page-twos-complement-trick.png`)

**Filename**: `02-page-twos-complement-trick.png`
**Narrative Title**: `第 2 话：补码考场 2 秒速算魔法`
**Core Message**: 掌握补码两种速算方法——标准「按位取反 +1」与考场 2 秒绝招「从最右保留到第一个 `1`，左边全翻」，手算 `-5` 和 `-13` 一眼秒杀。
**Panel Count**: 4

### Panel Breakdown
- **Panel 1 (Top wide, 1/4 height)**:
  - Scene: Giant cartoon stopwatch ticking behind Nobita as he sweats over binary addition carries; Doraemon winks and pulls a glowing sci-fi **"比特翻转激光枪"** from his pocket.
  - Dialogue (Nobita): `考场算按位取反再 +1，进位好容易算错！`
  - Dialogue (Doraemon): `送你考场 2 秒绝招！`
- **Panel 2 (Mid-Left, 1/3 height — Method 1)**:
  - Scene: Holographic floating bit tiles showing Method 1 cleanly for **`-5`**:
    - Header tag: `方法 1：按位取反 +1`
    - `+5 = 0000 0101`
    - `取反 → 1111 1010`
    - `+1  → 1111 1011 (-5)`
- **Panel 3 (Mid-Right, 1/3 height — Method 2 Visual Metaphor)**:
  - Scene: Doraemon zaps a glowing red shield onto the rightmost `1` of `+13 = 0000 1101`, while a golden flip-beam instantly reverses the 7 tiles to its left!
    - Header tag: `方法 2：从右留到首个 1，左边全翻！`
    - `+13 = [0000 110] [1]` (rightmost `1` locked with gold shield)
    - `-13 = [1111 001] [1]` (left 7 bits flipped in one flash!)
- **Panel 4 (Bottom wide, 1/4 height)**:
  - Scene: Nobita holding up his finished exam card with huge beaming smile and sparkles, showing both results circled cleanly (`-5 = 1111 1011`, `-13 = 1111 0011`).
  - Dialogue (Nobita): `不用进位！-5 和 -13 一眼秒杀！`

---

## Page 3 / 8 (`03-page-memory-hierarchy-flash.png`)

**Filename**: `03-page-memory-hierarchy-flash.png`
**Narrative Title**: `第 3 话：断电大停电！谁的记忆最牢？`
**Core Message**: 区分计组存储金字塔的 Volatile（断电丢失：Register / Cache SRAM / RAM DRAM）与 Non-volatile（断电稳存：ROM / Flash 闪存 / HDD），掌握 Flash 按块擦除特性。
**Panel Count**: 4

### Panel Breakdown
- **Panel 1 (Top wide, 1/4 height)**:
  - Scene: Doraemon introduces a glowing 4-layer futuristic **"存储金字塔" (Memory Hierarchy Pyramid)** while Nobita peeks up its levels.
  - Clear pyramid labels (top to bottom):
    - `Register (寄存器)`
    - `Cache (SRAM)`
    - `RAM (DRAM 主存)`
    - `ROM / Flash 闪存 / HDD`
  - Left side arrow: `越上越快`
  - Dialogue (Doraemon): `来场断电实验，测测谁会失忆！`
- **Panel 2 (Mid-Left, 1/3 height)**:
  - Scene: Doraemon playfully pulls down a giant bright red **"总电闸 POWER OFF"** lever with electric `啪嗒!` sparks! Nobita yelps as the background turns cool dusk-blue.
  - Dialogue (Nobita): `哇！突然大停电了！`
- **Panel 3 (Mid-Right, 1/3 height — Key Visual Metaphor)**:
  - Scene: The pyramid splits dramatically in two zones!
    - Top 3 tiers (`Register / Cache SRAM / RAM DRAM`) fade into smoky grey ghosts with floating disappearing bit bubbles — red badge: `Volatile 易失 · 断电全忘！`
    - Bottom tier (`ROM / Flash 闪存 / HDD`) glows bright warm gold like an armored treasure vault — green badge: `Non-volatile 断电稳存！`
- **Panel 4 (Bottom wide, 1/4 height)**:
  - Scene: Close-up of Doraemon holding a glowing **Flash SSD / U盘** Rubik's-block gadget where a whole block slides out cleanly to erase, while Nobita writes notes eagerly.
  - Dialogue (Doraemon): `Flash 闪存用于 SSD/U盘，断电稳存且按块擦除！`
  - Dialogue (Nobita): `RAM 断电丢、Flash 断电留，记牢了！`

---

## Page 4 / 8 (`04-page-bfs-queue-linked-list.png`)

**Filename**: `04-page-bfs-queue-linked-list.png`
**Narrative Title**: `第 4 话：铜锣烧队列与单链表小火车`
**Core Message**: 牢记 BFS 用 `Queue (FIFO)`、DFS 用 `Stack (LIFO)`；单链表随机访问第 `k` 节为 `O(n)` 最慢，已知前驱指针插删为 `O(1)`。
**Panel Count**: 4

### Panel Breakdown
- **Panel 1 (Top-Left, 1/3 height — BFS Metaphor)**:
  - Scene: Doraemon and cute mini-robots lined up neatly outside a warm Dorayaki shop (`铜锣烧铺`), stepping forward in order along a glowing arrow `入队 → 出队`.
  - Title Banner: `BFS = Queue (FIFO)`
  - Dialogue (Doraemon): `广度优先像排队买铜锣烧，先来先买！`
- **Panel 2 (Top-Right, 1/3 height — DFS Metaphor)**:
  - Scene: Nobita in a tiny explorer helmet inside a glowing branching cave, placing plates onto a vertical stack (`LIFO 后进先出`).
  - Title Banner: `DFS = Stack (LIFO)`
  - Dialogue (Nobita): `深度优先像钻迷宫叠盘子，后进先出！`
- **Panel 3 (Mid wide, 1/3 height — Linked List Random Access)**:
  - Scene: Nobita panting and jogging along a line of connected train boxcars (`Head → 1 → 2 → ... → k`) linked by one-way arrows, trying to reach car `k`.
  - Dialogue (Nobita): `单链表找第 k 节，只能从头一节节数！`
  - Red Badge: `随机访问最慢：O(n)`
- **Panel 4 (Bottom wide, 1/4 height — Linked List O(1) Insert/Delete)**:
  - Scene: Doraemon cheerfully unhooks a glowing coupler between two train cars with a wrench and snaps a new yellow boxcar right in!
  - Dialogue (Doraemon): `已知前驱指针时，改个挂钩就能插删！`
  - Green Badge: `已知前驱插删：O(1)`

---

## Page 5 / 8 (`05-page-avl-and-max-heap.png`)

**Filename**: `05-page-avl-and-max-heap.png`
**Narrative Title**: `第 5 话：AVL 平衡天平与大根堆双下标`
**Core Message**: 掌握 AVL 树平衡因子 `{-1, 0, 1}`（`|h(L)-h(R)| ≤ 1`）保最坏 `O(log n)`；牢记大根堆（Max-Heap）考场必先确认 `0-indexed` 还是 `1-indexed` 两套下标公式。
**Panel Count**: 4

### Panel Breakdown
- **Panel 1 (Top wide, 1/4 height — AVL Balance Scale)**:
  - Scene: Doraemon holds a gleaming golden **AVL Balance Scale** supporting a tidy glowing binary tree whose left and right subtrees differ by height 1, indicator needle locked inside the green zone `{-1, 0, 1}`.
  - Badge: `AVL 树：|h(L) - h(R)| ≤ 1`
  - Dialogue (Doraemon): `任意节点左右高度差 ≤ 1，查/插/删最坏全保 O(log n)！`
- **Panel 2 (Mid-Left, 1/3 height — Max-Heap Trap)**:
  - Scene: A giant pyramid of numbered gold coins (`90` at top, `70` & `80` below — Max-Heap) with a flashing red cartoon siren gadget on top reading `0 还是 1?!`. Nobita looks dizzy.
  - Dialogue (Nobita): `大根堆算父子节点，公式怎么老差 1 呀？`
- **Panel 3 (Mid-Right, 1/3 height — Dual Index Comparison)**:
  - Scene: Doraemon holds up two super-clear glowing horizontal index plates stacked cleanly:
    - Sky-Blue Card (`0-indexed` · 从 0 开头): `父 (i-1)//2 · 左 2i+1 · 右 2i+2`
    - Warm-Orange Card (`1-indexed` · 从 1 开头): `父 i//2 · 左 2i · 右 2i+1`
- **Panel 4 (Bottom wide, 1/4 height)**:
  - Scene: Nobita peering through a big magnifying glass straight at array box `[0]` with a triumphant thumbs-up!
  - Dialogue (Nobita): `先看数组从 0 还是 1 开头，下标秒选不翻车！`

---

## Page 6 / 8 (`06-page-slack-stars-bars.png`)

**Filename**: `06-page-slack-stars-bars.png`
**Narrative Title**: `第 6 话：哆啦A梦的“垃圾桶变量”魔法`
**Core Message**: 掌握不等式隔板法 $x_1 + x_2 + x_3 \le 6$（非负整数解）：补一个松弛“垃圾桶变量” $x_4 \ge 0$ 化为 4 元等式，套隔板法得 $\binom{6+4-1}{4-1} = \binom{9}{3} = 84$。
**Panel Count**: 4

### Panel Breakdown
- **Panel 1 (Top wide, 1/4 height)**:
  - Scene: Nobita sits beside 6 glowing wrapped candies and 3 wooden boxes labeled `x1`, `x2`, `x3`; above floats `x1 + x2 + x3 ≤ 6`. Nobita scratches his head in confusion.
  - Dialogue (Nobita): `6 颗糖分给 3 个盒，用不完的糖果往哪放？`
- **Panel 2 (Mid-Left, 1/3 height — Gadget Reveal)**:
  - Scene: Doraemon proudly pulls a cute glowing sky-blue **"松弛垃圾桶 x4"** (Slack Bin `x4`) from his 4D pocket with sparkles!
  - Dialogue (Doraemon): `掏出第 4 个盒「垃圾桶变量 x4」，剩下的全扔进去！`
- **Panel 3 (Mid-Right, 1/3 height — Visual Transformation)**:
  - Scene: Magical transformation scene! The `≤` symbol turns into a gleaming golden `=`. All 6 candies line up in a neat row separated by 3 glowing wooden dividers into 4 boxes (`x1 | x2 | x3 | x4`).
  - Crisp Label: `x1 + x2 + x3 + x4 = 6` (`6 颗糖 + 3 块隔板`)
- **Panel 4 (Bottom wide, 1/4 height)**:
  - Scene: Nobita jumping joyfully with arms raised next to a crisp golden calculation board; Doraemon smiling warmly.
  - Formula Plaque: `C(6 + 4 - 1, 4 - 1) = C(9, 3) = 84`
  - Dialogue (Nobita): `不等式秒变等式隔板法，直接选 84！`

---

## Page 7 / 8 (`07-page-negative-floor-ceiling.png`)

**Filename**: `07-page-negative-floor-ceiling.png`
**Narrative Title**: `第 7 话：数轴魔法！负数取整不踩坑`
**Core Message**: 彻底根治负数取整错误：Floor `⌊x⌋` 在数轴上永远往左找（`⌊-2.3⌋ = -3`），Ceiling `⌈x⌉` 永远往右找（`⌈-2.3⌉ = -2`）；记住 2022 港大真题恒等式 `⌊2x⌋ = ⌊x⌋ + ⌊x + 1/2⌋`。
**Panel Count**: 4

### Panel Breakdown
- **Panel 1 (Top wide, 1/4 height)**:
  - Scene: Nobita standing on a giant glowing number line at `-2.3`, confidently hopping RIGHT toward `-2` while a comic red `陷阱!` trapdoor springs open under `-2`!
  - Dialogue (Nobita): `⌊-2.3⌋ 去掉小数就是 -2 吧？哎呀！`
- **Panel 2 (Mid-Left, 1/3 height — Gadget Reveal)**:
  - Scene: Doraemon pulls Nobita safely back using a shiny **"数轴方向指南针"** gadget shooting a bold blue beam LEFT and a bold orange beam RIGHT!
  - Dialogue (Doraemon): `负数别直接去小数！看数轴方向！`
- **Panel 3 (Mid-Right, 1/3 height — Key Number Line Diagram)**:
  - Scene: Ultra-clean, large glowing number line showing `-3`, `-2.3` (red pin dot), and `-2`:
    - Bold blue curved arrow pointing LEFT from `-2.3` to `-3`: `Floor ⌊-2.3⌋ = -3 (永远往左)`
    - Bold orange curved arrow pointing RIGHT from `-2.3` to `-2`: `Ceiling ⌈-2.3⌉ = -2 (永远往右)`
- **Panel 4 (Bottom wide, 1/4 height)**:
  - Scene: Doraemon unrolls a crisp golden **2022 真题恒等式** scroll while Nobita gives an excited thumbs-up.
  - Formula Scroll: `2022 真题：⌊2x⌋ = ⌊x⌋ + ⌊x + 1/2⌋` (mini verification: `x=-2.3 → -5 = -3 + (-2)`)
  - Dialogue (Nobita): `左 Floor 右 Ceiling，恒等式也一秒记住！`

---

## Page 8 / 8 (`08-page-p1-summary-card.png`)

**Filename**: `08-page-p1-summary-card.png`
**Narrative Title**: `最终话：P1 彩蛋扫盲 & 考场必胜总口诀！`
**Core Message**: 1 分钟扫盲两大 P1 彩蛋（活动安排选「最早结束」反驳「最少冲突」；锦标赛找次大值 $n + \lceil\log_2 n\rceil - 2$），并以哆啦A梦第 18 课考场总口诀圆满收尾。
**Panel Count**: 4

### Panel Breakdown
- **Panel 1 (Top-Left, 1/4 height — P1 Easter Egg 1)**:
  - Scene: Colorful horizontal activity bars floating on a timeline board. A red `✗` crosses out a trap middle bar labeled `最少冲突 ✗`, while Doraemon highlights the earliest-ending green bar with a gold star: `选最早结束 ✓`.
  - Caption: `P1 彩蛋①：活动安排永远按「最早结束」贪心！`
- **Panel 2 (Top-Right, 1/4 height — P1 Easter Egg 2)**:
  - Scene: Cute mini golden tournament bracket podium! A crowned champion ball sits on top while the losers who faced the champion compete for silver medal below.
  - Badge: `找次大值：n + ⌈log₂n⌉ - 2`
  - Caption: `P1 彩蛋②：次大值必输给冠军，用锦标赛！`
- **Panel 3 (Mid wide, 1/4 height — Doraemon's 6-Line Cheat Card)**:
  - Scene: Doraemon beaming warmly holding up a crisp golden-framed **"第 18 课秒杀总口诀"** card with 6 ultra-short, cleanly legible lines:
    1. `补码：右留首个1，左全翻`
    2. `存储：Flash 断电稳存`
    3. `图链：BFS队列 · 链表找k O(n)`
    4. `树堆：AVL差≤1 · 堆先看0/1`
    5. `隔板：≤ 加垃圾桶 x4`
    6. `取整：Floor往左 · Ceiling往右`
- **Panel 4 (Bottom wide, 1/4 height — Triumphant Ending)**:
  - Scene: Warm golden sunset light streaming through the study window! Nobita beaming confidently with two sharpened HB pencils and a wristwatch, fist-bumping happy-eyed (`^ ^`) Doraemon beneath a celebratory ribbon.
  - Dialogue (Nobita): `底层盲区全清零！港大 CS 笔试我来啦！`
  - Banner: `Lesson 0018 通关 · HKU CS 27fall 必胜！`
