# Storyboard: 大雄的图论迷宫大冒险：树、二分图与 Dijkstra 陷阱

## Cover
- **File:** `00-cover.png`
- **Description:** 大雄与哆啦A梦站在一座巨大的「图论迷宫」门前。门上写着大字《大雄的图论迷宫大冒险：树、二分图与 Dijkstra 陷阱》。两人表情充满斗志，准备迎战考试。

## Page 1: 树的边数与度数总和
- **File:** `01-page-tree-degree-sum.png`
- **Description:** 握手定理 × 树。大雄看到 `n` 个小朋友（胖虎、小夫等）手拉手不围圈。哆啦A梦解说：必有 `n-1` 条绳子，两端握手总次数 = `2(n-1)`！大雄恍然大悟。

## Page 2: 二分图联谊舞会
- **File:** `02-page-bipartite-party.png`
- **Description:** 二分图联谊舞会。红队 `|U|=5` 人与蓝队 `|V|=6` 人。哆啦A梦画线说明只和对面握手，队内不握手。胖虎想和同队小夫握手被大雄阻止，最多 `5×6=30` 条边！大雄秒懂，不会用 `C(n,2)`。

## Page 3: Dijkstra 负权翻车陷阱
- **File:** `03-page-dijkstra-negative-trap.png`
- **Description:** Dijkstra 负权翻车现场！大雄走 `S→A (+2)` 提前盖章打卡锁死。结果哆啦A梦绕路 `S→B (+5)→A (-4)`，用「时光回血卡」总计才 1！大雄后悔莫及，明白贪心一旦盖章就不回头的死穴。

## Page 4: 复杂度拼装器
- **File:** `04-page-dijkstra-complexity.png`
- **Description:** 哆啦A梦用神奇道具「复杂度拼装器」拆解 `O((V+E) log V)`。画面展示邻接表查边 + 二叉最小堆弹窗（`V` 次出堆 + `E` 次松弛，每次 `log V`）。大雄顺带懂了数组 `O(V²)`。

## Page 5: 考场必杀速查卡
- **File:** `05-page-graph-boss.png`
- **Description:** 图论考场 1 秒铁律总卡。四大陷阱：树 `2n-2` / 二分图 `|U||V|` / Dijkstra 贪心锁定 + `O((V+E)logV)` / Kahn & DFS Back-Edge 判环。大雄拿到满分考卷，激动流泪。
