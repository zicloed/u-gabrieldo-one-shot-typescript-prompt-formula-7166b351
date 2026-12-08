# The formula, block by block

The formula is six short blocks. Each one earns its place by answering a
question a coding agent would otherwise guess at — and a wrong guess is
exactly how a "one-shot" build comes back with bugs.

## 1. ROLE

"You are a senior TypeScript engineer. Build [APP] on [STACK] in one shot."

A role sets the standard before any code exists. "Senior engineer" is a
bar, not a costume: it tells the agent to prefer the boring, typed,
reviewed solution over the clever one. The first line also names the
target, so the same formula can be pasted for any project by filling the
three slots.

## 2. RULES — the non-negotiables

Strict mode, no `any`, no `as any`, no `// @ts-ignore`, no
`// eslint-disable`, every function fully typed, every error handled
explicitly with typed errors, no silent catch, no dead code, no TODOs.

These are written as bans, not advice, because an agent under time
pressure reaches for the escape hatch first. Naming each hatch closes it.
"Every error handled explicitly" is the one that catches the most real
bugs: an unhandled rejection or a swallowed exception is a zero-bug claim
waiting to break.

## 3. TESTS

"Write a failing test first for each feature. Ship only when every test
passes."

Tests-first is the cheapest way to force the agent to decide what "works"
means before it writes the implementation. One test per feature keeps the
suite proportional to the scope instead of a single happy-path check.

## 4. VERIFY — the loop and the proof

Run `npm run build`, `npm run lint`, `npm run test` until all three pass;
fix failures, never silence them. Then show proof: paste the green output
of all three commands plus the list of changed files.

A verification loop without proof is a claim. The formula demands the
evidence — the actual green output — before the agent may say DONE. "Fix,
never silence" closes the other escape route: commenting out a failing
test or a lint rule to get green.

## 5. SCOPE

Build the listed features only. Ambiguity gets the simplest typed
solution, noted as an assumption. No extra features, no new dependencies.

One-shot builds fail as often by doing too much as by doing too little.
The scope block is the brake: it stops gold-plating and stops the agent
from pulling in a dependency for a ten-line job.

## 6. ADAPT

Replace `[APP]`, `[STACK]` and `[FEATURES]` for any project; the six
blocks stay the same, in the same order.

This is what makes the text a formula instead of a one-off prompt. The
structure is fixed and project-independent; only the three slots change.
A developer can keep one copy and reuse it across a whole sprint.

## Economy

The rendered formula is 849 bytes with placeholders — short enough to
paste anywhere, long enough that no block is vague. Every line tells the
agent something it must do, not something nice to know.
