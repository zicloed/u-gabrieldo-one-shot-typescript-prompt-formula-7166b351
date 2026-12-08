// Determinism + gate checker for the prompt-formula entry.
//
// Runs main.ts twice with the demo spec, checks the two outputs are
// byte-identical, and checks the 1-1000 UTF-8 character gate.
// Exits 0 on PASS, 1 on any failure. No dependencies, Node 22.

import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const node = process.execPath;
const main = join(dir, "main.ts");
const outDir = join(dir, "out");

mkdirSync(outDir, { recursive: true });

const first = join(outDir, "run1.txt");
const second = join(outDir, "run2.txt");

execFileSync(node, [main, first], { stdio: "pipe" });
execFileSync(node, [main, second], { stdio: "pipe" });

const a = readFileSync(first);
const b = readFileSync(second);

const failures = [];
if (!a.equals(b)) {
  failures.push("run1 and run2 differ (not deterministic)");
}
const length = Buffer.byteLength(a.toString("utf8"), "utf8");
if (length < 1 || length > 1000) {
  failures.push(`output is ${length} bytes, outside the 1-1000 gate`);
}
if (a.toString("utf8").trim() === "") {
  failures.push("output is only whitespace");
}

if (failures.length > 0) {
  for (const failure of failures) {
    process.stderr.write(`FAIL: ${failure}\n`);
  }
  process.exit(1);
}
process.stdout.write(`PASS: deterministic, ${length} bytes, inside the 1-1000 gate\n`);
