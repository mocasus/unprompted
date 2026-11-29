# Hermes Agent Integration (`unprompted`)

`unprompted` follows the open `agentskills.io` progressive disclosure standard used natively by **Hermes Agent**.

## Option 1 — Automatic Install via `install.mjs`
From the root of `unprompted`:
```bash
node scripts/install.mjs --global --agents hermes
```
This installs the self-contained skill directly into:
```text
~/.hermes/skills/design/unprompted/
├── SKILL.md
├── references/
├── assets/
└── scripts/slop-audit.mjs
```

## Option 2 — Manual Copy / Symlink
```bash
mkdir -p ~/.hermes/skills/design
cp -R skills/unprompted ~/.hermes/skills/design/unprompted
```

Hermes Agent automatically indexes `name` and `description` from `SKILL.md` at session startup and loads `references/` + runs `scripts/slop-audit.mjs` on demand whenever you ask it to design or build a website.
