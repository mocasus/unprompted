const state = {
  data: null,
  uiIdx: 0,
  beyondIdx: 0,
  fileIdx: 0,
  stageMode: "craft",
  archetype: "atelier",
  installGroup: "cli",
  lastGate: ""
};

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("visible");
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("visible"), 2000);
}

async function copyText(text, label) {
  await navigator.clipboard.writeText(text);
  showToast(`Copied ${label}`);
}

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
  return "#" + [clamp(r), clamp(g), clamp(b)].map((n) => n.toString(16).padStart(2, "0")).join("");
}

function relativeLuminance({ r, g, b }) {
  const lin = (c) => {
    const s = c / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

function contrastRatio(a, b) {
  const l1 = relativeLuminance(a);
  const l2 = relativeLuminance(b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

function rgbToHsl({ r, g, b }) {
  const rn = r / 255, gn = g / 255, bn = b / 255;
  const max = Math.max(rn, gn, bn), min = Math.min(rn, gn, bn);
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

function solveAccessibleHex(fgRgb, bgRgb, targetRatio) {
  if (contrastRatio(fgRgb, bgRgb) >= targetRatio) return rgbToHex(fgRgb.r, fgRgb.g, fgRgb.b);
  const hsl = rgbToHsl(fgRgb);
  const preferDarken = relativeLuminance(bgRgb) > 0.35;
  const search = (darken) => {
    let low = darken ? 0 : hsl.l;
    let high = darken ? hsl.l : 1;
    let best = null;
    for (let i = 0; i < 26; i++) {
      const mid = (low + high) / 2;
      const cand = hslToRgb({ h: hsl.h, s: hsl.s, l: mid });
      if (contrastRatio(cand, bgRgb) >= targetRatio) {
        best = cand;
        if (darken) low = mid;
        else high = mid;
      } else if (darken) high = mid;
      else low = mid;
    }
    return best;
  };
  const hit = search(preferDarken) || search(!preferDarken);
  return hit ? rgbToHex(hit.r, hit.g, hit.b) : preferDarken ? "#000000" : "#ffffff";
}

/* Section 01: 4-State UI Showcase Switcher */
function setUiShowcaseState(idx) {
  state.uiIdx = idx;
  const item = state.data.uiStates[idx];
  const thumb = document.getElementById("ui-dock-thumb");
  thumb.style.transform = `translateX(${idx * 100}%)`;

  for (const btn of document.querySelectorAll("[data-ui-idx]")) {
    btn.setAttribute("aria-selected", Number(btn.dataset.uiIdx) === idx ? "true" : "false");
  }

  const img = document.getElementById("ui-stage-img");
  img.classList.add("switching");
  setTimeout(() => {
    img.src = item.img;
    document.getElementById("ui-stage-badge").textContent = item.badge;
    document.getElementById("ui-stage-title").textContent = item.title;
    document.getElementById("ui-stage-desc").textContent = item.desc;
    img.onload = () => img.classList.remove("switching");
    setTimeout(() => img.classList.remove("switching"), 90);
  }, 110);
}

/* Section 02: Beyond the UI Switcher */
function setBeyondSkill(idx) {
  state.beyondIdx = idx;
  const sk = state.data.beyondSkills[idx];
  for (const btn of document.querySelectorAll("[data-beyond-idx]")) {
    btn.setAttribute("aria-selected", Number(btn.dataset.beyondIdx) === idx ? "true" : "false");
  }
  const img = document.getElementById("beyond-stage-img");
  img.classList.add("switching");
  setTimeout(() => {
    img.src = sk.img;
    document.getElementById("beyond-rules").textContent = sk.rules;
    document.getElementById("beyond-title").textContent = sk.name;
    document.getElementById("beyond-desc").textContent = sk.summary;
    img.onload = () => img.classList.remove("switching");
    setTimeout(() => img.classList.remove("switching"), 90);
  }, 110);
}

/* Section 03: Interactive Workspace File Tree */
function renderWorkspaceTree() {
  const tree = document.getElementById("ide-tree");
  tree.innerHTML = "";
  let currentGroup = "";
  state.data.workspaceFiles.forEach((file, idx) => {
    if (file.group !== currentGroup) {
      currentGroup = file.group;
      const g = document.createElement("div");
      g.className = "ide-group-title";
      g.textContent = currentGroup;
      tree.appendChild(g);
    }
    const btn = document.createElement("button");
    btn.type = "button";
    btn.role = "tab";
    btn.className = "tree-btn";
    btn.setAttribute("aria-selected", idx === state.fileIdx ? "true" : "false");
    btn.textContent = file.label;
    btn.addEventListener("click", () => {
      state.fileIdx = idx;
      renderWorkspaceTree();
      renderWorkspaceEditor();
    });
    tree.appendChild(btn);
  });
}

function renderWorkspaceEditor() {
  const file = state.data.workspaceFiles[state.fileIdx];
  document.getElementById("ide-active-path").textContent = `project / ${file.path}`;
  const editor = document.getElementById("ide-code");
  editor.innerHTML = file.lines
    .map(
      (ln, i) =>
        `<div class="code-line"><span class="line-num">${i + 1}</span><span>${ln
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")}</span></div>`
    )
    .join("");
}

/* Section 04: Live 3-Stage + 6-Archetype Transformer */
function renderLiveStageCard() {
  const container = document.getElementById("live-stage-card");
  const arch = state.data.archetypes[state.archetype];
  const archBar = document.getElementById("arch-pills");
  archBar.style.opacity = state.stageMode === "craft" ? "1" : "0.4";

  document.getElementById("export-cli-line").textContent =
    `npx github:mocasus/unprompted init-design --archetype ${arch.key} --format shadcn`;

  if (state.stageMode === "slop") {
    const s = state.data.stageDemo.slop;
    container.style.background = "#090d1a";
    container.style.color = "#f8fafc";
    container.innerHTML = `
      <div style="padding:36px 40px;text-align:center;">
        <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:20px;margin-bottom:28px;border-bottom:1px solid rgba(255,255,255,0.08);font-size:0.86rem;">
          <strong>${s.brand}</strong>
          <span style="color:#94a3b8;">${s.nav.join(" · ")}</span>
        </div>
        <span style="display:inline-block;padding:5px 14px;border-radius:999px;background:rgba(139,92,246,0.2);color:#ddd6fe;font-size:0.75rem;font-weight:600;">${s.badge}</span>
        <h3 style="font-size:clamp(1.8rem,3vw,2.6rem);margin:14px auto 10px;max-width:640px;">${s.headline}</h3>
        <p style="color:#94a3b8;max-width:54ch;margin:0 auto 22px;font-size:0.95rem;">${s.body}</p>
        <span style="display:inline-block;padding:10px 24px;border-radius:999px;background:#7c3aed;color:#fff;font-weight:600;font-size:0.88rem;margin-bottom:28px;">${s.cta}</span>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:14px;text-align:left;">
          ${s.cards
            .map(
              (c) => `<div style="padding:18px;border-radius:16px;background:rgba(30,41,59,0.7);border:1px solid rgba(139,92,246,0.3);">
                <strong style="display:block;margin-bottom:4px;">${c.title}</strong>
                <span style="font-size:0.84rem;color:#94a3b8;">${c.desc}</span>
              </div>`
            )
            .join("")}
        </div>
      </div>`;
    return;
  }

  if (state.stageMode === "filtered") {
    const f = state.data.stageDemo.filtered;
    container.style.background = "#111215";
    container.style.color = "#f4f4f5";
    container.innerHTML = `
      <div style="padding:36px 40px;">
        <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:18px;margin-bottom:28px;border-bottom:1px solid #27272a;font-size:0.86rem;">
          <strong>${f.brand}</strong>
          <span style="font-family:var(--font-mono);font-size:0.74rem;color:#a1a1aa;border:1px solid #27272a;padding:4px 10px;border-radius:6px;">${f.badge}</span>
        </div>
        <h3 style="font-family:var(--font-display);font-size:clamp(1.8rem,3vw,2.5rem);letter-spacing:-0.03em;margin:0 0 12px;max-width:580px;">${f.headline}</h3>
        <p style="color:#a1a1aa;max-width:56ch;margin:0 0 24px;font-size:0.96rem;">${f.body}</p>
        <span style="display:inline-block;padding:10px 20px;border-radius:8px;background:#f4f4f5;color:#111215;font-weight:600;font-size:0.86rem;margin-bottom:28px;">${f.cta}</span>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:20px;padding-top:20px;border-top:1px solid #27272a;">
          ${f.notes
            .map(
              (n) => `<div><strong style="display:block;font-size:0.9rem;margin-bottom:4px;">${n.title}</strong><span style="font-size:0.84rem;color:#a1a1aa;">${n.desc}</span></div>`
            )
            .join("")}
        </div>
      </div>`;
    return;
  }

  const c = state.data.stageDemo.craft;
  const t = arch.tokens;
  container.style.background = t["--bg-canvas"];
  container.style.color = t["--fg-primary"];
  container.innerHTML = `
    <div style="padding:38px 42px;font-family:${arch.fonts.sans};">
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:12px;padding-bottom:18px;margin-bottom:30px;border-bottom:1px solid ${t["--border-hairline"]};">
        <strong style="font-family:${arch.fonts.display};font-size:1.35rem;letter-spacing:-0.02em;">${c.brand}</strong>
        <div style="display:flex;gap:20px;font-size:0.85rem;color:${t["--fg-secondary"]};">
          ${c.nav.map((n) => `<span>${n}</span>`).join("")}
        </div>
        <span style="font-family:${arch.fonts.mono};font-size:0.73rem;color:${t["--fg-muted"]};">${arch.name} · ${arch.polarity}</span>
      </div>

      <div style="font-family:${arch.fonts.mono};font-size:0.75rem;text-transform:uppercase;letter-spacing:0.06em;color:${t["--fg-muted"]};margin-bottom:10px;">
        ${c.eyebrow}
      </div>
      <h3 style="font-family:${arch.fonts.display};font-size:clamp(2rem,3.4vw,3rem);font-weight:600;letter-spacing:-0.03em;line-height:1.06;margin:0 0 14px;max-width:640px;">
        ${c.headline}
      </h3>
      <p style="color:${t["--fg-secondary"]};max-width:56ch;margin:0 0 26px;font-size:0.98rem;line-height:1.62;">
        ${c.body}
      </p>
      <span style="display:inline-block;padding:11px 22px;border-radius:${arch.radii.sm};background:${t["--accent"]};color:${t["--accent-fg"]};font-weight:600;font-size:0.88rem;margin-bottom:32px;">
        ${c.cta}
      </span>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:16px;padding-top:18px;border-top:1px solid ${t["--border-hairline"]};font-family:${arch.fonts.mono};font-size:0.78rem;color:${t["--fg-secondary"]};">
        ${c.meta.map((m) => `<div>${m}</div>`).join("")}
      </div>
    </div>`;
}

function buildDesignMd(arch) {
  const t = arch.tokens;
  const ratio = contrastRatio(parseHex(t["--fg-primary"]), parseHex(t["--bg-canvas"])).toFixed(2);
  return [
    `# DESIGN.md — ${arch.name} Project`,
    "",
    "## 1. Aesthetic Point of View",
    `- **Archetype**: ${arch.name} — ${arch.subtitle} (\`${arch.key}\`)`,
    `- **Domain Fit**: ${arch.bestFor}`,
    `- **Surface Polarity**: ${arch.polarity}`,
    "",
    "## 2. Color Tokens (90% Neutral / 10% Accent)",
    `- \`--bg-canvas\`: \`${t["--bg-canvas"]}\``,
    `- \`--bg-surface\`: \`${t["--bg-surface"]}\``,
    `- \`--bg-subtle\`: \`${t["--bg-subtle"]}\``,
    `- \`--fg-primary\`: \`${t["--fg-primary"]}\` (${ratio}:1 on canvas)`,
    `- \`--fg-secondary\`: \`${t["--fg-secondary"]}\``,
    `- \`--fg-muted\`: \`${t["--fg-muted"]}\``,
    `- \`--border-hairline\`: \`${t["--border-hairline"]}\``,
    `- \`--accent\`: \`${t["--accent"]}\``,
    `- \`--accent-fg\`: \`${t["--accent-fg"]}\``,
    "",
    "## 3. Typography & Optical Rules",
    `- **Display**: \`${arch.fonts.display}\``,
    `- **Sans**: \`${arch.fonts.sans}\``,
    `- **Mono**: \`${arch.fonts.mono}\` (\`tabular-nums\`)`,
    "",
    "## 4. Spatial Grid & Geometry",
    `- **Motif**: ${arch.motif}`,
    `- **Radii**: \`${arch.radii.sm}\` controls, \`${arch.radii.md}\` containers`,
    "",
    "## 5. Motion & Affordances",
    "- Explicit compositor/color transitions, `1px` active press, `2px` `:focus-visible` ring, and `prefers-reduced-motion`.",
    "",
    "## 6. Anti-Patterns",
    "- Enforce /unprompted rules U-01 through U-40."
  ].join("\n");
}

function buildThemeExport(arch, format) {
  const t = arch.tokens;
  if (format === "tailwind") {
    return [
      `/* /unprompted · ${arch.name} · Tailwind CSS v4 */`,
      `@import "tailwindcss";`,
      "",
      "@theme {",
      `  --color-canvas: ${t["--bg-canvas"]};`,
      `  --color-surface: ${t["--bg-surface"]};`,
      `  --color-subtle: ${t["--bg-subtle"]};`,
      `  --color-ink: ${t["--fg-primary"]};`,
      `  --color-ink-secondary: ${t["--fg-secondary"]};`,
      `  --color-ink-muted: ${t["--fg-muted"]};`,
      `  --color-accent: ${t["--accent"]};`,
      `  --color-accent-fg: ${t["--accent-fg"]};`,
      `  --font-display: ${arch.fonts.display};`,
      `  --font-sans: ${arch.fonts.sans};`,
      `  --font-mono: ${arch.fonts.mono};`,
      "}"
    ].join("\n");
  }
  if (format === "shadcn") {
    return [
      `/* /unprompted · ${arch.name} · shadcn/ui WCAG 2.2 Theme */`,
      ":root {",
      `  --background: ${t["--bg-canvas"]};`,
      `  --foreground: ${t["--fg-primary"]};`,
      `  --card: ${t["--bg-surface"]};`,
      `  --card-foreground: ${t["--fg-primary"]};`,
      `  --primary: ${t["--accent"]};`,
      `  --primary-foreground: ${t["--accent-fg"]};`,
      `  --muted: ${t["--bg-subtle"]};`,
      `  --muted-foreground: ${t["--fg-muted"]};`,
      `  --border: ${t["--border-hairline"]};`,
      `  --ring: ${t["--accent"]};`,
      `  --radius: ${arch.radii.md};`,
      "}"
    ].join("\n");
  }
  return [
    ":root {",
    ...Object.entries(t).map(([k, v]) => `  ${k}: ${v};`),
    `  --font-display: ${arch.fonts.display};`,
    `  --font-sans: ${arch.fonts.sans};`,
    `  --font-mono: ${arch.fonts.mono};`,
    "}"
  ].join("\n");
}

/* Section 05: Browser Linter + Auto-Fix & Contrast Solver */
function runLinter(sourceText) {
  const lines = sourceText.split(/\r?\n/);
  const findings = [];
  const labeledIds = new Set();
  for (const m of sourceText.matchAll(/<label\b[^>]*\b(?:for|htmlFor)\s*=\s*["']([^"']+)["']/gi)) {
    labeledIds.add(m[1]);
  }
  const isLabeled = (idx) => {
    const cur = lines[idx];
    if (/\baria-label(?:ledby)?\s*=/.test(cur)) return true;
    const idm = cur.match(/\bid\s*=\s*["']([^"']+)["']/i);
    if (idm && labeledIds.has(idm[1])) return true;
    for (let k = idx; k >= Math.max(0, idx - 4); k--) {
      if (k < idx && /<\/label>|<input\b/i.test(lines[k])) break;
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
    const re = new RegExp(rule.pattern, rule.flags || "");
    for (let i = 0; i < lines.length; i++) {
      if (re.test(lines[i])) {
        if (rule.id === "SLOP-A11Y-002" && isLabeled(i)) continue;
        findings.push({ ...rule, line: i + 1 });
      }
    }
  }

  let errors = 0, warnings = 0;
  const t1 = new Set(), t2 = new Set();
  for (const f of findings) {
    if (f.severity === "ERROR") { errors++; t1.add(f.core); }
    else { warnings++; t2.add(f.core); }
  }
  const score = Math.max(0, 100 - errors * 14 - warnings * 5);
  const grade = score >= 95 ? "A" : score >= 85 ? "B" : score >= 70 ? "C" : score >= 55 ? "D" : "F";
  const verdict = findings.length === 0 ? "PASS" : "FAIL";

  const gate = [
    "UNPROMPTED DELIVERY GATE",
    `- Direction : DESIGN.md applied (${state.archetype})`,
    `- Tier 1    : ${t1.size === 0 ? "PASS" : `FAIL (${[...t1].join(", ")})`}`,
    `- Tier 2    : ${t2.size === 0 ? "PASS" : `FAIL (${[...t2].join(", ")})`}`,
    `- Audit CLI : ${score}/100 Grade ${grade} (${errors} errors, ${warnings} warnings)`,
    `- Verdict   : ${verdict}`
  ].join("\n");
  state.lastGate = gate;

  document.getElementById("wb-score").textContent = `${score}/100 · Grade ${grade}`;
  document.getElementById("wb-verdict").textContent = verdict === "PASS" ? "PASS · SHIP READY" : `FAIL · ${findings.length} ISSUE(S)`;
  document.getElementById("wb-gate-out").textContent = gate;

  const list = document.getElementById("wb-findings");
  list.innerHTML = findings.length === 0
    ? `<li style="padding:10px 0;color:#86efac;">Zero anti-slop violations detected across 25 checks.</li>`
    : findings
        .map(
          (f) =>
            `<li style="padding:8px 0;border-bottom:1px solid rgba(255,255,255,0.07);">
              <strong style="font-family:var(--font-mono);color:#fca5a5;">[${f.id} · ${f.core}] L${f.line}</strong> — ${f.message}
            </li>`
        )
        .join("");
}

function autoFixInBrowser(sourceText) {
  const hasFocus = /focus-visible:|focus:ring|:focus-visible/.test(sourceText);
  const lines = sourceText.split(/\r?\n/);
  const out = [];
  let count = 0;
  for (let i = 0; i < lines.length; i++) {
    let ln = lines[i];
    if (/^\s*\/\/\s*[=*-]{10,}\s*$/.test(ln)) {
      if (/^\s*\/\//.test(lines[i + 1] || "") && /^\s*\/\/\s*[=*-]{10,}\s*$/.test(lines[i + 2] || "")) {
        count++; i += 2; continue;
      }
      count++; continue;
    }
    const before = ln;
    for (const em of state.data.fixEmojis) {
      if (ln.includes(em)) ln = ln.split(em).join("").replace(/\s{2,}/g, " ");
    }
    ln = ln.replace(/\btransition-all\b/g, "transition-colors");
    ln = ln.replace(/\s*\bhover:scale-(?:105|110)\b/g, "");
    if (!hasFocus && /\boutline-none\b/.test(ln) && !/focus-visible:/.test(ln)) {
      ln = ln.replace(/\boutline-none\b/g, "outline-none focus-visible:outline-2 focus-visible:outline-offset-2");
    }
    ln = ln.replace(/(?<![a-z]:)\bh-screen\b/g, "min-h-dvh");
    if (ln !== before) count++;
    out.push(ln);
  }
  return { output: out.join("\n"), count };
}

function updateContrast() {
  const fgEl = document.getElementById("c-fg");
  const bgEl = document.getElementById("c-bg");
  const fg = parseHex(fgEl.value);
  const bg = parseHex(bgEl.value);
  if (!fg || !bg) return;

  const ratio = contrastRatio(fg, bg);
  const prev = document.getElementById("c-preview");
  prev.style.color = rgbToHex(fg.r, fg.g, fg.b);
  prev.style.background = rgbToHex(bg.r, bg.g, bg.b);

  document.getElementById("c-ratio").textContent = `${ratio.toFixed(2)} : 1`;
  document.getElementById("c-badges").innerHTML = `
    <span>AA Body: <strong>${ratio >= 4.5 ? "PASS" : "FAIL"}</strong></span>
    <span>AAA Body: <strong>${ratio >= 7.0 ? "PASS" : "FAIL"}</strong></span>
    <span>Large / UI: <strong>${ratio >= 3.0 ? "PASS" : "FAIL"}</strong></span>
  `;

  const solver = document.getElementById("c-solver");
  if (ratio >= 7.0) {
    solver.textContent = "WCAG 2.2 AAA verified (>= 7.0:1). Ready for continuous reading prose.";
  } else {
    const aaHex = solveAccessibleHex(fg, bg, 4.52);
    const aaaHex = solveAccessibleHex(fg, bg, 7.05);
    solver.innerHTML = `
      <div style="margin-bottom:10px;color:rgba(255,255,255,0.78);">Nearest hue-preserving accessible foreground tokens:</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        ${ratio < 4.5 ? `<button type="button" class="nav-cta-pill tabular" style="cursor:pointer;" data-fix-hex="${aaHex}">Apply AA ${aaHex}</button>` : ""}
        <button type="button" class="nav-cta-pill tabular" style="cursor:pointer;" data-fix-hex="${aaaHex}">Apply AAA ${aaaHex}</button>
      </div>
    `;
    for (const b of solver.querySelectorAll("[data-fix-hex]")) {
      b.addEventListener("click", () => {
        fgEl.value = b.dataset.fixHex;
        updateContrast();
      });
    }
  }
}

/* Section 06: Install Cards */
function renderInstallCards() {
  const wrap = document.getElementById("install-cards");
  const items = state.data.installCommands.filter((x) => x.group === state.installGroup);
  wrap.innerHTML = "";
  for (const item of items) {
    const div = document.createElement("div");
    div.className = "install-card";
    div.innerHTML = `
      <div class="install-card-title">${item.agent}</div>
      <div class="install-cmd-box">
        <code>${item.cmd}</code>
        <button type="button" class="tactile-btn" style="min-height:32px;padding:0 12px;">Copy</button>
      </div>
    `;
    div.querySelector("button").addEventListener("click", () => copyText(item.cmd, item.agent));
    wrap.appendChild(div);
  }
}

async function init() {
  const res = await fetch("./data.json");
  state.data = await res.json();

  // Dropdown accessibility
  for (const navItem of document.querySelectorAll(".nav-item")) {
    const btn = navItem.querySelector(".nav-trigger");
    btn.addEventListener("click", () => {
      const open = navItem.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      for (const other of document.querySelectorAll(".nav-item")) {
        if (other !== navItem) {
          other.classList.remove("open");
          other.querySelector(".nav-trigger").setAttribute("aria-expanded", "false");
        }
      }
    });
  }
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".nav-item")) {
      for (const it of document.querySelectorAll(".nav-item")) {
        it.classList.remove("open");
        it.querySelector(".nav-trigger").setAttribute("aria-expanded", "false");
      }
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      for (const it of document.querySelectorAll(".nav-item")) {
        it.classList.remove("open");
        it.querySelector(".nav-trigger").setAttribute("aria-expanded", "false");
      }
    }
  });

  document.getElementById("hero-copy-btn").addEventListener("click", () =>
    copyText("npx github:mocasus/unprompted", "npx command")
  );

  // Section 01: UI 4-State Dock
  for (const btn of document.querySelectorAll("[data-ui-idx]")) {
    btn.addEventListener("click", () => setUiShowcaseState(Number(btn.dataset.uiIdx)));
  }

  // Section 02: Beyond the UI Tabs
  const beyondTabs = document.getElementById("beyond-tabs");
  state.data.beyondSkills.forEach((sk, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.role = "tab";
    btn.className = "skill-card-btn";
    btn.dataset.beyondIdx = String(idx);
    btn.setAttribute("aria-selected", idx === 0 ? "true" : "false");
    btn.innerHTML = `<span class="skill-card-name">${sk.name}</span><span class="skill-card-tag">${sk.tagline}</span>`;
    btn.addEventListener("click", () => setBeyondSkill(idx));
    beyondTabs.appendChild(btn);
  });
  document.getElementById("beyond-desc").textContent = state.data.beyondSkills[0].summary;

  // Section 03: Workspace Explorer
  renderWorkspaceTree();
  renderWorkspaceEditor();
  document.getElementById("ide-copy-btn").addEventListener("click", () => {
    const f = state.data.workspaceFiles[state.fileIdx];
    copyText(f.lines.join("\n"), f.path);
  });

  // Section 04: 3-Stage + 6 Archetypes
  for (const btn of document.querySelectorAll("[data-stage]")) {
    btn.addEventListener("click", () => {
      state.stageMode = btn.dataset.stage;
      for (const p of document.querySelectorAll("[data-stage]")) {
        p.setAttribute("aria-selected", p === btn ? "true" : "false");
      }
      renderLiveStageCard();
    });
  }
  const archWrap = document.getElementById("arch-pills");
  for (const arch of Object.values(state.data.archetypes)) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "arch-pill";
    b.setAttribute("aria-pressed", arch.key === state.archetype ? "true" : "false");
    b.innerHTML = `<span class="swatch-dot" style="background:${arch.tokens["--accent"]}"></span>${arch.name}`;
    b.addEventListener("click", () => {
      state.archetype = arch.key;
      state.stageMode = "craft";
      for (const p of document.querySelectorAll("[data-stage]")) {
        p.setAttribute("aria-selected", p.dataset.stage === "craft" ? "true" : "false");
      }
      for (const peer of archWrap.querySelectorAll(".arch-pill")) {
        peer.setAttribute("aria-pressed", peer === b ? "true" : "false");
      }
      renderLiveStageCard();
    });
    archWrap.appendChild(b);
  }
  renderLiveStageCard();

  document.getElementById("exp-design-md").addEventListener("click", () =>
    copyText(buildDesignMd(state.data.archetypes[state.archetype]), "DESIGN.md")
  );
  document.getElementById("exp-css").addEventListener("click", () =>
    copyText(buildThemeExport(state.data.archetypes[state.archetype], "css"), "tokens.css")
  );
  document.getElementById("exp-tailwind").addEventListener("click", () =>
    copyText(buildThemeExport(state.data.archetypes[state.archetype], "tailwind"), "Tailwind v4 @theme")
  );
  document.getElementById("exp-shadcn").addEventListener("click", () =>
    copyText(buildThemeExport(state.data.archetypes[state.archetype], "shadcn"), "shadcn/ui theme")
  );

  // Section 05: Workbench Tabs
  const switchWb = (mode) => {
    document.getElementById("wb-panel-linter").hidden = mode !== "linter";
    document.getElementById("wb-panel-contrast").hidden = mode !== "contrast";
    for (const b of document.querySelectorAll("[data-wb]")) {
      b.setAttribute("aria-selected", b.dataset.wb === mode ? "true" : "false");
    }
  };
  for (const b of document.querySelectorAll("[data-wb]")) {
    b.addEventListener("click", () => switchWb(b.dataset.wb));
  }
  for (const link of document.querySelectorAll("[data-wb-tab]")) {
    link.addEventListener("click", () => switchWb(link.dataset.wbTab));
  }

  const editor = document.getElementById("wb-code-input");
  const sampleWrap = document.getElementById("wb-sample-btns");
  Object.entries(state.data.auditSamples).forEach(([k, s]) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "nav-trigger";
    b.style.border = "1px solid rgba(255,255,255,0.14)";
    b.textContent = s.label;
    b.addEventListener("click", () => {
      editor.value = s.code;
      runLinter(editor.value);
    });
    sampleWrap.appendChild(b);
    if (k === "rawSlop") editor.value = s.code;
  });
  editor.addEventListener("input", () => runLinter(editor.value));
  runLinter(editor.value);

  document.getElementById("wb-autofix-btn").addEventListener("click", () => {
    const { output, count } = autoFixInBrowser(editor.value);
    editor.value = output;
    runLinter(editor.value);
    showToast(count > 0 ? `Auto-fixed ${count} safe slop defect(s)` : "No safe auto-fixes needed");
  });
  document.getElementById("wb-copy-gate").addEventListener("click", () =>
    copyText(state.lastGate, "Delivery Gate")
  );

  document.getElementById("c-fg").addEventListener("input", updateContrast);
  document.getElementById("c-bg").addEventListener("input", updateContrast);
  updateContrast();

  // Section 06: Agents & Install Tabs
  const cloud = document.getElementById("agent-cloud");
  for (const name of state.data.agents) {
    const span = document.createElement("span");
    span.className = "agent-chip";
    span.textContent = name;
    cloud.appendChild(span);
  }
  const setInstGroup = (grp) => {
    state.installGroup = grp;
    for (const b of document.querySelectorAll("[data-inst]")) {
      b.setAttribute("aria-selected", b.dataset.inst === grp ? "true" : "false");
    }
    renderInstallCards();
  };
  for (const b of document.querySelectorAll("[data-inst]")) {
    b.addEventListener("click", () => setInstGroup(b.dataset.inst));
  }
  for (const link of document.querySelectorAll("[data-install-tab]")) {
    link.addEventListener("click", () => setInstGroup(link.dataset.installTab));
  }
  renderInstallCards();
}

init();
