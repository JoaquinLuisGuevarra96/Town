import { expect, test } from "vitest";

import { createWorld, placeInn, placeTavern, step } from "../src/core/world";

test("inn cannot be placed before tavern", () => {
  const world = createWorld(1);
  const result = placeInn(world, { x: 5, y: 5 });
  expect(result.ok).toBe(false);
  expect(result.code).toBe("NO_TAVERN");
});

test("inn placed after tavern", () => {
  const placed = placeTavern(createWorld(1), { x: 2, y: 2 });
  const result = placeInn(placed.world, { x: 5, y: 5 });
  expect(result.ok).toBe(true);
  expect(result.world.inn).not.toBeNull();
  expect(result.world.inn?.anchor.x).toBe(5);
  expect(result.world.inn?.anchor.y).toBe(5);
});

test("inn refuses duplicate placement", () => {
  const placed = placeTavern(createWorld(1), { x: 2, y: 2 });
  const first = placeInn(placed.world, { x: 5, y: 5 });
  const second = placeInn(first.world, { x: 7, y: 5 });
  expect(second.ok).toBe(false);
  expect(second.code).toBe("ALREADY_PLACED");
});

test("inn refuses road overlap", () => {
  const placed = placeTavern(createWorld(1), { x: 2, y: 2 });
  const result = placeInn(placed.world, { x: 5, y: placed.world.grid.roadRow - 1 });
  expect(result.ok).toBe(false);
  expect(result.code).toBe("ON_ROAD");
});

test("inn refuses out of bounds", () => {
  const placed = placeTavern(createWorld(1), { x: 2, y: 2 });
  const result = placeInn(placed.world, { x: 99, y: 99 });
  expect(result.ok).toBe(false);
  expect(result.code).toBe("OUT_OF_BOUNDS");
});

test("inn refuses tavern overlap", () => {
  const placed = placeTavern(createWorld(1), { x: 2, y: 2 });
  const result = placeInn(placed.world, { x: 2, y: 2 });
  expect(result.ok).toBe(false);
  expect(result.code).toBe("OVERLAPS_TAVERN");
});

test("inn visitor arrives after 15 ticks", () => {
  const placed = placeTavern(createWorld(1), { x: 2, y: 2 });
  const withInn = placeInn(placed.world, { x: 5, y: 5 });
  let world = { ...withInn.world, stock: [] as typeof withInn.world.stock };
  expect(world.inn?.visitors).toBe(0);
  for (let i = 0; i < 15; i += 1) {
    world = step(world);
  }
  expect(world.inn?.visitors).toBe(1);
});

test("inn visit completes after 5 ticks and adds 2 wealth", () => {
  const placed = placeTavern(createWorld(1), { x: 2, y: 2 });
  const withInn = placeInn(placed.world, { x: 5, y: 5 });
  let world = { ...withInn.world, stock: [] as typeof withInn.world.stock };
  const startWealth = world.wealth;
  // visitor arrives at tick 15
  for (let i = 0; i < 15; i += 1) {
    world = step(world);
  }
  expect(world.inn?.visitors).toBe(1);
  // visit lasts 5 ticks: completes at tick 20
  for (let i = 0; i < 5; i += 1) {
    world = step(world);
  }
  expect(world.wealth).toBe(startWealth + 2);
  expect(world.inn?.visitors).toBe(0);
});

test("inn capacity pauses arrivals at 3", () => {
  const placed = placeTavern(createWorld(1), { x: 2, y: 2 });
  const withInn = placeInn(placed.world, { x: 5, y: 5 });
  // Set up an inn already at capacity
  let world: typeof withInn.world = {
    ...withInn.world,
    stock: [] as typeof withInn.world.stock,
    inn: {
      ...withInn.world.inn!,
      visitors: 3,
      visits: [5, 5, 5],
      arrivalTimer: 14,
    },
  };
  const visitorsBefore = world.inn!.visitors;
  world = step(world);
  // capacity full, no new visitor
  expect(world.inn?.visitors).toBe(visitorsBefore);
});

test("inn completions before arrivals frees a slot", () => {
  const placed = placeTavern(createWorld(1), { x: 2, y: 2 });
  const withInn = placeInn(placed.world, { x: 5, y: 5 });
  // Set up: 3 visitors, one completing this tick, arrival timer at 14
  let world: typeof withInn.world = {
    ...withInn.world,
    stock: [] as typeof withInn.world.stock,
    inn: {
      ...withInn.world.inn!,
      visitors: 3,
      visits: [1, 5, 5],
      arrivalTimer: 14,
    },
  };
  const wealthBefore = world.wealth;
  world = step(world);
  // one visit completed (+2 wealth), slot freed, new visitor arrives (capacity was 3, now 2, so arrival happens)
  expect(world.wealth).toBe(wealthBefore + 2);
  expect(world.inn?.visitors).toBe(3); // 2 remaining + 1 new arrival
});
