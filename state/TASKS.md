# Tasks

| ID | Title | Route | Status | Depends on | Refs | Contract | Parent | Risk | Attempts |
|---|---|---|---|---|---|---|---|---|---|
| T-001 | Write requirements v1 and the lifecycle tracker | controlled | accepted | - | none (PR-001; this task creates the FR catalogue) | contracts/T-001.json | - | low | 0 |
| T-002 | Write design doc for V1 | controlled | accepted | T-001 | FR-001..FR-014, NFR-001..NFR-006 | contracts/T-002.json | - | low | 0 |
| T-003 | Stack scaffold: TypeScript, Vite, Phaser 3, Vitest on Bun | controlled | accepted | T-001, T-002 | NFR-001, NFR-003, NFR-004, NFR-005 | contracts/T-003.json | - | low | 2 |
| T-004 | PR-003 trial: one pure module with real tests | controlled | ready | T-003 | NFR-001, NFR-003 | - | - | low | 0 |

Notes: T-001 and T-002 are accepted. T-001 audit waived by D-015; T-002 audit isolated (opencode-auditor-t002). T-003 contract v1 co-signed by the Director 2026-12-13T17:14:00Z. Attempt 1 executed same-context and was rejected at step [7] (D-018). Attempt 2 ran cold from `contracts/T-003.brief.md`, then two cold audits (attempt 2 and correction 2). All findings are fixed. Verdict `contracts/../verdicts/T-003.v3.json` is accepted and the Director accepted T-003 at step [7]. T-004 is ready.
