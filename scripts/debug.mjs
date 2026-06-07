import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url)).replace(/\/scripts$/, "");
const marketplacePath = join(root, ".agents", "plugins", "marketplace.json");
const pluginPath = join(root, "plugins", "where-is-my-customer");
const manifestPath = join(pluginPath, ".codex-plugin", "plugin.json");

function readJson(path) {
  return JSON.parse(readFileSync(path, "utf8"));
}

function run(command, args, options = {}) {
  const result = spawnSync(command, args, {
    cwd: root,
    encoding: "utf8",
    stdio: "pipe",
    ...options
  });

  if (result.status !== 0) {
    const output = `${result.stdout || ""}${result.stderr || ""}`.trim();
    throw new Error(`${command} ${args.join(" ")} failed\n${output}`);
  }

  return `${result.stdout || ""}${result.stderr || ""}`.trim();
}

function assertPluginShape() {
  for (const path of [marketplacePath, manifestPath]) {
    if (!existsSync(path)) {
      throw new Error(`Missing required file: ${path}`);
    }
  }

  const marketplace = readJson(marketplacePath);
  const manifest = readJson(manifestPath);

  if (marketplace.name !== "where-is-my-customer-local") {
    throw new Error(".agents/plugins/marketplace.json name must be where-is-my-customer-local");
  }

  if (manifest.name !== "where-is-my-customer") {
    throw new Error("plugin manifest name must be where-is-my-customer");
  }

  if (!manifest.skills || manifest.skills !== "./skills/") {
    throw new Error("plugin manifest must expose ./skills/");
  }
}

assertPluginShape();

console.log("Validated local plugin files.");

try {
  console.log(run("codex", ["plugin", "marketplace", "add", root]));
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  if (!message.includes("already") && !message.includes("exists")) {
    throw error;
  }
  console.log("Marketplace is already registered.");
}

console.log(run("codex", ["plugin", "add", "where-is-my-customer@where-is-my-customer-local"]));
console.log("Installed where-is-my-customer. Start a new Codex thread and ask it to use hello-my-red-note-customer to find Xiaohongshu prospects.");
