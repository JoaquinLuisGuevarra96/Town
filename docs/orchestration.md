# Supervised Contract Orchestration (SCO)

**Version:** 3.1 (repo edition)
**Status:** Normative process for this repository
**Owner:** the Director (human)
**Supersedes:** `docs/orchestration.md` v2.2

---

## 0. How to read this document

- **MUST / MUST NOT / SHOULD / MAY** are normative. A SHOULD may be skipped only with a written reason in `state/DECISIONS.md`.
- **Precedence:** `AGENTS.md` §0 → Director instruction in chat → this document → any other repository document.
- This document never permits what `AGENTS.md` §0 forbids. Every role, including the Director's agents, MUST NOT add AI attribution, MUST NOT commit, push or deploy unless asked, MUST NOT read or write secrets, and MUST NOT bypass checks.
- **Scope:** any work that spans more than one task, or more than one agent. A single-file change may skip the machinery and use the Direct route (§5) with a normal `AGENTS.md` §12.1 Small process.

## 1. Purpose

SCO defines how a human Director, a planning agent, execution agents, and an independent reviewer build software across sessions without losing state, without accepting unverified work, and without looping forever.

Four commitments:

1. **Shared state over messages.** Agents read and write a durable blackboard. A handoff is a reference to state, not a paraphrase of it.
2. **Contracts over assertions.** No unit of work starts without a co-signed contract. No unit is accepted without evidence bound to that contract.
3. **Adversarial verification over self-review.** The Planner does not only check the plan. The Builder does not only check the delivery. A separate Reviewer tries to break the work before the Director sees it.
4. **Explicit control flow.** The process is a state machine with named steps, guards, and exits — not a conversation that happens to converge.

### 1.1 Mapping to this repository

| SCO role | Who |
|---|---|
| Director | The human user |
| Planner | The main session agent |
| Builder | A spawned agent given exactly one contract |
| Reviewer | A spawned agent that authored nothing in the delivery |

Reviewer independence is **procedural**: a separate agent instance with a declared authorship list. It is not cryptographic. The spec does not claim more.

**Role-name mapping (v2.x → v3.0).** Older records in `state/`, `docs/`, and commits use the previous names. Map them as follows: Architect → Planner, Executor → Builder, Auditor → Reviewer. Records written before v3.0 keep their original names; do not edit them. New records use the v3.0 names.

### 1.2 Agile phases

SCO is the task-level loop. The Agile phases from `AGENTS.md` §12.1 (Requirements, Design, Development, Testing, Evaluation, Deployment, Monitoring) are the version-level spine. Every task carries a `Phase` (§4.1). A task is accepted only when its phase exit criteria are met or a deviation is recorded (§9.1 item 6). Phase status per version lives in `docs/lifecycle.md`.

| SCO step | Agile phase |
|---|---|

Roles and phases stay separate: roles name who does the work (Director, Planner, Builder, Reviewer); phases name the kind of work (`AGENTS.md` §12.1). One role can work in several phases, and one phase can involve several roles. Do not create one role per phase.
| [0] AGENDA | Requirements (intake) |
| [1] PLAN | Requirements and Design |
| [2] CO-SIGN | Design sign-off |
| [3] BUILD | Development |
| [4] TEST | Testing |
| [5] REVIEW | Review |
| [6] VERDICT | Evaluation |
| [7] ACCEPT | Evaluation (Director acceptance) |
| [8] FINALIZE | Deployment handoff and monitoring seed |

## 2. Roles and authority

| Action | Director | Planner | Builder | Reviewer |
|---|---|---|---|---|
| Set scope, priority, acceptance | **sole** | propose | — | — |
| Write `state/PLAN.md` | — | **sole** | — | — |
| Write `state/TASKS.md` | — | **sole** | — | — |
| Write `state/DECISIONS.md` | ✅ | ✅ | — | — |
| Write `state/SESSION_LOG.md` | ✅ | ✅ | — | — |
| Author a contract | co-sign | **sole** | — | — |
| Execute a task, write artifacts | — | §2.1 only | **sole** | — |
| Write a report | — | — | **sole** | — |
| Write a critique | — | — | — | **sole** |
| Write a verdict | — | **sole** | — | — |
| Close a session | **sole** | propose | — | — |
| Escalate or halt | ✅ | ✅ | ✅ | ✅ |

**Invariants.**

- I1. Builders never write to `PLAN.md`, `TASKS.md`, or `DECISIONS.md`.
- I2. The Planner never writes to a Builder's artifact paths, except under §2.1.
- I3. The Reviewer never writes outside `state/critique/`.
- I4. No role reviews its own authored work as the only verifier.
- I5. Every file in `state/` has exactly one writer role. Concurrent Builders must never share an artifact path (§4.4).

### 2.1 Planner direct action

The Planner MAY execute directly only when the change is trivial (one file, about 20 lines or fewer) or when a Builder is blocked and the unblock is trivial.

- The action MUST be logged as `PLANNER_DIRECT` in `SESSION_LOG.md` with a stated reason.
- More than three in one session is a signal to re-decompose the task network.
- Direct also requires a second test: the change alters no behaviour. A change that alters behaviour is Controlled, whatever its size.

### 2.2 Role instances and context isolation

An **instance** is one agent run. **Isolation** means the instance started for this task and got no earlier chat history.

- C1. Every report, critique and verdict names its instance: an agent label, `fresh_context` true or false, and the files it received.
- C2. A cold instance receives only: the contract, its `artifact_paths`, `PROJECT.md`, the documents in `context_refs`, and the verify commands. No plan, no earlier reasoning, no chat history.
- C3. Run build and review in separate instances when you can. They do different jobs: the Builder builds, the Reviewer breaks.
- C4. Isolation is optional. Honesty is not. If the review runs in the same context as the work, the critique MUST say `"fresh_context": false` and the verdict MUST record `"review": "same-context"`. The gate (§6 G1) is then the only independent check.
- C5. Never claim a cold check that did not happen (`AGENTS.md` §10).
- C6. For each cold instance the Planner writes a brief at `state/contracts/T-###.brief.md`: objective, allowed paths, criteria and commands, stop conditions, and the report format. The Planner starts the instance when a CLI is available (`opencode run --auto --archived --format json "<handoff line>"` under a PTY); otherwise the Director pastes the one-line handoff (C7). The Planner MUST announce the handoff in chat (C9) either way.
- C7. The Director starts a cold instance with one line that names the brief and the task: `Read state/contracts/T-###.brief.md and do that task only. Do not read other files.` No paste is needed when the instance can read the project folder.
- C8. The first line of every brief is an allow-list: the files the instance may read, and nothing else. The brief ends with the exact report path.
- C9. The Planner MUST announce each handoff in chat, at the moment the brief is ready, with the line to send and the file to name. A handoff without an announcement is a process defect.

## 3. State

All state is file-backed. Agent context is a cache. The files are the source of truth.

```
state/
  PLAN.md               # goals, milestones, open questions, carry-forward block
  TASKS.md              # dependency-aware task table (canonical task network)
  DECISIONS.md          # append-only decision and risk-acceptance log
  SESSION_LOG.md        # append-only event log, one entry per transition
  contracts/T-###.json  # co-signed task contracts, immutable
  contracts/T-###.brief.md  # paste-ready brief for a cold instance (regenerated, not edited)
  reports/T-###.json    # builder delivery reports, immutable
  critique/T-###.json   # reviewer findings, immutable
  verdicts/T-###.json   # planner adjudication, immutable
```

Artifact code lives in its normal source paths, not in `state/`.

**Rules.**

- R1. `DECISIONS.md`, `SESSION_LOG.md`, and `critique/` are append-only. Never edit an earlier entry.
- R2. Contracts, reports, verdicts and critiques are immutable once written. A correction supersedes by a new ID or version; it never edits in place.
- R3. Every state transition writes one `SESSION_LOG.md` entry naming the step and the task.
- R4. Reports and critiques reference artifacts by path plus digest, never by description.
- R5. `state/` is tracked by git but is not committed unless the Director asks (`AGENTS.md` §0). Writing a state file is not a commit. Commit at task acceptance (step [7]/[8]) when the Director asks, not only at session close. The Planner proposes one commit per accepted task and waits for approval.
- R6. Timestamps are ISO 8601 in UTC, with `Z` (for example `2026-12-12T09:30:00Z`). A session uses one clock (the Director's UTC clock); the first timestamp of the session sets the format for the rest.
- R7. Digests are `sha256:` followed by the lowercase hex digest of the file bytes. Contracts digest their canonical JSON with `signatures` set to `[]`. **Canonical JSON** means: object keys sorted lexicographically, no whitespace, `ensure_ascii=true` (non-ASCII escaped as `\uXXXX`), and arrays in their given order. Recompute with `scripts/compute-digest.py <file>`.
- R8. IDs are monotonic per type and never reused: `T-###` task, `D-###` decision, `AC-#` acceptance criterion (scoped to its contract), `F-###` finding.
- R9. A task becomes `active` only when its artifact paths are clean in git or absent (§6.3 RB1–RB2).
- R10. Before a task becomes `active`, the Planner proposes one commit per accepted task from the previous iteration and waits for Director approval (§3 R5). A dirty tree at task start is a scope risk. If the Director has not approved commits, the Planner records the pending commit list in `PLAN.md` carry-forward and proceeds only with the Director's explicit waiver.

## 4. Work units

Work is a dependency graph, not a flat list. Decomposition is lazy.

### 4.1 Canonical format

`state/TASKS.md` holds one table. Columns are fixed and in this order:

| ID | Title | Route | Status | Phase | Depends on | Refs | Contract | Parent | Risk | Attempts |
|---|---|---|---|---|---|---|---|---|---|---|
| T-001 | Example | direct | ready | development | — | FR-001 | — | — | low | 0 |

Field rules:

- `Depends on`: comma-separated IDs, or `—`.
- `Phase`: one of `requirements`, `design`, `development`, `testing`, `evaluation`, `deployment`, `monitoring` (the Agile phases in `AGENTS.md` §12.1).
- `Refs`: requirement or issue IDs (`FR-###`, `NFR-###`), or `none (<reason>)`. A task with no reference is allowed only with a stated reason (`AGENTS.md` §4).
- `Contract`: `contracts/T-###.json`, or `—` while `decomposed` is false.
- `Attempts`: integer, cumulative across sessions.

### 4.2 Statuses

`blocked` · `ready` · `active` · `review` · `accepted` · `rejected` · `deferred`

| From | To | Trigger |
|---|---|---|
| blocked | ready | all dependencies are `accepted` or `deferred` |
| ready | active | contract exists, signatures complete (§7.3) |
| active | review | report written and gate passed |
| review | accepted | verdict `accepted`, plus Director accept on Controlled route |
| review | rejected | verdict `correction_required` or `replan_required`; then `active` or `blocked` |
| blocked | deferred | Director defers it in `DECISIONS.md` |

Only the Planner changes status, and only with a matching `SESSION_LOG.md` entry.

### 4.3 Lazy decomposition

A task is not split into subtasks until its prerequisites are `accepted`. `Contract: —` means no contract exists yet. This prevents planning against unknowns.

**Re-plan trigger.** When findings show the current decomposition cannot meet the parent's acceptance criteria, the Planner rebuilds the subtree instead of patching it. Log as `REPLAN_SUBTREE`.

### 4.4 Artifact ownership

No two `active` tasks may list the same artifact path. The Planner checks this when authoring a contract. A conflict is resolved by re-decomposition, not by scheduling luck.

## 5. Routing

The Planner assigns a route when it authors the contract.

| | **direct** | **controlled** |
|---|---|---|
| Use when | well specified, low risk, mechanically verifiable | ambiguous, high risk, or cross-cutting |
| Reviewer | none | **required** |
| Director co-signs contract | no | **required** |
| Director accepts delivery | no — auto-accepted when the gate passes and the verdict is `accepted` | **required** |
| Checkpointing | on gate pass | every step |
| Cost | 1 Builder + 1 Planner | 1 Builder + 1 Reviewer + 1 Planner + Director |

Default to **controlled** when unsure. Escalating direct to controlled is cheap. De-escalating mid-task is not.

**Code tasks use the controlled route.** Any task that writes or changes code (source, tests, scripts, config that affects behaviour) MUST be `controlled` and MUST have a Reviewer. The audit waiver (§5, Review waiver) applies only to document-only or trivial text changes. A code task on the direct route is a process defect.

**Review waiver.** The Director MAY waive the review for one controlled task, recorded in `DECISIONS.md` with a reason. The verdict then records `"review": "none"`, and the task stays controlled. Waivers are for a thin start or a trial, not the norm.

## 6. Operating cycle

A **session** contains one or more **iterations**. An **iteration** is one pass of steps [3] to [8] for one task. An **attempt** is one entry into step [3]. Step [0] opens the session, is not an iteration, and does not spend budget.

```
[0] AGENDA    Planner drafts the agenda; Director asks questions and accepts  ← goal locks here
[1] PLAN      Planner refreshes PLAN.md; picks ready tasks; authors contracts; sets routes
[2] CO-SIGN   Director co-signs controlled contracts only        reject → [1]
[3] BUILD     Builder does the task; writes artifacts + report
[4] TEST      Planner re-runs every verify command in the contract
              fail → [3] with the raw failure output
[5] REVIEW    Reviewer builds counterexamples (controlled only)
[6] VERDICT   Planner adjudicates every finding; accepted | correction | replan
              correction → [3]        replan → [1]
[7] ACCEPT    Director reviews direction and scope (controlled only)
              reject → [6] classifies it; re-scope → [1] with an amended PLAN.md
[8] FINALIZE  Planner updates TASKS.md and PLAN.md; logs; next ready task or close
```

**Step rules.**

- G0. Nothing is locked before the Director accepts the agenda. Until then the Planner MAY read, analyze and answer questions, but MUST NOT sign a contract, set a task to `active`, or change an artifact.
- G1. Step [4] is blocking. A delivery with a failing check never reaches step [6]. The Builder's own check output is evidence, not proof: the Planner runs the commands again. Raw output is passed to the Builder. Do not summarize it.
- G2. Direct route skips [2], [5] and [7]. Steps [1], [3], [4], [6], [8] always run.
- G3. A return from [6] to [3] is a **correction**: same contract, same decomposition.
- G4. Any change to acceptance criteria, artifact paths, or decomposition is a **re-plan** and returns to [1] (§7.4).
- G5. Step [8] MUST record the task's next status and the session iteration count.
- G6. Between [1] PLAN and [2] CO-SIGN, the Planner writes a plain-words preview for each task it plans to start: objective, files touched, what it does NOT do, and how it is checked. The Director reads it before co-signing. Recorded as D-019. No task starts without this preview on the controlled route.

### 6.1 Session open: agenda review (step [0])

The goal of a session is a proposal until the Director accepts it. Use this step to talk.

- A1. The Planner writes a draft `PLAN.md` and an agenda that states:
  1. open tasks that are `ready`, with their size, route and phase;
  2. tasks that are `blocked`, and the blocker for each;
  3. tasks that are `deferred`, and why;
  4. open decisions that block work (from `TODO.md` or `DECISIONS.md`);
  5. open proposals from `TODO.md` that fit this session;
  6. two or three scope options with a recommendation, and the work each one leaves for later;
  7. what this session will NOT do.
- A2. The Director asks questions, adds or removes items, and then accepts, amends, or rejects.
- A3. The Planner answers from `state/` and the repository. If state is missing, say so; do not guess.
- A4. On accept, the Planner logs `AGENDA_ACCEPTED`, writes the locked goal into `PLAN.md`, and the session opens at [1].
- A5. An amended goal before acceptance is free. A change after acceptance is a re-plan and is logged.

### 6.2 Budgets and stop rules

| Rule | Default | Notes |
|---|---|---|
| Attempts per task | 5 | cumulative across sessions |
| Iterations per session | 20 | counted at [8] |
| Correction rounds per contract | 3 | then a re-plan is mandatory |
| Concurrent Builders | 3 (max 5) | artifact paths must be disjoint |
| Session wall clock | 4 h | Director may set another value |
| No-progress detector | 2 consecutive iterations on one task with zero new satisfied criteria and no reduction in open findings → `NO_PROGRESS` | |
| Fixed-point detector | the same failing-test set twice on one task, or the same critique digest twice → `NON_CONVERGENCE` | compare test IDs, not message text |

A gate-failure signature is the sorted set of failing test IDs for the whole gate, or the failing command names when no test IDs exist. A changed set is progress, even when the output text looks the same. Record the signature in the verdict.

### 6.3 Rollback

A rejected delivery is undone by git, not by hand.

- RB1. Before a task becomes `active`, the Planner runs `git status --porcelain -- <path>` for every entry in `artifact_paths`. Each path is clean, or the file does not exist.
- RB2. If a path is dirty, the task does not start. The Planner asks the Director to commit or stash, or moves that path out of scope.
- RB3. `correction_required` keeps the work and edits forward. Only a Director reject, a `replan_required`, or a stop with a failed gate rolls back.
- RB4. Roll back tracked paths with `git checkout -- <path>`. Delete new files that the report lists. Never reconstruct a file by hand.
- RB5. Log `ROLLBACK` in `SESSION_LOG.md` with the paths, and record them in the verdict.
- RB6. A rollback that loses work not listed in the report is a Planner error. Tell the Director before the next task starts.

## 7. Task contract

Authored by the Planner. Immutable once signed.

```json
{
  "id": "T-014",
  "version": 1,
  "route": "controlled",
  "phase": "development",
  "objective": "One testable sentence.",
  "refs": ["FR-014"],
  "context_refs": ["state/PLAN.md#milestone-2", "state/DECISIONS.md#D-007"],
  "constraints": ["no new dependencies", "preserve public API"],
  "artifact_paths": ["src/ingest/client.ts", "tests/ingest.test.ts"],
  "acceptance_criteria": [
    {
      "id": "AC-1",
      "statement": "Retries on 429 and 503 with backoff",
      "verify": "npx vitest run tests/ingest.test.ts -t retry"
    },
    {
      "id": "AC-2",
      "statement": "No retry on other 4xx",
      "verify": "npx vitest run tests/ingest.test.ts -t no-retry-4xx"
    }
  ],
  "out_of_scope": ["circuit breaker"],
  "stop_conditions": ["needs a schema change", "needs a new dependency"],
  "signatures": [
    {
      "role": "planner",
      "agent": "planner-session",
      "at": "2026-12-12T09:30:00Z",
      "digest": "sha256:0000000000000000000000000000000000000000000000000000000000000000"
    }
  ]
}
```

### 7.1 Required fields

`id`, `version`, `route`, `phase`, `objective`, `refs`, `artifact_paths`, `acceptance_criteria`, `out_of_scope`, `stop_conditions`, `signatures`.

### 7.2 Acceptance criteria

- AC1. Every criterion MUST carry a `verify` command that returns a non-zero exit code on failure. The command MUST fail when the claim is false: use word boundaries (`grep -qw`, `grep -w`), structural counts, or exact assertions. Plain substring matches are forbidden, because `grep -q "FR-001"` also matches `NFR-001` (F-001 lesson). A verifier that cannot be made to fail is not a verifier.
- AC2. A criterion without a mechanical check is not an acceptance criterion. It MUST become Director judgement, recorded in `DECISIONS.md` with the reason, and marked `"verify": "director-judgement"`.
- AC3. Statements are binary. Avoid words like "fast" or "clean" unless a threshold follows.

### 7.3 Signatures

A signature is `{role, agent, at, digest}`.

- S1. `digest` is the sha256 of the contract JSON with `signatures` set to `[]`.
- S2. Direct route: the Planner signature alone completes co-signing.
- S3. Controlled route: both `planner` and `director` signatures are required before the task becomes `active`.
- S4. A signature is assent to that exact content. Changing any field changes the digest and voids all signatures.
- S5. Signatures are an audit trail, not proof of identity.

### 7.4 Amendment

- A1. A change that keeps the criteria, paths and decomposition is not an amendment. Log it as a deviation in the report.
- A2. Any other change creates `version + 1`, voids all signatures, and requires re-co-signing. On the controlled route this is a re-plan and returns to [1] — even when it comes from a stop condition.
- A3. Older versions stay on disk and are never deleted.

## 8. Delivery report

```json
{
  "task_id": "T-014",
  "contract_version": 1,
  "contract_digest": "sha256:0000000000000000000000000000000000000000000000000000000000000000",
  "builder": {"agent": "builder-a", "fresh_context": true},
  "artifacts_changed": [
    {
      "path": "src/ingest/client.ts",
      "digest": "sha256:1111111111111111111111111111111111111111111111111111111111111111",
      "lines": "+42/-7"
    }
  ],
  "criteria_results": [
    {"id": "AC-1", "status": "pass", "evidence": "npx vitest run: 3 passed"},
    {"id": "AC-2", "status": "pass", "evidence": "npx vitest run: 2 passed"}
  ],
  "deviations": ["used the existing retry helper instead of a hand-rolled loop"],
  "gaps": ["no coverage for clock skew"],
  "risks": ["backoff cap may be too low"],
  "stop_condition_hit": null,
  "confidence": "medium"
}
```

**Rules.**

- P1. Deviations are declared, not discovered. An undeclared deviation is a review finding.
- P2. A Builder that hits a stop condition stops, writes the report with `stop_condition_hit`, and sets the task to `blocked`. It does not improvise scope.
- P3. Evidence is a command and its output. "All tests pass" is not evidence.
- P4. Changes outside `artifact_paths` are a scope violation. The Planner MUST reject the delivery.
- P5. The report MUST name its builder instance and whether it had a cold context (§2.2).

## 9. Review protocols

### 9.1 Planner review (step [6])

In this order:

1. **Consistency** — does the delivery match the contract, or has it drifted?
2. **Traceability** — does every criterion have evidence, not assertion?
3. **Verification quality** — do the checks test the criterion, or only pass?
4. **Adjudication** — mark every finding `valid` or `invalid`, with a written reason. Unadjudicated findings block the verdict.
5. **Scope** — was anything changed outside `artifact_paths`?
6. **Phase gate** — does the delivery satisfy the exit criteria of the task's phase (see `docs/lifecycle.md`), or is a deviation recorded in `DECISIONS.md`?

```json
{
  "task_id": "T-014",
  "contract_version": 1,
  "gate": {
    "rerun": true,
    "commands": ["npx vitest run tests/ingest.test.ts -t retry"],
    "result": "pass"
  },
  "review": "isolated",
  "adjudications": [
    {"finding_id": "F-001", "valid": true, "reason": "no cap on concurrent retries", "action": "correction"}
  ],
  "status": "correction_required",
  "next_step": 3,
  "notes": ""
}
```

`status` is one of `accepted`, `correction_required`, `replan_required`. `next_step` is `1`, `3`, `7` or `8`.

- V1. Verdicts use the field name `status`, not `verdict`. Older verdicts (T-001, T-002) predate this convention and are immutable (§3 R2); do not rewrite them. New verdicts MUST use `status`.

### 9.2 Director review (step [7], controlled only)

The Director judges direction, scope, priority and acceptance — not implementation detail. Three outcomes:

- **Accept** — go to [8].
- **Reject** — the reason goes into `DECISIONS.md`. The Planner classifies it as correction or re-plan.
- **Re-scope** — the Director amends goals or priorities in `PLAN.md`. The Planner rebuilds the affected subtrees from [1].

## 10. Review protocol

The Reviewer's only output is `state/critique/T-###.json`.

```json
{
  "task_id": "T-014",
  "contract_digest": "sha256:0000000000000000000000000000000000000000000000000000000000000000",
  "reviewer": {"agent": "reviewer-a", "authored": ["T-011"]},
  "attempts": [
    {
      "target": "AC-2",
      "method": "4xx response with a body that looks retryable",
      "result": "criterion holds"
    },
    {
      "target": "AC-1",
      "method": "concurrent 429 storm",
      "result": "counterexample: no cap on concurrent retries"
    }
  ],
  "findings": [
    {"id": "F-001", "target": "AC-1", "statement": "No cap on concurrent retries", "severity": "medium"}
  ]
}
```

**Rules.**

- N1. The Reviewer MUST list the tasks it authored in `authored`. It MUST NOT review a task on that list.
- N1a. The Reviewer MUST set `fresh_context` in its `reviewer` object (C1). A same-context critique is marked as such and is weaker evidence.
- N2. Each finding is a concrete attempt with a method and a result — not an opinion.
- N3. Severity mapping: `high` = fix, or the Director records `RISK_ACCEPTED` with a reason; `medium` = fix, or record the deviation; `low` = note only.
- N4. There is no debate round. The Planner rules on every finding in the same step. A dispute about the adjudication goes to the Director; it does not loop.

## 11. Termination

### 11.1 Wrap-up criteria

A session closes only when all of these hold:

1. Every in-scope task is `accepted` or `deferred` in `DECISIONS.md`.
2. The Director gives an explicit accept (this includes a session that ran only direct-route tasks).
3. The Planner writes final verdicts and adds a carry-forward block to `PLAN.md`.
4. `SESSION_LOG.md` ends with a `why_stopped` code.

### 11.2 Stop codes

`CONSENSUS` · `BUDGET_ITERATIONS` · `BUDGET_TOKENS` · `BUDGET_TIME` · `NO_PROGRESS` · `NON_CONVERGENCE` · `BLOCKED_EXTERNAL` · `ESCALATED` · `DIRECTOR_ABORT`

### 11.3 Resume

- E1. A stop never leaves a task `active`. The Planner sets `active` tasks to `blocked` with an entry in `blocking_issues`, or finishes the iteration.
- E2. `PLAN.md` carry-forward states: open tasks, the blocker for each, and the next smallest coherent step.
- E3. A new session restarts session budgets. Per-task `Attempts` stays cumulative.
- E4. A task at 5 attempts is not retried. The Planner re-decomposes it or the Director defers it.
- E5. A session MUST NOT close with an unrecorded stop code.

## 12. Conflict resolution

| Conflict | Resolution |
|---|---|
| Planner sees a quality risk; Director wants to ship | The Director ships and records `RISK_ACCEPTED` in `DECISIONS.md` with the reason and the stated risk. Overrides are explicit, never silent. |
| Director expands scope mid-task | Allowed. It is a re-plan. The in-flight contract is completed or voided with a written reason. |
| Reviewer versus Planner | The Planner adjudicates. The Reviewer is advisory and cannot block. Valid findings become correction items. |
| Builder hits a stop condition | The Builder stops and reports. The Planner amends the contract (new version, back to [2] on controlled) or re-decomposes (back to [1]). |
| Any role needs to halt | Escalate. The loop stops and the Director decides: continue, re-scope, or close with `ESCALATED`. |
| This document conflicts with `AGENTS.md` §0 | `AGENTS.md` wins. Log a proposal in `TODO.md`. |

## 13. Conformance checklist

Run this at session open, at session close, and whenever a verdict is disputed.

**Session open**

- [ ] The agenda lists ready, blocked and deferred tasks, open decisions, proposals, and two or three scope options.
- [ ] The Director accepted the agenda. The goal line in `PLAN.md` is locked and logged as `AGENDA_ACCEPTED`.
- [ ] `PLAN.md` states the goal, the budgets, and the open questions.
- [ ] The Director accepted the plan.
- [ ] Every `ready` task has `Refs` and a route and a `Phase`.
- [ ] Every `active` task has a contract whose digests and signatures are current.
- [ ] No two active contracts share an artifact path.
- [ ] Every handoff was announced in chat, with the line to send (C9).

**Before a task becomes `active`**

- [ ] Every acceptance criterion has a `verify` command or a recorded judgement.
- [ ] `artifact_paths` are disjoint from other active tasks.
- [ ] Every `artifact_paths` entry is clean in git or absent (§6.3 RB1).
- [ ] The brief exists and starts with its allow-list (cold instances).
- [ ] Controlled: both signatures present, or the review waiver is recorded.
- [ ] The contract carries a `phase`.

**Before a verdict of `accepted`**

- [ ] Every criterion has evidence with a command.
- [ ] The Planner re-ran the gate and it passed.
- [ ] Every finding is adjudicated.
- [ ] The verdict records the review mode: `isolated`, `same-context` or `none`.
- [ ] No change outside `artifact_paths`.
- [ ] Controlled: the critique file exists.
- [ ] The Reviewer instance differs from the Builder instance (§10 N1).
- [ ] The phase gate (§9.1 item 6) passed or a deviation is recorded.
- [ ] Mutation check passed (`scripts/mutation-check.sh`) for any correction.

**Session close**

- [ ] §11.1 items 1–4 hold.
- [ ] `SESSION_LOG.md` ends with a stop code.
- [ ] `PLAN.md` carry-forward is written.
- [ ] Every report, critique and verdict names its instance.
- [ ] Temporary files are removed.

## 14. Changes

### 14.0 Changes in v3.0

| # | Change | Reason |
|---|---|---|
| 23 | Role rename: Architect → Planner, Executor → Builder, Auditor → Reviewer. Director unchanged. | Align with common Planner/Builder/Reviewer naming. |
| 24 | Step rename: EXECUTE → BUILD, GATE → TEST, AUDIT → REVIEW. Step numbers unchanged. | Align step names with Agile phases. |
| 25 | Agile phases integrated: `Phase` column in `TASKS.md`, `phase` field in the contract, phase mapping table (§1.2), phase gate in §9.1. | Tie the task loop to the version-level Agile phases in `AGENTS.md` §12.1. |
| 26 | Role-name mapping note for v2.x records (§1.1). | Old records keep their names; new records use v3.0 names. |

### 14.1 Changes from v1.0

| # | v1.0 problem | v2.0 ruling |
|---|---|---|
| 1 | `TASKS.md` was markdown, but §4 showed a JSON schema. Two sources of truth. | `TASKS.md` table is canonical; fields and order are fixed (§4.1). |
| 2 | "Immutable" files had no mechanism and digests had no format. | sha256 over file bytes; contract digest over canonical JSON without signatures; supersede by ID (§3 R2, R7). |
| 3 | Signatures were `"..."` placeholders. | Signature record with role, agent, time and digest; digest rule in §7.3. |
| 4 | §6 said any contract change is a re-plan, §12 said a stop condition may amend the contract without one. | §7.4 A2: any change is a new version and a re-plan. §12 now points to it. |
| 5 | "Iteration" was both a cycle pass and a budget unit; caps overlapped. | Iteration = one pass of [3]→[8] for one task; attempt = one entry to [3]; caps in §6.2. |
| 6 | The gate was effectively self-reported by the Executor. | §6 G1: the Planner re-runs the commands. Builder output is evidence only. |
| 7 | Task statuses and verdict statuses used different words with no mapping. | Statuses fixed in §4.2; verdict statuses and `next_step` in §9.1. |
| 8 | Concurrent Executors could write the same file. | Artifact-path disjointness rule (§4.4) and conformance check. |
| 9 | Reviewer independence was asserted, not shown. | Declaration field `authored` plus the N1 rule. |
| 10 | SCO used only `T-###`; `AGENTS.md` §4 requires requirement tags. | Contracts and tasks carry `Refs` with `FR-###`/`NFR-###` or `none (reason)`. |
| 11 | No resume path after a stop code; `active` tasks could be orphaned. | §11.3 rules E1–E5. |
| 12 | State files were described as durable, but commits need Director approval. | §3 R5: write to the working tree, commit only when asked. |
| 13 | No way to check conformance. | §13 checklist. |
| 14 | Severity was used but not defined. | Severity mapping in §10 N3. |

### 14.2 Changes in v2.1

| # | Change | Reason |
|---|---|---|
| 15 | Step [0] agenda review. The session goal locks only when the Director accepts. | The Director asked for a discussion window before the goal is fixed. |
| 16 | §2.2 role instances and isolation; `fresh_context` and `review` fields. | Builder and Reviewer often run without a real context wipe. The record must show what happened. |
| 17 | A paste-ready brief per task (§2.2 C6). | A cold instance needs self-contained input. |

### 14.3 Changes in v2.2

| # | Change | Reason |
|---|---|---|
| 18 | One-line handoff message; brief starts with an allow-list; announcement is mandatory (§2.2 C7–C9). | The Director does not want to paste a file into every new chat. |
| 19 | §6.3 rollback by git; clean working tree required before `active`. | The spec had no way to undo a rejected delivery. |
| 20 | Failing-test-set replaces the output-hash signature (§6.2). | A changed failure can look like a repeat, and a fixed test can hide behind a new one. |
| 21 | Direct route needs a no-behaviour-change test (§2.1). | "Trivial" grows when it is pleasant to use. |
| 22 | Review waiver for one controlled task (§5). | A thin start and the trial do not always need a critique. |

### 14.4 Changes in v3.1

| # | Change | Reason |
|---|---|---|
| 27 | R7 defines canonical JSON (sorted keys, no spaces, ensure_ascii). | PR-005: digests become recomputable by any agent. |
| 28 | AC1 forbids plain substring verify commands. | PR-010: a check must fail when the claim is false. |
| 29 | R10: commit/checkpoint before a task becomes active. | PR-011: clean scope diffs and usable rollback. |
| 30 | G6: plain-words preview between [1] and [2]. | PR-013: the Director sees what a task means before it starts. |
| 31 | Code tasks must use the controlled route with a Reviewer. | PR-009: code changes get a second pair of eyes. |
| 32 | C6: Planner starts cold instances when a CLI is available. | PR-012: hands-off relay for the Director. |
| 33 | Play pass is part of Phase 4 exit. | PR-016: catch unplayable builds a phase earlier. |
| 34 | Verdicts use `status`, not `verdict` (V1 rule). | PR-007: verdicts parse the same way every time. |
| 35 | `scripts/check-refs.py` validates cited requirement IDs. | PR-018: wrong links fail a check, not a review round. |
| 36 | View layout numbers moved to `src/layout.ts` with tests. | PR-017: layout regressions fail the suite. |

## 16. Pull request and merge process

PRs are the only way to change `main`. Direct pushes to `main` are not allowed.

### 16.1 Before opening a PR

1. Branch from up-to-date `main`: `git fetch origin && git checkout -b <type>/<kebab-description> origin/main`.
2. One branch per purpose. Do not mix unrelated work.
3. Commit with Conventional Commits. No AI attribution trailers.
4. Run local checks before pushing:
   - `bun run test`
   - `bunx tsc --noEmit`
   - `bun run validate-state`
   - `bash scripts/mutation-check.sh` (where applicable)
   - `git diff --check`
5. For controlled tasks: record reviewer independence (`isolated` / `same-context` / `none`) per §9.
6. Push: `git push -u origin <branch>`.

### 16.2 Opening the PR

1. Use `.github/PULL_REQUEST_TEMPLATE.md`.
2. Fill in Summary, `Refs:` (task/requirement IDs or `none (<reason>)`), conformance checklist, Verification (commands + results), Notes.
3. The PR body must not contain AI attribution.

### 16.3 Merge gate (all must hold)

- Branch name matches `<type>/<kebab-description>`.
- CI green: `check-commits`, `security`, `tests` (typecheck, tests, coverage thresholds, validate-state, mutation-check).
- Commitlint passes.
- No AI attribution trailers.
- No secrets or stray files (`git diff --check`).
- Branch is up to date with `main`.
- All required status checks pass.
- Reviewer independence recorded for controlled tasks.
- Controlled tasks: Director approval (§9.2) before merge.
- GitHub code-review approval is not required; the SCO Reviewer is sufficient (§10).

### 16.4 Merge

- Strategy: squash and merge (one commit on `main`).
- Delete the branch after merge.
- Merge only after the gate passes and review is recorded. The Director approves the merge.
- No force-push, reset, or deletion of branches not created in the current task.

### 16.5 After merge (local cleanup)

1. `git checkout main && git pull`.
2. `git branch -d <branch>`.
3. Update `TODO.md` and task status when a task is accepted.

---

## 15. Appendix A — file templates

`state/PLAN.md`

```markdown
# Plan

## Goal
## Milestones
## Budgets
- iterations: 20
- attempts per task: 5
- wall clock: 4 h

## Open questions
## Carry-forward (written at session close)
```

`state/TASKS.md`

```markdown
| ID | Title | Route | Status | Phase | Depends on | Refs | Contract | Parent | Risk | Attempts |
|---|---|---|---|---|---|---|---|---|---|---|
```

`state/DECISIONS.md`

```markdown
# Decisions

| ID | Date | By | Decision | Reason | Alternative rejected |
|---|---|---|---|---|---|
```

`state/SESSION_LOG.md`

```markdown
# Session log

| # | Time (UTC) | Task | Step | Transition | Note |
|---|---|---|---|---|---|
```
