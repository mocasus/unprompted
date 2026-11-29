#!/usr/bin/env node
/**
 * unprompted — Universal Multi-Agent Skill & Rules Installer
 * Supports Antigravity, Hermes Agent, OpenClaw, Claude Code, Codex, Cursor,
 * GitHub Copilot, Windsurf, Cline, Kiro, and Trae.
 * Repository: https://github.com/mocasus/unprompted
 */

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "..");
const SKILL_SRC = path.join(REPO_ROOT, "skills", "unprompted");

const SUPPORTED_AGENTS = [
  "antigravity",
  "hermes",
  "openclaw",
  "claude",
  "codex",
  "cursor",
  "copilot",
  "windsurf",
  "cline",
  "kiro",
  "trae"
];

function printHelp() {
  console.log(`
unprompted // universal installer v1.0.0

Usage:
  node scripts/install.mjs --target <project-dir> [--agents <list|all>] [--with-tokens] [--dry-run]
  node scripts/install.mjs --global [--agents <list|all>] [--dry-run]

Options:
  --target <dir>   Install skill & adapters into a specific project directory
  --global         Install skill into global user directories (~/.hermes, ~/.openclaw, ~/.claude, ~/.codex, ~/.gemini)
  --agents <list>  Comma-separated list or 'all' (default: 'all')
                   Supported: ${SUPPORTED_AGENTS.join(", ")}
  --with-tokens    Also copy tokens.css into <target>/styles/unprompted-tokens.css (project mode)
  --force          Overwrite existing rule files instead of appending safely
  --dry-run        Preview planned file operations without writing to disk
  -h, --help       Show this help message
`.trim());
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

function writeOrAppendRule(srcFile, destFile, { force = false, dryRun = false }, actions) {
  const incoming = fs.readFileSync(srcFile, "utf8");
  const marker = "Unprompted";

  if (fs.existsSync(destFile) && !force) {
    const existing = fs.readFileSync(destFile, "utf8");
    if (existing.includes(marker) || existing.includes("unprompted")) {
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

export function installProject({ targetDir, agents, withTokens = false, force = false, dryRun = false }) {
  const root = path.resolve(targetDir);
  const actions = [];

  // 1. Always install the standard agentskills.io bundle under .agents/skills/unprompted
  //    (Read natively by Antigravity, OpenClaw, Codex, and compatible skill loaders)
  copyDirRecursive(SKILL_SRC, path.join(root, ".agents", "skills", "unprompted"), dryRun, actions);

  // Universal root AGENTS.md
  writeOrAppendRule(path.join(REPO_ROOT, "AGENTS.md"), path.join(root, "AGENTS.md"), { force, dryRun }, actions);

  if (agents.includes("antigravity")) {
    writeOrAppendRule(
      path.join(REPO_ROOT, "adapters", "antigravity", "GEMINI.md"),
      path.join(root, "GEMINI.md"),
      { force, dryRun },
      actions
    );
  }

  if (agents.includes("claude")) {
    copyDirRecursive(SKILL_SRC, path.join(root, ".claude", "skills", "unprompted"), dryRun, actions);
    writeOrAppendRule(
      path.join(REPO_ROOT, "adapters", "claude", "CLAUDE.md"),
      path.join(root, "CLAUDE.md"),
      { force, dryRun },
      actions
    );
  }

  if (agents.includes("openclaw")) {
    copyDirRecursive(SKILL_SRC, path.join(root, "skills", "unprompted"), dryRun, actions);
  }

  if (agents.includes("cursor")) {
    writeOrAppendRule(
      path.join(REPO_ROOT, "adapters", "cursor", "unprompted.mdc"),
      path.join(root, ".cursor", "rules", "unprompted.mdc"),
      { force: true, dryRun },
      actions
    );
  }

  if (agents.includes("copilot")) {
    writeOrAppendRule(
      path.join(REPO_ROOT, "adapters", "copilot", "copilot-instructions.md"),
      path.join(root, ".github", "copilot-instructions.md"),
      { force, dryRun },
      actions
    );
  }

  if (agents.includes("windsurf")) {
    writeOrAppendRule(
      path.join(REPO_ROOT, "adapters", "windsurf", ".windsurfrules"),
      path.join(root, ".windsurfrules"),
      { force, dryRun },
      actions
    );
  }

  if (agents.includes("cline")) {
    writeOrAppendRule(
      path.join(REPO_ROOT, "adapters", "cline", ".clinerules"),
      path.join(root, ".clinerules"),
      { force, dryRun },
      actions
    );
  }

  if (agents.includes("kiro")) {
    writeOrAppendRule(
      path.join(REPO_ROOT, "adapters", "kiro", "unprompted-design.md"),
      path.join(root, ".kiro", "steering", "unprompted-design.md"),
      { force: true, dryRun },
      actions
    );
  }

  if (agents.includes("trae")) {
    writeOrAppendRule(
      path.join(REPO_ROOT, "adapters", "trae", "project_rules.md"),
      path.join(root, ".trae", "rules", "project_rules.md"),
      { force, dryRun },
      actions
    );
  }

  if (withTokens) {
    const tokenDest = path.join(root, "styles", "unprompted-tokens.css");
    actions.push({ type: "write", dest: tokenDest });
    if (!dryRun) {
      fs.mkdirSync(path.dirname(tokenDest), { recursive: true });
      fs.copyFileSync(path.join(SKILL_SRC, "assets", "tokens.css"), tokenDest);
    }
  }

  return actions;
}

export function installGlobal({ homeDir = os.homedir(), agents, dryRun = false }) {
  const actions = [];

  // Shared ~/.agents/skills/unprompted standard path
  copyDirRecursive(SKILL_SRC, path.join(homeDir, ".agents", "skills", "unprompted"), dryRun, actions);

  if (agents.includes("antigravity")) {
    copyDirRecursive(SKILL_SRC, path.join(homeDir, ".gemini", "config", "skills", "unprompted"), dryRun, actions);
  }

  if (agents.includes("hermes")) {
    copyDirRecursive(SKILL_SRC, path.join(homeDir, ".hermes", "skills", "design", "unprompted"), dryRun, actions);
  }

  if (agents.includes("openclaw")) {
    copyDirRecursive(SKILL_SRC, path.join(homeDir, ".openclaw", "skills", "unprompted"), dryRun, actions);
  }

  if (agents.includes("claude")) {
    copyDirRecursive(SKILL_SRC, path.join(homeDir, ".claude", "skills", "unprompted"), dryRun, actions);
  }

  if (agents.includes("codex")) {
    copyDirRecursive(SKILL_SRC, path.join(homeDir, ".codex", "skills", "unprompted"), dryRun, actions);
  }

  return actions;
}

function parseAgents(raw) {
  if (!raw || raw === "all") return [...SUPPORTED_AGENTS];
  const items = raw
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
  for (const a of items) {
    if (!SUPPORTED_AGENTS.includes(a)) {
      throw new Error(`Unsupported agent "${a}". Supported: ${SUPPORTED_AGENTS.join(", ")}`);
    }
  }
  return items;
}

function main() {
  const args = process.argv.slice(2);
  if (args.length === 0 || args.includes("-h") || args.includes("--help")) {
    printHelp();
    process.exit(0);
  }

  const dryRun = args.includes("--dry-run");
  const force = args.includes("--force");
  const withTokens = args.includes("--with-tokens");
  const globalMode = args.includes("--global");

  const targetIdx = args.indexOf("--target");
  const targetDir = targetIdx !== -1 ? args[targetIdx + 1] : null;

  const agentsIdx = args.indexOf("--agents");
  const rawAgents = agentsIdx !== -1 ? args[agentsIdx + 1] : "all";

  if (!globalMode && !targetDir) {
    console.error("[unprompted] Specify either `--target <project-dir>` or `--global`. Run with `--help` for usage.");
    process.exit(1);
  }

  const agents = parseAgents(rawAgents);
  const actions = globalMode
    ? installGlobal({ agents, dryRun })
    : installProject({ targetDir, agents, withTokens, force, dryRun });

  console.log(`unprompted // ${dryRun ? "DRY RUN" : "INSTALLED"} (${globalMode ? "global" : path.resolve(targetDir)})`);
  for (const act of actions) {
    console.log(`  [${act.type}] ${act.dest}`);
  }
}

const invokedDirectly =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename);

if (invokedDirectly) {
  main();
}
