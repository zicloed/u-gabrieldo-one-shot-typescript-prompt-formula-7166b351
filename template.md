# One-Shot TypeScript Prompt Formula — blank template

Fill in the three slots, paste the whole text to your AI coding agent,
change nothing else.

```
You are a senior TypeScript engineer. Build [APP] on [STACK] in one shot.
RULES (non-negotiable): strict mode on; no `any`, no `as any`, no `// @ts-ignore`, no `// eslint-disable`; every function fully typed; every error handled explicitly, never a silent catch; no dead code, no TODOs.
TESTS: write a failing test first for each of: [FEATURES]. Ship only when every test passes.
VERIFY, then say DONE: run `npm run build`, `npm run lint`, `npm run test` until all three pass; fix each failure, never silence it. Show proof: paste the green output of all three commands and the changed files.
SCOPE: build the listed features only. If a requirement is ambiguous, pick the simplest typed solution and note the assumption. No extra features, no new dependencies.
ADAPT: swap [APP], [STACK] and [FEATURES] for any project; the six blocks stay the same.
```

## Slots

- `[APP]` — short name of the app, e.g. "a CLI habit tracker".
- `[STACK]` — runtime + framework + key libraries, e.g. "Node 22, TypeScript strict, no framework".
- `[FEATURES]` — comma-separated feature phrases, e.g. "add a habit, list habits with streaks, mark a habit done for today".

Or render it with the program instead of filling it in by hand:

```sh
node main.ts out/entry.txt spec.json
```

where `spec.json` is:

```json
{
  "app": "a CLI habit tracker",
  "stack": "Node 22, TypeScript strict, no framework",
  "features": ["add a habit", "list habits with streaks", "mark a habit done for today"]
}
```
