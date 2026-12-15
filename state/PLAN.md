# Plan

**Status:** Session 3 closed (CONSENSUS). T-003 accepted 2026-12-13. Director accepted Option A on 2026-12-13. After a step [7] reject, the process was re-planned (D-018): cold Executor and Auditor via OpenCode.
**Date:** 2026-12-13
**Process:** `docs/orchestration.md` v2.2.

## Goal

**Locked (session 3):** land T-003, the stack scaffold: TypeScript 7 + Vite 8 + Phaser 3.90 + Vitest 5 on Bun 1.4.5, with a pure `src/core` folder that has no engine import (NFR-001), and install, dev, build and test commands that run and are recorded in `PROJECT.md` (milestone M3). No game rules in this task.

**Director's condition (carried):** V1 must lead to the overall game. Every system left out of V1 keeps a named later version in the roadmap.

**Not taken this session:** the T-004 trial, game rules, art, save/load, and any commit or push unless the Director asks.

## Director decisions (session 3)

| Item | Decision |
|---|---|
| Scope | Option A: scaffold only. |
| Branch | Merge the T-002 branch into `main` first, then start. Done: `main` fast-forwarded to `baf09b8`; new branch `feat/t-003-scaffold` cut from it. No merge commit was created. |
| T-002 design assumptions | Still open; explained again in chat. They do not block the scaffold. |

## Session 3 process re-plan (D-018)

- T-003 attempt 1 ran in this session because no Executor agent was available. The Director rejected it at step [7]: the Executor and Auditor must be cold instances.
- OpenCode CLI v2.5.1 is installed at `C:\Users\joaqu\AppData\Local\Programs\ai.opencode.desktop\resources\opencode-cli.exe`. A PTY probe answered at zero cost.
- Attempt 2: the T-003 artifacts were rolled back, a cold OpenCode Executor builds from `state/contracts/T-003.brief.md`, and a second cold OpenCode instance audits from `state/contracts/T-003.audit-brief.md`.
- The contract v1 is unchanged. Its signatures stay valid. Attempt 1 report, critique and verdict stay on disk as history.

## Milestones (V1)

| # | Milestone | Exit | Status |
|---|---|---|---|
| M1 | Requirements | Phase 1 exit met | accepted (T-001) |
| M2 | Design | `docs/design.md` accepted | accepted (T-002) |
| M3 | Scaffold | `dev`, `build`, `test` commands exist and run | accepted (T-003) |
| M4 | Simulation slice | Tavern loop passes unit tests in a core with no engine import | not started |
| M5 | Playable V1 | Director runs one town session in the browser | not started |

## Successor path (the Director's condition)

| Version | Adds | Why it follows V1 |
|---|---|---|
| V1 | Tavern, passersby, physical stock, one server, wealth, decline to 0 residents | Proves the money and trade loop |
| V2 | One accumulating pressure, plus a second building (inn or market), save/load and polish | Gives the long game its first pressure |
| V3 | Military, Wealth, Culture and Faith as four pillars, with buildings that convert between them, including the courthouse | Reaches the town scale in `PROJECT.md` |
| V4 | Townspeople with needs, goals and traits, one system for each aspect | Builds the model the Director asked for |

## Agenda (session 3)

1. Ready: T-003 (scaffold), controlled route, refs NFR-001, NFR-003, NFR-004, NFR-005. Contract authored at step [1]; awaiting Director co-sign at step [2].
2. Blocked: T-004 (trial), depends on T-003.
3. Deferred: pressure design (V2); PR-002 (after the trial); PR-004 (later design pass); PR-005 and PR-012 (spec version bump, needs a Director decision).
4. Proposals applied: PR-009 (real Auditor for this code task), PR-010 (exact-match verify commands).
5. Not in this session: game rules, scene content, art, save/load, spec edits, commit/push without an explicit request.

## Budgets

- iterations: 20
- attempts per task: 5
- wall clock: 4 h

## Open questions

1. The two T-002 design assumptions: decline trigger, and delivery cost. Still open; no effect on the scaffold.
2. PR-005 and PR-012 change `docs/orchestration.md`; both need a version bump and a Director decision. Not this session.

## Carry-forward (written at session close)

Session 3 closed with stop code CONSENSUS. T-003 accepted at step [7]; M3 met.

1. **T-004 is ready** (PR-003 trial): one pure module in `src/core` with real Vitest tests and no engine import. Refs NFR-001, NFR-003. Route controlled. Author the contract at step [1] next session.
2. After T-004: start the simulation slice (M4), the tavern loop in the pure core.
3. Two T-002 design assumptions stay open: the decline trigger and the delivery cost.
4. Tree state: uncommitted on `feat/t-003-scaffold`. No commit was made. The Director must ask for any commit.
5. Process lessons: cold Executor and Auditor work through the OpenCode CLI under a PTY (D-018). PR-012 should record the exact command when `docs/orchestration.md` gets its version bump.
