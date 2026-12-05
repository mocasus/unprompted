# Changelog

## 4.3.3 — 2026-12-05

### Changed

- README explains the installer flags: `--agents` selects the integration, while `--global` and `--target .` select the scope.
- README and GUIDE explain `during`, `after`, and `ask` in a comparison table, including where each preference is stored.

### Verification

- `node test/run-tests.mjs`: 18/18 tests pass.

### Published

- `unprompted-ai@4.3.3` is live on npm (`latest`); a clean install reports `4.3.3` and serves the new README.

## 4.3.2 — 2026-12-05

### Changed

- Install docs split into three doors: marketplace commands, installer flags, and a single file for web chats.
- Every platform row uses its official mark, and the Antigravity mark is centered in its chip.

### Fixed

- README logos rendered at roughly 2 px on GitHub because the SVGs had no intrinsic size. Each asset now carries a 24×24 canvas.
- Package metadata matches the current surface: 7 archetypes, the 67-check gate, 6 MCP tools, and the platforms the installer supports.

### Verification

- `node test/run-tests.mjs`: 18/18 tests pass.
- Both READMEs render 15/15 marks at 20×20 on GitHub.

### Published

- `unprompted-ai@4.3.2` is live on npm (`latest`); the tarball serves 55 files at 116 kB.

## 4.3.1 — 2026-12-05

### Fixed

- `bin` entries are stored without a leading `./` so npm 11 publishing no longer rewrites the manifest.
- `repository.url` uses the `git+https://` form npm expects.
- Republished because the npm registry accepted 4.3.0 with a 202 but never served its tarball.

### Verification

- `node test/run-tests.mjs`: 18/18 tests pass.

### Published

- `unprompted-ai@4.3.1` is live on npm; `npm install -g unprompted-ai` exposes the `unprompted` bin.

## 4.3.0 — 2026-12-05

### Added

- `telegram --init BOT.md --ask` interviews the four decisions that shape a bot (name, one job, success metric, non-goal) and writes a `BOT.md` that already validates. Without a TTY it falls back to the static skeleton.

### Verification

- `node test/run-tests.mjs`: 18/18 tests pass.

## 4.2.0 — 2026-12-05

### Added

- `telegram --spec BOT.md` cross-checks every code `callback_data` against the spec keyboard map and reports drift as `SB-01` to `SB-03`.
- Audited starter assets: `miniapp-shell.html`, `miniapp-verify.mjs`, and `keyboard-router.ts`, all at 100/100.
- `spec` input on the `unprompted_telegram` MCP tool.

### Changed

- `TG-02` now targets user-supplied text instead of any interpolation, and the keyboard parser ignores `${...}` braces.
- Package and all 22 manifests are bumped to 4.2.0.

### Verification

- `node test/run-tests.mjs`: 18/18 tests pass.
- Starter assets score 100/100; the spec bridge flags drift on the slop fixture.

## 4.1.0 — 2026-12-05

### Added

- Eighth skill `unprompted-telegram`: the `BOT.md` direction protocol plus six reference cards covering inline keyboard budgets, Rich Messages 10.3, Mini App verification, Stars payments, and bot anti-patterns.
- A 20-rule Telegram auditor (`TG-01` to `TG-20`) with a deterministic Bot Score, `--json`, and `--strict`.
- `unprompted telegram` CLI subcommand and `unprompted_telegram` MCP tool.
- `telegram --validate BOT.md` spec gate and `telegram --init` skeleton generation.
- Docs skill card, workspace entry, and a generated Telegram surface illustration.

### Changed

- Package and all 22 manifests are bumped to 4.1.0.
- Brand assets ship as transparent PNGs: `logo.png` for light surfaces and `logo-inverse.png` for dark ones.
- Telegram rules stay outside the `D/S/W/A/M/E` contracts, so the 67-check totals and waivers are unchanged.

### Verification

- `node test/run-tests.mjs`: 17/17 tests pass.
- Slop fixtures trip 20/20 TG rules; the clean fixture scores 100/100.

## 4.0.0 — 2026-12-04

### Added

- The 67-check Direction Protocol across Direction, Structure, Words, Access, Motion & Media, and Evidence contracts.
- Evidence gate with `PASS`, `N/A`, `WAIVED`, `FAIL`, and `UNVERIFIED` statuses, plus the `INCOMPLETE` verdict.
- 25 automated checks and 42 evidence checks, including waivers and strict mode.
- Glass archetype, bringing the built-in set to seven.
- Inline snippet auditing through `auditSource()` for MCP clients.

### Changed

- Public reports now use `UNPROMPTED DIRECTION REPORT`; the v3 `U-xx` rule IDs are retired.
- Core skill, standalone edition, subskills, agent rules, CLI, MCP server, docs, and fixtures are aligned to v4.
- Package and all 21 plugin, skill, and registry manifests are bumped to 4.0.0.

### Verification

- `node test/run-tests.mjs`: 15/15 tests pass.
