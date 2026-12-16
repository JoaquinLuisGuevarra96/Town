# Design: V1 (Town Seed)

**Status:** Phase 2 draft, awaiting Director acceptance.
**Process:** `AGENTS.md` section 12.1; `docs/orchestration.md` v2.2.
**Inputs:** `docs/requirements-v1.md`; `docs/design-inspirations.md`; `state/PLAN.md` section 6.
**Contract:** T-002, version 1.
**Refs:** FR-001 through FR-014; NFR-001 through NFR-006.
**Text rule:** ASCII only (NFR-005). Every non-ASCII glyph is forbidden in source and in this document.

---

## 0. Purpose and reading guide

This document is the Phase 2 design for V1. It turns the 14 functional requirements and 6
non-functional requirements in `docs/requirements-v1.md` into a buildable shape: architecture,
data, API, user flows, visual system, threat model, tests, and rollback.

| Section | Question it answers |
|---|---|
| 1 | What is V1 trying to prove, and in what order do we build it? |
| 2 | How is the code layered, and which alternatives were rejected? |
| 3 | What state exists, and what invariants hold? |
| 4 | What can the player and the renderer call, and what comes back? |
| 5 | What does the player see and do, step by step? |
| 6 | What are the visual tokens and the map language? |
| 7 | What can go wrong, and what is out of scope? |
| 8 | How is every requirement verified? |
| 9 | How do we change or undo this safely? |
| 10 | What is reserved for V2, V3 and V4? |
| 11 | Where is each FR and NFR handled? |
| 12 | What is assumed, risky or still open? |

**Design stance.** Simulation first, data over code, readable on the map, and a visible build
early. The core is a pure, deterministic, engine-free simulation (NFR-001, NFR-003). The screen
is a replaceable adapter. V1 has one building (tavern), one staff role (server), one wealth
number and one resident state (FR-012, FR-013).

---

## 1. Goals, non-goals and the feel-first build path

### 1.1 Goals

1. Prove the money and trade loop: supply -> storage -> shelf -> counter -> passerby -> wealth.
2. Keep the core usable with no engine and no browser (NFR-001).
3. Make every state readable at a glance on the map, not only in a panel.
4. Make the first resident and the decline back to 0 residents legible and non-fatal
   (FR-013, FR-014).
5. Ship a visible, playable slice early without waiting for the full simulation (feel-first,
   T-002 constraint).
6. Leave an explicit, empty place for the V2 pressure system without building it now.

### 1.2 Non-goals

- No second building, no pressure rule, no pillar other than wealth.
- No save or load (NFR-004).
- No art, audio, tutorial or touch input.
- No multiplayer, accounts, telemetry or network calls.
- No pathfinding, physics engine, ECS library or new dependency.
- No game code in this task. This document is the artifact; the scaffold is T-003.

### 1.3 Feel-first build path

The build lands in three vertical slices. Each slice is demoable on its own, and each keeps
the core engine-free.

| Slice | Player-visible result | Requirements |
|---|---|---|
| S1: First sale | Grid and road, tavern placement, one passerby walking in, one sale, wealth on screen | FR-001, FR-002, FR-003, FR-004, FR-005, FR-012 |
| S2: Stock chain | Storage, shelf and counter tokens; hand moves; supplier order and countdown | FR-006, FR-007, FR-008, FR-009 |
| S3: Help and town state | Hire and fire the server; resident arrival; decline to 0 and continued trade | FR-010, FR-011, FR-013, FR-014 |

S1 is the earliest feel test. Placeholder rectangles are acceptable. If S1 is not readable,
the rest of the slice will not rescue it. S2 and S3 reuse the same core and add commands, not
a second architecture.

---

## 2. Architecture

### 2.1 Architecture options and rejected alternatives

| Option | Shape | Verdict |
|---|---|---|
| A. Headless core plus thin adapter | Pure TypeScript simulation in `src/core`; renderer and UI consume a view model and send commands | **Chosen.** Meets NFR-001, NFR-003 and NFR-004 by construction; cheap to test; engine can be replaced without touching rules |
| B. Engine-owned logic | Phaser scenes hold state, movement and economy; tests boot the engine | Rejected. Violates NFR-001, makes NFR-003 hard to prove, and couples tuning to rendering |
| C. Third-party ECS or state library | Add an ECS/state dependency for entities and systems | Rejected. A new dependency for one building and tens of entities is waste; the standard library is enough |
| D. Simulation in a Web Worker | Worker owns the world; main thread sends messages | Rejected for V1. Adds serialization and ordering complexity with no performance need at this scale; may be revisited if NFR-002 needs it later |
| E. Server-authoritative simulation | A server owns state and clients send intents | Rejected. V1 is a local single-player browser slice; there is no account, network or anti-cheat requirement |
| F. Scenario-first prototype only | Build scripted demos without a simulation core | Rejected. Would not prove FR-003 to FR-014 or NFR-003, and would be thrown away |

The chosen option does borrow one idea from event systems: every player intent is a command
and every outcome is an event. That gives deterministic replay and clean renderer feedback
without adding a dependency.

### 2.2 Layer diagram

```
+------------------------------- browser -------------------------------+
|  input (pointer, keys)        renderer (engine adapter)     HUD (DOM) |
|            \                         ^                         ^      |
|             v                        | view model              |      |
|        command adapter -------------> app loop <----------------+      |
|                                         |  fixed step                 |
|                                         v                             |
|                         +-------------------------------+             |
|                         |        pure core              |             |
|                         |  state, commands, systems,    |             |
|                         |  content data, seeded RNG,    |             |
|                         |  state hash                   |             |
|                         +-------------------------------+             |
+-----------------------------------------------------------------------+
```

### 2.3 Modules and dependency rule

| Module | Responsibility | May import |
|---|---|---|
| `src/core` | World state, command validation, tick systems, events, hash | `src/content` only; no engine, DOM, storage or wall clock |
| `src/content` | Item, building, staff, supplier, resident and spawn tuning as data | nothing (plain data) |
| `src/app` | Composition root, fixed-step loop, command queue, save-free session lifecycle | core, renderer, ui |
| `src/render` | Engine adapter: draw the view model, interpolate positions, play feedback | view-model types, engine |
| `src/ui` | HUD, buttons, prices, countdown, rejection text | view-model types, core command types |
| `tests` | Unit, determinism, guard and integration tests | any module under test |

Dependency direction is one way: `core` never imports `app`, `render` or `ui`. A guard test
enforces the rule (NFR-001).

The intended stack from the stack plan (TypeScript, Vite, Phaser, Vitest) is not added by this
task. The renderer sits behind an adapter so the engine choice cannot leak into the core.

### 2.4 Time: fixed tick, free render

- The simulation advances in fixed logical ticks. Default `ticksPerSecond = 1` (one second
  per tick); this is data, not a hard constant.
- The renderer runs at display rate (target 60 fps, NFR-002) and interpolates positions from
  the previous and current tick. A passerby that moves one tile per tick still glides.
- The app keeps an accumulator. It runs at most 5 catch-up steps per frame; excess time is
  dropped rather than spiralling. A hidden tab does not accumulate unbounded ticks.
- The core never reads `Date.now`, `performance.now` or `requestAnimationFrame`. Only the app
  loop reads a clock, and it never passes time into the core (NFR-003).

Rationale: a 1 Hz tick keeps money integer, makes wages and delivery cheap to reason about,
and leaves plenty of frame budget for rendering (NFR-002). If testing shows a choppy feel,
`ticksPerSecond` and the per-tick rates move together as data.

### 2.5 Determinism by construction

- One seeded PRNG (xorshift32 or equivalent, implemented in-repo) stored in `World.rngState`.
  No `Math.random`.
- Money is integer coins. No floating point in the economy.
- Entity ids are integers from monotonic counters. Arrays are ordered by id; systems do not
  depend on object or map insertion order.
- Commands are applied in the order the adapter sends them. A replay records `(tick, command)`
  pairs and applies them at the same boundaries.
- The state hash is computed over canonical state (section 3.6), not over arrays in memory
  order or render-only data.
- NFR-003 test: same seed and the same scripted commands produce the same hash after 1000
  ticks on two independent runs.

### 2.6 Performance shape (NFR-002)

- Core cost is linear in stock units, passersby and open orders. V1 caps all three.
- The renderer uses static layers for grid and road, a dynamic layer for entities, and sprite
  pools. No allocation per frame in the draw path.
- Text is updated on state change, not every frame.
- Only the tavern district is rendered; no world streaming.
- Target: mean 60 fps or more for a 60 second session on the stated test machine. The design
  preserves headroom for V2 by keeping the simulation cheap and the draw count small.

### 2.7 Engine-free enforcement

- `src/core` and `src/content` contain no import of the engine, `window`, `document`,
  `localStorage`, `sessionStorage`, `indexedDB`, `fetch` or `WebSocket`.
- A guard test reads every core file and fails on a forbidden import or identifier.
- A second guard runs the core test suite in the Node environment, where `window` and
  `document` are undefined. Passing there is evidence for NFR-001.

### 2.8 V2 pressure hook

V2 pressure is a place, not a feature. Three hooks exist and stay inert in V1:

1. `World.pressure` is typed `null` in V1. V2 replaces it with one scalar.
2. The tick pipeline has a named `pressure` phase, last after economy and residents. V1
   registers a no-op for it.
3. The HUD reserves one hidden slot for a pressure readout; it renders nothing in V1.

No pressure rule, tuning or content is designed here. The Director has deferred the choice of
unrest, grime, debt or decay to V2 (`docs/design-inspirations.md` section 5).

---

## 3. Data model

### 3.1 Conventions

- Money is an integer number of coins. Wealth never goes below 0.
- Tiles are integer `{x, y}` coordinates with the origin at the top left.
- Entity ids are positive integers, unique per entity type within a session.
- The world is JSON-serializable plain data. No class instances, functions or engine objects
  live in it. This is not persistence (NFR-004); it keeps tests, hashing and future save/load
  cheap.
- `schemaVersion` is `1` for V1. It is an in-memory marker for future migration, not a save
  file.

### 3.2 Core types (design notation, not game code)

```ts
type Place = "storage" | "shelf" | "counter";
type SessionPhase = "placing" | "trading";
type ItemId = string;
type PasserbyStage = "walking" | "browsing" | "waiting" | "paying" | "leaving";

interface Tile { x: number; y: number; }

interface Grid {
  width: number;         // default 12
  height: number;        // default 9
  roadRow: number;       // default 8, the single road
}

interface Tavern {
  anchor: Tile;          // top-left of a 2 x 2 footprint
  width: number;         // default 2
  height: number;        // default 2
}

interface StockUnit {
  id: number;
  itemId: ItemId;
  place: Place;          // exactly one place
}

interface SupplierOrder {
  id: number;
  itemId: ItemId;
  quantity: number;
  unitBuyPrice: number;
  totalCost: number;     // quantity * unitBuyPrice
  orderedAtTick: number;
  arriveAtTick: number;
}

interface StaffState {
  hired: boolean;
  hirePrice: number;
  wagePerTick: number;
}

interface ResidentsState {
  count: number;                 // 0 or 1 in V1
  firstArrivalDone: boolean;     // first-arrival event only
  belowStaySinceTick: number | null;
}

interface Passerby {
  id: number;
  stage: PasserbyStage;
  tile: Tile;
  path: Tile[];                  // spawn to tavern entrance
  pathIndex: number;
  chosenItemId: ItemId | null;
  waitTicks: number;
}

interface World {
  schemaVersion: 1;
  tick: number;
  seed: number;
  rngState: number;
  phase: SessionPhase;
  grid: Grid;
  tavern: Tavern | null;
  wealth: number;                // the one town wealth number
  stock: StockUnit[];
  nextStockId: number;
  order: SupplierOrder | null;   // at most one open order in V1
  staff: StaffState;
  residents: ResidentsState;
  passersby: Passerby[];
  nextPasserbyId: number;
  pressure: null;                // V2 hook, no behavior in V1
  stats: { salesCount: number; coinsEarned: number }; // Could item, cheap to keep
}
```

`stats` supports the optional "visible sales total" in the requirements (Could, V1 if cheap).
The world does not contain UI state, camera, hover or animation timers.

### 3.3 Content data

All tuning lives in `src/content`, never in system code. A change to a price or rate is a data
change with a regression test.

| Key | Default (provisional) | Used by |
|---|---|---|
| `tick.ticksPerSecond` | 1 | app loop, NFR-003 |
| `economy.startWealth` | 40 | FR-012 |
| `economy.residentArriveWealth` | 100 | FR-013 |
| `economy.residentStayBelowWealth` | 70 | FR-014 |
| `economy.residentLeaveDelayTicks` | 40 | FR-014 |
| `economy.tavernPlacementCost` | 0 | FR-001 |
| `item.ale.buyPrice` | 3 | FR-008 |
| `item.ale.sellPrice` | 7 | FR-005 |
| `supplier.deliveryTicks` | 8 | FR-009 |
| `supplier.minQuantity` | 1 | FR-008 |
| `supplier.maxQuantity` | 20 | FR-008 |
| `staff.hirePrice` | 25 | FR-010 |
| `staff.wagePerTick` | 1 | FR-010 |
| `tavern.shelfCapacity` | 12 | FR-007, FR-011 |
| `tavern.counterCapacity` | 3 | FR-007, FR-011 |
| `passerby.spawnChancePerMille` | 350 | FR-003 |
| `passerby.maxAlive` | 8 | FR-003, NFR-002 |
| `passerby.ticksPerTile` | 1 | FR-004 |
| `passerby.patienceTicks` | 5 | FR-004 |
| `tax` / `fees` | none | out of scope |

The delivery cost in the requirements is the total money spent on an order:
`quantity * unitBuyPrice`. The time cost is `deliveryTicks`. V1 does not add a separate
shipping fee; that would be a V2 content decision.

A second item type is a Could. The content table supports any number of items with no code
change; V1 ships one (`ale`) so the loop stays readable. The second item is not a commitment.

### 3.4 Invariants

These hold after every command and every tick. Tests assert them, and a debug build asserts
them at the end of each step.

| ID | Invariant | Requirement |
|---|---|---|
| I1 | `phase === "placing"` implies `tavern === null`; `phase === "trading"` implies `tavern !== null`. | FR-001 |
| I2 | The tavern footprint is inside the grid and covers no road tile. | FR-002 |
| I3 | There is exactly one road row and exactly one tavern after placement. | FR-002 |
| I4 | `wealth` is a non-negative integer and is the only wealth value in the world. | FR-012 |
| I5 | Every `StockUnit` has exactly one `place` in `storage`, `shelf` or `counter`. | FR-006 |
| I6 | Stock counts per place never exceed storage (unbounded), shelf capacity or counter capacity. | FR-007, FR-011 |
| I7 | Every stock unit references an item that exists in content. | FR-006, FR-008 |
| I8 | At most one supplier order is open; `totalCost === quantity * unitBuyPrice`. | FR-008, FR-009 |
| I9 | `residents.count` is 0 or 1. | FR-013, FR-014 |
| I10 | Passerby ids and stock ids are unique and monotonic. | FR-003, FR-006 |
| I11 | The world contains no function, class instance, DOM node or engine object. | NFR-001 |
| I12 | `pressure === null` while the V1 build is active. | V2 hook |

### 3.5 Place semantics

| Place | Holds | Depletes when |
|---|---|---|
| Storage | Bulk stock from supplier deliveries | Server or hand move removes one unit |
| Shelf | Browsable display stock | Hand move or server move to counter removes one unit |
| Counter | Checkout stock | A paying passerby consumes one unit (FR-005) |

A passerby browses the shelf for an item type (FR-004). The sale consumes one unit of that
type from the counter (FR-005). If the shelf has a type but the counter has no matching unit,
the passerby waits up to `patienceTicks`, then leaves without buying. This keeps the counter
meaningful and makes the server's counter service visible (FR-011).

### 3.6 State hash

`hashState(world)` builds a canonical string:

- object keys sorted lexicographically;
- arrays sorted by entity id, except `path`, which is ordered;
- integers in base 10; no whitespace;
- only simulation state, never render or UI state.

The string is hashed with an in-repo FNV-1a 64-bit implementation using `BigInt`, rendered as
16 lowercase hex characters. No dependency is added. The hash is used by NFR-003 and debug
logs. Tests compare two runs to each other, not to a frozen golden hash, so content tuning
does not cause false failures.

### 3.7 No persistence

V1 writes no storage key and has no save or load control (NFR-004). Closing or reloading the
tab discards the session. `schemaVersion` and the plain-data world exist to make V2 save/load
a serializer, not a rewrite. A guard test scans renderer and app code for storage APIs.

---

## 4. API contract

### 4.1 Public core surface

```ts
createSession(seed: number, content: Content): World
applyCommand(world: World, command: Command): CommandResult
step(world: World): StepResult
viewModel(world: World): ViewModel
hashState(world: World): string
```

- `createSession` returns a world in `placing` phase, with the tavern absent and start wealth
  set from content.
- `applyCommand` validates and applies one intent immediately. It does not advance time.
- `step` advances exactly one tick and returns the next world plus ordered events.
- `viewModel` derives a read-only snapshot for the renderer and HUD. It never exposes mutable
  world arrays.
- `hashState` is defined in section 3.6.

`applyCommand` and `step` are implemented as pure functions returning `{ world, events }`.
The app loop swaps the returned world. This keeps tests simple and replay exact.

### 4.2 Commands

| Command | Payload | Preconditions | Effect | Rejections | Refs |
|---|---|---|---|---|---|
| `place-tavern` | `{ tile }` | phase `placing`; footprint inside grid; no road overlap | Creates the tavern; sets phase `trading`; emits `TavernPlaced` | `OUT_OF_BOUNDS`, `ON_ROAD`, `ALREADY_PLACED` | FR-001, FR-002 |
| `move-stock` | `{ itemId, from, to }` | phase `trading`; `from !== to`; one matching unit exists; target below capacity | Same stock unit changes place in one command; emits `StockMoved` | `NO_STOCK`, `SAME_PLACE`, `SHELF_FULL`, `COUNTER_FULL` | FR-006, FR-007 |
| `buy-stock` | `{ itemId, quantity }` | phase `trading`; no open order; quantity in range; `quantity * buyPrice <= wealth` | Debits total cost; creates order; emits `OrderPlaced` | `INVALID_QUANTITY`, `ORDER_PENDING`, `INSUFFICIENT_WEALTH`, `UNKNOWN_ITEM` | FR-008, FR-009 |
| `hire-server` | none | phase `trading`; not hired; `wealth >= hirePrice` | Debits hire price; sets hired; emits `ServerHired`; wage starts next tick | `ALREADY_HIRED`, `INSUFFICIENT_WEALTH` | FR-010 |
| `fire-server` | none | hired | Sets hired false; wage stops; emits `ServerFired` | `NOT_HIRED` | FR-011 |

Every rejection returns the unchanged world plus `{ ok: false, code, message }`. A rejection
never spends money, moves stock or changes phase. `message` is short static text for the HUD;
it contains no user input.

`move-stock` takes an item type, not a unit id. The core picks the lowest-id matching unit for
determinism; the player thinks in item types. FR-006 still holds because exactly one unit
changes place.

### 4.3 Tick order

`step` runs these phases in this fixed order:

1. `tick += 1`.
2. `spawn`: passersby may spawn on the road if `phase === "trading"` and
   `passersby.length < maxAlive` (FR-003). Spawn uses the seeded PRNG.
3. `browse-and-buy`: each passerby moves, browses, waits or pays (FR-004, FR-005).
4. `delivery`: an order whose `arriveAtTick` equals the current tick adds its units to storage
   (FR-009).
5. `server`: the hired server moves at most one unit, counter first, then shelf (FR-011).
6. `wages`: a hired server costs `wagePerTick`; if wealth is below the wage, the server quits
   unpaid (FR-010).
7. `residents`: arrival at or above the threshold; decline below the stay threshold for the
   delay (FR-013, FR-014).
8. `pressure`: no-op in V1 (V2 hook).
9. `settle`: prune finished passersby, fill stats, assert invariants in test/debug builds.

Order is part of the contract. Sales land before wages, so a sale can pay the wage in the same
tick. Delivery lands before the server acts, so new stock can move on arrival. Resident state
is evaluated after all money changes, so the displayed threshold is truthful.

### 4.4 Events

Events are ordered, immutable and carry `tick` plus entity ids:

`TavernPlaced`, `PasserbySpawned`, `PasserbyBrowsed`, `SaleMade`, `PasserbyLeft`,
`StockMoved`, `OrderPlaced`, `OrderArrived`, `ServerHired`, `ServerFired`, `WagePaid`,
`ServerQuitUnpaid`, `ResidentArrived`, `ResidentLeft`, `CommandRejected`.

The renderer uses events for feedback only: coin pop, order countdown change, hire flash,
resident threshold pulse. Events never drive simulation state. A missed event can affect
presentation but not correctness.

### 4.5 View model and renderer contract

`ViewModel` is a read-only projection with:

- grid dimensions, road row, tavern footprint;
- stock counts per item and place; unit-level positions for map tokens if the renderer wants
  them;
- passersby with current tile and `previousTile` for interpolation, stage and chosen item;
- wealth, resident count, staff hired, wage, prices, capacities;
- open order with `ticksRemaining = max(0, arriveAtTick - tick)`;
- available commands and last rejection message.

Rules:

1. The renderer never mutates the world and never applies game rules.
2. Input maps pointer positions to tiles and buttons to commands. The adapter sends commands
   to the app, which calls `applyCommand`.
3. Render interpolation uses only `renderAlpha` from the app loop. It is not in the world and
   not in the hash (NFR-003).
4. The HUD shows the rejection message next to the action that failed; it does not open a
   modal.

### 4.5.1 Structure occupation types

Structures occupy space in three ways:

- **Grids**: placed at tile corners/axes/centers (e.g., hanging lanterns).
- **Edges**: placed along tile edges (e.g., walls).
- **Tiles**: placed on whole tiles (e.g., tables and chairs).

### 4.6 Import and API guards

- `src/core` may import `src/content` only.
- `src/core` must not import the engine, browser globals or storage APIs (NFR-001, NFR-004).
- The renderer may import view-model types; it must not import core mutators.
- Tests may import anything under test.

A guard test enforces the first two rules. A code review enforces the third.

---

## 5. UX flows

### 5.1 Screen layout

```
+------------------------------------------------------------------+
| wealth: 40        residents: 0        server: none     order: -- |
+------------------------------------------------------------------+
|                                                                  |
|   [grid with road along the bottom]                              |
|                                                                  |
|   [tavern]   [shelf tokens]   [counter tokens]   [storage crates]|
|                                                                  |
|                       (passerby path)                            |
+------------------------------------------------------------------+
| stock: ale storage 0 / shelf 0 / counter 0     [order] [hire]    |
+------------------------------------------------------------------+
```

One screen, no camera panning in V1. At 1280 x 720 the whole district is visible (NFR-006).
The HUD is always present, so wealth and residents never require a click (FR-012).

### 5.2 Start and placement (FR-001, FR-002)

1. The session opens in `placing` mode with start wealth and an empty grid.
2. The road is visible along one row. Buildable tiles are highlighted; the road and tiles
   outside the grid are not.
3. The player clicks a 2 x 2 footprint. Valid placement highlights green; invalid placement
   is refused with `OUT_OF_BOUNDS` or `ON_ROAD`.
4. On success the tavern appears, phase becomes `trading`, and passerby spawning starts.
5. No other command is accepted before placement. The HUD shows the placement hint until
   then.

Failure feedback is immediate and local. There is no confirmation dialog and no second
placement.

### 5.3 First sale (FR-003, FR-004, FR-005, FR-012)

1. A passerby spawns at a road end (FR-003). The spawn chance is greater than 0 with 0
   residents and no staff.
2. The passerby walks a short Manhattan path to the tavern.
3. At the counter it browses the shelf. If the shelf has an item, it selects one type; if the
   shelf is empty, it selects nothing and leaves (FR-004).
4. If a matching unit is on the counter, the passerby pays the sell price, wealth rises, one
   counter unit disappears, and a coin pop confirms the sale (FR-005).
5. If no matching counter unit exists, it waits up to the patience limit, then leaves without
   a sale. This is a readable bottleneck, not an error.

The wealth readout changes on the same tick as the sale (FR-012).

### 5.4 Stock chain (FR-006, FR-007)

1. Each stock unit is drawn as a token in exactly one place: storage crate area, shelf slots or
   counter slots (FR-006).
2. The player selects an item type and a source place, then a target place. One click pair
   moves one unit (FR-007).
3. Source and target counts change together in one command. Full shelf or counter slots refuse
   the move with a visible message.
4. The map shows the bottleneck: full storage with an empty shelf is visible without opening a
   panel.

Hand moves allow any pair, including counter back to shelf. V1 does not forbid it; the cost is
the player's time.

### 5.5 Supplier order (FR-008, FR-009)

1. The order panel shows the item buy price and the delivery delay.
2. The player picks a quantity. The panel shows total cost before confirming.
3. On confirm, wealth drops by the total cost and the order enters transit (FR-008). An order
   that costs more than wealth is refused.
4. The HUD shows `ticksRemaining` until arrival (FR-009).
5. On the arrival tick, the ordered units appear in storage and the countdown clears. They do
   not appear before that tick.

Only one order may be open at a time. The panel says so if the player tries to order again.
This keeps the countdown and the stock flow readable.

### 5.6 Server (FR-010, FR-011)

1. The hire button shows the hire price and the wage per tick.
2. Hiring debits the hire price; each tick with the server hired debits the wage (FR-010).
3. The server moves at most one unit per tick: fill the counter from the shelf first, then fill
   the shelf from storage (FR-011).
4. Firing stops the wage immediately. If wealth cannot pay a wage, the server quits unpaid and
   the HUD shows why.
5. The player can see the server's effect: shelf and counter counts rise without hand moves.

The server is a trade, not a free upgrade: hire price plus wage against time saved.

### 5.7 Residents and decline (FR-013, FR-014)

1. The HUD shows resident count and a threshold bar driven by the one wealth number.
2. When wealth reaches `residentArriveWealth` and count is 0, one resident arrives on that
   tick (FR-013).
3. When wealth stays below `residentStayBelowWealth` for `residentLeaveDelayTicks`, the
   resident leaves and count returns to 0 (FR-014).
4. With 0 residents, passersby still spawn and still buy. No game-over screen appears; the
   tavern keeps trading (FR-014).
5. If wealth later reaches the arrival threshold again, a resident returns. The first-arrival
   event fires only once, but the state can cycle.

Hysteresis (arrive at 100, leave below 70 for 40 ticks) prevents flicker. The decline trigger
is resolved: wealth staying below the stay threshold for the delay (section 12.2).

### 5.8 Feedback rules

- Every accepted command produces a visible change or event within 100 ms.
- Every rejected command shows a short reason near the action.
- Money changes are always animated and always reflected in the HUD immediately.
- The order countdown is a number and a bar; it never relies on color alone.
- Empty shelf, empty counter and full book are distinct, readable states.
- There is no failure modal, no game over and no dead end (FR-014).

### 5.9 Controls and compatibility

- Desktop browser only (NFR-006): Chrome and Firefox at 1280 x 720 or larger.
- Primary input is the mouse: click to place, click to select and move stock, click buttons.
- Keyboard shortcuts are optional and never required (no touch, no tutorial).
- The canvas scales to the window while keeping the grid aspect ratio; the HUD is DOM and
  stays legible at 1280 x 720.
- No plugin, install or permission prompt.

---

## 6. Design system

### 6.1 Tokens

| Token | Value | Use |
|---|---|---|
| Tile size | 32 px at 1280 x 720 | Grid, tokens, hit targets |
| Spacing | 4 / 8 / 16 / 24 px | HUD and panels |
| Radii | 2 px | Placeholder shapes only |
| Type | system sans for labels; system mono for numbers | Avoids web-font dependency |
| Sizes | 12 / 14 / 18 / 24 px | HUD, buttons, headings |
| Background | `#1b1d24` | Canvas |
| Buildable | `#2c313a` | Grid tiles |
| Road | `#4a4f5a` | Single road |
| Tavern | `#c98b4b` | Building body |
| Storage | `#8a6f4d` | Crate area |
| Shelf | `#6d8f7a` | Shelf slots |
| Counter | `#7d6aa8` | Counter slots |
| Stock | `#e8d8a8` | Stock token |
| Passerby | `#7fc7d9` | Passerby token |
| Wealth | `#f2c14e` | Money text and coin pop |
| Positive | `#6fbf73` | Valid placement, arrival |
| Negative | `#d95d5d` | Refusal, decline, unpaid wage |
| Text | `#e7e9ee` | HUD |
| Muted | `#9aa0ad` | Secondary labels |

These are placeholders, not final art. The palette is deliberately small so it can be replaced
without touching layout.

### 6.2 Map language

- Grid: dark tiles with a thin border; the single road is a lighter band with lane marks.
- Tavern: a block with a roof notch and a door tile facing the road.
- Storage: a crate stack at the back of the tavern footprint.
- Shelf: a row of slots with one token per unit.
- Counter: a bar with up to three slots; stock sits on it.
- Passerby: a small token with a facing notch; the notch shows direction.
- Stock: a token shape per item type. V1 has one item (circle). A second item would use a
  different shape, never color alone.
- Bottleneck: a place at capacity gets a thin negative outline; an empty required place gets a
  muted pulse.
- Wealth and residents are always visible in the HUD, never only on hover.

### 6.3 HUD components

| Component | Content | Refs |
|---|---|---|
| Wealth strip | One number, delta pop on change | FR-012 |
| Resident strip | Count, threshold bar, first-arrival highlight | FR-013, FR-014 |
| Staff strip | Hired or none, wage per tick, hire/fire button | FR-010, FR-011 |
| Supplier panel | Buy price, quantity stepper, total cost, confirm, countdown | FR-008, FR-009 |
| Stock panel | Counts per item and place, move affordance | FR-006, FR-007 |
| Placement hint | Short text until the tavern exists | FR-001, FR-002 |
| Rejection toast | Static reason near the action | all commands |
| Pressure slot | Hidden in V1; reserved | V2 hook |

### 6.4 Motion and feedback

- Positions interpolate between ticks; no snap unless the tab was hidden.
- Sales produce a small coin arc and a number pop; this is presentation only.
- Wage ticks pulse the staff strip; unpaid quit uses the negative color and a static message.
- Delivery arrival pops the storage crate and clears the countdown.
- Placement invalidates with a red outline, never a modal.
- Motion is short (100-200 ms) and never blocks input.
- A reduced-motion preference may disable pops; the state stays readable without them.

### 6.5 Performance and accessibility

- Static grid and road are baked once; only entities and HUD values redraw.
- Sprite and text pools avoid per-frame allocation.
- Cap passersby, stock tokens and orders; the renderer never draws unbounded lists.
- Contrast target: 4.5:1 for text and 3:1 for meaningful shapes.
- Meaning is carried by shape and position as well as color.
- All interactive controls are reachable by mouse; keyboard is a convenience only (NFR-006).
- ASCII-only source and UI strings (NFR-005).

---

## 7. Security and threat model

### 7.1 Assets and trust boundaries

| Asset | Why it matters |
|---|---|
| Simulation integrity | Deterministic rules and honest wealth/resident state |
| Player time | No lost session or broken input |
| Local machine | No network, storage or code execution beyond the game |
| Build supply chain | A small dependency set that can be reviewed |

V1 has no server, account, payment, personal data or secret. The only trust boundary is the
browser input boundary: pointer coordinates and button choices. Content is static and authored
in the repository. There is no user-generated text and no network response.

### 7.2 Threats and mitigations

| Threat | Impact | Mitigation |
|---|---|---|
| Untrusted input reaches the simulation | Invalid state, crash | Commands are typed and validated; quantities are integers with min/max; tile payloads are bounds-checked |
| HTML injection through a label or rejection text | Script execution in the page | Static strings only; render with `textContent`; never build DOM from player input |
| Unbounded entity growth | Frame drop, denial of service on the player's machine | Caps on passersby, orders and stock; renderer pools; catch-up step cap |
| Save tampering or corrupt load | Not applicable in V1 | No persistence at all (NFR-004); no load path to attack |
| Storage or cookie leakage | Privacy, surprise state | Guard test forbids storage APIs in app, renderer and core |
| Network exfiltration | Privacy | No `fetch`, `WebSocket`, telemetry or remote asset load in V1 |
| Dependency compromise | Arbitrary code in the build | No new dependency in V1; the scaffold is a separate task; review before adding |
| Determinism drift from ambient state | Replay and test mismatch | No wall clock, `Math.random`, DOM or locale-dependent formatting in the core |
| Unpaid wage drives negative money | Broken economy | Wealth never goes below 0; the server quits unpaid instead |
| Misleading performance claim | NFR-002 unproven | Record the machine, browser, date and session length with the measurement |

### 7.3 Out of scope

- Multiplayer cheating, account security and anti-tamper.
- Server-side validation: there is no server.
- Denial of service from a hostile network: there is no network.
- Content moderation and user-generated content: there is none.
- Hosted deployment hardening: V1 is a local browser slice; if it is ever hosted, add headers,
  a content security policy, and localhost-only development serving in that change.

No secret is read, printed or stored by the game.

---

## 8. Test strategy

### 8.1 Test levels

| Level | What it proves | Where |
|---|---|---|
| Unit | Each command, system and invariant in isolation | `tests/core` |
| Determinism | Same seed and commands give the same hash after 1000 ticks | `tests/core/determinism` |
| Integration | Core + view model + a fake renderer; no engine needed | `tests/integration` |
| Guard | No engine, DOM or storage imports in the core; ASCII only | `tests/guards` |
| Manual | Feel, placement, decline, frame rate and browser compatibility | Director session |

Tests run with the planned Vitest runner. The core suite runs in the Node environment, not a
browser, which is itself evidence for NFR-001.

### 8.2 Test naming and traceability

Each test name starts with its requirement id, for example:

- `FR-003 spawns passersby with zero residents`
- `NFR-003 same seed and commands hash equally after 1000 ticks`

The contract's verify commands use `-t FR-###` and `-t NFR-###`, so the name is the link. A
requirement may have several tests; the id appears in each name.

### 8.3 Requirement test map

| ID | Primary test or evidence | Kind |
|---|---|---|
| FR-001 | Place command creates exactly one tavern; other commands rejected before placement | unit + Director note |
| FR-002 | Grid is at least 8 x 8; exactly one road; out-of-grid placement refused | unit |
| FR-003 | With 0 residents and no staff, spawn over 100 ticks is greater than 0; cap holds | unit |
| FR-004 | Passerby selects a shelf item type; selects nothing when the shelf is empty | unit |
| FR-005 | Wealth rises by the sell price; one counter unit disappears | unit |
| FR-006 | Every stock unit has exactly one place after random move sequences | unit + invariant |
| FR-007 | One hand move drops the source by 1 and raises the target by 1 in one command | unit |
| FR-008 | Order debits quantity x buy price; over-wealth order is refused with no change | unit |
| FR-009 | Units enter storage on `arriveAtTick` and not before; countdown matches | unit |
| FR-010 | Hire debits hire price; each hired tick debits wage; fire stops it | unit |
| FR-011 | Server raises shelf or counter without input; no rise when fired | unit |
| FR-012 | One wealth value; every payment changes it; it is in the view model | unit + manual |
| FR-013 | Count goes 0 to 1 at the threshold and stays 0 below it | unit |
| FR-014 | 0 residents still spawn and sell; no game-over state; Director note | unit + Director |
| NFR-001 | Core tests pass in Node; guard scan finds no engine or DOM import | guard + manual |
| NFR-002 | 60 second session, mean 60 fps or more on the stated machine | manual measurement |
| NFR-003 | Two runs, same seed and commands, same hash at 1000 ticks | determinism |
| NFR-004 | No save/load control; guard scan finds no storage key write | guard + manual |
| NFR-005 | Byte scan of the source tree finds no byte above 127 | guard |
| NFR-006 | Manual start in Chrome and Firefox at 1280 x 720 | manual |

FR-001, FR-014, NFR-002 and NFR-006 are Director judgement in the requirements. The automated
tests above reduce the judgement surface but do not replace the recorded session note.

### 8.4 Scenario and edge cases

- Placement: corner footprint, road overlap, outside grid, double placement.
- Stock: move from empty source; move to full shelf; move to full counter; move same place;
  random legal move sequence keeps I5 and I6.
- Order: quantity 0, negative, above max, exactly affordable, one coin short, a second order
  while one is open, arrival tick boundary (not one tick early).
- Economy: sale exactly pays a wage; server quits unpaid; wealth never negative.
- Residents: arrival exactly at threshold; below threshold stays 0; decline after the delay;
  re-arrival after recovery; first-arrival flag only once.
- Passersby: empty shelf, empty counter, patience timeout, cap reached, 0 residents.
- Determinism: rejected commands do not change the hash; command order changes the outcome;
  two runs match.
- Guards: a temporary forbidden import fails the guard (negative test of the check itself).

### 8.5 Evidence and cadence

- Every command change gets a unit test in the same change (build quality in).
- Every content change gets a regression test on the affected arithmetic.
- The determinism test runs on every core change.
- Guard tests run on every test run; they are cheap.
- Frame measurement is recorded with browser, version, OS, machine, resolution, date, seed
  and session length. A single run is an anecdote; record at least three runs and the mean.
- The Director session records one note for placement and one for decline, as required by the
  traceability seeds.

### 8.6 Acceptance evidence for T-002

This task changes only this document, so its acceptance evidence is the contract's document
checks: file exists and is non-empty; every FR and NFR id is cited; the eight required sections
are present; the file is ASCII; and the roadmap names V2, V3 and V4. Game behavior is not
claimed here and is not tested here.

---

## 9. Migration and rollback plan

### 9.1 V1 has no data migration

There is no save, load or storage in V1 (NFR-004), so there is no persisted data to migrate.
A new session always starts from `createSession(seed, content)`. Closing the tab discards the
world by design.

### 9.2 State schema evolution

- `World.schemaVersion` is `1` in V1. It changes only with a design change that alters the
  shape in a way a future serializer must know.
- The world stays plain JSON data. No functions, classes or engine objects are allowed in it,
  so a future serializer needs no custom encoding.
- V2 save/load will add a `schemaVersion` on the save envelope, a serializer, a migration
  registry (`v1 -> v2`, ...) and tests for each step. V1 does not pre-build these.
- Unknown fields in a future save are rejected, not silently ignored.

### 9.3 Code rollback

- The core and the renderer are separate modules. If the renderer fails feel or performance,
  keep the core and replace the adapter; the rules and tests stay.
- The feel-first S1 slice can ship or be reverted independently of S2 and S3. Each slice is a
  short-lived branch with its own commit set.
- A rejected delivery is rolled back with git, not by hand: restore tracked paths and delete
  new files listed in the report (orchestration section 6.3). No manual reconstruction.
- No database migration, feature flag or persisted setting is needed, so rollback has no data
  half-life.

### 9.4 Content and tuning rollback

- Every price, rate, threshold and capacity is in `src/content`, not in code. A bad tuning
  change is reverted as a data commit without touching systems.
- Tuning changes carry a regression test update when they change expected arithmetic.
- The state hash is not frozen to a golden value, so content changes do not break
  determinism tests; the test compares two runs of the same build.

### 9.5 Design document versioning

- This document is version 1 for V1. A material design change creates a new versioned section
  or a superseding document; it does not rewrite signed history silently.
- Changing acceptance criteria, artifact paths or decomposition is a contract amendment and a
  re-plan (orchestration section 7.4). A clarification that keeps criteria and paths is a
  reported deviation.

### 9.6 V2 migration path

When V2 adds pressure, a second building, save/load and polish, the intended order is:

1. Add the pressure scalar and its tick rule behind content data; no change to the trade loop.
2. Add the second building as a new content type and a building id on stock and staff; bump
   `schemaVersion`.
3. Add a save envelope and the `v1 -> v2` migration. V1 has no saves, so this is first-save
   support, not data recovery.
4. Keep the headless core and adapter boundary; read/write through the same commands and view
   model.

---

## 10. Roadmap and the V2 pressure place

### 10.1 Roadmap

| Version | Adds | Why it follows |
|---|---|---|
| V1 | Tavern, passersby, physical stock, one server, one wealth number, one resident state, decline to 0 residents | Proves the money and trade loop |
| V2 | One accumulating pressure, a second building (inn or market), save/load, polish | Gives the long game its first pressure and a persistent town |
| V3 | Military, Wealth, Culture and Faith as four pillars, with converting buildings including the courthouse | Reaches the town scale in `PROJECT.md` |
| V4 | Townspeople with needs, goals and traits, one system for each aspect | Builds the townsperson model the Director asked for |

Every deferred item has a named later version: second building and save/load in V2; pillars
and courthouse in V3; townspeople in V4. No deferred item is dropped.

### 10.2 What "a place for V2 pressure" means concretely

- `World.pressure` exists as `null`; it is the only reserved scalar.
- The tick pipeline has a `pressure` phase after residents; V1 registers a no-op.
- The HUD has a hidden pressure slot; V1 renders nothing there.
- The content schema has no pressure values; the V2 design adds the rule and tuning.
- No pressure affects wealth, stock, passersby or residents in V1.

This is deliberate dead space, not a speculative feature: the constraint asks for a place, and
one nullable field plus one named phase is the cheapest place that does not change behavior.

### 10.3 Extension points kept cheap

| Extension | V1 preparation | V2+ cost |
|---|---|---|
| Pressure | Nullable field, no-op phase, hidden HUD slot | Add one scalar rule and content |
| Second building | Content is data; stock places are generic | Add building id and a second content type |
| Save/load | Plain-data world, `schemaVersion` | Add serializer, envelope and migrations |
| Pillars | One wealth number in one place | Add pillar values and conversion content |
| Townspeople | One resident state separate from trade | Add per-person state and systems |

---

## 11. Traceability matrix

| Requirement | Design home | Planned evidence |
|---|---|---|
| FR-001 | 3.2 Tavern and phase, 4.2 place command, 5.2 | Unit test plus Director placement note |
| FR-002 | 3.2 Grid, 3.4 I2-I3, 4.2, 5.2 | Unit test: 8 x 8 minimum, one road, bounds refusal |
| FR-003 | 3.3 spawn chance, 3.5, 4.3 phase 2, 5.3 | Unit test over a 100 tick window with 0 residents |
| FR-004 | 3.5, 4.3 phase 3, 5.3 | Unit test: shelf item selected; empty shelf selects nothing |
| FR-005 | 3.5 counter, 4.3 phase 3, 5.3 | Unit test: wealth delta and counter unit removal |
| FR-006 | 3.2 StockUnit, 3.4 I5, 5.4 | Unit test plus invariant over move sequences |
| FR-007 | 4.2 move command, 5.4 | Unit test: source -1 and target +1 in one command |
| FR-008 | 3.3 prices, 4.2 buy command, 5.5 | Unit test: debit = quantity x buy price; refusal |
| FR-009 | 3.2 order times, 4.3 phase 5, 5.5 | Unit test: arrival on tick, not before; countdown |
| FR-010 | 3.2 staff, 4.2 hire and fire, 4.3 phase 6, 5.6 | Unit test: hire debit and wage per tick |
| FR-011 | 4.3 phase 4, 5.6 | Unit test: stock rises without input; stops when fired |
| FR-012 | 3.2 wealth, 3.4 I4, 4.5 HUD, 5.1 | Unit test plus visible HUD check |
| FR-013 | 3.3 threshold, 4.3 phase 7, 5.7 | Unit test: 0 to 1 exactly at threshold |
| FR-014 | 3.3 stay threshold, 4.3 phase 7, 5.7 | Unit test with 0 residents plus Director decline note |
| NFR-001 | 2.3, 2.7, 4.6 | Node core suite plus static import guard |
| NFR-002 | 2.6, 6.5 | 60 second measurement on the stated machine |
| NFR-003 | 2.5, 3.6 | Two runs, 1000 ticks, equal hash |
| NFR-004 | 3.7, 4.6, 7.2 | No control or storage write; guard scan |
| NFR-005 | Header, 2.3, 6.5 | Byte scan of the source tree |
| NFR-006 | 5.9 | Manual Chrome and Firefox start at 1280 x 720 |

---

## 12. Risks, assumptions and open questions

### 12.1 Risks

| Risk | Effect | Mitigation |
|---|---|---|
| A thin loop feels boring even when correct | V1 gives no fun evidence | S1 first-sale slice early; Director session before S2/S3 tuning |
| One-second ticks feel choppy | Poor feel despite correct rules | Render interpolation; tick rate is data; tune with Director |
| Hand stock moves are fiddly | Player ignores the chain | Large hit targets, one-click move, visible counts; server as the paid relief |
| Decline rule oscillates or punishes | Resident state flickers | Hysteresis and delay in content; unit tests at both thresholds |
| Placeholder shapes hide feel problems | False confidence | Treat S1 as a feel test, not only a model test; replace art later |
| Frame target weakens with V2 entities | Renderer rework | Keep draw count and entity caps low; record the V1 baseline |
| Tuning takes many passes | Schedule slip | All prices and rates in content; regression tests per change |
| Contract scope creeps to a second building | Design and build delay | One building, one role, one wealth, one resident; anything else is V2 |

### 12.2 Assumptions

| Assumption | Status | Why |
|---|---|---|
| Delivery cost means the total order spend (`quantity x buy price`), not a separate fee | resolved | V1 has no separate shipping fee; a fee is a V2 content choice |
| Decline is triggered by wealth staying below a stay threshold for a delay | resolved | Wealth must stay below 70 for 40 ticks before the resident leaves |
| A resident can return after decline when wealth reaches the arrival threshold | assumed: confirm | Supports "a way back" and FR-014 without a game-over |
| One second per logical tick is a good starting cadence | assumed: confirm | Keeps integer money and simple wages; data can change |
| One starter item (`ale`) is enough for V1 | assumed: confirm | The second item is a Could; content supports it later |
| The player can move stock in any direction, including counter to shelf | assumed: confirm | FR-007 names all three places; no extra rule is needed |
| The server quits unpaid instead of allowing debt | assumed: confirm | Keeps wealth non-negative and avoids a debt system before V2 |

### 12.3 Open questions

1. Is the decline trigger above acceptable, or should V1 expose decline only as a test/demo
   action?
2. Does the Director want a second item type in V1, or is one item enough for the feel test?
3. Is a one-second tick the right feel, or should it start faster and keep wages at a
   per-interval cost?
4. Should the tavern placement be free (current design) or carry a start-up cost?
5. Which pressure candidate should V2 explore first: unrest, grime, debt or decay? This does
   not block V1; the hook is neutral.

---

## 13. Out of scope for this design

- Game code, package files, the stack scaffold (T-003), the PR-003 trial (T-004).
- A second building, second staff role, second item type as a commitment.
- The pressure rule, its tuning or its art.
- Save/load, accounts, network, telemetry, analytics.
- Art, audio, tutorial, touch input and localization.
- Deployment, hosting and store publishing.
- Changes to `docs/requirements-v1.md`, `state/PLAN.md`, `state/DECISIONS.md` or any state
  file outside this task's report and artifact.

---

**End of design.**

## V2 Design

### V2.1 Scope and D-024

V2 adds grime, the inn, save/load, simple art, and simple sound effects. V2 stays desktop-only.

D-024 scope for V2: resolved. V2 keeps four-direction grid movement and the current top-down 2D view. Eight-direction walking with basic pathfinding and the 2.5D isometric look stay deferred to V3 or a later design pass.

### V2.2 Grime

Grime is one non-negative integer in the shared world state. It starts at 0.

Accumulation:
- Add 1 grime per fixed 10-tick block when at least one sale completed in that block. Multiple sales in the same block add no more than 1 grime.
- If there is no trading activity, grime does not increase.
- Grime never becomes negative.

Reduction:
- The `clean` command costs 5 wealth and reduces grime by 3, clamped at 0.
- The command is refused when wealth is less than 5 or grime is 0.

Thresholds and penalty:
- High grime starts at 10.
- Recovery happens at 5 or less.
- While high grime is active, passerby spawn chance is halved.
- The HUD shows the grime value, the high threshold, and whether the penalty is active.

### V2.3 Inn

The inn is the second placeable building.

Placement:
- The player may place one inn after the tavern.
- The footprint must be empty and must not overlap the tavern or road.
- Invalid placement is refused.

Service:
- The inn has a capacity of 3 visitors.
- One visitor arrives every 15 ticks while fewer than 3 visitors are present. At capacity, arrivals pause. Completions are applied before arrivals in the same tick.
- Each visit lasts 5 ticks.
- A completed visit adds 2 wealth to the shared world state.
- The inn does not use tavern stock units.

Shared economy:
- Wealth, grime, resident count, and save/load state reflect both buildings in one world state.
- There is no separate economy per building.

### V2.4 Save storage

Storage choice: browser `localStorage`.

Reason: V2 is desktop-only, saves are small, and explicit save/load is synchronous and simple. IndexedDB is rejected for V2 because it adds complexity without a V2 need.

Save envelope:
- Key: `town-management:v2:save`
- Value: `{ schemaVersion, savedAt, world }`
- `schemaVersion` starts at 2.

Rules:
- Save only happens on an explicit player action.
- Load restores the saved world state and continues from it.
- Load rejects unknown or incompatible schema versions.
- An invalid or missing save shows an error and leaves the current session unchanged.
- A successful save shows a UI confirmation.
- Save and load confirmation or error feedback follows FR-011.
- V1 has no saves, so the first V2 save creates version 2 data.
- No network or account service is used.

Determinism:
- Save and load restore the exact world state.
- The same seed and command sequence produce the same state hash after 1000 ticks, including grime, inn, and save/load restore paths.

### V2.5 Art and sound provenance

V2 uses simple art and short local sound effects.

#### V2.5.1 V2 simple art plan (FR-010)

Creation method:
- Use self-made ASCII SVG files. Write each file as text with simple shapes (rects, polygons, paths, circles).
- No external, licensed, generated, or copied art in V2. No new drawing dependency.
- Static sprites only. V2 has no frame animation.

Palette (12 colors, recorded here and used only by the art):

| Color | Use |
|---|---|
| `#1b1d24` | Outline, deep shade, background |
| `#2c313a` | Buildable tile, door, dark trim |
| `#4a4f5a` | Road stone, roof shade |
| `#c98b4b` | Tavern wall, warm body |
| `#8a6f4d` | Roof, wood, crates |
| `#6d8f7a` | Inn wall and shelf marks |
| `#7d6aa8` | Counter marks |
| `#e8d8a8` | Stock token, lane marks, signs |
| `#7fc7d9` | Passerby body |
| `#f2c14e` | Windows, coin and lamp light |
| `#6fbf73` | Positive placement |
| `#d95d5d` | Negative placement |

HUD text keeps `#e7e9ee` and `#9aa0ad`. Shape and position carry meaning as well as color.

Asset scope (all under `src/assets/art/`):

| File | Size | Use |
|---|---|---|
| `tavern.svg` | 96 x 96 | Tavern: amber wall, pitched roof, road-facing door, hanging sign, crate stack |
| `inn.svg` | 96 x 96 | Inn: green wall, distinct roofline with chimney, hanging lantern sign |
| `tile.svg` | 48 x 48 | Buildable grid tile |
| `road.svg` | 48 x 48 | Road tile with lane marks; tiles seamlessly in one row |
| `passerby.svg` | 32 x 32 | Passerby token with a facing notch |
| `storage.svg` | 32 x 32 | Storage crate stack marker |
| `shelf.svg` | 32 x 32 | Shelf slot marker |
| `counter.svg` | 32 x 32 | Counter bar marker |
| `stock-ale.svg` | 16 x 16 | Ale stock token |

The placement ghost stays a footprint overlay. It uses the positive and negative palette colors and an outline, never a solid debug box alone.

File format and location:
- V2 art files are ASCII SVG only, under `src/assets/art/` (decision D-029).
- Do not add PNG or other binary art in V2. The `core-guard` ASCII scan covers `src/**/*`, so binary art under `src/` fails NFR-003.
- Each SVG has explicit `width`, `height`, and `viewBox` attributes matching the table.
- Load each file once with a Vite URL import and Phaser `load.svg(key, url, { width, height })`. Phaser rasterizes the SVG at load; use the table size and do not scale sprites after load.

Scale at 1280 by 720:
- V2 overrides the 6.1 tile size from 32 px to 48 px for simple art.
- Grid 12 x 9 at 48 px gives a board of 576 x 432 px.
- With the current HUD and key-help block, the canvas is 576 x 706 px. It fits 1280 x 720 at 1x with 14 px to spare in height; no browser zoom is needed.
- HUD and key-help font sizes stay the same. The camera stays fixed top-down 2D (D-028).

Provenance:
- The nine V2 art files are self-made ASCII SVG in `src/assets/art/`.
- Source: self-made for this project. Author: project. License: project-owned. Date: 2026-12-16.
- Palette: the 12 colors in the table above.
- No external, licensed, generated, or copied art is used in V2.

Acceptance checks for FR-010:
- Automated: all nine SVGs exist, are ASCII only, match the table size, and use only palette colors; a palette module test checks the 12 colors.
- Automated: the view loads each texture once and renders tavern, inn, road, passerby, storage, shelf, counter, and ale stock with SVG sprites. No debug rectangles or circles remain for those entities.
- Automated: `TILE` is 48, the canvas is 576 x 706, and the layout tests pass. Type check, full test suite, and build pass. No new dependency.
- Provenance: `docs/design.md` V2.5 lists every asset with source, license, author, and date.
- Director visual review at 1280 by 720 (director-judgement): each core entity reads at a glance, shapes differ as well as colors, the map and HUD are readable, and nothing clips or overlaps.

Sound rule:
- Use short local audio cues for key actions.
- Provide a visible mute control.
- Mute defaults to unmuted in a new session.
- Sound playback failure does not block simulation.

Provenance rule:
- Every asset records source, license, author, and date.
- No asset is used without a recorded source and license.
- Provenance is recorded in this design section or in `docs/art-provenance.md` when assets are chosen.
- V2 sound cues are self-made synthesized tones generated in `src/sound.ts` (author: project, license: project-owned, date: 2026-12-15); no external audio files are used.

ASCII:
- All V2 source files remain ASCII only (byte value 127 or lower).
- V2 art files stay ASCII SVG under `src/assets/art/`. No binary PNG art in V2 (D-029).

### V2.6 NFR-002 test machine

Resolved: the V2 performance baseline uses Chrome on Windows 11, Intel Core i5-8250U, 8 GB RAM, and 1920 by 1080. Performance claims are locked to that machine.

### V2.7 Traceability

| Requirement | Design home |
|---|---|
| FR-001 | V2.2 grime scalar |
| FR-002 | V2.2 accumulation |
| FR-003 | V2.2 reduction |
| FR-004 | V2.2 thresholds and penalty |
| FR-005 | V2.3 inn placement |
| FR-006 | V2.3 inn service |
| FR-007 | V2.3 shared economy |
| FR-008 | V2.4 save |
| FR-009 | V2.4 load |
| FR-010 | V2.5 art |
| FR-011 | V2.5 sound |
| FR-012 | V2.5 mute control |
| NFR-001 | V2.1 desktop-only scope |
| NFR-002 | V2.2, V2.3, and V2.4 deterministic state and restore |
| NFR-003 | V2.5 ASCII source constraint |
| NFR-004 | V2.4 schema version and rejection |
| NFR-005 | V2.6 performance baseline |
| NFR-006 | V2.8 open decisions and balancing pass note |

### V2.8 Open decisions

| Decision | Owner | Status |
|---|---|---|
| NFR-002 test machine | Director | Resolved: Chrome on Windows 11, Intel Core i5-8250U, 8 GB RAM, 1920 by 1080 |
| D-024 scope | Director | Resolved: deferred to V3 or a later design pass |
| Art palette | Director and Planner | Resolved: 12-color palette in V2.5.1, recorded in provenance (D-029) |
| Inn visitor cadence and price | Director | Tunable |
| High grime penalty strength | Director | Tunable |
| Balancing pass note | Director and Planner | Recorded before release |

The balancing pass note records the seed, tavern placement, ale per order, tick count, start wealth, hire price, sales, wealth, and each tuning change with its reason.

### V2.9 Risks

| Risk | Mitigation |
|---|---|
| Grime rules are unclear before tuning | Define accumulation, reduction, threshold, and penalty as data |
| Inn overlaps tavern role | Inn has a distinct service and no stock dependency |
| Save/load corrupts state | Versioned schema, invalid-load rejection, round-trip tests |
| Art and sound add asset clutter | Use simple self-made or licensed assets and record provenance |
| Performance regresses | Keep NFR-005 baseline and avoid per-frame allocations |
