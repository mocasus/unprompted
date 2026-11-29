<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/banner-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./docs/assets/banner-light.svg" />
  <img alt="unprompted — Make AI-generated websites look human-directed" src="./docs/assets/banner-light.svg" width="100%" />
</picture>

<br />

[![CI](https://github.com/mocasus/unprompted/actions/workflows/ci.yml/badge.svg)](https://github.com/mocasus/unprompted/actions/workflows/ci.yml)
[![Spec: agentskills.io](https://img.shields.io/badge/spec-agentskills.io-181614?style=flat-square)](https://agentskills.io)
[![Dependencies: 0](https://img.shields.io/badge/dependencies-0-175C47?style=flat-square)](./package.json)
[![Craft Target: 100/100 Grade A](https://img.shields.io/badge/craft_audit-100%2F100_Grade_A-D43D22?style=flat-square)](./skills/unprompted/scripts/slop-audit.mjs)
[![License: MIT](https://img.shields.io/badge/license-MIT-524E48?style=flat-square)](./LICENSE)

**[English](./README.md)** · **[Bahasa Indonesia](./README.id.md)**

[Visual Diff](#before-vs-after) · [Spot-the-Slop Challenge](#interactive-challenge-spot-the-ai-slop) · [Quick Install](#interactive-agent-setup) · [Tinted Palettes](#curated-oklch-palettes--typography) · [Slop Linter CLI](#automated-slop-linter-slop-auditmjs)

</div>

---

## Before vs. After

Every unguided LLM converges toward the same statistical median: indigo-to-purple-to-pink gradients, floating `blur-3xl` orbs, centered sparkle pills, three identical `rounded-2xl shadow-xl` cards, uncalibrated `Inter`, and hollow SaaS hype (*"Supercharge your workflow"*).

**`unprompted`** rewires how your coding agent designs, writes, and verifies frontend interfaces—replacing generic templates with **editorial typography, tinted OKLCH surfaces, asymmetric spatial rhythm, and an automated zero-dependency UI linter**.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/comparison-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./docs/assets/comparison-light.svg" />
  <img alt="Before vs After: Typical Prompted AI Slop vs Unprompted Craft" src="./docs/assets/comparison-light.svg" width="100%" />
</picture>

---

## Interactive Challenge: Spot the AI Slop

Read this 12-line React hero—typical output from a single *"make me a modern landing page"* prompt. **How many distinct AI slop tells can you spot before clicking reveal?**

```tsx
export function Hero() {
  return (
    <section className="relative bg-slate-950 py-20 text-center">
      <div className="absolute top-0 left-1/3 w-96 h-96 bg-purple-600 rounded-full blur-3xl opacity-30" />
      <span className="px-4 py-1 rounded-full backdrop-blur-md">✨ Next-Generation Cloud</span>
      <h1 className="text-6xl font-bold bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
        Supercharge your workflow with Acme Corp
      </h1>
      <div className="mt-10 grid grid-cols-3 gap-6">
        <div className="rounded-2xl shadow-xl p-6 transition-all hover:scale-105">🚀 Blazing Fast</div>
      </div>
    </section>
  );
}
```

<details>
<summary><strong>▶ Click to reveal all 9 diagnostics caught by <code>slop-audit.mjs</code> (Score: 0 / 100 · Grade F)</strong></summary>

<br />

| Line | Rule ID | Severity | Why It Screams "AI Slop" |
| :--- | :--- | :--- | :--- |
| `:4` | `SLOP-VIS-001` | `ERROR` | Floating decorative `blur-3xl rounded-full opacity-30` glow orb behind hero |
| `:5` | `SLOP-CPY-002` | `ERROR` | `✨` sparkle emoji crutch inside pill badge |
| `:5` | `SLOP-CPY-001` | `ERROR` | Hollow buzzword `"Next-Generation"` |
| `:6` | `SLOP-COL-001` | `ERROR` | Default `from-indigo-500 via-purple-500 to-pink-500` gradient |
| `:6` | `SLOP-COL-003` | `ERROR` | Rainbow `bg-clip-text text-transparent` heading |
| `:6` | `SLOP-TYP-001` | `WARN` | `text-6xl` display heading without negative optical tracking (`tracking-tight`) |
| `:7` | `SLOP-CPY-001` | `ERROR` | Hollow buzzword `"Supercharge your"` + `:7` `SLOP-CPY-003` `"Acme Corp"` placeholder |
| `:10` | `SLOP-MOT-001` | `WARN` | `transition-all` animates layout properties and causes jank |
| `:10` | `SLOP-MOT-002` | `WARN` | `hover:scale-105` rubbery card bounce + `:10` `SLOP-CPY-002` `🚀` emoji crutch |

</details>

<details>
<summary><strong>▶ Click to see the <code>100 / 100 · Grade A</code> Unprompted rewrite</strong></summary>

<br />

```tsx
export function Hero() {
  return (
    <header className="max-w-6xl mx-auto py-20 px-6 bg-[#f7f5f0] text-[#181614] border-b border-[#181614]/12">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-end">
        <div className="md:col-span-7">
          <p className="font-mono text-xs uppercase tracking-widest text-[#78736b]">
            EDGE RUNTIME // JAKARTA &amp; SINGAPORE
          </p>
          <h1 className="mt-3 font-serif text-5xl tracking-tight leading-none">
            Deploy production containers in <em className="text-[#d43d22]">1.8 seconds</em>.
          </h1>
        </div>
        <dl className="md:col-span-5 border border-[#181614]/12 bg-[#fdfcfa] p-5 tabular-nums text-sm divide-y divide-[#181614]/12">
          <div className="flex justify-between py-2"><dt className="text-[#524e48]">P99 Cold Boot</dt><dd className="font-mono">118 ms</dd></div>
          <div className="flex justify-between py-2"><dt className="text-[#524e48]">Domestic RTT</dt><dd className="font-mono">1.4 ms</dd></div>
        </dl>
      </div>
    </header>
  );
}
```

</details>

---

## How the Self-Verifying Agent Loop Works

```mermaid
flowchart LR
    Prompt["User Prompt (Any Language)"] --> P1["1. Commit Aesthetic POV"]
    P1 --> P2["2. Enforce Anti-Slop Ban List"]
    P2 --> P3["3. Lock OKLCH & Optical Type Tokens"]
    P3 --> P4["4. Compose Asymmetric & Hairline UI"]
    P4 --> Audit["5. Run node slop-audit.mjs"]
    Audit -- "Errors / Warnings Found" --> Fix["Auto-Fix Flagged Lines"]
    Fix --> Audit
    Audit -- "100/100 Grade A" --> Ship["Deliver Crafted UI"]
```

---

## Interactive Agent Setup

Pick your coding agent ecosystem below to expand exact setup instructions:

<details open>
<summary><strong>⚡ Universal 1-Command Install (<code>npx skills</code> or Built-in CLI)</strong></summary>

<br />

Install directly via the open [`agentskills.io`](https://agentskills.io) CLI:
```bash
npx skills add mocasus/unprompted
```

Or clone once and use the zero-dependency universal installer for **any project** or **all global agents on your machine**:
```bash
git clone https://github.com/mocasus/unprompted.git
cd unprompted

# Install globally across Antigravity, Hermes Agent, OpenClaw, Claude Code & Codex:
node scripts/install.mjs --global

# Install into a specific web project (including styles/unprompted-tokens.css):
node scripts/install.mjs --target /path/to/your-web-app --with-tokens
```

</details>

<details>
<summary><strong>🪐 Google Antigravity (<code>.agents/skills/</code> + <code>GEMINI.md</code>)</strong></summary>

<br />

```bash
# Workspace-scoped (checks into Git for your team):
node scripts/install.mjs --target /path/to/project --agents antigravity --with-tokens

# Machine-global (~/.gemini/config/skills/unprompted):
node scripts/install.mjs --global --agents antigravity
```
Antigravity uses progressive disclosure: `SKILL.md` metadata stays lightweight at startup, loading `references/` and running `scripts/slop-audit.mjs` automatically whenever you ask for web UI work.

</details>

<details>
<summary><strong>🏛️ Hermes Agent (<code>~/.hermes/skills/design/unprompted</code>)</strong></summary>

<br />

```bash
node scripts/install.mjs --global --agents hermes
```
Installs the self-contained `agentskills.io`-compliant bundle (`SKILL.md`, `references/`, `assets/`, `scripts/`) directly under `~/.hermes/skills/design/unprompted/`.

</details>

<details>
<summary><strong>🦞 OpenClaw (Skill + <code>SOUL.md</code> &amp; <code>AGENTS.md</code> Taste Fragments)</strong></summary>

<br />

```bash
# 1. Install skill into ~/.openclaw/skills/unprompted:
node scripts/install.mjs --global --agents openclaw

# 2. (Optional) Inject anti-slop taste & workflow discipline into your OpenClaw persona:
cat adapters/openclaw/SOUL.fragment.md >> ~/.openclaw/workspace/SOUL.md
cat adapters/openclaw/AGENTS.fragment.md >> ~/.openclaw/workspace/AGENTS.md
```
Includes `.clawhubignore` and `metadata.openclaw` frontmatter ready for ClawHub publishing.

</details>

<details>
<summary><strong>🧡 Claude Code &amp; OpenAI Codex</strong></summary>

<br />

```bash
# Global install (~/.claude/skills/unprompted & ~/.codex/skills/unprompted):
node scripts/install.mjs --global --agents claude,codex

# Or per-project (.claude/skills/unprompted + CLAUDE.md + AGENTS.md):
node scripts/install.mjs --target /path/to/project --agents claude,codex
```

</details>

<details>
<summary><strong>🖱️ Cursor, GitHub Copilot, Windsurf, Cline, Kiro &amp; Trae</strong></summary>

<br />

```bash
# Pick one or combine multiple editors/agents:
node scripts/install.mjs --target /path/to/project --agents cursor,copilot,windsurf,cline,kiro,trae
```
| Target | Generated File | Behavior |
| :--- | :--- | :--- |
| **Cursor** | `.cursor/rules/unprompted.mdc` | Auto-activates via frontend file `globs` (`*.tsx`, `*.css`, `*.astro`, etc.) |
| **Copilot** | `.github/copilot-instructions.md` | Appends safely without overwriting existing repo instructions |
| **Windsurf / Cline** | `.windsurfrules` / `.clinerules` | Enforces 5-Phase Craft Protocol + `slop-audit` verification |
| **Kiro / Trae** | `.kiro/steering/unprompted-design.md` / `.trae/rules/project_rules.md` | File-matched steering rules |

</details>

---

## Curated OKLCH Palettes & Typography

Never pair `#ffffff` glare with `#000000` or drown dark mode in `#0f172a` slate + `#6366f1` indigo. `unprompted` ships four calibrated tinted neutral palettes (`90%` surface/ink budget, `<= 10%` single purposeful accent) plus fluid `clamp()` optical type scales:

![4 Curated Tinted OKLCH Palettes](./docs/assets/palettes.svg)

<details>
<summary><strong>▶ View ready-to-paste CSS Custom Properties (<code>assets/tokens.css</code> preview)</strong></summary>

<br />

```css
:root {
  --bg-canvas: oklch(0.973 0.007 85);       /* #f7f5f0 — warm editorial paper */
  --bg-surface: oklch(0.991 0.004 85);      /* #fdfcfa — elevated sheet */
  --fg-primary: oklch(0.205 0.012 65);      /* #181614 — calibrated carbon ink */
  --fg-secondary: oklch(0.415 0.014 68);    /* #524e48 — secondary prose */
  --border-hairline: rgba(24, 22, 20, 0.12);
  --accent: oklch(0.545 0.195 32);          /* #d43d22 — editorial vermilion */

  --font-display: "Instrument Serif", "Newsreader", Georgia, serif;
  --font-sans: "Plus Jakarta Sans", "Inter Tight", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", "IBM Plex Mono", ui-monospace, monospace;
}
```
Full light + dark tokens live in [`skills/unprompted/assets/tokens.css`](./skills/unprompted/assets/tokens.css), paired with a live `100/100 Grade A` showcase in [`skills/unprompted/assets/reference-patterns.html`](./skills/unprompted/assets/reference-patterns.html).

</details>

---

## Automated Slop Linter (`slop-audit.mjs`)

Zero npm packages. Pure Node.js (`>= 18`). Scans `.html`, `.css`, `.scss`, `.jsx`, `.tsx`, `.vue`, `.svelte`, and `.astro` in milliseconds.

```bash
# Human-readable Craft Score report (0–100, Grade A–F)
node skills/unprompted/scripts/slop-audit.mjs ./src

# Strict mode for CI pipelines (exit code 1 on warnings or errors)
node skills/unprompted/scripts/slop-audit.mjs ./src --strict

# Structured JSON output for autonomous agent self-fix loops
node skills/unprompted/scripts/slop-audit.mjs ./src --json
```

<details>
<summary><strong>▶ Inspect all 12 Slop Audit Rule IDs &amp; Severities</strong></summary>

<br />

| Rule ID | Severity | What It Catches |
| :--- | :--- | :--- |
| `SLOP-COL-001` | `ERROR` | Indigo / violet / purple / pink Tailwind or CSS gradient chains |
| `SLOP-COL-002` | `WARN` | Overused default AI hex codes (`#6366f1`, `#8b5cf6`, `#a855f7`, `#ec4899`) |
| `SLOP-COL-003` | `ERROR` | Rainbow gradient-clipped transparent text (`bg-clip-text text-transparent`) |
| `SLOP-VIS-001` | `ERROR` | Decorative floating `blur-3xl` glow blobs |
| `SLOP-VIS-002` | `WARN` | Excessive glassmorphism (`backdrop-blur` stacked `>= 3` times per file) |
| `SLOP-LAY-001` | `WARN` | Card-prison repetition (`rounded-2xl/3xl + shadow` `>= 3` times per file) |
| `SLOP-TYP-001` | `WARN` | Large display headings (`text-5xl+`) missing tight optical tracking |
| `SLOP-MOT-001` | `WARN` | `transition-all` layout-thrashing anti-pattern |
| `SLOP-MOT-002` | `WARN` | Rubbery whole-card `hover:scale-105+` bounce |
| `SLOP-CPY-001` | `ERROR` | Banned AI marketing clichés (*"Supercharge"*, *"Unlock the power"*, *"Seamlessly"*, etc.) |
| `SLOP-CPY-002` | `ERROR` | Decorative emoji crutches (`✨`, `🚀`, `⚡`, `🔥`) in UI markup |
| `SLOP-CPY-003` | `ERROR` | Unfinished placeholder copy (`Lorem ipsum`, `Acme Corp`, `John Doe`, `example.com`) |

Add `/* slop-audit-ignore */` or `<!-- slop-audit-ignore -->` on a line to suppress an intentional exception.

</details>

<details>
<summary><strong>▶ Preview sample terminal output (Fail vs. Pass)</strong></summary>

<br />

```text
==================================================================
 UNPROMPTED // SLOP AUDIT REPORT
==================================================================
 Files scanned : 1
 Craft Score   : 100 / 100 (Grade A)
 Diagnostics   : 0 error(s), 0 warning(s)
------------------------------------------------------------------
 PASS — Zero AI slop patterns detected. Ship with confidence.
==================================================================
```

</details>

---

## Repository Map

```text
unprompted/
├── AGENTS.md                                     # Universal root operating rules
├── docs/assets/                                  # Adaptive light/dark SVG banners & diagrams
├── skills/unprompted/                            # Open agentskills.io bundle
│   ├── SKILL.md                                  # 5-Phase Craft Protocol (Antigravity / Hermes / OpenClaw)
│   ├── references/
│   │   ├── manifesto-and-banned-patterns.md      # Complete AI cliché ban list & replacements
│   │   ├── typography-and-color-tokens.md        # Tinted OKLCH palettes, font pairings & clamp() scales
│   │   └── layouts-and-microinteractions.md      # Asymmetric splits, 1px hairline grids & tactile motion
│   ├── assets/
│   │   ├── tokens.css                            # Production light/dark CSS custom properties
│   │   └── reference-patterns.html               # Standalone 100/100 Grade A live showcase
│   └── scripts/slop-audit.mjs                    # Zero-dependency automated UI linter
├── adapters/                                     # Drop-in rule configs for 11+ AI coding agents
├── scripts/install.mjs                           # Safe project & global cross-agent installer
└── test/run-tests.mjs                            # Automated test suite
```

## Contributing & Testing

```bash
npm test
```

MIT © [mocasus](https://github.com/mocasus)
