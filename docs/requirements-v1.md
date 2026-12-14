# Requirements: V1 (Town Seed)

**Status:** Accepted in T-001. Design accepted in T-002. V1 evaluated in session 10; see section 11.
**Process:** `AGENTS.md` section 12.1, `docs/orchestration.md`.
**Inputs:** `state/PLAN.md` item 6, `docs/design-inspirations.md`, `TODO.md`, `PROJECT.md`.
**Refs:** none (PR-001: this task creates the FR catalogue it will be traced to).

## 1. Purpose and scope

V1 is the first playable slice of the town game: one small grid district with one road, where the player places a tavern, buys stock from a supplier, moves that stock by hand or with one hired server, and sells food and drink to passersby who need no resident to arrive. The slice proves the money and trade loop that every later system rests on, so the player can earn wealth, gain the first resident, and also decline back to 0 residents while the tavern keeps trading.

In scope: the tavern, passerby trade, physical stock, a supplier, one staff role, wealth, one resident state, and decline. Out of scope: every other building, every other pillar, accumulating pressure, save/load, art, audio, tutorial and touch input. Each deferred item has a named later version in section 9.

`Predecessor: N/A - first version`

## 2. Stakeholders

| Stakeholder | Interest in V1 |
|---|---|
| The Director | Owns the game and plays it. Sets scope, priority and acceptance. |
| The Architect | Writes contracts that carry these IDs and criteria into design and build. |
| The Executor | Builds the slice. Needs every requirement to be testable as written. |
| The Auditor | Checks the evidence against the acceptance criteria before accept. |
| The player | Wants a town that survives, and a first session that reads clearly. |

## 3. Personas and jobs to be done

**Persona: the builder.** A player of management games who wants to build a town that survives. They have played Retail Tycoon 2 and Oxygen Not Included. They want a small loop they can read at a glance, and a reason to care about the next tick.

Jobs to be done:

- When I start a session, I want to place my first building and see trade start, so I know the town is alive.
- When money is short, I want to see where stock and staff cost me, so I can fix the bottleneck.
- When the town loses its residents, I want a way back, so one bad season is not the end.
- When I hire a worker, I want a visible gain and a visible cost, so the choice is a trade, not a free upgrade.

## 4. Benchmark

Retail Tycoon 2 gives V1 its shop loop: a physical chain from supply to storage to shelf to customer to payment, where every link costs money or time, staff are a station plus a recurring wage, and a small efficient store beats a large one you cannot afford to run (`docs/design-inspirations.md` section 1).

Oxygen Not Included gives V1 its design stance on pressure: one cost that only accumulates, delayed consequences, and a spiral with a visible way out. V1 builds no pressure yet, but it must leave room for one, so the loop has to be readable and the decline path has to stay open (`docs/design-inspirations.md` section 2).

## 5. SWOT

**Strengths**

- One small slice with a short chain, so the loop is cheap to build and to tune.
- The tavern earns without residents, so the town always has a floor under it.
- Physical stock makes the bottleneck visible on the map, not only in a panel.

**Weaknesses**

- One building and one staff role is a thin game on its own.
- No pressure means no long game until V2, so retention is untested.
- Placeholder shapes give no feel, so the slice tests the model, not the mood.

**Opportunities**

- The chain from storage to shelf to counter is a base for every later building.
- Wealth and the first resident give the hook for the resident systems in V4.
- The supplier order is a natural home for automation in a later version.

**Threats**

- Tuning a thin loop may hide that the core is boring.
- Scope creep into a second building would delay the first playable build.
- A frame target set now may not hold once pressure and more entities arrive.

## 6. Scope and MoSCoW

| Priority | Item | Version |
|---|---|---|
| Must | One grid district with one road, and tavern placement at the start | V1 |
| Must | Passerby arrival, browsing, buying and payment with no resident | V1 |
| Must | Physical stock units that live in storage, shelf or counter | V1 |
| Must | Hand transfer of stock between those places | V1 |
| Must | Supplier order with a buy price, a delivery cost and a delivery delay | V1 |
| Must | One server role with a hire price and a wage per tick | V1 |
| Must | One wealth number and one resident state | V1 |
| Must | First resident on a wealth threshold | V1 |
| Must | Decline to 0 residents while the tavern keeps trading | V1 |
| Should | Server moves stock from storage to the shelf on its own | V1 |
| Should | A visible countdown for a delivery in transit | V1 |
| Could | A second item type on the shelf | V1 if cheap |
| Could | A visible sales total for the session | V1 if cheap |
| Won't | A second building (inn or market) | V2 |
| Won't | One accumulating pressure | V2 |
| Won't | Military, Culture and Faith as pillars | V3 |
| Won't | Courthouse and the other pillar buildings | V3 |
| Won't | Townspeople with needs, goals and traits | V4 |
| Won't | Save and load | V2 (assumed: confirm) |
| Won't | Art, audio, tutorial, touch input | V2 (assumed: confirm) |

## 7. Requirements

### 7.1 Functional requirements

| ID | Statement | Priority | Acceptance criteria | Verify |
|---|---|---|---|---|
| FR-001 | The player places the tavern on the grid at the start of a session. | Must | One placement action places exactly one tavern, and the session starts only after that placement. | director-judgement |
| FR-002 | The district has one small grid of buildable tiles and one road. | Must | A new session shows a grid of at least 8 by 8 tiles and exactly one road; a placement outside the grid is refused. | `npx vitest run -t FR-002` |
| FR-003 | Passersby arrive on the road at a rate that needs no resident. | Must | With 0 residents and no staff, passersby spawn on the road and arrivals per tick is greater than 0. | `npx vitest run -t FR-003` |
| FR-004 | A passerby walks to the tavern, browses the shelf and picks one item. | Must | A passerby at the counter selects one item that exists on the shelf, and selects nothing when the shelf is empty. | `npx vitest run -t FR-004` |
| FR-005 | A passerby pays the sell price of the bought item and then leaves. | Must | Wealth rises by the sell price of the item, and that one stock unit leaves the counter. | `npx vitest run -t FR-005` |
| FR-006 | Each stock unit is an entity with one item type and one place. | Must | Every stock unit is in exactly one place out of storage, shelf and counter, and no unit is in two places. | `npx vitest run -t FR-006` |
| FR-007 | The player moves stock between storage, shelf and counter by hand. | Must | One hand move takes one unit from the source place to the target place in the same tick, so the source count drops by 1 and the target count rises by 1. | `npx vitest run -t FR-007` |
| FR-008 | The player buys stock from a supplier at a buy price per unit. | Must | An order for N units of one item lowers wealth by N times the buy price of that item, and an order that costs more than wealth is refused. | `npx vitest run -t FR-008` |
| FR-009 | A supplier delivery costs time and arrives after a set number of ticks. | Should | Ordered stock enters storage on the arrival tick and not before, and the order shows the ticks still to wait. | `npx vitest run -t FR-009` |
| FR-010 | The player hires one server, and the server costs a wage every tick. | Must | Hiring the server lowers wealth by the hire price, and each tick with the server hired lowers wealth by the wage. | `npx vitest run -t FR-010` |
| FR-011 | The hired server moves stock from storage to the shelf and serves the counter. | Should | With a server hired and stock in storage, the shelf count rises with no player input, and it does not rise with the server fired. | `npx vitest run -t FR-011` |
| FR-012 | Wealth is one town number, shown on screen. | Must | The town holds exactly one wealth value, every payment changes it, and the value is visible during play. | `npx vitest run -t FR-012` |
| FR-013 | The first resident arrives when the tavern earns a set amount. | Must | The resident count goes from 0 to 1 on the tick the threshold is met, and stays at 0 below the threshold. | `npx vitest run -t FR-013` |
| FR-014 | The town can decline to 0 residents and the tavern keeps trading with passersby. | Must | With residents at 0 and stock on the shelf, passersby still arrive and still buy, and no game over screen appears. | director-judgement |

### 7.2 Non functional requirements

| ID | Statement | Priority | Acceptance criteria | Verify |
|---|---|---|---|---|
| NFR-001 | The simulation core runs with no import of the game engine or the browser. | Must | The core tests pass with no engine package loaded, and no core file imports the engine or touches the document object. | `npx vitest run -t NFR-001` |
| NFR-002 | The game holds 60 fps in the tavern district on the stated test machine. | Must | A 60 second session on Chrome 120, Windows 11, Intel Core i5-8250U, 8 GB RAM and 1920 by 1080 pixels records a mean of 60 fps or more. | director-judgement |
| NFR-003 | The tick is deterministic. | Must | The same seed and the same input commands give the same state hash after 1000 ticks on two runs. | `npx vitest run -t NFR-003` |
| NFR-004 | V1 has no save or load. | Must | The build shows no save or load control, and the code writes no storage key. | `npx vitest run -t NFR-004` |
| NFR-005 | Every source file is ASCII only. | Must | A scan of the source tree finds no byte above 127. | `npx vitest run -t NFR-005` |
| NFR-006 | V1 runs in a desktop browser only. | Must | The game starts in Chrome and Firefox at 1280 by 720 pixels or larger with no plugin, and touch input is not required. | director-judgement |

## 8. Risks and assumptions

| Risk | Effect | Mitigation |
|---|---|---|
| A thin loop is boring even when it works | V1 gives no evidence that the game is fun | Keep the chain short and test it with the Director in one session before V2 |
| No pressure in V1 means no long game | Players stop after one session | Roadmap names pressure for V2; the slice must leave a place for it |
| Tuning the wage or the threshold takes many passes | Schedule slip in Phase 2 | Keep every conversion and price in data, not code |
| The 60 fps target may not hold once V2 adds entities | Rework of the renderer | Measure a baseline in V1 and record the machine |
| Passerby trade may hide a broken resident loop | Decline and recovery go untested | FR-014 is a Must with a direct test |

| Assumption | Status |
|---|---|
| The test machine for NFR-002 is Chrome 120 on Windows 11, Intel Core i5-8250U, 8 GB RAM. | assumed: confirm |
| Save, load, art, audio, tutorial and touch input belong to V2. | assumed: confirm |
| The first resident threshold is a wealth value the player can see. | assumed: confirm |
| The tavern keeps trading when residents reach 0. | assumed: confirm |

## 9. Roadmap

| Version | Adds | Why it follows |
|---|---|---|
| V1 | Tavern, passersby, physical stock, one server, wealth, decline to 0 residents | Proves the money and trade loop |
| V2 | One accumulating pressure, plus a second building (inn or market), save/load and polish | Gives the long game its first pressure |
| V3 | Military, Wealth, Culture and Faith as four pillars, with buildings that convert between them, including the courthouse | Reaches the town scale in `PROJECT.md` |
| V4 | Townspeople with needs, goals and traits, one system for each aspect | Builds the model the Director asked for |

## 10. Traceability seeds

| ID | Planned test or evidence |
|---|---|
| `FR-001` | `npx vitest run -t FR-001` plus one Director session note on placement |
| `FR-002` | `npx vitest run -t FR-002` |
| `FR-003` | `npx vitest run -t FR-003` |
| `FR-004` | `npx vitest run -t FR-004` |
| `FR-005` | `npx vitest run -t FR-005` |
| `FR-006` | `npx vitest run -t FR-006` |
| `FR-007` | `npx vitest run -t FR-007` |
| `FR-008` | `npx vitest run -t FR-008` |
| `FR-009` | `npx vitest run -t FR-009` |
| `FR-010` | `npx vitest run -t FR-010` |
| `FR-011` | `npx vitest run -t FR-011` |
| `FR-012` | `npx vitest run -t FR-012` |
| `FR-013` | `npx vitest run -t FR-013` |
| `FR-014` | `npx vitest run -t FR-014` plus one Director session note on decline |
| `NFR-001` | `npx vitest run -t NFR-001` |
| `NFR-002` | Recorded frame measurement on the stated machine |
| `NFR-003` | `npx vitest run -t NFR-003` |
| `NFR-004` | `npx vitest run -t NFR-004` |
| `NFR-005` | `npx vitest run -t NFR-005` |
| `NFR-006` | Manual start in Chrome and Firefox at 1280 by 720 pixels |

## 11. Evaluation

**Date:** 2026-12-14. **Evaluator:** Planner (session 10). **Owner of the verdict:** the Director.

### 11.1 Exit criteria check

| Requirement | Evidence | State |
|---|---|---|
| FR-001 to FR-014 | `docs/traceability.md` section 1: 14 of 14 have a passing test; the two Director play notes were given on 2026-12-14 (section 11.4) | met, notes recorded |
| NFR-001 | core-guard test passes | met |
| NFR-002 | no frame measurement | **not met** |
| NFR-003 | rng tests pass, including a golden value | met |
| NFR-004 | guard test added in T-010, probe confirmed | met |
| NFR-005 | ASCII guard passes | met |
| NFR-006 | no Chrome or Firefox session | **not met** |
| M5 playable V1 (PLAN.md) | the Director played the build on 2026-12-14; the notes found two view defects, fixed in T-011 | met, the fix is unseen by the Planner |

### 11.2 Coverage audit

32 tests across 5 files cover 16 of 20 requirements with an automated check. Two items still rest on manual evidence: NFR-002 and NFR-006. FR-001 and FR-014 got their Director play notes on 2026-12-14. The mutation check (PR-014) confirms the suite is not vacuous: raising the sell price breaks it.

### 11.3 Metrics

| Metric | Value |
|---|---|
| Tests | 32, all pass |
| Requirements with a passing test | 16 of 20 |
| Type check | exit 0 |
| Build | exit 0, 1205 kB JS (322 kB gzip) |
| Mutation check | pass |
| Director play sessions of V1 | 1 (2026-12-14) |

### 11.4 User feedback

The Director played the build on 2026-12-14 (`bun run dev`, several minutes of play) and gave three notes. They are recorded here in the Director's sense, not as a quote.

| # | Note | Reading | Action |
|---|---|---|---|
| 1 | Placement could be better. The Director did not know the click sets the top-left corner, and asked for a green-red ghost. | FR-001: the placement step does not show what it will do. This is a real view defect. | Fixed in T-011: a green or red footprint follows the pointer, and the hint names the anchor. |
| 2 | Wealth stopped at 47 after a few minutes of play. | FR-012 and FR-010: one sale is 40 + 7 = 47. With no server hired the counter never refills, so the loop stops. The key help that names the server was drawn at y=560 on a 408 pixel canvas, so the player never saw it. | Fixed in T-011: the help sits inside the canvas, and the HUD names the next action. |
| 3 | Townspeople walk on four directions and should walk on eight, with basic pathfinding. The look could be a 2.5D isometric view like Don't Starve Together. | Design direction, not a V1 defect. | Backlog for V2. DST is added to `docs/design-inspirations.md` section 7, and D-024 records the direction. |

The play pass reached no decline: wealth never went below the start of 40 in the minutes played, so the decline path was not observed. FR-014 stays at its test evidence plus note 2, which is why the note is recorded and not treated as a pass.

Note 4 came after the T-011 fix: **the server is expensive to maintain and the economy is not sustainable yet.** The Planner measured it in the core, not in the view.

| Run (seed 1, tavern at 5,5, 3 ale per order, 300 ticks) | Server quits | Sales | Wealth at tick 300 |
|---|---|---|---|
| Start 40, hire 25, wage 1 (today) | tick 7 | 3 | 3 (frozen from tick 50) |
| Start 60, hire 25, wage 1 | never | 110 | 163 |
| Start 40, hire 15, wage 1 | tick 15 | 4 | 3 (frozen) |
| Start 40, orders of 10 instead of 3 | tick 37 | 3 | 0 (frozen) |

**Cause.** Hire 25 from 40 leaves 15. The first order costs 9, so 6 coins remain, and the wage of 1 per tick spends them by tick 6. The server quits at 0, one tick before income starts; the first sale lands at tick 13. With no server, the counter and the shelf do not refill, so trade stops. The loop is profitable in steady state (about 1.7 coins per tick before the wage); it dies in the start-up window.

**Second trap.** Browsing needs stock on the shelf, and the sale takes the unit from the counter. So an empty shelf stops all sales even when the counter is full. The server keeps both stocked; a player without a server must press 1 and 2. The HUD prompt now names that move.

**Withdrawn by the Director on 2026-12-14.** The note is retracted: the current cost has the right balance of difficulty and convenience in play. No tuning change is made. PR-015 is withdrawn. The measurement table stays as the V2 baseline for any later tuning, because it shows where the start-up window is and how far a player can get without a server.

**What the notes say about the build:** the core loop is correct, but the screen did not tell the player what to do next. That is the V1 lesson, and it cost one task to fix. The start-up budget is tight by design and is accepted.

### 11.5 SWOT of the increment

**Strengths.** The money and trade loop runs end to end, is deterministic, and is guarded by 32 tests with no engine import. The view shows the chain as physical stock on a grid, so the loop is readable.

**Weaknesses.** The loop is thin and unplayed. One item, one building, one role. Draw churn grows with tokens because the view recreates sprites every tick.

**Opportunities.** The chain is the base for every later building. The supplier is a natural home for automation. The resident state is the hook for V4.

**Threats.** Tuning a thin loop may hide that the core is boring. The 1205 kB bundle may hurt first load on a weak machine, and NFR-002 is unmeasured.

### 11.6 Lessons

1. A green gate never proves a requirement is met. NFR-004 was a Must with no test, and the traceability pass found it only by checking each ID against a real test name.
2. Work that lands outside a contract costs more later. The view layer shipped in session 9 and had to be documented backwards.
3. The mutation probe is the cheapest proof that a check is real. The NFR-004 guard was proven with one planted call.

### 11.7 Proposal triage

| Proposal | Outcome |
|---|---|
| PR-002 state validator | adopt in V2: this session found stale `PLAN.md`, `TODO.md` and `lifecycle.md` text |
| PR-008 real test names and traceability | done (`docs/traceability.md`) |
| PR-014 mutation check as a standing step | done (`scripts/mutation-check.sh`); adopt as a standing audit item |
| PR-005 canonical JSON in the spec | defer to the next spec version |
| PR-012 C7 to C9 command write-down | defer to the next spec version |
| PR-006 confirm V2 boundary assumptions | adopt: still open, blocks V2 scope |
| PR-004 benchmark of five or six sims | defer to V2 design |

### 11.8 Accepted deviations

| # | Deviation | Reason | Owner | Target |
|---|---|---|---|---|
| 1 | NFR-002 not measured | No session on the stated machine in this phase | Director | Phase 6 |
| 2 | NFR-006 not tested in a browser | Same | Director | Phase 6 |
| 3 | FR-014 has test evidence only; the play pass did not reach a decline | Wealth never fell below 40 in the session played | Director | V2 play pass, or a later decline test |
| 4 | The view layer (T-009) landed before its contract | Built in session 9 without a task; documented in session 10 with a full gate rerun | Planner | Recorded in `DECISIONS.md` D-023 |
| 5 | The play pass found two view defects: the key help was outside the canvas, and placement had no preview | The defects passed the gate and the guards; only a player could see them | Planner | Fixed in T-011; the new look is unchecked by the Planner |
| 6 | Eight-direction walking with pathfinding, and the 2.5D isometric look | Director direction from the play pass; both change movement and the camera | Director | V2 (D-024) |
| 7 | The economy is balanced by first-session judgement only | A difficulty assessment and a balancing pass are still to come; the Director kept the current numbers for now (D-025) | Director | V2 balancing pass |

### 11.9 Verdict

**Complete with accepted deviations.** Every Must FR has a passing test; one Must NFR (NFR-004) was closed this session; the remaining gaps are manual checks that need the Director and do not change the code. The build is not a shippable game: it is the V1 core with a debug view.

The verdict was proposed before the play pass. The play pass then found two view defects, recorded in section 11.8 rows 5 and 6. T-011 fixed both, and the suite, the type check and the build pass again. The Director played the fixed build and said it looks good, so the screen checks that the Planner could not make are now made.

**Record.** The Director confirmed this verdict in chat on 2026-12-14, after playing the fixed build: "The build looks good and the economy stays as it is for the time being (pending gameplay difficulty assessment and balancing in the future)." `PROJECT.md` P1 makes the Director the only authority on acceptance, so V1 is closed with this verdict. The Planner did not write the confirmation; the Director did.
