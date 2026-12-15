import { expect, test } from "vitest";

import { MemoryStorage } from "../src/core/storage";
import { createWorld, loadWorld, placeTavern, saveWorld, step } from "../src/core/world";

test("save writes to storage", () => {
  const world = createWorld(1);
  const storage = new MemoryStorage();
  const result = saveWorld(world, storage);
  expect(result.ok).toBe(true);
  const raw = storage.load("town-management:v2:save");
  expect(raw).not.toBeNull();
});

test("load restores exact world state", () => {
  const world = createWorld(42);
  const storage = new MemoryStorage();
  saveWorld(world, storage);
  const result = loadWorld(storage);
  expect(result.ok).toBe(true);
  expect(result.world).not.toBeNull();
  expect(result.world?.seed).toBe(42);
  expect(result.world?.tick).toBe(0);
});

test("round-trip preserves state after ticks", () => {
  const placed = placeTavern(createWorld(7), { x: 2, y: 2 });
  let world = placed.world;
  for (let i = 0; i < 10; i += 1) {
    world = step(world);
  }
  const storage = new MemoryStorage();
  saveWorld(world, storage, 12345);
  const result = loadWorld(storage);
  expect(result.ok).toBe(true);
  expect(result.world?.tick).toBe(world.tick);
  expect(result.world?.wealth).toBe(world.wealth);
  expect(result.world?.rngState).toBe(world.rngState);
});

test("load rejects missing save", () => {
  const storage = new MemoryStorage();
  const result = loadWorld(storage);
  expect(result.ok).toBe(false);
  expect(result.code).toBe("NO_SAVE");
  expect(result.world).toBeNull();
});

test("load rejects invalid schema version", () => {
  const storage = new MemoryStorage();
  storage.save("town-management:v2:save", JSON.stringify({ schemaVersion: 99, world: createWorld(1) }));
  const result = loadWorld(storage);
  expect(result.ok).toBe(false);
  expect(result.code).toBe("INVALID_SCHEMA");
});

test("load rejects corrupt data", () => {
  const storage = new MemoryStorage();
  storage.save("town-management:v2:save", "not json");
  const result = loadWorld(storage);
  expect(result.ok).toBe(false);
  expect(result.code).toBe("CORRUPT_DATA");
});

test("load rejects missing world field", () => {
  const storage = new MemoryStorage();
  storage.save("town-management:v2:save", JSON.stringify({ schemaVersion: 2, savedAt: 0 }));
  const result = loadWorld(storage);
  expect(result.ok).toBe(false);
  expect(result.code).toBe("CORRUPT_DATA");
});

test("load rejects world without tick", () => {
  const storage = new MemoryStorage();
  storage.save("town-management:v2:save", JSON.stringify({ schemaVersion: 2, savedAt: 0, world: { wealth: 40 } }));
  const result = loadWorld(storage);
  expect(result.ok).toBe(false);
  expect(result.code).toBe("CORRUPT_DATA");
});

test("save includes savedAt timestamp", () => {
  const world = createWorld(1);
  const storage = new MemoryStorage();
  saveWorld(world, storage, 999);
  const raw = storage.load("town-management:v2:save");
  const parsed = JSON.parse(raw!);
  expect(parsed.savedAt).toBe(999);
  expect(parsed.schemaVersion).toBe(2);
});
