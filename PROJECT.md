# PROJECT.md - Town Management ("Towny McTownston")

**Status:** V1 core complete (T-005 to T-008). Playable view landed (T-009). The Director played the build on 2026-12-14; the notes led to the view fixes in T-011. V1 closed on 2026-12-14 with the verdict Complete with accepted deviations; see `docs/requirements-v1.md` section 11. Stack: TypeScript + Vite + Phaser 3 on Bun 1.4.5.
**Owner:** the Director (human user).

## Purpose

A medieval town management game. The player runs a town and many linked systems at two levels: the town (Military, Wealth, Culture, Faith) and single buildings (tavern, inn, market, courthouse). Townspeople have goals and traits. Buildings go on a grid.

## Commands

The toolchain runs on Bun 1.4.5.

| Task | Command |
|---|---|
| install | bun install |
| dev | bun run dev |
| build | bun run build |
| test | bun run test |
| typecheck | bunx tsc --noEmit |
| lint | - (none configured) |

## Structure

| Path | What it holds |
|---|---|
| `AGENTS.md` | Agent rulebook. Synced copy - never edit. |
| `src/core/` | Pure simulation core. No engine, DOM, storage or network import (NFR-001). |
| `src/main.ts` | Phaser boot with a blank scene. |
| `tests/` | Vitest: smoke, NFR-001, NFR-004 and NFR-005 guards, dev server, game rules and RNG. |
| `scripts/mutation-check.sh` | PR-014 mutation probe: break one price, expect the suite to fail. |
| `index.html`, `vite.config.ts`, `tsconfig.json` | Entry page and build/test config. |
| `PROJECT.md` | This file: purpose, commands, IDs, invariants. |
| `README.md` | Short project intro. |
| `TODO.md` | Agenda, open decisions, proposals, backlog. |
| `docs/orchestration.md` | SCO: the multi-agent process for this repo. |
| `docs/requirements-vN.md` | Requirements per version (created in Phase 1). |
| `docs/design.md` | Design notes (created in Phase 2). |
| `docs/design-inspirations.md` | What we take from Retail Tycoon 2 and Oxygen Not Included. |
| `docs/traceability.md` | Requirement to test evidence per version (Phase 4). |
| `docs/lifecycle.md` | Phase status per version (created in Phase 1). |
| `state/` | SCO records: plan, tasks, decisions, log, contracts, reports, critique, verdicts. |
| `tmp/` | Scratch. Git-ignored. Never a source of truth. |

## IDs

| Prefix | Used for |
|---|---|
| `FR-###` | Functional requirement |
| `NFR-###` | Non-functional requirement |
| `T-###` | SCO task |
| `D-###` | Decision record |
| `F-###` | Audit finding (scoped to its contract) |

Every commit, PR and task carries a requirement or issue ID, or states `Refs: none (<reason>)` (`AGENTS.md` section 4).

## Authorized files and folders

Per `AGENTS.md` section 9, agents may create or update these without asking:

- `TODO.md`
- `PROJECT.md` (commands, structure, gotchas - see the approval rule below)
- `docs/` (the documents listed in Structure)
- `state/` (only through the SCO process in `docs/orchestration.md`)

Nothing else. Do not add planning or scratch markdown elsewhere.

## Domain invariants

Gameplay invariants will come with the simulation core. Process invariants apply now:

- P1. The Director is the only authority on scope, priority and acceptance.
- P2. `AGENTS.md` section 0 wins over every other rule, including `docs/orchestration.md` and chat.
- P3. A `state/` record is immutable once written. Correct it by superseding, never by editing.
- P4. Each `state/` file has one writer role (`docs/orchestration.md` section 2). Builders never write plan, tasks or decisions.
- P5. No commit, push or deploy without an explicit Director request. No AI attribution anywhere.

## Gotchas

- `tmp/` is git-ignored. A note left there can disappear.
- `AGENTS.md` is a synced copy from the canonical rulebook. Propose changes in `TODO.md`; never edit the file.
- The shell is Git Bash on Windows. Use POSIX commands and forward-slash paths.

## Approval rule

Commands, structure and gotchas stay current in the same change that alters them. Invariants, ID formats, authorized files and extra rules change only with human approval.

## Guardrails

- G1. No agent writes a Director signature or a Director acceptance. Only the Director can co-sign or accept.
- G2. Before any co-sign or acceptance, the Planner explains the task or decision to the Director in plain words: the objective, the files it touches, what it does not do, and how it is checked. The Director must confirm before signing.
- G3. Any agent-fabricated signature or acceptance is invalid and must be recorded in `state/DECISIONS.md`.
- G4. No code change for a controlled task without a contract and a real Director co-sign.
- G5. Decisions must be explained plainly and thoroughly to the Director before signing.
