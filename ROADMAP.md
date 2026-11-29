# Roadmap

## v2.0.0 (Current)
- **Seven Modular Skills**: Split into `unprompted` (36 core rules + 3 tiers + Delivery Gate), `unprompted-ui`, `unprompted-direction` (`DESIGN.md` authoring & enforcement), `unprompted-copywriting`, `unprompted-a11y` (with zero-dependency WCAG 2.2 `contrast-check.mjs`), `unprompted-mobile`, and `unprompted-code`.
- **Standalone Single-File Filter**: Added root `unprompted.md` for zero-install web chat sessions.
- **Native Plugin Doors**: Added native manifests for Antigravity (`plugin.json`), Claude Code (`.claude-plugin/`), Codex (`.codex-plugin/`), Cursor (`.cursor-plugin/`), Cline (`.cline-plugin/`), Kimi Code (`.kimi-plugin/`), Qoder (`.qoder-plugin/`), plus Hermes Agent and OpenClaw support.
- **Interactive CLI Wizard**: Added `cli/index.mjs` with automatic agent detection across 18 environments, `during`/`after` mode persistence, `--update`, and `--remove`.
- **Rendered Visual Proof**: Added real browser-rendered Before/After comparisons across UI (including filter-only and direction-only partial states), copywriting, accessibility, mobile reflow, and code hygiene.

## v1.0.0
- Initial `agentskills.io` release with anti-slop manifesto, OKLCH token sheets, reference HTML patterns, multi-agent rule adapters, and zero-dependency `slop-audit.mjs` CLI linter.

---

## Planned Next

### v2.1.0 — Computed DOM & Reference Spec Extractor
- **URL / Screenshot -> `DESIGN.md` Extractor**: Measure computed typography scales, OKLCH color clusters, border radii, and spacing rhythms from a reference site or local prototype directly into a clean `DESIGN.md` + `tokens.css`.
- **Headless Overflow & Tap-Target Gate**: Optional headless browser check verifying zero horizontal scroll at `320px`/`375px`/`768px` and flagging touch targets smaller than `44x44 CSS px`.

### v2.2.0 — Zero-Dependency Stdio MCP Server
- Expose `slop_audit`, `contrast_check`, and `validate_design_md` directly over Model Context Protocol (`stdio`) so agents without shell access can run deterministic verification gates inline.
