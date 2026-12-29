---
page: 4
type: page
filename: 04-page-bfs-queue-linked-list.png
aspect_ratio: "3:4"
style: "ohmsha (manga + warm)"
character_ref: "../characters/characters.png"
---

# Prompt: 04-page-bfs-queue-linked-list.png — BFS Queue vs DFS Stack & Linked List

Create a full-color 4-panel Japanese educational manga page in 3:4 vertical portrait aspect ratio (`ohmsha` manga guide style + `warm` tone), crisp black ink outlines, vibrant cel shading, clean white gutters, short punchy Simplified Chinese dialogue bubbles and crisp English CS keywords.

## Character Reference Consistency
Match `characters/characters.png` strictly:
- **哆啦A梦 (Doraemon)**: Round sky-blue (#0095D9) robotic cat, white face & belly with 4D pocket, red nose, 3 whiskers per cheek, red collar with golden bell, white paws, no ears.
- **大雄 (Nobita)**: Slim boy with short black hair, round black-rimmed glasses, yellow polo shirt with white collar, navy shorts.

## Top Page Header Strip
Thin clean sky-blue manga header bar at the top:
`第 4 话：铜锣烧队列与单链表小火车`

## 4-Panel Layout (Top-to-bottom, crisp white gutters)

### Panel 1 (Top-Left panel, ~31% height, 48% width — BFS Metaphor)
- **Visual**: Warm sunny bakery street! Doraemon and 3 cute tiny robots stand in a neat straight line outside a cozy Dorayaki shop (`铜锣烧铺`), stepping forward along a glowing blue floor arrow `入队 → 出队`.
- **Top Corner Tag (blue)**: `BFS = Queue (FIFO)`
- **Speech Bubble (Doraemon)**: `排队买铜锣烧，先进先出！`

### Panel 2 (Top-Right panel, ~31% height, 50% width — DFS Metaphor)
- **Visual**: Nobita wearing a cute yellow explorer helmet inside a glowing branching puzzle maze, carefully stacking glowing numbered plates vertically into a tall pile with an up/down arrow `后进先出`.
- **Top Corner Tag (orange)**: `DFS = Stack (LIFO)`
- **Speech Bubble (Nobita)**: `钻迷宫叠盘子，后进先出！`

### Panel 3 (Middle wide horizontal panel, ~28% height — Singly Linked List Random Access)
- **Visual**: A whimsical toy train of connected single-direction boxcars labeled `Head → 1 → 2 → ... → k` linked by glowing right-pointing arrow couplers. Nobita jogs tiredly along the track from `Head` counting cars one by one!
- **Speech Bubble (Nobita)**: `找第 k 节只能从头数！`
- **Bold Red Stamp Badge**: `随机访问最慢：O(n)`

### Panel 4 (Bottom wide horizontal panel, ~27% height — Singly Linked List Insert/Delete)
- **Visual**: Doraemon smiling brightly with a shiny wrench, smoothly unhooking one glowing coupler between two boxcars and snapping a bright new yellow car right in! Nobita cheers with an "Aha!" sparkle.
- **Speech Bubble (Doraemon)**: `已知前驱换挂钩，插删只需一步！`
- **Bold Green Stamp Badge**: `已知前驱插删：O(1)`

## Quality & Text Guardrails
- Keep every technical term exact and bold: `BFS`, `Queue (FIFO)`, `DFS`, `Stack (LIFO)`, `Head`, `O(n)`, `O(1)`.
- Expressive action-filled visuals (no talking heads), crisp uncluttered labels.
