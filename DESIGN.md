# Doodle Duel design system

Sketchbook look: ruled paper, ink-navy outlines, one hot-red accent, hard offset shadows. Every asset (icons, OG image, pages) must use these tokens.

## Colour
| Token | Light | Dark | Use |
|---|---|---|---|
| paper | `#fbf6ea` | `#1b2033` | page / tile background |
| grid | `#e9dfc6` | `#252c45` | ruled lines (1px every 28px) |
| ink | `#22304f` | `#eef0f8` | text, outlines, shadows |
| soft | `#566080` | `#9aa3c4` | secondary text |
| card | `#ffffff` | `#262d47` | cards, inputs |
| accent | `#c93a30` | `#d8493f` | brand, primary buttons |
| ok | `#2fb36b` | `#45cf86` | timer, points |
| warn | `#f5a524` | `#ffbb3d` | timer low |
| coffee | `#ffd84d` | | tip button only |

## Type
- Display: **Caveat Brush** (logo, headings, prompts)
- UI/body: **Nunito** 600/700/800

## Shape
- Outlines 3px ink; radius 12–14px (cards/buttons), pills 99px
- Hard shadow, no blur: `5px 5px 0 ink` (cards), `3px 3px 0 ink` (buttons); pressed = translate(2px,2px)
- Logo/headline: accent red with `3px 3px 0 ink` offset shadow

## Brand assets (`public/`)
- `favicon.svg`, `favicon.ico`, `favicon-16/32.png`: red Caveat Brush "D" with ink shadow on paper tile, ink border
- `apple-touch-icon.png` (180), `icon-192/512.png`, `icon-maskable-512.png` (full-bleed, 78% safe zone)
- `og-image.png` 1200x630: ruled paper, stacked title, sketchpad card with house doodle, timer bar, guess chip
- Regenerate with the same tokens; don't introduce new colours or fonts.
