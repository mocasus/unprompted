<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://github.com/mocasus/unprompted/raw/main/assets/banner-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="https://github.com/mocasus/unprompted/raw/main/assets/banner-light.png">
    <img src="https://github.com/mocasus/unprompted/raw/main/assets/banner-light.png" alt="unprompted" width="100%" />
  </picture>
</p>

<div align="center">

# Rules & Direction for AI Coding Agents

<code>npx github:mocasus/unprompted</code>

[Guide](GUIDE.md) · [Roadmap](ROADMAP.md) · [Install](#install) · [Skills](#skills) · [CLI Gates](#automated-cli-gates) · [FAQ](#faq) · [Bahasa Indonesia](README.id.md)

[![Release](https://img.shields.io/github/v/release/mocasus/unprompted?style=flat-square&color=cb3837&label=release)](https://github.com/mocasus/unprompted/releases)
[![CI](https://img.shields.io/github/actions/workflow/status/mocasus/unprompted/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/mocasus/unprompted/actions/workflows/ci.yml)
[![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933?style=flat-square&logo=nodedotjs&logoColor=white)](package.json)
[![AgentSkills](https://img.shields.io/badge/spec-agentskills.io-181614?style=flat-square)](https://agentskills.io)
[![Zero Dependencies](https://img.shields.io/badge/dependencies-0-175C47?style=flat-square)](package.json)
[![MIT license](https://img.shields.io/badge/license-MIT-f4c430?style=flat-square)](LICENSE)

</div>

---

**unprompted** is a session rulebook and verification kit for AI coding agents. It blocks statistical LLM clichés across UI, copywriting, accessibility, mobile reflow, and source code. Inside are **36 numbered rules in three tiers**, a mandatory **`UNPROMPTED DELIVERY GATE`**, **seven modular skills** loaded progressively when a task needs them, and **zero-dependency CLI verifiers** (`slop-audit` and `contrast-check`).

Like any honest filter, removing slop alone does not invent brand taste: visual identity belongs in your project's `DESIGN.md` (written by hand or scaffolded with `unprompted-direction`). Without `DESIGN.md`, `unprompted` strips every cliché and labels UI output `DRAFT (NO DESIGN.MD)`.

## Before and after

Every comparison below runs the exact same product brief twice so the difference is visible at a glance. Click any image to inspect full resolution.

### UI

With `/unprompted-ui` + `/unprompted-direction`. Removing slop clears the noise; `DESIGN.md` supplies typography, surface polarity, and spatial rhythm.

| **Before: without unprompted** | **After: unprompted + `DESIGN.md`** |
|:--|:--|
| <a href="assets/compare/ui/without.png"><img src="assets/compare/ui/without.png" alt="Before: dark slate landing page with purple-pink neon gradients, sparkle badge, glowing blur orbs, invented 0.0001ms stats, and three emoji cards" width="100%"></a> | <a href="assets/compare/ui/with-all.png"><img src="assets/compare/ui/with-all.png" alt="After: full-bleed twilight oil-painting hero with clean geometric typography, project-specific navigation, and one calm install command bar" width="100%"></a> |
| Typical unguided LLM output: neon purple gradients, glow blobs, invented claims, and three identical shadow cards. | Slop cleared by `unprompted`; bespoke twilight artwork, geometric display type, and calm hierarchy supplied by `DESIGN.md`. |

The two intermediate states show why both halves are necessary:

| **Partial: unprompted filter alone** | **Partial: `DESIGN.md` alone** |
|:--|:--|
| <a href="assets/compare/ui/filter-only.png"><img src="assets/compare/ui/filter-only.png" alt="Partial: unprompted filter without DESIGN.md, clean dark developer layout with fake numbers and gradients removed" width="100%"></a> | <a href="assets/compare/ui/direction-only.png"><img src="assets/compare/ui/direction-only.png" alt="Partial: DESIGN.md artwork and fonts applied without unprompted filter, still leaking sparkle badges, hype slogans, and 10,000% ROI cards" width="100%"></a> |
| Every cliché and fake number is gone, leaving an honest neutral layout marked `DRAFT · NO DESIGN.MD`. | The artwork is there, yet without the filter the agent still pastes sparkle pills, `10,000% ROI` cards, and hype copy over it. |

### Copywriting

With `/unprompted-copywriting`. One release note, run twice.

<a href="assets/compare/copywriting/before-after.png"><img src="assets/compare/copywriting/before-after.png" alt="Before: release note filled with rocket emojis, paradigm shift hype, and bold buzzword bullets; After: plain factual release summary naming zstd dictionary reuse and S3 retry budgets" width="100%"></a>

### Accessibility

With `/unprompted-a11y`. One cluster sign-in form, run twice.

<a href="assets/compare/a11y/before-after.png"><img src="assets/compare/a11y/before-after.png" alt="Before: pale 2.1:1 grey text, placeholder-only inputs, a lone radio button, and un-underlined blue link; After: 14.8:1 carbon labels, visible focus ring, explicit validation text, checkbox, and underlined recovery link" width="100%"></a>

### Mobile layout

With `/unprompted-mobile`. One deployment view on a phone viewport, run twice.

<a href="assets/compare/mobile/before-after.png"><img src="assets/compare/mobile/before-after.png" alt="Before: clipped desktop heading, tiny 22px filter pills, and a 5-column table overflowing horizontally; After: fluid heading, stacked node ledger rows with tabular numbers, and a 44px+ primary action button" width="100%"></a>

### Code

With `/unprompted-code`. One TypeScript retry helper, run twice.

<a href="assets/compare/code/before-after.png"><img src="assets/compare/code/before-after.png" alt="Before: ASCII banner comments, emoji console logs, and comments restating every line; After: clean self-documenting loop with one comment explaining S3 503 SlowDown backoff" width="100%"></a>

---

## Install

`unprompted` ships as standard `agentskills.io` folders—one directory per skill under `skills/`—plus native plugin manifests for agents with built-in marketplaces. Full install, update, and removal paths are documented in [GUIDE.md](GUIDE.md#3-install-update-and-remove-by-agent).

### Interactive installer (recommended)

One command launches the setup wizard. It auto-detects which coding agents exist on your machine, asks whether to install per-project or globally, lets you pick all seven skills or a subset, and saves your session mode.

```bash
npx github:mocasus/unprompted
```

### Open skills directory (`skills.sh`)

Install directly through the open agent skills CLI:

```bash
npx skills add mocasus/unprompted
```

### Antigravity — Plugin

```bash
agy plugin install https://github.com/mocasus/unprompted
```

### Claude Code — Plugin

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

Copies all seven `agentskills.io`-compliant skill bundles under `~/.hermes/skills/design/`.

### OpenClaw — Skills & Workspace Persona

```bash
npx github:mocasus/unprompted --global --agents openclaw
```

Installs the skills into `~/.openclaw/skills/`. To also embed anti-slop taste into your OpenClaw persona, append `adapters/openclaw/SOUL.fragment.md` into `~/.openclaw/workspace/SOUL.md`.

### Cline — Plugin

```bash
cline plugin install https://github.com/mocasus/unprompted.git
```

Covers the Cline CLI; for the VS Code / JetBrains extension, run `npx github:mocasus/unprompted --target . --agents cline`.

### Kimi Code — Plugin

```text
/plugins install https://github.com/mocasus/unprompted
```

### Qoder — Plugin

Clone the repository and import `.qoder-plugin/plugin.json` via **Settings > Plugins > + Create Plugin (Import from local folder)**, or run `npx skills add mocasus/unprompted -a qoder`.

### Qwen Code, Copilot, Windsurf, Kiro & Trae

```bash
npx github:mocasus/unprompted --target . --agents qwen,copilot,windsurf,kiro,trae
```

Writes `.qwen/skills/` + `QWEN.md`, `.github/copilot-instructions.md`, `.windsurfrules`, `.kiro/steering/unprompted-design.md`, and `.trae/rules/project_rules.md` without overwriting existing project rules.

### Single standalone file

`unprompted.md` packs all 36 core rules and the Delivery Gate into one pasteable Markdown file for web chat windows with zero folder setup:

```bash
curl -fsSL -o unprompted.md https://raw.githubusercontent.com/mocasus/unprompted/main/unprompted.md
```

---

## Skills

| Skill | Covers | Pick it for |
| :--- | :--- | :--- |
| `unprompted` | Core 36 rules, three severity tiers, `DESIGN.md` contract, Delivery Gate | Everything. Foundation filter |
| `unprompted-ui` | Spatial composition, surfaces, typography mechanics, motion, Core Web Vitals | Landing pages, web apps, UI components |
| `unprompted-direction` | Authoring or extracting `DESIGN.md` + semantic OKLCH CSS tokens | Greenfield projects & brand direction |
| `unprompted-copywriting` | Headlines, CTAs, honest metrics, anti-AI prose cadence, microcopy | UI text, changelogs, docs |
| `unprompted-a11y` | WCAG 2.2 contrast math (`contrast-check.mjs`), keyboard, focus, form wiring | Accessibility & interactive controls |
| `unprompted-mobile` | `320px+` reflow, `44px` tap targets, table-to-ledger adaptation, zero overflow | Responsive & mobile layouts |
| `unprompted-code` | Stripping ASCII banners, Captain-Obvious comments, emoji logs, dead wrappers | Source code cleanup |

Install all seven, or select only the ones your workflow needs.

---

## Usage modes

`unprompted` operates in one of two modes:

- **During** guides work while it is written and closes substantive deliveries with the `UNPROMPTED DELIVERY GATE` report.
- **After** audits existing files first: prints numbered findings (`[U-xx] file:line`), waits for your approval on what to fix, then applies fixes and emits the follow-up report.

Save your default preference once so the agent skips asking at session start:

```bash
npx github:mocasus/unprompted --mode during
```

Switch to `after` or `ask` anytime. Details live in [GUIDE.md](GUIDE.md#2-usage-modes-during-vs-after).

---

## Automated CLI gates & MCP server

Every verification tool runs offline on stock Node.js `>= 20` with zero npm dependencies:

```bash
# 1. Multi-domain Slop Linter (20 rules across UI, copy, a11y, mobile & code):
npx github:mocasus/unprompted audit ./src --strict
npx github:mocasus/unprompted audit ./src --gate      # Prints UNPROMPTED DELIVERY GATE

# 2. DESIGN.md Generator, Validator & Reference Extractor:
npx github:mocasus/unprompted init-design --preset editorial-paper --with-tokens
npx github:mocasus/unprompted validate-design ./DESIGN.md
npx github:mocasus/unprompted extract-design ./reference.html

# 3. WCAG 2.2 Contrast Checker + Hue-Preserving Accessible Hex Solver:
npx github:mocasus/unprompted contrast --fg "#78736b" --bg "#f7f5f0"
npx github:mocasus/unprompted contrast --css ./skills/unprompted/assets/tokens.css

# 4. Workspace & Agent Health Diagnostics:
npx github:mocasus/unprompted doctor
```

### Built-in Model Context Protocol (MCP) server

Expose `unprompted_audit`, `unprompted_contrast`, `unprompted_validate_design`, and `unprompted_init_design` directly to any MCP-capable agent (auto-configured in the Claude Code plugin, or add to `mcp_config.json`):

```json
{
  "mcpServers": {
    "unprompted": {
      "command": "npx",
      "args": ["github:mocasus/unprompted", "mcp"]
    }
  }
}
```

---

## Update

Refresh global skill installations with one command:

```bash
npx github:mocasus/unprompted --update
```

Native plugins update through their host agent's plugin manager. Start a new agent session after updating so fresh skill descriptions load.

---

## FAQ

**Is `unprompted` a rigid style guide?**
No. The core filter (`unprompted`) bans statistical AI clichés without forcing a single aesthetic. Positive visual direction lives in each project's own `DESIGN.md`—and when you don't have one yet, `unprompted-direction` helps you write a domain-specific `DESIGN.md` rather than falling back to purple SaaS defaults.

**Which AI agents are supported?**
Antigravity, Claude Code, Codex, Cursor, Hermes Agent, OpenClaw, Cline, GitHub Copilot, Windsurf, Kiro, Trae, Qoder, Kimi Code, Qwen Code, OpenCode, Gemini CLI, Continue, and Amp—18 environments via the installer plus native plugin manifests in this repository.

**Does it add runtime dependencies or network calls?**
Zero. Every CLI tool runs on built-in Node.js `>= 20` modules offline with no telemetry.

---

## Roadmap

**v2.1.0** adds automated computed-DOM extraction and headless viewport verification:
- **Reference -> `DESIGN.md` Extractor**: Measure live typography scales, OKLCH palettes, radii, and spacing rhythms from a URL or local prototype into `DESIGN.md` + `tokens.css`.
- **Headless Mobile & Tap-Target Gate**: Verify zero horizontal overflow at `320px` and `>= 44x44px` touch targets automatically.

Full release history and upcoming milestones are in [ROADMAP.md](ROADMAP.md).

---

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=mocasus/unprompted&type=Date)](https://star-history.com/#mocasus/unprompted&Date)

## Contributing

Spotted a new AI slop tell, a false positive in `slop-audit.mjs`, or an agent path to add? Open an [issue](https://github.com/mocasus/unprompted/issues) or read [CONTRIBUTING.md](CONTRIBUTING.md). Community interactions follow [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

<hr>

<p align="center"><em>“unprompted clears statistical AI slop out of your UI, prose, and code.<br>
Distinctive taste comes from <code>DESIGN.md</code>—and your own point of view.”</em></p>

<hr>

## License

MIT: [LICENSE](LICENSE)
