#!/usr/bin/env node
/**
 * unprompted-direction — DESIGN.md Generator, Validator & Reference Extractor
 * Zero-dependency CLI & module for scaffolding, auditing, or extracting DESIGN.md + tokens.css.
 * Repository: https://github.com/mocasus/unprompted
 */

import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

import { evaluatePair, parseHex, relativeLuminance, rgbToHsl } from "../../unprompted-a11y/scripts/contrast-check.mjs";

export const DESIGN_PRESETS = {
  "editorial-paper": {
    label: "Warm Editorial Paper",
    referenceWorld: "Uncoated literary monograph & architectural specification sheet",
    polarity: "Tinted Light (with Warm Obsidian Dark counterpart)",
    density: "Balanced Editorial",
    tokens: {
      "--bg-canvas": "#f7f5f0",
      "--bg-surface": "#fdfcfa",
      "--bg-subtle": "#efece4",
      "--fg-primary": "#181614",
      "--fg-secondary": "#524e48",
      "--fg-muted": "#6e6961",
      "--border-hairline": "rgba(24, 22, 20, 0.12)",
      "--accent": "#c8371d",
      "--accent-fg": "#fdfcfa"
    },
    fonts: {
      display: '"Instrument Serif", "Newsreader", Georgia, serif',
      sans: '"Plus Jakarta Sans", "Inter Tight", system-ui, sans-serif',
      mono: '"JetBrains Mono", "IBM Plex Mono", ui-monospace, monospace'
    },
    motif: "7fr/5fr asymmetric split hero + shared 1px hairline capability matrices",
    radii: "4px controls, 6px panels, concentric outer calc(inner + padding)"
  },
  "obsidian-terminal": {
    label: "Architectural Obsidian",
    referenceWorld: "Avionics instrument cluster & precision hardware oscilloscope",
    polarity: "Architectural Dark",
    density: "High-Density Operational",
    tokens: {
      "--bg-canvas": "#0f0f0e",
      "--bg-surface": "#171715",
      "--bg-subtle": "#20201d",
      "--fg-primary": "#eceae3",
      "--fg-secondary": "#aca89f",
      "--fg-muted": "#8c887f",
      "--border-hairline": "rgba(236, 234, 227, 0.11)",
      "--accent": "#e09f24",
      "--accent-fg": "#0f0f0e"
    },
    fonts: {
      display: '"Space Grotesk", "Inter Tight", system-ui, sans-serif',
      sans: '"IBM Plex Sans", system-ui, sans-serif',
      mono: '"JetBrains Mono", "Fira Code", ui-monospace, monospace'
    },
    motif: "Workspace-first telemetry shell + right-aligned tabular-nums specification ledgers",
    radii: "3px controls, 5px panels, crisp 1px borders without drop shadows"
  },
  "swiss-mineral": {
    label: "Swiss Mineral & Pine",
    referenceWorld: "Swiss federal railway timetable & institutional financial ledger",
    polarity: "Tinted Mineral Light",
    density: "Balanced Structured",
    tokens: {
      "--bg-canvas": "#f4f6f4",
      "--bg-surface": "#fcfdfc",
      "--bg-subtle": "#e9edea",
      "--fg-primary": "#111a16",
      "--fg-secondary": "#42514a",
      "--fg-muted": "#5c6b64",
      "--border-hairline": "rgba(17, 26, 22, 0.12)",
      "--accent": "#175c47",
      "--accent-fg": "#fcfdfc"
    },
    fonts: {
      display: '"Newsreader", Georgia, serif',
      sans: '"Public Sans", "IBM Plex Sans", system-ui, sans-serif',
      mono: '"IBM Plex Mono", ui-monospace, monospace'
    },
    motif: "Strict 12-column baseline grid + numbered index rows (01, 02, 03)",
    radii: "4px controls, 6px containers"
  },
  "industrial-cobalt": {
    label: "Industrial Cobalt & Stone",
    referenceWorld: "Engineering drafting vellum & technical RFC handbook",
    polarity: "Drafting Paper Light",
    density: "Balanced Technical",
    tokens: {
      "--bg-canvas": "#f4f5f7",
      "--bg-surface": "#fdfefe",
      "--bg-subtle": "#e8eaee",
      "--fg-primary": "#11141a",
      "--fg-secondary": "#464c56",
      "--fg-muted": "#5d6470",
      "--border-hairline": "rgba(17, 20, 26, 0.12)",
      "--accent": "#1c4ed8",
      "--accent-fg": "#fdfefe"
    },
    fonts: {
      display: '"Archivo", "Space Grotesk", system-ui, sans-serif',
      sans: '"IBM Plex Sans", system-ui, sans-serif',
      mono: '"JetBrains Mono", ui-monospace, monospace'
    },
    motif: "Left sticky specification rail + wide code/data canvas",
    radii: "4px controls, 6px panels"
  }
};

const REQUIRED_SECTIONS = [
  "Aesthetic Point of View",
  "Color Tokens",
  "Typography",
  "Spatial Grid",
  "Motion",
  "Anti-Patterns"
];

export function renderDesignMd({ projectName = "Project", presetKey = "editorial-paper", customOverrides = {} }) {
  const preset = DESIGN_PRESETS[presetKey];
  if (!preset) {
    throw new Error(`Unknown preset "${presetKey}". Available: ${Object.keys(DESIGN_PRESETS).join(", ")}`);
  }

  const t = { ...preset.tokens, ...(customOverrides.tokens || {}) };
  const f = { ...preset.fonts, ...(customOverrides.fonts || {}) };

  return `# DESIGN.md — ${projectName}

## 1. Aesthetic Point of View
- **Preset Archetype**: ${preset.label} (\`${presetKey}\`)
- **Reference World**: ${preset.referenceWorld}
- **Surface Polarity**: ${preset.polarity}
- **Density**: ${preset.density}

## 2. Color Tokens (90% Neutral / 10% Accent)
- \`--bg-canvas\`: \`${t["--bg-canvas"]}\` — Primary page background
- \`--bg-surface\`: \`${t["--bg-surface"]}\` — Elevated panels and sheets
- \`--bg-subtle\`: \`${t["--bg-subtle"]}\` — Hover rows and recessed wells
- \`--fg-primary\`: \`${t["--fg-primary"]}\` — Primary ink (>= 7:1 AAA contrast on canvas)
- \`--fg-secondary\`: \`${t["--fg-secondary"]}\` — Supporting prose (>= 4.5:1 AA contrast on canvas)
- \`--fg-muted\`: \`${t["--fg-muted"]}\` — Metadata and captions (>= 4.5:1 AA contrast on canvas)
- \`--border-hairline\`: \`${t["--border-hairline"]}\` — 1px structural dividers
- \`--accent\`: \`${t["--accent"]}\` — Single deliberate primary signal hue (<= 10% viewport)
- \`--accent-fg\`: \`${t["--accent-fg"]}\` — Foreground ink on \`--accent\` (>= 4.5:1 AA contrast)

## 3. Typography & Optical Rules
- **Display Font**: \`${f.display}\` — \`line-height: 1.03\`, \`letter-spacing: -0.03em\`, \`text-wrap: balance\`
- **Body / UI Font**: \`${f.sans}\` — \`max-width: 64ch\`, \`line-height: 1.6\`, \`text-wrap: pretty\`
- **Monospace Font**: \`${f.mono}\` — Uppercase eyebrows (\`0.08em\` tracking) and \`tabular-nums\` on all metrics

## 4. Spatial Grid & Geometry
- **Max Container**: \`76rem\` (\`1216px\`) with \`clamp(1.25rem, 3.5vw, 3rem)\` horizontal gutter
- **Primary Layout Motif**: ${preset.motif}
- **Corner Radius Scale**: ${preset.radii}

## 5. Motion & Affordances
- **Curve & Timing**: \`cubic-bezier(0.22, 1, 0.36, 1)\` — \`150ms\` micro-feedback, \`220ms\` panels
- **Interactive States**: Explicit property transitions only (never \`transition-all\`), \`translateY(1px)\` active press, \`2px\` offset \`:focus-visible\` ring, and \`@media (prefers-reduced-motion: reduce)\`

## 6. Anti-Patterns Specific to This Brand
- Never introduce indigo/purple/pink neon gradients, rainbow clipped headings, or floating \`blur-3xl\` orbs.
- Never replace structured hairline matrices or ledger rows with 3 identical \`rounded-2xl shadow-xl\` icon cards.
- Never fabricate unverified social proof, ROI multipliers, or decorative emoji bullets.
`;
}

export function renderTokensCssFromPreset(presetKey = "editorial-paper") {
  const preset = DESIGN_PRESETS[presetKey];
  if (!preset) {
    throw new Error(`Unknown preset "${presetKey}".`);
  }
  const t = preset.tokens;
  const f = preset.fonts;
  return `/* Generated by unprompted-direction (${preset.label}) */
:root {
  --bg-canvas: ${t["--bg-canvas"]};
  --bg-surface: ${t["--bg-surface"]};
  --bg-subtle: ${t["--bg-subtle"]};
  --fg-primary: ${t["--fg-primary"]};
  --fg-secondary: ${t["--fg-secondary"]};
  --fg-muted: ${t["--fg-muted"]};
  --border-hairline: ${t["--border-hairline"]};
  --accent: ${t["--accent"]};
  --accent-fg: ${t["--accent-fg"]};

  --font-display: ${f.display};
  --font-sans: ${f.sans};
  --font-mono: ${f.mono};

  --ease-out-quart: cubic-bezier(0.22, 1, 0.36, 1);
  --duration-fast: 150ms;
  --duration-base: 220ms;
}
`;
}

export function validateDesignMd(content) {
  const missingSections = [];
  for (const sec of REQUIRED_SECTIONS) {
    if (!new RegExp(`^##\\s+.*${sec}`, "im").test(content)) {
      missingSections.push(sec);
    }
  }

  // Extract `--token-name`: `#hex` pairs
  const tokens = {};
  const tokenRegex = /`(--[a-z0-9-]+)`\s*:\s*`(#[0-9a-fA-F]{3,6})`/g;
  let m;
  while ((m = tokenRegex.exec(content)) !== null) {
    tokens[m[1]] = m[2];
  }

  const contrastChecks = [];
  const bgs = ["--bg-canvas", "--bg-surface"].filter((k) => tokens[k]);
  const fgs = ["--fg-primary", "--fg-secondary", "--fg-muted"].filter((k) => tokens[k]);

  for (const bg of bgs) {
    for (const fg of fgs) {
      contrastChecks.push({
        pair: `${fg} on ${bg}`,
        ...evaluatePair(tokens[fg], tokens[bg])
      });
    }
  }
  if (tokens["--accent"] && tokens["--accent-fg"]) {
    contrastChecks.push({
      pair: "--accent-fg on --accent",
      ...evaluatePair(tokens["--accent-fg"], tokens["--accent"])
    });
  }

  const failedContrast = contrastChecks.filter((c) => !c.aaNormal);
  return {
    valid: missingSections.length === 0 && failedContrast.length === 0,
    missingSections,
    tokensFound: Object.keys(tokens).length,
    contrastChecks,
    failedContrast
  };
}

export function extractSpecFromSource(sourceText, sourceLabel = "Reference") {
  // 1. Collect hex colors by frequency
  const hexCounts = new Map();
  const hexMatches = sourceText.matchAll(/#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b/g);
  for (const match of hexMatches) {
    let hex = "#" + match[1].toLowerCase();
    if (hex.length === 4) {
      hex = "#" + hex[1] + hex[1] + hex[2] + hex[2] + hex[3] + hex[3];
    }
    hexCounts.set(hex, (hexCounts.get(hex) || 0) + 1);
  }

  const sortedHexes = [...hexCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([hex]) => {
      const rgb = parseHex(hex);
      const lum = relativeLuminance(rgb);
      const [, sat] = rgbToHsl(rgb);
      return { hex, lum, sat };
    });

  // Classify surfaces, inks, and chromatic accents
  const lightSurfaces = sortedHexes.filter((c) => c.lum > 0.75 && c.sat < 25);
  const darkSurfaces = sortedHexes.filter((c) => c.lum < 0.08 && c.sat < 30);
  const chromatic = sortedHexes.filter((c) => c.sat >= 35 && c.lum > 0.06 && c.lum < 0.82);

  const isDarkTheme = darkSurfaces.length > lightSurfaces.length;
  const bgCanvas = isDarkTheme
    ? (darkSurfaces[0]?.hex || "#0f0f0e")
    : (lightSurfaces[0]?.hex || "#f7f5f0");
  const bgSurface = isDarkTheme
    ? (darkSurfaces[1]?.hex || "#171715")
    : (lightSurfaces[1]?.hex || "#fdfcfa");
  const fgPrimary = isDarkTheme ? "#eceae3" : (darkSurfaces[0]?.hex || "#181614");
  const accentRaw = chromatic[0]?.hex || (isDarkTheme ? "#e09f24" : "#c8371d");
  const accentCheck = evaluatePair("#fdfcfa", accentRaw);
  const accentFg = accentCheck.aaNormal ? "#fdfcfa" : "#0f0f0e";

  // 2. Collect font-family declarations
  const fonts = [];
  for (const fm of sourceText.matchAll(/font-family\s*:\s*([^;}{]+)/gi)) {
    const cleaned = fm[1].trim().replace(/\s+/g, " ");
    if (!cleaned.startsWith("var(") && !fonts.includes(cleaned)) {
      fonts.push(cleaned);
    }
  }

  const presetKey = isDarkTheme ? "obsidian-terminal" : "editorial-paper";
  return renderDesignMd({
    projectName: sourceLabel,
    presetKey,
    customOverrides: {
      tokens: {
        "--bg-canvas": bgCanvas,
        "--bg-surface": bgSurface,
        "--fg-primary": fgPrimary,
        "--accent": accentRaw,
        "--accent-fg": accentFg
      },
      fonts: {
        display: fonts[0] || DESIGN_PRESETS[presetKey].fonts.display,
        sans: fonts[1] || fonts[0] || DESIGN_PRESETS[presetKey].fonts.sans,
        mono: fonts.find((f) => /mono|consolas|menlo/i.test(f)) || DESIGN_PRESETS[presetKey].fonts.mono
      }
    }
  });
}

export async function runDesignSpecCli(args) {
  const getArg = (flag) => {
    const idx = args.indexOf(flag);
    return idx !== -1 ? args[idx + 1] : null;
  };

  if (args.includes("-h") || args.includes("--help") || args.length === 0) {
    console.log(`
unprompted-direction // design-spec v2.1.0

Usage:
  node design-spec.mjs --init [--preset <name>] [--project <name>] [--out <dir>] [--with-tokens]
  node design-spec.mjs --validate <path-to-DESIGN.md> [--json]
  node design-spec.mjs --extract <file-or-url> [--out <dir>]

Presets:
  ${Object.keys(DESIGN_PRESETS).join(", ")}
`.trim());
    return 0;
  }

  const jsonMode = args.includes("--json");
  const validateTarget = getArg("--validate");
  const extractTarget = getArg("--extract");
  const initMode = args.includes("--init");
  const outDir = path.resolve(getArg("--out") || process.cwd());

  if (validateTarget) {
    const full = path.resolve(validateTarget);
    const content = fs.readFileSync(full, "utf8");
    const report = validateDesignMd(content);
    if (jsonMode) {
      console.log(JSON.stringify(report, null, 2));
    } else {
      console.log(`DESIGN.md Validation: ${report.valid ? "PASS" : "FAIL"} (${full})`);
      if (report.missingSections.length > 0) {
        console.log(`  Missing sections: ${report.missingSections.join(", ")}`);
      }
      for (const c of report.contrastChecks) {
        const tag = c.aaNormal ? "PASS" : "FAIL";
        const fix = !c.aaNormal ? ` -> Suggested AA hex: ${c.suggestedAA} (${c.suggestedAARatio}:1)` : "";
        console.log(`  [${tag}] ${c.pair} (${c.fg} on ${c.bg}): ${c.ratio}:1${fix}`);
      }
    }
    return report.valid ? 0 : 1;
  }

  if (extractTarget) {
    let rawSource = "";
    let label = path.basename(extractTarget);
    if (/^https?:\/\//i.test(extractTarget)) {
      const res = await fetch(extractTarget);
      rawSource = await res.text();
      label = new URL(extractTarget).hostname;
    } else {
      rawSource = fs.readFileSync(path.resolve(extractTarget), "utf8");
    }
    const md = extractSpecFromSource(rawSource, label);
    const dest = path.join(outDir, "DESIGN.md");
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(dest, md, "utf8");
    console.log(`unprompted-direction // extracted measured DESIGN.md -> ${dest}`);
    return 0;
  }

  if (initMode) {
    const presetKey = getArg("--preset") || "editorial-paper";
    const projectName = getArg("--project") || path.basename(outDir);
    const md = renderDesignMd({ projectName, presetKey });
    fs.mkdirSync(outDir, { recursive: true });
    const designPath = path.join(outDir, "DESIGN.md");
    fs.writeFileSync(designPath, md, "utf8");
    console.log(`unprompted-direction // created DESIGN.md (${presetKey}) -> ${designPath}`);

    if (args.includes("--with-tokens")) {
      const cssPath = path.join(outDir, "tokens.css");
      fs.writeFileSync(cssPath, renderTokensCssFromPreset(presetKey), "utf8");
      console.log(`unprompted-direction // created tokens.css -> ${cssPath}`);
    }
    return 0;
  }

  return 1;
}

const invokedDirectly =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (invokedDirectly) {
  runDesignSpecCli(process.argv.slice(2)).then((code) => process.exit(code));
}
