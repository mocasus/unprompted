<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://github.com/mocasus/unprompted/raw/main/assets/banner-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="https://github.com/mocasus/unprompted/raw/main/assets/banner-light.png">
    <img src="https://github.com/mocasus/unprompted/raw/main/assets/banner-light.png" alt="/unprompted" width="100%" />
  </picture>
</p>

<div align="center">

# Rules & Direction for AI Coding Agents

<code>npx github:mocasus/unprompted</code>

[What is /unprompted?](#what-is-unprompted) · [Guide](GUIDE.md) · [Roadmap](ROADMAP.md) · [Install](#install) · [Skills](#skills) · [CLI & CI Gates](#automated-cli-ci--mcp-gates) · [FAQ](#faq) · [Bahasa Indonesia](README.id.md)

[![Release](https://img.shields.io/github/v/release/mocasus/unprompted?style=flat-square&color=cb3837&label=release)](https://github.com/mocasus/unprompted/releases)
[![CI](https://img.shields.io/github/actions/workflow/status/mocasus/unprompted/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/mocasus/unprompted/actions/workflows/ci.yml)
[![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933?style=flat-square&logo=nodedotjs&logoColor=white)](package.json)
[![AgentSkills](https://img.shields.io/badge/spec-agentskills.io-181614?style=flat-square)](https://agentskills.io)
[![Zero Dependencies](https://img.shields.io/badge/dependencies-0-175C47?style=flat-square)](package.json)
[![MIT license](https://img.shields.io/badge/license-MIT-f4c430?style=flat-square)](LICENSE)

</div>

---

## What is `/unprompted`?

Left on its own, almost every AI coding agent converges on the same statistical average: purple-to-pink gradients, four-point sparkle icons in translucent boxes, candy-colored ring charts, invented `10,000% ROI` claims, low-contrast grey forms, clipped mobile tables, and comments that narrate every line of code. Asking for *"minimalist editorial"* in a prompt rarely fixes it—the model simply trades neon purple for second-generation clichés (`UPPERCASE // SLASH` eyebrows and three identical bordered blurbs).

**`/unprompted`** fixes the problem at the session and tooling layer so output looks human-directed rather than prompted. It combines three parts that stay strictly in their own lanes:

1. **A 40-Rule Session Filter (7 Modular Skills)**: Blocks statistical LLM tells across UI, copywriting, accessibility, mobile reflow, SVGs/charts, and source code. Skills load progressively only when a task touches their domain, keeping context windows lean.
2. **Project-Owned Visual Direction (`DESIGN.md`)**: Stripping slop clears the noise, not the creative brief. Visual identity belongs in your repository's `DESIGN.md` (written by you or scaffolded/extracted with `unprompted-direction`). When `DESIGN.md` is absent, `/unprompted` never invents fake branding—it ships a clean structural baseline marked `DRAFT (NO DESIGN.MD)`.
3. **Deterministic Verification Gates**: Zero-dependency Node.js tools (`slop-audit`, WCAG 2.2 `contrast-check` with hue-preserving hex solver, a built-in Stdio MCP server, Git pre-commit hook, and composite GitHub Action) verify the work before delivery.

---

## Before and after

Every comparison below runs the exact same brief twice so the difference is visible side by side. Click any image to inspect full resolution.

### UI

With `/unprompted-ui` + `/unprompted-direction`. Removing slop clears the noise; `DESIGN.md` supplies art direction, typography, and surface hierarchy.

| **Before: without unprompted** | **After: unprompted + `DESIGN.md`** |
|:--|:--|
| <a href="assets/compare/ui/without.png"><img src="assets/compare/ui/without.png" alt="Before: dark slate landing page with purple-pink neon gradients, glowing blur orbs, fake 0.0001ms terminal output, and three neon stat cards" width="100%"></a> | <a href="assets/compare/ui/with-all.png"><img src="assets/compare/ui/with-all.png" alt="After: full-bleed twilight oil-painting hero with clean geometric typography, plain navigation, and one calm install command bar" width="100%"></a> |
| Typical unguided LLM output: neon purple gradients, glow blobs, fake terminal claims, and three identical stat boxes. | Slop cleared by `unprompted`; twilight artwork, clean geometric display type, and calm hierarchy supplied by `DESIGN.md`. |

The two intermediate states show why both halves are necessary:

| **Partial: unprompted filter alone** | **Partial: `DESIGN.md` alone** |
|:--|:--|
| <a href="assets/compare/ui/filter-only.png"><img src="assets/compare/ui/filter-only.png" alt="Partial: unprompted filter without DESIGN.md, clean dark developer layout with fake numbers and gradients removed" width="100%"></a> | <a href="assets/compare/ui/direction-only.png"><img src="assets/compare/ui/direction-only.png" alt="Partial: DESIGN.md artwork and fonts applied without unprompted filter, still leaking hype slogans and 10,000% ROI cards" width="100%"></a> |
| Every cliché and fake number is gone, leaving an honest neutral layout marked `DRAFT · NO DESIGN.MD`. | The artwork and font are present, yet without the filter the agent still pastes `10,000% ROI` stat boxes and hype slogans over it. |

### Copywriting

With `/unprompted-copywriting`. One release announcement, run twice.

<a href="assets/compare/copywriting/before-after.png"><img src="assets/compare/copywriting/before-after.png" alt="Before: release post filled with siren and rocket emojis, game-changing hype, and em-dashes; After: plain factual release summary naming zstd dictionary reuse and S3 retry budgets" width="100%"></a>

### Accessibility

With `/unprompted-a11y`. One workspace sign-in form, run twice.

<a href="assets/compare/a11y/before-after.png"><img src="assets/compare/a11y/before-after.png" alt="Before: pale grey labels, 1.5:1 borders, a lone radio dot, and un-underlined blue links; After: high-contrast labels, visible focus ring, explicit validation text, proper checkbox, and underlined links" width="100%"></a>

### Mobile layout & data-viz restraint

With `/unprompted-mobile` + `U-38`. One billing view on a phone viewport, run twice.

<a href="assets/compare/mobile/before-after.png"><img src="assets/compare/mobile/before-after.png" alt="Before: clipped desktop heading, cramped cards, and a 4-column table overflowing horizontally; After: clean balance header, monochrome luminance allocation bar, hairlined ledger rows, and a 44px+ action button" width="100%"></a>

### Code

With `/unprompted-code`. One TypeScript retry helper, run twice.

<a href="assets/compare/code/before-after.png"><img src="assets/compare/code/before-after.png" alt="Before: ASCII banner comments, emoji console logs, and comments restating every line; After: clean self-documenting loop with one comment explaining S3 503 SlowDown backoff" width="100%"></a>

---

## Install

`unprompted` ships across standard skill directories, native agent plugin marketplaces, GitHub Actions, and MCP registries. Full update and removal instructions live in [GUIDE.md](GUIDE.md#3-install-update-and-remove-by-agent).

### Interactive installer (recommended)

Auto-detects which coding agents exist on your machine, asks whether to install per-project or globally, lets you pick all seven skills or a subset, and saves your session mode:

```bash
npx github:mocasus/unprompted
```

### Open skills directory (`skills.sh`)

```bash
npx skills add mocasus/unprompted
```

### Antigravity — Plugin

```bash
agy plugin install https://github.com/mocasus/unprompted
```

### Gemini CLI — Extension

```bash
gemini extensions install https://github.com/mocasus/unprompted
```

### Claude Code — Plugin (includes MCP server)

```text
/plugin marketplace add https://github.com/mocasus/unprompted
/plugin install unprompted@unprompted
```

### Codex — Plugin

```bash
codex plugin marketplace add mocasus/unprompted
codex plugin add unprompted@unprompted
```

### Cursor — Plugin

```bash
agent plugin marketplace add https://github.com/mocasus/unprompted
```

Then open **Customize**, select **unprompted**, and click **Install**.

### Hermes Agent — Skills

```bash
npx github:mocasus/unprompted --global --agents hermes
```

### OpenClaw — Skills & Workspace Persona

```bash
npx github:mocasus/unprompted --global --agents openclaw
```

Optional persona taste fragment: append `adapters/openclaw/SOUL.fragment.md` into `~/.openclaw/workspace/SOUL.md`.

### Cline — Plugin

```bash
cline plugin install https://github.com/mocasus/unprompted.git
```

### Kimi Code — Plugin

```text
/plugins install https://github.com/mocasus/unprompted
```

### Oh My Pi — Plugin

```bash
omp plugin marketplace add mocasus/unprompted
omp plugin install unprompted@unprompted
```

### Qoder, Qwen Code, Copilot, Windsurf, Kiro & Trae

```bash
npx github:mocasus/unprompted --target . --agents qoder,qwen,copilot,windsurf,kiro,trae
```

### Single standalone file (any web chat)

```bash
curl -fsSL -o unprompted.md https://raw.githubusercontent.com/mocasus/unprompted/main/unprompted.md
```

---

## Skills

| Skill | Covers | Pick it for |
| :--- | :--- | :--- |
| `unprompted` | Core 40 rules, three severity tiers, `DESIGN.md` contract, Delivery Gate | Everything. Foundation filter |
| `unprompted-ui` | Spatial composition, surfaces, typography, SVG/chart restraint, Web Vitals | Landing pages, web apps, UI components |
| `unprompted-direction` | Scaffolding, validating, or extracting `DESIGN.md` + OKLCH CSS tokens | Greenfield projects & brand direction |
| `unprompted-copywriting` | Headlines, CTAs, honest metrics, anti-AI prose cadence, microcopy | UI text, changelogs, docs |
| `unprompted-a11y` | WCAG 2.2 contrast solver (`contrast-check.mjs`), keyboard, focus, forms | Accessibility & interactive controls |
| `unprompted-mobile` | `320px+` reflow, `44px` tap targets, table-to-ledger adaptation, zero overflow | Responsive & mobile layouts |
| `unprompted-code` | Stripping ASCII banners, Captain-Obvious comments, emoji logs, dead wrappers | Source code cleanup |

---

## Usage modes

- **During** guides work while it is written and closes substantive deliveries with the `UNPROMPTED DELIVERY GATE` report.
- **After** audits existing files first: prints numbered findings (`[U-xx] file:line`), waits for your approval on what to fix, then applies fixes and emits the follow-up report.

Save your preference once:

```bash
npx github:mocasus/unprompted --mode during
```

---

## Automated CLI, CI & MCP gates

Every verifier runs offline on stock Node.js `>= 20` with zero npm dependencies:

```bash
# 1. 22-rule multi-domain Slop Linter (UI, SVGs, copy, a11y, mobile & code):
npx github:mocasus/unprompted audit ./src --strict
npx github:mocasus/unprompted audit ./src --gate

# 2. DESIGN.md Generator, Validator & Reference Extractor:
npx github:mocasus/unprompted init-design --preset editorial-paper --with-tokens
npx github:mocasus/unprompted validate-design ./DESIGN.md
npx github:mocasus/unprompted extract-design ./reference.html

# 3. WCAG 2.2 Contrast Checker + Hue-Preserving Accessible Hex Solver:
npx github:mocasus/unprompted contrast --fg "#78736b" --bg "#f7f5f0"

# 4. Install Git pre-commit gate or inspect workspace health:
npx github:mocasus/unprompted init-hook
npx github:mocasus/unprompted doctor
```

### GitHub Actions gate (`action.yml`)

Drop directly into any workflow to block AI slop on pull requests:

```yaml
- uses: mocasus/unprompted@v2.2.0
  with:
    path: ./src
    strict: "true"
```

### Model Context Protocol (MCP) server

Ships with `server.json`, `smithery.yaml`, and `glama.json` manifests exposing `unprompted_audit`, `unprompted_contrast`, `unprompted_validate_design`, and `unprompted_init_design` over JSON-RPC `stdio`:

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

## Update

```bash
npx github:mocasus/unprompted --update
```

---

## FAQ

**Is `/unprompted` a style guide?**
No. The core filter rejects technique without purpose—neon gradients, decorative SVG boxes, rainbow gauges, and invented claims—while leaving visual personality inside your project's `DESIGN.md`.

**Which agents does it support?**
Antigravity, Gemini CLI, Claude Code, Codex, Cursor, Hermes Agent, OpenClaw, Cline, GitHub Copilot, Windsurf, Kiro, Trae, Qoder, Kimi Code, Oh My Pi, Qwen Code, OpenCode, Continue, and Amp.

**Does it phone home or install heavy packages?**
Zero runtime dependencies and zero network calls during auditing.

---

## Roadmap

See [ROADMAP.md](ROADMAP.md) for full version history (`v1.0` -> `v2.2`) and upcoming milestones.

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=mocasus/unprompted&type=Date)](https://star-history.com/#mocasus/unprompted&Date)

## Contributing

Found a new slop pattern, a rule gap, or a false positive? Open an [issue](https://github.com/mocasus/unprompted/issues) or read [CONTRIBUTING.md](CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

<hr>

<p align="center"><em>“unprompted clears statistical AI slop out of your UI, prose, and code.<br>
Distinctive taste comes from <code>DESIGN.md</code>—and your own point of view.”</em></p>

<hr>

## License

MIT: [LICENSE](LICENSE)
