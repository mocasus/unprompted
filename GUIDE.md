# unprompted — Complete Guide

This guide walks through how `unprompted` works, how `DESIGN.md` supplies visual direction, how `During` and `After` modes operate, and how to install, update, or remove `unprompted` across every supported AI coding agent.

---

## 1. Filter vs. Visual Direction (`DESIGN.md`)

`unprompted` solves two distinct problems with two distinct mechanisms:

1. **The Filter (`unprompted` core + domain skills)**: Eliminates statistical AI clichés—indigo-purple gradients, glowing blur orbs, centered 3-card hero stacks, invented metrics, hype vocabulary, low-contrast labels, clipped mobile tables, and Captain-Obvious comments.
2. **The Direction (`DESIGN.md` + `unprompted-direction`)**: Supplies positive visual identity—surface polarity, tinted neutral tokens, primary accent, font pairings, grid proportions, and motion rules.

Why keep them separate? Because a filter that prescribes one fixed palette turns every website into the *same* new template. Keeping aesthetic direction inside each repository's own `DESIGN.md` ensures a developer observability tool, a literary journal, and a banking portal look nothing alike—while none of them contain AI slop.

- **If `DESIGN.md` is present**: The agent follows it strictly (`D-01`) and filters out any slop patterns.
- **If `DESIGN.md` is absent**: Ask your agent *"Use `unprompted-direction` to create a `DESIGN.md` for this project"*, or let `unprompted` build a clean monochrome structural draft marked `DRAFT (NO DESIGN.MD)`.

---

## 2. Usage Modes (`During` vs. `After` vs. `Ask`)

`unprompted` supports three operating modes. All three run the same checks and produce the same report format; the mode only decides **when** they run.

- **`during` (Build Mode)**: Guides work as it is written and closes substantive responses with the `UNPROMPTED DIRECTION REPORT`.
- **`after` (Audit Mode)**: Audits existing UI, copy, or source files without rewriting them unasked. Returns a numbered findings list (`[D-xx] file:line`), waits for your approval on which items to fix, then applies the approved fixes and prints the follow-up Direction Report.
- **`ask` (Default if unset)**: Asks once at the start of a session which mode you want.

Save a persistent preference globally (`~/.unprompted/settings.json`) or per project (`.unpromptedrc.json`):

```bash
# Save globally:
npx github:mocasus/unprompted --mode during
npx github:mocasus/unprompted --mode after
npx github:mocasus/unprompted --mode ask

# Save per project while installing its skills:
npx github:mocasus/unprompted --target . --agents qoder --mode after
```

---

## 3. Install, Update, and Remove by Agent

### Where Each Agent Reads Skills & Pointers

| Agent | Project Skill Path | Global Skill Path | Session Pointer |
| :--- | :--- | :--- | :--- |
| **Antigravity** | `.agents/skills/` | `~/.gemini/config/skills/` | `GEMINI.md` / `AGENTS.md` |
| **Claude Code** | `.claude/skills/` | `~/.claude/skills/` | `CLAUDE.md` |
| **Codex** | `.agents/skills/` | `~/.codex/skills/` | `AGENTS.md` |
| **Cursor** | `.agents/skills/` | `~/.agents/skills/` | `.cursor/rules/unprompted.mdc` |
| **Hermes Agent** | `.agents/skills/` | `~/.hermes/skills/design/` | `SKILL.md` progressive discovery |
| **OpenClaw** | `skills/` & `.agents/skills/` | `~/.openclaw/skills/` | `AGENTS.md` & `SOUL.md` |
| **Cline** | `.agents/skills/` | `~/.agents/skills/` | `.clinerules` |
| **GitHub Copilot** | `.agents/skills/` | `~/.agents/skills/` | `.github/copilot-instructions.md` |
| **Windsurf** | `.agents/skills/` | `~/.agents/skills/` | `.windsurfrules` |
| **Kiro** | `.agents/skills/` | `~/.agents/skills/` | `.kiro/steering/unprompted-design.md` |
| **Trae** | `.agents/skills/` | `~/.trae/rules/` | `.trae/rules/project_rules.md` |
| **Qwen Code** | `.qwen/skills/` | `~/.qwen/skills/` | `QWEN.md` |
| **Qoder / Kimi / Amp / OpenCode** | `.agents/skills/` | `~/.agents/skills/` | `AGENTS.md` / native plugin |

### Install via Interactive CLI
```bash
npx github:mocasus/unprompted
```

### Install Non-Interactively
```bash
# Global install across all detected agents on your machine:
npx github:mocasus/unprompted --global

# Install specific skills into a single project + copy tokens.css:
npx github:mocasus/unprompted --target ./my-app --skills unprompted,unprompted-ui,unprompted-direction --with-tokens
```

### Update an Existing Installation
```bash
npx github:mocasus/unprompted --update
```
If you installed via a native plugin manager (`agy plugin`, Claude `/plugin`, Codex, Cursor, Cline, Kimi), update through that agent's plugin manager and start a new session.

### Remove `unprompted`
```bash
# Remove from current project:
npx github:mocasus/unprompted --remove --target ./my-app

# Remove global skill folders:
npx github:mocasus/unprompted --remove --global
```

---

## 4. Automated CLI Gates

### UI & Markup Slop Linter (`slop-audit.mjs`)
```bash
node skills/unprompted/scripts/slop-audit.mjs ./src
node skills/unprompted/scripts/slop-audit.mjs ./src --strict
node skills/unprompted/scripts/slop-audit.mjs ./src --json
```

### WCAG 2.2 Contrast Verifier (`contrast-check.mjs`)
```bash
node skills/unprompted-a11y/scripts/contrast-check.mjs --fg "#524e48" --bg "#f7f5f0"
node skills/unprompted-a11y/scripts/contrast-check.mjs --css ./skills/unprompted/assets/tokens.css
```
