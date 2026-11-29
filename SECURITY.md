# Security Policy

## Scope
`unprompted` consists of Markdown rulebooks, static CSS/HTML reference assets, and zero-dependency local Node.js CLI scripts (`cli/index.mjs`, `scripts/install.mjs`, `slop-audit.mjs`, and `contrast-check.mjs`). It makes **zero outbound network requests** at runtime and collects **zero telemetry**.

## Reporting a Vulnerability
If you discover a path-traversal issue in the installer, command-injection vector, or prompt-injection risk in any shipped rule/manifest:
1. Do **not** open a public issue containing exploit details.
2. Report privately via [GitHub Security Advisories](https://github.com/mocasus/unprompted/security/advisories/new).
3. Include steps to reproduce and affected version/commit. You will receive an initial response within 72 hours.
