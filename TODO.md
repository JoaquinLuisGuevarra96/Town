# TODO

## Agenda

0. **Start of every session:** prepare today's agenda before any other work (Director instruction, 2026-12-14). Read `AGENTS.md` (§12 pre-work), this file, `PROJECT.md`, `docs/orchestration.md` §6.1 step [0] and §13, `state/PLAN.md`, `state/TASKS.md`, `state/DECISIONS.md`, and `state/SESSION_LOG.md`. Then draft the step [0] agenda: ready, blocked and deferred tasks; open decisions; open proposals; two or three scope options with a recommendation; and what the session will NOT do. The goal locks only when the Director accepts it (D-008). Saved as a standing note in the agent skills, so it applies in future chats too.
1. **Session 10 is closed** (stop code CONSENSUS, D-026). V1 is closed: verdict **Complete with accepted deviations** (`docs/requirements-v1.md` section 11), confirmed by the Director on 2026-12-14 after playing the fixed build. T-009 (playable view), T-010 (NFR-004 guard) and T-011 (view fixes from the play pass) are accepted on the direct route.
2. **The Director played the build on 2026-12-14** and gave the notes now recorded in `docs/requirements-v1.md` section 11.4: placement needs a preview, wealth stalled at 47, walk should be eight-directional with pathfinding, and the look could be 2.5D isometric like Don't Starve Together. T-011 fixed the two view defects (the key help was drawn below the canvas, so the server step was invisible; placement had no preview). The Director then said the build looks good. Note 5 (the server is too expensive) was retracted on 2026-12-14: the current cost has the right balance of difficulty and convenience. No tuning change. The measurement is kept in `docs/requirements-v1.md` section 11.4 note 4 as the V2 baseline, and PR-015 is withdrawn. The Director confirmed the V1 verdict on 2026-12-14: **Complete with accepted deviations**. Nothing is owed by the Director for V1.
3. NFR-002 (frame rate on the stated machine) and NFR-006 (Chrome and Firefox) stay open for Phase 6. Both need the Director's machine.
4. V2 requirements accepted (T-013, `docs/requirements-v2.md`). Next: V2 design (Phase 2). Open scope questions settle in design: test machine, save storage, art provenance, grime and inn rules, and the open D-024 items.
5. Open for the Director: PR-006 boundary is resolved (D-027: save/load, simple art and simple sound effects in V2; tutorial and touch input later; V2 desktop-only; pressure grime; second building inn). The NFR-002 test machine question and the other design open questions in `docs/design.md` section 12.3 stay open.
6. **Uncommitted at session close.** Three commits are proposed on `feat/s1-first-sale`, and only the Director's word starts them:
   - A. `test(guard): add the nfr-004 storage and save-control check` - `tests/core-guard.test.ts` with `state/contracts/T-010.json`, `state/reports/T-010.json`, `state/verdicts/T-010.json`.
   - B. `fix(view): keep the key help on screen and preview placement` - `src/main.ts` with `state/contracts/T-011.json`, `state/reports/T-011.json`, `state/verdicts/T-011.json`.
   - C. `docs: record v1 testing, evaluation and session 10 close` - `docs/`, `TODO.md`, `PROJECT.md`, `README.md`, `state/PLAN.md`, `state/TASKS.md`, `state/DECISIONS.md`, `state/SESSION_LOG.md`, and the T-009 records.

   The branch rule in `AGENTS.md` section 5 prefers one branch per purpose. This session works on one branch, as sessions 5 to 9 did; PR-011 covers the rule and the commit habit.
   - D. `refactor(view): simplify the preview and the next-step prompt` - `src/main.ts` with the T-012 records.

   All four are made; the tree is clean at close. Commit E carries this file, the session log and the retrospective, because the tree must end clean.
7. Accepted gap on T-004: the seed is folded with `>>> 0` and not range-checked, so seed 0 and seed 0x9e3779b9 give the same sequence. The module and report v2 say so. A range check belongs to a later task.

Decisions D-015 and later live in `state/DECISIONS.md`.

## Open decisions

| ID | Question | Options | Default if unanswered |
|---|---|---|---|
| — | All four open decisions resolved in session 2 (D-003, D-005, D-006, D-007). See `state/DECISIONS.md`. | — | — |
| — | The decline trigger and the delivery-cost reading are resolved (D-022). See `docs/design.md` section 12.2. | — | — |
| — | PR-006 boundary resolved in D-027 (2026-12-15): save/load, simple art and simple sound effects in V2; tutorial and touch input in later versions; V2 stays desktop-only; pressure grime; second building inn. The NFR-002 test machine question stays open. | — | — |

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
| PR-015 | **Withdrawn 2026-12-14 by the Director.** Raise the starting wealth from 40 to 60 (one constant, `START_WEALTH` in `src/core/world.ts`), so the first server can survive to its first sale. Kept for the measurement only. | The Director's play note: the server is too expensive to keep. Measured on seed 1 with a tavern at (5,5) and 3 ale per order: with 40 the server quits at tick 7, before the first sale at tick 13, and the world freezes at 3 wealth with 3 sales. With 60 the same run gives 12 sales by tick 50 and 110 by tick 300, and wealth 163 at tick 300. | Fixes the early game with one constant and no new rule. | Changes one test expectation if a test pins 40; needs the Director's word because it is tuning. |
| PR-016 | Move the play pass into the Phase 4 exit, and make it a short checked step: start the dev server, play one loop, write the notes before Evaluation. | In session 10 the gate, the guards and the traceability were all green while the game could not be played past one sale. Only the Director's play found it. | One defect class is caught a phase earlier, with a 5 minute check. | One short play per version; needs a note in the spec and the lifecycle. |
| PR-017 | Move the view layout numbers (canvas height, panel positions) into a small Phaser-free module, and add a test that every text block ends above the canvas edge. | The T-011 defect was arithmetic: text drawn at y=560 on a 408 pixel canvas. No test could see it. | A layout regression fails the suite instead of the play pass. | One small module and a test; the scene imports it. |
| PR-012 | Update `docs/orchestration.md` C7 to C9: the Planner, not the Director, starts the Builder and the Reviewer, with the exact command `opencode run --auto --archived --format json "<handoff line>"` under a PTY. | The Planner can already do this; the spec still describes a handoff the Director performs by pasting text. | Hands-off relay for the Director; the command is written down once. | One spec change and a version bump; the isolation record must stay accurate. |
| PR-018 | Add a document check for cross-references and cited IDs: every "section N" pointer resolves to the right section, and every cited FR/NFR ID exists in the current version table. | The T-013 gate passed while the prose had wrong section references and a dangling NFR-006 ID; three cold reviews were needed to find them. | Wrong links fail a check instead of a review round. | One small script and contract rule; must allow V1 IDs cited as predecessor context. |
| PR-019 | Extend grime to multiple sources (dirty passerbys, residents, livestock, pets, resource processing like smelting, bartering, services) and add two cleaning tiers: water removes grime down to a threshold, soap removes it completely. | The Director wants grime to reflect realistic, scientific, and factual causes and cleaning methods, not a single abstract counter. | Makes the pressure system richer and more believable; supports the realism goal. | Larger state model, more tuning, new commands and tests; may need a data table for grime sources. |
| PR-020 | Add a settings screen or menu (sound volume, mute, key help, new game or restart). Requested by the Director 2026-12-15. | Players need one place to change sound and session options, not only a mute key. | Clear control of sound and session options. | One small menu screen and state handling; needs UI design and tests. |
| PR-021 | Add background music. Requested by the Director 2026-12-15. Note: D-027 deferred background music to a later version. | Music adds atmosphere to the town. | A fuller presentation and mood. | Audio asset provenance, file size, looping and volume control; one or more self-made or licensed tracks. |
| PR-022 | Use one unified UI model with a distinct view per simulation, business or building (tavern, inn, later buildings), and make the GUI clearer, more intuitive and more user-friendly. Requested by the Director 2026-12-15. | Each building is a different simulation, but shared structure keeps the game easy to learn. | Players read each building quickly and the interface feels consistent. | Medium to high: UI layout module, building panel design, tests and a Director visual review. |
| PR-023 | Add a title screen (game title, start or continue, new game, settings entry). Requested by the Director 2026-12-15. | The game opens straight into play today, so there is no front door or session start choice. | A clear start point and a place for settings and save choices. | One new scene, flow state and tests. |
| PR-024 | Finalize the game name and description. The working name is "Towny McTownston"; PROJECT.md calls it a medieval town management game. Requested by the Director 2026-12-15. | The current name is a working title, and the public description is unfinished. | The name and text become stable for the title screen, docs and any release. | One Director decision, then one docs pass across README.md, PROJECT.md, index.html and UI text. |
| PR-025 | Add a check that every brief in `state/contracts/` starts with an `Allow-list:` line and ends with its exact report path. Run the check before any cold instance starts and in `validate-state`. | Rule C8 requires this, but the T-020 review briefs and the report-repair brief broke it; only a hand check found it. | A bad brief fails a check before a cold instance reads it. | A small script change; the check must match the report path at the end of the final line, not one fixed sentence. |
| PR-026 | Require the Planner to post the handoff line in chat before every cold instance starts: builder, reviewer, correction and report-repair runs. | Rule C9 asks for this, but the correction, report-repair and review instances in session 15 started without a handoff line in chat. | The Director sees every cold start and can copy the line. | One short chat line per cold instance; one checklist line and a spec note for C9. |

Status 2026-12-14 (session 10, V1 evaluation section 11.7): PR-008 **done** (`docs/traceability.md`); PR-014 **done** (`scripts/mutation-check.sh`, adopted as a standing audit step); PR-002 **adopted in V2** (this session found stale `PLAN.md`, `TODO.md` and `lifecycle.md` text); PR-006 **open and blocking the V2 boundary**; PR-005 and PR-012 deferred to the next spec version. Status 2026-12-15: PR-006 boundary resolved in D-027; the NFR-002 test machine question stays open. Session 14 (2026-12-15): PR-020 to PR-024 filed by Director request; PR-021 background music overlaps the D-027 deferral note. Status 2026-12-16 (session 17): PR-025 **done** (`scripts/check_briefs.py` plus `validate-state` integration; strict mode for pre-cold-instance use, lenient on legacy briefs); PR-026 **adopted in practice** (handoff line posted in chat for every cold instance; the spec note for C9 is deferred to the next `docs/orchestration.md` version bump together with PR-005 and PR-012).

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
- 2026-12-14: Session 10 opened (Option A, D-023). State and docs drift fixed; D-022 records the two resolved design assumptions.
- 2026-12-14: T-009 accepted (direct route, attempts 1): the playable view layer is now inside the process, with a full gate rerun.
- 2026-12-14: T-010 accepted (direct route, attempts 1): the missing NFR-004 guard test added, with a mutation probe to prove it bites.
- 2026-12-14: Phase 4 record written in `docs/traceability.md`; Phase 5 evaluation written in `docs/requirements-v1.md` section 11; `docs/lifecycle.md` updated. V1 verdict proposed, waiting for the Director.
- 2026-12-14: Commits made on `feat/s1-first-sale`: `82a0796` (NFR-004 guard), `6284ad2` (view fixes), `d99d156` (V1 testing and evaluation), `e4d5874` (T-012 refactor), and `c4e8335` (session 10 post-work). No push.
- 2026-12-14: V1 closed. The Director confirmed the verdict **Complete with accepted deviations** (D-026). Phase 5 closed with seven recorded deviations; `docs/lifecycle.md` shows V1 accepted through Evaluation and Monitoring, with Deployment accepted as a local build. Session 10 closed with stop code CONSENSUS. Three commits proposed, none made.
- 2026-12-14: The Director retracted the server-cost note. The V1 economy stays as it is; PR-015 withdrawn. Measurement kept as the V2 baseline.
- 2026-12-14: M5 play pass done by the Director. Notes recorded in `docs/requirements-v1.md` section 11.4 and D-024. T-011 accepted: key help moved inside the canvas, placement now shows a green or red footprint, and the HUD names the next action. The fixed screen is unchecked by the Planner.
- 2026-12-15: Session 11 closed (stop code CONSENSUS). T-013 accepted: `docs/requirements-v2.md` written with the V1 predecessor gate, 12 FR and 5 NFR, and traceability seeds. D-027 records the PR-006 boundary and choices: grime, inn, save/load, simple art, simple sound effects; tutorial, touch input and background music later; V2 desktop-only.

## Follow-up ideas (ranked by value)

1. Playable V1 in the browser (M5): done (T-009), and the play-pass fixes are in (T-011).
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
15. Eight-direction walking with basic pathfinding for passersby (Director note, D-024). The tile walk today is four-directional. V2.
16. 2.5D isometric presentation, in the manner of Don't Starve Together (`docs/design-inspirations.md` section 7, D-024). Changes the view only; the core already works in grid tiles. V2 at the earliest, after PR-006.

## V2 next steps (ranked by value)

1. V2 Design (Phase 2) for grime and inn: settle accumulation, reduction, threshold, penalty, inn service, and shared economy. Unblocks all later V2 work.
2. Confirm the NFR-002 test machine before performance claims are locked.
3. Settle D-024 scope: eight-direction walking/pathfinding and 2.5D isometric are V2 scope or V2 backlog.
4. Define the save schema, version, and invalid-load rejection rules before save/load code.
5. Set an art and sound provenance rule: which assets are self-made or licensed, and where provenance is recorded.
6. Add the requirements reference check (PR-018) for section links and cited requirement IDs.
7. Write the V2 traceability matrix early, with a test or manual evidence note for each FR and NFR.
8. Put grime and inn rules in data tables so the balancing pass can use the V1 baseline.
9. Build a small V2 walking skeleton: tavern, grime, inn, and save/load together.
10. Define a V2 play-pass checklist for art, sound, desktop, and grime visibility before acceptance.

- 2026-12-15: T-014 accepted (direct route). `docs/requirements-v2.md` wording and balancing-pass traceability fixed; accepted T-013 records unchanged. Gate passed 3/3. Next: V2 Design (Phase 2).

## Brainstormed follow-ups (2026-12-15)

1. Bind the `clean` command to a key in the UI. Done (session 13, key C).
2. Confirm before overwrite and before load. Done (session 13).
3. Add clickable save/load buttons. Done (session 13).
4. Auto-save on key events. Save after tavern placement, inn placement, and every N ticks. Prevents data loss from crashes or closing the tab. Medium-high value, medium cost.
5. Toast notification for save/load feedback. Done (session 13, single channel).
6. Simple art (sprites). V2 scope includes "simple art." The game uses colored rectangles. Replacing them with sprites would improve visual appeal. Medium value, medium cost.
7. Simple sound effects. Done (session 14, T-019): six synthesized cues, key M mute, HUD mute label. Background music is proposed in PR-021.
8. Stricter load validation. Done (session 13: phase and grid checked).
9. Inn visitor reward visibility. The inn adds wealth on completed visits, but the player sees only the wealth number change. A small visual cue would make the reward feel earned. Low-medium value, low cost.
10. Save slot system. One save slot limits experimentation. Multiple slots let players try different strategies. Medium value, medium cost.
11. Export and import save data. Let players copy the save JSON to the clipboard or download it as a file. Useful for backup and sharing. Low-medium value, medium cost.
12. Save data migration for V3. When the world shape changes in V3, old V2 saves need migration. A version-aware loader with migration hooks would handle this. Low value now, high value later.
13. Tutorial. Deferred in V2 scope. A short guided first run would help new players. Low-medium value, medium cost.
14. Touch input. Deferred in V2 scope. Needed for mobile or tablet play. Low-medium value, high cost.
15. Multi-source grime (PR-019). Already proposed. Dirty passerbys, residents, livestock, pets, and processing would make grime meaningful. Medium value, high cost.
16. Background music. Deferred in V2 scope. Adds atmosphere. Low value, medium cost. Proposed as PR-021.

## Research task

- Benchmark and research existing town management sims, medieval life, culture, science, and arts. Study comparable products for mechanics, presentation, and tone. Record findings in a benchmark document for future design decisions.

- 2026-12-15: Session 13 closed (stop code CONSENSUS). T-016 grime, T-017 inn and T-018 save/load accepted. View has clean key, confirm dialogs, clickable Save/Load buttons and toast-only feedback. Seven commits on `feat/v2-view`, no push. V2 Development in progress; simple art and simple sound effects remain.
- 2026-12-15: Session 14 closed (stop code CONSENSUS). T-019 simple sound effects and mute control accepted (controlled route). Six synthesized cues, key M toggle, HUD mute label. Commit `5bab04c` on `feat/v2-view`, no push. PR-020 to PR-024 filed by Director request. V2 Development in progress; simple art and V2 Testing remain.
- 2026-12-16: Session 15 closed (stop code CONSENSUS). T-020 V2 simple art accepted (controlled route, attempts 2). Nine self-made ASCII SVG files, `src/art.ts`, 48 px tile and 576 x 706 canvas, sprite rendering, 11 files / 74 tests pass, build exit 0. Cold review round 2 had no findings; verdict `state/verdicts/T-020.v2.json` accepted. All V2 Development tasks are accepted; V2 Testing and play pass remain. PR-025 (brief allow-list and report-path check) and PR-026 (chat handoff line for every cold instance) filed from the process review. Commit `8b4a9ec` only; build and close files are uncommitted on `feat/v2-view`, no push. Proposed commits: `feat(view): add v2 simple art sprites and 48 px tile`, then `docs: close session 15 and record t-020 carry-forward`.
- 2026-12-16: V2 play pass and Testing evidence run at 1280 by 720. The browser smoke test found and fixed a Vite SVG asset-loading defect in `src/main.ts` (`?url` data URLs caused `InvalidCharacterError`; now uses `?raw` plus base64 data URLs). V2 traceability evidence is recorded in `docs/traceability.md`. The V2 Evaluation record is prepared in `docs/requirements-v2.md` section 10 with a proposed verdict of Complete with accepted deviations, pending Director confirmation. NFR-001, NFR-005 and NFR-006 remain open.


## Legacy briefs decision (PR-025, 2026-12-16)

Decision: accept the 21 legacy briefs in `state/contracts/` as legacy. Do not migrate them to the Allow-list-first format. Reasons: (1) PR-025's lenient mode already handles legacy briefs as warnings, and `scripts/validate-state.py` exits 0; (2) the legacy briefs are historical records and rewriting them risks changing their meaning; (3) the check still errors on any new bad brief (strict mode), which is the property that matters. The lenient warnings stay as a standing reminder. A future task may migrate them if the noise becomes a problem.


## Brainstormed follow-ups (2026-12-16)

Ranked by value. Not started. Added from the V1/V2 retrospective.

High value (before or during V3):
1. Automated browser smoke in CI (Playwright) - catches the asset-loading class of bug on every commit.
2. Golden-path replay test for the sim core - regression net for deterministic core.
3. Property-based tests on core invariants - stock conserved, wealth non-negative unless bankrupt.
4. Economy telemetry and balancing dashboard - makes NFR-006 measurable.
5. Save format versioning and migration - decide before V3 code.
6. Dev overlay (debug panel) - speeds up balancing and play passes.
7. Accessibility pass - keyboard-only, focus, colorblind-safe palette, screen-reader labels.
8. Director-mode / god mode for testing - add wealth, spawn grime, teleport stock.

Medium value:
9. First-five-minutes onboarding - skippable hint sequence (PR-020).
10. Frame-timing harness in CI - NFR-002 measurable.
11. Visual regression screenshots - catches art and layout regressions.
12. Mutation testing on the core - extend PR-014.
13. Data-driven content - items, buildings, recipes as JSON.
14. Town diary / event log - scrolling record of events.

Lower value (later or V4+):
15. Multi-save slots and export/import.
16. Daily challenge / seeded run.
17. PWA install.
18. Localization scaffold.
19. Branch hygiene automation.
20. Right-size the lifecycle for small tasks (Small fast path).

## Brainstormed follow-ups (session 17, 2026-12-16)

New ideas from the follow-up review. Ranked by value. Not started. Some overlap with earlier lists; only new items are listed.

1. Deterministic replay capture (seed plus input log) for bug reports - reproduce any session from a save; supports regression tests. High value, low cost.
2. Headless simulation harness - a CLI that runs N ticks on a fixed seed and dumps stats (sales, wealth, grime, residents). Makes tuning evidence-based. High value, medium cost.
3. Save migration round-trip test (V2 to V3) - loads a V2 save and checks the resulting V3 state. Verifies the fixed migration rule. High value, low cost.
4. Pillar conversion preview - before converting, show cost, cooldown, and the effect on town outcomes. V3 usability. Medium-high value, low cost.
5. Crash recovery to last good save - on an uncaught error, load the last autosave instead of a blank screen. Pairs with autosave. Medium value, low cost.
6. Screenshot export (photo mode) - export the town view as an image for sharing. Low-medium value, low cost.
