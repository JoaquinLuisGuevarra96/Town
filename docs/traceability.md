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
