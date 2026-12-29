---
page: 4
type: page
slug: double-free
filename: 04-page-double-free.png
aspect_ratio: "3:4"
style: "ohmsha (japanese full-color educational manga + warm tone)"
character_reference: "characters/characters.png"
---

Create a full-color Japanese educational manga page (`ohmsha` style + `warm` tone), vertical 3:4 portrait aspect ratio, 4 clean panels with crisp black borders (2px) and white gutters, vibrant cel shading, left-to-right top-to-bottom reading order, NO watermark, short punchy legible text only.

[CHARACTER REFERENCE]
- 哆啦A梦 (Doraemon): round sky-blue robotic cat (#2B95E0), white face & belly, red nose, red collar, golden bell, white 4D pocket.
- 大雄 (Nobita): boy with short black hair, round black-rimmed glasses, yellow collared polo shirt with white collar (#F6C945), dark navy shorts.

[PAGE HEADER BAR (thin, neat at top edge)]
**第 4 关：2025.11.30 真题 · 动态内存三大坑之 Double Free**

[PANEL LAYOUT — 4 PANELS]

- **Panel 1 (Top wide, ~22% height)**:
  - Scene: Inside a cheerful **"堆内存大酒店 (Heap Hotel)"** lobby with numbered memory-room key hooks. Smug Nobita holds a room key tagged `p` at the reception desk, trying to hand it in TWICE with floating labels `delete p;` `delete p;`.
  - Speech bubble (Nobita): **「delete 两次，应该删得更干净吧？」**

- **Panel 2 (Upper-mid dramatic comedy, ~24% height)**:
  - Scene: Red alarm bells ring! Doraemon leaps dramatically across the counter waving a red warning flag, panic sweat drops flying, as the hotel key-manager console sparks and explodes in cartoon smoke with bold red impact text: **`Double Free! 堆崩溃 (Undefined Behavior)!`**
  - Speech bubble (Doraemon): **「住手！退房钥匙还两次会炸毁堆内存！」**

- **Panel 3 (Mid-large 3-card comparison, ~36% height)**:
  - Scene: Three clean side-by-side illustrated mini-cards titled **「动态内存三大坑」**:
    - Left Card (amber): A guest walking away pocketing the key — Title: **`Memory Leak`** / Caption: **`忘 delete · 占房浪费`**
    - Center Card (orange): A guest poking an already-reassigned room door with an old key — Title: **`Dangling Pointer`** / Caption: **`退房后还用旧指针`**
    - Right Card (highlighted bright red with warning star): Key exploding on desk — Title: **`Double Free ★`** / Caption: **`重复 delete · 堆损坏崩溃`**

- **Panel 4 (Bottom wide, ~18% height)**:
  - Scene: Safe resolution! Doraemon hands Nobita a cool futuristic stamp labeled **`p = nullptr;`**. Nobita cheerfully stamps the returned key so it glows safely locked out.
  - Speech bubble (Nobita): **「懂了！退完房立刻置空 nullptr！」**

[CONSISTENCY & TEXT RULES]
- Crisp, cleanly spelled Chinese and exact C++ terms (`delete p;`, `Double Free`, `Undefined Behavior`, `Memory Leak`, `Dangling Pointer`, `p = nullptr;`).
- Dynamic anime expressions, zero cluttered fine print.
