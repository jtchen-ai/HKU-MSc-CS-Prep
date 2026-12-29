---
page: 1
type: page
filename: 01-page-twos-complement-intro.png
aspect_ratio: "3:4"
style: "ohmsha (manga + warm)"
character_ref: "../characters/characters.png"
---

# Prompt: 01-page-twos-complement-intro.png — Two's Complement Intro

Create a full-color 4-panel Japanese educational manga page in 3:4 vertical portrait aspect ratio (`ohmsha` manga guide style + `warm` tone), crisp black ink outlines, vibrant cel shading, clean white panel gutters, generous white speech bubbles with large legible bold Simplified Chinese text and crisp English terms.

## Character Reference Consistency
Match `characters/characters.png` strictly:
- **哆啦A梦 (Doraemon)**: Round sky-blue (#0095D9) robotic cat, white face & belly with 4D pocket, red nose, 3 whiskers per cheek, red collar with golden bell, white paws, no ears.
- **大雄 (Nobita)**: Slim boy with short black hair, round black-rimmed glasses, yellow polo shirt with white collar, navy shorts.

## Top Page Header Strip
Thin clean sky-blue manga header bar at the very top:
`第 1 话：神秘的 8 位时钟轮盘`

## 4-Panel Layout (Top-to-bottom, crisp white gutters)

### Panel 1 (Top wide horizontal panel, ~24% height)
- **Visual**: Cozy warm sunlit desk in Nobita's study room. Nobita slumps over an exam sheet with comical spiral panic eyes (`@_@`) and sweat drops; floating comic icons `+0?` and `-0?` swirl above his head.
- **Speech Bubble (Nobita)**: `为什么要用补码？-0 怎么算呀？`

### Panel 2 (Middle-Left panel, ~34% height, 46% width)
- **Visual**: Dramatic manga gadget reveal! Doraemon beams proudly as he pulls a glowing cyan-and-gold holographic circular ring device out of his 4D pocket with warm star sparkles and speed lines.
- **Gadget Name Banner (bold golden tag)**: `【8 位时钟轮盘】Two's Complement`
- **Speech Bubble (Doraemon)**: `把 8 位二进制绕成一个圆！`

### Panel 3 (Middle-Right panel, ~34% height, 52% width — Hero Visual Metaphor)
- **Visual**: Super-clean, large close-up diagram of the glowing **8-bit Clock Ring** floating against a soft cream-blue radial glow, with 4 bold, razor-sharp labels placed neatly around the ring:
  - Top (12 o'clock): `00000000 (0)`
  - Bottom-Right (5 o'clock): `01111111 (+127)`
  - Bottom-Left (7 o'clock, across a tiny red dashed seam): `10000000 (-128)`
  - Top-Left (11 o'clock, one tick left of 0): `11111111 (-1)`
  - EXACTLY TWO clear short directional arrows on the outside of the ring:
    - A short curved **blue clockwise arrow** on the top-right going right from `00000000 (0)` labeled `+1`
    - A short curved **red counter-clockwise arrow** on the top-left going left from `00000000 (0)` directly to `11111111 (-1)` labeled `-1`
  - Keep the interior of the ring clean and empty (NO extra inner arrows!).

### Panel 4 (Bottom wide horizontal panel, ~28% height)
- **Visual**: Left side: Nobita spinning the glowing ring with sparkling "原来如此！" epiphany eyes and warm golden starburst lines behind him, with the speech bubble tail pointing clearly to **Nobita**! Right side: Doraemon giving a pleased approving nod and thumbs-up.
- **Speech Bubble (pointing to Nobita)**: `0 倒退一步就是 -1 = 11111111！`
- **Bottom Summary Box (high-contrast crisp box)**: `8位补码范围 [-128, +127] · 只有一个 0 · 减法直接变加法！`

## Quality & Text Guardrails
- Verify exact binary digits: `00000000 (0)`, `01111111 (+127)`, `10000000 (-128)`, `11111111 (-1)`.
- Zero extra filler text; keep every label big, crisp, uncluttered, and legible.
