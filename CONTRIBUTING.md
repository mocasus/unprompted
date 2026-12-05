# Contributing to `unprompted`

Thank you for helping eliminate AI slop across interfaces, prose, and code.

## Reporting a Rule Gap or False Positive
If an AI agent shipped an unmistakable slop pattern that `unprompted` missed—or if `slop-audit.mjs` flagged valid human-crafted code—open an issue using the **Rule Gap** or **Bug Report** template and include:
1. Minimal before/after snippet reproducing the pattern.
2. Which skill (`unprompted`, `unprompted-ui`, `unprompted-copywriting`, `unprompted-a11y`, `unprompted-mobile`, `unprompted-code`, `unprompted-telegram`) owns the concern.
3. Why the pattern harms clarity, usability, or craft (not merely personal taste).

## Pull Request Checklist
1. **No Rule Duplication**: The 67 v4 checks (`D-01`–`E-11`) live once in `skills/unprompted/SKILL.md` (mirrored concisely in standalone `unprompted.md`). Domain skills reference contract rules by ID rather than pasting duplicate definitions.
2. **Zero Runtime Dependencies**: CLI scripts (`cli/`, `scripts/`, `skills/*/scripts/`) must run on stock Node.js `>= 20` standard library modules only.
3. **Practice What We Preach**: Write direct, plain sentences in docs and rules—no AI buzzwords, no decorative emoji spam, no filler intros.
4. **Run Verification**:
   ```bash
   npm test
   ```
   All tests must pass on both Linux/macOS and Windows.
