# Syllabus: HKU MSc(CS) 2026-12-14 笔面试双轨通关（基于 27fall Q1–Q25 固定槽位修订版）

Strategy: `teach_first`   <!-- 2026-12-03 基于小红书 2025+2026 一手真题库全面校准：27fall 现行卷已 100% 改为 45min 25道五选一涂卡（取消手写大代码题、无OS/CN）+ 同日全英群面；L0001–L0009 保持不变，自 L0010 起全面按 Q1–Q25 固定槽位双轨排课，12/10 准时学完！ -->

## Module 1: 概率论、统计与离散数学（对应 Q1–Q7 · 已完成）
Objective: 能在 1.8 min/题无计算器闭卷条件下稳定拿下条件概率、贝叶斯、期望方差、组合计数、命题逻辑与递推数列。
Materials: `materials/往年笔试试题/`, `materials/小红书2026笔面试资料/`, `materials/小红书2025笔面试资料/`, Harvard Stat 110, MIT 6.042J

| ID | Objective | Type | Status | Evidence / Next Review |
| :--- | :--- | :--- | :--- | :--- |
| M1.1 | 条件概率、并集条件与贝叶斯整数表（L0001） | `procedure` | `mastered` | LR-0004 (3/3 迁移全对) · 考前模考复查 |
| M1.2 | 期望方差恒等式、独立/对立与 Fréchet 界（L0002） | `procedure` | `mastered` | LR-0005 (5/5 首过) · 考前模考复查 |
| M1.3 | 圆排列、插空法、固定字符与容斥（L0003） | `procedure` | `mastered` | LR-0006 (4/5) · 已入 GLOSSARY |
| M1.4 | 隔板法下界平移与 `k−1` 隔板防错（L0003 遗留） | `procedure` | `in_progress` | LR-0006 错 Q1 · 已埋入 L0007/L0010/L0013 复测 |
| M1.5 | 量词否定、集合剥壳与线性递推（L0004） | `procedure` | `mastered` | LR-0006 (4/5) · 已入 GLOSSARY |
| M1.6 | 命题永真式 Modus Tollens vs 否定前件谬误（L0004 遗留） | `concept` | `in_progress` | LR-0006 错 Q2 · 已埋入 L0007/L0013 复测 |

## Module 2: 无计算器微积分基础（对应 Q8–Q9 · 保留不变）
Objective: 零基础起步打通 0/0 极限、链式/乘积二阶导、极大单调区间、换元/分部积分与面积符号。
Materials: `materials/往年笔试试题/`, Paul's Online Math Notes, MIT 18.06

| ID | Objective | Type | Status | Evidence / Next Review |
| :--- | :--- | :--- | :--- | :--- |
| M2.1 | 0/0 极限、链式二阶导与极大递减区间（L0005） | `procedure` | `todo` | 课件已就绪（含 `deeptutor-lessons/01`） |
| M2.2 | 换元/LIATE 分部积分、面积符号与 2×2 线代入门（L0006） | `procedure` | `in_progress` | 换元法口测已过（`∫ x·e^(x²) dx` ✅），其余待验收 |

## Module 3: 双轨并行 A — 图/树/算法范式 × 线代保底（L0007–L0009 · 保留不变，12/02–12/04）
Objective: 保持已排定进度，完成图论、树遍历/复杂度、算法范式及线性代数保底。
Materials: `materials/往年笔试试题/`, MIT 6.042J, MIT 18.06, Jeff Erickson *Algorithms*

| ID | Objective | Type | Status | Evidence / Next Review |
| :--- | :--- | :--- | :--- | :--- |
| M3.1 | 图论高频（握手/二分图/DFS回边/Kahn）+ 数学交叉复测（L0007 · 12/02） | `concept` | `in_progress` | L0007 已升级零基础大白话版，待 6 题验收 |
| M3.2 | **双轨** 二叉树遍历/复杂度 × **线代上（矩阵乘法、转置与 2×2/3×3 行列式）**（L0008 · 12/03） | `procedure` | `in_progress` | LR-0008 (5/8：树还原/BST/矩阵尺寸全对；错 Q4 调和级数、Q6 Kahn、Q8 上三角行列式，修复中) |
| M3.3 | **双轨** 算法范式（贪心/分支限界/归并）× **线代下（秩、方程组解与特征值）**（L0009 · 12/04） | `concept` | `in_progress` | LR-0009 (7/8 = 87.5%！范式与特征值全过；待 10 秒确认 Q8 秩无解 & Q6 哈希查重后晋升 mastered) |

## Module 4: 27fall Q1–Q19 增量补全双轨（自 L0010 起按小红书 25/26 新素材重构 · 12/05–12/07）
Objective: 把 11.15 京 Set B、11.21–23 深、11.28–29 沪与 25.11 全量新增真题无缝嵌入每日双轨课，补齐全部 Q1–Q19 固定槽位盲区。
Materials: `materials/小红书2026笔面试资料/01-2026小红书笔试真题与情报汇总.md`, `materials/小红书2025笔面试资料/01-2025小红书笔试真题与考点汇总.md`, Erickson, Paul's Online Math Notes

| ID | Objective | Type | Status | Evidence / Next Review |
| :--- | :--- | :--- | :--- | :--- |
| M4.1 | **L0010（12/05 · 需增量升级）**：**CS（Q10–Q14 补齐）** 哈希线性探测/墓碑/Rehash + **开放寻址 max load factor=1（11.29）** + **Dijkstra 负权禁区与复杂度（11.28/29）** + **Prim/Kruskal** + **AVL 性质 & 大根堆父节点 `(i-1)//2`（11.28/29）** × **Math（Q4–Q5）** 模幂降幂 **$3^{100}\bmod 5$（11.29）**、欧几里得 GCD、复利/细胞增长、**松弛变量不等式隔板法 $x_1+x_2+x_3\le 6$（11.29）**、**Floor/Ceiling 负数取整（11.15）** | `procedure` | `in_progress` | LR-0010 (6/8=75%，错 Q8 无穷等比 `3/2`；GCD 已升级铺方砖可视化，待复测清零) |
| M4.2 | **L0011（12/06 · V2 漫画 6 话 28 页已上线 ✅）**：**CS（Q16–Q17 补齐）** 内存泄漏/悬空指针/Mark-and-Sweep GC/抽象类 vs 接口 + **Override vs Overload（11.29）** + **Composition vs Inheritance（11.28）** + **`static` 变量 & SQL `DISTINCT`（25.11）** + **`new` 堆 vs 栈 & Stack Overflow（11.28/29）** × **Math（Q1–Q3）** 二项/几何（**25.11 第 6 次出黑面**）/泊松（**25.01 泊松贝叶斯**）+ **Bertrand 三抽屉悖论 `1/3`（26.01）** + **均值/中位数变动（25.11）** + **两骰子 `5/12` & $E[X^2]=6.8$（11.29）** | `concept` | `in_progress` | LR-0010（薄弱点：**Mark-and-Sweep 孤立环 `E↔F` 误选 D**；第 11 课 V2 零负担漫画 `comics/lesson11/` 6 话 28 页已重画验收上线，待复测） |
| M4.3 | **L0012（12/07 上）**：**CS（Q18 位运算场场全勤）** `x & ~(1<<k)` 清零第 k 位（11.29）、`x&(x-1)==0` 判 2 的幂（11.15）、`a^b^a`（11.22）、`(x>>3)<<3`（11.23）与进制快转 × **Math（Q8 极限进阶）** **泰勒/二阶洛必达 $\frac{e^{2x}-1-2x}{x^2}=2$（11.15）**、**根式共轭有理化极限（11.28）**与洛必达防误用红线 | `procedure` | `todo` | 互动 HTML (`0012`) + 10 页全彩漫画 (`comics/lesson12`) 双双就绪 ✅ |
| M4.4 | **L0013（12/07 下）**：**CS（Q19 复杂度与范式补齐）** **主定理 $T(n)=4T(n/2)+n\Rightarrow\Theta(n^2)$（11.29）**、**26 字母数组 Anagram $O(k)$（11.29）**、**Huffman 贪心 & DP/分治异同（11.28/29）**、插入排序最坏 $O(n^2)$ / DFS $O(V+E)$ × **Math（Q9 求导进阶）** **拐点 Inflection Point（$f''$ 变号 · 11.28）**、闭区间四次最值 $x^4-8x^2+C$（11.15）、$\ln(x^2+1)$ 二阶导（26.01）与连续/可导辨析 | `procedure` | `in_progress` | LR-0010（薄弱点：**主定理 Master Theorem `n^(log_b a)` 抽象错题**；已转为「包工头 3 步比次方」，待口测与复测） |

## Module 5: 27fall Q20–Q25 代码大坑/追踪 × 逻辑统计收官 & 全英群面（L0014–L0019 · 12/08–12/10 准时完工！）
Objective: 拆分成 6 节轻量高密度双轨课（每天早晚 2 课），每课只攻克 1 个代码大坑模块 + 1 个数学/面试赢点，不超载工作记忆，12/10 准时完工；12/11–12/13 留出 3 天全真 Q1–Q25 限时模考。
Materials: `materials/小红书2026笔面试资料/01–03`, `materials/小红书2025笔面试资料/01–03`, Python 3 Docs

| ID | Objective | Type | Status | Evidence / Next Review |
| :--- | :--- | :--- | :--- | :--- |
| M5.1 | **L0014（12/08 上）**：**CS（Q20 Python 拷贝与可变对象）** `b=a` 别名 vs `.copy()` 浅拷贝（11.14/22/29）、**`a += [num]` 原地扩展 vs `a = a + [num]`（11.21）**、**元组内可变 list `t[0].append(5)` 合法不报错（11.23 勘误！）** × **Math（Q6 逻辑四姐妹与薄弱点清零）** **`Inverse / Converse / Contrapositive`（11.29 沪必考！）**、命题判定 + Modus Tollens & 隔板法 `k−1` 终极复测清零 | `procedure` | `in_progress` | LR-0010（薄弱点：**Inverse `¬p→¬q` 误选 Contrapositive `¬q→¬p`**；已建词根锚点，待复测清零） |
| M5.2 | **L0015（12/08 下）**：**CS（Q21 默认参数、作用域与异常）** **可变默认参数 `def solve(val, target=[])`（11.15 Set B！）**、LEGB / `global` / `nonlocal`（11.22/23/29）、`IndexError` 与 C 值/指针/引用传递对比 × **Math（连续概率分布）** 连续 PDF/CDF 积分求概率与期望（联动微积分）、正态分布 68-95-99.7 经验法则与 $Z$-score | `procedure` | `in_progress` | LR-0010（实测 **4/8 = 50%**；薄弱点：**Q5 C 传参、Q7 正态 68-95-99.7、Q8 连续单点 `P(X=3)=0` vs `F(3)`**，另 1 题待补录；已建直觉修复，待复测清零） |
| M5.3 | **L0016（12/09 上 · 实战中）**：**CS（Q22 Off-by-one 找 Bug 全套）** **判素数 `while i*i < n` 漏等号错判 `4`（11.15！）**、**`mid = low + (high-low)/2` 防整型溢出（11.28！）**、翻转数组翻两遍（11.22）、`fact(0)` 栈溢出（11.23）、二分猜数与单峰数列边界勘误 × **Math（Q7 递推与求和进阶）** $b_n=2b_{n-1}-1$（11.15）、$C_n=3C_{n-1}-2$（11.22）、$d_n=d_{n-1}+2n$（11.23）、交错求和 $\sum(1+(-1)^i)=10$（25.11） | `procedure` | `in_progress` | LR-0012（2026-12-09：Q6 线性递推全新迁移补考 **2/2 首过 1/2 ✅**；待确认其余 7 题得分与模考二轮复测关闭） |
| M5.4 | **L0017（12/09 下 · 12/08 提前实战）**：**CS（Q23–Q25 递归与短代码追踪）** **阿克曼函数 `cal(2,3)=9` 速记公式（11.15！）**、`count_paths(3,3)=6`（11.23）、`f(3)=7`（11.22）、`next_permutation`（25.11）、大整数位数循环（附 5 道 26fall LC 编程题思路速览防万一） × **Math（Q10 图/树快算与离散证明）** **完全图 36 边推 $n=9$（11.29）**、**树度数和 $2(n-1)$（11.21）**、握手定理缺度、棋盘不变量与鸽巢原理（25.01） | `procedure` | `in_progress` | LR-0011（2026-12-08：Q3 `next_permutation`、Q6 完全图反推、Q7 树度数和 3 项全新迁移检验均已 **1/2 过关 ✅**；待 12/11–13 模考二轮复测关闭） |
| M5.5 | **L0018（12/09 下午 · 补漏上 · 规则硬核类）**：**CS** 二进制补码（Two's Complement, 12.08 深）+ 计组存储（Cache/RAM 易失 vs ROM/Flash 非易失, 11.21 深）+ BFS `Queue` vs DFS `Stack` & 单链表复杂度（26.1.24 京）+ AVL 树平衡因子 `{-1,0,1}`（11.28 沪）& 大根堆父子节点下标 `(i-1)//2` vs `i//2`（11.29 沪） × **Math** 不等式隔板法（松弛变量 $x_1+x_2+x_3\le 6\Rightarrow 84$, 11.29 沪）+ 负数 Floor/Ceiling（$\lfloor -2.3\rfloor=-3,\ \lfloor 2x\rfloor=\lfloor x\rfloor+\lfloor x+1/2\rfloor$）+ P1 扫盲（Fewest-Conflicts 贪心反例、锦标赛次大值 $n+\lceil\log_2 n\rceil-2$） | `procedure` | `mastered` | **LR-0013（8/8 = 100% 彻底通关！✅）**：8 大核心规则、负数取整与 P1 锦标赛次大值（`n=64→68`, `n=20→23`）全部打通！锦标赛公式留模考间隔复测 1 轮做终极加固 |
| M5.6 | **L0019（12/09 晚 · 补漏下 · 概念直觉类）**：**CS** `Composition (has-a)` vs `Inheritance (is-a)`（11.28 沪）+ `SQL DISTINCT`（25.11 沪京）+ `static` 变量生命周期/共享性 & `Double Free` 重复释放坑（25.11 深/京） × **Math** Bertrand 三抽屉悖论（`1/3`, 26.1.18）+ 超几何抽样 & 3 人 3 层电梯概率 `2/9` + 加入新值后 Mean/Median/Mode 单调性（25.11 沪京）+ P1 扫盲（部分分式积分、$x\sin x+\cos x$ 二阶导） | `concept` | `in_progress` | **LR-0014（12/09 21:40 存档）**：互动 HTML (`0019`) + 9 页全彩漫画就绪 ✅；实战至 Q5 Bertrand 悖论错选 `1/2` 自报不熟，已建 600 局整数表模型，待明日完成 2 题迁移 + 剩余测验收尾 |
| M5.7 | **L0020（12/10 上 · 笔试收纳呼吸阀 · 零新知识）**：**27fall Q1–Q25 固定槽位全景图** + **45 分钟涂卡配速策略**（1.8 min/题抢分节奏 + 考场文具升级：至少带 **2 支** HB/2B 涂卡铅笔 + 橡皮 + 机械表）+ **`LR-0006`–`LR-0012` 全部历史薄弱点 10 题总清零** | `procedure` | `todo` | 互动 HTML (`0020`) + 9 页全彩哆啦A梦漫画 (`comics/lesson20`) 双双就绪 ✅，待 10 题总清零验收 |
| M5.8 | **L0021（12/10 下午/晚 · 面试总装 · 完工！）**：**27fall 同日全英群面实战总装**：9+ 位教授画像（含 2026-12-09 新增 **Dr. Alan 1v1 深挖 + ELI5 解释 LLM/CV + 1-10 one-step sort** & **11.30 上海成员互评**）、**2–3 个小众动物/自然元素 1 分钟破冰**、**60s 项目速讲 + How/Why 互问 + 30s 复述防走神**、**AI 3 段不背稿万能框架** + 12 球/$n$ 骰子英文思路 | `design` | `todo` | 待生成；随后 **12/11–12/13** 完成 **3 套严格 Q1–Q25 槽位 45min 限时模考 + 英文口语演练** → **12/14 决战！** |
