# Requirements: V3 (Four Pillars)

**Status:** Draft. Phase 1 (Requirements engineering) in progress. Awaiting Director review.
**Process:** `AGENTS.md` section 12.1, `docs/orchestration.md`.
**Inputs:** `docs/requirements-v2.md` section 10, `docs/design.md`, `TODO.md`, `PROJECT.md`, `docs/traceability.md`.
**Refs:** Predecessor gate below; new requirements created here (PR-001 pattern: this task creates the FR catalogue it will be traced to).

## 1. Purpose and scope

V3 adds the four pillars of a town: Military, Wealth, Culture and Faith. Each pillar is a first-class attribute of the town. Buildings can be converted from one pillar type to another, including the courthouse, which mediates conversion. The slice proves that a town can specialise, re-specialise, and balance four competing needs without losing the money loop V1 and V2 built.

In scope: the four pillars, converting buildings, the courthouse, pillar levels, conversion cost and cooldown, pillar effects on town outcomes, UI to view and convert, save/load of pillar state, and simple art for the new buildings.

The courthouse is a special building: it mediates conversion and resolves pillar conflicts, but it is not itself a pillar building and cannot be converted. Other buildings can be converted from one pillar type to another.

Out of scope: combat resolution, diplomacy, trade routes between towns, multiplayer, and any pillar beyond the four named. Each deferred item has a named later version in section 9.

## 2. Predecessor gate

Predecessor: `docs/requirements-v2.md` section 10 (V2 Evaluation, verdict Complete with accepted deviations, confirmed 2026-12-16).

Findings from V2 Evaluation that became V3 requirements:

- Open checks that need the Director's machine (deviations 1 and 2: Firefox smoke, frame timing) stay open items, owned by the Director, and are carried into V3 NFR-001 and NFR-002.
- Balancing review (deviation 3, NFR-006) stays open and is carried into V3 NFR-006.
- Audio review (deviation 4, FR-011) stays open and is carried into V3 NFR-007.
- The asset-loading defect (deviation 5) is fixed and recorded; no V3 action beyond keeping the blob-URL load path.
- PR-019 (multi-source grime, two cleaning tiers) is deferred; it is re-scoped into V3 as FR-013 (grime sources tied to pillars).
- PR-020 (settings screen), PR-021 (background music), PR-022 (unified UI model), PR-023 (title screen), PR-024 (finalize game name) are deferred to V3 or later; PR-022 and PR-023 are re-scoped into V3 as FR-014 and FR-015.
- PR-025 (brief check) and PR-026 (handoff line) are adopted and stay in force for V3.

Findings deferred to V4 or later:

- Combat resolution, diplomacy, trade routes, multiplayer.
- Touch input and tutorial (D-027).
- Rich art beyond simple SVG (D-029).

Findings rejected:

- None. No V2 finding was rejected; all were either adopted, deferred, or carried as open.

## 3. Stakeholders

| Stakeholder | Interest in V3 |
|---|---|
| The Director | Owns the game and plays it. Sets scope, priority and acceptance. |
| The Architect | Writes contracts that carry these IDs and criteria into design and build. |
| The Executor | Builds the slice. Needs every requirement to be testable as written. |
| The Auditor | Checks the evidence against the acceptance criteria before accept. |
| The player | Wants a town with four distinct paths and a reason to convert. |

## 4. Personas and jobs to be done

**Persona: the specialist.** A player who has mastered the money loop and wants to shape a town's identity. They want a visible difference between a military town, a wealthy town, a cultural town and a faithful town, and a way to change course without starting over.

Jobs to be done:

- When my town has spare wealth, I want to invest it in a pillar, so the town gains a new strength.
- When a pillar no longer fits, I want to convert its building, so the town can specialise again.
- When two pillars conflict, I want the courthouse to settle it, so conversion has a clear rule.
- When I load a saved town, I want the pillars restored, so my choices persist.

## 5. Benchmark

Retail Tycoon 2 gives V3 its specialisation idea: a store that focuses on one product line outperforms a general one, and re-fitting costs money and time. V3 mirrors this with pillar conversion cost and cooldown.

Oxygen Not Included gives V3 its pressure idea: each pillar adds a new constraint that only accumulates, and the player must balance four at once. The courthouse is the relief valve.

## 6. SWOT

**Strengths**

- The money loop from V1 and V2 is proven and stays the floor.
- Four pillars give four distinct town identities and four reasons to play again.
- Converting buildings reuse the stock and wealth systems instead of replacing them.

**Weaknesses**

- Four pillars risk diluting focus if each is shallow.
- Conversion cooldowns can feel like waiting, not choosing.
- Save migration rule (fixed for V3): V2 saves migrate by adding default empty pillar state (all pillar levels 0, no pillar buildings). Saves older than V2 are rejected with a message. V4 may revisit.

**Opportunities**

- The courthouse becomes the natural centre of town and a UI anchor.
- Pillar levels give a single number to tune per pillar.
- Simple art can be reused and recoloured per pillar.

**Threats**

- Open browser and performance checks (NFR-001, NFR-002) could repeat the V1 deployment gap.
- Scope creep: four pillars can become four games.

## 7. Scope and MoSCoW

Must:

- Four pillars as first-class town attributes (FR-001 to FR-004).
- Converting buildings, including the courthouse (FR-005 to FR-007).
- Pillar levels affect town outcomes (FR-008).
- Conversion cost and cooldown (FR-009).
- UI to view and convert pillars (FR-010).
- Save/load of pillar state (FR-011).
- Simple art for the new buildings (FR-012).

Should:

- Grime sources tied to pillars (FR-013).
- Title screen and unified UI model (FR-014, FR-015).

Could:

- Settings screen (FR-016).
- Background music (FR-017).

Won't (this version):

- Combat resolution, diplomacy, trade routes, multiplayer.
- Touch input and tutorial (D-027).
- Rich art beyond simple SVG (D-029).

## 8. Functional requirements

| ID | Requirement | Priority | Acceptance criteria |
|---|---|---|---|
| FR-001 | Military pillar: a town attribute with a level, raised by military buildings. | Must | A town exposes `militaryLevel` as a number. Placing or converting a military building raises it. A test asserts the value. |
| FR-002 | Wealth pillar: a town attribute with a level, raised by wealth buildings. | Must | A town exposes `wealthLevel`. Placing or converting a wealth building raises it. A test asserts the value. |
| FR-003 | Culture pillar: a town attribute with a level, raised by culture buildings. | Must | A town exposes `cultureLevel`. Placing or converting a culture building raises it. A test asserts the value. |
| FR-004 | Faith pillar: a town attribute with a level, raised by faith buildings. | Must | A town exposes `faithLevel`. Placing or converting a faith building raises it. A test asserts the value. |
| FR-005 | Converting buildings: a building can be converted from one pillar type to another. | Must | A function `convertBuilding(world, buildingId, newPillar)` changes the building's pillar and adjusts the two pillar levels. A test covers convert and re-convert. |
| FR-006 | Courthouse: a non-convertible building that mediates conversion and resolves pillar conflicts. | Must | The courthouse is a building type. It cannot be converted to a pillar type. Conversion of other buildings requires a courthouse in the town or pays a higher cost. A test covers both paths. |
| FR-007 | Pillar levels are derived from buildings, not stored as a free number. | Must | `militaryLevel` equals the count of military buildings (or a weighted sum). No direct setter exists outside conversion. A guard test checks this. |
| FR-008 | Pillar levels affect town outcomes. | Must | At least one outcome per pillar changes with its level (for example, military raises guard capacity, wealth raises income, culture raises happiness, faith raises morale). A test asserts the effect. |
| FR-009 | Conversion cost and cooldown. | Must | Converting a building costs wealth and starts a cooldown. Conversion during cooldown is rejected. A test covers cost, success and rejection. |
| FR-010 | UI to view and convert pillars. | Must | The HUD shows four pillar levels. A key or button opens conversion. A play pass confirms the flow. |
| FR-011 | Save/load of pillar state. | Must | `saveWorld` and `loadWorld` include pillar levels and building pillars. A round-trip test passes. |
| FR-012 | Simple art for the new buildings. | Must | Four SVG files under `src/assets/art/`, one per pillar, ASCII, 48 px tile. A guard test checks. |
| FR-013 | Grime sources tied to pillars. | Should | Each pillar building adds a grime source. Multi-source grime (PR-019) lands here. A test covers at least two sources. |
| FR-014 | Title screen. | Should | A title screen shows on load with the game name and a start action. A play pass confirms. |
| FR-015 | Unified UI model. | Should | Panels share one model for selection and actions. A test covers selection state. |
| FR-016 | Settings screen. | Could | Volume and mute persist. A test covers load/save of settings. |
| FR-017 | Background music. | Could | One looping cue with mute toggle. A play pass confirms. |

## 9. Non-functional requirements

| ID | Requirement | Priority | Acceptance criteria |
|---|---|---|---|
| NFR-001 | Browser matrix: Chrome and Firefox at 1280 by 720. | Must | Smoke test passes in both browsers. Chrome passed in V2; Firefox open. |
| NFR-002 | Frame rate on the stated test machine (i5-8250U, 8 GB, Windows 11, 1920 by 1080). | Must | 60 fps sustained; measurement recorded with hardware and tool. Open from V2. |
| NFR-003 | Core purity: no engine, DOM, storage or network import in `src/core`. | Must | Guard test passes. |
| NFR-004 | Art is self-made ASCII SVG under `src/assets/art/`. | Must | Guard test passes. |
| NFR-005 | Test coverage: every Must FR has a named test. | Must | Traceability matrix updated. |
| NFR-006 | Balancing pass: a written note comparing V3 economy with V2. | Should | Note in `docs/traceability.md`. |
| NFR-007 | Audio review by the Director. | Should | Director confirms the cues. Carried from V2. |

## 10. Risks and assumptions

- Assumed: the courthouse is the only building that can mediate conversion. Confirm in design.
- Assumed: conversion cooldown is measured in ticks. Confirm in design.
- Risk: four pillars dilute focus. Mitigation: keep each pillar to one level and one effect in V3.
- Risk: save migration from V2. Mitigation: decide the migration rule in design before any V3 code.
- Risk: open browser and performance checks repeat the V1 deployment gap. Mitigation: assign owners now (Director for NFR-001 and NFR-002).

## 11. Traceability seeds

| Requirement | Planned test |
|---|---|
| FR-001 to FR-004 | `tests/pillars.test.ts` |
| FR-005, FR-006, FR-009 | `tests/conversion.test.ts` |
| FR-007 | `tests/core-guard.test.ts` |
| FR-008 | `tests/pillar-effects.test.ts` |
| FR-010 | Play pass |
| FR-011 | `tests/save-load.test.ts` (extended) |
| FR-012 | `tests/art.test.ts` (extended) |
| FR-013 | `tests/grime.test.ts` (extended) |

## 12. Deferred items

| Item | Target |
|---|---|
| Combat resolution | V4 |
| Diplomacy | V4 |
| Trade routes between towns | V4 |
| Multiplayer | V4 |
| Touch input and tutorial | V4 (D-027) |
| Rich art | V4 (D-029) |

## 13. Exit criteria (Phase 1)

- Every requirement has an ID, priority and acceptance criteria.
- Every deferred item is a Won't or belongs to a named later version.
- Assumptions are tagged `assumed: confirm`.
- The predecessor's Evaluation record is cited (section 2).
- The Director reviews and accepts this document before Phase 2.