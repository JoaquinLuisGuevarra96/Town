# Plan

**Status:** Session 4 closed with stop code CONSENSUS. T-004 accepted at step [7]; no active tasks remain.
**Date:** 2026-12-14
**Process:** `docs/orchestration.md` v2.2.

## Goal

**Locked (session 4):** land T-004, the PR-003 trial: one pure, engine-free core module with real unit tests. The module is a seeded 32-bit PRNG (`src/core/rng.ts`) that gives the simulation its determinism base (NFR-003) and keeps `src/core` free of engine imports (NFR-001). No game rules in this task.

**PR-003 trial:** this task is the measured trial of the process. At session close, record: Director inputs needed, defects caught at the gate, defects caught at audit, defects found after accept, handoffs that needed chat history, wall-clock minutes, and process minutes against work minutes.

**Director's condition (carried):** V1 must lead to the overall game. Every system left out of V1 keeps a named later version in the roadmap.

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

## Milestones (V1)

| # | Milestone | Exit | Status |
|---|---|---|---|
| M1 | Requirements | Phase 1 exit met | accepted (T-001) |
| M2 | Design | `docs/design.md` accepted | accepted (T-002) |
| M3 | Scaffold | `dev`, `build`, `test` commands exist and run | accepted (T-003) |
| M4 | Simulation slice | Tavern loop passes unit tests in a core with no engine import | not started (S1 opens after T-004) |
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