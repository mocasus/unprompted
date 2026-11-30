<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://github.com/mocasus/unprompted/raw/main/assets/banner-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="https://github.com/mocasus/unprompted/raw/main/assets/banner-light.png">
    <img src="https://github.com/mocasus/unprompted/raw/main/assets/banner-light.png" alt="unprompted — Art-Directed Web Design Engine for AI Agents" width="100%" />
  </picture>
</p>

<div align="center">

[![Release](https://img.shields.io/github/v/release/mocasus/unprompted?style=flat-square&color=A83E1F&label=release)](https://github.com/mocasus/unprompted/releases)
[![CI](https://img.shields.io/github/actions/workflow/status/mocasus/unprompted/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/mocasus/unprompted/actions/workflows/ci.yml)
[![Node.js](https://img.shields.io/badge/Node.js-20%2B-14533D?style=flat-square&logo=nodedotjs&logoColor=white)](package.json)
[![AgentSkills](https://img.shields.io/badge/spec-agentskills.io-1C1917?style=flat-square)](https://agentskills.io)
[![Zero Dependencies](https://img.shields.io/badge/dependencies-0-1D4ED8?style=flat-square)](package.json)
[![MIT license](https://img.shields.io/badge/license-MIT-57534E?style=flat-square)](LICENSE)

**[What is unprompted?](#what-is-unprompted)** · **[X-Ray Anatomy](#x-ray-anatomy)** · **[6 Design Archetypes](#six-built-in-design-archetypes)** · **[Verification Engine](#verification-engine-cli-ci--mcp)** · **[Install](#install-across-any-agent)** · **[Guide](GUIDE.md)** · **[Bahasa Indonesia](README.id.md)**

</div>

---

## What is `unprompted`?

Ask an unguided coding agent to build a website and you get the statistical mean of its training data: indigo-to-pink gradients, glowing blur blobs, four-point sparkle badges, three identical `rounded-2xl` shadow cards, low-contrast grey forms, and invented `"Trusted by 50,000+ teams"` claims.

Passive ban-lists alone only solve half the problem: if you strip away AI clichés without giving the agent a calibrated replacement system, you still have to write a full design specification from scratch before every project.

**`unprompted` is an active, art-directed web design engine for AI coding agents.** Out of the box, it equips your agent with three layers:

1. **Six Curated Industry Archetypes (`atelier`, `ledger`, `press`, `instrument`, `nordic`, `brutalist`)** — Ready-to-use, WCAG-verified color tokens, typographic pairings, and spatial layout motifs tailored to real product categories (or bring your own `DESIGN.md` / extract one from a reference site).
2. **40 Anti-Slop Craft Rules (7 Progressive Skills)** — Eliminates both first-generation neon SaaS clichés and second-generation LLM tells across UI, copywriting, accessibility, mobile reflow, SVGs/charts, and source comments.
3. **Zero-Dependency Verification Engine** — Deterministic Node.js CLI tools (`slop-audit`, hue-preserving WCAG 2.2 `contrast-check` solver, `design-spec` generator/validator, Git pre-commit hook, GitHub Action, and a 4-tool Stdio MCP server).

---

## X-Ray Anatomy

Why can a human spot an AI-generated page in half a second—and what changes when `unprompted` directs the build?

<a href="assets/showcase/xray-anatomy.png">
  <img src="assets/showcase/xray-anatomy.png" alt="X-Ray Anatomy comparing raw prompted AI output (14/100 FAIL) with an unprompted ledger-archetype B2B treasury app (100/100 PASS)" width="100%" />
</a>

---

## Six Built-In Design Archetypes

You do not need to author `DESIGN.md` manually from zero. Pick an archetype in your prompt (*"Build this storefront with `unprompted` using the `atelier` archetype"*) or scaffold its token files directly:

```bash
npx github:mocasus/unprompted init-design --archetype atelier --with-tokens
```

<a href="assets/showcase/multi-brand-worlds.png">
  <img src="assets/showcase/multi-brand-worlds.png" alt="Three distinct industry websites powered by unprompted: Kaldera Roasters (atelier storefront), kestrel-ctl (instrument devtools), and Meridian Review (press editorial monograph)" width="100%" />
</a>

| Archetype | Palette & Polarity | Typography & Structural Motif | Built For |
| :--- | :--- | :--- | :--- |
| **`atelier`** | Warm Alabaster `#F6F3EC` · Espresso `#1C1917` · Terracotta `#A83E1F` | Editorial Serif + Humanist Sans · Tactile photography & provenance rows | E-commerce, D2C storefronts, studios, hospitality |
| **`ledger`** | Mineral Paper `#F5F7F6` · Pine Ink `#0F1915` · Forest `#14533D` | Tight Grotesque + Tabular Mono · KPI headers & hairlined settlement tables | Fintech, B2B SaaS, billing, operational analytics |
| **`press`** | Newsprint Cream `#FAF7F2` · Charcoal `#161615` · Crimson `#9F1239` | High-contrast Display Serif + 62ch Prose · Masthead rules & citation rails | Technical blogs, AI/research labs, documentation, media |
| **`instrument`** | Matte Carbon `#101012` · Titanium `#F4F4F5` · Amber `#F59E0B` | Geometric Sans + Monospace · Split panes & monochrome telemetry bars | DevTools, CLIs, observability, creative hardware UIs |
| **`nordic`** | Limestone `#F4F5F7` · Slate `#11141A` · Cobalt `#1D4ED8` | Clean Sans + Generous Negative Space · Single focal workspace canvas | Productivity apps, scheduling, health, team tools |
| **`brutalist`** | Stark Chalk `#F2F2EF` · Pure Ink `#111111` · Orange `#C2410C` | Heavy Grotesque + Exposed `1px` Grid · `0px` sharp corners, zero shadows | Design engineering studios, architecture, launches |

Already have your own brand system or a reference webpage? `unprompted` respects existing `DESIGN.md` specs and can extract one automatically:

```bash
npx github:mocasus/unprompted extract-design ./reference.html
npx github:mocasus/unprompted validate-design ./DESIGN.md
```

---

## Verification Engine (CLI, CI & MCP)

Every verifier runs offline on stock Node.js `>= 20` with **zero npm dependencies**:

```bash
# 22-rule multi-domain Slop Linter (UI, SVGs, copy, a11y, mobile & code):
npx github:mocasus/unprompted audit ./src --strict
npx github:mocasus/unprompted audit ./src --gate

# WCAG 2.2 Contrast Checker + Hue-Preserving Accessible Hex Auto-Solver:
npx github:mocasus/unprompted contrast --fg "#8e96a4" --bg "#f6f3ec"
# -> Solves nearest passing AA (#59606d, 4.58:1) and AAA (#3e444f, 7.12:1)

# Git Pre-Commit Gate & Workspace Diagnostics:
npx github:mocasus/unprompted init-hook
npx github:mocasus/unprompted doctor
```

### GitHub Action (`action.yml`) & Stdio MCP Server

Block AI slop automatically in pull requests or expose `unprompted_audit`, `unprompted_contrast`, `unprompted_validate_design`, and `unprompted_init_design` directly to any MCP client:

```yaml
# .github/workflows/ui-gate.yml
- uses: mocasus/unprompted@v2.3.0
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

## Seven Modular Skills (Progressive Disclosure)

Agents load only the domain skill required by your current task so context windows stay clean:

| Skill | Responsibility |
| :--- | :--- |
| `unprompted` | Core 40 rules (`U-01`–`U-40`), 3 severity tiers, `during`/`after` modes, and the Delivery Gate |
| `unprompted-direction` | Six built-in industry archetypes, `DESIGN.md` validation, and reference token extraction |
| `unprompted-ui` | Spatial composition, surface contrast, typography scale, SVG/chart restraint, Core Web Vitals |
| `unprompted-copywriting` | Mechanism-first headlines, specific CTAs, honest metrics, anti-LLM sentence rhythm |
| `unprompted-a11y` | WCAG 2.2 contrast solver, `:focus-visible` rings, keyboard order, explicit form labels & errors |
| `unprompted-mobile` | `320px+` fluid reflow, `44px` touch targets, table-to-ledger adaptation, zero horizontal clip |
| `unprompted-code` | Removes ASCII banner comments, line-by-line narration, emoji console logs, and dead wrappers |

---

## Install Across Any Agent

### 1. Interactive Setup Wizard or `skills.sh` (Recommended)

Auto-detects installed agents across 19 environments (Antigravity, Claude Code, Codex, Cursor, Hermes Agent, OpenClaw, Gemini CLI, Cline, Copilot, Windsurf, Kiro, Trae, Qoder, Kimi, Oh My Pi, Qwen, OpenCode, Continue, Amp):

```bash
# Interactive wizard (project or global, skill picker, default mode):
npx github:mocasus/unprompted

# Or via the open skills.sh directory:
npx skills add mocasus/unprompted
```

### 2. Native Agent Plugin & Extension Commands

| Environment | Native Install Command |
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
| **Single Web-Chat File** | `curl -fsSL -o unprompted.md https://raw.githubusercontent.com/mocasus/unprompted/main/unprompted.md` |

Full per-agent paths, `during`/`after` mode persistence (`--mode during`), `--update`, and `--remove` instructions are documented in **[GUIDE.md](GUIDE.md)**.

---

## Contributing & License

Found a new AI UI tell, an archetype idea, or a linter edge case? Open an [issue](https://github.com/mocasus/unprompted/issues) or see [CONTRIBUTING.md](CONTRIBUTING.md). Licensed under **[MIT](LICENSE)** © [mocasus](https://github.com/mocasus).
