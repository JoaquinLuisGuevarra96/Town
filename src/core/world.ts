export type Place = "storage" | "shelf" | "counter";

export type SessionPhase = "placing" | "trading";

export type PasserbyStage =
  | "walking"
  | "browsing"
  | "waiting"
  | "paying"
  | "leaving"
  | "gone";

export interface Tile {
  x: number;
  y: number;
}

export interface Grid {
  width: number;
  height: number;
  roadRow: number;
}

export interface Tavern {
  anchor: Tile;
  width: number;
  height: number;
}

export interface StockUnit {
  id: number;
  itemId: string;
  place: Place;
}

export interface Passerby {
  id: number;
  stage: PasserbyStage;
  tile: Tile;
  path: Tile[];
  pathIndex: number;
  chosenItemId: string | null;
  waitTicks: number;
}

export interface StaffState {
  hired: boolean;
  hirePrice: number;
  wagePerTick: number;
}

export interface SupplierOrder {
  id: number;
  itemId: string;
  quantity: number;
  unitBuyPrice: number;
  totalCost: number;
  orderedAtTick: number;
  arriveAtTick: number;
}

export interface ResidentsState {
  count: number;
  firstArrivalDone: boolean;
  belowStaySinceTick: number | null;
}

export interface Inn {
  anchor: Tile;
  width: number;
  height: number;
  visitors: number;
  arrivalTimer: number;
  visits: number[];
}

export interface World {
  schemaVersion: 1;
  tick: number;
  seed: number;
  rngState: number;
  phase: SessionPhase;
  grid: Grid;
  tavern: Tavern | null;
  wealth: number;
  stock: StockUnit[];
  nextStockId: number;
  passersby: Passerby[];
  nextPasserbyId: number;
  staff: StaffState;
  order: SupplierOrder | null;
  nextOrderId: number;
  residents: ResidentsState;
  inn: Inn | null;
  stats: {
    salesCount: number;
    coinsEarned: number;
  };
  grime: number;
  highGrime: boolean;
  salesInCurrentBlock: boolean;
}

export interface PlaceTavernResult {
  ok: boolean;
  code?: "OUT_OF_BOUNDS" | "ON_ROAD" | "ALREADY_PLACED";
  world: World;
}

export interface MoveStockResult {
  ok: boolean;
  code?: "NO_STOCK" | "SAME_PLACE" | "SHELF_FULL" | "COUNTER_FULL";
  world: World;
}

export interface HireServerResult {
  ok: boolean;
  code?: "ALREADY_HIRED" | "INSUFFICIENT_WEALTH";
  world: World;
}

export interface FireServerResult {
  ok: boolean;
  code?: "NOT_HIRED";
  world: World;
}

export interface BuyStockResult {
  ok: boolean;
  code?: "INVALID_QUANTITY" | "ORDER_PENDING" | "INSUFFICIENT_WEALTH" | "UNKNOWN_ITEM";
  world: World;
}

export interface CleanResult {
  ok: boolean;
  code?: "NOT_TRADING" | "INSUFFICIENT_WEALTH" | "NO_GRIME";
  world: World;
}

export interface InnResult {
  ok: boolean;
  code?: "ALREADY_PLACED" | "NO_TAVERN" | "OUT_OF_BOUNDS" | "ON_ROAD" | "OVERLAPS_TAVERN";
  world: World;
}

export interface SaveResult {
  ok: boolean;
  code?: "STORAGE_ERROR";
  world: World;
}

export interface LoadResult {
  ok: boolean;
  code?: "NO_SAVE" | "INVALID_SCHEMA" | "CORRUPT_DATA" | "STORAGE_ERROR";
  world: World | null;
}

export type StorageLike = {
  save(key: string, value: string): boolean;
  load(key: string): string | null;
};

const ZERO_SEED_STATE = 0x9e3779b9;
const START_WEALTH = 40;
const DEFAULT_WIDTH = 12;
const DEFAULT_HEIGHT = 9;
const DEFAULT_ROAD_ROW = 8;
const TAVERN_WIDTH = 2;
const TAVERN_HEIGHT = 2;
const SPAWN_CHANCE_PER_MILLE = 350;
const MAX_PASSERSBY = 8;
const PATIENCE_TICKS = 5;
const ITEM_ID = "ale";
const SELL_PRICE = 7;
const SHELF_CAPACITY = 12;
const COUNTER_CAPACITY = 3;
const HIRE_PRICE = 25;
const WAGE_PER_TICK = 1;
const BUY_PRICE = 3;
const DELIVERY_TICKS = 8;
const MIN_ORDER_QTY = 1;
const MAX_ORDER_QTY = 20;
const RESIDENT_ARRIVE_WEALTH = 100;
const RESIDENT_STAY_BELOW = 70;
const RESIDENT_LEAVE_DELAY = 40;
const GRIME_HIGH_THRESHOLD = 10;
const GRIME_RECOVERY_THRESHOLD = 5;
const GRIME_CLEAN_COST = 5;
const GRIME_CLEAN_REDUCTION = 3;
const INN_WIDTH = 2;
const INN_HEIGHT = 2;
const INN_CAPACITY = 3;
const INN_ARRIVAL_INTERVAL = 15;
const INN_VISIT_DURATION = 5;
const INN_VISIT_REWARD = 2;
export const SAVE_KEY = "town-management:v2:save";
const SAVE_SCHEMA_VERSION = 2;

function nextUint32(state: number): number {
  let x = state >>> 0;
  if (x === 0) {
    x = ZERO_SEED_STATE;
  }
  x ^= x << 13;
  x >>>= 0;
  x ^= x >>> 17;
  x >>>= 0;
  x ^= x << 5;
  x >>>= 0;
  return x;
}

function nextPerMille(state: number): { state: number; roll: number } {
  const next = nextUint32(state);
  return { state: next, roll: next % 1000 };
}

function createRngState(seed: number): number {
  const unsigned = seed >>> 0;
  return unsigned === 0 ? ZERO_SEED_STATE : unsigned;
}

function initialStock(): StockUnit[] {
  return [
    { id: 1, itemId: ITEM_ID, place: "shelf" },
    { id: 2, itemId: ITEM_ID, place: "counter" },
    { id: 3, itemId: ITEM_ID, place: "storage" },
    { id: 4, itemId: ITEM_ID, place: "storage" },
    { id: 5, itemId: ITEM_ID, place: "storage" },
  ];
}

export function createWorld(seed: number): World {
  return {
    schemaVersion: 1,
    tick: 0,
    seed: seed >>> 0,
    rngState: createRngState(seed),
    phase: "placing",
    grid: {
      width: DEFAULT_WIDTH,
      height: DEFAULT_HEIGHT,
      roadRow: DEFAULT_ROAD_ROW,
    },
    tavern: null,
    wealth: START_WEALTH,
    stock: initialStock(),
    nextStockId: 6,
    passersby: [],
    nextPasserbyId: 1,
    staff: {
      hired: false,
      hirePrice: HIRE_PRICE,
      wagePerTick: WAGE_PER_TICK,
    },
    order: null,
    nextOrderId: 1,
    residents: {
      count: 0,
      firstArrivalDone: false,
      belowStaySinceTick: null,
    },
    inn: null,
    stats: {
      salesCount: 0,
      coinsEarned: 0,
    },
    grime: 0,
    highGrime: false,
    salesInCurrentBlock: false,
  };
}

function isInsideGrid(grid: Grid, x: number, y: number): boolean {
  return x >= 0 && y >= 0 && x < grid.width && y < grid.height;
}

function footprintOverlapsRoad(grid: Grid, anchor: Tile, _width: number, height: number): boolean {
  for (let dy = 0; dy < height; dy += 1) {
    const y = anchor.y + dy;
    if (y === grid.roadRow) {
      return true;
    }
  }
  return false;
}

function footprintInsideGrid(grid: Grid, anchor: Tile, width: number, height: number): boolean {
  for (let dy = 0; dy < height; dy += 1) {
    for (let dx = 0; dx < width; dx += 1) {
      if (!isInsideGrid(grid, anchor.x + dx, anchor.y + dy)) {
        return false;
      }
    }
  }
  return true;
}

export function placeTavern(world: World, anchor: Tile): PlaceTavernResult {
  const next = structuredClone(world);
  if (next.phase !== "placing" || next.tavern !== null) {
    return { ok: false, code: "ALREADY_PLACED", world: next };
  }
  if (!footprintInsideGrid(next.grid, anchor, TAVERN_WIDTH, TAVERN_HEIGHT)) {
    return { ok: false, code: "OUT_OF_BOUNDS", world: next };
  }
  if (footprintOverlapsRoad(next.grid, anchor, TAVERN_WIDTH, TAVERN_HEIGHT)) {
    return { ok: false, code: "ON_ROAD", world: next };
  }
  next.tavern = {
    anchor: { x: anchor.x, y: anchor.y },
    width: TAVERN_WIDTH,
    height: TAVERN_HEIGHT,
  };
  next.phase = "trading";
  return { ok: true, world: next };
}

function rectsOverlap(ax: number, ay: number, aw: number, ah: number, bx: number, by: number, bw: number, bh: number): boolean {
  return ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by;
}

export function placeInn(world: World, anchor: Tile): InnResult {
  const next = structuredClone(world);
  if (next.inn !== null) {
    return { ok: false, code: "ALREADY_PLACED", world: next };
  }
  if (next.tavern === null) {
    return { ok: false, code: "NO_TAVERN", world: next };
  }
  if (!footprintInsideGrid(next.grid, anchor, INN_WIDTH, INN_HEIGHT)) {
    return { ok: false, code: "OUT_OF_BOUNDS", world: next };
  }
  if (footprintOverlapsRoad(next.grid, anchor, INN_WIDTH, INN_HEIGHT)) {
    return { ok: false, code: "ON_ROAD", world: next };
  }
  if (rectsOverlap(next.tavern.anchor.x, next.tavern.anchor.y, next.tavern.width, next.tavern.height, anchor.x, anchor.y, INN_WIDTH, INN_HEIGHT)) {
    return { ok: false, code: "OVERLAPS_TAVERN", world: next };
  }
  next.inn = {
    anchor: { x: anchor.x, y: anchor.y },
    width: INN_WIDTH,
    height: INN_HEIGHT,
    visitors: 0,
    arrivalTimer: 0,
    visits: [],
  };
  return { ok: true, world: next };
}

function tavernEntrance(tavern: Tavern): Tile {
  const centerX = tavern.anchor.x + Math.floor(tavern.width / 2);
  const bottomY = tavern.anchor.y + tavern.height - 1;
  return { x: centerX, y: bottomY };
}

function buildPath(from: Tile, to: Tile): Tile[] {
  const path: Tile[] = [];
  let x = from.x;
  let y = from.y;
  while (x !== to.x) {
    x += x < to.x ? 1 : -1;
    path.push({ x, y });
  }
  while (y !== to.y) {
    y += y < to.y ? 1 : -1;
    path.push({ x, y });
  }
  if (path.length === 0) {
    path.push({ x: to.x, y: to.y });
  }
  return path;
}

function spawnPasserby(world: World): void {
  if (world.tavern === null) {
    return;
  }
  if (world.passersby.length >= MAX_PASSERSBY) {
    return;
  }
  const spawnThreshold = world.highGrime
    ? Math.floor(SPAWN_CHANCE_PER_MILLE / 2)
    : SPAWN_CHANCE_PER_MILLE;
  const rollResult = nextPerMille(world.rngState);
  world.rngState = rollResult.state;
  if (rollResult.roll >= spawnThreshold) {
    return;
  }
  const sideRoll = nextPerMille(world.rngState);
  world.rngState = sideRoll.state;
  const fromLeft = sideRoll.roll < 500;
  const startX = fromLeft ? 0 : world.grid.width - 1;
  const startY = world.grid.roadRow;
  const entrance = tavernEntrance(world.tavern);
  const path = buildPath({ x: startX, y: startY }, entrance);
  const passerby: Passerby = {
    id: world.nextPasserbyId,
    stage: "walking",
    tile: { x: startX, y: startY },
    path: path,
    pathIndex: 0,
    chosenItemId: null,
    waitTicks: 0,
  };
  world.nextPasserbyId += 1;
  world.passersby.push(passerby);
}

function findShelfItem(stock: StockUnit[], itemId: string): StockUnit | null {
  for (let i = 0; i < stock.length; i += 1) {
    const unit = stock[i];
    if (unit.place === "shelf" && unit.itemId === itemId) {
      return unit;
    }
  }
  return null;
}

function findCounterItem(stock: StockUnit[], itemId: string): number {
  for (let i = 0; i < stock.length; i += 1) {
    const unit = stock[i];
    if (unit.place === "counter" && unit.itemId === itemId) {
      return i;
    }
  }
  return -1;
}

function removeStockAt(stock: StockUnit[], index: number): void {
  stock.splice(index, 1);
}

function processPasserby(world: World, passerby: Passerby): void {
  if (passerby.stage === "walking") {
    if (passerby.pathIndex < passerby.path.length) {
      passerby.tile = { x: passerby.path[passerby.pathIndex].x, y: passerby.path[passerby.pathIndex].y };
      passerby.pathIndex += 1;
    }
    if (passerby.pathIndex >= passerby.path.length) {
      passerby.stage = "browsing";
    }
    return;
  }

  if (passerby.stage === "browsing") {
    const shelfUnit = findShelfItem(world.stock, ITEM_ID);
    if (shelfUnit === null) {
      passerby.chosenItemId = null;
      passerby.stage = "leaving";
      return;
    }
    passerby.chosenItemId = shelfUnit.itemId;
    const counterIndex = findCounterItem(world.stock, passerby.chosenItemId);
    if (counterIndex === -1) {
      passerby.stage = "waiting";
      passerby.waitTicks = 0;
      return;
    }
    passerby.stage = "paying";
    return;
  }

  if (passerby.stage === "waiting") {
    if (passerby.chosenItemId === null) {
      passerby.stage = "leaving";
      return;
    }
    const counterIndex = findCounterItem(world.stock, passerby.chosenItemId);
    if (counterIndex !== -1) {
      passerby.stage = "paying";
      return;
    }
    passerby.waitTicks += 1;
    if (passerby.waitTicks >= PATIENCE_TICKS) {
      passerby.stage = "leaving";
    }
    return;
  }

  if (passerby.stage === "paying") {
    if (passerby.chosenItemId === null) {
      passerby.stage = "leaving";
      return;
    }
    const counterIndex = findCounterItem(world.stock, passerby.chosenItemId);
    if (counterIndex === -1) {
      passerby.stage = "waiting";
      passerby.waitTicks = 0;
      return;
    }
    removeStockAt(world.stock, counterIndex);
    world.wealth += SELL_PRICE;
    world.stats.salesCount += 1;
    world.stats.coinsEarned += SELL_PRICE;
    world.salesInCurrentBlock = true;
    passerby.stage = "leaving";
    return;
  }

  if (passerby.stage === "leaving") {
    passerby.stage = "gone";
  }
}

function pruneGonePassersby(world: World): void {
  const kept: Passerby[] = [];
  for (let i = 0; i < world.passersby.length; i += 1) {
    if (world.passersby[i].stage !== "gone") {
      kept.push(world.passersby[i]);
    }
  }
  world.passersby = kept;
}

function countStockAt(world: World, place: Place): number {
  let count = 0;
  for (let i = 0; i < world.stock.length; i += 1) {
    if (world.stock[i].place === place) {
      count += 1;
    }
  }
  return count;
}

function findFirstStockInPlace(world: World, place: Place): number {
  for (let i = 0; i < world.stock.length; i += 1) {
    if (world.stock[i].place === place) {
      return i;
    }
  }
  return -1;
}

function serverAct(world: World): void {
  if (!world.staff.hired) {
    return;
  }
  const counterCount = countStockAt(world, "counter");
  if (counterCount < COUNTER_CAPACITY) {
    const fromShelf = findFirstStockInPlace(world, "shelf");
    if (fromShelf !== -1) {
      world.stock[fromShelf].place = "counter";
      return;
    }
    const fromStorage = findFirstStockInPlace(world, "storage");
    if (fromStorage !== -1) {
      world.stock[fromStorage].place = "counter";
      return;
    }
  }
  const shelfCount = countStockAt(world, "shelf");
  if (shelfCount < SHELF_CAPACITY) {
    const fromStorage = findFirstStockInPlace(world, "storage");
    if (fromStorage !== -1) {
      world.stock[fromStorage].place = "shelf";
      return;
    }
  }
}

export function moveStock(world: World, itemId: string, from: Place, to: Place): MoveStockResult {
  const next = structuredClone(world);
  if (next.phase !== "trading") {
    return { ok: false, code: "NO_STOCK", world: next };
  }
  if (from === to) {
    return { ok: false, code: "SAME_PLACE", world: next };
  }
  let foundIndex = -1;
  for (let i = 0; i < next.stock.length; i += 1) {
    if (next.stock[i].itemId === itemId && next.stock[i].place === from) {
      foundIndex = i;
      break;
    }
  }
  if (foundIndex === -1) {
    return { ok: false, code: "NO_STOCK", world: next };
  }
  if (to === "shelf") {
    const shelfCount = countStockAt(next, "shelf");
    if (shelfCount >= SHELF_CAPACITY) {
      return { ok: false, code: "SHELF_FULL", world: next };
    }
  }
  if (to === "counter") {
    const counterCount = countStockAt(next, "counter");
    if (counterCount >= COUNTER_CAPACITY) {
      return { ok: false, code: "COUNTER_FULL", world: next };
    }
  }
  next.stock[foundIndex].place = to;
  return { ok: true, world: next };
}

export function hireServer(world: World): HireServerResult {
  const next = structuredClone(world);
  if (next.phase !== "trading") {
    return { ok: false, code: "INSUFFICIENT_WEALTH", world: next };
  }
  if (next.staff.hired) {
    return { ok: false, code: "ALREADY_HIRED", world: next };
  }
  if (next.wealth < next.staff.hirePrice) {
    return { ok: false, code: "INSUFFICIENT_WEALTH", world: next };
  }
  next.wealth -= next.staff.hirePrice;
  next.staff.hired = true;
  return { ok: true, world: next };
}

export function fireServer(world: World): FireServerResult {
  const next = structuredClone(world);
  if (!next.staff.hired) {
    return { ok: false, code: "NOT_HIRED", world: next };
  }
  next.staff.hired = false;
  return { ok: true, world: next };
}

export function buyStock(world: World, itemId: string, quantity: number): BuyStockResult {
  const next = structuredClone(world);
  if (next.phase !== "trading") {
    return { ok: false, code: "INVALID_QUANTITY", world: next };
  }
  if (itemId !== ITEM_ID) {
    return { ok: false, code: "UNKNOWN_ITEM", world: next };
  }
  if (!Number.isInteger(quantity) || quantity < MIN_ORDER_QTY || quantity > MAX_ORDER_QTY) {
    return { ok: false, code: "INVALID_QUANTITY", world: next };
  }
  if (next.order !== null) {
    return { ok: false, code: "ORDER_PENDING", world: next };
  }
  const totalCost = quantity * BUY_PRICE;
  if (next.wealth < totalCost) {
    return { ok: false, code: "INSUFFICIENT_WEALTH", world: next };
  }
  next.wealth -= totalCost;
  const order: SupplierOrder = {
    id: next.nextOrderId,
    itemId: itemId,
    quantity: quantity,
    unitBuyPrice: BUY_PRICE,
    totalCost: totalCost,
    orderedAtTick: next.tick,
    arriveAtTick: next.tick + DELIVERY_TICKS,
  };
  next.order = order;
  next.nextOrderId += 1;
  return { ok: true, world: next };
}

function updateHighGrime(world: World): void {
  if (world.grime >= GRIME_HIGH_THRESHOLD) {
    world.highGrime = true;
  } else if (world.grime <= GRIME_RECOVERY_THRESHOLD) {
    world.highGrime = false;
  }
}

export function clean(world: World): CleanResult {
  const next = structuredClone(world);
  if (next.phase !== "trading") {
    return { ok: false, code: "NOT_TRADING", world: next };
  }
  if (next.wealth < GRIME_CLEAN_COST) {
    return { ok: false, code: "INSUFFICIENT_WEALTH", world: next };
  }
  if (next.grime === 0) {
    return { ok: false, code: "NO_GRIME", world: next };
  }
  next.wealth -= GRIME_CLEAN_COST;
  next.grime = Math.max(0, next.grime - GRIME_CLEAN_REDUCTION);
  updateHighGrime(next);
  return { ok: true, world: next };
}

export function saveWorld(world: World, storage: StorageLike, savedAt: number = 0): SaveResult {
  const json = JSON.stringify({
    schemaVersion: SAVE_SCHEMA_VERSION,
    savedAt: savedAt,
    world: world,
  });
  if (!storage.save(SAVE_KEY, json)) {
    return { ok: false, code: "STORAGE_ERROR", world };
  }
  return { ok: true, world };
}

export function loadWorld(storage: StorageLike): LoadResult {
  const raw = storage.load(SAVE_KEY);
  if (raw === null) {
    return { ok: false, code: "NO_SAVE", world: null };
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return { ok: false, code: "CORRUPT_DATA", world: null };
  }
  if (typeof parsed !== "object" || parsed === null) {
    return { ok: false, code: "CORRUPT_DATA", world: null };
  }
  const envelope = parsed as Record<string, unknown>;
  if (envelope.schemaVersion !== SAVE_SCHEMA_VERSION) {
    return { ok: false, code: "INVALID_SCHEMA", world: null };
  }
  if (typeof envelope.world !== "object" || envelope.world === null) {
    return { ok: false, code: "CORRUPT_DATA", world: null };
  }
  const world = envelope.world as World;
  if (
    typeof world.tick !== "number" ||
    typeof world.wealth !== "number" ||
    (world.phase !== "placing" && world.phase !== "trading") ||
    typeof world.grid !== "object" ||
    world.grid === null
  ) {
    return { ok: false, code: "CORRUPT_DATA", world: null };
  }
  return { ok: true, world };
}

export function step(world: World): World {
  const next = structuredClone(world);
  next.tick += 1;

  if (next.phase === "trading") {
    spawnPasserby(next);

    for (let i = 0; i < next.passersby.length; i += 1) {
      processPasserby(next, next.passersby[i]);
    }

    // delivery: an order whose arriveAtTick equals the current tick adds units to storage
    if (next.order !== null && next.order.arriveAtTick === next.tick) {
      const order = next.order;
      for (let i = 0; i < order.quantity; i += 1) {
        next.stock.push({ id: next.nextStockId, itemId: order.itemId, place: "storage" });
        next.nextStockId += 1;
      }
      next.order = null;
    }

    serverAct(next);

    pruneGonePassersby(next);

    if (next.staff.hired) {
      if (next.wealth < next.staff.wagePerTick) {
        next.staff.hired = false;
      } else {
        next.wealth -= next.staff.wagePerTick;
      }
    }

    // residents: arrival and decline
    const res = next.residents;
    if (res.count === 0 && next.wealth >= RESIDENT_ARRIVE_WEALTH) {
      res.count = 1;
      res.firstArrivalDone = true;
      res.belowStaySinceTick = null;
    } else if (res.count === 1) {
      if (next.wealth < RESIDENT_STAY_BELOW) {
        if (res.belowStaySinceTick === null) {
          res.belowStaySinceTick = next.tick;
        } else if (next.tick - res.belowStaySinceTick >= RESIDENT_LEAVE_DELAY) {
          res.count = 0;
          res.belowStaySinceTick = null;
        }
      } else {
        res.belowStaySinceTick = null;
      }
    }

    // inn: process visitors (completions before arrivals)
    if (next.inn !== null) {
      const inn = next.inn;
      const remaining: number[] = [];
      for (let i = 0; i < inn.visits.length; i += 1) {
        const left = inn.visits[i] - 1;
        if (left <= 0) {
          next.wealth += INN_VISIT_REWARD;
          inn.visitors -= 1;
        } else {
          remaining.push(left);
        }
      }
      inn.visits = remaining;

      inn.arrivalTimer += 1;
      if (inn.arrivalTimer >= INN_ARRIVAL_INTERVAL) {
        if (inn.visitors < INN_CAPACITY) {
          inn.visitors += 1;
          inn.visits.push(INN_VISIT_DURATION);
        }
        inn.arrivalTimer = 0;
      }
    }

    // grime: accumulate 1 per 10-tick block if any sale occurred
    if (next.tick % 10 === 0) {
      if (next.salesInCurrentBlock) {
        next.grime += 1;
        updateHighGrime(next);
      }
      next.salesInCurrentBlock = false;
    }
  }

  return next;
}

export function getWealth(world: World): number {
  return world.wealth;
}
