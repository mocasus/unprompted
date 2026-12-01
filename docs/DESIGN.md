# DESIGN.md — /unprompted Interactive Studio

## 1. Aesthetic Point of View
- **Archetype**: Atelier — Warm Craft & Storefront (`atelier`) as default, live-switchable across all six WCAG-verified `/unprompted` archetypes (`atelier`, `ledger`, `press`, `instrument`, `nordic`, `brutalist`).
- **Surface Polarity**: Warm Alabaster Light (`90%` neutral surface/ink, `<= 10%` terracotta signal accent).

## 2. Color Tokens (90% Neutral / 10% Accent)
- `--bg-canvas`: `#f6f3ec`
- `--bg-surface`: `#fcfbf8`
- `--bg-subtle`: `#ebe6dc`
- `--fg-primary`: `#1c1917` (15.78:1 AAA on canvas)
- `--fg-secondary`: `#4f4943` (8.01:1 AAA on canvas)
- `--fg-muted`: `#5f5850` (6.32:1 AA on canvas)
- `--border-hairline`: `rgba(28, 25, 23, 0.14)`
- `--accent`: `#a83e1f` (6.02:1 AA with `--accent-fg`)
- `--accent-fg`: `#fcfbf8`

## 3. Typography & Optical Rules
- **Display Font**: `"Newsreader", Georgia, serif` — `line-height: 1.04`, `letter-spacing: -0.032em`, `text-wrap: balance`
- **Body / UI Font**: `"Plus Jakarta Sans", "Inter", system-ui, sans-serif` — `max-width: 62ch`, `text-wrap: pretty`
- **Monospace Font**: `"JetBrains Mono", ui-monospace, monospace` — `tabular-nums` on all scores, ratios, and tables

## 4. Spatial Grid & Geometry
- **Max Container**: `1240px` (`77.5rem`) with fluid gutters down to `320px` CSS width
- **Primary Layout Motif**: Asymmetric `7fr / 5fr` masthead above `1px` shared-hairline verification workbenches
- **Corner Radius Scale**: `4px` controls, `8px` panels (morphs to `0px` in `brutalist` mode)

## 5. Motion & Affordances
- **Curve & Timing**: Explicit compositor/color property transitions (`140ms–180ms`), `translateY(1px)` active press, `2px` offset `:focus-visible` ring, and `@media (prefers-reduced-motion: reduce)`

## 6. Anti-Patterns Specific to This Brand
- Zero default indigo/purple/pink neon gradients, rainbow clipped headings, or floating glow orbs.
- Zero decorative emojis, hand-drawn SVG blobs, tinted icon-box grids, or multi-hue candy ring gauges.
