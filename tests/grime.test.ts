import { expect, test } from "vitest";

import { clean, createWorld, placeTavern, step } from "../src/core/world";

function runToFirstSale(seed: number): ReturnType<typeof createWorld> {
  const placed = placeTavern(createWorld(seed), { x: 2, y: 2 });
  let world = placed.world;
  for (let i = 0; i < 120; i += 1) {
    const before = world.wealth;
    world = step(world);
    if (world.wealth > before) {
      break;
    }
  }
  return world;
}

test("grime starts at 0", () => {
  const world = createWorld(1);
  expect(world.grime).toBe(0);
  expect(world.highGrime).toBe(false);
});

test("grime accumulates +1 per 10-tick block when a sale occurred", () => {
  let world = runToFirstSale(11);
  expect(world.stats.salesCount).toBeGreaterThanOrEqual(1);
  while (world.tick % 10 !== 0) {
    world = step(world);
  }
  expect(world.grime).toBeGreaterThanOrEqual(1);
});

test("no grime accumulates without sales", () => {
  const placed = placeTavern(createWorld(1), { x: 2, y: 2 });
  let world = { ...placed.world, stock: [] as typeof placed.world.stock };
  const startGrime = world.grime;
  for (let i = 0; i < 30; i += 1) {
    world = step(world);
  }
  expect(world.grime).toBe(startGrime);
});

test("clean reduces grime by 3 and costs 5 wealth", () => {
  const placed = placeTavern(createWorld(1), { x: 2, y: 2 });
  const world = { ...placed.world, grime: 5, wealth: 40 };
  const result = clean(world);
  expect(result.ok).toBe(true);
  expect(result.world.grime).toBe(2);
  expect(result.world.wealth).toBe(35);
});

test("clean clamps grime at 0", () => {
  const placed = placeTavern(createWorld(1), { x: 2, y: 2 });
  const world = { ...placed.world, grime: 2, wealth: 40 };
  const result = clean(world);
  expect(result.ok).toBe(true);
  expect(result.world.grime).toBe(0);
});

test("clean refused when wealth < 5", () => {
  const placed = placeTavern(createWorld(1), { x: 2, y: 2 });
  const world = { ...placed.world, grime: 5, wealth: 3 };
  const result = clean(world);
  expect(result.ok).toBe(false);
  expect(result.code).toBe("INSUFFICIENT_WEALTH");
});

test("clean refused when grime is 0", () => {
  const placed = placeTavern(createWorld(1), { x: 2, y: 2 });
  const world = { ...placed.world, grime: 0, wealth: 40 };
  const result = clean(world);
  expect(result.ok).toBe(false);
  expect(result.code).toBe("NO_GRIME");
});

test("clean refused outside trading phase", () => {
  const world = createWorld(1);
  const result = clean(world);
  expect(result.ok).toBe(false);
  expect(result.code).toBe("NOT_TRADING");
});

test("recovery at 5 or less lifts high grime", () => {
  const placed = placeTavern(createWorld(1), { x: 2, y: 2 });
  const world = { ...placed.world, grime: 6, highGrime: true, wealth: 40 };
  const result = clean(world);
  expect(result.ok).toBe(true);
  expect(result.world.grime).toBe(3);
  expect(result.world.highGrime).toBe(false);
});
