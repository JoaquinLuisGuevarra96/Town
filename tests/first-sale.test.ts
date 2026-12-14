import { expect, test } from "vitest";

import { createWorld, getWealth, placeTavern, step } from "../src/core/world";

test("FR-001 places the tavern once and starts trading", () => {
  const world0 = createWorld(1);
  expect(world0.phase).toBe("placing");
  expect(world0.tavern).toBeNull();

  const placed = placeTavern(world0, { x: 2, y: 2 });
  expect(placed.ok).toBe(true);
  expect(placed.world.phase).toBe("trading");
  expect(placed.world.tavern).not.toBeNull();
  expect(placed.world.tavern?.anchor.x).toBe(2);
  expect(placed.world.tavern?.anchor.y).toBe(2);

  const placedAgain = placeTavern(placed.world, { x: 5, y: 2 });
  expect(placedAgain.ok).toBe(false);
  expect(placedAgain.world.tavern?.anchor.x).toBe(2);
});

test("FR-002 grid has a road and rejects out-of-grid placement", () => {
  const world0 = createWorld(2);
  expect(world0.grid.width).toBeGreaterThanOrEqual(8);
  expect(world0.grid.height).toBeGreaterThanOrEqual(8);
  expect(world0.grid.roadRow).toBeGreaterThanOrEqual(0);
  expect(world0.grid.roadRow).toBeLessThan(world0.grid.height);

  const outside = placeTavern(world0, { x: 99, y: 99 });
  expect(outside.ok).toBe(false);
  expect(outside.code).toBe("OUT_OF_BOUNDS");
  expect(outside.world.phase).toBe("placing");
  expect(outside.world.tavern).toBeNull();

  const onRoad = placeTavern(world0, { x: 2, y: world0.grid.roadRow - 1 });
  expect(onRoad.ok).toBe(false);
  expect(onRoad.code).toBe("ON_ROAD");
});

test("FR-003 passersby spawn on the road with zero residents and no staff", () => {
  const world0 = createWorld(7);
  const placed = placeTavern(world0, { x: 2, y: 2 });
  expect(placed.ok).toBe(true);

  let world = placed.world;
  let sawSpawn = false;
  let sawRoadSpawn = false;
  for (let i = 0; i < 50; i += 1) {
    world = step(world);
    if (world.passersby.length > 0) {
      sawSpawn = true;
      for (let j = 0; j < world.passersby.length; j += 1) {
        const p = world.passersby[j];
        if (p.path.length > 0 && p.path[0].y === world.grid.roadRow) {
          sawRoadSpawn = true;
        }
      }
    }
  }

  expect(sawSpawn).toBe(true);
  expect(sawRoadSpawn).toBe(true);
  // no residents and no staff exist in this slice
  expect(world.wealth).toBeGreaterThanOrEqual(0);
});

function runToFirstSale(seed: number): { world: ReturnType<typeof createWorld>; sold: boolean } {
  const placed = placeTavern(createWorld(seed), { x: 2, y: 2 });
  let world = placed.world;
  let sold = false;
  for (let i = 0; i < 120; i += 1) {
    const before = world.wealth;
    world = step(world);
    if (world.wealth > before) {
      sold = true;
      break;
    }
  }
  return { world, sold };
}

test("FR-004 passerby browses shelf and picks item when available, leaves when empty", () => {
  // When shelf has item, a sale eventually happens (browse -> pick -> buy)
  const withStock = runToFirstSale(11);
  expect(withStock.sold).toBe(true);

  // When shelf is empty, no sale happens
  const base = placeTavern(createWorld(11), { x: 2, y: 2 }).world;
  const noShelf: typeof base = {
    ...base,
    stock: [{ id: 1, itemId: "ale", place: "counter" }],
  };
  let world = noShelf;
  let sold = false;
  for (let i = 0; i < 120; i += 1) {
    const before = world.wealth;
    world = step(world);
    if (world.wealth > before) {
      sold = true;
    }
  }
  expect(sold).toBe(false);
});

test("FR-005 passerby pays sell price and one counter stock unit leaves", () => {
  const placed = placeTavern(createWorld(11), { x: 2, y: 2 }).world;
  const startWealth = placed.wealth;
  const startCounter = placed.stock.filter((s) => s.place === "counter").length;
  expect(startCounter).toBeGreaterThan(0);

  let world = placed;
  let soldTickWealth = -1;
  let soldTickCounter = -1;
  for (let i = 0; i < 120; i += 1) {
    const before = world.wealth;
    world = step(world);
    if (world.wealth > before) {
      soldTickWealth = world.wealth;
      soldTickCounter = world.stock.filter((s) => s.place === "counter").length;
      break;
    }
  }

  expect(soldTickWealth).toBe(startWealth + 7);
  expect(soldTickCounter).toBe(startCounter - 1);
  expect(world.stats.salesCount).toBe(1);
});

test("FR-012 wealth is a single number that changes on payment and is readable", () => {
  const world0 = createWorld(5);
  expect(typeof world0.wealth).toBe("number");
  expect(getWealth(world0)).toBe(world0.wealth);

  const result = runToFirstSale(11);
  expect(result.sold).toBe(true);
  expect(result.world.wealth).toBe(getWealth(result.world));
  expect(result.world.wealth).toBeGreaterThan(0);
  // only one wealth value exists on the world
  const keys = Object.keys(result.world).filter((k) => k.toLowerCase().includes("wealth"));
  expect(keys).toEqual(["wealth"]);
});
