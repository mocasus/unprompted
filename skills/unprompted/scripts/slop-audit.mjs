#!/usr/bin/env node
/**
 * unprompted — Automated AI Slop UI Linter (slop-audit.mjs)
 * Zero-dependency CLI scanner for HTML, CSS, Tailwind, JSX, TSX, Vue, Svelte, and Astro.
 * Repository: https://github.com/mocasus/unprompted
 */

import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const UI_EXTENSIONS = new Set([
  ".html",
  ".htm",
  ".css",
  ".scss",
  ".jsx",
  ".tsx",
  ".vue",
  ".svelte",
  ".astro"
]);

const IGNORED_DIRS = new Set([
  "node_modules",
  ".git",
  ".next",
  ".nuxt",
  ".svelte-kit",
  ".astro",
  "dist",
  "build",
  "out",
  "coverage",
  ".agents",
  ".claude",
  ".cursor"
]);

const BANNED_BUZZWORDS = [
  "supercharge your",
  "turbocharge your",
  "unlock the power",
  "unleash the power",
  "seamlessly integrate",
  "revolutionize your",
  "next-generation",
  "cutting-edge",
  "game-changing",
  "elevate your",
  "all-in-one platform for modern"
];

const PLACEHOLDER_SLOP = [
  /\blorem ipsum\b/i,
  /\bacme corp\b/i,
  /\bjohn doe\b/i,
  /\bjane doe\b/i,
  /\b(?:user|jane|john)@example\.com\b/i
];

function printHelp() {
  console.log(`
unprompted // slop-audit v1.0.0
Scan web UI files for unmistakable "AI slop" visual, layout, motion, and copy clichés.

Usage:
  node slop-audit.mjs [paths...] [options]

Options:
  --json      Output machine-readable JSON diagnostics
  --strict    Exit with code 1 on warnings as well as errors
  -h, --help  Show this help message

Examples:
  node slop-audit.mjs ./src
  node slop-audit.mjs ./index.html --strict
  node slop-audit.mjs ./app --json
`.trim());
}

function collectFiles(targetPath, explicit = false) {
  const results = [];
  if (!fs.existsSync(targetPath)) {
    return results;
  }
  const stat = fs.statSync(targetPath);
  if (stat.isFile()) {
    const ext = path.extname(targetPath).toLowerCase();
    if (explicit || UI_EXTENSIONS.has(ext)) {
      results.push(targetPath);
    }
    return results;
  }
  if (stat.isDirectory()) {
    const entries = fs.readdirSync(targetPath, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.isDirectory()) {
        if (!IGNORED_DIRS.has(entry.name)) {
          results.push(...collectFiles(path.join(targetPath, entry.name), false));
        }
      } else if (entry.isFile()) {
        const ext = path.extname(entry.name).toLowerCase();
        if (UI_EXTENSIONS.has(ext)) {
          results.push(path.join(targetPath, entry.name));
        }
      }
    }
  }
  return results;
}

export function auditFileContent(filePath, content) {
  const findings = [];
  const lines = content.split(/\r?\n/);
  const ext = path.extname(filePath).toLowerCase();
  const isMarkupFile = [".html", ".htm", ".jsx", ".tsx", ".vue", ".svelte", ".astro"].includes(ext);

  let backdropBlurLines = [];
  let cardPrisonLines = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const lineNum = i + 1;

    if (line.includes("slop-audit-ignore")) {
      continue;
    }

    // SLOP-COL-001: Purple/Indigo/Violet/Pink gradient chains
    if (
      /\b(?:from|via|to)-(?:indigo|violet|purple|fuchsia|pink)-(?:400|500|600)\b/.test(line) ||
      (/linear-gradient/i.test(line) && /#(?:6366f1|8b5cf6|a855f7|ec4899)/i.test(line))
    ) {
      findings.push({
        ruleId: "SLOP-COL-001",
        severity: "ERROR",
        file: filePath,
        line: lineNum,
        message: "Default AI indigo/purple/pink gradient detected.",
        suggestion: "Replace with a domain-grounded solid surface or a single restrained accent (vermilion, cobalt, mineral emerald, amber, or stark ink)."
      });
    }

    // SLOP-COL-002: Hardcoded default AI indigo/violet/purple hex
    if (/#(?:6366f1|8b5cf6|a855f7|ec4899)\b/i.test(line) && !/linear-gradient/i.test(line)) {
      findings.push({
        ruleId: "SLOP-COL-002",
        severity: "WARN",
        file: filePath,
        line: lineNum,
        message: "Overused default AI accent hex (#6366f1 / #8b5cf6 / #a855f7 / #ec4899).",
        suggestion: "Define semantic OKLCH tokens in CSS variables with a custom, calibrated brand hue."
      });
    }

    // SLOP-COL-003: Rainbow gradient text heading
    if (
      (/\bbg-clip-text\b/.test(line) && /\btext-transparent\b/.test(line)) ||
      (/-webkit-background-clip:\s*text/i.test(line) && /transparent/i.test(line))
    ) {
      findings.push({
        ruleId: "SLOP-COL-003",
        severity: "ERROR",
        file: filePath,
        line: lineNum,
        message: "Gradient-clipped transparent text detected.",
        suggestion: "Use solid high-contrast ink; create emphasis via font pairing, italic serif contrast, or scale."
      });
    }

    // SLOP-VIS-001: Decorative glowing blur orbs
    if (
      /\bblur-(?:2xl|3xl|\[[4-9]\dpx\]|\[1\d\dpx\])\b/.test(line) &&
      /\brounded-full\b/.test(line) &&
      (/\babsolute\b/.test(line) || /\bopacity-\d+\b/.test(line) || /\bpointer-events-none\b/.test(line))
    ) {
      findings.push({
        ruleId: "SLOP-VIS-001",
        severity: "ERROR",
        file: filePath,
        line: lineNum,
        message: "Decorative floating blur orb / glow blob detected.",
        suggestion: "Remove decorative glow blobs; establish visual structure with 1px hairlines, asymmetry, or negative space."
      });
    }

    // Track backdrop-blur occurrences for SLOP-VIS-002
    if (/\bbackdrop-blur(?:-[a-z0-9]+)?\b/.test(line) || /backdrop-filter:\s*blur/i.test(line)) {
      backdropBlurLines.push(lineNum);
    }

    // Track rounded-2xl/3xl + shadow-lg/xl occurrences for SLOP-LAY-001
    if (/\brounded-(?:2xl|3xl)\b/.test(line) && /\bshadow-(?:md|lg|xl|2xl)\b/.test(line)) {
      cardPrisonLines.push(lineNum);
    }

    // SLOP-TYP-001: Large Tailwind display size without optical tracking
    if (
      /\btext-(?:5xl|6xl|7xl|8xl|9xl)\b/.test(line) &&
      !/\btracking-(?:tight|tighter|\[-[0-9.]+(?:em|px)\])\b/.test(line)
    ) {
      findings.push({
        ruleId: "SLOP-TYP-001",
        severity: "WARN",
        file: filePath,
        line: lineNum,
        message: "Large display text class used without negative optical letter-spacing.",
        suggestion: "Add `tracking-tight` (-0.025em) or `tracking-tighter` (-0.05em) and tight leading on display headings."
      });
    }

    // SLOP-MOT-001: transition-all anti-pattern
    if (/\btransition-all\b/.test(line) || /transition:\s*all\b/i.test(line)) {
      findings.push({
        ruleId: "SLOP-MOT-001",
        severity: "WARN",
        file: filePath,
        line: lineNum,
        message: "`transition-all` animates layout properties and causes jank.",
        suggestion: "Explicitly transition `transform`, `opacity`, `background-color`, `color`, or `border-color`."
      });
    }

    // SLOP-MOT-002: Rubbery whole-card hover scale
    if (/\bhover:scale-(?:105|110|115|125)\b/.test(line)) {
      findings.push({
        ruleId: "SLOP-MOT-002",
        severity: "WARN",
        file: filePath,
        line: lineNum,
        message: "Rubbery hover scale (`hover:scale-105+`) blurs text and feels generic.",
        suggestion: "Use crisp border contrast shifts, background tint steps, or subtle directional arrow nudges."
      });
    }

    if (isMarkupFile) {
      // SLOP-CPY-001: Banned AI marketing buzzwords
      const lower = line.toLowerCase();
      for (const phrase of BANNED_BUZZWORDS) {
        if (lower.includes(phrase)) {
          findings.push({
            ruleId: "SLOP-CPY-001",
            severity: "ERROR",
            file: filePath,
            line: lineNum,
            message: `Banned AI marketing cliché detected: "${phrase}".`,
            suggestion: "Write a concrete, verifiable capability or measurable outcome instead of hollow SaaS superlatives."
          });
          break;
        }
      }

      // SLOP-CPY-002: Sparkle / rocket / lightning / fire emoji spam
      if (/[✨🚀⚡🔥]/.test(line)) {
        findings.push({
          ruleId: "SLOP-CPY-002",
          severity: "ERROR",
          file: filePath,
          line: lineNum,
          message: "AI emoji crutch (✨ / 🚀 / ⚡ / 🔥) detected in UI markup.",
          suggestion: "Delete decorative emojis; use typographic indices (`01`, `02`), clean uppercase eyebrows, or purposeful 1.5px stroke SVGs."
        });
      }

      // SLOP-CPY-003: Placeholder copy leftovers
      for (const pattern of PLACEHOLDER_SLOP) {
        if (pattern.test(line)) {
          findings.push({
            ruleId: "SLOP-CPY-003",
            severity: "ERROR",
            file: filePath,
            line: lineNum,
            message: "Unfinished placeholder copy (`Lorem ipsum` / `Acme Corp` / `John Doe` / `example.com`) detected.",
            suggestion: "Replace with realistic, domain-specific records, metrics, and identifiers."
          });
          break;
        }
      }
    }
  }

  // File-level structural checks
  if (backdropBlurLines.length >= 3) {
    findings.push({
      ruleId: "SLOP-VIS-002",
      severity: "WARN",
      file: filePath,
      line: backdropBlurLines[0],
      message: `Excessive glassmorphism (${backdropBlurLines.length} backdrop-blur usages in one file).`,
      suggestion: "Reserve translucency for at most one sticky navigation bar or command overlay; keep content surfaces opaque."
    });
  }

  if (cardPrisonLines.length >= 3) {
    findings.push({
      ruleId: "SLOP-LAY-001",
      severity: "WARN",
      file: filePath,
      line: cardPrisonLines[0],
      message: `Card-prison repetition (${cardPrisonLines.length} \`rounded-2xl/3xl + shadow\` containers in one file).`,
      suggestion: "Replace repetitive floating drop-shadow cards with a shared 1px hairline matrix, asymmetric split, or ledger rows."
    });
  }

  return findings;
}

export function computeScore(findings) {
  let errors = 0;
  let warnings = 0;
  for (const f of findings) {
    if (f.severity === "ERROR") errors++;
    else warnings++;
  }
  const raw = 100 - errors * 12 - warnings * 4;
  const score = Math.max(0, Math.min(100, raw));
  let grade = "F";
  if (score >= 90) grade = "A";
  else if (score >= 80) grade = "B";
  else if (score >= 70) grade = "C";
  else if (score >= 60) grade = "D";

  return { score, grade, errors, warnings };
}

export function runAudit(targetPaths) {
  const uniqueFiles = new Set();
  for (const target of targetPaths) {
    const resolved = path.resolve(target);
    const statExists = fs.existsSync(resolved);
    if (!statExists) {
      throw new Error(`Target path does not exist: ${target}`);
    }
    const isFile = fs.statSync(resolved).isFile();
    for (const file of collectFiles(resolved, isFile)) {
      uniqueFiles.add(file);
    }
  }

  const allFindings = [];
  for (const file of uniqueFiles) {
    const content = fs.readFileSync(file, "utf8");
    const fileFindings = auditFileContent(file, content);
    allFindings.push(...fileFindings);
  }

  const summary = computeScore(allFindings);
  return {
    filesScanned: uniqueFiles.size,
    ...summary,
    findings: allFindings
  };
}

function main() {
  const args = process.argv.slice(2);
  if (args.includes("-h") || args.includes("--help")) {
    printHelp();
    process.exit(0);
  }

  const jsonMode = args.includes("--json");
  const strictMode = args.includes("--strict");
  const paths = args.filter((a) => !a.startsWith("-"));
  const targets = paths.length > 0 ? paths : ["."];

  let report;
  try {
    report = runAudit(targets);
  } catch (err) {
    if (jsonMode) {
      console.log(JSON.stringify({ error: err.message }, null, 2));
    } else {
      console.error(`[slop-audit] Error: ${err.message}`);
    }
    process.exit(2);
  }

  if (jsonMode) {
    const normalized = {
      ...report,
      findings: report.findings.map((f) => ({
        ...f,
        file: path.relative(process.cwd(), f.file).replace(/\\/g, "/")
      }))
    };
    console.log(JSON.stringify(normalized, null, 2));
  } else {
    console.log("==================================================================");
    console.log(` UNPROMPTED // SLOP AUDIT REPORT`);
    console.log("==================================================================");
    console.log(
      ` Files scanned : ${report.filesScanned}\n` +
      ` Craft Score   : ${report.score} / 100 (Grade ${report.grade})\n` +
      ` Diagnostics   : ${report.errors} error(s), ${report.warnings} warning(s)`
    );
    console.log("------------------------------------------------------------------");

    if (report.findings.length === 0) {
      console.log(" PASS — Zero AI slop patterns detected. Ship with confidence.");
    } else {
      for (const f of report.findings) {
        const rel = path.relative(process.cwd(), f.file).replace(/\\/g, "/");
        console.log(` [${f.severity}] ${f.ruleId}  ${rel}:${f.line}`);
        console.log(`   Why : ${f.message}`);
        console.log(`   Fix : ${f.suggestion}\n`);
      }
    }
    console.log("==================================================================");
  }

  const shouldFail = report.errors > 0 || (strictMode && report.warnings > 0);
  process.exit(shouldFail ? 1 : 0);
}

const invokedDirectly =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (invokedDirectly) {
  main();
}
