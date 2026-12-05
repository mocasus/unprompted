# unprompted-telegram Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship `unprompted-telegram`, an eighth skill that designs Telegram bots from a `BOT.md` spec and audits the result with 20 deterministic rules.

**Architecture:** The skill is markdown references plus one zero-dependency Node auditor. The auditor lives outside the 67-check Direction Protocol and exposes its own report, CLI subcommand, MCP tool, and fixtures.

**Tech Stack:** Node 20 ESM, `node:` builtins only, headless Chrome for the docs card, existing `test/run-tests.mjs` harness.

**Spec:** `specs/2026-12-05-telegram-direction-protocol.md`

## Global Constraints

- Node `>=20`, zero npm dependencies, ESM, `node:` imports only.
- Skill frontmatter contract: `name` equals the folder, `version: 4.0.0`, `license: MIT`, `compatibility`, `metadata.author/category/repository/openclaw.emoji`.
- Rule IDs are `TG-01…TG-20`; they never enter `AUTO_CHECKS`, `EVIDENCE_CHECKS`, or `CONTRACTS`.
- Auditor exit codes: `0` clean, `1` findings, `2` bad input.
- `docs/` must stay at audit score 100 with zero findings.
- No emoji in skill body copy; no invented API methods.

## Review Focus

- Empty target list: must print usage and exit 2, not crash.
- Unknown file extension: skipped silently, never counted as scanned.
- `--init` over an existing `BOT.md`: refuses without `--force`.
- Windows paths: report paths POSIX-relative like `slop-audit.mjs`.
- Ambiguous framework shapes: must warn, never hard-fail a clean bot.

---

### Task 1: Skill package and references

**Files:** `skills/unprompted-telegram/SKILL.md`, `skills/unprompted-telegram/references/{bot-md,inline-keyboards,rich-messages,mini-apps,payments-stars,anti-patterns}.md`

- [ ] Write the six reference cards and the skill body.
- [ ] Verify frontmatter parses against the test contract.

### Task 2: Auditor

**Files:** create `skills/unprompted-telegram/scripts/telegram-audit.mjs`, fixtures `test/fixtures/telegram-bot-slop.ts`, `test/fixtures/telegram-bot-clean.ts`

- [ ] Implement `auditTelegram`, rule table, report, `--json`, `--strict`, `--init`, `--force`.
- [ ] Fixtures: slop triggers all 20 IDs; clean yields zero.

### Task 3: CLI, MCP, tests

- [ ] `cli/index.mjs`: import runner, dispatch `telegram`, help line.
- [ ] `mcp/server.mjs`: sixth tool `unprompted_telegram`.
- [ ] `test/run-tests.mjs`: 7→8 skills, 5→6 tools, new Telegram test.

### Task 4: Registration and prose sweep

- [ ] `scripts/install.mjs` `ALL_SKILLS`.
- [ ] README/AGENTS/rules/reference-patterns/CONTRIBUTING/issue template/marketplace descriptions.

### Task 5: Docs card

- [ ] `docs/assets/telegram.png` generated on-brand.
- [ ] `data.json` `beyondSkills` + `workspaceFiles`; nav label.

### Task 6: Verify and commit

- [ ] `npm test`, `node skills/unprompted/scripts/slop-audit.mjs docs`, `node skills/unprompted-telegram/scripts/telegram-audit.mjs test/fixtures`.
- [ ] Commit and push.
