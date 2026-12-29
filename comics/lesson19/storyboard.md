---
title: "港大 CS 备考漫画 · 第 19 课：概念排雷 × 概率悖论大揭秘"
topic: "HKU MSc(CS) 27fall Lesson 0019 — OOP, SQL DISTINCT, static, Double Free, Bertrand 1/3, Hypergeometric & Elevator, Median Monotonicity, P1 Calculus"
narrative_approach: "ohmsha-gadget-metaphor"
recommended_style: "ohmsha (manga + warm)"
recommended_layout: "mixed (3-4 panels per page)"
aspect_ratio: "3:4"
language: "zh"
page_count: 9
generated: "2026-12-09 12:35"
---

# 港大 CS 备考漫画 · 第 19 课：概念排雷 × 概率悖论大揭秘 — Storyboard

【漫画规格单】
- Language: Simplified Chinese (`zh`) + authentic English HKU exam terms
- Style: Ohmsha Educational Manga (`manga` + `warm` tone), Full Color, cel shaded, crisp black ink lines
- Aspect Ratio: 3:4 vertical portrait, 3–4 clean panels per page, generous white gutters, zero text walls
- Characters: 哆啦A梦 (Doraemon, Mentor), 大雄 (Nobita, Student)
- Character Reference: `characters/characters.png`
- Page Count: 9 pages (`00-cover.png` + `01` to `08`)

---

## Cover (Page 0 / 8)

**Filename**: `00-cover.png`  
**Core Message**: 晚间轻松排雷！跟着哆啦A梦和大雄一举攻克 HKU 笔试概念陷阱与概率悖论！  
**Visual Design**:
- Top bold Japanese manga banner title: **《港大 CS 备考漫画 · 第 19 课》** with warm gold/coral subtitle ribbon **「概念排雷 × 概率悖论大揭秘」**
- Center hero composition: Doraemon joyfully opening three glowing wooden treasure drawers containing golden and silver coins (`金/金`, `金/银`, `银/银`), sparkling gadgets floating out of his 4D pocket; Nobita beside him beaming as he peeks through a big magnifying glass magnifying glowing floating badges **`DISTINCT`** and **`1/3`**
- Warm evening study room glow with cozy lamp light, floating LEGO robot parts & tiny dorayaki accents
- Bottom small badge: `HKU MSc(CS) 27fall · 晚间轻松排雷特别篇`

---

## Page 1 / 8 — 大雄的铁链机器人卡死了！乐高模组揭秘 Composition vs Inheritance

**Filename**: `01-page-composition-vs-inheritance.png`  
**Core Message**: `Composition (has-a)` 低耦合、运行时可插拔；`Inheritance (is-a)` 强耦合死绑定 → **Favor composition over inheritance**！  
**Panel Count**: 4

1. **Panel 1 (Top wide, 1/4)**: Nobita at his warm desk holding a tricky OOP question (`Composition vs Inheritance`), spiral eyes, imagining a clunky robot welded by heavy iron chains to giant wings. Bubble (Nobita): `"继承和组合到底谁更灵活呀？"`
2. **Panel 2 (Upper-mid, 1/4)**: Doraemon strikes a sparkling gadget-reveal pose, pulling a glowing **"乐高模组箱"** from his 4D pocket! SFX sparkle. Bubble (Doraemon): `"看我的「乐高模组箱」！"`
3. **Panel 3 (Mid-large split visual metaphor, 1/3)**: Crisp side-by-side comparison inside glowing concept space:
   - Left (`Inheritance · is-a`): Rigid iron-chained robot fused together, red X tag `"基因绑死 · 强耦合"`.
   - Right (`Composition · has-a`): Doraemon & Nobita snapping magnetic LEGO battery + jet-wings onto a cheerful robot, green check tag `"随时换零件 · 低耦合"`.
4. **Panel 4 (Bottom, 1/6)**: Nobita's radiant "秒懂！" burst holding a glowing golden rule card **`Favor composition over inheritance`**! Bubble (Nobita): `"秒懂！优先组合 has-a，灵活不绑死！"`

---

## Page 2 / 8 — 铜锣烧账单堆成山！神奇「SQL DISTINCT 去重滤网」

**Filename**: `02-page-sql-distinct.png`  
**Core Message**: 移除 SQL 结果集重复行唯一正解是 **`SELECT DISTINCT`**（勿混淆 `GROUP BY / HAVING / ORDER BY`）。  
**Panel Count**: 4

1. **Panel 1 (Top, 1/4)**: Nobita buried under falling receipt slips all reading `铜锣烧 / 铜锣烧 / 铜锣烧 / 鲷鱼烧`, sweating with dizzy bubbles `GROUP BY? HAVING? ORDER BY?`. Bubble (Nobita): `"重复行太多，该用哪个 SQL 关键字？"`
2. **Panel 2 (Upper-mid, 1/4)**: Doraemon whips out a sparkling golden mesh strainer gadget labeled **`DISTINCT 去重滤网`** from his 4D pocket! Bubble (Doraemon): `"掏出「SQL DISTINCT 去重滤网」！"`
3. **Panel 3 (Mid-large action visual, 1/3)**: Action shot! Duplicate dorayaki slips pour through the glowing **`SELECT DISTINCT`** golden strainer — extra copies bounce away in cute clouds, leaving 3 clean unique rows (`铜锣烧`, `鲷鱼烧`, `大福`)! Compact bottom distractor strip with crisp red X badges: `ORDER BY 排序` | `GROUP BY 分组` | `HAVING 筛组`.
4. **Panel 4 (Bottom, 1/6)**: Nobita beaming with the clean 3-row menu while Doraemon munches a dorayaki. Bubble (Nobita): `"去重只认 SELECT DISTINCT！"`

---

## Page 3 / 8 — 一次就扔的餐盒 vs 永不拆迁的「static 共享储物柜」

**Filename**: `03-page-static-lifetime.png`  
**Core Message**: C++/Java `static` 变量存静态区、只初始化一次、贯穿整个程序生命周期、所有类对象共享同一份！  
**Panel Count**: 4

1. **Panel 1 (Top, 1/4)**: Nobita watches a normal local variable (`int x = 0`) inside a disposable paper lunchbox on the **栈区 (Stack)** get tossed down a chute right after a function ends — resetting every time! Bubble (Nobita): `"普通局部变量函数一完就没了？"`
2. **Panel 2 (Upper-mid, 1/4)**: Doraemon unveils a gleaming steel-and-gold vault bolted to bedrock labeled **`静态区 static 共享储物柜`**! Bubble (Doraemon): `"但 static 住在永不拆迁的静态区！"`
3. **Panel 3 (Mid-large concept space, 1/3)**: Three adorable mini-Nobita class instances (`Obj1`, `Obj2`, `Obj3`) all reach into the **ONE shared golden `static` locker**, incrementing the shared glowing counter `count: 1 → 2 → 3`, while disposable stack boxes vanish below.
4. **Panel 4 (Bottom, 1/6)**: Nobita holding a glowing 3-point mastery card with starry eyes: **`① 只初始化一次` · `② 贯穿全程序` · `③ 全对象共享`**. Bubble (Nobita): `"static 铁律记牢啦！"`

---

## Page 4 / 8 — 警报拉响！退房钥匙还两次 = 致命「Double Free」

**Filename**: `04-page-double-free.png`  
**Core Message**: 2025.11.30 北京真题！同一指针 `delete` 两次 = **`Double Free`（堆损坏/崩溃 Undefined Behavior）**，顺带对比 Memory Leak & Dangling Pointer！  
**Panel Count**: 4

1. **Panel 1 (Top, 1/4)**: At the warm bright **"堆内存大酒店 (Heap Hotel)"** front desk, smug Nobita tries to slam the same room key `delete p;` TWICE onto the counter! Bubble (Nobita): `"delete 两次，应该删得更干净吧？"`
2. **Panel 2 (Upper-mid, 1/4)**: Red sirens flash! Doraemon dives in waving a red danger flag as the hotel key rack sparks and booms **`CRASH! Undefined Behavior!`** Bubble (Doraemon): `"危险！Double Free 会直接炸毁堆！"`
3. **Panel 3 (Mid-large 3-column comparison, 1/3)**: Three crisp comic flashcards titled **「动态内存三大坑」**:
   - Left (`Memory Leak`): Guest walks off keeping key — `"忘 delete · 占房浪费"`
   - Middle (`Dangling Pointer`): Old key poking vacated room — `"退房后还用旧指针"`
   - Right (red highlight `Double Free ★`): Returning same key twice — `"重复 delete · 堆崩溃！"`
4. **Panel 4 (Bottom, 1/6)**: Doraemon hands Nobita a cool **`p = nullptr;`** safety seal stamp; Nobita stamps the key with relief. Bubble (Nobita): `"释放后立刻置空 nullptr，安全通关！"`

---

## Page 5 / 8 — 三枚银币贴上编号！Bertrand 悖论为什么是 1/3 绝不是 1/2

**Filename**: `05-page-bertrand-paradox.png`  
**Core Message**: Bertrand 三抽屉 `(金,金)(金,银)(银,银)` 已知摸到银币，3 枚银币等概率，仅 1 枚配金币 → **`1/3`**（绝不是 `1/2`）！  
**Panel Count**: 4

1. **Panel 1 (Top, 1/4)**: Three glowing wooden treasure drawers `(金,金)`, `(金,银)`, `(银,银)` float on the table. Nobita pulls a shiny silver coin from a drawer and grins overconfidently. Bubble (Nobita): `"排除了(金,金)剩俩抽屉，另一枚金币肯定是 1/2！"`
2. **Panel 2 (Upper-mid, 1/4)**: Doraemon whips out a sparkling **"编号放大镜"** and tags ALL THREE silver coins with bright glowing stickers: **`S1`** in `(金,银)`, and **`S2`**, **`S3`** in `(银,银)` (while `(金,金)` dims gray with a cross)! Bubble (Doraemon): `"别急！给 3 枚银币编个号再看！"`
3. **Panel 3 (Mid-large visual proof, 1/3)**: Three clean glowing probability cards in concept space, equal size:
   - Card 1: **`S1`** → 旁边是 **金币 ★** (`✓`)
   - Card 2: **`S2`** → 旁边是 **银币** (`✗`)
   - Card 3: **`S3`** → 旁边是 **银币** (`✗`)
   Bold golden result banner: **`3 枚银币等概率 → 配金币 = 1/3！`**
4. **Panel 4 (Bottom, 1/6)**: Nobita slapping his forehead with a massive golden **`1/3`** aha burst! Bubble (Nobita): `"秒懂！(银,银) 有两枚银币，不是 1/2 是 1/3！"`

---

## Page 6 / 8 — 抓球机与透明电梯！秒杀超几何抽样 & 电梯概率 2/9

**Filename**: `06-page-hypergeometric-elevator.png`  
**Core Message**: 18 男 12 女不放回抽 3 人恰 2 男 1 女 = `C(18,2)·C(12,1)/C(30,3)`；3 人下 3 层每层恰 1 人 = `3!/3³ = 2/9`！  
**Panel Count**: 4

1. **Panel 1 (Top-large, 1/3)**: Doraemon operates a whimsical **"超几何抓球机"** filled with `18 蓝球(男)` and `12 粉球(女)` (total 30), claw grabbing `2 蓝 + 1 粉` without replacement! Floating crisp formula hologram: **`C(18,2) × C(12,1) / C(30,3)`**. Bubble (Doraemon): `"不放回抽样：分子各抽各，分母总数选！"`
2. **Panel 2 (Mid-left/right split — Panel 2 & 3, 1/3 total)**:
   - Panel 2 (Left): Nobita and two chibi pals step into a sleek glass 3-floor elevator (`1F / 2F / 3F`). Bubble (Nobita): `"3 人坐 3 层电梯，每层恰下 1 人呢？"`
   - Panel 3 (Right): Cutaway 3-floor glass shaft showing each floor's door opening for exactly 1 passenger, cleanly annotated: **`总方案：3³ = 27`** vs **`每层 1 人：3! = 6`**.
3. **Panel 4 (Bottom, 1/4)**: Golden elevator chime `DING!` displaying giant glowing result **`P = 3! / 3³ = 6/27 = 2/9`** (and small tip `n!/nⁿ`). Nobita & Doraemon cheering! Bubble (Nobita): `"分子全排列，分母每人选楼层，2/9 秒杀！"`

---

## Page 7 / 8 — 身高排队大测试！新来高个子 24，中位数绝不变小！

**Filename**: `07-page-median-monotonicity.png`  
**Core Message**: 往中位数 `21` 的数组加入更大的 `24`，新 Median **只能增大或不变，绝不会变小**；顺带扫清 Mean 与 Mode！  
**Panel Count**: 4

1. **Panel 1 (Top, 1/4)**: Adorable numbered blocks/figures standing in sorted height order `[19, 21, 21, 22]` with a golden crown on middle **`21`** (`原 Median = 21`). A taller newcomer wearing **`24`** jogs up to the far right! Bubble (Nobita): `"新来更高的 24，中位数一定会变大吧？"`
2. **Panel 2 (Upper-mid, 1/4)**: Doraemon shines a glowing **"中位数游标尺"** laser right onto the center of the lineup! Bubble (Doraemon): `"不一定！看中心游标往哪移！"`
3. **Panel 3 (Mid-large 2-case proof, 1/3)**: Two clean visual lineup rows side-by-side/stacked in concept space:
   - Row A: `[19, 21, 23]` + `24` → pointer moves right → **`22` (变大 ↑)**
   - Row B: `[20, 21, 21, 22]` + `24` → pointer hits twin `21` → **`21` (不变 →)**
   Bold glowing highlight banner: **`向右移或原地不动：增大或不变，绝不变小！`**
4. **Panel 4 (Bottom, 1/6)**: Compact visual summary badge strip held by Doraemon (`Mean 加更大必↑` | `Median ≥ 原值` | `Mode 看是否重复`). Nobita grinning: `"差一点掉坑，这下稳了！"`

---

## Page 8 / 8 — 1 分钟微积分扫盲彩蛋 × 晚间排雷全通关！

**Filename**: `08-page-p1-calculus-wrapup.png`  
**Core Message**: P1 彩蛋（先化简消掉 `sin x` 再求二阶导 + 部分分式拆分）+ 晚间概念排雷圆满收官！  
**Panel Count**: 4

1. **Panel 1 (Top, 1/4)**: Calculus Easter Egg 1! Doraemon fires a cute **"化简消消乐激光"** at `y = x sin x + cos x`: `+sin x` and `-sin x` pop into sparkles! Clean floating result: **`y' = x cos x  ⇒  y'' = cos x − x sin x`**. Bubble (Doraemon): `"彩蛋①：先消 sin x，二阶导秒出！"`
2. **Panel 2 (Upper-mid, 1/4)**: Calculus Easter Egg 2! Doraemon cleanly slices a glowing fraction block **`7 / [(x−3)(2x+1)]`** with a sparkling light blade into two neat pieces: **`1/(x−3)  −  2/(2x+1)`**! Bubble (Nobita): `"部分分式一拆，积分立马变 ln！"`
3. **Panel 3 (Mid-lower callback, 1/4)**: Warm evening study desk lit by a cozy lamp. Nobita happily checks off a glowing holographic HKU checklist showing mini icons of all cleared traps: `Composition ✓`, `DISTINCT ✓`, `static ✓`, `Double Free ✓`, `1/3 ✓`, `2/9 ✓`, `Median≥ ✓`!
4. **Panel 4 (Bottom warm finale, 1/4)**: Doraemon and Nobita high-fiving happily beside a warm plate of dorayaki under a starry evening window, golden banner ribbon **`HKU MSc(CS) 第 19 课 · 晚间排雷通关！`**. Bubble (Doraemon): `"概念直觉全打通，早点休息，考场稳赢！"`
