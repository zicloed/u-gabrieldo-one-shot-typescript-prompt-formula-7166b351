# One-Shot TypeScript Prompt Formula

A small, dependency-free TypeScript program that writes out a reusable
prompt formula: the text a developer pastes to an AI coding agent to ship
a clean, zero-bug TypeScript app in a single pass.

## What it is

`main.ts` renders the formula from three slots — the app, the stack, and
the feature list — and writes it to `/output/entry.txt`. The formula has
six blocks, in the order a coding agent needs them:

1. **ROLE** — who the agent is and what "done" means.
2. **RULES** — non-negotiable engineering constraints (strict typing, no
   escape hatches, explicit error handling, no dead code).
3. **TESTS** — a failing test first for each feature; ship only on green.
4. **VERIFY** — the build / lint / test loop, and the proof the agent must
   show before saying DONE.
5. **SCOPE** — build the listed features only; how to handle ambiguity.
6. **ADAPT** — how the same formula is reused on the next project.

The rendered text is 849 bytes with the placeholder spec — inside the
1–1000 character gate — and the program refuses to write anything outside
that range.

## Run it

Node 22.18 or later runs the TypeScript as it is, nothing to install:

```sh
node main.ts                    # writes /output/entry.txt (demo spec)
node main.ts out/entry.txt      # write somewhere else
node main.ts out/entry.txt spec.json   # render for a real project
```

Run it twice and diff the outputs: they are byte-identical.

## Check it

```sh
node check.mjs
```

Runs the program twice into `out/`, checks the two outputs match, and
checks the 1–1000 character gate. Exits non-zero on any failure.

## Files

- `main.ts` — the program (the formula, the spec type, the gate check).
- `formula.md` — why the formula is shaped this way.
- `template.md` — the blank formula with slots to fill in.
- `example.md` — a worked example for a real project.
- `check.mjs` — the determinism + gate checker.
- `out/` — local run outputs (ignored by git).

## License

MIT — see `LICENSE`.
