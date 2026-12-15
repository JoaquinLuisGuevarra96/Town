# Design inspirations

**Status:** Design input, not canon. Feeds `docs/requirements-v1.md`.
**Scope:** The three games the Director named, plus a short genre comparison.
**Sources:** Game wikis, guides and developer interviews. Links inline.

## 1. Retail Tycoon 2 (Roblox) — the shop loop

The player runs one retail store. The loop is a physical chain, and every link costs money or time.

**The chain:** supply dock → storage → shelf → customer → cashier → exit.

**Mechanics that carry the game:**

- **Margin per item, and space per item.** Each product has a buy price, a sell price and a unit size. Categories sit at about 114–126% margin ([wiki table](https://retail-tycoon.fandom.com/wiki/Tips_(Retail_Tycoon_2))). Profit per square metre is a real decision, not a detail.
- **Staff are stations, not a headcount.** Cashier needs a register, restocker needs stock in storage, janitor needs a dumpster, manager needs a desk ([Roblox wiki](https://roblox.fandom.com/wiki/Secondhand_Studios/Retail_Tycoon_2)).
- **Staff cost twice.** A hire price plus a wage per minute. Over-hiring before sales cover wages is the classic early bankruptcy.
- **Rating is a visible demand multiplier.** Customer arrivals scale with store rating, parking spots and sign value. Rating comes from shelter, decoration, crowdedness and cleanliness ([guide](https://gamingroute.com/a-comprehensive-guide-to-mastering-roblox-retail-tycoon-2-from-beginner-to-business-mogul/)).
- **Automation is bought, not given.** A manager buys stock automatically, with a spend limit and a stock target. Instant delivery costs 25% more. So automation trades money for attention, and it can bankrupt you.
- **The core tension:** a small efficient store beats a large one you cannot afford to run.

**What we take:**

1. A physical chain with a bottleneck at each link. The fun is finding the bottleneck, not reading a number.
2. Staff as a station plus a recurring cost. Each role removes one chore and adds one wage.
3. A public rating that reacts to things the player can see: dirt, crowding, décor, stock.
4. Automation as a purchase with a downside.
5. Size is not progress by itself. Bigger must pay for itself.

**What we leave:** first-person truck driving, Roblox-scale item counts, real-time per-minute wages. Our tick is slower and our economy is town-wide.

## 2. Oxygen Not Included — long-term pressure

Klei's design method: "We started by playing with systems and figuring out what interesting challenges emerged" ([Game Developer](https://www.gamedeveloper.com/design/layering-challenges-in-klei-s-survival-sim-i-oxygen-not-included-i-)).

**Mechanics that carry the game:**

- **A closed system.** Nearly every input has an output, and most actions are conversions with a loss. Water becomes oxygen and hydrogen; a duplicant turns oxygen and food into carbon dioxide and waste water.
- **Scarcity over time.** Resources look plentiful, then run short. The map has a finite mass; only vents and meteors add to it.
- **Delayed ripples.** An outhouse needs dirt, makes polluted dirt, which spreads germs, which needs a washbasin, which needs water and makes polluted water, which needs a dump. One solution creates the next problem ([review](https://gideonsgaming.com/the-genius-design-of-oxygen-not-included-a-review/)).
- **One accumulating cost.** All power becomes heat. Deleting heat is rare and deep in the tech tree, so heat is the bill that always arrives.
- **Collapse is a spiral, not a single failure.** Stressed duplicants raise the stress of others; one vomiter can poison the water supply ([wiki](https://oxygennotincluded.wiki.gg/wiki/Guide/Getting_Started)).
- **Repair order is fixed:** life, then continuous supply, then expansion. Fix why a machine stopped before you build another ([guide](https://gemelog.jp/en/games/oxygen-not-included)).

**What we take:**

1. **Conversion chains with a net loss.** Town pillars can feed each other, but nothing is free.
2. **One pressure that only accumulates.** Our analogue of heat: unrest, grime, debt or decay. One number that punishes delay.
3. **Delayed consequences.** A cheap choice now becomes a problem three seasons later. This is the long-term hook.
4. **A spiral, not a cliff.** Bad conditions make worse conditions, with a clear way to break the chain.
5. **A visible order of repair.** The player can always tell what to fix first.

**What we leave:** per-tile gas and fluid simulation, temperature per cell, germ simulation. They cost frame time and tuning time, and they would break the low-spec target. We approximate: one scalar per building or district, updated on the tick.

## 3. How the two fit together

| Level | Retail Tycoon 2 gives | Oxygen Not Included gives |
|---|---|---|
| Minute to minute | Staff, stock, queues, cleanliness, rating | — |
| Season to season | Expansion, new categories, automation | Scarcity, conversion loss, delayed ripples |
| Whole game | — | One accumulating pressure and a spiral |

Our own layer is the town: Military, Wealth, Culture and Faith, with buildings that convert between them. A tavern makes Wealth and Culture, and costs grain and order. A courthouse makes order, and costs Wealth.

## 4. Genre reference (short)

- **Two Point series:** "accessible depth" — introduce one system at a time, allow failure, keep the tone light ([GamesIndustry.biz](https://www.gamesindustry.biz/how-two-point-studios-stands-out-in-the-competitive-management-sim-genre)).
- **RimWorld / Frostpunk:** mood and hope as meters you lose to, with staged thresholds rather than instant failure ([comparison](https://overbaked.studio/blog/management-simulation-game-tips)).

## 5. Answers from the Director (2026-12-12)

| # | Question | Answer | Effect |
|---|---|---|---|
| 1 | Which pressure accumulates? | Not decided. The Director will explore it later. | Out of V1 (see 5.3). |
| 2 | Continuous shop chain, or stock per building per tick? | Physical. The chain moves real stock between real places. The simulation also covers more than trade: one system type for each aspect of a townsperson. | Storage, shelf and counter become entities (see 5.1). |
| 3 | Hard failure, or only decline? | Only decline. The town can reach 0 residents and the game continues. | See 5.2. |

### 5.1 The townsperson model

The Director's direction: "more types that cover every aspect of a townsperson." Trade is one system, not the whole game. Each aspect gets its own system type with its own state, its own input and its own output: money, food, shelter, work, health, mood, faith, standing. V1 uses one aspect (money) and one townsperson state (a resident). Later versions add the rest.

### 5.2 Decline, not game over

The start is a hard baseline: one tavern that serves passersby. It is the player's first building and the floor under the economy. Passerby trade needs no residents, so an empty town still trades and still has a way back. Money from passersby pays for the first resident; residents open the systems the player wants.

Failure is a state, not an end: 0 residents, empty stock, no money. The player starts the climb again from the tavern. No screen ends the game.

### 5.3 What V1 leaves out

No accumulating pressure, no second building, no pillar beyond wealth, no save/load. The pressure question returns when the core loop holds.

## 6. Constraints this adds to the build

- The simulation must run without the renderer. Both inspirations are simulation-first; the screen only shows the model.
- Every conversion is data, not code: inputs, outputs, loss, time. That keeps tuning cheap.
- Rating and pressure must be readable from the map, not only from a panel.
- Stock has a place. A unit of stock is an entity with a location, so the player can find the chain on the map.
- No state ends the game. Every shut-down state (0 residents, no money) must keep a way back.

## 7. Don't Starve Together - the 2.5D isometric look

Added 2026-12-14 at the Director's request, after the M5 play pass. This is a presentation input, not a V1 scope change.

Klei's Don't Starve Together draws a 3D-looking world from 2D art. The ground is a fixed isometric grid, every object is a flat sprite with a footprint and a height, and the camera never rotates. Depth comes from draw order and from a small vertical offset per tile ([wiki](https://dontstarve.fandom.com/wiki/Don%27t_Starve_Together)).

**Mechanics that carry the look:**

- **One fixed isometric angle.** A tile is a diamond, and the world is drawn from one direction only. No camera rotation, so tile math stays simple.
- **Flat sprites with a height.** A building is a flat image with a footprint. The sprite is taller than the footprint, so it reads as a solid object.
- **Draw order sets depth.** Objects further down the screen draw in front. One sort key, no depth buffer.
- **Silhouette first.** Every object reads by its outline at a glance, so the player finds the building, the road and the stock without a label.
- **Free walking on the ground.** Characters walk on the ground plane at any angle, not on four grid directions.

**What we take:**

1. A 2.5D isometric view for the town: flat art, one fixed angle, a diamond grid. It gives depth without a 3D engine, so the low-spec target survives.
2. A silhouette-first drawing rule. The player must read the bottleneck from the map, not from the panel.
3. Eight-direction movement on the ground plane, with basic pathfinding around buildings. The current four-direction tile walk is a V1 shortcut.

**What we leave:** hand-drawn art, permadeath, the survival meters and the seasonal clock. Art stays out of V1 (D-006), and the survival needs belong to the V4 townsperson model.

**When it applies:** V2 at the earliest, after the Director confirms the V2 boundary (PR-006). The camera change touches the view only, because the simulation core already works in grid tiles and has no engine import.
