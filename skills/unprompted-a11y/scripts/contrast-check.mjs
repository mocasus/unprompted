#!/usr/bin/env node
/**
 * unprompted-a11y — Zero-Dependency WCAG 2.2 Contrast Checker
 * Repository: https://github.com/mocasus/unprompted
 */

import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

export function parseHex(hex) {
  const clean = hex.trim().replace(/^#/, "");
  if (clean.length === 3) {
    return clean.split("").map((c) => parseInt(c + c, 16));
  }
  if (clean.length === 6) {
    return [
      parseInt(clean.slice(0, 2), 16),
      parseInt(clean.slice(2, 4), 16),
      parseInt(clean.slice(4, 6), 16)
    ];
  }
  throw new Error(`Invalid hex color: ${hex}`);
}

export function relativeLuminance([r, g, b]) {
  const channel = (v) => {
    const s = v / 255;
    return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

export function contrastRatio(hexA, hexB) {
  const l1 = relativeLuminance(parseHex(hexA));
  const l2 = relativeLuminance(parseHex(hexB));
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return Number(((lighter + 0.05) / (darker + 0.05)).toFixed(2));
}

export function evaluatePair(fgHex, bgHex) {
  const ratio = contrastRatio(fgHex, bgHex);
  return {
    fg: fgHex,
    bg: bgHex,
    ratio,
    aaNormal: ratio >= 4.5,
    aaLarge: ratio >= 3.0,
    aaaNormal: ratio >= 7.0
  };
}

export function auditCssTokens(cssContent) {
  // Split blocks roughly into :root and [data-theme="dark"] scopes
  const blocks = [];
  const rootMatch = cssContent.match(/:root\s*\{([\s\S]*?)\}/);
  if (rootMatch) blocks.push({ scope: ":root", body: rootMatch[1] });

  const darkMatch = cssContent.match(/\[data-theme=["']dark["']\]\s*\{([\s\S]*?)\}/);
  if (darkMatch) blocks.push({ scope: '[data-theme="dark"]', body: darkMatch[1] });

  const results = [];
  for (const block of blocks) {
    const vars = {};
    const regex = /(--[a-z0-9-]+)\s*:\s*(#[0-9a-fA-F]{3,6})\b/g;
    let m;
    while ((m = regex.exec(block.body)) !== null) {
      vars[m[1]] = m[2];
    }
    const bgs = ["--bg-canvas", "--bg-surface"].filter((k) => vars[k]);
    const fgs = ["--fg-primary", "--fg-secondary"].filter((k) => vars[k]);

    for (const bg of bgs) {
      for (const fg of fgs) {
        results.push({
          scope: block.scope,
          pair: `${fg} on ${bg}`,
          ...evaluatePair(vars[fg], vars[bg])
        });
      }
    }
    if (vars["--accent"] && vars["--accent-fg"]) {
      results.push({
        scope: block.scope,
        pair: "--accent-fg on --accent",
        ...evaluatePair(vars["--accent-fg"], vars["--accent"])
      });
    }
  }
  return results;
}

function main() {
  const args = process.argv.slice(2);
  const fgIdx = args.indexOf("--fg");
  const bgIdx = args.indexOf("--bg");
  const cssIdx = args.indexOf("--css");

  if (fgIdx !== -1 && bgIdx !== -1) {
    const res = evaluatePair(args[fgIdx + 1], args[bgIdx + 1]);
    console.log(
      `Contrast ${res.fg} on ${res.bg}: ${res.ratio}:1 | ` +
      `AA Normal: ${res.aaNormal ? "PASS" : "FAIL"} | ` +
      `AA Large: ${res.aaLarge ? "PASS" : "FAIL"} | ` +
      `AAA: ${res.aaaNormal ? "PASS" : "FAIL"}`
    );
    process.exit(res.aaNormal ? 0 : 1);
  }

  if (cssIdx !== -1) {
    const cssPath = path.resolve(args[cssIdx + 1]);
    const content = fs.readFileSync(cssPath, "utf8");
    const checks = auditCssTokens(content);
    let failed = 0;
    for (const c of checks) {
      const status = c.aaNormal ? "PASS" : "FAIL";
      if (!c.aaNormal) failed++;
      console.log(`[${status}] ${c.scope} ${c.pair} (${c.fg} / ${c.bg}) -> ${c.ratio}:1`);
    }
    process.exit(failed > 0 ? 1 : 0);
  }

  console.log("Usage:\n  node contrast-check.mjs --fg \"#181614\" --bg \"#f7f5f0\"\n  node contrast-check.mjs --css ./tokens.css");
}

const invokedDirectly =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (invokedDirectly) {
  main();
}
