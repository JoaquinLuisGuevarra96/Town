import { describe, expect, it } from 'vitest';

import { createRngState, nextPerMille, nextUint32 } from '../src/core/rng';

describe('rng', () => {
  it('NFR-003 same seed gives the same 1000 draws', () => {
    const seed = 12345;
    let stateA = createRngState(seed);
    let stateB = createRngState(seed);
    const drawsA: number[] = [];
    const drawsB: number[] = [];

    for (let i = 0; i < 1000; i += 1) {
      stateA = nextUint32(stateA);
      stateB = nextUint32(stateB);
      drawsA.push(stateA);
      drawsB.push(stateB);
    }

    expect(drawsA).toEqual(drawsB);
    expect(stateA).toBe(stateB);
  });

  it('NFR-003 different seeds give different draw sequences', () => {
    const seeds = [12345, 54321];
    const sequences: number[][] = [];

    for (const seed of seeds) {
      let state = createRngState(seed);
      const draws: number[] = [];
      for (let i = 0; i < 1000; i += 1) {
        state = nextUint32(state);
        draws.push(state);
      }
      sequences.push(draws);
    }

    expect(sequences[0]).not.toEqual(sequences[1]);
  });

  it('T-004 createRngState returns a non-zero unsigned state', () => {
    const seeds = [0, 1, -1, 4294967295];

    for (const seed of seeds) {
      const state = createRngState(seed);
      expect(Number.isInteger(state)).toBe(true);
      expect(state).toBeGreaterThanOrEqual(1);
      expect(state).toBeLessThanOrEqual(4294967295);
    }
  });

  it('T-004 nextUint32 returns a 32-bit unsigned value and advances the state', () => {
    const state = createRngState(1);
    const next = nextUint32(state);

    expect(Number.isInteger(next)).toBe(true);
    expect(next).toBeGreaterThanOrEqual(0);
    expect(next).toBeLessThanOrEqual(4294967295);
    expect(next).not.toBe(state);
  });

  it('T-004 nextPerMille returns a roll in 0 to 999', () => {
    let state = createRngState(42);

    for (let i = 0; i < 1000; i += 1) {
      const draw = nextPerMille(state);
      state = draw.state;
      expect(Number.isInteger(draw.roll)).toBe(true);
      expect(draw.roll).toBeGreaterThanOrEqual(0);
      expect(draw.roll).toBeLessThanOrEqual(999);
    }
  });

  it('T-004 nextPerMille covers every bucket', () => {
    let state = createRngState(7);
    const buckets = new Set<number>();

    for (let i = 0; i < 10000; i += 1) {
      const draw = nextPerMille(state);
      state = draw.state;
      buckets.add(Math.floor(draw.roll / 100));
    }

    const seen = Array.from(buckets).sort((a, b) => a - b);
    expect(seen).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
  });

  it('T-004 nextUint32(0) does not stay at zero', () => {
    const next = nextUint32(0);
    expect(next).not.toBe(0);
    expect(next).toBeGreaterThanOrEqual(1);
    expect(next).toBeLessThanOrEqual(4294967295);

    const draw = nextPerMille(0);
    expect(draw.state).not.toBe(0);
  });

  it('T-004 a zero state cannot repeat forever', () => {
    let state = 0;
    const states = new Set<number>();

    for (let i = 0; i < 1000; i += 1) {
      const draw = nextPerMille(state);
      state = draw.state;
      states.add(state);
    }

    expect(states.size).toBeGreaterThan(1);
    expect(states.has(0)).toBe(false);
  });

  it('T-004 nextPerMille reaches all 1000 rolls', () => {
    let state = createRngState(7);
    const rolls = new Set<number>();

    for (let i = 0; i < 100000; i += 1) {
      const draw = nextPerMille(state);
      state = draw.state;
      rolls.add(draw.roll);
    }

    const values = Array.from(rolls);
    expect(rolls.size).toBe(1000);
    expect(Math.min(...values)).toBe(0);
    expect(Math.max(...values)).toBe(999);
  });

  it('T-004 a fixed seed gives the known golden values', () => {
    let state = createRngState(12345);
    const expected = [3336926330, 1697253807, 2816511904, 1955480042, 718842323];

    for (const value of expected) {
      state = nextUint32(state);
      expect(state).toBe(value);
    }
  });
});
