#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "..");

export function syncAllVersions({ checkOnly = false } = {}) {
  const pkgPath = path.join(REPO_ROOT, "package.json");
  const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
  const targetVersion = pkg.version;
  const drifted = [];

  function updateTextFile(relPath, replacer) {
    const absPath = path.join(REPO_ROOT, relPath);
    const before = fs.readFileSync(absPath, "utf8");
    const after = replacer(before);
    if (before !== after) {
      drifted.push(relPath);
      if (!checkOnly) {
        fs.writeFileSync(absPath, after, "utf8");
      }
    }
  }

  function updateJsonFile(relPath, mutator) {
    const absPath = path.join(REPO_ROOT, relPath);
    const raw = fs.readFileSync(absPath, "utf8");
    const beforeSnapshot = JSON.stringify(JSON.parse(raw));
    const data = JSON.parse(raw);
    mutator(data);
    const afterSnapshot = JSON.stringify(data);
    if (beforeSnapshot !== afterSnapshot) {
      drifted.push(relPath);
      if (!checkOnly) {
        fs.writeFileSync(absPath, JSON.stringify(data, null, 2) + "\n", "utf8");
      }
    }
  }

  updateTextFile("skills/unprompted/VERSION", () => `${targetVersion}\n`);

  const skillsDir = path.join(REPO_ROOT, "skills");
  for (const entry of fs.readdirSync(skillsDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const relSkill = path.posix.join("skills", entry.name, "SKILL.md");
    if (!fs.existsSync(path.join(REPO_ROOT, relSkill))) continue;
    updateTextFile(relSkill, (src) =>
      src.replace(/^(version:\s*)([^\r\n]+)$/m, `$1${targetVersion}`)
    );
  }

  updateTextFile("unprompted.md", (src) =>
    src.replace(/\(v\d+\.\d+\.\d+\s*·\s*MIT\)/, `(v${targetVersion} · MIT)`)
  );

  updateTextFile(".cline-plugin/plugin.js", (src) =>
    src.replace(/(version:\s*")([^"]+)(")/, `$1${targetVersion}$3`)
  );

  const directVersionManifests = [
    "gemini-extension.json",
    ".claude-plugin/plugin.json",
    ".cursor-plugin/plugin.json",
    ".codex-plugin/plugin.json",
    ".kimi-plugin/plugin.json",
    ".qoder-plugin/plugin.json"
  ];
  for (const rel of directVersionManifests) {
    updateJsonFile(rel, (doc) => {
      doc.version = targetVersion;
    });
  }

  const marketplaceManifests = [
    ".agents/plugins/marketplace.json",
    ".claude-plugin/marketplace.json",
    ".cursor-plugin/marketplace.json",
    ".omp-plugin/marketplace.json"
  ];
  for (const rel of marketplaceManifests) {
    updateJsonFile(rel, (doc) => {
      if (Array.isArray(doc.plugins)) {
        for (const p of doc.plugins) {
          p.version = targetVersion;
        }
      }
    });
  }

  updateJsonFile("server.json", (doc) => {
    if (doc.version_detail) doc.version_detail.version = targetVersion;
    if (Array.isArray(doc.packages)) {
      for (const pkgEntry of doc.packages) {
        pkgEntry.version = targetVersion;
      }
    }
  });

  return { version: targetVersion, drifted };
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  const checkOnly = process.argv.includes("--check");
  const { version, drifted } = syncAllVersions({ checkOnly });
  if (checkOnly) {
    if (drifted.length > 0) {
      console.error(`[version-sync] Drift detected against v${version}: ${drifted.join(", ")}`);
      process.exit(1);
    }
    console.log(`[version-sync] All manifests locked at v${version}.`);
  } else {
    console.log(
      drifted.length > 0
        ? `[version-sync] Updated ${drifted.length} files to v${version}: ${drifted.join(", ")}`
        : `[version-sync] Already synced at v${version}.`
    );
  }
}
