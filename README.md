# unprompted

> **Make AI-generated websites look human-directed—never prompted.**
>
> Universal Anti-Slop Web Design Skill, Rules, Reference Tokens, and Automated UI Linter for AI coding agents.

[**English**](./README.md) | [**Bahasa Indonesia**](./README.id.md)

---

## The Problem: Why Every AI Website Looks the Same

Ask almost any coding agent for a landing page or web app and you get the same statistical median within seconds:
- Indigo-to-purple-to-pink neon gradients (`from-indigo-500 via-purple-500 to-pink-500`) and floating `blur-3xl` glow orbs.
- `[✨ Sparkle Pill Badge] -> [Centered Rainbow H1] -> [2 Centered Buttons] -> [3 Identical Rounded-2xl Shadow Cards]`.
- Uncalibrated single-font `Inter` soup without optical tracking, paired with `transition-all hover:scale-105` card bounce.
- Hollow SaaS buzzwords: *"Supercharge your workflow"*, *"Unlock the power of..."*, *"Seamlessly integrate"*, and emoji bullet spam (`🚀`, `⚡`, `🔥`).

**`unprompted`** cures AI UI slop at the workflow level—combining a strict **5-Phase Craft Protocol**, a surgical **Banned Patterns Manifesto**, copyable **OKLCH Tokens & Editorial Layouts**, and a zero-dependency **Automated Slop Linter (`slop-audit.mjs`)** that grades frontend code before your agent finishes its turn.

---

## Supported AI Agents & Ecosystems

Built on the open [`agentskills.io`](https://agentskills.io) progressive disclosure specification plus native rule adapters:

| Agent / Tool | Native Integration Included |
| :--- | :--- |
| **Google Antigravity** | `.agents/skills/unprompted/` + `GEMINI.md` / `AGENTS.md` |
| **Hermes Agent** | `~/.hermes/skills/design/unprompted/` (`agentskills.io` spec) |
| **OpenClaw** | `~/.openclaw/skills/unprompted/`, `AGENTS.md` + `SOUL.md` fragments, `.clawhubignore` |
| **Claude Code** | `.claude/skills/unprompted/` + `CLAUDE.md` |
| **OpenAI Codex** | `.agents/skills/unprompted/` / `~/.codex/skills/unprompted/` + `AGENTS.md` |
| **Cursor** | `.cursor/rules/unprompted.mdc` (auto-scoped to frontend globs) |
| **GitHub Copilot** | `.github/copilot-instructions.md` |
| **Windsurf / Cline / Kiro / Trae** | `.windsurfrules`, `.clinerules`, `.kiro/steering/`, `.trae/rules/` |

---

## Quick Start

### Option 1 — Install via `npx skills` (`agentskills.io` ecosystem)
```bash
npx skills add mocasus/unprompted
```

### Option 2 — Universal Installer (Project or Global)
Clone once and install into **any project** or **globally across all agents on your machine**:

```bash
git clone https://github.com/mocasus/unprompted.git
cd unprompted

# Install globally for Antigravity, Hermes Agent, OpenClaw, Claude Code, and Codex:
node scripts/install.mjs --global

# Or install into a specific web project (with tokens.css included):
node scripts/install.mjs --target /path/to/your-web-app --with-tokens

# Or target specific agents only:
node scripts/install.mjs --target /path/to/your-web-app --agents antigravity,hermes,openclaw,cursor
```

### Option 3 — OpenClaw Workspace (`SOUL.md` + `AGENTS.md`)
Copy the skill to `~/.openclaw/skills/unprompted` (via `--global` above) and optionally append aesthetic taste directives to your OpenClaw persona:
```bash
cat adapters/openclaw/SOUL.fragment.md >> ~/.openclaw/workspace/SOUL.md
cat adapters/openclaw/AGENTS.fragment.md >> ~/.openclaw/workspace/AGENTS.md
```

---

## Automated Slop Linter (`slop-audit.mjs`)

Run the zero-dependency Node.js CLI scanner against any file or frontend directory (`.html`, `.css`, `.scss`, `.jsx`, `.tsx`, `.vue`, `.svelte`, `.astro`):

```bash
# Human-readable report + Craft Score (0–100, Grade A–F)
node skills/unprompted/scripts/slop-audit.mjs ./src

# Strict mode (fail CI on warnings as well as errors)
node skills/unprompted/scripts/slop-audit.mjs ./src --strict

# JSON output for AI agent loops or CI pipelines
node skills/unprompted/scripts/slop-audit.mjs ./src --json
```

### What `slop-audit` Catches
| Rule ID | Severity | Pattern Detected |
| :--- | :--- | :--- |
| `SLOP-COL-001` | `ERROR` | Default AI indigo/violet/purple/pink gradient chains |
| `SLOP-COL-002` | `WARN` | Overused default AI hex codes (`#6366f1`, `#8b5cf6`, `#a855f7`, `#ec4899`) |
| `SLOP-COL-003` | `ERROR` | Rainbow gradient-clipped transparent text (`bg-clip-text text-transparent`) |
| `SLOP-VIS-001` | `ERROR` | Decorative floating `blur-3xl` glow orbs |
| `SLOP-VIS-002` | `WARN` | Excessive glassmorphism (`backdrop-blur` stacked `>= 3` times per file) |
| `SLOP-LAY-001` | `WARN` | Card-prison repetition (`rounded-2xl/3xl + shadow` `>= 3` times per file) |
| `SLOP-TYP-001` | `WARN` | Large display headings (`text-5xl+`) missing tight optical tracking |
| `SLOP-MOT-001` | `WARN` | `transition-all` layout-thrashing anti-pattern |
| `SLOP-MOT-002` | `WARN` | Rubbery whole-card `hover:scale-105+` bounce |
| `SLOP-CPY-001` | `ERROR` | Banned AI marketing clichés (*"Supercharge"*, *"Unlock the power"*, *"Seamlessly"*, etc.) |
| `SLOP-CPY-002` | `ERROR` | Emoji crutches (`✨`, `🚀`, `⚡`, `🔥`) inside UI markup |
| `SLOP-CPY-003` | `ERROR` | Placeholder leftovers (`Lorem ipsum`, `Acme Corp`, `John Doe`, `example.com`) |

Suppress an intentional single-line exception by adding `/* slop-audit-ignore */` or `<!-- slop-audit-ignore -->`.

---

## Repository Architecture

```text
unprompted/
├── AGENTS.md                                     # Universal operating rules
├── skills/
│   └── unprompted/
│       ├── SKILL.md                              # 5-Phase Craft Protocol (agentskills.io + Hermes + OpenClaw)
│       ├── references/
│       │   ├── manifesto-and-banned-patterns.md  # Complete AI cliché ban list & human replacements
│       │   ├── typography-and-color-tokens.md    # Tinted OKLCH palettes, font pairings & clamp() scales
│       │   └── layouts-and-microinteractions.md  # Asymmetric heroes, 1px hairline grids & tactile motion
│       ├── assets/
│       │   ├── tokens.css                        # Production light/dark CSS custom properties
│       │   └── reference-patterns.html           # Live 100/100 Grade A reference composition
│       └── scripts/
│           └── slop-audit.mjs                    # Zero-dependency automated UI linter
├── adapters/                                     # Drop-in rule files for 10+ coding agents
├── scripts/
│   └── install.mjs                               # Project & global cross-agent installer
└── test/
    └── run-tests.mjs                             # Automated verification suite
```

---

## Verification

```bash
npm test
```

## License

MIT © [mocasus](https://github.com/mocasus)
