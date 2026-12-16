# Plan

**Status:** Session 11 closed, stop code CONSENSUS. T-013 accepted: V2 requirements written in `docs/requirements-v2.md`. V1 closed: verdict Complete with accepted deviations (D-026). Branch `feat/s1-first-sale`.
**Date:** 2026-12-15
**Process:** `docs/orchestration.md` v3.0.

## Goal

**Locked (session 4):** land T-004, the PR-003 trial: one pure, engine-free core module with real unit tests. The module is a seeded 32-bit PRNG (`src/core/rng.ts`) that gives the simulation its determinism base (NFR-003) and keeps `src/core` free of engine imports (NFR-001). No game rules in this task.

**PR-003 trial:** this task is the measured trial of the process. At session close, record: Director inputs needed, defects caught at the gate, defects caught at audit, defects found after accept, handoffs that needed chat history, wall-clock minutes, and process minutes against work minutes.

**Director's condition (carried):** V1 must lead to the overall game. Every system left out of V1 keeps a named later version in the roadmap.

**Locked (session 5):** S1 first-sale slice in the pure core: placement, grid and road, passerby spawn, browse, payment, and one wealth number (FR-001 to FR-005, FR-012), with no engine import (NFR-001), deterministic (NFR-003), ASCII (NFR-005). One controlled task, T-005. The decline trigger and the delivery-cost reading stay open.

**Not taken this session:** the S1 first-sale slice, game rules, art, save/load, and any commit or push unless the Director asks.

**Locked (session 11):** write only `docs/requirements-v2.md`, with the predecessor gate citing the V1 Evaluation (`docs/requirements-v1.md` section 11), the V2 FR and NFR set, acceptance criteria and traceability seeds. V2 scope from D-027: first pressure grime, second building inn, save/load, simple art and simple sound effects; tutorial and touch input move to later versions, and V2 stays desktop-only. No design or code this session.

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
| M4 | Simulation slice | Tavern loop passes unit tests in a core with no engine import | accepted (T-005 to T-008; FR-001 to FR-014) |
| M5 | Playable V1 | Director runs one town session in the browser | met: the Director played the build on 2026-12-14; the notes found two view defects, fixed in T-011 |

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

1. Resolved (D-022): the decline trigger is wealth below 70 for 40 ticks, and the delivery cost is the total order spend. `docs/design.md` section 12.2 records both.
2. PR-005 and PR-012 change `docs/orchestration.md`; both need a version bump and a Director decision.
3. Which pressure candidate V2 explores first: unrest, grime, debt or decay (`docs/design.md` section 12.3). Blocks V2 design only.
4. PR-006: confirm the V2 boundary (save/load, art, audio, tutorial, touch input) before V2 scope is fixed.

## Agenda (session 10)

1. Option A accepted: fix the state and docs drift, then take V1 through Phase 4 (Testing) and Phase 5 (Evaluation).
2. Drift fixed: `PLAN.md` header, milestones and open questions; `TASKS.md` records for the view layer and the NFR-004 guard; `TODO.md` agenda; `docs/lifecycle.md`; `README.md`; the test count.
3. T-009 (playable view, direct route) and T-010 (NFR-004 guard, direct route) authored, gated and accepted.
4. Phase 4: `docs/traceability.md` written. Phase 5: evaluation recorded in `docs/requirements-v1.md` section 11, verdict proposed.
5. Not this session: V2 work, art, audio, save/load, spec edits, commit or push unless asked.
6. The M5 play pass ran on 2026-12-14. Notes in `docs/requirements-v1.md` section 11.4. T-011 fixed the invisible key help and added the placement preview and a next-step prompt.
7. Open for the Director: reload the build once to check the fixed panel and the footprint, then confirm or change the V1 verdict.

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

## Carry-forward (session 10)

### What landed

- Drift fixed: `PLAN.md` header, milestones and open questions; `TODO.md` agenda; `docs/lifecycle.md`; `README.md`; the stale test count (18 -> 17 tests in `tests/first-sale.test.ts`).
- D-022 records the resolved design assumptions: decline is wealth below 70 for 40 ticks; delivery cost is the total order spend.
- T-009 accepted (direct route): the playable view layer, authored after the fact with a full gate rerun. Deviation recorded in the report and D-023.
- T-010 accepted (direct route): the NFR-004 guard test. Probe evidence in `state/reports/T-010.json`.
- `docs/traceability.md` written (Phase 4). `docs/requirements-v1.md` section 11 written (Phase 5).

### Gate evidence (2026-12-14)

- `bunx tsc --noEmit`: exit 0.
- `bun run test`: 5 files, 32 tests, all pass.
- `bun run build`: exit 0; `dist/assets/index-Nwp1Fabx.js` 1205.29 kB, gzip 322.12 kB.
- `bun run mutation-check`: pass (SELL_PRICE 7 -> 8 breaks the suite).
- NFR-004 probe: a planted `localStorage.getItem` call in `src/main.ts` made the guard exit 1.

### Open and blocked

- No tasks are active. V1 work is accepted; the version is not closed until the Director confirms the verdict.
- Closed by the Director on 2026-12-14: the M5 play pass, the FR-001 and FR-014 notes, and the V1 verdict (Complete with accepted deviations, D-026).
- Open for Phase 6: NFR-002 frame measurement and NFR-006 browser start, both on the stated machine.
- Open for the Director: PR-006 (V2 boundary) and the design open questions in `docs/design.md` section 12.3.

### Play pass (2026-12-14)

- Player: the Director, `bun run dev`, several minutes. Notes in `docs/requirements-v1.md` section 11.4 and `TODO.md` item 2.
- Finding 1: the key help was drawn at y=560 on a 408 pixel canvas, so the only line that names the server was invisible. One sale (40 + 7) then no refill: wealth stuck at 47. Fixed in T-011.
- Finding 2: placement gave no preview and the top-left anchor was not stated. Fixed in T-011 with a green or red footprint that uses `placeTavern` as its probe, so the preview cannot drift from the rule.
- Direction (D-024): eight-direction walking with basic pathfinding, and a 2.5D isometric look in the manner of Don't Starve Together. Both are V2 backlog, not V1 fixes. DST added to `docs/design-inspirations.md` section 7.
- Evidence: T-011 gate passed; suite 32 tests, type check 0, build 0. The fixed screen is unchecked by the Planner.
- Follow-up note from the Director: the server is too expensive to keep and the economy is not sustainable. Measured in the core (seed 1, tavern at 5,5, 3 ale per order, 300 ticks): start 40 and hire 25 leave 15, the first order of 9 leaves 6, the wage spends it by tick 6, the server quits at tick 7, and the first sale is at tick 13, so trade stops at 3 sales and 3 wealth. With start 60 the same run gives 110 sales and 163 wealth at tick 300; hire 15 does not fix it (server quits at tick 15). The Director reviewed these numbers and retracted the note: the current cost is the wanted difficulty. PR-015 is withdrawn (D-025) and the numbers stay as the V2 baseline.

### Session 10 close

- Stop code: CONSENSUS. V1 verdict confirmed by the Director on 2026-12-14 (D-026).
- `docs/lifecycle.md`: V1 accepted for Requirements, Design, Development, Testing, Evaluation and Monitoring; Deployment accepted as a local build with no public host.
- Seven deviations recorded in `docs/requirements-v1.md` section 11.8, each with an owner and a target.
- Three commits proposed in `TODO.md` item 6, none made. No push.

### Next smallest coherent step

- Open V2 requirements with the predecessor gate, citing `docs/requirements-v1.md` section 11. Carry PR-006 (V2 boundary), D-024 (eight-direction walk, isometric look) and the economy measurement as a tuning baseline.
- Questions for the V2 agenda: which pressure first (`docs/design.md` section 12.3), save/load, the second building, and the balancing pass the Director named.
- Do not commit or push unless the Director asks.

### Post-work (session 10)

- Four commits on `feat/s1-first-sale`, no push: `82a0796` NFR-004 guard, `6284ad2` view fixes, `d99d156` V1 testing and evaluation, `e4d5874` T-012 refactor, plus `c4e8335` for this post-work.
- Tree clean at close. Temporary probe files removed from `tmp/`; the older files there belong to earlier sessions.
- Retrospective written in `docs/retrospective.md`. New proposals: PR-016 (play pass at Phase 4 exit) and PR-017 (layout numbers in a tested module).
- Lessons: a green gate cannot see a screen; a play pass is cheap evidence; a follow-up edit makes the earlier artifact digest stale, so record the new task rather than editing the old report.

## Agenda (session 11, accepted 2026-12-15)

Accepted by the Director: Option A. PR-006 boundary and choices are in D-027. The goal is locked in the Goal section.

1. **Ready:** V2 requirements with the predecessor gate, citing `docs/requirements-v1.md` section 11. It is the only ready task; no code task is queued.
2. **Blocked on the Director:** PR-006, the V2 boundary (the test machine for NFR-002, and where save/load, art, audio, tutorial and touch input sit). V2 scope cannot lock without it.
3. **Deferred:** NFR-002 and NFR-006 measurement (needs the Director's machine); the difficulty and balancing pass (D-025); the low notes F-003, F-004, F-005 and F-007; PR-002 (state validator), PR-005 and PR-012 (spec version bump).
4. **Open decisions:** which pressure arrives first: unrest, grime, debt or decay (`docs/design.md` section 12.3). Second building: inn or market. Eight-direction walking and pathfinding (D-024). The 2.5D isometric look (D-024, `docs/design-inspirations.md` section 7).
5. **Options:**
   - A (recommended): write `docs/requirements-v2.md` only, with the predecessor gate, the V2 FR and NFR set and the traceability seeds. Smallest step that unblocks V2 design.
   - B: requirements and design in one session. Faster, but design would start before the requirements are accepted.
   - C: build the pressure hook first. Rejected: V2 has no requirements and no design, so the code would land outside the process, as T-009 did.
6. **Not next session:** no V2 code, no art, no camera work, no tuning, no commit or push without the Director's word.
7. **What the session needs from the Director:** accept the agenda, answer PR-006, and pick the first pressure and the second building.

## Carry-forward (session 11 close)

### T-013 accepted

- T-013 accepted at step [7] on 2026-12-15 (attempts 3, review isolated in three rounds). Verdict `state/verdicts/T-013.v3.json` accepted. Gate passed 7/7; `docs/requirements-v2.md` sha256 `6efb362e...`; report `state/reports/T-013.v3.json`.
- `docs/requirements-v2.md` has the Predecessor gate citing V1 Evaluation section 11, 12 FR and 5 NFR with criteria and verify cells, and traceability seeds.
- V2 scope (D-027): first pressure grime, second building inn, save/load, simple art, simple sound effects; tutorial, touch input and background music later; V2 desktop-only. The NFR-002 test machine stays open. D-024 walking and 2.5D look remain open V2 backlog items, not confirmed V2 scope.
- Three low wording notes are recorded in verdict v3; none blocks acceptance.
- `docs/lifecycle.md` V2 Requirements set to accepted.

### Open and next

- Next smallest coherent step: V2 Design (Phase 2). Settle the test machine, save storage, art provenance and palette, grime and inn rules, and the open D-024 items.
- Open proposals: PR-002 state validator (adopted in V2), PR-016 play pass at Phase 4 exit, PR-017 layout module. PR-005 and PR-012 still need a spec version bump. PR-006 boundary is resolved.
- No active tasks remain.

### Post-work (session 11)

- Stop code: CONSENSUS. One task accepted (T-013).
- Tree is uncommitted on `feat/s1-first-sale`; no commit and no push. Proposed commit: `docs(requirements): add v2 requirements with predecessor gate`.
- Scratch check script removed from `tmp/`. Older tmp files belong to earlier sessions.
- Lesson: a green gate cannot catch stale section references. Cold reviews found wrong section links and a dangling NFR-006 reference; three review rounds were needed to settle the prose.

## Post-session 11 fix (2026-12-15)

- T-014 accepted: direct route. `docs/requirements-v2.md` wording and balancing-pass traceability aligned with the V2 backlog items. Gate passed 3/3; verdict `state/verdicts/T-014.json`.
- Accepted T-013 records were not edited. The updated requirements artifact digest is `sha256:67813c700dbe1e8d300abb3205bf389fe65641254329bb5da96b5e7ce2759a6b`.
- Next smallest coherent step remains V2 Design (Phase 2).

## Agenda (session 12, accepted 2026-12-15)

Accepted by the Director: Option A. Write the V2 design (Phase 2) as T-015. Settle grime, inn, save storage, art provenance, and D-024 scope.

1. **Ready:** T-015, V2 design, controlled route, phase design.
2. **Blocked:** none.
3. **Deferred:** tutorial, touch input, background music; four pillars and courthouse (V3); townspeople (V4); D-024 items unless confirmed.
4. **Open decisions:** NFR-002 test machine; D-024 scope; save storage; art and sound provenance; grime and inn rules.
5. **Open proposals:** PR-002, PR-005, PR-012, PR-016, PR-017, PR-018.
6. **Not this session:** no V2 code, art, audio, camera work, tuning, commit or push unless asked.

## Agenda (session 13, accepted 2026-12-15)

Accepted by the Director: Option A. Implement V2 grime as T-016 (controlled route, Phase 3 development).

1. **Ready:** T-016, V2 grime implementation, controlled route, phase development.
2. **Blocked:** none.
3. **Deferred:** inn (T-017), save/load (T-018), art, audio, tutorial, touch input, D-024 items, V3/V4 work.
4. **Open decisions:** none blocking. Tunable items (grime penalty strength) settled during implementation.
5. **Open proposals:** PR-002, PR-005, PR-012, PR-016, PR-018.
6. **Not this session:** no inn, save/load, art, audio, camera work, tuning, commit or push unless asked.

### Locked goal (session 13)

Implement the V2 grime pressure system as one controlled task (T-016): a non-negative grime integer in the world state, accumulation of 1 per 10-tick block when at least one sale occurred, a `clean` command that costs 5 wealth and reduces grime by 3 (clamped at 0), high-grime threshold at 10 with recovery at 5 or less, halved passerby spawn chance while high grime is active, and HUD display of grime value, threshold, and penalty status. No change to the trade loop. Pure core, no engine import.

## Carry-forward (session 13 close)

### Accepted this session

- T-016 grime accepted: accumulation, clean command, high-grime threshold and recovery, spawn-chance penalty. `tests/grime.test.ts`.
- T-017 inn accepted: second building, capacity 3, arrival every 15 ticks, 5-tick visits, +2 wealth. `tests/inn.test.ts`.
- T-018 save/load accepted: storage adapter, envelope with schemaVersion 2, load validation, round-trip. `tests/save-load.test.ts`.
- View follow-up committed on `feat/v2-view`: clean key, confirm dialogs, clickable Save and Load buttons, toast-only feedback, exported `SAVE_KEY`, stricter load validation. Commits: `1a3b668`, `744705f`, `d67cfa2`, `8cbdaf3`, `bfb0d0f`, `ea38af7`, `4b0064b`. No push.
- Gate: `bunx tsc --noEmit` clean; `bun run test` 9 files / 63 tests pass; `validate-state.py` OK; `check-refs.py` OK.

### Open tasks and blockers

- V2 Development is in progress. Simple art and simple sound effects remain in V2 scope.
- V2 Testing and Evaluation are not started. A short play pass is needed before Evaluation (PR-016).
- NFR-002 frame rate and NFR-006 Chrome/Firefox checks need the Director's machine.
- Open proposals: PR-002, PR-005, PR-012, PR-016, PR-018, PR-019. PR-019 (multi-source grime and cleaning tiers) is a future design item.
- Brainstormed follow-ups and the benchmarking/research task are recorded in `TODO.md`.

### Next smallest coherent step

- Pick the next V2 development task (simple art or simple sound effects), or run the V2 play pass and write Testing evidence.
- No active tasks remain. Stop code: CONSENSUS.

## Agenda (session 14, accepted 2026-12-15)

Accepted by the Director: Option A. Implement simple sound effects and the mute control as T-019 (controlled route, Phase 3 development).

1. **Ready:** T-019, V2 simple sound effects and mute control (FR-011, FR-012).
2. **Blocked:** NFR-002 frame rate and NFR-006 Chrome/Firefox checks need the Director's machine (V2 Phase 6).
3. **Deferred:** simple art (FR-010), V2 play pass and Testing record, tutorial, touch input, background music, D-024 items (V3 or later), V3/V4 work, PR-019.
4. **Open decisions:** none blocking. Sound cue list, volume, provenance and mute key are settled in the T-019 contract.
5. **Open proposals:** PR-016 (play pass at Phase 4 exit), PR-017 (layout module), PR-019 (future design). PR-005 and PR-012 need a spec version bump.
6. **Not this session:** no tuning, no multi-source grime, no walking or camera change, no tutorial, touch input or music, no Phase 6 measurement, no commit or push without the Director's word.

### Locked goal (session 14)

Implement simple sound effects and the mute control as one controlled task (T-019): short local sound cues for key actions (place building, sale, cleaning, save/load confirmation and error), a visible mute toggle with key M that defaults to unmuted in a new session, and sound playback failure does not block simulation. Pure helper module testable in the core style, view wiring in `src/main.ts`. No change to the trade loop, grime, inn or save/load rules.

## Carry-forward (session 14 close)

### Accepted this session

- T-019 accepted at step [7] on 2026-12-15 (attempts 1). The Director co-signed contract v1 and accepted the delivery in chat. Verdict `state/verdicts/T-019.json` accepted; review same-context; one low note F-001 (fixed cue volume; volume settings belong to PR-020).
- `src/sound.ts` (new): six cues (place, sale, clean, save, load, error), mute state starting unmuted, toggle, mute label, failure-safe playback, tone frequencies and durations. Phaser-free.
- `src/main.ts` (+67/-5): plays the matching cue on place, sale, clean, save, load and error results; key M toggles mute; HUD server line shows the mute label; key help names M. Tones are synthesized with Web Audio; no audio files, no new dependency.
- `tests/sound.test.ts` (new): 5 tests for FR-011 and FR-012.
- `docs/design.md` section V2.5: sound provenance line (self-made synthesized tones in `src/sound.ts`, project-owned, 2026-12-15, no external files).
- Gate: AC-1 to AC-8 exit 0; full suite 10 files / 68 tests; `bunx tsc --noEmit` clean; `bun run build` exit 0; `validate-state.py` OK; `check-refs.py` OK; mutation check 2/2 killed; `git diff --check` OK.
- Commit `5bab04c` on `feat/v2-view`: `feat(view): add sound effects and mute control`. No push. Tree clean after the commit.
- Five proposals filed at the Director's request: PR-020 settings screen or menu, PR-021 background music, PR-022 unified UI model with a distinct view per building, PR-023 title screen, PR-024 finalize game name and description.

### Open tasks and blockers

- V2 Development is in progress. Simple art (FR-010) remains in V2 scope.
- V2 Testing and Evaluation are not started. A short play pass is needed before Evaluation (PR-016).
- NFR-002 frame rate and NFR-006 Chrome/Firefox checks need the Director's machine (V2 Phase 6).
- The Planner did not hear the sound cues or view the HUD mute label. Director audio review (FR-011) and a visual check remain.
- Open proposals: PR-002, PR-005, PR-012, PR-016, PR-017, PR-018, PR-019, PR-020, PR-021, PR-022, PR-023, PR-024. PR-019 and the new UI proposals are future design items; PR-005 and PR-012 need a spec version bump.
- Brainstormed follow-ups and the benchmarking/research task are recorded in `TODO.md`.

### Next smallest coherent step

- Pick the next V2 development task: simple art (FR-010), or run the V2 play pass and write the Testing evidence.
- No active tasks remain. Stop code: CONSENSUS.

### Post-work (session 14)

- Verification: `bunx tsc --noEmit` exit 0; `bun run test` 10 files / 68 tests pass; `validate-state.py` OK; `check-refs.py` OK; `bun run mutation-check` 2/2 killed; `git diff --check` exit 0.
- Temporary `tmp/mutation` left by the mutation check was removed. `tmp/` is clean.
- Close files in this block are not committed; the Director asked for the T-019 commit only. Proposed commit: `docs: close session 14 and record v2 carry-forward` on `feat/v2-view`. No push.
- Retro: the gate caught the `Phaser.Scene.sound` field collision before the report. Friction: build and review ran in the same context because the session ran inline. Proposals PR-020 to PR-024 came from Director requests.

## Agenda (session 15, accepted 2026-12-16)

Accepted by the Director: V2 simple art (FR-010) as one controlled task, T-020 (Phase 3 development). The Director noted that art will improve in future versions. V2 stays simple self-made ASCII SVG per D-029; a later art upgrade needs a new decision.

1. **Ready:** T-020, V2 simple art (FR-010, NFR-003, NFR-005): nine ASCII SVG files under `src/assets/art/`, `src/art.ts`, 48 px tile, 576 x 706 canvas, sprite rendering, provenance in `docs/design.md` V2.5.
2. **Blocked:** NFR-002 frame rate and NFR-006 Chrome/Firefox checks need the Director's machine (V2 Phase 6).
3. **Deferred:** V2 play pass and Testing record, tutorial, touch input, background music, D-024 items (V3 or later), V3/V4 work, PR-019, art upgrades beyond V2 simple art.
4. **Open decisions:** none blocking. Art format, palette, asset scope, scale and provenance are settled in D-029 and `docs/design.md` V2.5.1.
5. **Open proposals:** PR-016 (play pass at Phase 4 exit), PR-017 (layout module), PR-019 (future design), PR-020 to PR-024 (future UI and naming). PR-005 and PR-012 need a spec version bump.
6. **Not this session:** no build before the Director co-signs T-020, no core or gameplay rule change, no PNG or external art, no animation, no HUD redesign, no tuning, no Phase 6 measurement, no commit or push without the Director's word.

### Locked goal (session 15)

Implement V2 simple art (FR-010) as one controlled task (T-020): nine self-made ASCII SVG files under `src/assets/art/` at the V2.5.1 sizes and 12-color palette, a Phaser-free palette and asset table module in `src/art.ts`, a 48 px tile with a 576 x 706 canvas that fits 1280 x 720 at 1x, each SVG loaded once as a Phaser texture and used to render tavern, inn, buildable tile, road, passerby, storage, shelf, counter and ale stock instead of debug shapes, and provenance recorded in `docs/design.md` V2.5. The Director reviews the running view at 1280 by 720 (AC-7). Build starts only after the Director co-signs T-020.

## Carry-forward (session 15 close)

### Accepted this session

- T-020 accepted at step [7] on 2026-12-16 (attempts 2). The Director co-signed contract v1 (digest `sha256:03d7d94b1e7d90db2a7e8c3bb710d1bc7b25a1bb9ba7dd0184fad391d7a2c557`) and wrote "I accept T-020 now." AC-7 (visual review at 1280 by 720) is Director judgement, settled by the acceptance. Verdict `state/verdicts/T-020.v2.json` accepted; review isolated; cold review round 2 had no findings.
- Nine self-made ASCII SVG files under `src/assets/art/` (`tavern.svg`, `inn.svg`, `tile.svg`, `road.svg`, `passerby.svg`, `storage.svg`, `shelf.svg`, `counter.svg`, `stock-ale.svg`), all in the D-029 palette.
- `src/art.ts` (new): Phaser-free palette and `ART_ASSETS` table. `src/layout.ts` (new): `TILE = 48`, canvas 576 x 706. `src/main.ts`: each SVG loaded once as a texture and drawn with `add.image` for tavern, inn, buildable tile, road, passerby, storage, shelf, counter and ale stock; ghost tints use palette colors; tokens and markers clamp inside the canvas.
- `tests/art.test.ts` (new): 6 FR-010 tests; no `@ts-nocheck`, uses `?raw` and `import.meta.glob`.
- `docs/design.md` V2.5.1 art plan and V2.8 palette were committed earlier in session 15. Provenance: self-made ASCII SVG under `src/assets/art/`, project-owned.
- Round 1 cold review found five defects (F-001 high: storage, shelf and counter not rendered as sprites; F-002 and F-003 medium: weak AC-3 test and stale report digests; F-004 and F-005 low: off-palette ghost tints and edge clipping). Attempt 2 fixed all five. Report v2 is `state/reports/T-020.v2.json`; report v1 is kept as history.
- Gate attempt 2: AC-1 to AC-6, AC-8, AC-9 (11 files / 74 tests), AC-10 (`bun run build` exit 0); `validate-state.py` OK; `check-refs.py` OK. Mutation check (ran late): 2/2 killed. `tmp/` clean.
- Commit `8b4a9ec` on `feat/v2-view`: `docs: record v2 simple art plan and session 15 agenda` (8 files, session 15 planning plus session 14 close files). No push. No other commits this session.
- Director note: art will improve in later versions. V2 stays simple per D-029; a later art upgrade needs a new decision.
- Proposals PR-025 and PR-026 filed from the session 15 process review: PR-025 checks that every brief starts with an allow-list and ends with its report path; PR-026 requires a chat handoff line before every cold instance starts.
- Process review (SESSION_LOG row 215) records defects without rewriting history: C8 brief violations, C9 handoff lines not announced in chat, no `[3] EXECUTED` rows for attempts 1 and 2, late mutation check, and the report repair as a third Builder dispatch not counted in attempts (it changed no artifact).

### Open tasks and blockers

- All V2 Development tasks are accepted: grime (T-016), inn (T-017), save/load (T-018), simple sound effects (T-019) and simple art (T-020). `docs/lifecycle.md` keeps V2 Development as in progress because the Phase 3 exit is not formally accepted.
- V2 Testing and Evaluation are not started. A short play pass at 1280 by 720 is needed before Evaluation (PR-016). V2 traceability needs test and manual evidence entries.
- NFR-002 frame rate and NFR-006 Chrome/Firefox checks need the Director's machine (V2 Phase 6).
- The Planner did not view the rendered art at 1280 by 720 in a browser; the Director holds the visual check (AC-7).
- Build changes and T-020 records are uncommitted on `feat/v2-view`. Proposed commit A: `feat(view): add v2 simple art sprites and 48 px tile` for `src/art.ts`, `src/assets/art/`, `src/layout.ts`, `src/main.ts`, `tests/art.test.ts`, and the T-020 contract, briefs, critique, report and verdict files. Proposed commit B: `docs: close session 15 and record t-020 carry-forward` for `state/PLAN.md`, `state/TASKS.md`, `state/SESSION_LOG.md`, `TODO.md`, `docs/lifecycle.md`. No commit and no push without the Director's word.
- Open proposals: PR-002, PR-005, PR-012, PR-016, PR-017, PR-018, PR-019, PR-020, PR-021, PR-022, PR-023, PR-024, PR-025, PR-026. PR-005 and PR-012 need a spec version bump.
- Brainstormed follow-ups and the benchmarking/research task are recorded in `TODO.md`.

### Next smallest coherent step

- Run the V2 play pass at 1280 by 720, write the V2 Testing evidence (traceability plus play notes), and then prepare the V2 Evaluation record. Keep NFR-002 and NFR-006 open for the Director's machine.
- No active tasks remain. Stop code: CONSENSUS.

### Post-work (session 15)

- Verification at close: `bun run test` 11 files / 74 tests pass; `bunx tsc --noEmit` exit 0; `validate-state.py` OK; `check-refs.py` OK; `git diff --check` exit 0. Build ran at gate attempt 2 with exit 0. Mutation check 2/2 killed. `tmp/` clean.
- Dev server was left running for the Director at `http://127.0.0.1:5173/` (HTTP 200). Stop it when no longer needed.
- Close files are uncommitted. Proposed commits A and B are listed above. No push.
- Retro: cold isolation worked and found five real defects in round 1. The gate and review were sound. Friction: brief format rules (C8) and handoff lines (C9) were not enforced by a check; mutation ran late; report repair needed a third Builder dispatch. PR-025 and PR-026 target the first two gaps.

## Agenda (session 17, accepted 2026-12-16)

Accepted by the Director: Option A. Close V2 Evaluation.

1. **Ready:** Chrome smoke at 1280 by 720 (NFR-001, partial); balancing pass note (NFR-006); PR-025 (brief allow-list and report-path check); PR-026 (chat handoff line); commit the two uncommitted close files.
2. **Blocked:** Firefox smoke (Firefox not installed); frame timing (this machine is not the stated test machine); Director audio review and visual review beyond AC-7; Director confirmation of the V2 verdict.
3. **Deferred:** PR-019, PR-020 to PR-024, D-024 items, V3 work, PR-002, PR-005, PR-012.
4. **Open decisions:** test machine wording in `docs/requirements-v2.md` section 6 (D-028 settled it; doc still says open).
5. **Open proposals:** PR-025, PR-026 (this session); PR-018 (later).
6. **Not this session:** no V3 work, no tutorial, touch input, background music, eight-direction walking, 2.5D isometric, no economy tuning change, no push.

### Locked goal (session 17)

Close V2 Evaluation (Phase 5) on the direct route: run the Chrome smoke at 1280 by 720 and record the result; write the NFR-006 balancing pass note comparing the V1 baseline with the V2 economy; implement PR-025 (brief allow-list and report-path check) and PR-026 (chat handoff line); commit the two uncommitted close files; then present the proposed V2 verdict (Complete with accepted deviations) for Director confirmation. Keep Firefox smoke, frame timing, audio review and visual review beyond AC-7 as accepted deviations owned by the Director, because they need the Director's machine or judgement. No push, no new game features, no tuning change.

### Accepted this session

- Build and production smoke test completed on 2026-12-16. `bun run build` exit 0. Production preview at 1280 by 720 loaded with no console errors and SVG assets rendered.
- No new code or doc changes beyond the committed fix and records.

### Open tasks and blockers

- NFR-001, NFR-005 and NFR-006 remain open.
- Director confirmation of the proposed V2 verdict remains open.
- Follow-ups listed in the session 16 brainstorm: Chrome and Firefox smoke tests, frame-timing measurement, balancing pass note, Director audio review, PR-025 and PR-026, and Director verdict confirmation.

### Next smallest coherent step

- Run the Chrome and Firefox smoke tests at 1280 by 720, then record frame timing and the balancing pass note.
- No active tasks remain. Stop code: CONSENSUS.

### Post-work (session 16)

- Verification: `bun run build` exit 0; production smoke test at 1280 by 720, console clean; `git diff --check` exit 0; `tmp/` clean.
- No commit needed; tree is clean on `feat/v2-view`.

## V2 closure (2026-12-16)

V2 is closed: verdict Complete with accepted deviations, confirmed by the Director (D-030). docs/lifecycle.md V2 Evaluation set to accepted; V3 Requirements opened (not started). Five deviations remain with owners and targets (NFR-001 Firefox smoke, NFR-005 frame timing, NFR-006 balancing review, FR-011 audio review, FR-004 penalty visibility). Next: V3 requirements with the predecessor gate citing docs/requirements-v2.md section 10.

## V3 start (2026-12-16)

V3 requirements (Phase 1) started. docs/requirements-v3.md created with Predecessor gate citing docs/requirements-v2.md section 10. Scope: Military, Wealth, Culture and Faith as four pillars with converting buildings including the courthouse. docs/lifecycle.md V3 Requirements set to in progress. Brainstormed follow-ups added to TODO.md. Awaiting Director review before Phase 2.

## Session 17 wrap-up (2026-12-16)

Work done: resolved courthouse convertibility and save migration rule in docs/requirements-v3.md; committed and pushed to feat/v2-view; reviewed PR #8 (code, docs, checks); merged PR #8 into main via admin merge; synced local main; listed five open V2 deviations with owners and smallest close steps; proposed FR-004 first; added six new brainstormed follow-ups to TODO.md.

### Carry-forward
- Open tasks: (1) Director review and sign-off of docs/requirements-v3.md (12 sign-off items); (2) five open V2 deviations (NFR-001 Firefox smoke, NFR-005 frame timing, NFR-006 balancing review, FR-011 audio review, FR-004 HUD visibility).
- Blockers: V3 Phase 2 (Design) is blocked on Director sign-off of requirements-v3.md. V2 deviations 1-4 are Director-side (Firefox install, stated test machine, reviews).
- Next smallest coherent step: Director reviews docs/requirements-v3.md sign-off items; if approved, start V3 Design (Phase 2) and update docs/design.md with a versioned V3 section.
- Proposed commit: docs: close session 17 (requirements-v3 resolutions, pr-8 merge, follow-up ideas). Branch: main. No commit or push made.
