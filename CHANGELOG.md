# Changelog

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
