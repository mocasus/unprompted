const state = {
  data: null,
  activeArchetype: "atelier",
  activeTier: "all",
  ruleQuery: "",
  lastGateText: ""
};

function parseHex(hex) {
  const clean = String(hex || "").trim().replace(/^#/, "");
  if (!/^[0-9a-fA-F]{3}$|^[0-9a-fA-F]{6}$/.test(clean)) return null;
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  return {
    r: parseInt(full.slice(0, 2), 16),
    g: parseInt(full.slice(2, 4), 16),
    b: parseInt(full.slice(4, 6), 16)
  };
}

function rgbToHex(r, g, b) {
  const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
  return (
    "#" +
    [clamp(r), clamp(g), clamp(b)]
      .map((n) => n.toString(16).padStart(2, "0"))
      .join("")
  );
}

function relativeLuminance({ r, g, b }) {
  const toLinear = (c) => {
    const s = c / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

function contrastRatio(rgbA, rgbB) {
  const l1 = relativeLuminance(rgbA);
  const l2 = relativeLuminance(rgbB);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

function rgbToHsl({ r, g, b }) {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  if (max === min) return { h: 0, s: 0, l };
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;
  if (max === rn) h = (gn - bn) / d + (gn < bn ? 6 : 0);
  else if (max === gn) h = (bn - rn) / d + 2;
  else h = (rn - gn) / d + 4;
  return { h: h / 6, s, l };
}

function hslToRgb({ h, s, l }) {
  if (s === 0) {
    const v = Math.round(l * 255);
    return { r: v, g: v, b: v };
  }
  const hue2rgb = (p, q, t) => {
    let tt = t;
    if (tt < 0) tt += 1;
    if (tt > 1) tt -= 1;
    if (tt < 1 / 6) return p + (q - p) * 6 * tt;
    if (tt < 1 / 2) return q;
    if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
    return p;
  };
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  return {
    r: Math.round(hue2rgb(p, q, h + 1 / 3) * 255),
    g: Math.round(hue2rgb(p, q, h) * 255),
    b: Math.round(hue2rgb(p, q, h - 1 / 3) * 255)
  };
}

// Binary-search lightness while preserving original hue & saturation so brand tint stays intact
function solveAccessibleHex(fgRgb, bgRgb, targetRatio) {
  if (contrastRatio(fgRgb, bgRgb) >= targetRatio) {
    return rgbToHex(fgRgb.r, fgRgb.g, fgRgb.b);
  }
  const hsl = rgbToHsl(fgRgb);
  const bgLum = relativeLuminance(bgRgb);
  const tryDirection = (darken) => {
    let low = darken ? 0 : hsl.l;
    let high = darken ? hsl.l : 1;
    let best = null;
    for (let i = 0; i < 28; i++) {
      const mid = (low + high) / 2;
      const cand = hslToRgb({ h: hsl.h, s: hsl.s, l: mid });
      if (contrastRatio(cand, bgRgb) >= targetRatio) {
        best = cand;
        if (darken) low = mid;
        else high = mid;
      } else if (darken) {
        high = mid;
      } else {
        low = mid;
      }
    }
    return best;
  };

  const preferDarken = bgLum > 0.35;
  const primary = tryDirection(preferDarken) || tryDirection(!preferDarken);
  return primary ? rgbToHex(primary.r, primary.g, primary.b) : preferDarken ? "#000000" : "#ffffff";
}

let toastTimer = null;
function announceCopy(message) {
  const el = document.getElementById("copy-toast");
  if (!el) return;
  el.textContent = message;
  el.classList.add("visible");
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("visible"), 2200);
}

async function copyText(text, label) {
  await navigator.clipboard.writeText(text);
  announceCopy(`Copied ${label}`);
}

function buildDesignMdForArchetype(arch) {
  const fgRgb = parseHex(arch.tokens["--fg-primary"]);
  const bgRgb = parseHex(arch.tokens["--bg-canvas"]);
  const ratio = contrastRatio(fgRgb, bgRgb).toFixed(2);
  return [
    `# DESIGN.md — ${arch.name} Project`,
    "",
    "## 1. Aesthetic Point of View",
    `- **Archetype**: ${arch.name} — ${arch.subtitle} (\`${arch.key}\`)`,
    `- **Domain Fit**: ${arch.bestFor}`,
    `- **Surface Polarity**: ${arch.polarity}`,
    "",
    "## 2. Color Tokens (90% Neutral / 10% Accent)",
    `- \`--bg-canvas\`: \`${arch.tokens["--bg-canvas"]}\``,
    `- \`--bg-surface\`: \`${arch.tokens["--bg-surface"]}\``,
    `- \`--bg-subtle\`: \`${arch.tokens["--bg-subtle"]}\``,
    `- \`--fg-primary\`: \`${arch.tokens["--fg-primary"]}\` (${ratio}:1 on canvas)`,
    `- \`--fg-secondary\`: \`${arch.tokens["--fg-secondary"]}\``,
    `- \`--fg-muted\`: \`${arch.tokens["--fg-muted"]}\``,
    `- \`--border-hairline\`: \`${arch.tokens["--border-hairline"]}\``,
    `- \`--accent\`: \`${arch.tokens["--accent"]}\``,
    `- \`--accent-fg\`: \`${arch.tokens["--accent-fg"]}\``,
    "",
    "## 3. Typography & Optical Rules",
    `- **Display Font**: \`${arch.fonts.display}\` — tight leading, optical negative tracking`,
    `- **Body / UI Font**: \`${arch.fonts.sans}\` — 62ch max reading measure`,
    `- **Monospace Font**: \`${arch.fonts.mono}\` — \`tabular-nums\` on all metrics and tables`,
    "",
    "## 4. Spatial Grid & Geometry",
    `- **Primary Layout Motif**: ${arch.motif}`,
    `- **Corner Radius Scale**: \`${arch.radii.sm}\` controls, \`${arch.radii.md}\` containers`,
    "- **Responsive Reflow**: 320px–1920px+ with zero horizontal scroll and 44px minimum touch targets.",
    "",
    "## 5. Motion & Affordances",
    "- Explicit compositor/color transitions only (never `transition-all`), `translateY(1px)` active press, `2px` `:focus-visible` ring, and `prefers-reduced-motion: reduce`.",
    "",
    "## 6. Anti-Patterns Specific to This Brand",
    "- Enforce /unprompted rules U-01 through U-40 (zero neon purple gradients, zero sparkle SVGs, zero emoji crutches, zero invented metrics)."
  ].join("\n");
}

function buildTokensCssForArchetype(arch, format = "css") {
  const t = arch.tokens;
  if (format === "tailwind") {
    return [
      `/* Generated by /unprompted (${arch.name} · Tailwind CSS v4) */`,
      `@import "tailwindcss";`,
      "",
      "@theme {",
      `  --color-canvas: ${t["--bg-canvas"]};`,
      `  --color-surface: ${t["--bg-surface"]};`,
      `  --color-subtle: ${t["--bg-subtle"]};`,
      `  --color-ink: ${t["--fg-primary"]};`,
      `  --color-ink-secondary: ${t["--fg-secondary"]};`,
      `  --color-ink-muted: ${t["--fg-muted"]};`,
      `  --color-hairline: ${t["--border-hairline"]};`,
      `  --color-accent: ${t["--accent"]};`,
      `  --color-accent-fg: ${t["--accent-fg"]};`,
      `  --font-display: ${arch.fonts.display};`,
      `  --font-sans: ${arch.fonts.sans};`,
      `  --font-mono: ${arch.fonts.mono};`,
      `  --radius-sm: ${arch.radii.sm};`,
      `  --radius-md: ${arch.radii.md};`,
      "}"
    ].join("\n");
  }

  if (format === "shadcn") {
    return [
      `/* Generated by /unprompted (${arch.name} · shadcn/ui WCAG 2.2 Theme) */`,
      ":root {",
      `  --background: ${t["--bg-canvas"]};`,
      `  --foreground: ${t["--fg-primary"]};`,
      `  --card: ${t["--bg-surface"]};`,
      `  --card-foreground: ${t["--fg-primary"]};`,
      `  --popover: ${t["--bg-surface"]};`,
      `  --popover-foreground: ${t["--fg-primary"]};`,
      `  --primary: ${t["--accent"]};`,
      `  --primary-foreground: ${t["--accent-fg"]};`,
      `  --secondary: ${t["--bg-subtle"]};`,
      `  --secondary-foreground: ${t["--fg-primary"]};`,
      `  --muted: ${t["--bg-subtle"]};`,
      `  --muted-foreground: ${t["--fg-muted"]};`,
      `  --accent: ${t["--bg-subtle"]};`,
      `  --accent-foreground: ${t["--fg-primary"]};`,
      `  --border: ${t["--border-hairline"]};`,
      `  --input: ${t["--border-hairline"]};`,
      `  --ring: ${t["--accent"]};`,
      `  --radius: ${arch.radii.md};`,
      "}"
    ].join("\n");
  }

  const lines = [":root {"];
  for (const [k, v] of Object.entries(t)) {
    lines.push(`  ${k}: ${v};`);
  }
  lines.push(`  --font-display: ${arch.fonts.display};`);
  lines.push(`  --font-sans: ${arch.fonts.sans};`);
  lines.push(`  --font-mono: ${arch.fonts.mono};`);
  lines.push(`  --radius-sm: ${arch.radii.sm};`);
  lines.push(`  --radius-md: ${arch.radii.md};`);
  lines.push("}");
  return lines.join("\n");
}

function autoFixSourceInBrowser(sourceText) {
  const hasFocus = /focus-visible:|focus:ring|:focus-visible/.test(sourceText);
  const lines = sourceText.split(/\r?\n/);
  const out = [];
  let fixes = 0;

  for (let i = 0; i < lines.length; i++) {
    let line = lines[i];
    if (/^\s*\/\/\s*[=*-]{10,}\s*$/.test(line)) {
      const mid = lines[i + 1] || "";
      const bot = lines[i + 2] || "";
      if (/^\s*\/\//.test(mid) && /^\s*\/\/\s*[=*-]{10,}\s*$/.test(bot)) {
        fixes++;
        i += 2;
        continue;
      }
      fixes++;
      continue;
    }

    const before = line;
    if (Array.isArray(state.data.fixEmojis)) {
      for (const em of state.data.fixEmojis) {
        if (line.includes(em)) {
          line = line.split(em).join("").replace(/\s{2,}/g, " ");
        }
      }
    }
    if (/\btransition-all\b/.test(line)) {
      line = line.replace(/\btransition-all\b/g, "transition-colors");
    }
    if (/\bhover:scale-(?:105|110)\b/.test(line)) {
      line = line.replace(/\s*\bhover:scale-(?:105|110)\b/g, "");
    }
    if (!hasFocus && /\boutline-none\b/.test(line) && !/focus-visible:/.test(line)) {
      line = line.replace(/\boutline-none\b/g, "outline-none focus-visible:outline-2 focus-visible:outline-offset-2");
    }
    if (/(?<![a-z]:)\bh-screen\b/.test(line)) {
      line = line.replace(/(?<![a-z]:)\bh-screen\b/g, "min-h-dvh");
    }
    if (line !== before) fixes++;
    out.push(line);
  }
  return { output: out.join("\n"), fixes };
}

function applyArchetype(key) {
  const arch = state.data.archetypes[key];
  if (!arch) return;
  state.activeArchetype = key;

  const root = document.documentElement;
  for (const [prop, val] of Object.entries(arch.tokens)) {
    root.style.setProperty(prop, val);
  }
  root.style.setProperty("--font-display", arch.fonts.display);
  root.style.setProperty("--font-sans", arch.fonts.sans);
  root.style.setProperty("--font-mono", arch.fonts.mono);
  root.style.setProperty("--radius-sm", arch.radii.sm);
  root.style.setProperty("--radius-md", arch.radii.md);

  for (const btn of document.querySelectorAll("[data-archetype]")) {
    btn.setAttribute("aria-pressed", btn.dataset.archetype === key ? "true" : "false");
  }

  document.getElementById("spec-name").textContent = `${arch.name} — ${arch.subtitle}`;
  document.getElementById("spec-polarity").textContent = arch.polarity;
  document.getElementById("spec-fonts").textContent = arch.fonts.displayLabel;
  document.getElementById("spec-radii").textContent = `${arch.radii.sm} controls · ${arch.radii.md} panels`;
  document.getElementById("spec-bestfor").textContent = arch.bestFor;
  document.getElementById("spec-cli-cmd").textContent = `npx github:mocasus/unprompted init-design --archetype ${arch.key} --with-tokens`;

  const bgRgb = parseHex(arch.tokens["--bg-canvas"]);
  const fgRgb = parseHex(arch.tokens["--fg-primary"]);
  const mutedRgb = parseHex(arch.tokens["--fg-muted"]);
  const accRgb = parseHex(arch.tokens["--accent"]);
  const accFgRgb = parseHex(arch.tokens["--accent-fg"]);

  const chips = [
    {
      bg: arch.tokens["--bg-canvas"],
      fg: arch.tokens["--fg-primary"],
      label: "Canvas",
      hex: arch.tokens["--bg-canvas"],
      ratio: `${contrastRatio(fgRgb, bgRgb).toFixed(1)}:1`
    },
    {
      bg: arch.tokens["--bg-surface"],
      fg: arch.tokens["--fg-primary"],
      label: "Ink",
      hex: arch.tokens["--fg-primary"],
      ratio: `${contrastRatio(fgRgb, parseHex(arch.tokens["--bg-surface"])).toFixed(1)}:1`
    },
    {
      bg: arch.tokens["--bg-canvas"],
      fg: arch.tokens["--fg-muted"],
      label: "Muted",
      hex: arch.tokens["--fg-muted"],
      ratio: `${contrastRatio(mutedRgb, bgRgb).toFixed(1)}:1`
    },
    {
      bg: arch.tokens["--accent"],
      fg: arch.tokens["--accent-fg"],
      label: "Accent",
      hex: arch.tokens["--accent"],
      ratio: `${contrastRatio(accFgRgb, accRgb).toFixed(1)}:1`
    }
  ];

  const strip = document.getElementById("token-strip");
  strip.innerHTML = "";
  for (const ch of chips) {
    const div = document.createElement("div");
    div.className = "token-chip tabular";
    div.style.backgroundColor = ch.bg;
    div.style.color = ch.fg;
    div.innerHTML = `<strong>${ch.label}</strong><br>${ch.hex}<br>${ch.ratio}`;
    strip.appendChild(div);
  }
}

function runBrowserLinter(sourceText) {
  const lines = sourceText.split(/\r?\n/);
  const findings = [];
  const labeledIds = new Set();
  for (const m of sourceText.matchAll(/<label\b[^>]*\b(?:for|htmlFor)\s*=\s*["']([^"']+)["']/gi)) {
    labeledIds.add(m[1]);
  }

  const isLineInputLabeled = (idx) => {
    const cur = lines[idx];
    if (/\baria-label(?:ledby)?\s*=/.test(cur)) return true;
    const idMatch = cur.match(/\bid\s*=\s*["']([^"']+)["']/i);
    if (idMatch && labeledIds.has(idMatch[1])) return true;
    if (/<label\b(?![^>]*\b(?:for|htmlFor)\s*=)/i.test(cur)) return true;
    for (let k = idx - 1; k >= Math.max(0, idx - 4); k--) {
      if (/<\/label>|<input\b/i.test(lines[k])) break;
      if (/<label\b(?![^>]*\b(?:for|htmlFor)\s*=)/i.test(lines[k])) return true;
    }
    return false;
  };

  for (const rule of state.data.linterRules) {
    if (
      rule.requiresMissing &&
      rule.id !== "SLOP-A11Y-002" &&
      sourceText.toLowerCase().includes(rule.requiresMissing.toLowerCase())
    ) {
      continue;
    }
    const regex = new RegExp(rule.pattern, rule.flags || "");
    for (let i = 0; i < lines.length; i++) {
      if (regex.test(lines[i])) {
        if (rule.id === "SLOP-A11Y-002" && isLineInputLabeled(i)) continue;
        findings.push({
          id: rule.id,
          core: rule.core,
          severity: rule.severity,
          line: i + 1,
          message: rule.message,
          fix: rule.fix
        });
      }
    }
  }

  let penalty = 0;
  let errors = 0;
  let warnings = 0;
  const tier1Failed = new Set();
  const tier2Failed = new Set();

  for (const f of findings) {
    if (f.severity === "ERROR") {
      penalty += 15;
      errors++;
      tier1Failed.add(f.core);
    } else {
      penalty += 6;
      warnings++;
      tier2Failed.add(f.core);
    }
  }

  const score = Math.max(0, 100 - penalty);
  const grade =
    score >= 95 ? "A" : score >= 85 ? "B" : score >= 72 ? "C" : score >= 55 ? "D" : "F";
  const verdict = errors === 0 && warnings === 0 ? "PASS" : "FAIL";

  const gate = [
    "UNPROMPTED DELIVERY GATE",
    `- Direction : DESIGN.md applied (${state.activeArchetype})`,
    `- Tier 1    : ${tier1Failed.size === 0 ? "PASS" : `FAIL (${[...tier1Failed].join(", ")})`}`,
    `- Tier 2    : ${tier2Failed.size === 0 ? "PASS" : `FAIL (${[...tier2Failed].join(", ")})`}`,
    `- Audit CLI : ${score}/100 Grade ${grade} (${errors} errors, ${warnings} warnings)`,
    `- Verdict   : ${verdict}`
  ].join("\n");

  state.lastGateText = gate;

  document.getElementById("audit-score").textContent = `${score}/100 · Grade ${grade}`;
  const verdictEl = document.getElementById("audit-verdict");
  verdictEl.textContent = verdict === "PASS" ? "PASS · SHIP READY" : `FAIL · ${findings.length} ISSUE(S)`;
  verdictEl.className = `verdict-tag ${verdict === "PASS" ? "verdict-pass" : "verdict-fail"}`;
  document.getElementById("audit-bar").style.width = `${score}%`;
  document.getElementById("audit-gate").textContent = gate;

  const list = document.getElementById("audit-findings");
  list.innerHTML = "";
  if (findings.length === 0) {
    const li = document.createElement("li");
    li.textContent = "Zero anti-slop violations detected across 25 UI, SVG, copywriting, accessibility, mobile, and code checks.";
    list.appendChild(li);
  } else {
    for (const f of findings) {
      const li = document.createElement("li");
      li.innerHTML = `<div><span class="finding-code tabular">[${f.id} · ${f.core}] Line ${f.line}</span> — ${f.message}</div><div class="finding-fix">${f.fix}</div>`;
      list.appendChild(li);
    }
  }
}

function updateContrastWorkbench() {
  const fgInput = document.getElementById("fg-hex");
  const bgInput = document.getElementById("bg-hex");
  const fgPicker = document.getElementById("fg-picker");
  const bgPicker = document.getElementById("bg-picker");

  const fgRgb = parseHex(fgInput.value);
  const bgRgb = parseHex(bgInput.value);
  if (!fgRgb || !bgRgb) return;

  const normFg = rgbToHex(fgRgb.r, fgRgb.g, fgRgb.b);
  const normBg = rgbToHex(bgRgb.r, bgRgb.g, bgRgb.b);
  fgPicker.value = normFg;
  bgPicker.value = normBg;

  const ratio = contrastRatio(fgRgb, bgRgb);
  const aaBody = ratio >= 4.5;
  const aaaBody = ratio >= 7.0;
  const aaLarge = ratio >= 3.0;

  const specimen = document.getElementById("contrast-specimen");
  specimen.style.backgroundColor = normBg;
  specimen.style.color = normFg;

  document.getElementById("contrast-ratio").textContent = `${ratio.toFixed(2)} : 1`;
  document.getElementById("wcag-aa").textContent = aaBody ? "PASS (>= 4.5)" : "FAIL (< 4.5)";
  document.getElementById("wcag-aaa").textContent = aaaBody ? "PASS (>= 7.0)" : "FAIL (< 7.0)";
  document.getElementById("wcag-large").textContent = aaLarge ? "PASS (>= 3.0)" : "FAIL (< 3.0)";

  const solverBox = document.getElementById("solver-box");
  if (aaaBody) {
    solverBox.innerHTML = "<strong>WCAG 2.2 AAA Verified.</strong> Foreground and background exceed 7.0:1 for continuous prose.";
  } else {
    const aaFix = solveAccessibleHex(fgRgb, bgRgb, 4.52);
    const aaaFix = solveAccessibleHex(fgRgb, bgRgb, 7.05);
    const aaFixRatio = contrastRatio(parseHex(aaFix), bgRgb).toFixed(2);
    const aaaFixRatio = contrastRatio(parseHex(aaaFix), bgRgb).toFixed(2);

    solverBox.innerHTML = `
      <div><strong>Hue-Preserving Auto-Solver:</strong> Nearest accessible foreground tokens keeping your original hue:</div>
      <div class="solver-actions">
        ${!aaBody ? `<button type="button" class="btn tabular" data-apply-fg="${aaFix}">Apply AA ${aaFix} (${aaFixRatio}:1)</button>` : ""}
        <button type="button" class="btn tabular" data-apply-fg="${aaaFix}">Apply AAA ${aaaFix} (${aaaFixRatio}:1)</button>
      </div>
    `;
    for (const b of solverBox.querySelectorAll("[data-apply-fg]")) {
      b.addEventListener("click", () => {
        fgInput.value = b.dataset.applyFg;
        updateContrastWorkbench();
      });
    }
  }
}

function renderRulesLedger() {
  const tbody = document.getElementById("rules-tbody");
  const q = state.ruleQuery.trim().toLowerCase();
  const filtered = state.data.rulesCatalog.filter((r) => {
    const tierOk = state.activeTier === "all" || String(r.tier) === state.activeTier;
    const queryOk =
      !q ||
      r.id.toLowerCase().includes(q) ||
      r.domain.toLowerCase().includes(q) ||
      r.title.toLowerCase().includes(q) ||
      r.summary.toLowerCase().includes(q);
    return tierOk && queryOk;
  });

  document.getElementById("rules-count").textContent = `Showing ${filtered.length} of 40 rules`;
  tbody.innerHTML = "";
  for (const r of filtered) {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td class="rule-id tabular">${r.id}</td>
      <td><span class="tier-badge tabular">Tier ${r.tier}</span></td>
      <td>${r.domain}</td>
      <td><strong>${r.title}</strong> — ${r.summary}</td>
    `;
    tbody.appendChild(tr);
  }
}

function renderInstallMatrix() {
  const container = document.getElementById("install-list");
  container.innerHTML = "";
  for (const item of state.data.installCommands) {
    const card = document.createElement("div");
    card.className = "install-item";
    card.innerHTML = `
      <div class="install-agent">${item.agent}</div>
      <div class="install-cmd-row">
        <code>${item.cmd}</code>
        <button type="button" class="btn">Copy</button>
      </div>
    `;
    card.querySelector("button").addEventListener("click", () => copyText(item.cmd, item.agent));
    container.appendChild(card);
  }
}

async function initStudio() {
  const res = await fetch("./data.json");
  state.data = await res.json();

  const pillContainer = document.getElementById("archetype-pills");
  for (const arch of Object.values(state.data.archetypes)) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pill-btn";
    btn.dataset.archetype = arch.key;
    btn.setAttribute("aria-pressed", arch.key === state.activeArchetype ? "true" : "false");
    btn.innerHTML = `<span class="swatch-dot" style="background:${arch.tokens["--accent"]}"></span>${arch.name}`;
    btn.addEventListener("click", () => applyArchetype(arch.key));
    pillContainer.appendChild(btn);
  }

  applyArchetype("atelier");

  document.getElementById("copy-hero-cli").addEventListener("click", () =>
    copyText("npx github:mocasus/unprompted", "install command")
  );
  document.getElementById("copy-design-md").addEventListener("click", () => {
    const arch = state.data.archetypes[state.activeArchetype];
    copyText(buildDesignMdForArchetype(arch), `${arch.key} DESIGN.md`);
  });
  document.getElementById("copy-tokens-css").addEventListener("click", () => {
    const arch = state.data.archetypes[state.activeArchetype];
    copyText(buildTokensCssForArchetype(arch, "css"), `${arch.key} tokens.css`);
  });
  document.getElementById("copy-tailwind-css").addEventListener("click", () => {
    const arch = state.data.archetypes[state.activeArchetype];
    copyText(buildTokensCssForArchetype(arch, "tailwind"), `${arch.key} Tailwind v4 @theme`);
  });
  document.getElementById("copy-shadcn-css").addEventListener("click", () => {
    const arch = state.data.archetypes[state.activeArchetype];
    copyText(buildTokensCssForArchetype(arch, "shadcn"), `${arch.key} shadcn/ui theme`);
  });
  document.getElementById("copy-gate-btn").addEventListener("click", () =>
    copyText(state.lastGateText, "Delivery Gate report")
  );

  const editor = document.getElementById("linter-input");
  document.getElementById("auto-fix-btn").addEventListener("click", () => {
    const { output, fixes } = autoFixSourceInBrowser(editor.value);
    editor.value = output;
    runBrowserLinter(editor.value);
    announceCopy(fixes > 0 ? `Auto-fixed ${fixes} safe slop pattern(s)` : "No auto-fixable patterns remaining");
  });
  const sampleContainer = document.getElementById("audit-presets");
  for (const [sampleKey, sample] of Object.entries(state.data.auditSamples)) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn";
    btn.textContent = sample.label;
    btn.addEventListener("click", () => {
      editor.value = sample.code;
      runBrowserLinter(editor.value);
    });
    sampleContainer.appendChild(btn);
    if (sampleKey === "rawSlop") {
      editor.value = sample.code;
    }
  }

  let debounceId = null;
  editor.addEventListener("input", () => {
    if (debounceId) clearTimeout(debounceId);
    debounceId = setTimeout(() => runBrowserLinter(editor.value), 90);
  });
  runBrowserLinter(editor.value);

  const fgHex = document.getElementById("fg-hex");
  const bgHex = document.getElementById("bg-hex");
  const fgPicker = document.getElementById("fg-picker");
  const bgPicker = document.getElementById("bg-picker");

  fgHex.addEventListener("input", updateContrastWorkbench);
  bgHex.addEventListener("input", updateContrastWorkbench);
  fgPicker.addEventListener("input", () => {
    fgHex.value = fgPicker.value;
    updateContrastWorkbench();
  });
  bgPicker.addEventListener("input", () => {
    bgHex.value = bgPicker.value;
    updateContrastWorkbench();
  });
  document.getElementById("swap-colors").addEventListener("click", () => {
    const tmp = fgHex.value;
    fgHex.value = bgHex.value;
    bgHex.value = tmp;
    updateContrastWorkbench();
  });
  document.getElementById("test-low-contrast").addEventListener("click", () => {
    fgHex.value = "#8e96a4";
    bgHex.value = "#f6f3ec";
    updateContrastWorkbench();
  });
  document.getElementById("test-active-archetype").addEventListener("click", () => {
    const arch = state.data.archetypes[state.activeArchetype];
    fgHex.value = arch.tokens["--fg-primary"];
    bgHex.value = arch.tokens["--bg-canvas"];
    updateContrastWorkbench();
  });
  updateContrastWorkbench();

  for (const btn of document.querySelectorAll("[data-tier]")) {
    btn.addEventListener("click", () => {
      state.activeTier = btn.dataset.tier;
      for (const peer of document.querySelectorAll("[data-tier]")) {
        peer.setAttribute("aria-pressed", peer === btn ? "true" : "false");
      }
      renderRulesLedger();
    });
  }
  document.getElementById("rule-search").addEventListener("input", (e) => {
    state.ruleQuery = e.target.value;
    renderRulesLedger();
  });

  renderRulesLedger();
  renderInstallMatrix();

  // Interactive Button & Spring Motion Lab wiring
  const morphBtn = document.getElementById("demo-morph-btn");
  const morphLabel = document.getElementById("demo-morph-label");
  const morphKbd = document.getElementById("demo-morph-kbd");
  let morphBusy = false;
  morphBtn.addEventListener("click", () => {
    if (morphBusy) return;
    morphBusy = true;
    morphLabel.textContent = "Signing bundle…";
    morphKbd.style.display = "none";
    setTimeout(() => {
      morphLabel.textContent = "Published · 128ms";
      setTimeout(() => {
        morphLabel.textContent = "Publish release";
        morphKbd.style.display = "inline-flex";
        morphBusy = false;
      }, 1600);
    }, 650);
  });

  const ceramicBtn = document.getElementById("demo-ceramic-btn");
  ceramicBtn.addEventListener("click", () => {
    ceramicBtn.textContent = "Copied · 8f4c2a9";
    setTimeout(() => {
      ceramicBtn.textContent = "Copy SHA · 8f4c2a9";
    }, 1400);
  });

  const segThumb = document.getElementById("demo-seg-thumb");
  const segReadout = document.getElementById("demo-seg-readout");
  const segTargets = ["production-ap-se3", "preview-pr-418", "audit-trail-immutable"];
  for (const tab of document.querySelectorAll("[data-seg-idx]")) {
    tab.addEventListener("click", () => {
      const idx = Number(tab.dataset.segIdx);
      segThumb.style.transform = `translateX(${idx * 100}%)`;
      for (const peer of document.querySelectorAll("[data-seg-idx]")) {
        peer.setAttribute("aria-selected", peer === tab ? "true" : "false");
      }
      segReadout.textContent = `Active target: ${segTargets[idx]} · curve: cubic-bezier(0.16, 1, 0.3, 1)`;
    });
  }

  document.getElementById("copy-button-css").addEventListener("click", () => {
    const cssSnippet = [
      ".btn-machined {",
      "  display: inline-flex;",
      "  align-items: center;",
      "  gap: 0.55rem;",
      "  padding: 0.55rem 0.65rem 0.55rem 0.95rem;",
      "  border-radius: 9px;",
      "  border: 0;",
      "  background: linear-gradient(180deg, #2e2c29 0%, #151413 100%);",
      "  color: #fcfbf8;",
      "  font-weight: 600;",
      "  box-shadow: inset 0 1px 0 rgba(255,255,255,0.22), 0 0 0 1px #0e0d0c, 0 2px 5px rgba(0,0,0,0.18);",
      "  transition: transform 120ms cubic-bezier(0.22, 1, 0.36, 1), filter 140ms cubic-bezier(0.22, 1, 0.36, 1);",
      "}",
      ".btn-machined:active { transform: translateY(1px) scale(0.985); }"
    ].join("\n");
    copyText(cssSnippet, "tactile button CSS");
  });
}

initStudio();
