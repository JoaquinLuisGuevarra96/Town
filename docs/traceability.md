# Traceability: V1

Phase 4 record (`AGENTS.md` section 12.1). Each requirement maps to a named test or a recorded manual check. The Verify column in `docs/requirements-v1.md` is the design intent; this file is the evidence.

**Date:** 2026-12-14
**Environment:** Windows 11, Bun 1.4.5, Vitest 5.1.2, TypeScript 7.0.2, Vite 8.4.2.
**Commands:** `bun run test`, `bunx tsc --noEmit`, `bun run build`, `bun run mutation-check`.
**Suite result:** 5 files, 32 tests, all pass. Type check exit 0. Build exit 0.

## 1. Functional requirements

| ID | Priority | Test name (file) | Result |
|---|---|---|---|
| FR-001 | Must | `FR-001 places the tavern once and starts trading` (first-sale.test.ts) | pass. Director play note 2026-12-14: the click sets the top-left corner and the player cannot see it. Preview fixed in T-011. |
| FR-002 | Must | `FR-002 grid has a road and rejects out-of-grid placement` (first-sale.test.ts) | pass |
| FR-003 | Must | `FR-003 passersby spawn on the road with zero residents and no staff` (first-sale.test.ts) | pass |
| FR-004 | Must | `FR-004 passerby browses shelf and picks item when available, leaves when empty` (first-sale.test.ts) | pass. Low note F-003: the empty case is hand-built. |
| FR-005 | Must | `FR-005 passerby pays sell price and one counter stock unit leaves` (first-sale.test.ts) | pass |
| FR-006 | Must | `FR-006 stock units have exactly one place` (first-sale.test.ts) | pass |
| FR-007 | Must | `FR-007 hand move moves one unit between places`; `FR-007 moveStock rejects invalid moves` (first-sale.test.ts) | pass. Rejection codes covered: NO_STOCK, SAME_PLACE, SHELF_FULL, COUNTER_FULL. |
| FR-008 | Must | `FR-008 buy stock debits wealth and rejects over-budget orders` (first-sale.test.ts) | pass. Rejection codes covered: INSUFFICIENT_WEALTH, INVALID_QUANTITY, ORDER_PENDING, UNKNOWN_ITEM. |
| FR-009 | Should | `FR-009 delivery arrives after fixed ticks and not before` (first-sale.test.ts) | pass. The visible countdown is code-checked only: `src/main.ts` renders `order: N ticks` from `arriveAtTick - tick`. No test. |
| FR-010 | Must | `FR-010 hire server debits hire price and wage each tick`; `FR-010 hire/fire rejects invalid actions and unpaid server quits` (first-sale.test.ts) | pass. Rejection codes covered: INSUFFICIENT_WEALTH, ALREADY_HIRED, NOT_HIRED. |
| FR-011 | Should | `FR-011 server auto-moves stock without player input`; `FR-011 server respects capacity over many ticks` (first-sale.test.ts) | pass. Capacity held over 300 ticks. |
| FR-012 | Must | `FR-012 wealth is a single number that changes on payment and is readable` (first-sale.test.ts) | pass. HUD line `wealth: N` renders it. |
| FR-013 | Must | `FR-013 resident arrives when wealth reaches threshold` (first-sale.test.ts) | pass |
| FR-014 | Must | `FR-014 decline to zero residents and continued trade` (first-sale.test.ts) | pass. Director play note 2026-12-14: the play pass did not reach a decline, because the loop stalled at wealth 47. The stall cause is fixed in T-011. Decline itself is still unobserved in play. |

## 2. Non-functional requirements

| ID | Priority | Test name or evidence | Result |
|---|---|---|---|
| NFR-001 | Must | `NFR-001 src/core has no imports and no engine, DOM, storage or network API` (core-guard.test.ts) | pass. 18 forbidden patterns over every `src/core` file, with positive samples. |
| NFR-002 | Must | Manual frame measurement on the stated machine | **not done.** No frame rate was measured. Bundle size is recorded, not fps: `dist/assets/index-Nwp1Fabx.js` 1205.29 kB, gzip 322.12 kB. |
| NFR-003 | Must | `NFR-003 same seed gives the same 1000 draws`; `NFR-003 different seeds give different draw sequences` (rng.test.ts) | pass. Also a golden-value test and a 100000-draw coverage test. |
| NFR-004 | Must | `NFR-004 src has no storage API and the page has no save or load control` (core-guard.test.ts) | pass, added in T-010. Was untested before this session. Mutation probe confirmed the check fails on a planted `localStorage` call. |
| NFR-005 | Must | `NFR-005 every contract text artifact is ASCII only` (core-guard.test.ts) | pass. Scans config, `PROJECT.md`, `src` and `tests`. |
| NFR-006 | Must | Manual start in Chrome and Firefox at 1280 by 720 or larger | **not done.** The dev server serves the page (test and manual fetch), but no browser session was run. |

## 3. Coverage audit

| Measure | Value |
|---|---|
| Requirements in V1 | 14 FR, 6 NFR |
| Requirements with a passing automated test | 16 of 20 (FR-002 to FR-013, NFR-001, NFR-003, NFR-004, NFR-005) |
| Requirements with a partial check | FR-009 (logic tested, countdown not), FR-014 (logic tested, no play note) |
| Requirements not checked | FR-001 (play note only), NFR-002 (fps), NFR-006 (browsers) |
| Tests in the suite | 32 across 5 files |
| Mutation check | `SELL_PRICE 7 -> 8` breaks the suite, as required (PR-014) |

## 4. Gaps and deviations

| # | Gap | Owner | Target |
|---|---|---|---|
| 1 | NFR-002 has no frame measurement. | Director | Phase 6, on the stated machine |
| 2 | NFR-006 has no Chrome and Firefox start. | Director | Phase 6 |
| 3 | FR-001 and FR-014 have no Director play note. | Director | This session's play pass |
| 4 | FR-009 countdown is checked by reading the code, not by a test. | Planner | V2, with a UI test |
| 5 | The playable view (T-009) landed before its contract. | Planner | Recorded in `DECISIONS.md` D-023 |
| 6 | Low notes F-003, F-004, F-005, F-007 from T-005 and T-006 stay open and non-blocking. | Planner | Later task |

## 5. Play pass (2026-12-14)

| Item | Result |
|---|---|
| Who played | The Director, `bun run dev`, several minutes |
| What worked | Placement, trade start, one sale, the HUD numbers |
| Defect found | Wealth stalled at 47: the key help was drawn at y=560 on a 408 pixel canvas, so the server step was invisible |
| Defect found | Placement gave no preview and the top-left anchor was not stated |
| Fixed in | T-011 (`src/main.ts`, +105/-15) |
| Checked after the fix | Suite 32 tests pass, type check exit 0, build exit 0 (`dist/assets/index-DZAyKzw5.js` 1206.41 kB, gzip 322.54 kB) |
| Not checked | The fixed screen. The Planner has not viewed it. |
| Design notes | Eight-direction walking with pathfinding; 2.5D isometric look like Don't Starve Together (V2, D-024) |
| Economy check (after the fix) | Measured: start 40, hire 25 and a wage of 1 leave 6 coins after the first order, so the server quits at tick 7 and the first sale is at tick 13. With start 60 the same run gives 110 sales and 163 wealth by tick 300. The Director reviewed the numbers and kept the current cost as the intended difficulty. No tuning change; the numbers stay as the V2 baseline (`docs/requirements-v1.md` section 11.4 note 4). |

## 6. Reproduce

```
bun install
bunx tsc --noEmit
bun run test
bun run build
bun run mutation-check
```

# Traceability: V2

Phase 4 record for V2 (`AGENTS.md` section 12.1). V1 evidence stays in sections 1 to 6 above. This section records V2 evidence.

**Date:** 2026-12-16
**Environment:** Windows 11, Bun 1.4.5, Vitest 5.1.2, TypeScript 7.0.2, Vite 8.4.2, Phaser 3.90.0.
**Commands:** `bun run test`, `bunx tsc --noEmit`, `bun run build`, `bun run mutation-check`, `bun run validate-state`, `bun run check-refs`, `git diff --check`.
**Suite result:** 11 files, 74 tests, all pass. Type check exit 0. Build exit 0. Mutation check 2/2 killed. validate-state OK. check-refs OK. git diff --check OK.
**Browser smoke test:** dev server at http://127.0.0.1:5173/, viewport 1280 by 720. Initial page load, canvas render, key help, HUD, Save and Load buttons, and clean console after the asset-loading fix. Tavern placement and one 12-tick trading window were exercised through a temporary debug hook; the tavern sprite rendered and the HUD showed wealth 40, grime 0/10, sound on. The hook was removed after the test. No browser console errors after the fix.

## 1. Functional requirements (V2)

| ID | Priority | Test name (file) | Result |
|---|---|---|---|
| FR-001 | Must | `grime starts at 0` (grime.test.ts) | pass. Grime value starts at 0 in a new session. |
| FR-002 | Must | `grime accumulates +1 per 10-tick block when a sale occurred`; `no grime accumulates without sales` (grime.test.ts) | pass. |
| FR-003 | Must | `clean reduces grime by 3 and costs 5 wealth`; `clean clamps grime at 0`; `clean refused when wealth < 5`; `clean refused when grime is 0`; `clean refused outside trading phase` (grime.test.ts) | pass. |
| FR-004 | Must | `recovery at 5 or less lifts high grime` (grime.test.ts) | pass for the recovery rule. High-grime penalty visibility was not verified in the browser. |
| FR-005 | Must | `inn cannot be placed before tavern`; `inn placed after tavern`; `inn refuses duplicate placement`; `inn refuses road overlap`; `inn refuses out of bounds`; `inn refuses tavern overlap` (inn.test.ts) | pass. |
| FR-006 | Must | `inn visitor arrives after 15 ticks`; `inn visit completes after 5 ticks and adds 2 wealth`; `inn capacity pauses arrivals at 3`; `inn completions before arrivals frees a slot` (inn.test.ts) | pass. |
| FR-007 | Must | `round-trip preserves state after ticks` (save-load.test.ts); shared world state in grime, inn and save tests | pass. |
| FR-008 | Must | `save writes to storage`; `save includes savedAt timestamp` (save-load.test.ts) | pass. |
| FR-009 | Must | `load restores exact world state`; `load rejects missing save`; `load rejects invalid schema version`; `load rejects corrupt data`; `load rejects missing world field`; `load rejects world without tick` (save-load.test.ts) | pass. |
| FR-010 | Must | `has all nine SVG files with correct sizes`; `uses only palette colors in SVGs`; `loads SVG textures and renders images (not debug rectangles/circles for core)`; `uses TILE 48 and canvas 576x706`; `has no new deps and does not call load.svg in create/render`; `mentions all nine assets in design.md V2.5` (art.test.ts) | pass. Browser smoke test confirmed the tavern sprite rendered at 1280 by 720. |
| FR-011 | Must | `FR-011 and FR-012 view wiring triggers cues, binds key M and shows mute state`; `FR-011 cue set covers place building, sale, cleaning, save, load and error`; `FR-011 playback failure does not block` (sound.test.ts) | pass for wiring. Director audio review of the cues remains open. |
| FR-012 | Must | `FR-012 mute defaults to unmuted and toggles`; `FR-012 unmuted plays and muted suppresses` (sound.test.ts) | pass. |

## 2. Non-functional requirements (V2)

| ID | Priority | Test name or evidence | Result |
|---|---|---|---|
| NFR-001 | Must | Manual desktop run in Chrome and Firefox at 1280 by 720 | **partial.** Chrome smoke passed at 1280 by 720 on 2026-12-16 (Chromium, no console errors, tavern sprite rendered, HUD and key help visible). Firefox is not installed on this machine; Firefox smoke stays open for the Director's machine. |
| NFR-002 | Must | `NFR-002 src/core has no imports and no engine, DOM, storage or network API` (core-guard.test.ts) | pass for the core guard. Determinism for grime, inn and save/load restore is covered by the grime, inn and save-load tests. |
| NFR-003 | Must | `NFR-003 same seed gives the same 1000 draws`; `NFR-003 different seeds give different draw sequences` (rng.test.ts); `NFR-003 every contract text artifact is ASCII only` (core-guard.test.ts) | pass. |
| NFR-004 | Must | `load rejects invalid schema version` and related load tests (save-load.test.ts) | pass. Save data includes a schema version and invalid versions are rejected without mutating state. |
| NFR-005 | Should | Frame timing on the stated test machine | **not done.** No 60 second frame-timing session was recorded. |
| NFR-006 | Should | Director review of the balancing pass note against the V1 baseline | **done (note written).** Balancing pass note added as section 7 below. Director review pending. |

## 3. Coverage audit

| Measure | Value |
|---|---|
| Requirements in V2 | 12 FR, 6 NFR |
| Requirements with a passing automated test | 10 of 12 FR (FR-001 to FR-003, FR-005 to FR-010, FR-012); 4 of 6 NFR (NFR-002 to NFR-004, plus NFR-003) |
| Requirements with manual or partial evidence | FR-004 (recovery rule tested, penalty visibility by smoke test), FR-011 (wiring tested, audio review open), NFR-001 (Chromium smoke test only), NFR-005 and NFR-006 (not done) |
| Tests in the suite | 74 across 11 files |
| Mutation check | 2/2 killed |
| Browser smoke test | Pass at 1280 by 720 in Chromium after the asset-loading fix. Console clean. |

## 4. Play pass notes (2026-12-16)

| Item | Result |
|---|---|
| Who ran it | The Planner, Chromium, 1280 by 720 |
| What worked | Page load, canvas render, tavern sprite rendering. |
| Defect found | Phaser `load.svg` with Vite `?url` imports returned URL-encoded data URLs, and Phaser's XHR loader called `atob` on them, which threw `InvalidCharacterError`. Textures failed to load. |
| Fixed in | `src/main.ts`: import each SVG as `?raw`, encode it as base64, and load it through a base64 data URL. |
| Checked after the fix | Browser smoke test at 1280 by 720, console clean, tavern sprite rendered. |
| Not checked | Inn placement in the browser, clean action in the browser, save and load round trip in the browser, sound playback by ear, and a full decline or grime playthrough. Core logic for those paths is covered by unit tests. |
| Open items | NFR-001 (Chrome and Firefox), NFR-005 (frame timing), NFR-006 (balancing pass note), Director audio review for FR-011. |

## 5. Gaps and deviations

| # | Gap | Owner | Target |
|---|---|---|---|
| 1 | NFR-001 has no Chrome or Firefox start. | Director | Phase 6 |
| 2 | NFR-005 has no frame-timing measurement. | Director | Phase 6, on the stated machine |
| 3 | NFR-006 has no balancing pass note against the V1 baseline. | Planner | Before V2 Evaluation |
| 4 | FR-011 cues were not heard by the Director. | Director | Audio review |
| 5 | FR-004 penalty visibility was checked by smoke test and HUD text, not by a dedicated browser scenario. | Planner | V2 Testing follow-up |
| 6 | The asset-loading defect was found during the play pass, not by the gate. | Planner | Recorded here and fixed in `src/main.ts` |

## 6. Reproduce

```
bun install
bunx tsc --noEmit
bun run test
bun run build
bun run mutation-check
bun run validate-state
bun run check-refs
bun run dev
```

## 7. Balancing pass note (NFR-006)

**Date:** 2026-12-16. **Author:** Planner. **Status:** written; Director review pending.

**V1 baseline (unchanged, `docs/requirements-v1.md` section 11.4 note 4):** seed 1, tavern at (5,5), 3 ale per order, 300 ticks. Start wealth 40, hire price 25, wage 1 per tick. With start 40 the server quits at tick 7, before the first sale at tick 13, so trade stops at 3 sales and 3 wealth. With start 60 the same run gives 12 sales by tick 50, 110 sales and 163 wealth by tick 300. The Director reviewed these numbers and retracted the cost note: the current cost is the wanted difficulty (D-025). No tuning change was made. PR-015 (raise start to 60) is withdrawn.

**V2 economy changes (no tuning change to V1 constants):**
- Starting wealth stays 40. Hire price stays 25. Wage stays 1 per tick. Ale buy price stays 3 per unit, sell price stays 7, order size stays 3, delivery stays 8 ticks. (D-025: the cost balance is intentional.)
- Grime is a new wealth sink and a spawn-rate penalty: accumulation is +1 grime per 10-tick block when a sale occurred; `clean` reduces grime by 3 and costs 5 wealth, clamped at 0, refused below 5 wealth; high grime is active at 10 or more and clears at 5 or less; while high grime is active the passerby spawn chance is halved.
- Inn is a new wealth source: one inn places after the tavern; a visitor arrives every 15 ticks, visits last 5 ticks, and a completed visit adds 2 wealth; capacity is 3; the inn does not use tavern stock units (FR-006).
- Save/load does not change the economy; it persists and restores the shared world state (grime, inn, wealth, stock, residents, tick).

**Comparison:** V2 keeps the V1 start-up window (server quits at tick 7 unless hired, first sale at tick 13) and adds two forces: grime pressure (a recurring wealth cost if the player cleans, plus a spawn penalty if ignored) and inn income (a modest second stream of +2 per 5-tick visit). The inn partially offsets the grime sink but does not remove the early-game risk, because inn visits take 15 ticks to start and grime accumulates every 10 ticks once trading is active. No constant was changed, so the V1 measurement remains the baseline for any later tuning.

**Tuning changes recorded:** none. Every constant (start 40, hire 25, wage 1, ale 3/7, order 3, delivery 8, grime +1 per 10 ticks, clean -3 for 5 wealth, threshold 10/recovery 5, inn +2 per visit, 15/5 tick timing, capacity 3) keeps its reason as recorded above or in the V1 baseline. No tuning change is left without a recorded reason.

**Open:** Director review of this note and of the resulting difficulty (NFR-006 is director-judgement). Frame timing (NFR-005) is not measured on this machine.
