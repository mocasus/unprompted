---
name: unprompted
version: 1.0.0
license: MIT
description: >-
  Design and build distinctive, human-crafted websites and web UIs free of AI
  clichés ("AI slop"). Activate whenever creating, styling, refactoring, or
  reviewing landing pages, dashboards, web apps, CSS/Tailwind themes, or UI
  components.
compatibility: [windows, macos, linux]
metadata:
  author: mocasus
  category: design
  repository: https://github.com/mocasus/unprompted
  openclaw:
    emoji: "✒️"
    requiredBins: ["node"]
---

# Unprompted — Anti-Slop Web Design Skill

Most AI-generated interfaces announce themselves within half a second: indigo-to-purple neon gradients, glowing hero blobs, centered sparkle pill badges, three identical `rounded-2xl` icon cards, uncalibrated `Inter`, and hollow SaaS slogans (*"Supercharge your workflow"*).

Your job is to ship web interfaces that look **unprompted**—as if art-directed and engineered by a seasoned human product designer and typographer.

---

## Mandatory 5-Phase Craft Protocol

Execute these phases in order whenever building or redesigning a web interface:

### Phase 1: Commit to a Point of View (Before Writing Markup)
Never jump straight into HTML/JSX/Tailwind classes. Explicitly establish four decisions first:
1. **Domain Sensibility**: What physical or editorial world belongs to this product? (e.g., *Swiss architectural monograph*, *warm literary journal*, *industrial precision instrument*, *high-density financial terminal*—never *"modern AI SaaS"*).
2. **Surface Polarity**: Choose **Tinted Paper Light** (warm alabaster, stone, or bone—never clinical `#ffffff` with `#000000` glare) or **Architectural Dark** (obsidian, warm charcoal, or mineral ink—never muddy `#0f172a` slate soup).
3. **Chromatic Restraint**: Commit to **one** tinted neutral family (`90%` of the viewport) and **one** deliberate high-contrast accent (`<= 10%` of the viewport).
4. **Focal Anchor**: Decide the single visual anchor above the fold (an interactive live tool preview, an editorial typographic statement, a dense specification artifact, or a cropped photographic frame—never floating decorative blur orbs).

### Phase 2: Enforce the Anti-Slop Ban List
Read [references/manifesto-and-banned-patterns.md](references/manifesto-and-banned-patterns.md) when planning layouts, styling surfaces, or writing copy. Treat every banned pattern in that reference as a hard build failure:
- Zero indigo/violet/purple/pink default AI gradients or rainbow gradient headings.
- Zero `[✨ Pill Badge] + [Centered H1] + [2 Centered Buttons] + [3 Equal Icon Cards]` hero templates.
- Zero "card prisons" (wrapping every metric, paragraph, or feature in `rounded-2xl shadow-lg p-6` boxes).
- Zero `transition-all` or rubbery `hover:scale-105` card bounce.
- Zero AI marketing buzzwords (*"Supercharge"*, *"Unlock the power"*, *"Seamlessly"*, *"Revolutionize"*, *"Elevate"*, *"Next-generation"*) or emoji bullet lists (`🚀`, `⚡`, `🔒`, `🔥`).

### Phase 3: Lock Semantic Tokens & Optical Typography First
Consult [references/typography-and-color-tokens.md](references/typography-and-color-tokens.md) and adapt [assets/tokens.css](assets/tokens.css) before writing component styles:
- **Font Pairing**: Pair two contrasting, purposeful voices (e.g., *Display Serif + Neo-Grotesque*, *Grotesque + Technical Monospace*, or *Humanist Sans + Editorial Serif*). Never rely on unstyled system `Inter`/`Roboto` at uniform weights.
- **Optical Sizing**:
  - Display headings (`>= 2.25rem`): apply negative tracking (`-0.025em` to `-0.04em`) and tight leading (`1.0` to `1.12`).
  - Eyebrows / labels (`0.75rem`): uppercase, monospace or medium sans, positive tracking (`0.06em` to `0.1em`), **no emojis**.
  - Body copy: cap reading width strictly at `60ch–68ch` (`max-w-prose`) with comfortable leading (`1.55` to `1.68`).
  - Numeric UI (prices, counters, tables, timestamps): always apply `font-variant-numeric: tabular-nums` (`tabular-nums`).
- **Surface Hierarchy**: Prefer `1px` hairline borders (`color-mix(in oklch, var(--fg-primary) 12%, transparent)`) and subtle tonal steps over heavy drop shadows. When nesting rounded corners, compute concentric radii: `R_outer = R_inner + padding`.

### Phase 4: Compose with Spatial Rhythm & Tactile Restraint
Consult [references/layouts-and-microinteractions.md](references/layouts-and-microinteractions.md) and [assets/reference-patterns.html](assets/reference-patterns.html) for structural alternatives to generic component blocks:
- **Break Symmetry Intentionally**: Use `7fr / 5fr` or `8fr / 4fr` asymmetric splits, sticky left-rail section headers paired with scrolling right-column content, and edge-anchored product frames.
- **Replace Card Grids with Editorial Structures**: Use shared-hairline architectural grids (`gap: 1px` on a border-colored container) or numbered specification ledgers instead of floating cards.
- **Purposeful Motion**: Animate only `transform`, `opacity`, `background-color`, or `border-color` using crisp deceleration curves (`cubic-bezier(0.22, 1, 0.36, 1)`), keep hover/press feedback `<= 220ms`, add tactile `translateY(1px)` active press states on buttons, and always guard animations with `@media (prefers-reduced-motion: reduce)`.

### Phase 5: Run Automated Verification (`slop-audit.mjs`)
Before finishing any UI task, run the bundled zero-dependency linter against the files or folders you created/modified:

```bash
node <path-to-skill>/scripts/slop-audit.mjs <target-path>
```

- Use `--strict` when aiming for zero warnings, or `--json` for structured diagnostics.
- Fix **every** `ERROR` (and resolve or justify any `WARN`) until the target achieves **Grade A (`>= 90/100`)**.

---

## Reference Index (Progressive Disclosure)
Load only the reference file needed for your current step:
- [references/manifesto-and-banned-patterns.md](references/manifesto-and-banned-patterns.md) — Complete catalogue of visual, structural, typographic, motion, and copywriting AI clichés + exact human-crafted replacements.
- [references/typography-and-color-tokens.md](references/typography-and-color-tokens.md) — Tinted OKLCH/Hex palettes, curated font pairings, fluid `clamp()` scales, concentric radius math, and contrast discipline.
- [references/layouts-and-microinteractions.md](references/layouts-and-microinteractions.md) — Copyable architectural patterns (asymmetric heroes, hairline matrices, editorial index rows, tactile controls, motion curves).
- [assets/tokens.css](assets/tokens.css) — Production-ready CSS custom properties stylesheet (light + dark mode).
- [assets/reference-patterns.html](assets/reference-patterns.html) — Self-contained reference implementation scoring `100/100` on `slop-audit.mjs`.
