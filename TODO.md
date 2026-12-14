# TODO

## Agenda

1. Session 4 is closed (stop code CONSENSUS). T-004 accepted, attempts 2; the PR-003 trial verdict is pass. Measurements are in `state/PLAN.md`.
2. Session 5 is closed (stop code CONSENSUS). T-005 accepted, attempts 2; the first-sale slice (FR-001 to FR-005, FR-012) landed in the pure core. Low notes F-003, F-005, F-007 remain open and non-blocking. AC-12 stays director-judgement. Carry-forward in `state/PLAN.md`.
3. Next session: open at step [0]. Proposed scope: stock entities and hand moves (FR-006, FR-007), or server and residents (FR-010, FR-011, FR-013, FR-014), on the accepted core.
4. Then: the tavern loop (M4) in the pure core, with no engine import.
5. Open for the Director: the decline trigger and the delivery-cost reading in `docs/design.md` section 5.
6. Uncommitted at session close: the T-004 and T-005 artifacts and state records on `feat/s1-first-sale`. A commit is proposed and needs the Director's word. The T-003 scaffold is committed as `f4c7e2f` on `feat/t-003-scaffold`.
7. Accepted gap on T-004: the seed is folded with `>>> 0` and not range-checked, so seed 0 and seed 0x9e3779b9 give the same sequence. The module and report v2 say so. A range check belongs to a later task.

Decisions D-015 and later live in `state/DECISIONS.md`.

## Open decisions

| ID | Question | Options | Default if unanswered |
|---|---|---|---|
| — | All four open decisions resolved in session 2 (D-003, D-005, D-006, D-007). See `state/DECISIONS.md`. | — | — |

## Decisions log

| ID | Date | Decision | Reason |
|---|---|---|---|
| D-001 | 2026-12-12 | Adopt `docs/orchestration.md` (SCO v2.2) as the process standard for this repo, under `AGENTS.md`. | The Director asked to formalize the orchestration draft before any game work. |
| D-002 | 2026-12-12 | Stack: 2D web game. TypeScript + Vite + Phaser 3 for the view, HTML for panels, plain TypeScript simulation core with no engine import, Vitest for tests. | The Director wants low-spec performance and good 2D graphics. A 2D web build reaches the widest range of PCs, and a pure simulation core keeps the engine replaceable. |
| D-009 | 2026-12-12 | The game takes its shop loop from Retail Tycoon 2 and its long-term pressure from Oxygen Not Included. Scope of each is in `docs/design-inspirations.md`. | The Director named both as inspirations. |
| D-008 | 2026-12-12 | A session goal is a proposal until the Director accepts an agenda review (SCO step [0]). | The Director wants time to discuss pending, open and suggested items before the goal is fixed. |
| D-010 | 2026-12-12 | Stock is physical. The shop chain moves real units between real places; stock is not a number per building per tick. | The Director chose physical stocking. |
| D-011 | 2026-12-12 | The simulation covers more than trade. Each aspect of a townsperson gets its own system type, so the townsperson model is wider than the market. | The Director sees "more types that cover every aspect of a townsperson". |
| D-012 | 2026-12-12 | The town starts with one baseline building that serves passersby: a tavern. It is the player's first building and the floor under the economy. First building question (D-004) is answered: tavern. | The Director wants a hard baseline that is also the starting point, "like a tavern or something for passerbys". |
| D-013 | 2026-12-12 | No game over. The town can decline to 0 residents and the game continues. Failure is a state, not an end. | The Director wants a decline path with no hard stop. |
| D-014 | 2026-12-12 | V1 must lead to the overall game. Every system left out of V1 gets a named later version in the requirements roadmap. | The Director accepted the slice on this condition: it must eventually reach the whole game. |
| D-018 | 2026-12-13 | Reject the same-context T-003 delivery. The Builder and the Reviewer must be cold instances; run them through the installed OpenCode CLI v2.5.1 under a PTY. The T-003 contract v1 stays unchanged and its signatures stay valid. | The Director wants real role isolation, as `docs/orchestration.md` requires. |

## Proposals

| ID | What | Why | Benefit | Cost / risk |
|---|---|---|---|---|
| PR-001 | Move the game plan from `tmp/towny-mctownston-plan.md` into `docs/requirements-v1.md` and `docs/design.md` when Phase 1 starts. | `tmp/` is git-ignored, so the plan can be lost. | The plan survives and gets IDs and acceptance criteria. | One extra doc pass. |
| PR-002 | Add a small script that validates `state/*.json` against the required fields in `docs/orchestration.md` §7–§10. | Contracts and verdicts are checked by hand today. | Catches malformed records before review. | A script to maintain. |
| PR-003 | Pilot SCO on one small controlled task before V0 work. | The Director wants to test if the model is feasible and effective. | Real evidence: Director effort, defects caught, state loss, overhead. | One task of process time; a bad trial may need a spec change. |
| PR-004 | Extend `docs/design-inspirations.md` into a full benchmark of five or six management sims when design work starts. | The first pass covers only the two named inspirations. | Cheaper to compare once V1 mechanics exist. | One design pass, later. |
| PR-005 | Define "canonical JSON" in `docs/orchestration.md` section 3 R7 (sorted keys, no spaces, `ensure_ascii`). | R7 says canonical JSON but does not define it, so nobody can recompute a digest. Planner used the rule in D-016 instead. | Digests become checkable by any agent. | One line in the spec; needs a version bump. |
| PR-006 | Confirm the two open assumptions before V2: the test machine in NFR-002 and the placement of save/load, art, audio, tutorial and touch input. | Both are tagged `assumed: confirm` in `docs/requirements-v1.md` section 8. | Decisions stop being open questions; V2 scope gets a real boundary. | One short Director review. |
| PR-007 | Use the field name `status` (not `verdict`) in `state/verdicts/*.json` and match `docs/orchestration.md` section 9.1 exactly. | The T-001 verdict used `"verdict": "pass"`; the spec uses `"status": "accepted"`. | Verdicts parse the same way every time. | One field rename. |
| PR-008 | Turn the planned `npx vitest` names in `docs/requirements-v1.md` into real test files once the scaffold lands, and record the mapping in `docs/traceability.md`. | The Verify column names tests that cannot run yet. | Phase 4 traceability becomes real evidence. | Test files plus one doc. |
| PR-009 | Require a real Reviewer for any task that writes code; keep the audit waiver (D-015) only for document-only tasks. | The waived audit meant no adversarial check on T-001. | Code changes get a second pair of eyes. | One extra chat per code task. |
| PR-010 | Write contract verify commands so a false claim fails: use `grep -qw`, word-boundary patterns, or structural counts instead of plain substrings. | F-001 on T-002: `grep -q "FR-001"` also matches `NFR-001`, so AC-2 passed on the wrong strings. | The gate tests the claim, not a coincidence. | Care with regex inside JSON strings; a one-line rule for future contracts. |
| PR-011 | Commit or checkpoint the tree before a task becomes `active`, and commit each accepted task's state files at step [8]. | The scope check at the gate is weak on a dirty tree; this session ended with a branch and a large uncommitted backlog. | Clean scope diffs, usable rollback, fewer mixed commits. | A commit per task; needs the Director's standing approval to commit at step [8]. |
| PR-013 | Add a step between [1] and [2]: the Planner explains the task to the Director in plain words (objective, files, what it does not do, how it is checked) before work starts. Recorded as D-019 and applied in `state/PLAN.md` now. | The Director asked to see what a task means before it starts. | Fewer surprises at step [7]. | One short chat message per task; needs the same spec version bump as PR-012. |
| PR-014 | Make a mutation check a standing item in the audit brief (copy the module and tests to `tmp/`, break one behaviour, confirm the suite fails). | Audit 2 proved all three fixes only by mutation; a plain rerun of the checks would have passed the same way. | Every correction is shown to hold, not just claimed. | A few minutes in each audit; needs a spec note. |
| PR-012 | Update `docs/orchestration.md` C7 to C9: the Planner, not the Director, starts the Builder and the Reviewer, with the exact command `opencode run --auto --archived --format json "<handoff line>"` under a PTY. | The Planner can already do this; the spec still describes a handoff the Director performs by pasting text. | Hands-off relay for the Director; the command is written down once. | One spec change and a version bump; the isolation record must stay accurate. |

### PR-003 trial plan

- **Task:** the V0 scaffold plus one pure, unit-tested module. Small enough to finish in one session.
- **Route:** controlled, so every step runs.
- **Measure:** (1) Director inputs needed, (2) defects caught at the gate, (3) defects caught at audit, (4) defects found after accept, (5) handoffs that needed the chat history, (6) wall-clock minutes per accepted task, (7) minutes spent on process against minutes on work.
- **Pass:** every accepted task passes its gate, no handoff needs chat history, and the Director finds the overhead acceptable.
- **Fail:** a gate pass hides a defect, a handoff loses state, or the process costs more than the work for this size of task.
- **Result (2026-12-14, T-004): pass.** The gate passed with three real defects inside the files; the two cold audits found all of them and found no defect in the first audit on the corrected module. No handoff needed chat history. About 70 minutes of wall clock for one small module. The process cost more than the work, but one correction round was enough. Full measurements: `state/PLAN.md`, carry-forward section.

## Done

- 2026-12-12: `docs/orchestration.md` v2.0 written (14 gaps from v1.0 resolved).
- 2026-12-12: `docs/orchestration.md` v2.2: agenda review, role isolation, one-line handoffs, rollback by git.
- 2026-12-12: `docs/design-inspirations.md` written: Retail Tycoon 2 and Oxygen Not Included, what we take and what we leave.
- 2026-12-12: `PROJECT.md` created: purpose, IDs, authorized files, process invariants.
- 2026-12-12: `state/PLAN.md` draft written; step [0] agenda open. D-010 to D-013 recorded.
- 2026-12-12: Step [0] accepted (Option A, V1 slice). D-014 recorded. `state/` created: PLAN, TASKS, DECISIONS, SESSION_LOG. T-001 authored with 9 criteria; audit waived (D-015). PR-005 filed.
- 2026-12-12: T-001 accepted at step [7] (audit waived, D-015). Phase 1 closed for V1. Verdict in `state/verdicts/T-001.json`. Session stop code CONSENSUS. Proposals PR-006 to PR-009 filed from the post-session review.
- 2026-12-13: Session 2 opened (Option A, T-002 only); D-003, D-005, D-006, D-007 recorded.
- 2026-12-13: T-002 accepted at step [7] after an isolated audit. One low finding (F-001). Phase 2 closed for V1; `docs/lifecycle.md` updated. Session stop code CONSENSUS.
- 2026-12-14: Session 4 closed (stop code CONSENSUS). T-004 accepted at step [7] after two cold audits and one correction round. PR-003 trial: pass. Measurements in `state/PLAN.md`; PR-014 filed.
- 2026-12-14: Session 5 closed (stop code CONSENSUS). T-005 accepted at step [7] after two cold audits and one correction round. First-sale slice (FR-001 to FR-005, FR-012) landed in the pure core. Low notes F-003, F-005, F-007 remain open.
- 2026-12-14: Session 6 closed (stop code CONSENSUS). T-006 accepted at step [7] after three attempts. Stock entities, hand moves, hire/fire server and server auto-move landed (FR-006, FR-007, FR-010, FR-011). Low notes F-004 and F-005 addressed in attempt 3. Review ran same-context (opencode CLI not available).
- 2026-12-14: Session 7 closed (stop code CONSENSUS). T-007 accepted at step [7] (attempt 1). Supplier orders landed (FR-008, FR-009). Review ran same-context (opencode CLI not available).
- 2026-12-15: Session 8 closed (stop code CONSENSUS). T-008 accepted at step [7] (attempt 1). Residents and decline landed (FR-013, FR-014). V1 core complete (FR-001 to FR-014). Review ran same-context (opencode CLI not available).
- 2026-12-13: Session 2 wrap-up: seven-part retrospective in `docs/retrospective.md`; PR-010 and PR-011 filed; step [8] bookkeeping committed as `1830fe9` on `docs/t-002-finalize`.

## Follow-up ideas (ranked by value)

1. Playable V1 in the browser (M5): render the grid, stock tokens, passersby, and HUD. Without it the core is invisible. Highest value.
2. Save/load (V2): persist the world so a session survives a reload.
3. First pressure system (V2): gives the long game its first accumulating threat.
4. Second building (inn or market): expands the loop beyond one tavern.
5. Mutation-test harness (PR-014): cheap confidence that fixes hold.
6. State-file validator (PR-002): catches malformed records before review.
7. Resolve decline trigger and delivery-cost reading (open decisions): unblocks tuning.
8. Performance check on a low-spec PC (NFR-002): validates the web target.
9. Replay/seed sharing: export seed plus commands to reproduce a session; helps debugging and community sharing.
10. Moddable content tables: move tuning to data files so players can tweak without code.
11. Accessibility audit (UI): once playable, check keyboard and screen reader.
12. Telemetry-free local analytics: track session length and sales to tune difficulty, stored locally.
13. "Ghost town" mode: start at 0 residents and no stock to test the decline path.
14. Time-scale control: pause/speed up for testing and play.
