#!/usr/bin/env node
/**
 * unprompted — Zero-Dependency Model Context Protocol (MCP) Stdio Server
 * Exposes deterministic anti-slop verification, contrast auto-solving, and
 * DESIGN.md scaffolding/validation tools over JSON-RPC 2.0 stdio.
 * Repository: https://github.com/mocasus/unprompted
 */

import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

import {
  auditSource,
  fixFileContent,
  formatDeliveryGate,
  runAudit,
  runFix
} from "../skills/unprompted/scripts/slop-audit.mjs";
import { auditCssTokens, evaluatePair } from "../skills/unprompted-a11y/scripts/contrast-check.mjs";
import {
  DESIGN_PRESETS,
  renderDesignMd,
  renderTokensCssFromPreset,
  validateDesignMd
} from "../skills/unprompted-direction/scripts/design-spec.mjs";
import { auditTelegram, validateBotMd } from "../skills/unprompted-telegram/scripts/telegram-audit.mjs";

const __mcpFilename = fileURLToPath(import.meta.url);
const __mcpRepoRoot = path.resolve(path.dirname(__mcpFilename), "..");

const SERVER_INFO = {
  name: "unprompted-mcp",
  version: JSON.parse(fs.readFileSync(path.join(__mcpRepoRoot, "package.json"), "utf8")).version
};

export const MCP_TOOLS = [
  {
    name: "unprompted_audit",
    description:
      "Scan frontend/code files or an inline code snippet across the v4 Direction Protocol (25 automated checks + 42 evidence checks across UI, copywriting, accessibility, mobile reflow, motion, and code hygiene) and return diagnostics plus the UNPROMPTED DIRECTION REPORT verdict.",
    inputSchema: {
      type: "object",
      properties: {
        paths: {
          type: "array",
          items: { type: "string" },
          description: "File or directory paths on disk to audit."
        },
        code: {
          type: "string",
          description: "Optional inline HTML, CSS, JSX, TSX, or source snippet to audit directly."
        },
        filename: {
          type: "string",
          description: "Virtual filename when auditing inline `code` (e.g. 'Hero.tsx' or 'styles.css')."
        },
        domain: {
          type: "string",
          enum: ["all", "ui", "copy", "a11y", "mobile", "code"],
          description: "Optional domain filter (defaults to 'all')."
        }
      }
    }
  },
  {
    name: "unprompted_contrast",
    description:
      "Compute exact WCAG 2.2 AA/AAA contrast ratios for a foreground/background hex pair (with automatic hue-preserving accessible hex fixes) or audit an entire CSS custom-properties sheet.",
    inputSchema: {
      type: "object",
      properties: {
        fg: { type: "string", description: "Foreground hex color, e.g. '#78736b'." },
        bg: { type: "string", description: "Background hex color, e.g. '#f7f5f0'." },
        cssPath: { type: "string", description: "Optional path to a CSS file defining --bg-* and --fg-* tokens." }
      }
    }
  },
  {
    name: "unprompted_validate_design",
    description:
      "Validate a project's DESIGN.md file for required structural sections and verify WCAG 2.2 AA contrast across all declared color tokens.",
    inputSchema: {
      type: "object",
      properties: {
        designMdPath: { type: "string", description: "Path to DESIGN.md file on disk." },
        content: { type: "string", description: "Optional raw DESIGN.md markdown string." }
      }
    }
  },
  {
    name: "unprompted_init_design",
    description:
      "Generate a contrast-verified DESIGN.md specification and matching CSS, Tailwind v4 (@theme), or shadcn/ui theme tokens from a curated archetype preset.",
    inputSchema: {
      type: "object",
      properties: {
        projectName: { type: "string", description: "Display name of the project." },
        preset: {
          type: "string",
          enum: Object.keys(DESIGN_PRESETS),
          description: "Aesthetic preset archetype."
        },
        format: {
          type: "string",
          enum: ["css", "tailwind", "shadcn"],
          description: "Token output format: plain CSS variables ('css'), Tailwind v4 @theme ('tailwind'), or shadcn/ui variables ('shadcn')."
        },
        outDir: { type: "string", description: "Optional directory to write DESIGN.md and theme tokens." },
        writeFiles: { type: "boolean", description: "If true and outDir is set, write files to disk." }
      }
    }
  },
  {
    name: "unprompted_fix",
    description:
      "Deterministically auto-fix safe anti-slop issues (ASCII banner comments, emoji log prefixes, transition-all, hover:scale-105, missing focus-visible on outline-none, and 100vh -> 100dvh) in an inline snippet or files on disk.",
    inputSchema: {
      type: "object",
      properties: {
        paths: {
          type: "array",
          items: { type: "string" },
          description: "File or directory paths on disk to auto-fix."
        },
        code: {
          type: "string",
          description: "Optional inline code snippet to transform and return without touching disk."
        },
        filename: {
          type: "string",
          description: "Virtual filename when transforming inline `code` (e.g. 'Hero.tsx')."
        },
        dryRun: {
          type: "boolean",
          description: "Preview planned file modifications on disk without writing."
        }
      }
    }
  },
  {
    name: "unprompted_telegram",
    description:
      "Audit Telegram bot and Mini App sources against 20 deterministic TG rules: callback_data budget, answerCallbackQuery, keyboard density, token leakage, webhook secret, initData HMAC, MainButton guards, Stars pre-checkout and idempotency, rich message fallback and throttling, safe areas.",
    inputSchema: {
      type: "object",
      properties: {
        paths: {
          type: "array",
          items: { type: "string" },
          description: "File or directory paths on disk to audit."
        },
        code: {
          type: "string",
          description: "Optional inline bot or Mini App source to audit without touching disk."
        },
        filename: {
          type: "string",
          description: "Virtual filename when auditing inline `code` (e.g. 'bot.ts')."
        },
        botMd: {
          type: "string",
          description: "BOT.md content to validate against the Bot Direction Protocol instead of auditing code."
        },
        spec: {
          type: "string",
          description: "BOT.md content whose keyboard map is cross-checked against the code callback_data."
        }
      }
    }
  }
];

export function handleToolCall(name, args = {}) {
  if (name === "unprompted_audit") {
    const domain = args.domain || "all";
    let report;
    if (typeof args.code === "string") {
      const virtualFile = args.filename || "snippet.tsx";
      report = auditSource(virtualFile, args.code, { domain });
    } else {
      const targets = Array.isArray(args.paths) && args.paths.length > 0 ? args.paths : ["."];
      report = runAudit(targets, { domain });
    }
    const gate = formatDeliveryGate(report, process.cwd());
    return {
      content: [
        {
          type: "text",
          text: JSON.stringify({ ...report, deliveryGate: gate }, null, 2)
        }
      ]
    };
  }

  if (name === "unprompted_contrast") {
    if (args.cssPath) {
      const css = fs.readFileSync(path.resolve(args.cssPath), "utf8");
      const checks = auditCssTokens(css);
      return {
        content: [{ type: "text", text: JSON.stringify({ checks }, null, 2) }]
      };
    }
    if (!args.fg || !args.bg) {
      throw new Error("Provide either (`fg` and `bg` hex strings) or `cssPath`.");
    }
    const res = evaluatePair(args.fg, args.bg);
    return {
      content: [{ type: "text", text: JSON.stringify(res, null, 2) }]
    };
  }

  if (name === "unprompted_validate_design") {
    const md =
      typeof args.content === "string"
        ? args.content
        : fs.readFileSync(path.resolve(args.designMdPath || "DESIGN.md"), "utf8");
    const res = validateDesignMd(md);
    return {
      content: [{ type: "text", text: JSON.stringify(res, null, 2) }]
    };
  }

  if (name === "unprompted_init_design") {
    const presetKey = args.preset || "atelier";
    const projectName = args.projectName || "Project";
    const format = args.format || "css";
    const designMd = renderDesignMd({ projectName, presetKey });
    const tokensCss = renderTokensCssFromPreset(presetKey, { format });
    const written = [];

    if (args.writeFiles && args.outDir) {
      const dir = path.resolve(args.outDir);
      fs.mkdirSync(dir, { recursive: true });
      const dPath = path.join(dir, "DESIGN.md");
      const tokenFile = format === "shadcn" ? "shadcn-theme.css" : format === "tailwind" ? "tailwind-theme.css" : "tokens.css";
      const tPath = path.join(dir, tokenFile);
      fs.writeFileSync(dPath, designMd, "utf8");
      fs.writeFileSync(tPath, tokensCss, "utf8");
      written.push(dPath, tPath);
    }

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify({ preset: presetKey, format, written, designMd, tokensCss }, null, 2)
        }
      ]
    };
  }

  if (name === "unprompted_fix") {
    if (typeof args.code === "string") {
      const virtualFile = args.filename || "snippet.tsx";
      const fixed = fixFileContent(virtualFile, args.code);
      return {
        content: [{ type: "text", text: JSON.stringify(fixed, null, 2) }]
      };
    }
    const targets = Array.isArray(args.paths) && args.paths.length > 0 ? args.paths : ["."];
    const summary = runFix(targets, { dryRun: Boolean(args.dryRun) });
    return {
      content: [{ type: "text", text: JSON.stringify(summary, null, 2) }]
    };
  }

  if (name === "unprompted_telegram") {
    const specText = typeof args.spec === "string" ? args.spec : undefined;
    const report =
      typeof args.botMd === "string"
        ? validateBotMd(args.botMd)
        : typeof args.code === "string"
          ? auditTelegram({ sources: [{ rel: args.filename || "bot.ts", text: args.code }], specText })
          : auditTelegram({ targets: Array.isArray(args.paths) && args.paths.length > 0 ? args.paths : ["."], specText });
    return {
      content: [{ type: "text", text: JSON.stringify(report, null, 2) }]
    };
  }

  throw new Error(`Unknown MCP tool: ${name}`);
}

export function processJsonRpcMessage(msg) {
  if (!msg || typeof msg !== "object") return null;

  // Notifications have no `id` and expect no response
  if (msg.id === undefined || msg.id === null) {
    return null;
  }

  try {
    if (msg.method === "initialize") {
      const requestedVersion = msg.params?.protocolVersion || "2024-11-05";
      return {
        jsonrpc: "2.0",
        id: msg.id,
        result: {
          protocolVersion: requestedVersion,
          capabilities: { tools: {} },
          serverInfo: SERVER_INFO
        }
      };
    }

    if (msg.method === "ping") {
      return { jsonrpc: "2.0", id: msg.id, result: {} };
    }

    if (msg.method === "tools/list") {
      return {
        jsonrpc: "2.0",
        id: msg.id,
        result: { tools: MCP_TOOLS }
      };
    }

    if (msg.method === "tools/call") {
      const toolName = msg.params?.name;
      const toolArgs = msg.params?.arguments || {};
      const result = handleToolCall(toolName, toolArgs);
      return {
        jsonrpc: "2.0",
        id: msg.id,
        result
      };
    }

    return {
      jsonrpc: "2.0",
      id: msg.id,
      error: { code: -32601, message: `Method not found: ${msg.method}` }
    };
  } catch (err) {
    return {
      jsonrpc: "2.0",
      id: msg.id,
      result: {
        isError: true,
        content: [{ type: "text", text: `Error: ${err.message}` }]
      }
    };
  }
}

export function startMcpStdioServer() {
  let buffer = "";
  let useContentLength = false;

  const send = (payload) => {
    if (!payload) return;
    const json = JSON.stringify(payload);
    if (useContentLength) {
      const byteLen = Buffer.byteLength(json, "utf8");
      process.stdout.write(`Content-Length: ${byteLen}\r\n\r\n${json}`);
    } else {
      process.stdout.write(json + "\n");
    }
  };

  process.stdin.setEncoding("utf8");
  process.stdin.on("data", (chunk) => {
    buffer += chunk;

    while (buffer.length > 0) {
      if (buffer.startsWith("Content-Length:")) {
        useContentLength = true;
        const headerEnd = buffer.indexOf("\r\n\r\n");
        if (headerEnd === -1) break;
        const header = buffer.slice(0, headerEnd);
        const m = header.match(/Content-Length:\s*(\d+)/i);
        const contentLen = m ? parseInt(m[1], 10) : 0;
        const rest = buffer.slice(headerEnd + 4);
        if (Buffer.byteLength(rest, "utf8") < contentLen) break;

        const rawBuf = Buffer.from(rest, "utf8");
        const bodyStr = rawBuf.subarray(0, contentLen).toString("utf8");
        buffer = rawBuf.subarray(contentLen).toString("utf8");
        const parsed = JSON.parse(bodyStr);
        send(processJsonRpcMessage(parsed));
      } else {
        const newlineIdx = buffer.indexOf("\n");
        if (newlineIdx === -1) break;
        const line = buffer.slice(0, newlineIdx).trim();
        buffer = buffer.slice(newlineIdx + 1);
        if (!line) continue;
        const parsed = JSON.parse(line);
        send(processJsonRpcMessage(parsed));
      }
    }
  });
}

const invokedDirectly =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (invokedDirectly) {
  startMcpStdioServer();
}
