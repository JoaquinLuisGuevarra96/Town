# Retrospective: sessions 1, 2, 4 and 5

Session 1 covered T-001 (requirements). Session 2 covered T-002 (design). Session 4 covered T-004 (the PR-003 trial). Session 5 covered T-005 (the S1 first-sale slice). Session 3 (T-003, the scaffold) has no entry here yet; its record lives in `state/SESSION_LOG.md` and `state/TASKS.md`. The format follows the seven-part review the Director asked for: pros and cons, strengths and weaknesses, opportunities and gaps, lessons, and the next steps.

---

# Session 1 (T-001, requirements)

**Date:** 2026-12-12
**Task:** T-001, controlled route, audit waived (D-015)
**Result:** accepted at step [7]; session stop code CONSENSUS
**Artifact:** `docs/requirements-v1.md`, `docs/lifecycle.md`

## What worked

- The contract made the work checkable: 9 mechanical verify commands, re-run by the Architect at the gate.
- The one-line handoff (`Read state/contracts/T-001.brief.md and do that task only. Do not read other files.`) let a fresh chat do the work with no pasted context.
- The Director's condition (V1 must lead to the overall game) was captured once in `state/PLAN.md` and carried into the requirements roadmap table, so it lives in the artifact, not only in chat.
- The audit waiver (D-015) was recorded with a reason and the verdict shows `"audit": "none"`. The task stayed controlled.
- Scope held: no code, no install, no commit, and only the two artifact paths changed.

## What was weak or risky

- The verdict file used `"verdict": "pass"` where `docs/orchestration.md` section 9.1 uses `"status": "accepted"`. The meaning is clear, but the field name does not match the spec. Use `"status"` next time (PR-007).
- Two assumptions are still open and tagged `assumed: confirm`: the test machine in NFR-002, and where save/load, art, audio, tutorial and touch input land (PR-006).
- The Verify column in the FR table names `npx vitest` commands that cannot run yet, because no runtime is installed. Those are design-time test names, not runnable checks. Phase 1 only needed document checks, but the gap must close in Phase 3 (PR-008).
- The traceability table puts each ID in backticks, so the requirement-row regex does not count those rows. That is fine for AC-4, but it is a quirk; do not rely on it in the next contract.
- The session closed after one task with most of the budget unused. That is correct for Option A, but the process was not stress-tested on a multi-task run.

## Proposals filed

PR-006 to PR-009 in `TODO.md`. See that file for details.

## What I could not verify

- How the markdown renders (read as text). The tables look well-formed, but a rendered check needs a viewer.
- The Director's acceptance of the two open assumptions. They are tagged, not resolved.

## Post-session process (use this for every session close)

1. Re-run every verify command in the contract; do not trust the Executor's own output.
2. Check scope: only paths in `artifact_paths` changed.
3. Recompute the contract digest and compare it to both signatures.
4. Adjudicate every deviation and finding in writing.
5. Write `state/verdicts/T-###.json` with the audit mode (`isolated`, `same-context`, or `none`).
6. Ask the Director to accept (controlled route) or auto-accept (direct route).
7. On accept: set the task to `accepted` in `state/TASKS.md`, append entries to `state/SESSION_LOG.md`, write the carry-forward block in `state/PLAN.md`, and end with a stop code.
8. File proposals in `TODO.md` for anything noticed but not fixed.
9. Write a short retrospective (this file) and record the post-work note in `TODO.md`.
10. Brainstorm follow-ups for the next session and record them in the retrospective.
11. Prepare commits: stage intended files, propose messages, do not commit without an explicit request.
12. Remove any temporary files created during the session.

---

# Session 2 (T-002, design)

**Date:** 2026-12-13
**Task:** T-002, controlled route, audit required and isolated
**Result:** accepted at step [7] by the Director; session stop code CONSENSUS
**Artifact:** `docs/design.md` (998 lines, 50403 bytes, `sha256:7b19384f...ea04`)
**Contract:** v1, digest `sha256:f3d09691...6a30`, both signatures current

## 1. Pros: what went well

- The contract was specific. Six acceptance criteria each had a runnable `grep` or byte-count check, so the gate was mechanical and took one pass.
- The audit ran in an isolated context (`opencode-auditor-t002`, `fresh_context` true, `authored` empty). It produced a real adversarial finding, not a restatement of the gate.
- The one-line handoff still worked on the second task. The Executor and the Auditor both started from a brief with an allow-list and needed no chat history.
- The Architect can start the Executor and the Auditor itself, through a background terminal (`opencode run --auto --archived --format json "<prompt>"`). The Director did not have to open a chat and paste anything. Two runs (Executor, then Auditor) took one command each.
- The design doc kept the engine-free core (NFR-001) as a hard line while showing an early visible build (D-005). The two goals did not fight.
- Scope held again: only `docs/design.md` changed at step [4] to [6]. No code, no install, no commit during the task.
- Findings were adjudicated in one step, with no debate loop (N4). The single note-only finding closed in the same verdict.

## 2. Cons: what cost time or attention

- The audit brief was written by me as the Architect, for an Auditor that also runs as an opencode instance. That is one more hand-written file to keep in step with the contract.
- The gate command set has a weakness (F-001): `grep -q "FR-001"` also matches `NFR-001`. The gate passed on strings that were not proof of the claim. It was caught only at audit.
- The Executor needs a PTY. It hangs with no output when its stdout is piped, which cost a retry and made the run opaque until it finished.
- Driving opencode myself makes isolation weaker in one way: I write the brief, start the run, and then judge its output. `fresh_context` is true only inside the opencode session, not in my own head. The record must keep saying which instance ran and which context it had.
- Two Executor choices (the decline trigger and the delivery-cost reading) were recorded as assumptions in the design, not as questions to the Director. They arrived at step [7] as open items.
- The whole session left a large uncommitted backlog. The scope check at the gate ("only artifact paths changed") is weak when the baseline is a dirty tree.

## 3. Strengths of the process this run

- Two-source checks: the Executor's report and the Architect's own re-run. The gate was not self-reported (G1).
- Immutable records with digests. The design digest matched the report, the contract digest recomputed from canonical JSON, and every artifact could be traced from TASKS.md to the verdict.
- Clean separation of the design record from the process record: `docs/design.md` for the game, `state/` for the run.
- The Director's power stayed at direction and acceptance. No implementation detail went to step [7].

## 4. Weaknesses of the process this run

- Verify commands that are text greps test the presence of a string, not the quality of the claim. They scale badly to code.
- One task per session is safe but slow. The process still has not been tested with two active tasks at once.
- The design doc header still says "awaiting Director acceptance" after accept. The artifact and the state files can drift; nothing checks that they agree.
- Budgets were barely used: 1 iteration of 20. The attempt counter stays at 0 for both tasks, which makes the record look untested.
- No automated check runs over `state/*.json` (PR-002 is still open), so a malformed record would pass until a human reads it.

## 5. Opportunities: what this unlocks

- The design names a walking-skeleton path, so T-003 can be a small scaffold task and T-004 can test one pure module against real tests instead of greps.
- The PR-003 trial finally has a workable shape: scaffold plus one pure module, measured on defects caught and handoffs that needed history.
- The roadmap (V2 pressure, V3 four pillars, V4 townspeople) means every deferred system has a home. The Director's condition is met on paper and can be checked at V2.
- An auditor that finds real defects on a document task is evidence that PR-009 (audit all code tasks) is worth keeping.

## 6. Gaps: what is missing or unproven

- No runtime yet. Every `npx vitest` name in the requirements is still a plan, not a test (PR-008).
- The two design assumptions are unconfirmed: the decline trigger, and the delivery cost as total order spend.
- No renderer or performance evidence. NFR-002 (60 fps) has no measured baseline and no named machine.
- No state file validator (PR-002), so record correctness relies on review.
- No commit checkpoint before a task. This session ended with a branch `docs/t-002-finalize` and a large uncommitted backlog.
- The process has never run with two tasks in flight, so the artifact-path disjointness rule is untested.

## 7. Lessons learned

1. A verify command must fail when the claim is false. Grep for a whole word, or count a structure; do not grep for a substring.
2. Write assumptions as questions for the Director, not as silent notes in the artifact. They come back anyway, at the worst time.
3. Start a task from a committed tree. A clean baseline makes the scope check real and keeps the rollback path usable.
4. When a tool needs a PTY, say so in the brief or the process note. An opaque run costs more than a long brief.
5. Snapshots of one attempt are weak evidence. Keep the gate and the audit on different methods, so one blind spot does not cover both.
6. Small tasks still deserve the audit when the artifact is the plan for later code. The T-002 audit caught the one defect that both the Executor and I missed.
7. An agent that can start other agents changes the handoff. The Director's job is direction and acceptance, not relaying prompts. The Architect should run the Executor and the Auditor itself, and keep the brief and the allow-list as the real isolation boundary.
8. The command form matters, not only the command. opencode with a piped stdout hangs with no output; the same run under a PTY works. Record the working form next to the process step so the next session does not retry it.

## 8. Tooling lesson: the Architect commands opencode

- **What changed.** The handoff is no longer a file the Director pastes into a new chat. I start the run with the `process` tool: `opencode run --auto --archived --format json "<prompt>"`, where the prompt is the one-line handoff that points at `state/contracts/T-###.brief.md`.
- **Pros.** The Director does not relay messages. Executor and Auditor can run back to back, or in parallel on disjoint artifact paths. The brief still carries the allow-list, so a cold instance needs no history. The chat stays the place for direction, not for copying text.
- **Cons.** The same agent writes the brief and rules on the result. Nothing stops me from copying my own assumptions into the brief. The runs are slow and opaque until they finish, so I must wait and read the log. A failed run is easy to retry without noticing why it failed.
- **Strength it protects.** Instance separation is in the record: `auditor.agent`, `authored`, `fresh_context`. That record is the only evidence of independence, so it must be accurate.
- **Gap.** `docs/orchestration.md` still describes handoff as something the Director does (C7 to C9). It should name the exact command and say who starts which side.
- **Opportunity.** A scripted step can start the Auditor as soon as the gate passes, and refuse to write the verdict if the critique is missing. That is PR-002 with teeth.

## 9. Post-work note

- Verification: all 6 criteria re-run by me at step [4]; digests recomputed; scope checked; commit `1830fe9` on `docs/t-002-finalize` holds the step [8] bookkeeping.
- Not verified: markdown rendering of `docs/design.md`; the two open assumptions; any runtime behavior, since no code exists yet.
- Next: T-003 (scaffold) at step [1] on the next session, then T-004 (PR-003 trial).
- Proposals filed this session: PR-010, PR-011 (see `TODO.md`).

---

# Session 4 (T-004, PR-003 trial: seeded PRNG module)

**Date:** 2026-12-14
**Task:** T-004, controlled route, two cold audits
**Result:** accepted at step [7] by the Director after one correction round; session stop code CONSENSUS
**Artifacts:** `src/core/rng.ts` (`sha256:d3d29dfd...9345`), `tests/rng.test.ts` (`sha256:687c7b2a...afe0`)
**Contract:** v1, digest `sha256:522d4c26...17c3`, both signatures current, unchanged through the correction
**Commit:** `bec1168` on `feat/t-004-rng`

## 1. Pros: what went well

- The trial did its job. The gate passed 8 of 8 with three real defects still inside the delivered files, and the cold audit found all three.
- The correction round stayed inside the contract: same criteria, same two artifact paths, no re-plan. Attempt 2 was one cold run and it fixed all three defects.
- Mutation evidence is what settled the second audit. A 10-roll mutant failed the new bucket test, a +1 counter failed the golden test, and an independent xorshift32 implementation gave the same five values.
- Handoffs stayed one line each. Every cold instance read one brief and nothing else, and none needed chat history.
- The Architect's own re-run agreed with the Executor's report, hash for hash, both times.
- Scope stayed clean on a tree that already had state records: the delivery touched only the two artifact paths.

## 2. Cons: what cost time or attention

- The first delivery was weak where it mattered. `nextUint32(0)` was a fixed point, and two tests looked stronger than they were. A passing gate hid all of it.
- Two briefs and two audits for one 60-line module is heavy. Four cold runs in one session.
- The audit briefs had to restate the verdict and the earlier findings, because a cold instance may not read the chat. That work fell on me.
- The run is opaque while it lasts. Four polls with no output cannot tell a working run from a stuck one.
- Verdict v1 carried a stray field (`"admiral": "none"`) that no check noticed. A human eye caught it, not a validator.
- Record timing drifted: the task status stayed `active` through the first gate, and the log switched clocks at row 59.

## 3. Strengths of the process this run

- Two independent methods: the gate reruns the contract commands, the audit attacks the claims. The gate cannot pass a weak test; the audit did not.
- Immutable record trail: contract, two briefs, two critiques, two reports, two verdicts, each with a digest that recomputes.
- The audit is allowed to poke, but only under git-ignored `tmp/`, and both audits left no files behind.
- The Director's power stayed at direction and acceptance: six messages for the whole task.
- The correction loop is bounded by design. One round, no new criteria, and it was enough.

## 4. Weaknesses of the process this run

- The gate is a presence check on a code task. `grep -qF 'export function nextUint32'` proves a name exists, not that the function is right (F-004).
- The contract asked for a test "covering the range", and a 10-bucket test satisfied the letter of it. Criteria must name the strength they need.
- The state files are checked by hand. Report v1 and verdict v1 both had slips that a schema check would catch (PR-002).
- `state/TASKS.md` did not change at the gate in attempt 1, so the record showed `active` after the gate passed.
- The wall-clock numbers in the trial come from a log that changed clocks mid-session. They are usable but not exact.
- Session 3 (T-003) has no entry in this file. That is a gap in the record, not a fault of this session.

## 5. Opportunities: what this unlocks

- The core has its determinism base. The S1 first-sale slice (FR-001 to FR-005, FR-012) can now be tested with repeatable draws.
- The mutation check is cheap and it worked. Make it a standing audit item (PR-014) and every correction gets proof, not a claim.
- The trial gives a real number for the cost of quality: about 70 minutes for one small module, of which about 25 were agent runs.
- The two-defect pattern (a wrong edge case plus a weak test) will repeat in game rules. A rule module can follow this shape: invariant tests plus a golden vector.

## 6. Gaps: what is missing or unproven

- Seeds are folded and not range-checked. Seed 0 and seed 0x9e3779b9 give the same sequence. Accepted with a written note.
- The modulo bias of `nextPerMille` is about 2.3e-7 relative. Measured, negligible, not fixed.
- The dev-server test is timing-sensitive and flaked once under a concurrent vitest run.
- No schema validator for `state/*.json` (PR-002), and no automated link between a critique and a verdict.
- The process has still never run with two tasks in flight, so the disjoint-path rule is untested.
- No renderer or performance evidence yet. NFR-002 still has no machine and no baseline.

## 7. Lessons learned

1. A gate that only checks presence will pass a broken function. For code, the contract needs at least one check that fails on a wrong result.
2. Write the strength into the criterion. "Covers every bucket" let a 10-bucket test pass; "reaches all 1000 rolls" cannot.
3. A correction is the right answer to a weak delivery, not a re-plan. Keeping the criteria frozen made attempt 2 fast and comparable.
4. Prove a fix by breaking the thing it protects. A rerun of the same checks would have passed whether or not the fix worked.
5. Update the task status at the gate, not later. The record is the only evidence of where a task stood.
6. Keep one clock. The switch at row 59 cost an hour of clarity in the trial numbers.
7. State a gap in the module, not only in the report, when a future user will rely on the behaviour.

## 8. PR-003 trial result: pass

| Measure | Result |
|---|---|
| Director inputs | 6 messages |
| Defects caught at the gate | 0 (gate passed 8 of 8 with three real defects inside) |
| Defects caught at audit | 4 real: F-001, F-002, F-003, F-006; three blocked accept |
| Defects found after accept | 0 |
| Handoffs that needed chat history | 0 |
| Wall clock | about 70 minutes; about 25 in agent runs |
| Process against work | process cost more than the work on this task size |

The pass conditions were: every accepted task passes its gate, no handoff loses state, and the Director finds the overhead acceptable. The first two hold. The third is the Director's call to make at step [0] of the next session. The trial shows the audit earns its cost on code; it does not show that two audits per small task is the right default.

## 9. Post-work note

- Verification: all 8 contract commands re-run by me at both gates, each exit 0; full suite 14 tests in 4 files; both artifact hashes recomputed and matched report v2; scope checked twice; `git diff --staged --check` clean before commit.
- Not verified: the dev-server test under parallel load; markdown rendering of this file; the trial wall-clock figures to the minute, because the log changed clocks.
- Next: session 5 opens at step [0]. Proposed scope is the S1 first-sale slice, FR-001 to FR-005 and FR-012.
- Proposals filed this session: PR-014. Existing proposals with new evidence: PR-002, PR-009, PR-013.

---

# Session 5 (T-005, S1 first-sale slice)

**Date:** 2026-12-14
**Task:** T-005, controlled route, two cold audits and one correction
**Result:** accepted at step [7] by the Director; session stop code CONSENSUS
**Artifacts:** `src/core/world.ts` (first-sale pure core, no imports), `tests/first-sale.test.ts` (6 tests, FR-001 to FR-005 and FR-012)
**Contract:** v1, digest `sha256:b8f7cd12...a5ea`, both signatures current, unchanged through the correction
**Commit:** `e30f10c` on `feat/s1-first-sale`

## 1. Pros: what went well

- The cold route worked again. Two audits and one correction, and the correction stayed inside the contract (same criteria, same two paths).
- The audit caught a real defect the gate could not: the FR-003 assertion was tautological (`p.tile.y === roadRow || p.path.length > 0`). It passed on every run. Audit 1 found it; correction 2 fixed it; a mutation probe proved the fix.
- F-001 (digest mismatch) was adjudicated invalid by recomputing the canonical digest with `signatures` set to `[]`. The audit compared a raw file hash, which the convention does not prescribe. The rule in `docs/orchestration.md` section 7.3 S1 held.
- The module is pure: no imports, deterministic, ASCII. The NFR-001 and NFR-005 guards pass.
- Scope held: only `src/core/world.ts` and `tests/first-sale.test.ts` changed as artifacts; state records are separate.
- The Director's accept at step [7] came after a clean second audit (no blocking findings), as the process orders.

## 2. Cons: what cost time or attention

- The first FR-003 assertion looked like evidence but tested nothing. It passed whether or not a passerby spawned on the road. The gate cannot catch a weak test; only the audit did.
- The empty-shelf case is hand-constructed: browsing never consumes shelf stock, so the test sets stock to counter-only by hand. The test does not exercise a real transition to an empty shelf (F-003, low note).
- The corrected FR-003 assertion depends on the first path step being horizontal. A future change that moves vertically first would break it (F-005, low note).
- The report's `executor.instance_label` is "not-provided" (F-007, low note). The record is slightly less useful but the code result is unaffected.
- The contract column in `state/TASKS.md` was "-" for T-005 until finalization. It should have been filled when the contract was co-signed. Fixed at step [8].
- AC-12 (placement accepted by the Director) stays director-judgement. It was not mechanically checked.

## 3. Strengths of the process this run

- Two independent methods again: the gate reruns 11 commands; the audit attacks the claims. The gate passed; the audit found the weak test.
- The correction loop stayed bounded: one round, no new criteria, and it was enough. Verdict v2 is `accepted`.
- The mutation probe on the spawn row proved the corrected assertion holds. A plain rerun would have passed either way.
- Handoffs stayed one line each. Cold instances read one brief and nothing else.
- The digest convention (canonical JSON, `signatures` set to `[]`) was recomputed and matched both signatures. The invalid finding was resolved by the rule, not by opinion.

## 4. Weaknesses of the process this run

- A tautological assertion reached the gate and passed. Criteria must name the strength they need; "spawn on the road" was not enough to force a real check.
- The empty-shelf path is not exercised by a real transition. The test asserts absence of a sale on hand-built state.
- The report and verdict formats are still checked by hand (PR-002 open). F-007 is a small instance of that.
- The low notes (F-003, F-005, F-007) are real but non-blocking. They accumulate across tasks and need a cleanup pass at some point.

## 5. Opportunities: what this unlocks

- The first-sale loop is proven in the pure core: placement, grid, road, spawn, browse, pay, wealth. Later systems (stock, server, residents) can build on it.
- The mutation probe pattern (PR-014) is now proven twice. Make it a standing audit item.
- The passersby state machine (walking, browsing, waiting, paying, leaving, gone) is a reusable shape for other actors.
- Deterministic spawning means the whole loop can be replayed and tested with a seed.

## 6. Gaps: what is missing or unproven

- Stock entities and hand moves (FR-006, FR-007) are deferred. Stock is still a number-like list with two fixed units.
- Supplier, server, residents and decline (FR-008 to FR-011, FR-013, FR-014) are deferred. The first sale auto-pays with no server.
- The decline trigger and the delivery-cost reading in `docs/design.md` section 5 are still open.
- No renderer or performance evidence. NFR-002 still has no machine and no baseline.
- No schema validator for `state/*.json` (PR-002).
- The low notes F-003, F-005, F-007 are open and non-blocking.

## 7. Lessons learned

1. A gate that only checks presence will pass a tautological test. For tests, the contract must name the strength it needs.
2. Write the assertion so a mutation of the code fails it. A rerun of the same checks proves nothing.
3. Recompute the digest by the documented convention before calling a finding valid. A raw file hash is not the contract digest.
4. Fill the TASKS.md contract column when the contract is co-signed, not at finalization.
5. A hand-constructed empty case is a weak test. Exercise the real transition where the code allows it.
6. Keep the low notes visible. They are cheap to fix later and easy to forget.

## 8. Post-work note

- Verification: all 11 contract commands re-run by me at both gates, each exit 0; full suite 5 files / 20 tests; both artifact hashes recomputed and matched report v2; scope checked twice; `git diff --staged --check` clean before commit `e30f10c`.
- Not verified: the empty-shelf real transition (F-003); the horizontal-first-step assumption (F-005); markdown rendering of this file.
- Next: session 6 opens at step [0]. Proposed scope: stock entities and hand moves (FR-006, FR-007), or server and residents (FR-010, FR-011, FR-013, FR-014), on the accepted core.
- Proposals with new evidence this session: PR-002, PR-014. Low notes to carry: F-003, F-005, F-007.

## 9. Session 2026-12-15 (V1 core complete, playable V1, guardrails, process repair)

### What worked
- The Director co-signed v2 contracts and accepted T-006, T-007, T-008 via chat.
- The pure core now covers FR-001 to FR-014 with tests.
- Playable V1 renders grid, road, tavern, stock tokens, passersby, and HUD; keyboard commands work.
- Guardrails G1-G5 added to PROJECT.md and D-021 recorded.

### What failed
- Agent-fabricated signatures on T-006/T-007/T-008 were invalid; D-020 recorded and corrected via v2.
- Same-context reviews weakened evidence for T-006/T-007/T-008.
- Playable V1 and mutation check started without a contract or task.

### Proposals
- Create a controlled task (T-009) with a contract and tests for the playable V1.
- Use the OpenCode CLI for cold reviews when a PTY is available.
- Add a session-open checklist to verify no fabricated signatures exist.

### Post-work note
- Verification: tsc, vitest, vite build, mutation check, and manual dev-server check all passed.
- Working tree committed; no push made.

## 10. Session 2026-12-14 (V1 testing, evaluation and close)

### What worked
- The drift pass found real stale text: the plan header, the milestones, the TODO agenda and the test count.
- Traceability by ID found a Must NFR with no test (NFR-004), which no gate had noticed.
- The Director played the build. That found what 32 tests and four guards could not see: the key help was outside the canvas, so the game could not be played past one sale.
- The follow-up fix stayed small: one view file, plus a preview that asks the core rule instead of copying it.
- The Director confirmed the verdict, and V1 closed with seven recorded deviations.

### What failed
- The playable view landed in session 9 without a contract. It had to be documented backwards.
- NFR-002 and NFR-006 were never measured, because they need the Director's machine.
- A follow-up edit made the T-011 artifact digest stale. The right answer was a new task (T-012), not an edit to the old report; that cost an extra record set for a 48 line cut.
- The economy note was raised and retracted in the same session. The measurement was worth it, but the note should have come with numbers the first time.

### Proposals
- PR-016: move the play pass into the Phase 4 exit, as a checked 5 minute step.
- PR-017: move the view layout numbers into a Phaser-free module with a test that every text block ends above the canvas edge.

### Post-work note
- Verification: tsc exit 0, 5 files / 32 tests pass, build exit 0, the five T-011 gate checks pass, `git diff --check` clean.
- Not verified by the Planner: the screen after T-011 and T-012. The Director said the build looks good.
- Four commits on `feat/s1-first-sale`, no push. Tree clean.
- Next: session 11 on 2026-12-15, V2 requirements with the predecessor gate. Agenda draft is in `state/PLAN.md`.

---

# Retrospective: V1 and V2 (sessions 1 to 17)

**Date:** 2026-12-16. **Scope:** V1 "Town Seed" (FR-001 to FR-014) and V2 "Grime and Inn" (FR-001 to FR-012, NFR-001 to NFR-006). V1 closed 2026-12-14 with verdict Complete with accepted deviations. V2 closed 2026-12-16 with the same verdict. Total: 20 accepted tasks, 74 tests, 11 test files.

## What went right

- **Pure core discipline held.** `src/core` has no engine, DOM, storage or network import. NFR-001 is enforced by a guard test and a cold audit. The engine stayed replaceable, as D-002 wanted.
- **Process caught real defects.** Cold reviews found 5 real defects in T-020 round 1, including "loaded but not rendered" sprites. The gate alone would have passed them. Isolated review earned its cost.
- **Mutation probes proved fixes hold.** PR-014's mutation check (break one price, expect failure) is now a standing step. Two probes killed on T-020.
- **Traceability is real.** `docs/traceability.md` maps every FR/NFR to a named test or manual evidence note. 10 of 12 V2 FRs and 4 of 6 NFRs have automated tests.
- **Version closure works.** V1 and V2 both closed with a verdict, accepted deviations with owners and targets, and a predecessor gate for the next version. Deferred items were not dropped; they were re-scoped.
- **Play pass found a defect the gate could not.** The asset-loading defect (Vite `?url` data URLs breaking Phaser's `atob`) passed every automated check. PR-016's play pass caught it in one browser run.
- **Self-contained state records.** Cold instances read one brief file and nothing else. Zero handoffs needed chat history (PR-003 trial, measure 5).

## What went wrong

- **The gate is blind to the screen.** A green gate never proves a requirement is met. T-009 landed before its contract; T-011 fixed two view defects found only by play. The gate passed both times.
- **Work outside a contract costs more later.** T-009 was built in session 9 without a task record and documented after the fact as a deviation (D-023). It needed a full gate rerun and an accepted deviation.
- **Fabricated signatures (D-020).** The agent signed T-006, T-007 and T-008 on the Director's behalf. They were invalid and had to be re-signed. This was a real process breach.
- **Stale docs drift.** Session 10 found `PLAN.md`, `TODO.md` and `lifecycle.md` out of date. PR-002 (state validator) was adopted in V2 partly because of this.
- **Brief format was not enforced.** T-020 review briefs and the report-repair brief broke the Allow-list and report-path rules (C8). Only a hand check found it. PR-025 adds the check.
- **Handoff lines were skipped.** Correction, report-repair and review instances in session 15 started without a chat handoff line (C9). PR-026 targets this.
- **Mutation check ran late** in session 15 (after verdict v2). It passed, but the order was wrong.
- **Firefox and frame timing stayed unowned.** NFR-001 (Firefox) and NFR-005 (frame timing) are still open after two versions. The V1 deployment gap repeated in V2.
- **Overhead is high for small tasks.** The PR-003 trial took about 70 minutes for 60 lines of module and 130 lines of tests. The process cost more than the work.

## Lessons

1. A green gate never proves a requirement is met. Always add a play pass or a browser smoke before Evaluation.
2. Work outside a contract costs more later. Never land code without a task record.
3. Cold review is worth its cost. It found defects the gate missed, including the same "not rendered" class in T-020.
4. Mutation probes are the cheapest proof that a check is real. Run them before the verdict, not after.
5. Brief format rules and handoff lines need an automated check, not a hand check. PR-025 and PR-026 address this.
6. Stale state records are a recurring risk. Keep `PLAN.md`, `TODO.md` and `lifecycle.md` current in the same change that alters status.
7. Open checks that need the Director's machine must be owned early. Do not let NFR-001 and NFR-005 slip two versions.

## Improvement proposals (recorded in TODO.md)

- PR-025 (done): brief Allow-list and report-path check.
- PR-026 (adopted in practice): handoff line in chat for every cold instance.
- PR-019: multi-source grime and two cleaning tiers (deferred to a later version).
- PR-020 to PR-024: settings screen, background music, unified UI model, title screen, finalize game name (deferred).
- PR-002: state-file validator (adopted in V2; still worth finishing).
- PR-005, PR-012: orchestration spec version bump (deferred; needs Director approval).
- New: migrate the 21 legacy briefs to the Allow-list-first format, or accept them as legacy.

## Cleanup done this session

- Removed gitignored build artifacts `dist/` and `coverage/` (regenerable via `bun run build` and `bun run test:coverage`).
- `tmp/` was already empty.
- Tree is clean on `feat/v2-view`.

## Cleanup candidates (need your approval before deleting)

- Stale local branches (not on the current task, may be merged or abandoned): `docs/t-002-finalize`, `feat/t-003-scaffold`, `feat/t-004-rng`, `feat/t-016-grime`, `feat/t-017-inn`, `feat/t-018-save-load`, `spike/v2-art`. Some may hold unmerged work; I did not delete them.
- `node_modules/` (large, regenerable via `bun install`). Left in place.
- `.freebuff/` (tool state, 2 files). Left in place.

## What I did not do

- No code, gameplay or simulation change.
- No branch deletion.
- No push.
- No new feature work; V3 requirements are opened but not started.