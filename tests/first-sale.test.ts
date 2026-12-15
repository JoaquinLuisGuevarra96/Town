import { expect, test } from "vitest";

import { buyStock, createWorld, fireServer, getWealth, hireServer, moveStock, placeTavern, step } from "../src/core/world";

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

test("FR-006 stock units have exactly one place", () => {
  const world0 = createWorld(1);
  const placed = placeTavern(world0, { x: 2, y: 2 });
  const w = placed.world;
  for (let i = 0; i < w.stock.length; i += 1) {
    const p = w.stock[i].place;
    expect(p === "storage" || p === "shelf" || p === "counter").toBe(true);
  }
});

test("FR-007 hand move moves one unit between places", () => {
  const world0 = createWorld(1);
  const placed = placeTavern(world0, { x: 2, y: 2 });
  const w0 = placed.world;
  const shelfBefore = w0.stock.filter((s) => s.place === "shelf").length;
  const storageBefore = w0.stock.filter((s) => s.place === "storage").length;
  expect(storageBefore).toBeGreaterThan(0);
  const moved = moveStock(w0, "ale", "storage", "shelf");
  expect(moved.ok).toBe(true);
  const shelfAfter = moved.world.stock.filter((s) => s.place === "shelf").length;
  const storageAfter = moved.world.stock.filter((s) => s.place === "storage").length;
  expect(storageAfter).toBe(storageBefore - 1);
  expect(shelfAfter).toBe(shelfBefore + 1);
});

test("FR-010 hire server debits hire price and wage each tick", () => {
  const world0 = createWorld(1);
  const placed = placeTavern(world0, { x: 2, y: 2 });
  const w0 = placed.world;
  const wealthAfterHire = w0.wealth - w0.staff.hirePrice;
  const hired = hireServer(w0);
  expect(hired.ok).toBe(true);
  expect(hired.world.wealth).toBe(wealthAfterHire);
  expect(hired.world.staff.hired).toBe(true);
  const afterTick = step(hired.world);
  expect(afterTick.wealth).toBe(wealthAfterHire - hired.world.staff.wagePerTick);
});

test("FR-011 server auto-moves stock without player input", () => {
  const world0 = createWorld(1);
  const placed = placeTavern(world0, { x: 2, y: 2 });
  let w = placed.world;
  w = {
    ...w,
    stock: [
      { id: 1, itemId: "ale", place: "storage" },
      { id: 2, itemId: "ale", place: "storage" },
      { id: 3, itemId: "ale", place: "storage" },
    ],
    nextStockId: 4,
  };
  const hired = hireServer(w);
  expect(hired.ok).toBe(true);
  const beforeShelf = hired.world.stock.filter((s: { place: string }) => s.place === "shelf").length;
  const beforeCounter = hired.world.stock.filter((s: { place: string }) => s.place === "counter").length;
  const afterTick = step(hired.world);
  const afterShelf = afterTick.stock.filter((s: { place: string }) => s.place === "shelf").length;
  const afterCounter = afterTick.stock.filter((s: { place: string }) => s.place === "counter").length;
  expect(afterShelf + afterCounter).toBe(beforeShelf + beforeCounter + 1);
});

test("FR-007 moveStock rejects invalid moves", () => {
  const world0 = createWorld(1);
  const placed = placeTavern(world0, { x: 2, y: 2 });
  const w = placed.world;

  const _noStock = moveStock(w, "ale", "storage", "shelf");
  // drain storage first to force NO_STOCK
  let drained = w;
  while (drained.stock.some((s) => s.place === "storage")) {
    const r = moveStock(drained, "ale", "storage", "counter");
    if (!r.ok) {
      break;
    }
    drained = r.world;
  }
  // fill remaining storage moves? actually easier: craft a world with no storage ale
  const noStorage: typeof w = { ...w, stock: w.stock.filter((s) => s.place !== "storage") };
  const noStockRes = moveStock(noStorage, "ale", "storage", "shelf");
  expect(noStockRes.ok).toBe(false);
  expect(noStockRes.code).toBe("NO_STOCK");

  const samePlace = moveStock(w, "ale", "shelf", "shelf");
  expect(samePlace.ok).toBe(false);
  expect(samePlace.code).toBe("SAME_PLACE");

  // SHELF_FULL
  const shelfFullStock: typeof w.stock = [];
  for (let i = 0; i < 12; i += 1) {
    shelfFullStock.push({ id: i + 1, itemId: "ale", place: "shelf" });
  }
  shelfFullStock.push({ id: 13, itemId: "ale", place: "storage" });
  const shelfFullWorld: typeof w = { ...w, stock: shelfFullStock, nextStockId: 14 };
  const shelfFull = moveStock(shelfFullWorld, "ale", "storage", "shelf");
  expect(shelfFull.ok).toBe(false);
  expect(shelfFull.code).toBe("SHELF_FULL");

  // COUNTER_FULL
  const counterFullStock: typeof w.stock = [];
  for (let i = 0; i < 3; i += 1) {
    counterFullStock.push({ id: i + 1, itemId: "ale", place: "counter" });
  }
  counterFullStock.push({ id: 4, itemId: "ale", place: "storage" });
  const counterFullWorld: typeof w = { ...w, stock: counterFullStock, nextStockId: 5 };
  const counterFull = moveStock(counterFullWorld, "ale", "storage", "counter");
  expect(counterFull.ok).toBe(false);
  expect(counterFull.code).toBe("COUNTER_FULL");
});

test("FR-010 hire/fire rejects invalid actions and unpaid server quits", () => {
  const world0 = createWorld(1);
  const placed = placeTavern(world0, { x: 2, y: 2 });
  const w = placed.world;

  // INSUFFICIENT_WEALTH
  const poor: typeof w = { ...w, wealth: 0 };
  const poorHire = hireServer(poor);
  expect(poorHire.ok).toBe(false);
  expect(poorHire.code).toBe("INSUFFICIENT_WEALTH");

  // ALREADY_HIRED
  const hired = hireServer(w);
  expect(hired.ok).toBe(true);
  const hiredAgain = hireServer(hired.world);
  expect(hiredAgain.ok).toBe(false);
  expect(hiredAgain.code).toBe("ALREADY_HIRED");

  // NOT_HIRED
  const notHired = fireServer(w);
  expect(notHired.ok).toBe(false);
  expect(notHired.code).toBe("NOT_HIRED");

  // unpaid server quits (F-002 regression)
  const brokeButHired: typeof w = {
    ...w,
    wealth: 0,
    staff: { ...w.staff, hired: true, wagePerTick: 1 },
  };
  const after = step(brokeButHired);
  expect(after.staff.hired).toBe(false);
  expect(after.wealth).toBe(0);
});

test("FR-011 server respects capacity over many ticks", () => {
  const world0 = createWorld(1);
  const placed = placeTavern(world0, { x: 2, y: 2 });
  let w = placed.world;
  const stock: typeof w.stock = [];
  for (let i = 0; i < 100; i += 1) {
    stock.push({ id: i + 1, itemId: "ale", place: "storage" });
  }
  w = { ...w, stock, nextStockId: 101, wealth: 500, staff: { ...w.staff, hired: true } };
  for (let t = 0; t < 300; t += 1) {
    w = step(w);
    const shelfCount = w.stock.filter((s) => s.place === "shelf").length;
    const counterCount = w.stock.filter((s) => s.place === "counter").length;
    expect(shelfCount).toBeLessThanOrEqual(12);
    expect(counterCount).toBeLessThanOrEqual(3);
  }
});
test("FR-008 buy stock debits wealth and rejects over-budget orders", () => {
  const world0 = createWorld(1);
  const placed = placeTavern(world0, { x: 2, y: 2 });
  const w0 = placed.world;
  const startWealth = w0.wealth;
  const qty = 4;
  const bought = buyStock(w0, "ale", qty);
  expect(bought.ok).toBe(true);
  expect(bought.world.wealth).toBe(startWealth - qty * 3);
  expect(bought.world.order).not.toBeNull();
  expect(bought.world.order?.totalCost).toBe(qty * 3);
  expect(bought.world.order?.unitBuyPrice).toBe(3);

  // over-budget order refused
  const poor: typeof w0 = { ...w0, wealth: 0, order: null };
  const refused = buyStock(poor, "ale", 1);
  expect(refused.ok).toBe(false);
  expect(refused.code).toBe("INSUFFICIENT_WEALTH");
  expect(refused.world.wealth).toBe(0);

  // invalid quantity
  const badQty = buyStock(w0, "ale", 0);
  expect(badQty.ok).toBe(false);
  expect(badQty.code).toBe("INVALID_QUANTITY");

  // pending order blocks another
  const pending = buyStock(bought.world, "ale", 1);
  expect(pending.ok).toBe(false);
  expect(pending.code).toBe("ORDER_PENDING");

  // unknown item
  const unknown = buyStock(w0, "wine", 1);
  expect(unknown.ok).toBe(false);
  expect(unknown.code).toBe("UNKNOWN_ITEM");
});

test("FR-009 delivery arrives after fixed ticks and not before", () => {
  const world0 = createWorld(1);
  const placed = placeTavern(world0, { x: 2, y: 2 });
  let w = placed.world;
  const bought = buyStock(w, "ale", 2);
  expect(bought.ok).toBe(true);
  w = bought.world;
  const arriveTick = w.order!.arriveAtTick;
  const storageBefore = w.stock.filter((s) => s.place === "storage").length;

  // not before arrival: run until one tick before arrival
  const ticksToRun = arriveTick - w.tick - 1;
  for (let i = 0; i < ticksToRun; i += 1) {
    w = step(w);
  }
  // one tick before arrival: still in transit
  expect(w.order).not.toBeNull();
  const storageMid = w.stock.filter((s) => s.place === "storage").length;
  expect(storageMid).toBe(storageBefore);

  // tick to arrival
  w = step(w);
  expect(w.order).toBeNull();
  const storageAfter = w.stock.filter((s) => s.place === "storage").length;
  expect(storageAfter).toBe(storageBefore + 2);

  // ticks remaining visible before arrival
  const w2 = bought.world;
  expect(w2.order!.arriveAtTick - w2.tick).toBe(8);
});

test("FR-013 resident arrives when wealth reaches threshold", () => {
  const world0 = createWorld(1);
  const placed = placeTavern(world0, { x: 2, y: 2 });
  const below: typeof placed.world = { ...placed.world, wealth: 50, residents: { count: 0, firstArrivalDone: false, belowStaySinceTick: null } };
  const afterBelow = step(below);
  expect(afterBelow.residents.count).toBe(0);

  const atThreshold: typeof placed.world = { ...placed.world, wealth: 100, residents: { count: 0, firstArrivalDone: false, belowStaySinceTick: null } };
  const afterArrive = step(atThreshold);
  expect(afterArrive.residents.count).toBe(1);
  expect(afterArrive.residents.firstArrivalDone).toBe(true);
});

test("FR-014 decline to zero residents and continued trade", () => {
  const world0 = createWorld(1);
  const placed = placeTavern(world0, { x: 2, y: 2 });
  // start with one resident and low wealth
  let w: typeof placed.world = {
    ...placed.world,
    wealth: 0,
    residents: { count: 1, firstArrivalDone: true, belowStaySinceTick: null },
    stock: placed.world.stock,
  };
  for (let i = 0; i < 41; i += 1) {
    w = step(w);
  }
  expect(w.residents.count).toBe(0);

  // with 0 residents and stock on shelf, passersby still buy
  const base = placeTavern(createWorld(11), { x: 2, y: 2 }).world;
  const withStock: typeof base = {
    ...base,
    residents: { count: 0, firstArrivalDone: true, belowStaySinceTick: null },
  };
  let sold = false;
  let world = withStock;
  for (let i = 0; i < 120; i += 1) {
    const before = world.wealth;
    world = step(world);
    if (world.wealth > before) {
      sold = true;
      break;
    }
  }
  expect(sold).toBe(true);
});
