#!/usr/bin/env node
/**
 * unprompted — Interactive & Flag-Driven CLI
 * Run: npx github:mocasus/unprompted
 */

import path from "node:path";
import process from "node:process";
import readline from "node:readline/promises";
import { fileURLToPath } from "node:url";

import {
  ALL_SKILLS,
  SUPPORTED_AGENTS,
  detectInstalledAgents,
  installGlobal,
  installProject,
  parseCsvOption,
  removeInstallation,
  saveModeSetting
} from "../scripts/install.mjs";

function printBanner() {
  console.log(`
  unprompted v2.0.0 — Rules & DESIGN.md Direction for AI Coding Agents
  ────────────────────────────────────────────────────────────────────
`.trimEnd());
}

function printHelp() {
  printBanner();
  console.log(`
  Usage:
    npx github:mocasus/unprompted                     Interactive setup wizard
    npx github:mocasus/unprompted --global            Install all 7 skills globally
    npx github:mocasus/unprompted --target ./app      Install into a specific project
    npx github:mocasus/unprompted --mode during       Save default usage mode (during | after | ask)
    npx github:mocasus/unprompted --update            Refresh global & local installations
    npx github:mocasus/unprompted --remove            Remove installed skill folders

  Options:
    --target <dir>     Project path (defaults to current directory when non-global)
    --global           Install under your home directory (~/.agents, ~/.hermes, ~/.openclaw, etc.)
    --skills <list>    Comma-separated skills or 'all' (default: 'all')
                       Available: ${ALL_SKILLS.join(", ")}
    --agents <list>    Comma-separated agents or 'all' (default: auto-detected)
                       Available: ${SUPPORTED_AGENTS.join(", ")}
    --mode <value>     Save session preference: during | after | ask
    --with-tokens      Copy tokens.css into <target>/styles/unprompted-tokens.css
    --force            Overwrite existing rule files instead of appending
    --update           Re-sync all skills cleanly (equivalent to --force refresh)
    --remove           Remove installed unprompted skill folders
    --dry-run          Preview file operations without writing to disk
    -h, --help         Show this help message
`);
}

async function runInteractiveWizard() {
  printBanner();
  const detected = detectInstalledAgents();
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

  try {
    console.log(`\n  Detected agents on this machine: ${detected.join(", ")}\n`);

    const scopeAns = (await rl.question("  1. Where should unprompted be installed? [1 = This project, 2 = Global everywhere] (default: 2): ")).trim();
    const globalMode = scopeAns !== "1";

    const skillAns = (await rl.question(
      "  2. Which skills? [1 = All 7 skills (recommended), 2 = Core + UI + Direction only, or comma list] (default: 1): "
    )).trim();

    let skills = ALL_SKILLS;
    if (skillAns === "2") {
      skills = ["unprompted", "unprompted-ui", "unprompted-direction"];
    } else if (skillAns && skillAns !== "1") {
      skills = parseCsvOption(skillAns, ALL_SKILLS, "skill");
    }

    const modeAns = (await rl.question("  3. Default usage mode? [during / after / ask] (default: during): ")).trim().toLowerCase() || "during";

    const actions = globalMode
      ? installGlobal({ agents: detected, skills })
      : installProject({ targetDir: process.cwd(), agents: detected, skills, withTokens: true });

    const modeFile = saveModeSetting({ mode: modeAns, globalMode, targetDir: process.cwd() });

    console.log(`\n  Installed ${skills.length} skill(s) (${globalMode ? "global" : process.cwd()}):`);
    console.log(`  - Skills : ${skills.join(", ")}`);
    console.log(`  - Agents : ${detected.join(", ")}`);
    console.log(`  - Mode   : ${modeAns} (${modeFile})`);
    console.log(`  - Files  : ${actions.length} paths updated. Start a fresh agent session to load.\n`);
  } finally {
    rl.close();
  }
}

export async function runCli(args) {
  if (args.includes("-h") || args.includes("--help")) {
    printHelp();
    return;
  }

  if (args.length === 0) {
    if (process.stdin.isTTY) {
      await runInteractiveWizard();
      return;
    }
    printHelp();
    return;
  }

  const dryRun = args.includes("--dry-run");
  const updateMode = args.includes("--update");
  const removeMode = args.includes("--remove") || args.includes("--uninstall");
  const force = args.includes("--force") || updateMode;
  const withTokens = args.includes("--with-tokens");
  const globalMode = args.includes("--global");

  const getArg = (flag) => {
    const idx = args.indexOf(flag);
    return idx !== -1 ? args[idx + 1] : null;
  };

  const targetDir = getArg("--target");
  const rawAgents = getArg("--agents");
  const rawSkills = getArg("--skills");
  const modeVal = getArg("--mode");

  // Standalone `--mode <during|after|ask>`
  if (modeVal && !globalMode && !targetDir && !updateMode && !removeMode && !rawAgents && !rawSkills) {
    const saved = saveModeSetting({ mode: modeVal, globalMode: true, dryRun });
    console.log(`unprompted // saved default mode "${modeVal}" -> ${saved}`);
    return;
  }

  if (removeMode) {
    const actions = removeInstallation({
      globalMode: globalMode || !targetDir,
      targetDir: targetDir || process.cwd(),
      dryRun
    });
    console.log(`unprompted // ${dryRun ? "DRY RUN REMOVE" : "REMOVED"} (${actions.length} paths)`);
    for (const a of actions) console.log(`  [${a.type}] ${a.dest}`);
    return;
  }

  const agents = rawAgents ? parseCsvOption(rawAgents, SUPPORTED_AGENTS, "agent") : detectInstalledAgents();
  const skills = parseCsvOption(rawSkills, ALL_SKILLS, "skill");

  if (updateMode && !targetDir && !globalMode) {
    const gActions = installGlobal({ agents, skills, dryRun });
    console.log(`unprompted // UPDATED v2.0.0 across ${gActions.length} global skill paths.`);
    return;
  }

  if (!globalMode && !targetDir) {
    console.error("[unprompted] Pass `--global`, `--target <dir>`, `--mode <during|after|ask>`, or run in an interactive terminal.");
    process.exit(1);
  }

  const actions = globalMode
    ? installGlobal({ agents, skills, dryRun })
    : installProject({ targetDir, agents, skills, withTokens, force, dryRun });

  if (modeVal) {
    saveModeSetting({ mode: modeVal, globalMode, targetDir: targetDir || process.cwd(), dryRun });
  }

  console.log(`unprompted // ${dryRun ? "DRY RUN" : "INSTALLED"} v2.0.0 (${globalMode ? "global" : path.resolve(targetDir)})`);
  for (const act of actions) {
    console.log(`  [${act.type}] ${act.dest}`);
  }
}

const __filename = fileURLToPath(import.meta.url);
const invokedDirectly =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename);

if (invokedDirectly) {
  runCli(process.argv.slice(2));
}
