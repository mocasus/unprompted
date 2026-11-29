#!/usr/bin/env node
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { runAudit } from "../skills/unprompted/scripts/slop-audit.mjs";
import { installGlobal, installProject } from "../scripts/install.mjs";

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

console.log("unprompted // running test suite...\n");

test("SKILL.md contains valid agentskills.io + Hermes + OpenClaw YAML frontmatter", () => {
  const skillMd = fs.readFileSync(path.join(REPO_ROOT, "skills", "unprompted", "SKILL.md"), "utf8");
  assert.match(skillMd, /^---\r?\n[\s\S]+?\r?\n---/);
  assert.match(skillMd, /^name:\s*unprompted$/m);
  assert.match(skillMd, /^description:\s*>-\r?\n/m);
  assert.match(skillMd, /^version:\s*1\.0\.0$/m);
  assert.match(skillMd, /^license:\s*MIT$/m);
  assert.match(skillMd, /openclaw:/);
});

test("Reference HTML patterns score 100/100 (Grade A) with zero findings", () => {
  const htmlPath = path.join(REPO_ROOT, "skills", "unprompted", "assets", "reference-patterns.html");
  const cssPath = path.join(REPO_ROOT, "skills", "unprompted", "assets", "tokens.css");
  const report = runAudit([htmlPath, cssPath]);
  assert.equal(report.filesScanned, 2);
  assert.equal(report.score, 100);
  assert.equal(report.grade, "A");
  assert.equal(report.findings.length, 0);
});

test("Clean crafted TSX fixture scores 100/100 (Grade A) with zero false positives", () => {
  const cleanPath = path.join(REPO_ROOT, "test", "fixtures", "clean-crafted-ui.tsx");
  const report = runAudit([cleanPath]);
  assert.equal(report.score, 100);
  assert.equal(report.grade, "A");
  assert.equal(report.findings.length, 0);
});

test("Bad AI slop TSX fixture triggers all expected slop categories & Grade F", () => {
  const badPath = path.join(REPO_ROOT, "test", "fixtures", "bad-ai-slop.tsx");
  const report = runAudit([badPath]);
  assert.equal(report.grade, "F");
  assert.ok(report.errors >= 5, `Expected >= 5 errors, got ${report.errors}`);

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

test("CLI binary outputs valid JSON and appropriate exit codes", () => {
  const cliPath = path.join(REPO_ROOT, "skills", "unprompted", "scripts", "slop-audit.mjs");
  const cleanPath = path.join(REPO_ROOT, "test", "fixtures", "clean-crafted-ui.tsx");
  const badPath = path.join(REPO_ROOT, "test", "fixtures", "bad-ai-slop.tsx");

  const okRun = spawnSync(process.execPath, [cliPath, cleanPath, "--json"], { encoding: "utf8" });
  assert.equal(okRun.status, 0);
  const okJson = JSON.parse(okRun.stdout);
  assert.equal(okJson.score, 100);

  const failRun = spawnSync(process.execPath, [cliPath, badPath, "--json"], { encoding: "utf8" });
  assert.equal(failRun.status, 1);
  const failJson = JSON.parse(failRun.stdout);
  assert.equal(failJson.grade, "F");
});

test("Universal installer copies skills & adapters into project and global temp directories safely", () => {
  const tmpBase = fs.mkdtempSync(path.join(os.tmpdir(), "unprompted-test-"));
  try {
    const projectDir = path.join(tmpBase, "sample-app");
    fs.mkdirSync(projectDir, { recursive: true });
    fs.writeFileSync(path.join(projectDir, "AGENTS.md"), "# Existing Project Rules\nKeep backend strict.\n", "utf8");

    installProject({
      targetDir: projectDir,
      agents: ["antigravity", "claude", "openclaw", "cursor", "copilot", "windsurf", "cline", "kiro", "trae"],
      withTokens: true
    });

    assert.ok(fs.existsSync(path.join(projectDir, ".agents", "skills", "unprompted", "SKILL.md")));
    assert.ok(fs.existsSync(path.join(projectDir, ".claude", "skills", "unprompted", "SKILL.md")));
    assert.ok(fs.existsSync(path.join(projectDir, "skills", "unprompted", "SKILL.md")));
    assert.ok(fs.existsSync(path.join(projectDir, ".cursor", "rules", "unprompted.mdc")));
    assert.ok(fs.existsSync(path.join(projectDir, ".github", "copilot-instructions.md")));
    assert.ok(fs.existsSync(path.join(projectDir, "styles", "unprompted-tokens.css")));

    // Verify existing AGENTS.md was preserved and appended, not clobbered
    const mergedAgents = fs.readFileSync(path.join(projectDir, "AGENTS.md"), "utf8");
    assert.match(mergedAgents, /Existing Project Rules/);
    assert.match(mergedAgents, /Unprompted Web Design Operating Rules/);

    // Verify global mode for Hermes, OpenClaw, Antigravity, Claude, Codex
    const fakeHome = path.join(tmpBase, "home");
    installGlobal({
      homeDir: fakeHome,
      agents: ["antigravity", "hermes", "openclaw", "claude", "codex"]
    });
    assert.ok(fs.existsSync(path.join(fakeHome, ".hermes", "skills", "design", "unprompted", "SKILL.md")));
    assert.ok(fs.existsSync(path.join(fakeHome, ".openclaw", "skills", "unprompted", "SKILL.md")));
    assert.ok(fs.existsSync(path.join(fakeHome, ".gemini", "config", "skills", "unprompted", "SKILL.md")));
    assert.ok(fs.existsSync(path.join(fakeHome, ".claude", "skills", "unprompted", "SKILL.md")));
    assert.ok(fs.existsSync(path.join(fakeHome, ".codex", "skills", "unprompted", "SKILL.md")));
  } finally {
    fs.rmSync(tmpBase, { recursive: true, force: true });
  }
});

test("Bilingual READMEs reference existing valid SVG visual assets", () => {
  for (const readmeName of ["README.md", "README.id.md"]) {
    const readme = fs.readFileSync(path.join(REPO_ROOT, readmeName), "utf8");
    const assetMatches = [...readme.matchAll(/\.\/docs\/assets\/([a-z0-9-]+\.svg)/gi)];
    assert.ok(assetMatches.length >= 5, `Expected SVG asset links in ${readmeName}`);
    for (const match of assetMatches) {
      const svgPath = path.join(REPO_ROOT, "docs", "assets", match[1]);
      assert.ok(fs.existsSync(svgPath), `Missing SVG asset: ${svgPath}`);
      const svgContent = fs.readFileSync(svgPath, "utf8");
      assert.match(svgContent, /^<svg\b[\s\S]+<\/svg>\s*$/);
    }
  }
});

console.log(`\nAll ${passed} tests passed.`);
