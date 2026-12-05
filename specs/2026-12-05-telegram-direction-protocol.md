# unprompted-telegram — design

Date: 2026-12-05
Status: awaiting approval

## Intent

The package stops at web UI. Agents asked to build Telegram bots and Mini Apps
get no direction, no keyboard discipline, and no evidence gate. This adds an
eighth skill that makes Telegram product design a first-class domain: a spec
protocol (`BOT.md`), reference cards for the current Bot API, and a
deterministic auditor wired into the CLI and MCP server.

Why now: Bot API 10.3 (2026-08-24) shipped Rich Messages and ephemeral messages,
and Mini Apps now expose safe-area, fullscreen, and theme contracts. Most
tutorials still teach `sendMessage` plus a wall of commands.

## Goals

- Design a bot from scratch before writing handlers: roles, command surface,
  screen inventory, keyboard map, data model, failure states, monetization.
- Make inline keyboards a design system, not ad-hoc arrays.
- Cover Rich Messages 10.3 including streaming drafts and ephemeral replies.
- Cover Mini Apps: `initData` verification, theme params, main/back buttons,
  safe areas, viewport, haptics.
- Prove the result with a deterministic audit, the same way the UI protocol does.

## Non-goals

- Generating a runnable bot. No framework lock-in, no grammY/aiogram scaffold.
- Replacing the 67-check Direction Protocol. Telegram gets its own rule family.
- Live Telegram API calls. The auditor is static and offline.

## Anti-goals

- A rule pack that fires on every project (noise kills adoption).
- Copy-pasted API dumps. Every rule must name a failure the reader can picture.
- A skill that only says "use inline keyboards". Layout, budget, and states must
  be concrete.

## Approach

Three were considered:

1. Docs-only skill. Cheap, but nothing verifies the output.
2. Skill + standalone auditor wired to CLI and MCP. **Chosen.**
3. Plus a framework scaffolder. Highest surface area, locks the package to
   grammY/aiogram versions, and duplicates what the frameworks already do.

The auditor stays outside the D/S/W/A/M/E contracts. New Telegram rule IDs
would otherwise force changes to `AUTO_CHECKS`, `EVIDENCE_CHECKS`, `CONTRACTS`,
waivers, and report totals, and tests #6 and #7 pin those numbers.

## Components

### 1. Skill — `skills/unprompted-telegram/`

```
SKILL.md
references/
  bot-md.md            spec template + worked example
  inline-keyboards.md  callback budget, grid, router, states
  rich-messages.md     10.3 blocks, streaming drafts, fallback
  mini-apps.md         initData, theme, buttons, safe area, viewport
  payments-stars.md    invoices, 10s pre-checkout window, idempotency
  anti-patterns.md     bot slop with before/after
scripts/telegram-audit.mjs
```

`SKILL.md` frontmatter follows the existing contract: `name` equals the folder,
`version: 4.0.0`, `license: MIT`, `compatibility`, `metadata.author/category/
repository/openclaw.emoji`.

### 2. Auditor — `TG-01…TG-20`

Zero dependencies, Node builtins only, ESM, exported functions plus a guarded
CLI entry, matching `slop-audit.mjs` conventions.

| ID | Severity | Check |
|---|---|---|
| TG-01 | ERROR | `callback_data` literal exceeds 64 bytes |
| TG-02 | ERROR | `callback_data` interpolates free user text |
| TG-03 | ERROR | callback handler never calls `answerCallbackQuery` |
| TG-04 | WARN | inline row wider than 3 buttons |
| TG-05 | WARN | more than 12 buttons without a pagination helper |
| TG-06 | ERROR | URL button is not `https://` |
| TG-07 | ERROR | bot token literal or client-side token reference |
| TG-08 | WARN | webhook configured without `secret_token` |
| TG-09 | WARN | Mini App never calls `WebApp.ready()` |
| TG-10 | WARN | Mini App hardcodes colors instead of theme params |
| TG-11 | WARN | Mini App CSS has no safe-area inset |
| TG-12 | ERROR | `initData` sent to a backend with no HMAC check |
| TG-13 | WARN | MainButton submit has no busy/disable guard |
| TG-14 | ERROR | invoices used with no `pre_checkout_query` handler |
| TG-15 | WARN | `successful_payment` handled without an idempotency key |
| TG-16 | WARN | `sendRichMessageDraft` streaming without throttling |
| TG-17 | WARN | rich message with no `sendMessage` fallback |
| TG-18 | ERROR | `parse_mode` with raw interpolation |
| TG-19 | WARN | navigation deletes and resends instead of editing |
| TG-20 | WARN | broadcast loop without delay or 429 handling |

Output mirrors the audit: file/line, severity, message, fix, plus
`Bot Score = 100 − 10·errors − 4·warnings` and a verdict. Flags: `--json`,
`--strict`, `--init [path]`, `--help`. Exit 0 clean, 1 findings, 2 bad input.
`--init` writes a `BOT.md` skeleton from the template; it does not generate code.

### 3. CLI

`unprompted telegram <paths>` dispatches to the auditor. Help entry added next to
`audit`/`contrast`. No change to `ALL_SKILLS` routing.

### 4. MCP

Sixth tool `unprompted_telegram` with `paths`, `code`, `strict`. Handler imports
the auditor and returns the same JSON. Tests #12 counts move 5 -> 6.

### 5. Registration and prose

- `scripts/install.mjs` — append to `ALL_SKILLS`.
- `test/run-tests.mjs` — 7 -> 8 skills, 5 -> 6 MCP tools.
- Prose lists: `README.md`, `README.id.md`, `AGENTS.md`, `rules/AGENTS.md`,
  `skills/unprompted/SKILL.md`, `reference-patterns.html`, `CONTRIBUTING.md`,
  `.github/ISSUE_TEMPLATE/rule_gap.yml`, marketplace descriptions.
- Docs: `beyondSkills` + `workspaceFiles` entries in `data.json`, nav label,
  `docs/assets/telegram.png` (generated, on-brand), footer count.

### 6. Tests

- `test/fixtures/telegram-bot-slop.ts` triggers all 20 rules.
- `test/fixtures/telegram-bot-clean.ts` produces zero findings.
- New test asserts the rule set, score, exit codes, and that `--init` emits a
  parseable `BOT.md`.
- Existing tests #6 and #14 must stay at 100/100, so no new scanner touches the
  web fixtures or `docs/`.

## Decisions left to the builder

- Exact copy of each rule's `message` and `fix`.
- Whether `--init` prompts interactively or writes a static skeleton (static
  first, prompts later).
- Card artwork composition for `docs/assets/telegram.png`.

## Risks

- Regex-level static analysis misses framework abstractions. Mitigation:
  conservative patterns, WARN for heuristics, `--strict` for CI.
- API drift. Mitigation: the auditor targets stable structures (keyboard shape,
  callbacks, initData) rather than method signatures.
- Skill count churn across ten prose lists. Mitigation: one sweep commit.
