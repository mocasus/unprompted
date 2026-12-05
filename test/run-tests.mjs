#!/usr/bin/env node
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { EVIDENCE_CHECKS, auditFileContent, fixFileContent, formatDeliveryGate, runAudit } from "../skills/unprompted/scripts/slop-audit.mjs";
import { auditCssTokens, evaluatePair } from "../skills/unprompted-a11y/scripts/contrast-check.mjs";
import {
  DESIGN_PRESETS,
  extractSpecFromSource,
  renderDesignMd,
  renderTokensCssFromPreset,
  validateDesignMd
} from "../skills/unprompted-direction/scripts/design-spec.mjs";
import { MCP_TOOLS, processJsonRpcMessage } from "../mcp/server.mjs";
import {
  BOT_MD_TEMPLATE,
  TELEGRAM_RULES,
  auditTelegram,
  renderBotMdBrief,
  runTelegramCli,
  validateBotMd
} from "../skills/unprompted-telegram/scripts/telegram-audit.mjs";
import { CLI_VERSION, runDoctor } from "../cli/index.mjs";
import { syncAllVersions } from "../scripts/sync-versions.mjs";
import {
  ALL_SKILLS,
  installGlobal,
  installProject,
  removeInstallation,
  saveModeSetting
} from "../scripts/install.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "..");

let passed = 0;

function test(name, fn) {
  try {
    fn();
    console.log(`  [PASS] ${name}`);
    passed++;
  } catch (err) {
    console.error(`  [FAIL] ${name}`);
    console.error(err);
    process.exit(1);
  }
}

console.log(`/unprompted v${CLI_VERSION} — running full verification suite...\n`);

test("All 21 plugin, skill, and registry manifests are locked in sync with package.json version", () => {
  const { version, drifted } = syncAllVersions({ checkOnly: true });
  assert.equal(version, CLI_VERSION);
  assert.deepEqual(drifted, [], `Version drift found: ${drifted.join(", ")}`);
});

test("All 8 modular skills contain valid agentskills.io frontmatter and standalone unprompted.md is synced", () => {
  assert.equal(ALL_SKILLS.length, 8);
  for (const skill of ALL_SKILLS) {
    const skillPath = path.join(REPO_ROOT, "skills", skill, "SKILL.md");
    assert.ok(fs.existsSync(skillPath), `Missing ${skillPath}`);
    const content = fs.readFileSync(skillPath, "utf8");
    assert.match(content, /^---\r?\n[\s\S]+?\r?\n---/);
    assert.match(content, new RegExp(`^name:\\s*${skill}$`, "m"));
    assert.match(content, /^license:\s*MIT$/m);
  }

  const singleFile = fs.readFileSync(path.join(REPO_ROOT, "unprompted.md"), "utf8");
  assert.match(singleFile, /UNPROMPTED DIRECTION REPORT/);
  assert.match(singleFile, /`D-01`/);
  assert.match(singleFile, /`E-11`/);
  assert.match(singleFile, /67 checks/);
  assert.doesNotMatch(singleFile, /`U-\d{2}`/);
});

test("All native plugin manifests parse cleanly as valid JSON", () => {
  const jsonManifests = [
    "plugin.json",
    ".agents/plugins/marketplace.json",
    ".claude-plugin/plugin.json",
    ".claude-plugin/marketplace.json",
    ".codex-plugin/plugin.json",
    ".cursor-plugin/plugin.json",
    ".cursor-plugin/marketplace.json",
    ".kimi-plugin/plugin.json",
    ".qoder-plugin/plugin.json",
    ".omp-plugin/marketplace.json",
    "gemini-extension.json",
    "server.json",
    "glama.json"
  ];

  for (const rel of jsonManifests) {
    const full = path.join(REPO_ROOT, rel);
    assert.ok(fs.existsSync(full), `Missing plugin manifest: ${rel}`);
    const parsed = JSON.parse(fs.readFileSync(full, "utf8"));
    assert.ok(parsed.name || parsed.maintainers, `Invalid manifest structure in ${rel}`);
  }
  assert.ok(fs.existsSync(path.join(REPO_ROOT, ".cline-plugin", "plugin.js")));
  assert.ok(fs.existsSync(path.join(REPO_ROOT, "action.yml")));
  assert.ok(fs.existsSync(path.join(REPO_ROOT, "smithery.yaml")));
});

test("WCAG 2.2 contrast-check.mjs evaluates pairs, solves accessible hex fixes, and passes tokens.css", () => {
  const passPair = evaluatePair("#181614", "#f7f5f0");
  assert.ok(passPair.ratio >= 14);
  assert.equal(passPair.aaaNormal, true);

  const failPair = evaluatePair("#94a3b8", "#f7f5f0");
  assert.equal(failPair.aaNormal, false);
  assert.ok(failPair.suggestedAA, "Expected suggestedAA hex");
  assert.ok(failPair.suggestedAARatio >= 4.5, `Expected suggestedAA >= 4.5, got ${failPair.suggestedAARatio}`);
  assert.ok(failPair.suggestedAAARatio >= 7.0, `Expected suggestedAAA >= 7.0, got ${failPair.suggestedAAARatio}`);

  const tokensCss = fs.readFileSync(path.join(REPO_ROOT, "skills", "unprompted", "assets", "tokens.css"), "utf8");
  const results = auditCssTokens(tokensCss);
  assert.ok(results.length >= 8);
  for (const r of results) {
    assert.equal(r.aaNormal, true, `Token pair failed AA contrast: ${r.scope} ${r.pair}`);
  }
});

test("DESIGN.md presets pass structural & contrast validation, and reference extractor produces valid DESIGN.md", () => {
  for (const presetKey of Object.keys(DESIGN_PRESETS)) {
    const md = renderDesignMd({ projectName: "TestApp", presetKey });
    const validation = validateDesignMd(md);
    assert.equal(
      validation.valid,
      true,
      `Preset ${presetKey} failed validation: missing=${validation.missingSections}, failedContrast=${JSON.stringify(validation.failedContrast)}`
    );
  }

  const refHtml = fs.readFileSync(path.join(REPO_ROOT, "skills", "unprompted", "assets", "reference-patterns.html"), "utf8");
  const extracted = extractSpecFromSource(refHtml, "Kestrel");
  const extractedCheck = validateDesignMd(extracted);
  assert.equal(extractedCheck.missingSections.length, 0);
  assert.ok(extractedCheck.tokensFound >= 6);
});

test("Reference HTML patterns and clean TSX fixture score 100/100 and expose an honest v4 evidence gate", () => {
  const htmlPath = path.join(REPO_ROOT, "skills", "unprompted", "assets", "reference-patterns.html");
  const cssPath = path.join(REPO_ROOT, "skills", "unprompted", "assets", "tokens.css");
  const cleanPath = path.join(REPO_ROOT, "test", "fixtures", "clean-crafted-ui.tsx");

  const report = runAudit([htmlPath, cssPath, cleanPath]);
  assert.equal(report.filesScanned, 3);
  assert.equal(report.score, 100);
  assert.equal(report.grade, "A");
  assert.equal(report.findings.length, 0);

  const gate = formatDeliveryGate(report, REPO_ROOT);
  assert.match(gate, /UNPROMPTED DIRECTION REPORT/);
  assert.match(gate, /Verdict\s*:\s*INCOMPLETE/);
  assert.match(gate, /Evidence\s*:\s*0\/42 verified/);

  const evidence = {
    statuses: Object.fromEntries(EVIDENCE_CHECKS.map((id) => [id, { status: "PASS", proof: "test artifact" }]))
  };
  const evidencedReport = runAudit([htmlPath, cssPath, cleanPath], { evidence });
  assert.equal(evidencedReport.verdict, "PASS");
  const passGate = formatDeliveryGate(evidencedReport, REPO_ROOT);
  assert.match(passGate, /Verdict\s*:\s*PASS/);
  assert.match(passGate, /Evidence\s*:\s*42\/42 verified/);
});

test("Bad AI slop TSX fixture triggers all 25 rule IDs and deterministic auto-fixer cleans safe defects", () => {
  const badPath = path.join(REPO_ROOT, "test", "fixtures", "bad-ai-slop.tsx");
  const report = runAudit([badPath]);
  assert.equal(report.grade, "F");

  const rulesTriggered = new Set(report.findings.map((f) => f.scannerId));
  const allTwentyFiveRules = [
    "SLOP-COL-001",
    "SLOP-COL-002",
    "SLOP-COL-003",
    "SLOP-VIS-001",
    "SLOP-VIS-002",
    "SLOP-LAY-001",
    "SLOP-TYP-001",
    "SLOP-MOT-001",
    "SLOP-MOT-002",
    "SLOP-CPY-001",
    "SLOP-CPY-002",
    "SLOP-CPY-003",
    "SLOP-CPY-004",
    "SLOP-CPY-005",
    "SLOP-CPY-006",
    "SLOP-A11Y-001",
    "SLOP-A11Y-002",
    "SLOP-A11Y-003",
    "SLOP-VIT-001",
    "SLOP-MOB-001",
    "SLOP-MOB-002",
    "SLOP-COD-001",
    "SLOP-COD-002",
    "SLOP-SVG-001",
    "SLOP-SVG-002"
  ];

  for (const expectedRule of allTwentyFiveRules) {
    assert.ok(rulesTriggered.has(expectedRule), `Expected rule ${expectedRule} to trigger`);
  }

  const rawSource = fs.readFileSync(badPath, "utf8");
  const fixedRes = fixFileContent(badPath, rawSource);
  assert.equal(fixedRes.changed, true);
  assert.ok(fixedRes.changesCount >= 6);
  const postFixFindings = auditFileContent(badPath, fixedRes.output);
  const postFixRuleIds = new Set(postFixFindings.map((f) => f.scannerId));
  assert.ok(!postFixRuleIds.has("SLOP-COD-001"));
  assert.ok(!postFixRuleIds.has("SLOP-COD-002"));
  assert.ok(!postFixRuleIds.has("SLOP-MOT-001"));
  assert.ok(!postFixRuleIds.has("SLOP-MOT-002"));
  assert.ok(!postFixRuleIds.has("SLOP-A11Y-001"));
  assert.ok(!postFixRuleIds.has("SLOP-MOB-002"));
});

test("v4 automated scanners cover type, spacing, motion, hero, landmarks, names, tables, fonts, media, and links", () => {
  const sample = `<style>
@font-face { font-family: X; src: url("x.woff2"); }
@keyframes spin { to { transform: rotate(1turn); } }
.x { animation: spin 1s infinite; transition-timing-function: cubic-bezier(.1,.2,.3,.4); }
.y { transition-timing-function: cubic-bezier(.2,.3,.4,.5); }
.z { transition-timing-function: cubic-bezier(.3,.4,.5,.6); }
</style>
<section className="text-center p-[13px]">
  <span className="inline-block rounded-full">New</span>
  <h1 className="text-xs text-sm text-base text-lg text-xl text-2xl text-3xl bg-gradient-to-r bg-clip-text">Hero</h1>
  <h3>Jump</h3>
  <div className="grid-cols-3">
    <button><svg viewBox="0 0 16 16"><path d="M0 0h16v16H0z" /></svg></button>
    <video src="./missing.mp4"></video>
    <table><tr><td>1</td></tr></table>
    <a href="./missing.png">Asset</a>
  </div>
</section>`;

  const findings = auditFileContent(path.join(REPO_ROOT, "test", "fixtures", "synthetic-v4.tsx"), sample);
  const ids = new Set(findings.map((f) => f.ruleId));
  for (const expected of ["D-03", "D-05", "D-11", "S-02", "A-04", "A-05", "A-09", "A-11", "M-05", "M-07", "E-09"]) {
    assert.ok(ids.has(expected), `Expected synthetic scanner hit ${expected}; got ${[...ids].join(", ")}`);
  }
});

test("Explicit v4 waivers resolve matching findings and strict mode fails them", () => {
  const tmpBase = fs.mkdtempSync(path.join(os.tmpdir(), "unprompted-waiver-"));
  try {
    const file = path.join(tmpBase, "Waived.tsx");
    fs.writeFileSync(
      file,
      `// @unprompted-waive W-06 scope:file reason:"brand mark" expires:2099-01-01\nexport function Launch() { return <div>🚀 Launch</div>; }\n`,
      "utf8"
    );

    const report = runAudit([file]);
    const hit = report.findings.find((f) => f.ruleId === "W-06");
    assert.ok(hit?.waived, "Expected W-06 finding to be waived");
    assert.equal(report.autoStatuses["W-06"].status, "WAIVED");

    const evidence = {
      statuses: Object.fromEntries(EVIDENCE_CHECKS.map((id) => [id, { status: "PASS", proof: "test artifact" }]))
    };
    const normal = runAudit([file], { evidence });
    assert.equal(normal.verdict, "PASS WITH WAIVERS");

    const strict = runAudit([file], { evidence, strict: true });
    assert.equal(strict.verdict, "FAIL");
  } finally {
    fs.rmSync(tmpBase, { recursive: true, force: true });
  }
});

test("Tailwind v4 @theme and shadcn/ui token exporters render valid tokens for all 7 archetypes", () => {
  for (const key of ["atelier", "ledger", "press", "instrument", "nordic", "brutalist", "glass"]) {
    const tw = renderTokensCssFromPreset(key, { format: "tailwind" });
    assert.match(tw, /@import "tailwindcss";/);
    assert.match(tw, /@theme\s*\{/);
    assert.match(tw, /--color-canvas:\s*#[0-9a-f]{6};/i);

    const shad = renderTokensCssFromPreset(key, { format: "shadcn" });
    assert.match(shad, /--background:\s*#[0-9a-f]{6};/i);
    assert.match(shad, /--primary-foreground:\s*#[0-9a-f]{6};/i);
  }
});

test("Per-element JSX <Sparkles /> and mixed labeled/unlabeled <input> detection works without false negatives", () => {
  const jsxSample = [
    "export function MixedForm() {",
    "  return (",
    "    <form>",
    "      <div><Sparkles className=\"h-4 w-4\" /></div>",
    "      <label htmlFor=\"work-email\">Work email</label>",
    "      <div className=\"mt-1\">",
    "        <input id=\"work-email\" type=\"email\" placeholder=\"rina@kaldera.id\" />",
    "      </div>",
    "      <div className=\"mt-6\">",
    "        <input type=\"search\" placeholder=\"Search invoices...\" />",
    "      </div>",
    "    </form>",
    "  );",
    "}"
  ].join("\n");

  const findings = auditFileContent("MixedForm.tsx", jsxSample);
  const svgHits = findings.filter((f) => f.scannerId === "SLOP-SVG-001");
  const labelHits = findings.filter((f) => f.scannerId === "SLOP-A11Y-002");

  assert.equal(svgHits.length, 1);
  assert.equal(svgHits[0].line, 4);
  assert.equal(labelHits.length, 1);
  assert.equal(labelHits[0].line, 10);
});

test("Zero-dependency 6-tool Stdio MCP server handles initialize, tools/list, and tools/call over JSON-RPC", () => {
  assert.equal(MCP_TOOLS.length, 6);

  const initRes = processJsonRpcMessage({
    jsonrpc: "2.0",
    id: 1,
    method: "initialize",
    params: { protocolVersion: "2024-11-05" }
  });
  assert.equal(initRes.result.serverInfo.name, "unprompted-mcp");

  const listRes = processJsonRpcMessage({ jsonrpc: "2.0", id: 2, method: "tools/list" });
  assert.equal(listRes.result.tools.length, 6);

  const fixRes = processJsonRpcMessage({
    jsonrpc: "2.0",
    id: 25,
    method: "tools/call",
    params: {
      name: "unprompted_fix",
      arguments: {
        filename: "Card.tsx",
        code: `<div className="transition-all hover:scale-105 h-screen">🚀 Ready</div>`
      }
    }
  });
  const parsedFix = JSON.parse(fixRes.result.content[0].text);
  assert.equal(parsedFix.changed, true);
  assert.match(parsedFix.output, /transition-colors/);
  assert.match(parsedFix.output, /min-h-dvh/);

  const callRes = processJsonRpcMessage({
    jsonrpc: "2.0",
    id: 3,
    method: "tools/call",
    params: {
      name: "unprompted_audit",
      arguments: {
        filename: "Banner.tsx",
        code: `<h1 className="text-6xl bg-gradient-to-r from-indigo-500 to-pink-500 bg-clip-text text-transparent">✨ Supercharge your app</h1>`
      }
    }
  });
  const parsedAudit = JSON.parse(callRes.result.content[0].text);
  assert.ok(parsedAudit.errors >= 3);
  assert.match(parsedAudit.deliveryGate, /Verdict\s*:\s*FAIL/);

  // Real stdio child-process roundtrip
  const mcpPath = path.join(REPO_ROOT, "mcp", "server.mjs");
  const inputLines =
    JSON.stringify({ jsonrpc: "2.0", id: 10, method: "ping" }) +
    "\n" +
    JSON.stringify({
      jsonrpc: "2.0",
      id: 11,
      method: "tools/call",
      params: { name: "unprompted_contrast", arguments: { fg: "#181614", bg: "#f7f5f0" } }
    }) +
    "\n";

  const proc = spawnSync(process.execPath, [mcpPath], { input: inputLines, encoding: "utf8" });
  assert.equal(proc.status, 0);
  const outLines = proc.stdout.trim().split(/\r?\n/).map((l) => JSON.parse(l));
  assert.equal(outLines.length, 2);
  assert.equal(outLines[0].id, 10);
  assert.equal(JSON.parse(outLines[1].result.content[0].text).aaaNormal, true);
});

test("Installer, doctor diagnostics, mode persistence, and clean removal work end-to-end", () => {
  const tmpBase = fs.mkdtempSync(path.join(os.tmpdir(), "unprompted-v21-test-"));
  try {
    const projectDir = path.join(tmpBase, "sample-app");
    fs.mkdirSync(projectDir, { recursive: true });
    fs.writeFileSync(path.join(projectDir, "DESIGN.md"), renderDesignMd({ projectName: "SampleApp" }), "utf8");

    installProject({
      targetDir: projectDir,
      agents: ["antigravity", "claude", "openclaw", "cursor", "copilot", "qwen"],
      skills: ALL_SKILLS,
      withTokens: true
    });

    saveModeSetting({ mode: "during", globalMode: false, targetDir: projectDir });

    const fakeHome = path.join(tmpBase, "home");
    installGlobal({
      homeDir: fakeHome,
      agents: ["antigravity", "hermes", "openclaw", "claude", "codex"],
      skills: ALL_SKILLS
    });

    const doc = runDoctor({ cwd: projectDir, homeDir: fakeHome });
    assert.equal(doc.localInstalled, true);
    assert.equal(doc.globalInstalled, true);
    assert.equal(doc.hasDesignMd, true);
    assert.equal(doc.designValid, true);

    removeInstallation({ globalMode: true, homeDir: fakeHome });
    assert.ok(!fs.existsSync(path.join(fakeHome, ".hermes", "skills", "design", "unprompted")));
  } finally {
    fs.rmSync(tmpBase, { recursive: true, force: true });
  }
});

test("Live GitHub Pages studio (docs/) passes 100/100 Slop Audit, CSS token contrast, and DESIGN.md validation", () => {
  const docsDir = path.join(REPO_ROOT, "docs");
  const docsAudit = runAudit([docsDir]);
  assert.equal(docsAudit.score, 100);
  assert.equal(docsAudit.grade, "A");
  assert.equal(docsAudit.findings.length, 0);

  const docsCss = fs.readFileSync(path.join(docsDir, "styles.css"), "utf8");
  const cssChecks = auditCssTokens(docsCss);
  assert.ok(cssChecks.length >= 5);
  for (const check of cssChecks) {
    assert.equal(check.aaNormal, true, `docs/styles.css failed AA contrast: ${check.pair}`);
  }

  const docsDesign = fs.readFileSync(path.join(docsDir, "DESIGN.md"), "utf8");
  const designCheck = validateDesignMd(docsDesign);
  assert.equal(designCheck.valid, true);
});

test("PNG brand mark and all 10 Retina WebP comparison/showcase assets exist with valid binary headers", () => {
  const pngBrandMarks = [
    "assets/logo.png",
    "assets/logo-inverse.png"
  ];
  for (const rel of pngBrandMarks) {
    const imgPath = path.join(REPO_ROOT, rel);
    assert.ok(fs.existsSync(imgPath), `Missing PNG brand asset: ${rel}`);
    const buf = fs.readFileSync(imgPath);
    assert.equal(buf[0], 0x89);
    assert.equal(buf[1], 0x50);
    assert.equal(buf[2], 0x4e);
    assert.equal(buf[3], 0x47);
  }

  const webpGalleryAssets = [
    "assets/showcase/xray-anatomy.webp",
    "assets/showcase/multi-brand-worlds.webp",
    "assets/compare/ui/without.webp",
    "assets/compare/ui/with-all.webp",
    "assets/compare/ui/filter-only.webp",
    "assets/compare/ui/direction-only.webp",
    "assets/compare/copywriting/before-after.webp",
    "assets/compare/a11y/before-after.webp",
    "assets/compare/mobile/before-after.webp",
    "assets/compare/code/before-after.webp"
  ];
  for (const rel of webpGalleryAssets) {
    const imgPath = path.join(REPO_ROOT, rel);
    assert.ok(fs.existsSync(imgPath), `Missing WebP gallery asset: ${rel}`);
    const buf = fs.readFileSync(imgPath);
    assert.equal(buf.subarray(0, 4).toString("ascii"), "RIFF");
    assert.equal(buf.subarray(8, 12).toString("ascii"), "WEBP");
  }
});

test("Telegram auditor covers 20 TG rules, passes clean fixtures, and scaffolds BOT.md", () => {
  assert.equal(TELEGRAM_RULES.length, 20);

  const slop = auditTelegram({
    targets: [
      path.join(REPO_ROOT, "test/fixtures/telegram-bot-slop.ts"),
      path.join(REPO_ROOT, "test/fixtures/telegram-miniapp-slop.html")
    ]
  });
  const ids = [...new Set(slop.findings.map((finding) => finding.ruleId))].sort();
  assert.deepEqual(ids, TELEGRAM_RULES.map((rule) => rule.id).sort());
  assert.equal(slop.errors, 8);
  assert.equal(slop.warnings, 12);
  assert.equal(slop.score, 0);
  assert.equal(slop.verdict, "BLOCK");

  const clean = auditTelegram({
    targets: [
      path.join(REPO_ROOT, "test/fixtures/telegram-bot-clean.ts"),
      path.join(REPO_ROOT, "test/fixtures/telegram-miniapp-clean.html")
    ]
  });
  assert.equal(clean.findings.length, 0);
  assert.equal(clean.score, 100);
  assert.equal(clean.verdict, "PASS");

  const inline = auditTelegram({
    sources: [{ rel: "snippet.ts", text: '{ text: "Go", callback_data: "menu:go" }' }]
  });
  assert.equal(inline.filesScanned, 1);
  assert.equal(inline.verdict, "PASS");

  const empty = auditTelegram({ targets: [path.join(REPO_ROOT, "does-not-exist")] });
  assert.equal(empty.verdict, "EMPTY");

  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "unprompted-tg-"));
  const botMd = path.join(tmp, "BOT.md");
  const stdout = process.stdout.write;
  const stderr = process.stderr.write;
  process.stdout.write = () => true;
  process.stderr.write = () => true;
  try {
    assert.equal(runTelegramCli(["--init", botMd]), 0);
    assert.match(fs.readFileSync(botMd, "utf8"), /## 1\. Product/);
    assert.equal(runTelegramCli(["--init", botMd]), 2);
    assert.equal(runTelegramCli(["--init", botMd, "--force"]), 0);
  } finally {
    process.stdout.write = stdout;
    process.stderr.write = stderr;
  }
  fs.rmSync(tmp, { recursive: true, force: true });
});

test("BOT.md validator enforces commands, screens, callbacks, and failure copy", () => {
  const validPath = path.join(REPO_ROOT, "test/fixtures/bot-md-valid.md");
  const validSource = fs.readFileSync(validPath, "utf8");
  const valid = validateBotMd(validSource);
  assert.equal(valid.valid, true);
  assert.equal(valid.issues.length, 0);
  assert.equal(valid.sectionsFound, valid.requiredSections);

  const template = validateBotMd(BOT_MD_TEMPLATE);
  assert.equal(template.valid, false);
  assert.ok(template.issues.some((issue) => issue.code === "BV-11"));

  const brief = renderBotMdBrief({
    name: "Studio bot",
    job: "Book a room and take the deposit",
    metric: "Confirmed bookings per week",
    nonGoal: "Sell equipment"
  });
  assert.match(brief, /^# Studio bot — BOT\.md/m);
  assert.match(brief, /- One job: Book a room and take the deposit/);
  assert.equal(validateBotMd(brief).valid, true);

  const overBudget = validateBotMd(
    validSource.replace(
      "| menu:rooms | 10 |",
      "| menu:rooms:with-a-payload-that-is-far-too-long-for-the-budget | 62 |"
    )
  );
  assert.ok(overBudget.issues.some((issue) => issue.code === "BV-05"));

  const unknownNamespace = validateBotMd(validSource.replace("| pay:start:42 | 12 |", "| cart:start:42 | 13 |"));
  assert.ok(unknownNamespace.issues.some((issue) => issue.code === "BV-06"));

  const extraCommands = Array.from({ length: 6 }, (_, index) => `| /cmd${index} | Extra command ${index} | all |`).join("\n");
  const tooMany = validateBotMd(
    validSource.replace("| /help | Show navigation and the support contact | all |", extraCommands)
  );
  assert.ok(tooMany.issues.some((issue) => issue.code === "BV-02"));

  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "unprompted-botmd-"));
  const goodFile = path.join(tmp, "BOT.md");
  const badFile = path.join(tmp, "BAD.md");
  fs.writeFileSync(goodFile, validSource, "utf8");
  fs.writeFileSync(badFile, BOT_MD_TEMPLATE, "utf8");
  const stdout = process.stdout.write;
  const stderr = process.stderr.write;
  process.stdout.write = () => true;
  process.stderr.write = () => true;
  try {
    assert.equal(runTelegramCli(["--validate", goodFile]), 0);
    assert.equal(runTelegramCli(["--validate", badFile]), 1);
    assert.equal(runTelegramCli(["--validate"]), 2);
  } finally {
    process.stdout.write = stdout;
    process.stderr.write = stderr;
  }
  fs.rmSync(tmp, { recursive: true, force: true });
});

test("Spec bridge flags BOT.md drift and the shipped starters pass their own audit", () => {
  const specText = fs.readFileSync(path.join(REPO_ROOT, "test/fixtures/bot-md-valid.md"), "utf8");

  const cleanWithSpec = auditTelegram({
    targets: [path.join(REPO_ROOT, "test/fixtures/telegram-bot-clean.ts")],
    specText
  });
  assert.equal(cleanWithSpec.spec.namespaces, 3);
  assert.equal(cleanWithSpec.spec.buttons, 4);
  assert.equal(cleanWithSpec.errors, 0);
  assert.ok(cleanWithSpec.findings.some((finding) => finding.ruleId === "SB-02"));

  const slopWithSpec = auditTelegram({
    targets: [path.join(REPO_ROOT, "test/fixtures/telegram-bot-slop.ts")],
    specText
  });
  assert.ok(slopWithSpec.findings.some((finding) => finding.ruleId === "SB-01"));

  const starters = auditTelegram({ targets: [path.join(REPO_ROOT, "skills/unprompted-telegram/assets")] });
  assert.equal(starters.errors, 0);
  assert.equal(starters.warnings, 0);
  assert.equal(starters.score, 100);
  assert.equal(starters.verdict, "PASS");

  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "unprompted-spec-"));
  const specFile = path.join(tmp, "BOT.md");
  fs.writeFileSync(specFile, specText, "utf8");
  const stdout = process.stdout.write;
  const stderr = process.stderr.write;
  process.stdout.write = () => true;
  process.stderr.write = () => true;
  try {
    assert.equal(runTelegramCli([path.join(REPO_ROOT, "test/fixtures/telegram-bot-clean.ts"), "--spec", specFile]), 0);
    assert.equal(runTelegramCli(["--spec"]), 2);
  } finally {
    process.stdout.write = stdout;
    process.stderr.write = stderr;
  }
  fs.rmSync(tmp, { recursive: true, force: true });
});

console.log(`\nAll ${passed} tests passed.`);
