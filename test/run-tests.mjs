#!/usr/bin/env node
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { runAudit } from "../skills/unprompted/scripts/slop-audit.mjs";
import { auditCssTokens, evaluatePair } from "../skills/unprompted-a11y/scripts/contrast-check.mjs";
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

console.log("unprompted v2.0.0 // running full verification suite...\n");

test("All 7 modular skills contain valid agentskills.io frontmatter and standalone unprompted.md is synced", () => {
  assert.equal(ALL_SKILLS.length, 7);
  for (const skill of ALL_SKILLS) {
    const skillPath = path.join(REPO_ROOT, "skills", skill, "SKILL.md");
    assert.ok(fs.existsSync(skillPath), `Missing ${skillPath}`);
    const content = fs.readFileSync(skillPath, "utf8");
    assert.match(content, /^---\r?\n[\s\S]+?\r?\n---/);
    assert.match(content, new RegExp(`^name:\\s*${skill}$`, "m"));
    assert.match(content, /^version:\s*2\.0\.0$/m);
    assert.match(content, /^license:\s*MIT$/m);
  }

  const singleFile = fs.readFileSync(path.join(REPO_ROOT, "unprompted.md"), "utf8");
  assert.match(singleFile, /UNPROMPTED DELIVERY GATE/);
  assert.match(singleFile, /`U-01`/);
  assert.match(singleFile, /`U-35`/);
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
    ".qoder-plugin/plugin.json"
  ];

  for (const rel of jsonManifests) {
    const full = path.join(REPO_ROOT, rel);
    assert.ok(fs.existsSync(full), `Missing plugin manifest: ${rel}`);
    const parsed = JSON.parse(fs.readFileSync(full, "utf8"));
    assert.ok(parsed.name === "unprompted", `Expected name=unprompted in ${rel}`);
  }
  assert.ok(fs.existsSync(path.join(REPO_ROOT, ".cline-plugin", "plugin.js")));
});

test("WCAG 2.2 contrast-check.mjs accurately evaluates hex pairs and passes tokens.css", () => {
  const passPair = evaluatePair("#181614", "#f7f5f0");
  assert.ok(passPair.ratio >= 14, `Expected >= 14:1, got ${passPair.ratio}`);
  assert.equal(passPair.aaaNormal, true);

  const failPair = evaluatePair("#cbd5e1", "#ffffff");
  assert.equal(failPair.aaNormal, false);

  const tokensCss = fs.readFileSync(path.join(REPO_ROOT, "skills", "unprompted", "assets", "tokens.css"), "utf8");
  const results = auditCssTokens(tokensCss);
  assert.ok(results.length >= 8, `Expected >= 8 token pairs, got ${results.length}`);
  for (const r of results) {
    assert.equal(r.aaNormal, true, `Token pair failed AA contrast: ${r.scope} ${r.pair} (${r.ratio}:1)`);
  }
});

test("Reference HTML patterns and clean TSX fixture score 100/100 (Grade A)", () => {
  const htmlPath = path.join(REPO_ROOT, "skills", "unprompted", "assets", "reference-patterns.html");
  const cssPath = path.join(REPO_ROOT, "skills", "unprompted", "assets", "tokens.css");
  const cleanPath = path.join(REPO_ROOT, "test", "fixtures", "clean-crafted-ui.tsx");

  const report = runAudit([htmlPath, cssPath, cleanPath]);
  assert.equal(report.filesScanned, 3);
  assert.equal(report.score, 100);
  assert.equal(report.grade, "A");
  assert.equal(report.findings.length, 0);
});

test("Bad AI slop TSX fixture triggers all 12 rule categories & Grade F", () => {
  const badPath = path.join(REPO_ROOT, "test", "fixtures", "bad-ai-slop.tsx");
  const report = runAudit([badPath]);
  assert.equal(report.grade, "F");

  const rulesTriggered = new Set(report.findings.map((f) => f.ruleId));
  for (const expectedRule of [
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
    "SLOP-CPY-003"
  ]) {
    assert.ok(rulesTriggered.has(expectedRule), `Expected rule ${expectedRule} to trigger`);
  }
});

test("CLI binaries output valid JSON and expected exit codes", () => {
  const cliPath = path.join(REPO_ROOT, "skills", "unprompted", "scripts", "slop-audit.mjs");
  const cleanPath = path.join(REPO_ROOT, "test", "fixtures", "clean-crafted-ui.tsx");
  const badPath = path.join(REPO_ROOT, "test", "fixtures", "bad-ai-slop.tsx");

  const okRun = spawnSync(process.execPath, [cliPath, cleanPath, "--json"], { encoding: "utf8" });
  assert.equal(okRun.status, 0);
  assert.equal(JSON.parse(okRun.stdout).score, 100);

  const failRun = spawnSync(process.execPath, [cliPath, badPath, "--json"], { encoding: "utf8" });
  assert.equal(failRun.status, 1);
  assert.equal(JSON.parse(failRun.stdout).grade, "F");
});

test("Installer installs all 7 skills, persists usage mode, and removes cleanly", () => {
  const tmpBase = fs.mkdtempSync(path.join(os.tmpdir(), "unprompted-v2-test-"));
  try {
    const projectDir = path.join(tmpBase, "sample-app");
    fs.mkdirSync(projectDir, { recursive: true });
    fs.writeFileSync(path.join(projectDir, "AGENTS.md"), "# Existing Rules\n", "utf8");

    installProject({
      targetDir: projectDir,
      agents: ["antigravity", "claude", "openclaw", "cursor", "copilot", "qwen"],
      skills: ALL_SKILLS,
      withTokens: true
    });

    for (const skill of ALL_SKILLS) {
      assert.ok(fs.existsSync(path.join(projectDir, ".agents", "skills", skill, "SKILL.md")));
      assert.ok(fs.existsSync(path.join(projectDir, ".claude", "skills", skill, "SKILL.md")));
      assert.ok(fs.existsSync(path.join(projectDir, ".qwen", "skills", skill, "SKILL.md")));
    }
    assert.ok(fs.existsSync(path.join(projectDir, "QWEN.md")));

    const modeFile = saveModeSetting({ mode: "during", globalMode: false, targetDir: projectDir });
    assert.equal(JSON.parse(fs.readFileSync(modeFile, "utf8")).mode, "during");

    // Global install + clean removal
    const fakeHome = path.join(tmpBase, "home");
    installGlobal({
      homeDir: fakeHome,
      agents: ["antigravity", "hermes", "openclaw", "claude", "codex", "qwen"],
      skills: ALL_SKILLS
    });
    assert.ok(fs.existsSync(path.join(fakeHome, ".hermes", "skills", "design", "unprompted-direction", "SKILL.md")));
    assert.ok(fs.existsSync(path.join(fakeHome, ".openclaw", "skills", "unprompted-mobile", "SKILL.md")));

    removeInstallation({ globalMode: true, homeDir: fakeHome });
    assert.ok(!fs.existsSync(path.join(fakeHome, ".hermes", "skills", "design", "unprompted")));
    assert.ok(!fs.existsSync(path.join(fakeHome, ".openclaw", "skills", "unprompted")));
  } finally {
    fs.rmSync(tmpBase, { recursive: true, force: true });
  }
});

test("All rendered PNG banners, logos, and Before/After comparison screenshots exist and have valid PNG headers", () => {
  const requiredImages = [
    "assets/logo.png",
    "assets/banner-light.png",
    "assets/banner-dark.png",
    "assets/compare/ui/without.png",
    "assets/compare/ui/with-all.png",
    "assets/compare/ui/filter-only.png",
    "assets/compare/ui/direction-only.png",
    "assets/compare/copywriting/before-after.png",
    "assets/compare/a11y/before-after.png",
    "assets/compare/mobile/before-after.png",
    "assets/compare/code/before-after.png"
  ];

  for (const rel of requiredImages) {
    const imgPath = path.join(REPO_ROOT, rel);
    assert.ok(fs.existsSync(imgPath), `Missing rendered screenshot: ${rel}`);
    const buf = fs.readFileSync(imgPath);
    assert.ok(buf.length > 2048, `Image unexpectedly small: ${rel}`);
    // Verify PNG signature: 89 50 4E 47
    assert.equal(buf[0], 0x89);
    assert.equal(buf[1], 0x50);
    assert.equal(buf[2], 0x4e);
    assert.equal(buf[3], 0x47);
  }
});

console.log(`\nAll ${passed} tests passed.`);
