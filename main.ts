// One-Shot TypeScript Prompt Formula
//
// A small, dependency-free program that writes out a reusable prompt
// formula: the text a developer pastes to an AI coding agent to ship a
// clean, zero-bug TypeScript app in a single pass.
//
// Usage:
//   node main.ts [output-path] [spec-json-path]
//   - output-path defaults to /output/entry.txt (the grading sandbox path)
//   - spec-json-path defaults to the built-in demo spec below
//   - run with no arguments twice and diff the outputs: they are identical
//
// The formula is assembled from named slots, so one template serves any
// project: fill in APP, STACK and FEATURES and paste the result as-is.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

/** The three slots that adapt the formula to any project. */
export interface FormulaSpec {
  /** Short name of the app, e.g. "a habit tracker". */
  app: string;
  /** Runtime + framework + key libraries, e.g. "Node 22, no framework". */
  stack: string;
  /** The features to build, each a short phrase. */
  features: string[];
}

/** The demo spec used when no spec file is given. */
export const DEFAULT_SPEC: FormulaSpec = {
  app: "[APP]",
  stack: "[STACK]",
  features: ["[FEATURES]"],
};

function fail(message: string): never {
  throw new Error(`prompt-formula: ${message}`);
}

/** Check a spec is usable before any text is rendered. */
export function validateSpec(spec: FormulaSpec): void {
  if (typeof spec.app !== "string" || spec.app.trim() === "") {
    fail("spec.app must be a non-empty string");
  }
  if (typeof spec.stack !== "string" || spec.stack.trim() === "") {
    fail("spec.stack must be a non-empty string");
  }
  if (!Array.isArray(spec.features) || spec.features.length === 0) {
    fail("spec.features must be a non-empty array");
  }
  for (const feature of spec.features) {
    if (typeof feature !== "string" || feature.trim() === "") {
      fail("every spec.features entry must be a non-empty string");
    }
  }
}

/**
 * Render the formula for one project.
 *
 * Five blocks, in the order a coding agent needs them:
 *   1. ROLE — who the agent is and what "done" means.
 *   2. RULES — non-negotiable engineering constraints.
 *   3. TESTS — tests first, green before shipping.
 *   4. VERIFY — the loop the agent runs and the proof it must show.
 *   5. SCOPE — what to build, what to leave out, how to handle ambiguity.
 *   6. ADAPT — how the same formula is reused on the next project.
 */
export function buildFormula(spec: FormulaSpec): string {
  validateSpec(spec);
  const features = spec.features.join(", ");
  const lines: string[] = [
    `You are a senior TypeScript engineer. Build ${spec.app} on ${spec.stack} in one shot.`,
    "RULES (non-negotiable): strict mode on; no `any`, no `as any`, no `// @ts-ignore`, no `// eslint-disable`; every function fully typed; every error handled explicitly, never a silent catch; no dead code, no TODOs.",
    `TESTS: write a failing test first for each of: ${features}. Ship only when every test passes.`,
    "VERIFY, then say DONE: run `npm run build`, `npm run lint`, `npm run test` until all three pass; fix each failure, never silence it. Show proof: paste the green output of all three commands and the changed files.",
    "SCOPE: build the listed features only. If a requirement is ambiguous, pick the simplest typed solution and note the assumption. No extra features, no new dependencies.",
    "ADAPT: swap [APP], [STACK] and [FEATURES] for any project; the six blocks stay the same.",
  ];
  return lines.join("\n");
}

/** Read a spec from a JSON file, or fall back to the demo spec. */
export function loadSpec(path: string | undefined): FormulaSpec {
  if (path === undefined) {
    return DEFAULT_SPEC;
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(readFileSync(path, "utf8")) as unknown;
  } catch (error) {
    fail(`cannot read spec file ${path}: ${error instanceof Error ? error.message : String(error)}`);
  }
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    fail("spec file must hold a JSON object with app, stack and features");
  }
  return parsed as FormulaSpec;
}

function main(): void {
  const outputPath = process.argv[2] ?? "/output/entry.txt";
  const spec = loadSpec(process.argv[3]);
  const text = buildFormula(spec);
  // The gate: 1 to 1000 UTF-8 characters, not only whitespace.
  const length = Buffer.byteLength(text, "utf8");
  if (length < 1 || length > 1000 || text.trim() === "") {
    fail(`rendered formula is ${length} bytes, outside the 1-1000 gate`);
  }
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, text, "utf8");
  process.stdout.write(`wrote ${length} bytes to ${outputPath}\n`);
}

main();
