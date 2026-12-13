# Plan

**Status:** Closed — session 2. Stop code: CONSENSUS. T-002 accepted 2026-12-13.
**Date:** 2026-12-13
**Process:** `docs/orchestration.md` v2.2.

## Goal

**Locked (session 2):** close Phase 2 for V1. Write `docs/design.md` (architecture options and rejected alternatives, data model, API contract, UX flows, design system, security and threat model, test strategy, migration and rollback) for the Town Seed slice, citing FR/NFR IDs from `docs/requirements-v1.md`. Priority is feel-first (D-005): the design must show how a visible, usable build lands early, while keeping the pure simulation core (NFR-001) intact.

**Director's condition (carried):** V1 must lead to the overall game. Every system left out of V1 keeps a named later version in the roadmap.

**Not taken this session:** the stack scaffold (T-003), the PR-003 trial (T-004), game code, and any commit or push.

## Scope options (session 2)

| Option | Delivers | Leaves for later |
|---|---|---|
| A. Design doc only (chosen) | `docs/design.md` for V1 | Scaffold, trial |
| B. Design + scaffold | A plus TS/Vite/Phaser/Vitest scaffold and PROJECT.md commands | Trial |
| C. Scaffold + trial | Scaffold and one pure tested module | Design doc |

The Director chose A.

## Milestones (V1)

| # | Milestone | Exit | Status |
|---|---|---|---|
| M1 | Requirements | Phase 1 exit met | accepted (T-001) |
| M2 | Design | `docs/design.md` accepted | accepted (T-002) |
| M3 | Scaffold | `dev`, `build`, `test` commands exist and run | not started |
| M4 | Simulation slice | Tavern loop passes unit tests in a core with no engine import | not started |
| M5 | Playable V1 | Director runs one town session in the browser | not started |

## Successor path (the Director's condition)

| Version | Adds | Why it follows V1 |
|---|---|---|
| V1 | Tavern, passersby, physical stock, one server, wealth, decline to 0 residents | Proves the money and trade loop |
| V2 | One accumulating pressure, plus a second building (inn or market), save/load and polish | Gives the long game its first pressure |
| V3 | Military, Wealth, Culture and Faith as four pillars, with buildings that convert between them, including the courthouse | Reaches the town scale in `PROJECT.md` |
| V4 | Townspeople with needs, goals and traits, one system for each aspect | Builds the model the Director asked for |

## Agenda (session 2)

### 1. Ready tasks

- T-002: `docs/design.md` for V1. Controlled route. Depends on T-001 (accepted). Refs: FR-001..FR-014, NFR-001..NFR-006. Risk low. Contract being authored.

### 2. Blocked tasks

None.

### 3. Deferred items

- T-003 (scaffold) and T-004 (PR-003 trial): deferred to the next session by scope choice.
- Pressure design (unrest, grime, debt or decay): deferred to V2.
- PR-002 (state file validator): after the trial shows the real shape of the files.
- PR-004 (benchmark five or six sims): Phase 2, with the design doc (may fold into T-002).
- PR-006 to PR-009: open proposals; PR-009 (auditor required for code tasks) applies from T-003 onward.

### 4. Open decisions that block work

None. D-003, D-005, D-006, D-007 resolved in session 2 (see `state/DECISIONS.md`).

### 5. Proposals in scope

- PR-001: move the game plan into `docs/requirements-v1.md` and `docs/design.md`. This session writes the second half.
- PR-005: define canonical JSON (already applied via D-016).
- PR-007: use `status` not `verdict` in verdict files (apply when writing the T-002 verdict).

### 6. V1 design scope (confirmed)

One building (tavern), one staff role (server), one wealth number, one resident state, one supplier, one item type minimum (a second item type is Could). Feel-first: the design must show a visible build path early while keeping the core engine-free (NFR-001).

### 7. Not in this session

- No game code and no package install.
- No `docs/lifecycle.md` change beyond status (Phase 2 opens when T-002 is accepted).
- No commit, push or deploy without an explicit Director request.
- No change to `AGENTS.md` or `docs/orchestration.md`.

## Budgets

- iterations: 20
- attempts per task: 5
- wall clock: 4 h

## Open questions

1. Does the design doc need a second item type on the shelf, or stay at one? Proposal: one, with a Could note.
2. How does feel-first change the first playable build? Proposal: a minimal visible tavern with one passerby and one sale, before the full stock chain is tuned.
3. Tooling for the later scaffold: Bun 1.4.5 only; Node and npm are absent. Keep Vite + Vitest and run via `bunx`. (Recorded for T-003.)

## Carry-forward (written at session close)

**Stop code:** CONSENSUS. Session 2 closed with one task accepted (T-002).

**Open tasks:**

| Task | State | Blocker | Next step |
|---|---|---|---|
| T-003 (scaffold) | not started | None. Needs a contract and Director co-sign. | Author the contract at step [1] with Bun-only verify commands (`bunx vite`, `bunx vitest`), paths `package.json`, `tsconfig.json`, `vite.config.ts`, `src/`. |
| T-004 (PR-003 trial) | deferred | Needs T-003. | One pure tested module from `docs/design.md` with no engine import (NFR-001). |

**Director confirmations still open (not blockers for the scaffold):**

1. Decline trigger: does wealth below a stay threshold, held for a delay, start the decline? (`docs/design.md` section 5.)
2. Delivery cost: is the courier charge the total order spend, not a separate fee? (`docs/design.md` section 5.)

**Retrospective:** `docs/retrospective.md`, session 2 section (pros and cons, strengths and weaknesses, opportunities, gaps, lessons).

**Process notes carried:**

- Use `grep -qw` or a word-boundary pattern in future contracts; `grep -q "FR-001"` also matches `NFR-001` (F-001 on T-002).
- No Node or npm on this machine; Bun 1.4.5 only. Run the toolchain through `bunx`.
- `docs/design.md` header is still marked "awaiting Director acceptance". The task is accepted; update the header when the file is next edited in Phase 3.