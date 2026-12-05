#!/usr/bin/env node
/**
 * /unprompted — Unified Interactive & Subcommand CLI
 * Run: npx github:mocasus/unprompted [subcommand]
 */

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import process from "node:process";
import readline from "node:readline/promises";
import { fileURLToPath } from "node:url";

import {
  ALL_SKILLS,
  REPO_ROOT,
  SUPPORTED_AGENTS,
  detectInstalledAgents,
  installGlobal,
  installProject,
  parseCsvOption,
  removeInstallation,
  saveModeSetting
} from "../scripts/install.mjs";
import { runAuditCli, runFixCli } from "../skills/unprompted/scripts/slop-audit.mjs";
import { auditCssTokens, evaluatePair } from "../skills/unprompted-a11y/scripts/contrast-check.mjs";
import { runDesignSpecCli, validateDesignMd } from "../skills/unprompted-direction/scripts/design-spec.mjs";
import { startMcpStdioServer } from "../mcp/server.mjs";
import { runTelegramAskCli, runTelegramCli } from "../skills/unprompted-telegram/scripts/telegram-audit.mjs";

export const CLI_VERSION = JSON.parse(
  fs.readFileSync(path.join(REPO_ROOT, "package.json"), "utf8")
).version;

function printBanner() {
  console.log(`
  /unprompted v${CLI_VERSION} — Rules, DESIGN.md & Verification Gates for AI Agents
  ────────────────────────────────────────────────────────────────────────
`.trimEnd());
}

function printHelp() {
  printBanner();
  console.log(`
  Subcommands:
    (no args)                      Interactive setup wizard
    audit [paths...] [--strict]    Run 25 automated + 42 evidence checks across 6 contracts
    fix [paths...] [--dry-run]     Deterministically auto-fix safe CSS, a11y & comment slop
    init-design [--archetype <id>] Scaffold DESIGN.md (+ --with-tokens / --format tailwind|shadcn)
    validate-design [path]         Validate DESIGN.md sections & WCAG 2.2 contrast
    extract-design <file-or-url>   Extract measured DESIGN.md from HTML/CSS or live URL
    contrast --fg <hex> --bg <hex> Check WCAG 2.2 contrast & solve nearest accessible hex
    telegram [paths...] [--strict]  Audit Telegram bots & Mini Apps against 20 TG checks
    telegram --init BOT.md --ask     Interview the four core bot decisions
    init-hook [--target <dir>]     Install Git pre-commit hook to block AI slop before commit
    doctor                         Inspect installed agents, session mode & workspace health
    mcp                            Start zero-dependency 6-tool Stdio MCP server

  Install / Manage Flags:
    --global                       Install under home directory (~/.agents, ~/.hermes, ~/.openclaw, etc.)
    --target <dir>                 Install into a specific project directory
    --skills <list|all>            Available: ${ALL_SKILLS.join(", ")}
    --agents <list|all>            Available: ${SUPPORTED_AGENTS.join(", ")}
    --mode <during|after|ask>      Save persistent session preference
    --with-tokens                  Copy tokens.css into <target>/styles/unprompted-tokens.css
    --update                       Refresh installed skills cleanly
    --remove                       Remove installed unprompted skill folders
    --dry-run                      Preview planned file operations
    -h, --help                     Show this help message
`);
}

export function runDoctor({ cwd = process.cwd(), homeDir = os.homedir() } = {}) {
  const detected = detectInstalledAgents(homeDir);
  const globalInstalled = fs.existsSync(path.join(homeDir, ".agents", "skills", "unprompted", "SKILL.md"));
  const localInstalled = fs.existsSync(path.join(cwd, ".agents", "skills", "unprompted", "SKILL.md"));
  const designMdPath = path.join(cwd, "DESIGN.md");
  const hasDesignMd = fs.existsSync(designMdPath);

  let designValidation = null;
  if (hasDesignMd) {
    designValidation = validateDesignMd(fs.readFileSync(designMdPath, "utf8"));
  }

  let savedMode = "ask (default)";
  const localRc = path.join(cwd, ".unpromptedrc.json");
  const globalRc = path.join(homeDir, ".unprompted", "settings.json");
  if (fs.existsSync(localRc)) {
    savedMode = `${JSON.parse(fs.readFileSync(localRc, "utf8")).mode} (project .unpromptedrc.json)`;
  } else if (fs.existsSync(globalRc)) {
    savedMode = `${JSON.parse(fs.readFileSync(globalRc, "utf8")).mode} (global ~/.unprompted/settings.json)`;
  }

  return {
    nodeVersion: process.version,
    detectedAgents: detected,
    globalInstalled,
    localInstalled,
    savedMode,
    hasDesignMd,
    designValid: designValidation ? designValidation.valid : null,
    designFailedContrast: designValidation ? designValidation.failedContrast.length : 0
  };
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
      "  2. Which skills? [1 = All 8 skills (recommended), 2 = Core + UI + Direction only, or comma list] (default: 1): "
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
  const sub = args[0];

  // Subcommand routing
  if (sub === "audit") {
    process.exitCode = runAuditCli(args.slice(1));
    return;
  }

  if (sub === "fix") {
    process.exitCode = runFixCli(args.slice(1));
    return;
  }

  if (sub === "init-design") {
    process.exitCode = await runDesignSpecCli(["--init", ...args.slice(1)]);
    return;
  }

  if (sub === "validate-design") {
    const target = args[1] && !args[1].startsWith("-") ? args[1] : "DESIGN.md";
    process.exitCode = await runDesignSpecCli(["--validate", target, ...args.slice(2)]);
    return;
  }

  if (sub === "extract-design") {
    if (!args[1]) {
      console.error("[unprompted] Provide a file path or URL: unprompted extract-design <file-or-url>");
      process.exitCode = 1;
      return;
    }
    process.exitCode = await runDesignSpecCli(["--extract", args[1], ...args.slice(2)]);
    return;
  }

  if (sub === "contrast") {
    const rest = args.slice(1);
    const fgIdx = rest.indexOf("--fg");
    const bgIdx = rest.indexOf("--bg");
    const cssIdx = rest.indexOf("--css");
    const jsonMode = rest.includes("--json");

    if (fgIdx !== -1 && bgIdx !== -1) {
      const res = evaluatePair(rest[fgIdx + 1], rest[bgIdx + 1]);
      if (jsonMode) console.log(JSON.stringify(res, null, 2));
      else {
        console.log(`Contrast ${res.fg} on ${res.bg}: ${res.ratio}:1 | AA: ${res.aaNormal ? "PASS" : "FAIL"} | AAA: ${res.aaaNormal ? "PASS" : "FAIL"}`);
        if (!res.aaNormal) console.log(`  Suggested AA hex  : ${res.suggestedAA} (${res.suggestedAARatio}:1)`);
        if (!res.aaaNormal) console.log(`  Suggested AAA hex : ${res.suggestedAAA} (${res.suggestedAAARatio}:1)`);
      }
      process.exitCode = res.aaNormal ? 0 : 1;
      return;
    }
    if (cssIdx !== -1) {
      const checks = auditCssTokens(fs.readFileSync(path.resolve(rest[cssIdx + 1]), "utf8"));
      const failed = checks.filter((c) => !c.aaNormal).length;
      if (jsonMode) console.log(JSON.stringify({ passed: failed === 0, checks }, null, 2));
      else {
        for (const c of checks) {
          console.log(`[${c.aaNormal ? "PASS" : "FAIL"}] ${c.scope} ${c.pair}: ${c.ratio}:1`);
        }
      }
      process.exitCode = failed > 0 ? 1 : 0;
      return;
    }
    console.log("Usage: unprompted contrast --fg \"#78736b\" --bg \"#f7f5f0\" | --css ./tokens.css");
    return;
  }

  if (sub === "doctor") {
    printBanner();
    const doc = runDoctor();
    console.log(`
  Node.js runtime   : ${doc.nodeVersion}
  Detected agents   : ${doc.detectedAgents.join(", ")}
  Global skills     : ${doc.globalInstalled ? "installed (~/.agents/skills/)" : "not installed"}
  Project skills    : ${doc.localInstalled ? "installed (./.agents/skills/)" : "not installed"}
  Session mode      : ${doc.savedMode}
  Project DESIGN.md : ${
    !doc.hasDesignMd
      ? "missing (UI tasks will default to DRAFT · run `unprompted init-design`)"
      : doc.designValid
        ? "present & WCAG AA verified"
        : `present (${doc.designFailedContrast} contrast warning(s) — run \`unprompted validate-design\`)`
  }
`);
    return;
  }

  if (sub === "init-hook") {
    const tIdx = args.indexOf("--target");
    const repoDir = path.resolve(tIdx !== -1 ? args[tIdx + 1] : process.cwd());
    const gitHooksDir = path.join(repoDir, ".git", "hooks");
    if (!fs.existsSync(path.join(repoDir, ".git"))) {
      console.error(`[unprompted] Not a Git repository: ${repoDir}`);
      process.exitCode = 1;
      return;
    }
    fs.mkdirSync(gitHooksDir, { recursive: true });
    const hookPath = path.join(gitHooksDir, "pre-commit");
    const hookScript = `#!/usr/bin/env sh
# unprompted pre-commit anti-slop gate
STAGED_FILES=$(git diff --cached --name-only --diff-filter=ACMR | grep -E '\\.(html|css|scss|jsx|tsx|vue|svelte|astro|ts|js|py|go|rs)$' || true)
if [ -n "$STAGED_FILES" ]; then
  if [ -f "./.agents/skills/unprompted/scripts/slop-audit.mjs" ]; then
    node ./.agents/skills/unprompted/scripts/slop-audit.mjs $STAGED_FILES
  elif [ -f "./skills/unprompted/scripts/slop-audit.mjs" ]; then
    node ./skills/unprompted/scripts/slop-audit.mjs $STAGED_FILES
  else
    npx --yes github:mocasus/unprompted audit $STAGED_FILES
  fi
fi
`;
    fs.writeFileSync(hookPath, hookScript, { encoding: "utf8", mode: 0o755 });
    console.log(`unprompted // installed Git pre-commit gate -> ${hookPath}`);
    return;
  }

  if (sub === "mcp") {
    startMcpStdioServer();
    return;
  }

  if (sub === "telegram") {
    process.exitCode = args.includes("--ask")
      ? await runTelegramAskCli(args.slice(1))
      : runTelegramCli(args.slice(1));
    return;
  }

  if (args.includes("-v") || args.includes("--version")) {
    console.log(CLI_VERSION);
    return;
  }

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
    console.log(`/unprompted: updated v${CLI_VERSION} across ${gActions.length} global skill paths.`);
    return;
  }

  if (!globalMode && !targetDir) {
    console.error("[unprompted] Pass a subcommand (`audit`, `init-design`, `doctor`, `mcp`), `--global`, `--target <dir>`, or run interactively.");
    process.exitCode = 1;
    return;
  }

  const actions = globalMode
    ? installGlobal({ agents, skills, dryRun })
    : installProject({ targetDir, agents, skills, withTokens, force, dryRun });

  if (modeVal) {
    saveModeSetting({ mode: modeVal, globalMode, targetDir: targetDir || process.cwd(), dryRun });
  }

  console.log(`/unprompted: ${dryRun ? "dry-run" : "installed"} v${CLI_VERSION} (${globalMode ? "global" : path.resolve(targetDir)})`);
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
