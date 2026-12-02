# DESIGN.md — /unprompted Interactive Showcase

## 1. Aesthetic Point of View
- **Archetype**: Editorial Showcase & Multi-Archetype Studio (`atelier`, `ledger`, `press`, `instrument`, `nordic`, `brutalist`).
- **Surface Polarity**: Atmospheric twilight hero paired with crisp gallery-paper light sections (`#fafafa`) and obsidian studio workbenches (`90%` neutral surface/ink, `<= 10%` terracotta signal accent).

## 2. Color Tokens (90% Neutral / 10% Accent)
- `--bg-canvas`: `#fafafa`
- `--bg-surface`: `#ffffff`
- `--bg-subtle`: `#f2f1ed`
- `--fg-primary`: `#111113` (17.92:1 AAA on canvas)
- `--fg-secondary`: `#48484f` (8.77:1 AAA on canvas)
- `--fg-muted`: `#5c5c66` (6.36:1 AA on canvas)
- `--border-hairline`: `rgba(17, 17, 19, 0.10)`
- `--accent`: `#a83e1f` (6.02:1 AA with `--accent-fg`)
- `--accent-fg`: `#fcfbf8`

## 3. Typography & Optical Rules
- **Display Font**: `"Plus Jakarta Sans", "Inter", system-ui, sans-serif` — `line-height: 1.02`, `letter-spacing: -0.038em`, `text-wrap: balance`
- **Body / UI Font**: `"Inter", system-ui, sans-serif` — `max-width: 62ch`, `text-wrap: pretty`
- **Monospace Font**: `"JetBrains Mono", ui-monospace, monospace` — `tabular-nums` on all scores, ratios, and command bars

## 4. Spatial Grid & Geometry
- **Max Container**: `1200px` (`75rem`) with fluid gutters down to `320px` CSS width
- **Primary Layout Motif**: Full-bleed atmospheric masthead above alternating light showcase galleries and dark verification workbenches
- **Corner Radius Scale**: `999px` floating segmented docks, `16px`–`22px` showcase frames (morphs dynamically per archetype inside live preview)

## 5. Motion & Affordances
- **Curve & Timing**: Explicit compositor/color property transitions (`150ms–220ms`), `translateY(1px)` active press, `2px` offset `:focus-visible` ring, and `@media (prefers-reduced-motion: reduce)`

## 6. Anti-Patterns Specific to This Brand
- Zero default indigo/purple/pink neon gradients, rainbow clipped headings, or floating glow orbs outside intentional `"Before"` slop specimens.
- Zero decorative emojis, hand-drawn SVG blobs, tinted icon-box grids, or multi-hue candy ring gauges.
