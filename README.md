<div align="center">

# 🎓 HKU MSc(CS) 笔试专题题库与交互式备考资料库

**香港大学计算机科学授课型硕士（MSc in Computer Science）开源专题刷题与交互学习站**  
*670 题统一 12 专题题库 · 22 节交互式双轨课件 · 17 卷全彩与可互动漫画 · 5 份可打印速查表*

<p>
  <a href="https://jtchen-ai.github.io/HKU-MSc-CS-Prep/"><strong>🌐 立即在线打开完整版刷题网站 → https://jtchen-ai.github.io/HKU-MSc-CS-Prep/</strong></a>
</p>

<p>
  <img src="https://img.shields.io/badge/Target-HKU%20MSc(CompSc)-0284c7?style=flat-square" alt="HKU MSc CS">
  <img src="https://img.shields.io/badge/Master%20Bank-670%20MCQs%20(12%20Topics)-0f766e?style=flat-square" alt="670 MCQs">
  <img src="https://img.shields.io/badge/Interactive%20Lessons-22%20HTML-2563eb?style=flat-square" alt="22 Interactive Lessons">
  <img src="https://img.shields.io/badge/Color%20%26%20Interactive%20Comics-17%20Volumes-f59e0b?style=flat-square" alt="17 Comics">
  <img src="https://img.shields.io/badge/Offline%20Ready-100%25%20Static%20HTML-64748b?style=flat-square" alt="Offline Ready">
</p>

</div>

---

## ✨ 项目亮点

本项目系统梳理并汇编了 HKU MSc(CS) 笔试备考涉及的核心数学与计算机基础模块，将题库、交互实验课件、科普漫画与考前速查表整合为一套**100% 纯静态、支持在线直接访问与本地离线双击运行**的完整学习站点：

| 模块 | 核心内容 | 亮点说明 |
| :--- | :--- | :--- |
| 🎯 **统一专题题库大厅（670 题）** | [`question-bank/index.html`](./question-bank/index.html)（**12 大专题 `T01–T12`**） | 全部 670 道全英文五选一客观题均已去重、按知识点重编并逐题核验答案；配套中文题意提示与分步详析，支持列表/单题专注模式、题源筛选、关键词搜索及浏览器本地自动错题本 |
| 💻 **22 节交互式双轨课件** | `lessons/0001–0020` + `deeptutor-lessons/01–02` | 涵盖概率贝叶斯、组合逻辑、微积分线代、图论与 Dijkstra、哈希墓碑探测、Mark-and-Sweep GC、位运算、Python 陷阱与递归追踪，内置步进推导、交互实验台与限时自测 |
| 🎨 **17 卷科普与可互动漫画** | `comics/`（**5 卷可互动闯关漫画 + 12 卷全彩条漫**） | 前 5 卷每页漫画下方均内置交互小道具与五选一微测，边操作边巩固 GC、Dijkstra、哈希墓碑、主定理、微积分与概率逻辑；另含 L09–L20 共 12 卷全彩配套漫画 |
| 🖨️ **5 份可打印一页纸速查表** | `reference/*-cheatsheet.html` + `GLOSSARY.md` | 概率与期望、组合计数、逻辑与递推、微积分与线代、图论高频五份可打印速查卡，考前快速通读复盘 |

---

## 🎯 统一专题题库结构（670 题 · T01–T12）

所有题目统一归档于 [`question-bank/data/topic01.js` – `topic12.js`](./question-bank/index.html)，题号规范为 `T01-01` 至 `T12-21`，按四类来源清晰标注（**历年真题 / 专项强化 / 配套精讲 / 举一反三**）：

| 编号 | 专题名称 | 题量 | 覆盖核心知识点 | 联动课件 |
| :---: | :--- | :---: | :--- | :---: |
| **T01** | 🎲 概率论、条件概率与贝叶斯 | 61 | 古典概型、样本空间缩容、全概率、4 步贝叶斯、独立与互斥、伯特兰模型 | [L0001](./lessons/0001-bayes-and-conditional-probability.html) |
| **T02** | 📊 期望方差、概率分布与统计 | 44 | 期望线性性、`E[X²]` 恒等式、二项/泊松/正态分布、连续 PDF/CDF、概率上下界 | [L0002](./lessons/0002-expectation-variance-and-bounds.html) · [L0015](./lessons/0015-python-scope-and-normal.html) |
| **T03** | 🧩 排列组合、容斥、数论与取整 | 58 | 隔板法与松弛变量、圆排列、容斥原理、模幂与欧几里得 GCD、负数取整与复利 | [L0003](./lessons/0003-combinatorics-four-models.html) · [L0018](./lessons/0018-twos-complement-structures-and-counting.html) |
| **T04** | 🔗 离散逻辑、集合论、递推数列与推理 | 73 | 命题与真值表、条件命题四变体、量词否定、集合运算、递推通项与逻辑推理 | [L0004](./lessons/0004-logic-sets-and-recurrences.html) · [L0014](./lessons/0014-python-copy-and-logic.html) |
| **T05** | 📐 无计算器微积分与线性代数 | 77 | 极限与共轭有理化、链式/二阶导、拐点与闭区间最值、换元/表格分部、矩阵秩 | [L0005](./lessons/0005-calculus-limits-and-derivatives.html) · [L0006](./lessons/0006-integrals-and-linear-algebra.html) · [L0013](./lessons/0013-master-theorem-and-derivatives.html) |
| **T06** | 🕸️ 图论、树、堆、栈与经典数据结构 | 65 | 握手定理、二分图、DFS 回边/Kahn、Dijkstra、二叉树遍历、AVL、堆与链表栈队 | [L0007](./lessons/0007-math-review-and-graph-theory.html) · [L0008](./lessons/0008-trees-and-complexity.html) |
| **T07** | ⚡ 哈希表、排序、算法范式与复杂度 | 74 | 线性探测与墓碑删除、装填因子、贪心/分治/DP/分支限界、经典排序、主定理与 Big-O | [L0009](./lessons/0009-algorithm-paradigms.html) · [L0010](./lessons/0010-hashing-and-probing.html) · [L0013](./lessons/0013-master-theorem-and-derivatives.html) |
| **T08** | 🧠 OOP、指针内存管理、GC 与运行时机制 | 50 | 封装继承多态、组合 vs 继承、堆与栈、内存泄漏/悬空指针、Mark-and-Sweep vs 引用计数 | [L0011](./lessons/0011-memory-gc-and-oop.html) · [L0019](./lessons/0019-oop-memory-sql-and-probability-paradoxes.html) |
| **T09** | 🐍 位运算、补码与 Python/C 语义辨析 | 56 | 位掩码与异或、二进制补码、浅/深拷贝、可变默认参数、LEGB 作用域与切片 | [L0012](./lessons/0012-bitwise-and-limits.html) · [L0014](./lessons/0014-python-copy-and-logic.html) · [L0015](./lessons/0015-python-scope-and-normal.html) |
| **T10** | 🐛 代码找 Bug、字符串、数论与数组模拟 | 47 | Off-by-one 查错、二分与素数边界漏洞、字符串处理、数论与数组循环模拟 | [L0016](./lessons/0016-off-by-one-and-recurrences.html) |
| **T11** | 🔁 递归追踪、动态规划与经典算法分析 | 44 | 多分支递归追踪（阿克曼/路径数/排列生成）、动态规划状态转移与双指针滑窗 | [L0017](./lessons/0017-recursion-trace-and-graph-counting.html) |
| **T12** | 🗄️ 数据库 SQL、软件测试与计算机系统综合 | 21 | SQL 查询（DISTINCT/JOIN/GROUP BY）、软件测试、操作系统、网络与多媒体基础 | [L0019](./lessons/0019-oop-memory-sql-and-probability-paradoxes.html) |

---

## 🎨 科普与可互动漫画目录（17 卷）

### 可互动闯关漫画（5 卷 · 每页配交互实验道具 + 五选一微测）
- [🎮 内存管理与 Mark-and-Sweep vs 引用计数（L0011）](./comics/lesson11-gc-interactive/index.html)
- [🎮 图论、树、二分图与 Dijkstra 负权机制（L0007）](./comics/lesson07-graph-interactive/index.html)
- [🎮 哈希墓碑 Tombstone、算法范式与四大复杂度（L0009/0010）](./comics/lesson09-10-algo-hash-interactive/index.html)
- [🎮 主定理、无计算器微积分与矩阵秩（L0013/0006）](./comics/lesson13-calc-mt-interactive/index.html)
- [🎮 标准 4 步贝叶斯、连续 PDF、组合与离散逻辑（T01–T04）](./comics/math-wrongbook-interactive/index.html)

### 双轨课全彩条漫（12 卷 · L0009–L0020）
[L09](./comics/lesson09/index.html) · [L10](./comics/lesson10/index.html) · [L11](./comics/lesson11/index.html) · [L12](./comics/lesson12/index.html) · [L13](./comics/lesson13/index.html) · [L14](./comics/lesson14/index.html) · [L15](./comics/lesson15/index.html) · [L16](./comics/lesson16/index.html) · [L17](./comics/lesson17/index.html) · [L18](./comics/lesson18/index.html) · [L19](./comics/lesson19/index.html) · [L20](./comics/lesson20/index.html)

---

## 🖨️ 可打印速查表（`reference/`）
- [📊 概率与期望速查表](./reference/probability-cheatsheet.html) · [🧩 组合计数速查表](./reference/combinatorics-cheatsheet.html) · [🔗 逻辑与递推速查表](./reference/logic-recurrence-cheatsheet.html) · [📐 微积分与线代速查表](./reference/calculus-linalg-cheatsheet.html) · [🕸️ 图论高频速查表](./reference/graph-theory-cheatsheet.html) · [📖 英文核心术语表 `GLOSSARY.md`](./GLOSSARY.md)

---

## 🚀 快速使用

### 方式一：直接在线刷题（推荐）
直接访问 GitHub Pages 部署站点：**https://jtchen-ai.github.io/HKU-MSc-CS-Prep/**（无需注册登录，作答进度与错题本自动保存在你自己的浏览器本地）。

### 方式二：克隆到本地离线使用
```bash
git clone https://github.com/jtchen-ai/HKU-MSc-CS-Prep.git
cd HKU-MSc-CS-Prep
```
双击打开根目录 [`index.html`](./index.html) 或 [`question-bank/index.html`](./question-bank/index.html) 即可离线使用；也可以启动本地静态服务获得最佳体验：
```bash
python -m http.server 8000
# 访问 http://localhost:8000/
```

---

## 🗂️ 仓库目录结构

```text
HKU-MSc-CS-Prep/
├── index.html                   # 在线/离线统一门户首页
├── question-bank/               # 670 题统一 12 专题刷题系统 (T01–T12 + 自动错题本)
├── lessons/                     # 20 节交互式双轨 HTML 课件 (L0001–L0020)
├── deeptutor-lessons/           # 2 节微积分与线代精讲版互动课件
├── comics/                      # 17 卷全彩与可互动漫画阅读器
├── reference/                   # 5 份可打印考前速查表 (HTML)
├── assets/                      # 课件公共样式与测验脚本
├── GLOSSARY.md / RESOURCES.md   # 核心英文术语表与一手教材公开课索引
├── materials/                   # 历年参考试卷与面试经验归档
└── learning-records/            # 备考阶段整理归档（仓库留存，不在前端站点展示）
```

---

## ⚠️ 免责声明与致谢

- 本仓库所有题库整理、交互课件、科普漫画与速查表均**仅供个人学习与学术交流使用**，严禁用于任何商业售卖。实际考试题型、范围与规则请始终以香港大学官方通知及 [HKU MSc(CS) 官网](https://www.msc-cs.hku.hk/) 为准。
- 感谢开源教材与公开课作者：Harvard Stat 110 (Blitzstein & Hwang)、MIT 6.042J、MIT 18.06 (Gilbert Strang)、Paul's Online Math Notes、Jeff Erickson (*Algorithms*)。

<div align="center">
  <sub>Made with ❤️ for HKU MSc(CS) applicants</sub>
</div>
