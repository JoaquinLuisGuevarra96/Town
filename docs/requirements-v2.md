# Requirements: V2 (Grime and Inn)

**Status:** Draft, awaiting Director acceptance.
**Process:** `AGENTS.md` section 12.1, `docs/orchestration.md`.
**Inputs:** `docs/requirements-v1.md`, `docs/design.md`, `docs/design-inspirations.md`, `docs/lifecycle.md`, `state/DECISIONS.md`, `TODO.md`, `PROJECT.md`.
**Refs:** none (this task creates the V2 FR and NFR catalogue it will be traced to).

## 1. Purpose and scope

V2 is the second playable increment of the town game. It builds on the V1 "Town Seed" loop (one tavern, passersby, physical stock, one server, wealth, one resident state, and decline) by adding the first accumulating pressure (grime), a second building (the inn), save/load, simple art, and simple sound effects. V2 stays desktop-only.

In scope: grime as a town pressure, the inn as a second placeable building, save and load for a single local session, simple art to replace placeholder-only presentation for core entities, and simple sound effects for key actions. Out of scope: tutorial, touch input, background music, eight-direction walking, 2.5D isometric presentation, the four pillars beyond wealth, the courthouse, townspeople with needs/goals/traits, and any network or account feature. Each deferred item has a named target in section 7: a later version or the V2 backlog.

## 2. Predecessor gate

Predecessor: V1, closed 2026-12-14 with verdict **Complete with accepted deviations**. This gate cites `docs/requirements-v1.md` section 11 (Evaluation), including section 11.8 (Accepted deviations) and section 11.4 (User feedback).

### 2.1 V1 Evaluation findings and deviations classification

| Source | Finding or deviation | Classification | Target / note |
|---|---|---|---|
| Eval 11.1 / Dev 1 | NFR-002 (frame rate on stated machine) not measured. | Deferred | V2 Phase 6 / deployment verification. The V1 NFR-002 / V2 NFR-005 test machine question stays open (see section 6). |
| Eval 11.1 / Dev 2 | V1 browser manual-start check (Chrome and Firefox) not tested in a browser. | Deferred | V2 Phase 6 / deployment verification on the Director's machine. |
| Eval 11.1 / Dev 3 | V1 FR-014 decline path was not observed in the play pass; test evidence only. | Deferred | V2 play pass and balancing pass; V1 FR-014 decline remains a must-keep behavior. |
| Eval 11.4 note 1 / Dev 5 | Placement lacked a preview and the key help was outside the canvas. | Rejected (closed) | Fixed in T-011 during V1. No V2 requirement needed. |
| Eval 11.4 note 2 / Dev 5 | Wealth stalled at 47 because the player could not see the server step. | Rejected (closed) | Fixed in T-011 during V1. The HUD now names the next action. |
| Eval 11.4 note 3 / Dev 6 | Townspeople should walk in eight directions with basic pathfinding. | Deferred | V2 backlog (open, not confirmed V2 scope; design question). |
| Eval 11.4 note 3 / Dev 6 | Presentation should move toward a 2.5D isometric look like Don't Starve Together. | Deferred | V2 backlog (open, not confirmed V2 scope; design question). |
| Eval 11.4 note 4 / Dev 7 | Economy is balanced by first-session judgement only; server/start-up measurement is a baseline. | Became requirements | V2 balancing pass is NFR-006 (Should) in section 5; the V1 baseline measurement is in `docs/requirements-v1.md` section 11.4 note 4. No silent tuning change. |
| Eval 11.3 / Dev 4 | Playable view layer (T-009) landed before its contract. | Rejected (closed) | Process deviation recorded in D-023; no V2 product requirement. |
| Eval 11.5 | Draw churn grows with tokens because the view recreates sprites every tick. | Became requirements | NFR-005 performance baseline and V2 implementation constraint (do not regress frame budget). |
| Eval 11.5 | The loop is thin and unplayed at scale; one item, one building, one role. | Became requirements | V2 scope adds grime pressure and the inn (FR-001 to FR-007) to deepen the loop. |
| Eval 11.6 lesson 1 | A green gate never proves a requirement is met. | Became requirements | Process lesson carried into V2 verification discipline: every V2 requirement has a verify cell and a traceability seed with named evidence. |
| Eval 11.6 lesson 2 | Work outside a contract costs more later. | Rejected (closed) | Process lesson already handled by SCO; no V2 product requirement. |
| Eval 11.6 lesson 3 | Mutation probe is the cheapest proof that a check is real. | Deferred | Standing audit practice (PR-014 done); not a V2 product feature. |

No V1 Evaluation finding or deviation is left unclassified. Items marked "Became requirements" are carried by the FR/NFR rows or the verification rules in this document. Items marked "Deferred" name where the item is handled: a later version, a later phase or pass, the V2 backlog, or standing audit practice. Items marked "Rejected (closed)" are resolved and need no V2 work.

## 3. V2 scope and MoSCoW

V2 scope is confirmed by D-027: first pressure is grime, second building is inn, save/load is in V2, simple art is in V2, and simple sound effects are in V2. V2 stays desktop-only. Tutorial and touch input move to later versions. Background music is deferred to a later version.

| Priority | Item | Version / note |
|---|---|---|
| Must | Grime pressure: visible, accumulating, reducible, with a gameplay consequence | V2 (D-027) |
| Must | Inn: second placeable building with a distinct service and wealth flow | V2 (D-027) |
| Must | Save/load for one local session | V2 (D-027) |
| Must | Simple art for core map entities and HUD readability | V2 (D-027) |
| Must | Simple sound effects for key actions, with mute control | V2 (D-027; background music later) |
| Must | Desktop-only support, no touch input required | V2 |
| Should | NFR-006: Balance pass for start-up economy using the V1 baseline | V2 |
| Should | Browser smoke check on Chrome and Firefox | V2 Phase 6 (deferred from V1) |
| Could | Additional item type for inn/tavern variety | V2 if cheap |
| Won't | Tutorial | Later version |
| Won't | Touch input | Later version |
| Won't | Background music | Later version |
| Won't | Eight-direction walking and basic pathfinding | V2 backlog (open, not confirmed V2 scope) |
| Won't | 2.5D isometric presentation | V2 backlog (open, not confirmed V2 scope) |
| Won't | Military, Wealth, Culture, Faith as four pillars and converting buildings | V3 |
| Won't | Courthouse | V3 |
| Won't | Townspeople with needs, goals and traits | V4 |

## 4. Functional requirements

| ID | Statement | Priority | Acceptance criteria | Verify |
|---|---|---|---|---|
| FR-001 | The simulation tracks grime as one town pressure value. | Must | The world state contains exactly one grime value that is a non-negative integer and starts at 0 in a new session. | `npx vitest run -t FR-001` |
| FR-002 | Grime accumulates by a defined rule while trading is active. | Must | With a placed tavern and trading active, grime increases after a deterministic number of ticks; with no trading activity the rule does not produce negative grime. | `npx vitest run -t FR-002` |
| FR-003 | The player can reduce grime through an explicit cleaning action. | Must | A cleaning action reduces grime by a defined amount and costs a defined wealth amount; the action is refused when wealth is insufficient and grime never drops below 0. | `npx vitest run -t FR-003` |
| FR-004 | High grime causes a visible gameplay penalty. | Must | When grime is at or above a defined threshold, the penalty rule is active and visible in the HUD; when grime falls below the recovery threshold, the penalty clears. | `npx vitest run -t FR-004` |
| FR-005 | The player can place one inn on the grid as a second building. | Must | After tavern placement, the player can place exactly one inn on a valid empty grid footprint that does not overlap the tavern or road; invalid placement is refused. | `npx vitest run -t FR-005` |
| FR-006 | The inn provides a distinct service that generates wealth. | Must | The inn accepts visitors by a defined rule and a completed inn service increases wealth by the inn's configured price; the inn does not use tavern stock units. | `npx vitest run -t FR-006` |
| FR-007 | Inn and tavern operate in the same town economy. | Must | Wealth, grime, resident count, and save/load state reflect both buildings in one shared world state; there is no separate economy per building. | `npx vitest run -t FR-007` |
| FR-008 | The player can save the current session locally. | Must | A save action writes one versioned local save containing the session state; the UI confirms success and no network request is made. | `npx vitest run -t FR-008` |
| FR-009 | The player can load a saved session locally. | Must | A load action restores the saved world state and the session continues from that state; loading an invalid or missing save shows an error and leaves the current session unchanged. | `npx vitest run -t FR-009` |
| FR-010 | The V2 presentation uses simple art for core entities. | Must | The tavern, inn, road, passerby, and stock locations are rendered with simple art assets or styled sprites (not debug rectangles only), while keeping the map readable at 1280 by 720. | director-judgement |
| FR-011 | The V2 presentation plays simple sound effects for key actions. | Must | Key actions (place building, sale, cleaning, save/load confirmation or error) trigger a short sound effect; sound playback failure does not block simulation. | director-judgement |
| FR-012 | The player can mute and unmute sound effects. | Must | A mute control toggles sound effects off and on during a session; the mute state is visible and defaults to unmuted in a new session. | `npx vitest run -t FR-012` |

## 5. Non-functional requirements

| ID | Statement | Priority | Acceptance criteria | Verify |
|---|---|---|---|---|
| NFR-001 | V2 is desktop-only and does not require touch input. | Must | The game runs in desktop Chrome and Firefox at 1280 by 720 or larger with mouse and keyboard; no touch gesture is required for any V2 action. | director-judgement |
| NFR-002 | The simulation core remains deterministic. | Must | The same seed and the same command sequence produce the same state hash after 1000 ticks in two runs, including grime, inn, and save/load restore paths. | `npx vitest run -t NFR-002` |
| NFR-003 | Every source file remains ASCII only. | Must | A scan of the source tree finds no byte value above 127. | `npx vitest run -t NFR-003` |
| NFR-004 | Save data is versioned and safe to reject when invalid. | Must | Saved data includes a schema version; load rejects unknown or incompatible versions with a user-visible error and does not mutate the current world state. | `npx vitest run -t NFR-004` |
| NFR-005 | V2 keeps a measurable performance baseline. | Should | A 60 second desktop session with tavern, inn, grime active, and sound enabled records frame timing on the stated test machine; results are captured before release. The stated test machine is open (see section 6). | director-judgement |
| NFR-006 | The V2 balancing pass records its comparison against the V1 baseline before release. | Should | A balancing pass note compares the V1 baseline run (seed 1, tavern at 5,5, 3 ale per order, 300 ticks, start 40, hire 25) with the V2 economy, states each tuning change and its reason, and leaves no tuning change without a recorded reason. | director-judgement |

## 6. Risks and assumptions

| Risk | Effect | Mitigation |
|---|---|---|
| Grime rules are too vague before design | Implementation churn or unclear tests | Phase 2 design must define accumulation, reduction, threshold, and penalty as data. |
| Inn overlaps tavern role and confuses the loop | V2 feels wider but not deeper | Inn must have a distinct service rule (FR-006) and no stock-unit dependency. |
| Save/load introduces state corruption | Players lose sessions or see broken state | Versioned schema, invalid-load rejection (NFR-004), and round-trip tests. |
| Simple art and sound add asset/license clutter | Build complexity and unclear provenance | Use simple self-made or clearly licensed assets; record provenance in design/docs. |
| Performance regresses with more entities and audio | Missed frame target | Keep NFR-005 baseline, reuse sprite pooling, and avoid per-frame allocations. |
| Browser/manual checks remain unowned | V1 deployment gaps repeat | Keep Phase 6 checks explicit in lifecycle and TODO. |

| Assumption | Status |
|---|---|
| The V1 NFR-002 / V2 NFR-005 test machine is Chrome on Windows 11, Intel Core i5-8250U, 8 GB RAM, 1920 by 1080. | Settled by D-028 (2026-12-15). Measurement on that machine is still pending. |
| Grime is the first pressure and is represented as one scalar value. | Confirmed by D-027. |
| The inn is the second building in V2. | Confirmed by D-027. |
| Save/load uses local browser storage and no account or network service. | Assumed: confirm in design. |
| Simple art means readable non-placeholder sprites/shapes with a small consistent palette, not final production art. | Assumed: confirm in design. |
| Simple sound effects mean short local audio cues; background music is later. | Confirmed by D-027. |
| V2 stays desktop-only; tutorial and touch input are later versions. | Confirmed by D-027. |
| Eight-direction walking/pathfinding and 2.5D isometric presentation remain open ideas, not confirmed V2 scope. | Open: Director decision needed before design commits. |

## 7. Roadmap and deferred items

| Version | Adds | Why it follows |
|---|---|---|
| V1 | Tavern, passersby, physical stock, one server, wealth, decline to 0 residents | Proves the money and trade loop (closed). |
| V2 | Grime pressure, inn, save/load, simple art, simple sound effects | Deepens the loop with the first pressure and a second building while making sessions persist. |
| V3 | Military, Wealth, Culture, Faith as four pillars, with buildings that convert between them, including the courthouse | Reaches the town scale named in `PROJECT.md`. |
| V4 | Townspeople with needs, goals and traits | Builds the per-person systems the Director asked for. |

Deferred items (named later version or backlog): tutorial (later version), touch input (later version), background music (later version), eight-direction walking and basic pathfinding (V2 backlog, open, not confirmed V2 scope), 2.5D isometric presentation (V2 backlog, open, not confirmed V2 scope), four pillars and courthouse (V3), townspeople with needs, goals and traits (V4), any network or account feature (not planned; a new Director decision is required).

## 8. Process and verification notes

- **Save schema (PR-018 related):** define the save schema, version, and invalid-load rejection rules before save/load code (V2 next step 4). Save data must include a schema version; load rejects unknown or incompatible versions (NFR-004).
- **Art and sound provenance (V2 next step 5):** record which assets are self-made or licensed and where provenance is recorded, before implementation.
- **Traceability matrix (V2 next step 7):** write the V2 traceability matrix early, with a test or manual evidence note for each FR and NFR.
- **Requirements reference check (PR-018):** every cited FR/NFR ID must exist in the requirements docs; run `bun run check-refs`.
- **Play pass (PR-016):** Phase 4 exit includes a short play pass before Evaluation.

## 9. Traceability seeds

- FR-001: `npx vitest run -t FR-001`
- FR-002: `npx vitest run -t FR-002`
- FR-003: `npx vitest run -t FR-003`
- FR-004: `npx vitest run -t FR-004`
- FR-005: `npx vitest run -t FR-005`
- FR-006: `npx vitest run -t FR-006`
- FR-007: `npx vitest run -t FR-007`
- FR-008: `npx vitest run -t FR-008`
- FR-009: `npx vitest run -t FR-009`
- FR-010: Director visual review at 1280 by 720 on desktop
- FR-011: Director audio review of key action cues
- FR-012: `npx vitest run -t FR-012`
- NFR-001: Manual desktop run in Chrome and Firefox at 1280 by 720; no touch required
- NFR-002: `npx vitest run -t NFR-002`
- NFR-003: `npx vitest run -t NFR-003`
- NFR-004: `npx vitest run -t NFR-004`
- NFR-005: Recorded 60 second frame-timing session on the stated test machine
- NFR-006: Director review of the balancing pass note against the V1 baseline measurement

## 10. Evaluation (prepared 2026-12-16)

**Status:** Accepted. The Director confirmed the verdict on 2026-12-16. V2 is closed with the recorded deviations.

### 10.1 Exit-criteria check

| Exit criterion (`AGENTS.md` section 12.1, Phase 5) | Result |
|---|---|
| All Must items implemented | Yes. Grime (T-016), inn (T-017), save/load (T-018), simple sound effects (T-019) and simple art (T-020) are accepted. |
| No known blocker | Partial. NFR-001 (Firefox smoke open; Chrome smoke passed), NFR-005 (frame timing open), NFR-006 (balancing pass note written, Director review pending). |
| Docs match behavior | Yes after this record. The asset-loading defect found during the play pass is fixed and recorded in `docs/traceability.md`. |

### 10.2 Coverage audit

| Measure | Value |
|---|---|
| Requirements in V2 | 12 FR, 6 NFR |
| Requirements with a passing automated test | 10 of 12 FR; 4 of 6 NFR |
| Requirements with manual or partial evidence | FR-004, FR-011, NFR-001 (Chrome smoke, partial), NFR-006 (balancing pass note written, Director review pending) |
| Requirements not checked | NFR-005 |
| Tests in the suite | 74 across 11 files |
| Mutation check | 2/2 killed |
| Browser smoke test | Pass at 1280 by 720 in Chromium after the asset-loading fix |

### 10.3 Metric review

| Metric | Value |
|---|---|
| Test files | 11 |
| Tests | 74, all pass |
| Type check | `bunx tsc --noEmit` exit 0 |
| Build | `bun run build` exit 0 |
| State validation | `validate-state.py` OK |
| Reference check | `check-refs.py` OK |
| Mutation check | 2/2 killed |
| Frame timing | Not measured (NFR-005 open) |
| Bundle size | Not recorded for this run |

### 10.4 User feedback

The browser smoke test was run by the Planner in Chromium at 1280 by 720 on 2026-12-16. It confirmed page load, canvas render, the tavern sprite, the HUD and key help, and a clean console. It also found and fixed the SVG asset-loading defect. A second Chrome smoke on 2026-12-16 (session 17) re-confirmed the same result with no console errors. Director play feedback, Director visual review of the art beyond AC-7, and Director audio review of the cues are still open. No real user reaction beyond the Planner's smoke tests is recorded yet.

### 10.5 SWOT of the delivered increment

| Strength | Weakness |
|---|---|
| All five V2 development tasks are accepted. The first pressure, second building, save/load, sound and simple art are in place. The suite has 74 tests and the mutation check passes. | Frame timing, browser matrix and balancing pass note are open. Sound volume is fixed. Art is simple and intended to improve later. |
| Opportunity | Threat |
| The play pass found a real asset-loading defect before release. The V2 traceability record now gives a baseline for V3. | Open browser and performance checks could repeat the V1 deployment gap if they stay unowned. |

### 10.6 Lessons learned

1. A green gate does not prove a browser load. The asset-loading defect passed every automated check.
2. The play pass (PR-016) earns its place: it found the defect in one browser run.
3. Cold review found five real defects in T-020 round 1, including the same class of "not rendered" issue. Isolated review remains worth its cost.
4. Brief format rules (C8) and handoff lines (C9) need an automated check; proposals PR-025 and PR-026 target them.

### 10.7 Proposal triage

| Proposal | Disposition |
|---|---|
| PR-016 (play pass at Phase 4 exit) | Adopted in this record. |
| PR-017 (layout module) | Adopted earlier (src/layout.ts, T-020). |
| PR-019 (multi-source grime) | Deferred to a later version. |
| PR-020 (settings screen) | Deferred to a later version. |
| PR-021 (background music) | Deferred to a later version. |
| PR-022 (unified UI model) | Deferred to a later version. |
| PR-023 (title screen) | Deferred to a later version. |
| PR-024 (finalize game name) | Deferred to a later version. |
| PR-025 (brief allow-list and report-path check) | Open. Filed from the session 15 process review. |
| PR-026 (chat handoff line for every cold instance) | Open. Filed from the session 15 process review. |

### 10.8 Accepted deviations

| # | Deviation | Owner | Target |
|---|---|---|---|
| 1 | NFR-001 has no Chrome or Firefox start. | Director | Phase 6 |
| 2 | NFR-005 has no frame-timing measurement. | Director | Phase 6 |
| 3 | NFR-006 balancing pass note written on 2026-12-16 (`docs/traceability.md` section 7); Director review pending. | Planner / Director | Before V2 release |
| 4 | FR-011 cues were not heard by the Director. | Director | Audio review |
| 5 | The asset-loading defect was found during the play pass, not by the gate. | Planner | Fixed in `src/main.ts` |

### 10.9 Verdict (confirmed)

**Complete with accepted deviations**, confirmed by the Director on 2026-12-16. All V2 Must items are implemented and accepted. The open items are recorded above with owners and targets (deviations 1-5).
