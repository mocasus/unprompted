#!/usr/bin/env node
/**
 * unprompted — Multi-Skill & 18-Agent Installer Engine
 * Repository: https://github.com/mocasus/unprompted
 */

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
export const REPO_ROOT = path.resolve(__dirname, "..");
export const SKILLS_ROOT = path.join(REPO_ROOT, "skills");

export const ALL_SKILLS = [
  "unprompted",
  "unprompted-ui",
  "unprompted-direction",
  "unprompted-copywriting",
  "unprompted-a11y",
  "unprompted-mobile",
  "unprompted-code",
  "unprompted-telegram"
];

export const SUPPORTED_AGENTS = [
  "antigravity",
  "claude",
  "codex",
  "cursor",
  "hermes",
  "openclaw",
  "cline",
  "copilot",
  "windsurf",
  "kiro",
  "trae",
  "qoder",
  "kimi",
  "qwen",
  "opencode",
  "gemini-cli",
  "continue",
  "amp"
];

export function detectInstalledAgents(homeDir = os.homedir()) {
  const checks = [
    ["antigravity", [".gemini", ".antigravity"]],
    ["claude", [".claude"]],
    ["codex", [".codex"]],
    ["cursor", [".cursor"]],
    ["hermes", [".hermes"]],
    ["openclaw", [".openclaw"]],
    ["cline", [".cline"]],
    ["copilot", [".copilot"]],
    ["windsurf", [".codeium", ".windsurf"]],
    ["kiro", [".kiro"]],
    ["trae", [".trae"]],
    ["qoder", [".qoder", ".qoder-cli"]],
    ["kimi", [".kimi", ".kimi-work"]],
    ["qwen", [".qwen"]],
    ["opencode", [path.join(".config", "opencode")]],
    ["gemini-cli", [".gemini"]],
    ["continue", [".continue"]],
    ["amp", [".amp"]]
  ];

  const found = [];
  for (const [agent, relPaths] of checks) {
    if (relPaths.some((rel) => fs.existsSync(path.join(homeDir, rel)))) {
      found.push(agent);
    }
  }
  return found.length > 0 ? found : ["antigravity", "claude", "codex", "cursor", "hermes", "openclaw"];
}

function copyDirRecursive(src, dest, dryRun, actions) {
  actions.push({ type: "copy-dir", dest });
  if (dryRun) return;
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath, dryRun, actions);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function removePathSafe(targetPath, dryRun, actions) {
  if (!fs.existsSync(targetPath)) return;
  actions.push({ type: "remove", dest: targetPath });
  if (!dryRun) {
    fs.rmSync(targetPath, { recursive: true, force: true });
  }
}

function writeOrAppendRule(srcFile, destFile, { force = false, dryRun = false }, actions) {
  const incoming = fs.readFileSync(srcFile, "utf8");
  if (fs.existsSync(destFile) && !force) {
    const existing = fs.readFileSync(destFile, "utf8");
    if (existing.includes("Unprompted") || existing.includes("unprompted")) {
      actions.push({ type: "skip-existing", dest: destFile });
      return;
    }
    actions.push({ type: "append", dest: destFile });
    if (!dryRun) {
      const separator = existing.endsWith("\n") ? "\n---\n\n" : "\n\n---\n\n";
      fs.writeFileSync(destFile, existing + separator + incoming, "utf8");
    }
    return;
  }

  actions.push({ type: "write", dest: destFile });
  if (!dryRun) {
    fs.mkdirSync(path.dirname(destFile), { recursive: true });
    fs.writeFileSync(destFile, incoming, "utf8");
  }
}

export function saveModeSetting({ mode, globalMode = false, targetDir = process.cwd(), homeDir = os.homedir(), dryRun = false }) {
  if (!["during", "after", "ask"].includes(mode)) {
    throw new Error(`Invalid mode "${mode}". Choose: during, after, or ask.`);
  }
  const dest = globalMode
    ? path.join(homeDir, ".unprompted", "settings.json")
    : path.join(path.resolve(targetDir), ".unpromptedrc.json");

  const payload = JSON.stringify({ mode, version: "2.0.0", updatedAt: new Date().toISOString() }, null, 2) + "\n";
  if (!dryRun) {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, payload, "utf8");
  }
  return dest;
}

export function installProject({
  targetDir,
  agents = SUPPORTED_AGENTS,
  skills = ALL_SKILLS,
  withTokens = false,
  force = false,
  dryRun = false
}) {
  const root = path.resolve(targetDir);
  const actions = [];

  for (const skillName of skills) {
    const skillSrc = path.join(SKILLS_ROOT, skillName);
    // Shared .agents/skills/<skill> directory read by Antigravity, Codex, OpenClaw, Amp, OpenCode, Qoder, etc.
    copyDirRecursive(skillSrc, path.join(root, ".agents", "skills", skillName), dryRun, actions);

    if (agents.includes("claude")) {
      copyDirRecursive(skillSrc, path.join(root, ".claude", "skills", skillName), dryRun, actions);
    }
    if (agents.includes("openclaw")) {
      copyDirRecursive(skillSrc, path.join(root, "skills", skillName), dryRun, actions);
    }
    if (agents.includes("qwen")) {
      copyDirRecursive(skillSrc, path.join(root, ".qwen", "skills", skillName), dryRun, actions);
    }
  }

  // Session pointer rules
  writeOrAppendRule(path.join(REPO_ROOT, "AGENTS.md"), path.join(root, "AGENTS.md"), { force, dryRun }, actions);

  if (agents.includes("antigravity") || agents.includes("gemini-cli")) {
    writeOrAppendRule(path.join(REPO_ROOT, "adapters", "antigravity", "GEMINI.md"), path.join(root, "GEMINI.md"), { force, dryRun }, actions);
  }
  if (agents.includes("claude")) {
    writeOrAppendRule(path.join(REPO_ROOT, "adapters", "claude", "CLAUDE.md"), path.join(root, "CLAUDE.md"), { force, dryRun }, actions);
  }
  if (agents.includes("qwen")) {
    writeOrAppendRule(path.join(REPO_ROOT, "rules", "AGENTS.md"), path.join(root, "QWEN.md"), { force, dryRun }, actions);
  }
  if (agents.includes("cursor")) {
    writeOrAppendRule(path.join(REPO_ROOT, "adapters", "cursor", "unprompted.mdc"), path.join(root, ".cursor", "rules", "unprompted.mdc"), { force: true, dryRun }, actions);
  }
  if (agents.includes("copilot")) {
    writeOrAppendRule(path.join(REPO_ROOT, "adapters", "copilot", "copilot-instructions.md"), path.join(root, ".github", "copilot-instructions.md"), { force, dryRun }, actions);
  }
  if (agents.includes("windsurf")) {
    writeOrAppendRule(path.join(REPO_ROOT, "adapters", "windsurf", ".windsurfrules"), path.join(root, ".windsurfrules"), { force, dryRun }, actions);
  }
  if (agents.includes("cline")) {
    writeOrAppendRule(path.join(REPO_ROOT, "adapters", "cline", ".clinerules"), path.join(root, ".clinerules"), { force, dryRun }, actions);
  }
  if (agents.includes("kiro")) {
    writeOrAppendRule(path.join(REPO_ROOT, "adapters", "kiro", "unprompted-design.md"), path.join(root, ".kiro", "steering", "unprompted-design.md"), { force: true, dryRun }, actions);
  }
  if (agents.includes("trae")) {
    writeOrAppendRule(path.join(REPO_ROOT, "adapters", "trae", "project_rules.md"), path.join(root, ".trae", "rules", "project_rules.md"), { force, dryRun }, actions);
  }

  if (withTokens) {
    const tokenDest = path.join(root, "styles", "unprompted-tokens.css");
    actions.push({ type: "write", dest: tokenDest });
    if (!dryRun) {
      fs.mkdirSync(path.dirname(tokenDest), { recursive: true });
      fs.copyFileSync(path.join(SKILLS_ROOT, "unprompted", "assets", "tokens.css"), tokenDest);
    }
  }

  return actions;
}

export function installGlobal({
  homeDir = os.homedir(),
  agents = SUPPORTED_AGENTS,
  skills = ALL_SKILLS,
  dryRun = false
}) {
  const actions = [];

  for (const skillName of skills) {
    const skillSrc = path.join(SKILLS_ROOT, skillName);

    // Universal ~/.agents/skills/<skill>
    copyDirRecursive(skillSrc, path.join(homeDir, ".agents", "skills", skillName), dryRun, actions);

    if (agents.includes("antigravity") || agents.includes("gemini-cli")) {
      copyDirRecursive(skillSrc, path.join(homeDir, ".gemini", "config", "skills", skillName), dryRun, actions);
    }
    if (agents.includes("hermes")) {
      copyDirRecursive(skillSrc, path.join(homeDir, ".hermes", "skills", "design", skillName), dryRun, actions);
    }
    if (agents.includes("openclaw")) {
      copyDirRecursive(skillSrc, path.join(homeDir, ".openclaw", "skills", skillName), dryRun, actions);
    }
    if (agents.includes("claude")) {
      copyDirRecursive(skillSrc, path.join(homeDir, ".claude", "skills", skillName), dryRun, actions);
    }
    if (agents.includes("codex")) {
      copyDirRecursive(skillSrc, path.join(homeDir, ".codex", "skills", skillName), dryRun, actions);
    }
    if (agents.includes("qwen")) {
      copyDirRecursive(skillSrc, path.join(homeDir, ".qwen", "skills", skillName), dryRun, actions);
    }
  }

  return actions;
}

export function removeInstallation({ globalMode = false, targetDir = process.cwd(), homeDir = os.homedir(), dryRun = false }) {
  const actions = [];
  if (globalMode) {
    for (const skillName of ALL_SKILLS) {
      removePathSafe(path.join(homeDir, ".agents", "skills", skillName), dryRun, actions);
      removePathSafe(path.join(homeDir, ".gemini", "config", "skills", skillName), dryRun, actions);
      removePathSafe(path.join(homeDir, ".hermes", "skills", "design", skillName), dryRun, actions);
      removePathSafe(path.join(homeDir, ".openclaw", "skills", skillName), dryRun, actions);
      removePathSafe(path.join(homeDir, ".claude", "skills", skillName), dryRun, actions);
      removePathSafe(path.join(homeDir, ".codex", "skills", skillName), dryRun, actions);
      removePathSafe(path.join(homeDir, ".qwen", "skills", skillName), dryRun, actions);
    }
  } else {
    const root = path.resolve(targetDir);
    for (const skillName of ALL_SKILLS) {
      removePathSafe(path.join(root, ".agents", "skills", skillName), dryRun, actions);
      removePathSafe(path.join(root, ".claude", "skills", skillName), dryRun, actions);
      removePathSafe(path.join(root, "skills", skillName), dryRun, actions);
      removePathSafe(path.join(root, ".qwen", "skills", skillName), dryRun, actions);
    }
    removePathSafe(path.join(root, ".cursor", "rules", "unprompted.mdc"), dryRun, actions);
    removePathSafe(path.join(root, ".kiro", "steering", "unprompted-design.md"), dryRun, actions);
  }
  return actions;
}

export function parseCsvOption(raw, validList, label) {
  if (!raw || raw === "all") return [...validList];
  const items = raw
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
  for (const item of items) {
    if (!validList.includes(item)) {
      throw new Error(`Unsupported ${label} "${item}". Supported: ${validList.join(", ")}`);
    }
  }
  return items;
}

// Allow direct invocation of scripts/install.mjs for backwards compatibility
const invokedDirectly =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename);

if (invokedDirectly) {
  import("../cli/index.mjs").then((mod) => mod.runCli(process.argv.slice(2)));
}
