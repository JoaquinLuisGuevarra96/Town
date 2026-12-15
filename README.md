# [Working Title] Towny McTownston

A town management game.

## Project docs

- `PROJECT.md` — purpose, commands, IDs, invariants.
- `docs/orchestration.md` — the multi-agent process (SCO).
- `TODO.md` — agenda, open decisions, proposals.

## Play

The V1 core is complete: place a tavern, buy stock, move it by hand or with a server, sell to passersby, earn wealth, gain a resident and decline to zero.

```
bun install
bun run dev
```

Keys in the game: `H` hire or fire the server, `B` buy 3 ale, `1` storage to shelf, `2` shelf to counter, `3` counter to shelf, `4` shelf to storage. Click a 2x2 spot to place the tavern; the spot is its top-left corner. A green or red footprint under the pointer shows whether the spot is allowed.

`bun run test` runs the suite. `bun run mutation-check` checks that the suite still fails on a broken price. Phase status is in `docs/lifecycle.md`; requirement evidence is in `docs/traceability.md`.
