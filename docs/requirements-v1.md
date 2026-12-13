# Requirements: V1 (Town Seed)

**Status:** Phase 1 draft, waiting for the Director's acceptance.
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

Not evaluated. Phase 5 opens at version close.
