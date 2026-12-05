# AGENTS.md — Unprompted v4 Direction Protocol

Whenever creating, styling, refactoring, or reviewing a website, landing page, web application, component library, or CSS/Tailwind stylesheet in this workspace, follow the **Unprompted Direction Protocol**: define a direction, build against it, prove the result, and report what was checked.

## 1. Direction first (`D-01`)

- Obey `DESIGN.md` or an existing design system if present.
- If neither exists on a greenfield UI task, commit to one archetype: `atelier`, `ledger`, `press`, `instrument`, `nordic`, `brutalist`, or `glass`.
- Never ship a token-free surface. If no direction exists, label the output `DRAFT (NO DESIGN.MD)` and keep it non-shippable.
- Define palette roles, type, spacing, surfaces, radius, imagery, icons, density, motion, and one ownable element before writing UI.

## 2. Build against 6 contracts (67 checks)

- **Direction (`D-01…D-12`)**: one palette, one type system, one surface/radius language, consistent imagery and icons, one motion language, one ownable idea.
- **Structure (`S-01…S-12`)**: one focal point, a hero with a job, grouping by space/hairlines/tonal steps, varied rhythm, deliberate alignment, responsive priority, no overflow, sane stacking, complete states.
- **Words (`W-01…W-10`)**: concrete language, no invented proof, specific CTAs, human cadence, no placeholders or emoji crutches, useful error/empty copy, localization-safe, consistent voice.
- **Access (`A-01…A-12`)**: contrast, keyboard, focus-visible, landmarks, accessible names and roles, forms, non-color states, touch targets, reduced motion, media alternatives, table semantics, zoom/reflow.
- **Motion & Media (`M-01…M-10`)**: explicit transitions, no card bounce, no decorative glow, stable assets, controlled fonts, asset/performance budgets, media controls, offscreen pause, one primary motion.
- **Evidence (`E-01…E-11`)**: audit run, 320/768/1440/1920 screenshots, contrast proof, keyboard proof, overflow proof, state proof, clean console, CLS proof, link integrity, complete report, re-audit.

## 3. Defaults that fail immediately

- Default indigo/violet/purple/pink gradients or gradient-clipped headings (`D-02`).
- Cookie-cutter hero: badge → centered H1 → two buttons → three cards, or uppercase slash eyebrow + italic accent word + fake live telemetry (`S-02`).
- Card prison: every item wrapped in identical rounded shadow cards (`S-03`).
- Three text families, more than four weights, or more than six rendered sizes per view (`D-03`).
- `transition: all`, hover card scale, floating blur orbs, or competing infinite loops (`M-01`, `M-02`, `M-03`, `D-11`).
- Hype vocabulary, invented metrics/testimonials, generic repeated CTAs, placeholder copy (`W-01…W-06`).
- Missing focus rings, placeholder-only labels, color-only errors, small touch targets (`A-03`, `A-06`, `A-07`, `A-08`).
- Claiming `PASS` while evidence is missing (`E-01…E-11`).

## 4. Evidence gate

Run the audit on changed UI/copy files when Node.js is available:

```bash
node skills/unprompted/scripts/slop-audit.mjs <changed-files>
```

Close substantive deliveries with:

```text
UNPROMPTED DIRECTION REPORT
- Direction : DESIGN.md | archetype:ledger | DRAFT
- Contracts : D 12/12 · S 12/12 · W 10/10 · A 12/12 · M 10/10 · E 11/11
- Status    : PASS 67 · N/A 0 · WAIVED 0 · FAIL 0 · UNVERIFIED 0
- Automated : 25/25 run · 25 PASS · 0 FAIL
- Evidence  : 42/42 verified · 42 PASS · 0 FAIL
- N/A       : none
- Waivers   : none
- Verdict   : PASS
```

- `N/A` requires proof of absence; never a silent skip.
- A waiver must name rule, scope, reason, and expiry (`@unprompted-waive` or `unprompted.waivers.json`).
- Strict mode fails on any waiver or unverified evidence.
- Never print `PASS` for an evidence rule that was not verified; use `INCOMPLETE`.

## 5. Subskills

Load the focused skill when the task matches:

- `unprompted-direction` — `DESIGN.md`, archetypes, tokens, contrast validation.
- `unprompted-ui` — composition, surfaces, typography, motion, Core Web Vitals.
- `unprompted-copywriting` — headlines, microcopy, errors, empty states.
- `unprompted-a11y` — contrast, keyboard, focus, forms, landmarks, media, tables, zoom.
- `unprompted-mobile` — responsive reflow, touch targets, data density.
- `unprompted-code` — comment hygiene and source tells.
- `unprompted-telegram` — `BOT.md` specs, inline keyboard budgets, Rich Messages, Mini Apps, Stars, 20 TG checks.
