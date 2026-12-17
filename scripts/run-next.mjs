import { realpathSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { resolve } from "node:path";

// Normalize Windows directory casing (e.g. "documents" -> "Documents") so
// Next.js / Turbopack never resolves duplicate React module instances.
const canonicalCwd = realpathSync.native(process.cwd());
process.chdir(canonicalCwd);

const nextBin = resolve(canonicalCwd, "node_modules/next/dist/bin/next");
const args = process.argv.slice(2);

const result = spawnSync(process.execPath, [nextBin, ...args], {
  cwd: canonicalCwd,
  stdio: "inherit",
  env: process.env,
});

process.exit(result.status ?? 1);
