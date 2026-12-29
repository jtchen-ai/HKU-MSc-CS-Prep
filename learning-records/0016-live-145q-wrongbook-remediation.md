# Learning Record 0016 · 12/12 实时 145/223 错题诊断 + 12 节课件定向优化 + 5 套可互动漫画完工

- **日期**：2026-12-12（考前 2 天定向急救冲刺）
- **实时刷题快照**：已从浏览器实时备份同步至 `hku/question-bank/data/progress.js`（`hku-question-bank-progress-manual-backup-2026-12-12-170058.json`）：
  - 总进度：**145 / 223 题**（首次答对 **87 题**｜未消除活跃错题 **48 题**｜已攻克消除 **10 题**）
  - 专题分布：
    - **T01 概率与贝叶斯**：21/21（活跃错题 **6**：工厂次品/罕见病基率/软件检测/不等容量球盒 + 独立 vs 互斥）
    - **T02 期望方差与连续分布**：20/20（活跃错题 **6**：`E[X²]`、连续单点概率与 68-95-99.7、连续 PDF 积分与期望、泊松方差、期望线性性、PDF `f(x)=2>1` vs CDF）
    - **T03 排列组合**：22/22（活跃错题 **5**：定频字符串 `C(6,2)2⁴`、圆桌不相邻 `(6-1)!-2(5-1)!`、`GRAPH` 对称消序 `5!/2`、`P(5,3)=5!/2!`、GCD 重试）
    - **T04 逻辑与递推**：14/22（活跃错题 **4**：`Inverse ¬p→¬q`、量词否定、Proposition 定义、累加法 `d_n=d_{n-1}+2n → n(n+1)`）
    - **T05 无计算器微积分与线代**：25/25（活跃错题 **9** — **第二重灾区**：共轭有理化、闭区间四次最值、拐点变号、二阶导 `ln(x²+1)` 与 `(1-x²)^(3/2)`、多层链式 `x=4`、负幂换元、两次分部列表法、线代秩无解）
    - **T06 图论与树**：8/22（活跃错题 **4** — 用户显式指定优化：树度数和 `2(n-1)`、二分图最大边 `|U|×|V|`、Dijkstra 负权失效机理、Dijkstra 邻接表+二叉堆 `O((V+E) log V)`）
    - **T07 哈希、范式与复杂度**：24/24（活跃错题 **10** — **第一重灾区**：Tombstone 墓碑、开放寻址 `α ≤ 1`、Branch & Bound、Huffman 贪心、DP vs 分治、主定理 Case 2 `9T(n/3)+n²`、调和循环 `Θ(n log n)`、26 字母 Anagram、朴素斐波那契 `O(2ⁿ)`、插入排序最好 `O(n)` / 最坏 `O(n²)`）
    - **T08 OOP、内存与 GC**：11/20（活跃错题 **4** — 用户显式指定优化 **Mark-and-Sweep GC** 与 **Reference Counting vs Mark-and-Sweep**，外加 Memory Leak、Heap vs Stack、Encapsulation）
    - **T09–T10 位运算/Python/代码追踪**：0/47（考前待推进）

## 定向优化交付清单（5 并行 `pro` Agent + 全量脚本与视觉 QA 精修）

1. **Lesson 0011 + 可互动漫画 `comics/lesson11-gc-interactive/index.html`**（6 页全彩 PNG）：
   - 课件新增 **Reference Counting vs Mark-and-Sweep 同屏动态 SVG 对比实验台**（4 步亲手剪断 `A→E` 看左侧 `rc=1` 泄漏 vs 右侧 Mark-and-Sweep 完美回收 `E↔F`）、大仓库比喻与 12/12 错题急救卡。
   - 漫画配备 5 关「道具实操 + 英文 5 选 1 微测 + 进度星章」互动阅读器。
2. **Lesson 0007 + 可互动漫画 `comics/lesson07-graph-interactive/index.html`**（6 页全彩 PNG）：
   - 课件新增 **T06 四大错题急救区**（树度数和 `2(n-1)` 滑块、二分图 `|U|×|V|`、4 步 **Dijkstra 负权翻车交互模拟器** `S→A(+2), S→B(+5), B→A(-4)`、Dijkstra 复杂度对比表）。
3. **Lesson 0009 & 0010 + 可互动漫画 `comics/lesson09-10-algo-hash-interactive/index.html`**（6 页全彩 PNG）：
   - `0010` 新增 **7 槽位可视化 Tombstone vs EMPTY 探测模拟器** 与 `α ≤ 1` 急救卡；`0009` 新增 **T07 算法范式 1 秒判定器 + 四大复杂度秒杀卡（含插入排序比较次数对比）**；重绘第 1 页漫画确保 100% 清晰中文无乱码。
4. **Lesson 0013 & 0006 + 可互动漫画 `comics/lesson13-calc-mt-interactive/index.html`**（6 页全彩 PNG）：
   - `0013` 新增 **主定理 3 步拔河交互台** + 微积分 6 题精准排雷卡；`0006` 新增 **负幂换元 / Tabular IBP 三列神表 / 矩阵秩三岔路口** 急救盒。
5. **Lesson 0001/0002/0003/0014/0015/0016 + 可互动漫画 `comics/math-wrongbook-interactive/index.html`**（6 页全彩 PNG）：
   - 全部按学习者最习惯的**标准 4 步贝叶斯**重构贝叶斯实战卡，并补齐互斥 vs 独立、期望线性性无视 `Cov`、连续 PDF `f(x)=2>1` 合法性、组合四坑、逻辑四姐妹/假话也是命题、累加法 `n(n+1)`。

## 下一步行动（考前 48 小时）
1. 先玩一遍 **GC（`lesson11-gc-interactive`）** 与 **图论（`lesson07-graph-interactive`）** 两套可互动漫画（共 10 分钟），顺手清掉 `question-bank/index.html` 中 T08 与 T06 的错题。
2. 再刷 **T07 & T05** 两套可互动漫画清零前两大错题重灾区，随后完成尚未开刷的 **T06 余下 14 题、T08 余下 9 题、T09–T10 共 47 题**。
