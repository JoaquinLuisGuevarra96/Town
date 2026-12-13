# PROJECT.md — Town Management ("Towny McTownston")

**Status:** Base formalization. No game code yet. Stack chosen: TypeScript + Vite + Phaser 3, with a plain TypeScript simulation core (`TODO.md` D-002).
**Owner:** the Director (human user).

## Purpose

A medieval town management game. The player runs a town and many linked systems at two levels: the town (Military, Wealth, Culture, Faith) and single buildings (tavern, inn, market, courthouse). Townspeople have goals and traits. Buildings go on a grid.

## Commands

No runtime is installed yet, so there are no build, test or run commands. Add them here in the same change that adds the runtime.

| Task | Command |
|---|---|
| install | — |
| dev | — |
| build | — |
| test | — |
| lint | — |

## Structure

| Path | What it holds |
|---|---|
| `AGENTS.md` | Agent rulebook. Synced copy — never edit. |
| `PROJECT.md` | This file: purpose, commands, IDs, invariants. |
| `README.md` | Short project intro. |
| `TODO.md` | Agenda, open decisions, proposals, backlog. |
| `docs/orchestration.md` | SCO: the multi-agent process for this repo. |
| `docs/requirements-vN.md` | Requirements per version (created in Phase 1). |
| `docs/design.md` | Design notes (created in Phase 2). |
| `docs/design-inspirations.md` | What we take from Retail Tycoon 2 and Oxygen Not Included. |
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

Every commit, PR and task carries a requirement or issue ID, or states `Refs: none (<reason>)` (`AGENTS.md` §4).

## Authorized files and folders

Per `AGENTS.md` §9, agents may create or update these without asking:

- `TODO.md`
- `PROJECT.md` (commands, structure, gotchas — see the approval rule below)
- `docs/` (the documents listed in Structure)
- `state/` (only through the SCO process in `docs/orchestration.md`)

Nothing else. Do not add planning or scratch markdown elsewhere.

## Domain invariants

Gameplay invariants will come with the simulation core. Process invariants apply now:

- P1. The Director is the only authority on scope, priority and acceptance.
- P2. `AGENTS.md` §0 wins over every other rule, including `docs/orchestration.md` and chat.
- P3. A `state/` record is immutable once written. Correct it by superseding, never by editing.
- P4. Each `state/` file has one writer role (`docs/orchestration.md` §2). Executors never write plan, tasks or decisions.
- P5. No commit, push or deploy without an explicit Director request. No AI attribution anywhere.

## Gotchas

- `tmp/` is git-ignored. A note left there can disappear.
- `AGENTS.md` is a synced copy from the canonical rulebook. Propose changes in `TODO.md`; never edit the file.
- The shell is Git Bash on Windows. Use POSIX commands and forward-slash paths.

## Approval rule

Commands, structure and gotchas stay current in the same change that alters them. Invariants, ID formats, authorized files and extra rules change only with human approval.
