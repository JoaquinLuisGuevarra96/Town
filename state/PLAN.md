# Plan

**Status:** Session 6 open at step [1]. Scope accepted: stock entities, hand moves and server (FR-006, FR-007, FR-010, FR-011) as T-006, on branch `feat/s1-first-sale`.
**Date:** 2026-12-14
**Process:** `docs/orchestration.md` v3.0.

## Goal

**Locked (session 4):** land T-004, the PR-003 trial: one pure, engine-free core module with real unit tests. The module is a seeded 32-bit PRNG (`src/core/rng.ts`) that gives the simulation its determinism base (NFR-003) and keeps `src/core` free of engine imports (NFR-001). No game rules in this task.

**PR-003 trial:** this task is the measured trial of the process. At session close, record: Director inputs needed, defects caught at the gate, defects caught at audit, defects found after accept, handoffs that needed chat history, wall-clock minutes, and process minutes against work minutes.

**Director's condition (carried):** V1 must lead to the overall game. Every system left out of V1 keeps a named later version in the roadmap.

**Locked (session 5):** S1 first-sale slice in the pure core: placement, grid and road, passerby spawn, browse, payment, and one wealth number (FR-001 to FR-005, FR-012), with no engine import (NFR-001), deterministic (NFR-003), ASCII (NFR-005). One controlled task, T-005. The decline trigger and the delivery-cost reading stay open.

**Not taken this session:** the S1 first-sale slice, game rules, art, save/load, and any commit or push unless the Director asks.

## Director decisions (session 4)

| Item | Decision |
|---|---|
| Scope | T-004 only. |
| Opening | Open session 4 with the T-004 contract at step [1]. |
| Commit | Session 3 committed as `f4c7e2f` on `feat/t-003-scaffold` (one commit, scaffold plus state records). |
| Plain words | D-019: explain each task in plain words before work starts. |
| Accept | Director accepted T-004 at step [7] on 2026-12-14T09:20Z. |
| Stop code | CONSENSUS. |

## Director decisions (session 5)

| Item | Decision |
|---|---|
| Scope | Option A: S1 first-sale slice only (FR-001 to FR-005, FR-012). |
| Branch | `feat/s1-first-sale`, cut from `feat/t-004-rng` at `32fd9ad`. |
| Git | No merge to `main` and no push; main stays as it is. |
| Agenda | Accepted at step [0] on 2026-12-14T10:03Z. |

## Milestones (V1)

| # | Milestone | Exit | Status |
|---|---|---|---|
| M1 | Requirements | Phase 1 exit met | accepted (T-001) |
| M2 | Design | `docs/design.md` accepted | accepted (T-002) |
| M3 | Scaffold | `dev`, `build`, `test` commands exist and run | accepted (T-003) |
| M4 | Simulation slice | Tavern loop passes unit tests in a core with no engine import | in progress (T-005 accepted: first-sale slice; stock entities, supplier, server, residents and decline deferred) |
| M5 | Playable V1 | Director runs one town session in the browser | not started |

## Successor path (the Director's condition)

| Version | Adds | Why it follows V1 |
|---|---|---|
| V1 | Tavern, passersby, physical stock, one server, wealth, decline to 0 residents | Proves the money and trade loop |
| V2 | One accumulating pressure, plus a second building (inn or market), save/load and polish | Gives the long game its first pressure |
| V3 | Military, Wealth, Culture and Faith as four pillars, with buildings that convert between them, including the courthouse | Reaches the town scale in `PROJECT.md` |
| V4 | Townspeople with needs, goals and traits, one system for each aspect | Builds the model the Director asked for |

## Workflow rule (D-019, from session 4)

Before any task starts, the Architect explains it to the Director in plain words: the objective, the files it touches, what it does not do, and how it is checked. This happens after step [1] and before the co-sign at step [2] or the handoff at step [3].

## Agenda (session 4)

1. T-004 contract v1 authored, co-signed, executed cold, corrected once, audited twice and accepted. Closed.
2. Next session: S1 first-sale slice, FR-001 to FR-005 and FR-012, at step [0] agenda review.
3. Deferred: pressure design (V2); PR-002 (after the trial); PR-004 (later design pass); PR-005 and PR-012 (spec version bump, needs a Director decision).
4. Open for the Director: the decline trigger and the delivery-cost reading in `docs/design.md` section 5.
5. Not in this session: game rules beyond the PRNG, scene content, art, save/load, spec edits, commit/push without an explicit request.

## Agenda (session 5)

1. T-005 ready: S1 first-sale slice (FR-001 to FR-005, FR-012), controlled route, cold Executor and Auditor.
2. Deferred: stock entities and hand moves (FR-006, FR-007); supplier (FR-008, FR-009); server (FR-010, FR-011); residents and decline (FR-013, FR-014); pressure and a second building (V2).
3. Open for the Director: the decline trigger and the delivery-cost reading in `docs/design.md` section 5 (needed later, not for T-005).
4. Proposal PR-014 applies to T-005: run mutation probes in the audit brief.
5. Not this session: no Phaser scene or rendering, no supplier, server, residents, stock entities or hand moves, no design-doc edits, no commit or push unless asked.

## Agenda (session 6)

1. T-006 ready: stock entities, hand moves and server (FR-006, FR-007, FR-010, FR-011), controlled route, cold Executor and Auditor.
2. Deferred: supplier (FR-008, FR-009); residents and decline (FR-013, FR-014); pressure and a second building (V2).
3. Low notes carried: F-003, F-005, F-007 from T-005 (non-blocking).
4. Open for the Director: the decline trigger and the delivery-cost reading in `docs/design.md` section 5 (needed later, not for T-006).
5. Not this session: no Phaser scene or rendering, no supplier, residents or decline, no design-doc edits, no commit or push unless asked.

## Budgets

- iterations: 20
- attempts per task: 5
- wall clock: 4 h

## Open questions

1. The two T-002 design assumptions: decline trigger, and delivery cost. Still open; no effect on the PRNG.
2. PR-005 and PR-012 change `docs/orchestration.md`; both need a version bump and a Director decision.

## Carry-forward (written at session close)

### PR-003 trial: measurements

The trial ran on T-004, one small controlled task that writes code: a seeded PRNG module with unit tests. Route controlled, so every step ran. Times are from `state/SESSION_LOG.md`; the log uses true UTC from row 59 and the local clock (UTC-8) before it. Some step times are estimates.

| # | Measure | Result |
|---|---|---|
| 1 | Director inputs | 6 messages: open the session (row 51), ask for plain words (row 54), co-sign the contract (row 55), order the audit and verdict, say "proceed" for the correction round, accept at step [7]. |
| 2 | Defects caught at the gate | 0. The gate passed 8 of 8 on attempt 1 while three real defects were still inside the delivered files. |
| 3 | Defects caught at audit | 4 real findings: F-001 (unmoving zero state), F-002 (silent seed folding), F-003 (test reached only 10 of 1000 rolls), F-006 (a +1 counter passed the suite). Three of them blocked accept. One low finding at audit 2 (F-101) was not a defect. |
| 4 | Defects found after accept | 0 so far. The two audits ran before accept, as the process orders. |
| 5 | Handoffs that needed chat history | 0. Each cold instance read one brief file and nothing else. The cost lands on the Architect: every brief must carry its own context, and the audit briefs had to restate the verdict. |
| 6 | Wall clock | About 70 minutes from session open (row 51) to close. Attempt 1 to its gate took about 20 minutes. Audit 1 took about 20 minutes. The correction round, gate 2, audit 2 and the two verdicts took about 45 minutes. |
| 7 | Process against work | About 25 minutes were agent runs (two cold Executors, two cold Auditors). The rest was briefs, gates, adjudication and the state records. On this task the process cost more than the work. That is the price of a trial with a real correction round. |

**Verdict on the trial: pass.** Every accepted task passed its gate. No handoff lost state. The overhead is real but it needed no re-plan and no criterion changed. One correction round was enough.

**What the trial proved:** the gate cannot find a weak test or an unsafe edge case. Only the adversarial audit did. The mutation probes are the cheapest evidence that a fix holds.

**What the trial cost:** two audit briefs and two verdicts for one small module, about 70 minutes of Director time for 60 lines of module and 130 lines of tests.

### Next session

1. Open at step [0]. Proposed scope: S1 first-sale slice (FR-001 to FR-005, FR-012) on the accepted core.
2. T-004 artifacts are uncommitted at close. A commit is proposed and needs the Director's word.
3. PR-002 (state validator) gains evidence from this session: report v1 and verdict v1 both carried small format slips that a validator would catch.
4. Still open for the Director: the decline trigger and the delivery-cost reading in `docs/design.md` section 5.

## Carry-forward (session 5 close)

### T-005 accepted

- T-005 accepted at step [7] on 2026-12-14 (attempts 2, audit isolated). Verdict `state/verdicts/T-005.v2.json`. Gate passed 11/11; full suite 5 files / 20 tests.
- Artifact: `src/core/world.ts` (first-sale pure core, no imports) and `tests/first-sale.test.ts` (6 tests, FR-001 to FR-005 and FR-012).
- Low notes remain open and non-blocking: F-003 (empty-shelf case hand-constructed), F-005 (FR-003 assertion depends on horizontal first step), F-007 (report executor label). F-004 and F-006 are info only.
- AC-12 (placement accepted by the Director) remains director-judgement.
- All changes are uncommitted on `feat/s1-first-sale`. No merge to `main` and no push.

### Open tasks and blockers

- No active tasks remain. Deferred (not blocked): stock entities and hand moves (FR-006, FR-007); supplier (FR-008, FR-009); server (FR-010, FR-011); residents and decline (FR-013, FR-014); pressure and a second building (V2).
- Open decisions: decline trigger and delivery-cost reading in `docs/design.md` section 5 (needed later, not for the next task).

### Next smallest coherent step

- Author T-006 for stock entities and hand moves (FR-006, FR-007) on the accepted core, or for the server and residents (FR-010, FR-011, FR-013, FR-014), at step [0] agenda review in session 6.
- Optionally address the low notes in a later task.
- Do not commit or push unless the Director asks.
## Carry-forward (session 6 close)

### T-006 accepted

- T-006 accepted at step [7] on 2026-12-14 (attempts 3, review same-context). Verdict `state/verdicts/T-006.v3.json`. Gate passed 9/9; full suite 5 files / 28 tests.
- Artifact: `src/core/world.ts` (stock entities, hand moves, server, wage) and `tests/first-sale.test.ts` (14 tests covering FR-001..FR-007, FR-010, FR-011, FR-012).
- Low notes F-004 and F-005 addressed in attempt 3: runtime place guard (INVALID_PLACE) and serverAct priority aligned with design 5.6.
- Review ran same-context because the opencode CLI is not installed in this environment; evidence is weaker than an isolated review and is recorded as such.
- All changes are uncommitted on `feat/s1-first-sale`. No merge to `main` and no push.

### Open tasks and blockers

- No active tasks remain. Deferred: supplier (FR-008, FR-009); residents and decline (FR-013, FR-014); pressure and a second building (V2).
- Open decisions: decline trigger and delivery-cost reading in `docs/design.md` section 5 (needed later).

### Next smallest coherent step

- Author T-007 for supplier orders (FR-008, FR-009) on the accepted core, at step [0] agenda review in session 7.
- Do not commit or push unless the Director asks.

## Carry-forward (session 7 close)

### T-007 accepted

- T-007 accepted at step [7] on 2026-12-14 (attempts 1, review same-context). Verdict `state/verdicts/T-007.json`. Gate passed 7/7; full suite 5 files / 30 tests.
- Artifact: `src/core/world.ts` (SupplierOrder, buyStock, delivery) and `tests/first-sale.test.ts` (16 tests covering FR-001..FR-012).
- Delivery runs before server per the design note; numbered tick list ambiguity recorded for Director.
- Review ran same-context because the opencode CLI is not available.
- All changes are uncommitted on `feat/s1-first-sale`. No merge to `main` and no push.

### Open tasks and blockers

- No active tasks remain. Deferred: residents and decline (FR-013, FR-014); pressure and a second building (V2).
- Open decisions: decline trigger and delivery-cost reading in `docs/design.md` section 5 (needed later).

### Next smallest coherent step

- Author T-008 for residents and decline (FR-013, FR-014) at step [0] agenda review in session 8.
- Do not commit or push unless the Director asks.

## Carry-forward (session 8 close)

### T-008 accepted

- T-008 accepted at step [7] on 2026-12-14 (attempts 1, review same-context). Verdict `state/verdicts/T-008.json`. Gate passed 7/7; full suite 5 files / 32 tests.
- Artifact: `src/core/world.ts` (ResidentsState, arrival/decline) and `tests/first-sale.test.ts` (18 tests covering FR-001..FR-014).
- Review ran same-context because the opencode CLI is not available.
- All changes are uncommitted on `feat/s1-first-sale`. No merge to `main` and no push.

### Open tasks and blockers

- No active tasks remain. Deferred: pressure and a second building (V2).
- Open decisions: decline trigger and delivery-cost reading in `docs/design.md` section 5 (needed later).

### Next smallest coherent step

- V1 core is complete (FR-001 to FR-014). Next: playable V1 (M5) or V2 scope at step [0] in session 9.
- Do not commit or push unless the Director asks.
