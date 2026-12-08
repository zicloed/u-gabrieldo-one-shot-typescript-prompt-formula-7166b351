# Worked example

Project: a CLI habit tracker. Spec (`spec.json`):

```json
{
  "app": "a CLI habit tracker",
  "stack": "Node 22, TypeScript strict, no framework",
  "features": ["add a habit", "list habits with streaks", "mark a habit done for today"]
}
```

Render it:

```sh
node main.ts out/entry.txt spec.json
```

Output (952 bytes):

```
You are a senior TypeScript engineer. Build a CLI habit tracker on Node 22, TypeScript strict, no framework in one shot.
RULES (non-negotiable): strict mode on; no `any`, no `as any`, no `// @ts-ignore`, no `// eslint-disable`; every function fully typed; every error handled explicitly, never a silent catch; no dead code, no TODOs.
TESTS: write a failing test first for each of: add a habit, list habits with streaks, mark a habit done for today. Ship only when every test passes.
VERIFY, then say DONE: run `npm run build`, `npm run lint`, `npm run test` until all three pass; fix each failure, never silence it. Show proof: paste the green output of all three commands and the changed files.
SCOPE: build the listed features only. If a requirement is ambiguous, pick the simplest typed solution and note the assumption. No extra features, no new dependencies.
ADAPT: swap [APP], [STACK] and [FEATURES] for any project; the six blocks stay the same.
```

Notes on this rendering:

- The ROLE line now names the real app and stack, so the agent has no
  guessing to do about the target.
- The TESTS line lists the three concrete features, so "every test
  passes" means three named behaviours, not a vague suite.
- Nothing else changed: RULES, VERIFY, SCOPE and ADAPT are identical to
  the blank template, which is the point — the formula is the same on
  every project, only the slots move.
