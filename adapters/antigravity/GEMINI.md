# GEMINI.md — Unprompted Anti-Slop Web Design Rule (Antigravity)

When designing, coding, or refactoring frontend interfaces in this workspace:

1. **Activate Skill**: Load `.agents/skills/unprompted/SKILL.md` (if installed) and execute the 5-Phase Craft Protocol before writing UI markup.
2. **Eliminate AI Slop Tells**:
   - No indigo/violet/purple/pink default gradients (`from-indigo-*`, `via-purple-*`, `#6366f1`, `#8b5cf6`), rainbow `bg-clip-text text-transparent` headings, or floating `blur-3xl` glow blobs.
   - No centered `[✨ Sparkle Pill] + [H1] + [2 Buttons] + [3 Rounded-2xl Shadow Cards]` templates or repetitive card prisons.
   - No `transition-all` or `hover:scale-105` card bounce; honor `prefers-reduced-motion`.
   - No AI buzzwords (*"Supercharge"*, *"Unlock the power"*, *"Seamlessly"*, *"Revolutionize"*, *"Elevate"*, *"Next-generation"*), emoji bullets (`✨`, `🚀`, `⚡`, `🔥`), or `Lorem ipsum` / `Acme Corp` placeholders.
3. **Craft Standards**:
   - Use tinted OKLCH neutrals (warm paper light or architectural obsidian dark) with a single restrained accent (`<= 10%` viewport).
   - Pair contrasting display + UI + monospace fonts; tighten display tracking (`-0.025em` to `-0.04em`), cap body width at `65ch`, and enforce `tabular-nums` on numbers.
4. **Automated Audit**: Run `node .agents/skills/unprompted/scripts/slop-audit.mjs <target>` before finishing frontend edits and resolve all errors.
