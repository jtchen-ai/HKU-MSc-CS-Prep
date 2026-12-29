---
page: 2
type: page
filename: 02-page-twos-complement-trick.png
aspect_ratio: "3:4"
style: "ohmsha (manga + warm)"
character_ref: "../characters/characters.png"
---

# Prompt: 02-page-twos-complement-trick.png — Two's Complement 2-Second Trick

Create a full-color 4-panel Japanese educational manga page in 3:4 vertical portrait aspect ratio (`ohmsha` manga guide style + `warm` tone), crisp black ink outlines, vibrant cel shading, clean white gutters, short punchy Simplified Chinese dialogue bubbles and razor-sharp binary digits.

## Character Reference Consistency
Match `characters/characters.png` strictly:
- **哆啦A梦 (Doraemon)**: Round sky-blue (#0095D9) robotic cat, white face & belly with 4D pocket, red nose, 3 whiskers per cheek, red collar with golden bell, white paws, no ears.
- **大雄 (Nobita)**: Slim boy with short black hair, round black-rimmed glasses, yellow polo shirt with white collar, navy shorts.

## Top Page Header Strip
Thin clean sky-blue manga header bar at the top:
`第 2 话：补码考场 2 秒速算魔法`

## 4-Panel Layout (Top-to-bottom, crisp white gutters)

### Panel 1 (Top wide horizontal panel, ~23% height)
- **Visual**: Behind a sweating Nobita looms a funny giant ticking exam stopwatch (`2秒?!`). Doraemon winks playfully and pulls a shiny cyan-and-gold **"比特翻转激光枪"** (Bit-Flip Laser Wand) from his 4D pocket with sparkles.
- **Speech Bubble (Nobita)**: `取反再 +1 好怕算错进位！`
- **Speech Bubble (Doraemon)**: `教你 2 秒速算绝招！`

### Panel 2 (Middle-Left panel, ~36% height, 48% width — Method 1 Card)
- **Visual**: Clean holographic card floating in warm light showing standard step-by-step tiles for **`-5`**:
  - Blue Header Pill: `方法 1：按位取反 +1`
  - Row 1: `+5 = 0000 0101`
  - Down arrow labeled `取反`
  - Row 2: `1111 1010`
  - Down arrow labeled `+1`
  - Row 3 (highlighted green box): `-5 = 1111 1011`

### Panel 3 (Middle-Right panel, ~36% height, 50% width — Method 2 Visual Metaphor)
- **Visual**: Doraemon zaps his Bit-Flip Laser Wand! A glowing golden lock-shield wraps around the rightmost `1` of `+13`, while a bright cyan laser beam flips all 7 tiles to the left in one instant zap!
  - Orange Header Pill: `方法 2：右留首个1，左全翻！`
  - Top tile strip (`+13`): `[0000 110]` (cyan glow) + `[1]` (golden shield lock)
  - Vertical lightning arrow `全翻` under left 7 bits, straight `保留` under rightmost `1`
  - Bottom tile strip (`-13`, highlighted warm-gold box): `[1111 001]` + `[1]` → **`-13 = 1111 0011`**

### Panel 4 (Bottom wide horizontal panel, ~27% height)
- **Visual**: Nobita triumphantly holding up his completed exam answer card with sparkling eyes and a huge proud grin while Doraemon gives a thumbs-up. Two neat circled answer badges float cleanly: `-5 = 1111 1011` and `-13 = 1111 0011`.
- **Speech Bubble (Nobita)**: `不用进位！-5 和 -13 一眼秒杀！`

## Quality & Text Guardrails
- CRITICAL BINARY ACCURACY — double-check every bit rendered:
  - `+5 = 0000 0101`, inverted `1111 1010`, `-5 = 1111 1011`
  - `+13 = 0000 1101`, `-13 = 1111 0011`
- Keep numbers big, monospaced, well-spaced, and 100% legible.
