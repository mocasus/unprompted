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

[Live Studio](https://mocasus.github.io/unprompted/) · [What is /unprompted?](#what-is-unprompted) · [Before & After](#before-and-after) · [X-Ray Anatomy](#x-ray-anatomy) · [6 Archetypes](#six-built-in-design-archetypes) · [CLI & MCP Gates](#automated-cli-ci--mcp-gates) · [Install](#install) · [Guide](GUIDE.md) · [Bahasa Indonesia](README.id.md)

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

1. **40 Anti-Slop Craft Rules (7 Progressive Skills)** — Strips out first-generation neon SaaS templates and second-generation LLM clichés across UI, copywriting, accessibility, mobile reflow, SVGs/charts, and source code, closing substantive turns with a mandatory `UNPROMPTED DELIVERY GATE`.
2. **Flexible Visual Direction (`DESIGN.md` + 6 Archetypes + Tailwind v4 / shadcn Exporters)** — Bring your own project `DESIGN.md`, extract one from an existing webpage, or scaffold any of **six WCAG-verified industry archetypes** (`atelier`, `ledger`, `press`, `instrument`, `nordic`, `brutalist`) directly into CSS custom properties, **Tailwind CSS v4 `@theme`**, or **shadcn/ui** theme tokens.
3. **Deterministic Verification & Auto-Fix Gates** — Zero-dependency Node.js tools (`slop-audit` 25-rule scanner, deterministic `unprompted fix` auto-fixer, hue-preserving WCAG 2.2 `contrast-check` solver, Git pre-commit hook, composite GitHub Action, and a 5-tool Stdio MCP server).

---

## Before and after

Every pair below runs the exact same product brief twice—with **live 24fps motion captures** on UI, buttons, keyboard focus, and mobile touch so you can see both static surface hierarchy and real interaction physics.

### UI (live 24fps interaction)

With `unprompted-ui` + `unprompted-direction`. Brief: *Single-origin coffee roastery storefront & batch selector (`Kaldera Roasters`)*.

| **Before: without unprompted** | **After: `/unprompted` + `DESIGN.md` (`atelier`)** |
|:--|:--|
| <a href="assets/compare/ui/without.webp"><img src="assets/compare/ui/without.webp" alt="Animated Before: throbbing purple-pink neon blur orbs, rainbow gradient heading, rubbery scale-115 jello CTA button, and three fake 10,000% stat cards" width="100%"></a> | <a href="assets/compare/ui/with-all.webp"><img src="assets/compare/ui/with-all.webp" alt="Animated After: warm alabaster storefront with editorial serif type, studio pour-over photography, spring-gliding V60 grind pill, machined espresso button with 1px active press, and floating bag toast" width="100%"></a> |
| Unguided LLM output: throbbing neon blobs, rainbow clipped text, rubbery `scale(1.13)` jello buttons, and invented `50,000+` cards. | Slop cleared by `/unprompted`; warm alabaster surface, `Newsreader` serif, spring-gliding grind selector, machined keycap button, and studio photography supplied by `DESIGN.md`. |

The two intermediate states show why filtering and visual direction each need the other:

| **Partial: filter alone (no `DESIGN.md` or archetype)** | **Partial: `DESIGN.md` alone (no filter)** |
|:--|:--|
| <a href="assets/compare/ui/filter-only.webp"><img src="assets/compare/ui/filter-only.webp" alt="Partial: unprompted filter without DESIGN.md, clean neutral dark baseline with honest lot specs and machined button" width="100%"></a> | <a href="assets/compare/ui/direction-only.webp"><img src="assets/compare/ui/direction-only.webp" alt="Partial: DESIGN.md alabaster palette, serif font, and photo applied without unprompted filter, still leaking Supercharge slogans and 10,000% cards" width="100%"></a> |
| Every cliché and fake number is gone, leaving a calm neutral baseline (`DRAFT · NO DESIGN.MD`). | The alabaster palette, serif font, and photograph are present, yet without the filter the agent still pastes *Supercharge* slogans and `10,000%` cards. |

### Tactile buttons, keycaps & spring motion (live 24fps)

With `unprompted-ui` (`U-19`, `U-20`, `U-30`, `U-32`). Replaces flat neon gradient pills and `transition-all hover:scale-110` jello bounce with machined `1px` specular bevels, concentric `<kbd>` keycaps, `1px` `:active` compression, in-place state morphing, and recessed spring-gliding segmented tracks:

<a href="assets/compare/motion/before-after.webp"><img src="assets/compare/motion/before-after.webp" alt="Animated Button and Motion Lab comparing rubbery neon gradient jello buttons and abrupt tab snaps against machined anodized buttons with 1px specular rim, shortcut keycap, spinner-to-check morph, and spring-gliding segmented control" width="100%"></a>

### Copywriting

With `unprompted-copywriting`. Brief: *`kestrel v3.4.0` release notes*.

<a href="assets/compare/copywriting/before-after.webp"><img src="assets/compare/copywriting/before-after.webp" alt="Before: release announcement packed with rocket/sparkle emojis, 'isn't just a broker' antithesis, and 'Learn More' pill; After: mechanism-first release card citing 2ms fsync batching reducing p99 latency from 18.4ms to 3.1ms" width="100%"></a>

### Accessibility & keyboard focus choreography (live 24fps)

With `unprompted-a11y`. Stepping through a webhook dialog with `Tab ⇥`, `Space`, and `Enter ↵`:

<a href="assets/compare/a11y/before-after.webp"><img src="assets/compare/a11y/before-after.webp" alt="Animated Accessibility comparison: pressing Tab on the left shows zero focus indicator due to outline:none and 2.1:1 washed-out labels; pressing Tab on the right steps a crisp concentric 2px focus-visible ring across high-contrast fields" width="100%"></a>

### Mobile layout & touch ergonomics (live 24fps)

With `unprompted-mobile` + `U-38`. Monthly cloud spend view at `375px` viewport width:

<a href="assets/compare/mobile/before-after.webp"><img src="assets/compare/mobile/before-after.webp" alt="Animated Mobile comparison: spinning 4-color rainbow donut and horizontally overflowing 5-column table on the left vs fluid Rp 18.444.000 ledger, monochrome allocation bar, and 48px tactile download button on the right" width="100%"></a>

### Source code

With `unprompted-code`. Brief: *TypeScript HMAC-SHA256 webhook signature verifier*.

<a href="assets/compare/code/before-after.webp"><img src="assets/compare/code/before-after.webp" alt="Before: ASCII section banner, emoji console logs, line-by-line narration comments, and timing-unsafe === check; After: clean verifyWebhookSignature using crypto.timingSafeEqual with one invariant why-comment" width="100%"></a>

---

## X-Ray Anatomy

Pin-by-pin breakdown of how `slop-audit` scores a raw LLM SaaS screen (`14/100 · FAIL`) versus an art-directed `ledger` screen (`100/100 · PASS`):

<a href="assets/showcase/xray-anatomy.webp">
  <img src="assets/showcase/xray-anatomy.webp" alt="X-Ray Anatomy comparing raw prompted AI output (14/100 FAIL) with an unprompted ledger-archetype B2B treasury app (100/100 PASS)" width="100%" />
</a>

---

## Six Built-In Design Archetypes

Don't have a custom `DESIGN.md` yet? Preview all six live in the **[Interactive Studio](https://mocasus.github.io/unprompted/)**, name one in your prompt, or scaffold its `DESIGN.md` + `tokens.css` in one command:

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
| `unprompted` | Core 40 rules (`U-01`–`U-40`), 3 severity tiers, `during`/`after` modes, and the Delivery Gate |
| `unprompted-direction` | Six built-in industry archetypes, `DESIGN.md` validation, and reference token extraction |
| `unprompted-ui` | Spatial composition, surface contrast, typography scale, SVG/chart restraint, Core Web Vitals |
| `unprompted-copywriting` | Mechanism-first headlines, specific CTAs, honest metrics, anti-LLM sentence rhythm |
| `unprompted-a11y` | WCAG 2.2 contrast solver, `:focus-visible` rings, keyboard order, explicit form labels & errors |
| `unprompted-mobile` | `320px+` fluid reflow, `44px` touch targets, table-to-ledger adaptation, zero horizontal clip |
| `unprompted-code` | Removes ASCII banner comments, line-by-line narration, emoji console logs, and dead wrappers |

- **`during` mode**: Guides work while it is built and closes substantive responses with the `UNPROMPTED DELIVERY GATE`.
- **`after` mode**: Audits existing code first (`[U-xx] file:line`), waits for your approval, then applies fixes. Save your default with `npx github:mocasus/unprompted --mode during`.

---

## Automated CLI, CI & MCP Gates

Every verifier runs offline on stock Node.js `>= 20` with **zero npm dependencies**:

```bash
# 1. 25-rule multi-domain Slop Linter + Deterministic Auto-Fixer:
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
- uses: mocasus/unprompted@v3.1.0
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

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=mocasus/unprompted&type=Date)](https://star-history.com/#mocasus/unprompted&Date)

## Contributing & License

Open an [issue](https://github.com/mocasus/unprompted/issues) or see [CONTRIBUTING.md](CONTRIBUTING.md), [ROADMAP.md](ROADMAP.md), and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md). Licensed under **[MIT](LICENSE)** © [mocasus](https://github.com/mocasus).
