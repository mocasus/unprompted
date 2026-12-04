<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://github.com/mocasus/unprompted/raw/main/assets/banner-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="https://github.com/mocasus/unprompted/raw/main/assets/banner-light.png">
    <img src="https://github.com/mocasus/unprompted/raw/main/assets/banner-light.png" alt="/unprompted" width="100%" />
  </picture>
</p>

<div align="center">

# Art-Directed Web Design & Anti-Slop Suite for AI Agents

<code>npx github:mocasus/unprompted</code>

[Live Studio](https://mocasus.github.io/unprompted/) · [What is /unprompted?](#what-is-unprompted) · [Before & After](#before-and-after) · [X-Ray Anatomy](#x-ray-anatomy) · [7 Archetypes](#seven-built-in-design-archetypes) · [CLI & MCP Gates](#automated-cli-ci--mcp-gates) · [Install](#install) · [Guide](GUIDE.md) · [Bahasa Indonesia](README.id.md)

[![Stars](https://img.shields.io/github/stars/mocasus/unprompted?style=flat-square&color=1C1917&label=stars)](https://github.com/mocasus/unprompted/stargazers)
[![Live Studio](https://img.shields.io/badge/studio-live_playground-A83E1F?style=flat-square)](https://mocasus.github.io/unprompted/)
[![Release](https://img.shields.io/github/v/release/mocasus/unprompted?style=flat-square&color=1C1917&label=release)](https://github.com/mocasus/unprompted/releases)
[![CI](https://img.shields.io/github/actions/workflow/status/mocasus/unprompted/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/mocasus/unprompted/actions/workflows/ci.yml)
[![Node.js](https://img.shields.io/badge/Node.js-20%2B-14533D?style=flat-square&logo=nodedotjs&logoColor=white)](package.json)
[![AgentSkills](https://img.shields.io/badge/spec-agentskills.io-1C1917?style=flat-square)](https://agentskills.io)
[![Zero Dependencies](https://img.shields.io/badge/dependencies-0-1D4ED8?style=flat-square)](package.json)
[![MIT license](https://img.shields.io/badge/license-MIT-57534E?style=flat-square)](LICENSE)

</div>

---

## What is `/unprompted`?

Left unguided, almost every AI coding agent converges on the same statistical average: indigo-to-pink neon gradients, glowing blur orbs, four-point sparkle badges, three identical `rounded-2xl` shadow cards, low-contrast grey forms, clipped mobile tables, and comments that narrate every line of code.

**`/unprompted` is both a ruthless anti-slop filter and an active art-directed web design engine for AI coding agents.** It unites three layers that keep AI output unmistakably human-directed:

1. **67 Direction Checks (7 Progressive Skills)** — Strips out first-generation neon SaaS templates and second-generation LLM clichés across UI, copywriting, accessibility, mobile reflow, SVGs/charts, and source code, closing substantive turns with a mandatory `UNPROMPTED DIRECTION REPORT`.
2. **Flexible Visual Direction (`DESIGN.md` + 7 Archetypes + Tailwind v4 / shadcn Exporters)** — Bring your own project `DESIGN.md`, extract one from an existing webpage, or scaffold any of **seven WCAG-verified industry archetypes** (`atelier`, `ledger`, `press`, `instrument`, `nordic`, `brutalist`, `glass`) directly into CSS custom properties, **Tailwind CSS v4 `@theme`**, or **shadcn/ui** theme tokens.
3. **Deterministic Verification & Auto-Fix Gates** — Zero-dependency Node.js tools (`slop-audit` 25 automated + 42 evidence checks, deterministic `unprompted fix` auto-fixer, hue-preserving WCAG 2.2 `contrast-check` solver, Git pre-commit hook, composite GitHub Action, and a 5-tool Stdio MCP server).

---

## Before and after

Every pair below runs the exact same prompt twice—once without guidance, and once with `/unprompted` active. Explore all states interactively in the **[Live Showcase](https://mocasus.github.io/unprompted/)**.

### UI

With `unprompted-ui` + `unprompted-direction`.

| **Before: without `/unprompted`** | **After: `/unprompted` + `DESIGN.md`** |
|:--|:--|
| <a href="assets/compare/ui/without.webp"><img src="assets/compare/ui/without.webp" alt="Before: unguided AI hero with purple-to-pink neon gradient text, glowing orbs, fake 0.0001ms terminal benchmarks, and three identical stat cards" width="100%"></a> | <a href="assets/compare/ui/with-all.webp"><img src="assets/compare/ui/with-all.webp" alt="After: twilight mountain oil-painting hero, crisp optical sans display type, calm frosted command bar, and honest subtitle" width="100%"></a> |
| Unguided LLM output: dark slate soup, purple-to-pink neon gradients, floating glow blobs, fake `0.0001ms` terminal claims, and three identical stat cards. | Slop cleared by `/unprompted`; twilight oil-painting atmosphere, optical display type, and calm frosted command bar supplied by `DESIGN.md`. |

The two intermediate states show why filtering and visual direction each need the other:

| **Partial: filter alone (no `DESIGN.md` or archetype)** | **Partial: `DESIGN.md` alone (no filter)** |
|:--|:--|
| <a href="assets/compare/ui/filter-only.webp"><img src="assets/compare/ui/filter-only.webp" alt="Partial: unprompted filter without DESIGN.md, clean neutral dark baseline marked DRAFT NO DESIGN.MD with honest copy and command bar" width="100%"></a> | <a href="assets/compare/ui/direction-only.webp"><img src="assets/compare/ui/direction-only.webp" alt="Partial: DESIGN.md twilight oil painting and typography applied without unprompted filter, still leaking Supercharge slogans and 10,000% ROI boxes" width="100%"></a> |
| Every cliché, glow orb, and fake benchmark is stripped out, leaving a calm neutral baseline (`DRAFT · NO DESIGN.MD`). | The twilight artwork and typography are present, yet without the filter the agent still pastes *Supercharge* slogans and `10,000% ROI` boxes on top. |

### Copywriting

With `unprompted-copywriting`. Prompt: *Write a Discord release post announcing v2.1 of our open-source Postgres backup CLI (`pgvault`)*.

<a href="assets/compare/copywriting/before-after.webp"><img src="assets/compare/copywriting/before-after.webp" alt="Before: release post packed with sirens, rockets, 'isn't just a minor patch' antithesis, and unmeasured [X]% claims; After: direct pgvault 2.1 release note citing zstd dictionary reuse across WAL archives and S3 503 SlowDown retries" width="100%"></a>

### Accessibility

With `unprompted-a11y`. Workspace sign-in card audited against WCAG 2.2 AA contrast, explicit `<label>` pairing, visible error messaging, and `:focus-visible` rings:

<a href="assets/compare/a11y/before-after.webp"><img src="assets/compare/a11y/before-after.webp" alt="Before: washed-out low-contrast labels, color-only red border without error text, and missing focus indicator; After: high-contrast typography, concentric 2px focus-visible ring, explicit password error copy, and underlined links" width="100%"></a>

### Mobile layout & data-viz restraint

With `unprompted-mobile` + `S-08`. Monthly infrastructure spend view (`Kestrel`) on a narrow mobile viewport:

<a href="assets/compare/mobile/before-after.webp"><img src="assets/compare/mobile/before-after.webp" alt="Before: clipped desktop heading, cramped multi-color KPI pills, and horizontally overflowing 4-column desktop table; After: fluid $14,800.00 spend header, monochrome luminance progress bar, stacked service ledger, and full-width 48px export button" width="100%"></a>

### Source code

With `unprompted-code`. Segment upload retry helper (`flush.ts`):

<a href="assets/compare/code/before-after.webp"><img src="assets/compare/code/before-after.webp" alt="Before: ASCII section banners, emoji console logs, and comments narrating every line of syntax; After: clean flushSegment function retaining only a concise why-comment explaining S3 503 SlowDown prefix throttling" width="100%"></a>

---

## X-Ray Anatomy

Pin-by-pin breakdown of how `slop-audit` scores a raw LLM SaaS screen (`14/100 · FAIL`) versus an art-directed `ledger` screen (`100/100 · PASS`):

<a href="assets/showcase/xray-anatomy.webp">
  <img src="assets/showcase/xray-anatomy.webp" alt="X-Ray Anatomy comparing raw prompted AI output (14/100 FAIL) with an unprompted ledger-archetype B2B treasury app (100/100 PASS)" width="100%" />
</a>

---

## Seven Built-In Design Archetypes

Don't have a custom `DESIGN.md` yet? Preview all seven live in the **[Interactive Studio](https://mocasus.github.io/unprompted/)**, name one in your prompt, or scaffold its `DESIGN.md` + `tokens.css` in one command:

```bash
npx github:mocasus/unprompted init-design --archetype atelier --with-tokens
# Export directly as Tailwind CSS v4 @theme or shadcn/ui CSS variables:
npx github:mocasus/unprompted init-design --archetype ledger --format tailwind
npx github:mocasus/unprompted init-design --archetype press --format shadcn
```

<a href="assets/showcase/multi-brand-worlds.webp">
  <img src="assets/showcase/multi-brand-worlds.webp" alt="Three distinct industry websites powered by unprompted: Kaldera Roasters (atelier storefront), kestrel-ctl (instrument devtools), and Meridian Review (press editorial monograph)" width="100%" />
</a>

| Archetype | Palette & Polarity | Typography & Structural Motif | Built For |
| :--- | :--- | :--- | :--- |
| **`atelier`** | Warm Alabaster `#F6F3EC` · Espresso `#1C1917` · Terracotta `#A83E1F` | Editorial Serif + Humanist Sans · Tactile photography & provenance rows | E-commerce, D2C storefronts, studios, hospitality |
| **`ledger`** | Mineral Paper `#F5F7F6` · Pine Ink `#0F1915` · Forest `#14533D` | Tight Grotesque + Tabular Mono · KPI headers & hairlined settlement tables | Fintech, B2B SaaS, billing, operational analytics |
| **`press`** | Newsprint Cream `#FAF7F2` · Charcoal `#161615` · Crimson `#9F1239` | High-contrast Display Serif + 62ch Prose · Masthead rules & citation rails | Technical blogs, AI/research labs, documentation, media |
| **`instrument`** | Matte Carbon `#101012` · Titanium `#F4F4F5` · Amber `#F59E0B` | Geometric Sans + Monospace · Split panes & monochrome telemetry bars | DevTools, CLIs, observability, creative hardware UIs |
| **`nordic`** | Limestone `#F4F5F7` · Slate `#11141A` · Cobalt `#1D4ED8` | Clean Sans + Generous Negative Space · Single focal workspace canvas | Productivity apps, scheduling, health, team tools |
| **`brutalist`** | Stark Chalk `#F2F2EF` · Pure Ink `#111111` · Orange `#C2410C` | Heavy Grotesque + Exposed `1px` Grid · `0px` sharp corners, zero shadows | Design engineering studios, architecture, launches |
| **`glass`** | Smoked Glass `#0B0F17` · Frosted Surface `#131926` · Sky `#7DD3FC` | Outfit Display + Inter Sans · Translucent panes with 1px specular rims, max 2 blur layers | Spatial apps, creative media, AI overlays |

---

## Install

`unprompted.` ships across standard skill directories, native agent plugin marketplaces, GitHub Actions, and MCP registries. Full update and removal instructions live in [GUIDE.md](GUIDE.md).

### Interactive installer or `skills.sh` (recommended)

Auto-detects installed agents across 19 environments, asks whether to install per-project or globally, lets you pick all seven skills or a subset, and saves your session mode:

```bash
npx github:mocasus/unprompted

# Or via the open skills.sh directory:
npx skills add mocasus/unprompted
```

### Native plugin & extension doors

| Agent / Platform | Native Install Command |
| :--- | :--- |
| **Google Antigravity** | `agy plugin install https://github.com/mocasus/unprompted` |
| **Gemini CLI** | `gemini extensions install https://github.com/mocasus/unprompted` |
| **Claude Code** | `/plugin marketplace add https://github.com/mocasus/unprompted` then `/plugin install unprompted@unprompted` |
| **OpenAI Codex** | `codex plugin marketplace add mocasus/unprompted && codex plugin add unprompted@unprompted` |
| **Cursor** | `agent plugin marketplace add https://github.com/mocasus/unprompted` |
| **Hermes Agent** | `npx github:mocasus/unprompted --global --agents hermes` |
| **OpenClaw** | `npx github:mocasus/unprompted --global --agents openclaw` |
| **Cline CLI** | `cline plugin install https://github.com/mocasus/unprompted.git` |
| **Kimi / Oh My Pi** | `/plugins install https://github.com/mocasus/unprompted` · `omp plugin marketplace add mocasus/unprompted` |
| **Qoder / Qwen / Copilot / Windsurf / Kiro / Trae** | `npx github:mocasus/unprompted --target . --agents qoder,qwen,copilot,windsurf,kiro,trae` |
| **Single Web-Chat File** | `curl -fsSL -o unprompted.md https://raw.githubusercontent.com/mocasus/unprompted/main/unprompted.md` |

---

## Skills & Usage Modes

| Skill | Responsibility |
| :--- | :--- |
| `unprompted` | Core 67 checks (`D-01`–`E-11`), status + evidence gate, `during`/`after` modes, and waivers |
| `unprompted-direction` | Seven built-in industry archetypes, `DESIGN.md` validation, and reference token extraction |
| `unprompted-ui` | Spatial composition, surface contrast, typography scale, SVG/chart restraint, Core Web Vitals |
| `unprompted-copywriting` | Mechanism-first headlines, specific CTAs, honest metrics, anti-LLM sentence rhythm |
| `unprompted-a11y` | WCAG 2.2 contrast solver, `:focus-visible` rings, keyboard order, explicit form labels & errors |
| `unprompted-mobile` | `320px+` fluid reflow, `44px` touch targets, table-to-ledger adaptation, zero horizontal clip |
| `unprompted-code` | Removes ASCII banner comments, line-by-line narration, emoji console logs, and dead wrappers |

- **`during` mode**: Guides work while it is built and closes substantive responses with the `UNPROMPTED DIRECTION REPORT`.
- **`after` mode**: Audits existing code first (`[D-xx] file:line`), waits for your approval, then applies fixes. Save your default with `npx github:mocasus/unprompted --mode during`.

---

## Automated CLI, CI & MCP Gates

Every verifier runs offline on stock Node.js `>= 20` with **zero npm dependencies**:

```bash
# 1. 25 automated + 42 evidence Direction Protocol checks + Deterministic Auto-Fixer:
npx github:mocasus/unprompted audit ./src --strict
npx github:mocasus/unprompted fix ./src --dry-run
npx github:mocasus/unprompted fix ./src
npx github:mocasus/unprompted audit ./src --gate

# 2. Archetype Scaffolder (CSS / Tailwind v4 / shadcn), Validator & Extractor:
npx github:mocasus/unprompted init-design --archetype ledger --format shadcn
npx github:mocasus/unprompted validate-design ./DESIGN.md
npx github:mocasus/unprompted extract-design ./reference.html

# 3. WCAG 2.2 Contrast Checker + Hue-Preserving Accessible Hex Auto-Solver:
npx github:mocasus/unprompted contrast --fg "#8e96a4" --bg "#f6f3ec"

# 4. Git Pre-Commit Gate, Self-Update & Workspace Diagnostics:
npx github:mocasus/unprompted init-hook
npx github:mocasus/unprompted --update
npx github:mocasus/unprompted doctor
```

### GitHub Action (`action.yml`) & 5-Tool Stdio MCP Server

```yaml
- uses: mocasus/unprompted@v3.2.0
  with:
    path: ./src
    strict: "true"
```

```json
{
  "mcpServers": {
    "unprompted": {
      "command": "npx",
      "args": ["--yes", "github:mocasus/unprompted", "mcp"]
    }
  }
}
```

---

## Prior art & credits

[anti-slop](https://github.com/miqdadbadjuber/anti-slop) by [@miqdadbadjuber](https://github.com/miqdadbadjuber) came first. Its anti-slop framing, the filter + `DESIGN.md` direction, and parts of the information architecture here were inspired by that work. The implementation, archetypes, MCP server, and exporters in this repo are original; the credit for the framing belongs to Miqdad.

If any other part needs attribution, open an issue or comment and I'll correct it.

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=mocasus/unprompted&type=Date)](https://star-history.com/#mocasus/unprompted&Date)

## Contributing & License

Open an [issue](https://github.com/mocasus/unprompted/issues) or see [CONTRIBUTING.md](CONTRIBUTING.md), [ROADMAP.md](ROADMAP.md), and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md). Licensed under **[MIT](LICENSE)** © [mocasus](https://github.com/mocasus).
