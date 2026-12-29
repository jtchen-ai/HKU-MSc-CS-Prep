---
page: 5
type: page
filename: 05-page-avl-and-max-heap.png
aspect_ratio: "3:4"
style: "ohmsha (manga + warm)"
character_ref: "../characters/characters.png"
---

# Prompt: 05-page-avl-and-max-heap.png — AVL Tree & Max-Heap Indexing

Create a full-color 4-panel Japanese educational manga page in 3:4 vertical portrait aspect ratio (`ohmsha` manga guide style + `warm` tone), crisp black ink outlines, vibrant cel shading, clean white gutters, concise legible Simplified Chinese dialogue bubbles and crisp English CS keywords.

## Character Reference Consistency
Match `characters/characters.png` strictly:
- **哆啦A梦 (Doraemon)**: Round sky-blue (#0095D9) robotic cat, white face & belly with 4D pocket, red nose, 3 whiskers per cheek, red collar with golden bell, white paws, no ears.
- **大雄 (Nobita)**: Slim boy with short black hair, round black-rimmed glasses, yellow polo shirt with white collar, navy shorts.

## Top Page Header Strip
Thin clean sky-blue manga header bar at the top:
`第 5 话：AVL 平衡天平与大根堆双下标`

## 4-Panel Layout (Top-to-bottom, crisp white gutters)

### Panel 1 (Top wide horizontal panel, ~27% height — AVL Balance Metaphor)
- **Visual**: Doraemon proudly holds up a gleaming golden **AVL Balance Scale** supporting a tidy glowing binary tree whose left and right branches differ in height by at most 1; the scale's center dial needle sits cleanly in the green zone labeled `{-1, 0, 1}`.
- **Crisp Header Badge**: `AVL 树：|h(L) - h(R)| ≤ 1`
- **Speech Bubble (Doraemon)**: `高度差 ≤ 1，查/插/删最坏全保 O(log n)！`

### Panel 2 (Middle-Left panel, ~34% height, 44% width — Max-Heap Siren)
- **Visual**: A gleaming golden triangle pyramid of large coin-nodes (`90` at the top, `70` on left, `80` on right — Max-Heap) with a funny flashing red cartoon warning siren perched on top reading `0 还是 1?!`. Nobita looks dizzy with wavy lines.
- **Speech Bubble (Nobita)**: `大根堆公式怎么总差 1 呀？`

### Panel 3 (Middle-Right panel, ~34% height, 54% width — Dual Index Comparison Plates)
- **Visual**: Doraemon holds up two super-clean, color-coded glowing array strips stacked neatly with big monospaced formulas:
  - **Top Sky-Blue Card (`0-indexed` · 从 0 开头)**:
    - Mini boxes: `[0] [1] [2]`
    - Crisp formulas: `父 (i-1)//2` | `左 2i+1` | `右 2i+2`
  - **Bottom Warm-Orange Card (`1-indexed` · 从 1 开头)**:
    - Mini boxes: `[1] [2] [3]`
    - Crisp formulas: `父 i//2` | `左 2i` | `右 2i+1`

### Panel 4 (Bottom wide horizontal panel, ~25% height)
- **Visual**: Nobita grinning widely as he peers through a big cartoon magnifying glass straight at an array's starting index box `[0]` (with a bright checkmark), while Doraemon smiles approvingly.
- **Speech Bubble (Nobita)**: `先看下标从 0 还是 1 开始，绝不踩坑！`

## Quality & Text Guardrails
- CRITICAL FORMULA ACCURACY — verify every single character:
  - AVL: `|h(L) - h(R)| ≤ 1`, `{-1, 0, 1}`, `O(log n)`
  - `0-indexed`: `父 (i-1)//2`, `左 2i+1`, `右 2i+2`
  - `1-indexed`: `父 i//2`, `左 2i`, `右 2i+1`
- Large, crystal-clear, well-spaced characters with zero smudges or text collisions.
