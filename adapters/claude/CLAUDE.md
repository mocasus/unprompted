# CLAUDE.md — Unprompted Web Design Guidelines

When building, styling, or refactoring web UIs in this project:

- Read `.claude/skills/unprompted/SKILL.md` (or `.agents/skills/unprompted/SKILL.md`) before generating frontend components or stylesheets.
- **Banned AI Slop**:
  - No indigo/violet/purple/pink gradients (`from-indigo-*`, `via-purple-*`, `#6366f1`, `#8b5cf6`), rainbow `bg-clip-text text-transparent` headings, or `blur-3xl` glow orbs.
  - No generic `[✨ Badge] + [Centered H1] + [2 Buttons] + [3 Equal Icon Cards]` layouts or `rounded-2xl shadow-lg` card prisons.
  - No `transition-all` or `hover:scale-105` card bounce.
  - No hollow buzzwords (*"Supercharge"*, *"Unlock the power"*, *"Seamlessly"*, *"Revolutionize"*, *"Next-generation"*), emoji crutches (`✨`, `🚀`, `⚡`, `🔥`), or `Lorem ipsum` / `Acme Corp` placeholders.
- **Required Craft**:
  - Define tinted OKLCH neutral surfaces + a single restrained accent (`<= 10%` viewport) in CSS custom properties first.
  - Pair contrasting display, body, and monospace fonts; use tight negative tracking on display headings, `65ch` max prose measure, `1px` hairlines, and `tabular-nums` on metrics/tables.
  - Verify modified frontend files with `node .claude/skills/unprompted/scripts/slop-audit.mjs <path>` (or `.agents/skills/unprompted/scripts/slop-audit.mjs`) before finishing.
