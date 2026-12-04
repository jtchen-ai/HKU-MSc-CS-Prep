<div align="center">

# 🎓 HKU MSc(CS) 笔试 & 面试全栈备考资料库

**香港大学计算机科学授课型硕士（MSc in Computer Science）一站式通关指南**  
*27fall Q1–Q25 固定槽位全景地图 · 17+ 节交互式双轨课件 · 9 卷全彩漫画 · 2022–2026 真题与 73 篇一手笔面经*

<p>
  <img src="https://img.shields.io/badge/Target-HKU%20MSc(CompSc)-0284c7?style=flat-square&logo=academia&logoColor=white" alt="HKU MSc CS">
  <img src="https://img.shields.io/badge/Cycle-27fall%20%7C%2026fall%20%7C%2025fall-0f766e?style=flat-square" alt="Admission Cycles">
  <img src="https://img.shields.io/badge/Interactive%20Lessons-19%20HTML-2563eb?style=flat-square" alt="Interactive Lessons">
  <img src="https://img.shields.io/badge/Color%20Manga-9%20Volumes%20(102%20Pages)-f59e0b?style=flat-square" alt="Color Manga">
  <img src="https://img.shields.io/badge/Past%20Papers%20%26%20Recalls-11%20Papers%20%2B%2073%20Posts-10b981?style=flat-square" alt="Past Papers">
  <img src="https://img.shields.io/badge/Offline-100%25%20Static%20HTML-64748b?style=flat-square" alt="Offline Ready">
</p>

<p>
  <a href="#-核心亮点">核心亮点</a> •
  <a href="#-27fall-最新考情与-q1q25-固定槽位">27fall 考情与槽位</a> •
  <a href="#-交互式双轨课程与全彩漫画目录">课程与漫画目录</a> •
  <a href="#-真题库与面试教授画像">真题与面试情报</a> •
  <a href="#-3-秒开箱使用">快速开始</a> •
  <a href="#-考场实操备忘清单">考场清单</a>
</p>

</div>

---

## ✨ 核心亮点

本仓库源自 27fall 香港大学计算机科学授课型硕士（**HKU MSc in Computer Science / School of Computing and Data Science**）的真实备考全记录，将零散的往年真题、小红书一手考情与零基础大白话讲解彻底系统化、交互化：

| 模块 | 核心内容 | 亮点说明 |
| :--- | :--- | :--- |
| 🎯 **27fall 精准考情地图** | 7 场次交叉校准的 **Q1–Q25 固定题号考点槽位表** | 精准锁定自 `2026.11.14` 改制后的 **45 分钟 25 道全英五选一涂卡** 现行模式（取消手写大编程、不考 OS/CN） |
| 💻 **19 节纯静态交互课件** | `lessons/0001–0017` + `deeptutor-lessons/01–02` | 双击即开零依赖！内含**哈希探测/墓碑/Rehash 模拟器、欧几里得“铺地砖”几何动画、费曼闪卡与限时五选一** |
| 🎨 **9 卷全彩科普漫画** | `comics/lesson09–17`（**102 页高清全彩 + 离线阅读器**） | 用《哆啦A梦 × 大雄》故事讲透算法范式、哈希、GC/OOP、位运算、主定理、Python 陷阱与阿克曼递归 |
| 📚 **全量真题与 73 篇笔面经** | 2022–2026 **11 份历年试卷** + 小红书 **2025/2026 共 73 篇精读** | 附 **50 张高清原图逐页文字转录与错题勘误**（纠出原帖 `t[0].append(5)` 误标报错与 4 处 AI 代码 Bug） |
| 🗣️ **全英群面与教授画像** | **9+ 位高频考官实录画像** + 港大官方 13 条 FAQ | 拆解 Alan / 韩凯 / 姚兆明 / 罗教授 / 戴波 / Brian / Choi / Chow / Ting 风格差异、动物破冰与 AI 讨论框架 |
| 🖨️ **5 份可打印考前速查表** | `reference/*-cheatsheet.html` + `GLOSSARY.md` | 概率、组合、逻辑递推、微积分线代、图论一页纸速查，考前 1 天轻量通读清零 |

---

## 🧭 学习闭环与备考路线

```mermaid
flowchart LR
    A["1. 考情校准<br/>Q1-Q25 固定槽位<br/>EXAM-INTEL & SYLLABUS"] --> B["2. 零基础双轨课<br/>19 节交互 HTML<br/>+ 9 卷全彩漫画"]
    B --> C["3. 间隔复测与速查<br/>5 份速查表<br/>+ GLOSSARY 术语库"]
    C --> D["4. 45 分钟全真模考<br/>25 题五选一无计算器<br/>配速 1.8 min/题"]
    D --> E["5. 同日全英群面<br/>9 教授画像 + 动物破冰<br/>+ 项目互问 + AI 框架"]
```

---

## 📊 27fall 最新考情与 Q1–Q25 固定槽位

### 笔试形态三次演进（2022 → 2026.11）

| 时期 / 批次 | 时长与形式 | 题型结构 | 核心变化 |
| :--- | :--- | :--- | :--- |
| **2022 – 2025.07（25fall & 26fall 提前批）** | 45–60 min 闭卷手写 | 5 道主观大题（编程 + 智力/证明 + 微积分 + 概率） | 含大量母题（如 2025.01 阿克曼不等式衍生出 27fall 阿克曼追踪题） |
| **2025.11 – 2026.08（26fall R1–R5 & 27fall 提前批）** | 45 min 闭卷纸笔 | 10–11 道单选 + 1 道手写算法编程题（LC Easy–Medium） | 新增大量 CS 概念与伪代码追踪，成为 27fall 选择题直接前身 |
| **2026.11.14 起（27fall 正式轮 · 现行）** | **45 min 闭卷机读涂卡** | **25 道全英文 ABCDE 五选一**（平均 1.8 min/题） | **取消手写大编程题、禁用计算器、不考 OS / 计网**；笔试权重 > 面试权重 |

### 27fall 25 题固定槽位速览（跨 11.14–11.29 京/深/沪 7 场次）

| 题号槽位 | 固定考察模块 | 高频代表真题 |
| :--- | :--- | :--- |
| **Q1–Q2** | 条件概率 & 贝叶斯 | 两骰子和 $\ge 9$ 至少一 6（`7/10`）、A/B 厂次品贝叶斯、公平/偏置硬币、第二骰 > 第一骰（`5/12`） |
| **Q3** | 离散期望与方差 | 给 $E[X], \mathrm{Var}(X)$ 求 $E[2X^2-3X+1]$、离散分布求 $E[X^2]=6.8$ |
| **Q4–Q5** | 组合计数 / 容斥 / 数论 | 松弛变量隔板法 $x_1+x_2+x_3\le 6$（`84`）、圆桌/插空不相邻、`GRAPH` 排列、1–100 容斥、$3^{100}\bmod 5$ |
| **Q6** | 离散数理逻辑 | **Inverse / Converse / Contrapositive**、全称量词取否、永真式 Modus Tollens |
| **Q7** | 递推数列通项 | $b_n=2b_{n-1}-1$（$2^n+1$）、$C_n=3C_{n-1}-2$（$3^n+1$）、累加法 $d_n=d_{n-1}+2n$ |
| **Q8–Q9** | 无计算器微积分 | 泰勒/洛必达 $\lim_{x\to 0}\frac{e^{2x}-1-2x}{x^2}=2$、有理化极限、单调区间、闭区间最值、**拐点 Inflection Point** |
| **Q10–Q12** | 图论公式、图算法与树 | 完全图 36 边推 $n=9$、握手定理、二分图最大边、DFS Back edge 判环、Dijkstra 负权与复杂度、Kahn、AVL、大根堆、前+中推后序 |
| **Q13–Q15** | 哈希表 & 算法范式 | 线性探测落点、墓碑 Tombstone、扩容 Rehash、**开放寻址 max load factor = 1**、0-1 背包贪心反例、Huffman、Branch & Bound |
| **Q16–Q17** | OOP & 内存管理 / GC | 抽象类不能 `new`、**Override vs Overload**、**Composition vs Inheritance**、Memory Leak、Dangling Pointer、Mark-and-Sweep GC、`new` 堆 vs 栈 |
| **Q18** | 位运算（场场全勤！） | `x & ~(1<<k)` 清零第 $k$ 位、`x&(x-1)==0` 判 2 的幂、`a^b^a`、`(x>>3)<<3` |
| **Q19** | 时间复杂度 | 主定理 $T(n)=4T(n/2)+n$（$\Theta(n^2)$）、调和级数 $\Theta(n\log n)$、26 数组判 Anagram $O(k)$、滑窗 $O(n)$ |
| **Q20–Q21** | Python 拷贝与作用域 | `.copy()` 浅拷贝、`a += [num]` 原地扩展、**元组内可变 list `t[0].append(5)` 合法**、**可变默认参数 `target=[]`**、`global`/LEGB |
| **Q22** | Off-by-one 代码找 Bug | 判素数 `while i*i < n` 漏等号错判 `4`、`mid = low + (high-low)/2` 防溢出、翻转数组翻两遍、`fact(0)` 栈溢出 |
| **Q23–Q25** | 递归与短代码追踪 | **阿克曼函数 `cal(2,3)=9`**、`count_paths(3,3)=6`、`next_permutation`、嵌套循环返回值 vs 复杂度陷阱 |

> 完整 7 场次逐题对照表与详细解析见 [`materials/小红书2026笔面试资料/01-2026小红书笔试真题与情报汇总.md`](./materials/小红书2026笔面试资料/01-2026小红书笔试真题与情报汇总.md)。

---

## 💻 交互式双轨课程与全彩漫画目录

> 所有课件与漫画均为**纯本地静态 HTML**，直接用浏览器打开即可交互刷题与翻页阅读！自 Lesson 0008 起全面采用「**CS/代码 + 数学**」双轨并行设计。

| 课次 | 主题（CS/算法 × 数学双轨） | 对应槽位 | 交互式 HTML 课件 | 配套全彩漫画 |
| :---: | :--- | :---: | :---: | :---: |
| **L0001** | 条件概率、并集条件与贝叶斯整数表 | Q1–Q2 | [打开课件](./lessons/0001-bayes-and-conditional-probability.html) | — |
| **L0002** | 期望方差恒等式、独立/对立与 Fréchet 界 | Q3 | [打开课件](./lessons/0002-expectation-variance-and-bounds.html) | — |
| **L0003** | 组合计数四大模型（隔板 / 插空 / 圆排列 / 容斥） | Q4–Q5 | [打开课件](./lessons/0003-combinatorics-four-models.html) | — |
| **L0004** | 命题逻辑、集合剥壳与线性递推通项 | Q6–Q7 | [打开课件](./lessons/0004-logic-sets-and-recurrences.html) | — |
| **L0005** | 无计算器微积分上（0/0 极限、链式二阶导、单调极值） | Q8–Q9 | [打开课件](./lessons/0005-calculus-limits-and-derivatives.html) · [DeepTutor 版](./deeptutor-lessons/01-calculus-part1-limits-derivatives.html) | — |
| **L0006** | 无计算器微积分下（换元 / 分部 / 面积）+ 线代入门 | Q8–Q9 | [打开课件](./lessons/0006-integrals-and-linear-algebra.html) · [DeepTutor 版](./deeptutor-lessons/02-calculus-part2-integrals-linalg.html) | — |
| **L0007** | 数学交叉复测 + 图论高频（握手 / 二分图 / DFS 回边 / Kahn） | Q10–Q11 | [打开课件](./lessons/0007-math-review-and-graph-theory.html) | — |
| **L0008** | 二叉树遍历还原 & 复杂度速断 × 线性代数上（矩阵与行列式） | Q12 / Q19 | [打开课件](./lessons/0008-trees-and-complexity.html) | — |
| **L0009** | 算法范式精准辨析（贪心反例 / 分支限界 / DP）× 线性代数下（秩与特征值） | Q15 | [打开课件](./lessons/0009-algorithm-paradigms.html) | [🎨 14 页彩漫](./comics/lesson09/index.html) |
| **L0010** | 哈希表底层全套（线性探测 / 墓碑 / Rehash）× 数论模幂与**欧几里得铺地砖动画** | Q13–Q14 / Q4 | [打开课件](./lessons/0010-hashing-and-probing.html) | [🎨 14 页彩漫](./comics/lesson10/index.html) |
| **L0011** | 内存管理（泄漏 / 悬空指针 / Mark-and-Sweep GC）与 OOP × 离散分布 | Q16–Q17 / Q1–Q3 | [打开课件](./lessons/0011-memory-gc-and-oop.html) | [🎨 14 页彩漫](./comics/lesson11/index.html) |
| **L0012** | 位运算四板斧 × 极限进阶（泰勒 / 二阶洛必达 / 共轭有理化） | Q18 / Q8 | [打开课件](./lessons/0012-bitwise-and-limits.html) | [🎨 10 页彩漫](./comics/lesson12/index.html) |
| **L0013** | 复杂度进阶（主定理 / Anagram / Huffman）× 求导进阶（拐点 / 闭区间最值） | Q19 / Q9 | [打开课件](./lessons/0013-master-theorem-and-derivatives.html) | [🎨 10 页彩漫](./comics/lesson13/index.html) |
| **L0014** | Python 拷贝与可变对象陷阱（含元组 list 勘误）× 英文逻辑四姐妹 | Q20 / Q6 | [打开课件](./lessons/0014-python-copy-and-logic.html) | [🎨 10 页彩漫](./comics/lesson14/index.html) |
| **L0015** | Python 默认参数 `target=[]` / LEGB / 异常 × 连续分布与正态经验法则 | Q21 / Q3 | [打开课件](./lessons/0015-python-scope-and-normal.html) | [🎨 10 页彩漫](./comics/lesson15/index.html) |
| **L0016** | Off-by-one 代码找 Bug 全套（素数 `i*i<n` / `mid` 防溢出）× 递推与求和进阶 | Q22 / Q7 | [打开课件](./lessons/0016-off-by-one-and-recurrences.html) | [🎨 10 页彩漫](./comics/lesson16/index.html) |
| **L0017** | 递归短代码追踪（阿克曼 `cal(2,3)=9` / `count_paths`）× 图树快算与棋盘不变量 | Q23–Q25 / Q10 | [打开课件](./lessons/0017-recursion-trace-and-graph-counting.html) | [🎨 10 页彩漫](./comics/lesson17/index.html) |

### 🖨️ 可打印一页纸速查表（`reference/`）
- [概率论速查表](./reference/probability-cheatsheet.html) · [组合计数速查表](./reference/combinatorics-cheatsheet.html) · [离散逻辑与递推速查表](./reference/logic-recurrence-cheatsheet.html) · [微积分与线代速查表](./reference/calculus-linalg-cheatsheet.html) · [图论速查表](./reference/graph-theory-cheatsheet.html) · [英文核心术语表 `GLOSSARY.md`](./GLOSSARY.md)

---

## 📚 真题库与面试教授画像

| 资料库 | 路径 | 涵盖内容 |
| :--- | :--- | :--- |
| **2026 小红书全量笔面试包** | [`materials/小红书2026笔面试资料/`](./materials/小红书2026笔面试资料/README-2026小红书资料总索引.md) | 48 篇一手帖 + 23 张原图转录（27fall 京/深/沪全场次、Q1–Q25 槽位图、9 位教授画像、12.02 首批推研 BG 与时间线） |
| **2025 小红书全量笔面试包** | [`materials/小红书2025笔面试资料/`](./materials/小红书2025笔面试资料/README-2025小红书资料总索引.md) | 25 篇一手帖 + 27 张原图转录（26fall R1 过渡卷、25fall 5 大题、港大官方 13 条 FAQ、阿克曼母题、17 编程题 4 处代码纠错） |
| **2022–2026 历年真题试卷** | [`materials/往年笔试试题/`](./materials/往年笔试试题/) | 11 份完整历年真题（含 2026.11.15 / 11.22 / 11.23 最新卷、2026.5.3、26fall、2025.1.2、2024.12.4、2023.10、2022） |
| **近两年笔面试综合总汇** | [`HKU-CS-近两年笔面试题库汇总.md`](./HKU-CS-近两年笔面试题库汇总.md) | 按模块整合本地真题与全网笔面试题库 |
| **考情分析与倒排课表** | [`EXAM-INTEL-AND-PLAN.md`](./EXAM-INTEL-AND-PLAN.md) · [`SYLLABUS.md`](./SYLLABUS.md) | 考点权重地图、每日双轨推进表与掌握度追踪 |

---

## 🚀 3 秒开箱使用

### 方式一：本地直接打开（最简单）
```bash
git clone https://github.com/jtchen-ai/HKU-MSc-CS-Prep.git
cd HKU-MSc-CS-Prep
```
直接用 Chrome / Edge / Safari 双击打开 `lessons/` 下的任意 `.html` 课件或 `comics/lesson09/index.html` 漫画阅读器即可使用，**零依赖、完全离线可用**！

### 方式二：启动本地静态服务（推荐，跨课跳转体验最佳）
```bash
python -m http.server 8000
# 浏览器访问 http://localhost:8000/lessons/0010-hashing-and-probing.html
```

> 💡 **开源小贴士**：仓库转为 Public 后，可在 GitHub 仓库 `Settings → Pages` 一键开启 **GitHub Pages**，即可让所有备考同学在线直接刷 19 节交互课件与 9 卷全彩漫画！

---

## ✅ 考场实操备忘清单（27fall 一手验证）

- **必带文具**：**HB / 2B 涂卡铅笔 + 橡皮**（机读答题卡涂卡，务必反复核对考号！）+ **机械手表**（北京/深圳酒店考场常无墙钟；考前 15 min 与 5 min 提醒）。
- **严禁物品**：**禁止计算器**与电子设备（北京场有考生带计算器被监考留堂核查）。
- **着装与节奏**：日常整洁休闲装即可（正装反而突兀）；笔试结束后约 1 小时同日全英群面，利用间隙快速复盘刚做过的笔试难题。
- **全英群面 3 条铁律**：
  1. **绝不背诵模板**（港大官方 FAQ 明确提示，Prof. Ting 更直言厌恶背答案）；
  2. **备好 3 件套**：2–3 个小众动物/自然元素（1 分钟无 CV 破冰防撞车）+ 60 秒项目速讲与互问复述 + AI 讨论 3 段框架（背景 → 利弊 → 解法）；
  3. **坐前排 + 草稿写英文 + 认真听队友**：遇 Prof. Yiu / Prof. Luo 声音轻语速快务必坐前排；Prof. Choi 会随机抽查你是否听懂队友发言！

---

## 🗂️ 仓库目录结构

```text
HKU-MSc-CS-Prep/
├── README.md                              # 本主页总览
├── SYLLABUS.md                            # 基于 27fall Q1–Q25 校准的完整学习大纲
├── EXAM-INTEL-AND-PLAN.md                 # 全网考情交叉分析与倒排计划
├── HKU-CS-近两年笔面试题库汇总.md            # 2025–2026 笔面试综合题库
├── GLOSSARY.md                            # 考场高频英文术语与防坑速查
├── RESOURCES.md                           # 一手教材、公开课与权威题源索引
├── MISSION.md / NOTES.md                  # 备考目标与迭代笔记
├── assets/                                # 课件公共样式与测验脚本
├── lessons/                               # 17 节零基础交互式 HTML 双轨课件 (L0001–L0017)
├── deeptutor-lessons/                     # 微积分 & 线代零起步专题互动课 (01–02)
├── comics/                                # 9 卷全彩《哆啦A梦 × 大雄》科普漫画 + 离线阅读器 (102 页)
├── reference/                             # 5 份可打印一页纸速查表 (HTML)
├── learning-records/                      # 阶段诊断与错题修复记录
└── materials/                             # 一手题源归档
    ├── 往年笔试试题/                        # 2022–2026.11 共 11 份历年笔试试卷
    ├── 面试经验贴 HKU-MSc-CS.docx           # 历年面试经验整理
    ├── 小红书2026笔面试资料/                # 48 篇 2026 一手帖 + 23 张原图转录 (含 Q1–Q25 槽位表)
    └── 小红书2025笔面试资料/                # 25 篇 2025 一手帖 + 27 张原图转录 (含官方 FAQ)
```

---

## 📌 后续更新计划（Roadmap）

- [x] L0001 – L0017 全模块交互式双轨课件
- [x] L0009 – L0017 共 9 卷（102 页）全彩漫画 + 离线阅读器
- [x] 2025 + 2026 小红书 73 篇一手笔面经 & 50 张高清原图逐页转录与勘误
- [ ] L0018：27fall Q1–Q25 固定槽位全景速查 & 45 分钟配速实战课
- [ ] L0019：27fall 同日全英群面实战总装课（9 教授模拟对练）
- [ ] 3 套严格按 Q1–Q25 槽位命制的 45 分钟全真限时模考卷
- [ ] 申请季结束后正式 **Open Source** 开源回馈社区！

---

## ⚠️ 免责声明与致谢

- 本仓库所有笔记、课件、漫画与考情整理均**仅供个人学习与学术交流使用**，严禁用于任何商业售卖或牟利。考场规则与考核形式请始终以香港大学官方邮件与 [HKU CDS / MSc(CS) 官网](https://www.msc-cs.hku.hk/) 为准。
- 感谢开源课程与教材作者：Harvard Stat 110 (Blitzstein & Hwang)、MIT 6.042J、MIT 18.06 (Gilbert Strang)、Paul's Online Math Notes、Jeff Erickson (*Algorithms*)，以及所有在小红书与论坛慷慨分享一手笔面经的学长学姐与同届战友。

<div align="center">
  <sub>Made with ❤️ for HKU MSc(CS) applicants · 祝每一位认真备考的同学顺利拿下推研与 Offer！</sub>
</div>
