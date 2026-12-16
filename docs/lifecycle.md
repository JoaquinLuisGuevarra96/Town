# Lifecycle

Phase status per version. Phases follow `AGENTS.md` section 12.1. The predecessor gate for the next version cites the V1 Evaluation record.

| Version | Phase | Status | Evidence or note |
|---|---|---|---|
| V1 | Requirements | accepted | `docs/requirements-v1.md` accepted (T-001) |
| V1 | Design | accepted | `docs/design.md` accepted (T-002), 2026-12-13 |
| V1 | Development | accepted | Scaffold (T-003), first-sale slice (T-005), stock and server (T-006), supplier (T-007), residents and decline (T-008), playable view (T-009), view fixes from the play pass (T-011). FR-001 to FR-014 land in `src/core/world.ts` with no engine import. |
| V1 | Testing | accepted | `docs/traceability.md` written 2026-12-14: 32 tests pass, type check passes, build passes, mutation check passes, NFR-004 guard added (T-010). The FR-001 and FR-014 play notes were given on 2026-12-14. Two checks stay open for Phase 6 and belong to the Director: NFR-002 (frame rate) and NFR-006 (Chrome and Firefox). |
| V1 | Evaluation | accepted | `docs/requirements-v1.md` section 11. The Director played the build on 2026-12-14 and gave the notes in section 11.4; T-011 fixed the two view defects those notes reported. Verdict **Complete with accepted deviations**, confirmed by the Director in chat on 2026-12-14 after playing the fixed build. Seven deviations recorded, each with an owner and a target. V1 is closed. |
| V1 | Deployment | accepted (local) | Browser build served locally on 127.0.0.1 and played by the Director on 2026-12-14. No public host, and none is planned for V1. `bun run build` exit 0; the dev-server test starts and serves the page. |
| V1 | Monitoring | accepted | The M5 play session findings are in `docs/requirements-v1.md` section 11.4 and the V2 backlog. Two follow-ups from the play pass are backlog items: eight-direction walking with basic pathfinding, and the 2.5D isometric look (`docs/design-inspirations.md` section 7). The economy measurement (start 40, hire 25, wage 1) is kept as the baseline for the V2 balancing pass. No analytics data is collected. |

| V2 | Requirements | accepted | `docs/requirements-v2.md` accepted (T-013), 2026-12-15. Predecessor gate cites V1 Evaluation section 11. V2 scope per D-027: grime, inn, save/load, simple art, simple sound effects; desktop-only. |
| V2 | Design | accepted | `docs/design.md` V2 Design section (T-015), 2026-12-15. Grime, inn, save storage, art/sound provenance, NFR-002 test machine (D-028). D-024 deferred to V3. |
| V2 | Development | in progress | Grime (T-016), inn (T-017), save/load core (T-018), simple sound effects with mute control (T-019), and simple art (T-020) accepted. View has save/load/clean controls with toast feedback, six sound cues, key M mute, HUD mute label, and nine SVG sprites with a 48 px tile (576 x 706 canvas). 74 tests pass, type check and build clean. V2 Testing evidence is recorded; Evaluation record is prepared. |
| V2 | Testing | in progress | V2 traceability evidence written in `docs/traceability.md` (11 files / 74 tests, tsc and build clean, mutation 2/2, validate-state and check-refs OK). Browser smoke test at 1280 by 720 passed after the asset-loading fix; console clean. NFR-001, NFR-005 and NFR-006 remain open. |
| V2 | Evaluation | accepted | `docs/requirements-v2.md` section 10. Verdict **Complete with accepted deviations**, confirmed by the Director on 2026-12-16. Five deviations recorded with owners and targets (NFR-001 Firefox smoke, NFR-005 frame timing, NFR-006 balancing review, FR-011 audio review, FR-004 penalty visibility). V2 is closed. |

Rows for V2 to V4 are added as phases complete.

| V3 | Requirements | not started | V3 opens after V2 closure (2026-12-16). Scope per `docs/requirements-v2.md` section 7 and `PROJECT.md`: Military, Wealth, Culture and Faith as four pillars with converting buildings including the courthouse. Predecessor gate must cite the V2 Evaluation record (`docs/requirements-v2.md` section 10). |

**Play pass (PR-016).** Phase 4 (Testing) exit includes a short play pass: start the dev server, play one loop, and write the notes before Evaluation. A gate that is green while the game cannot be played is not a pass.
