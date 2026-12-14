// Seeded 32-bit PRNG for the simulation (NFR-003).
// xorshift32 in plain integer math: no imports, no floating point, no ambient state.

const ZERO_SEED_STATE = 0x9e3779b9;

// The seed is reduced with >>> 0, so floats, NaN and values above 2^32 are accepted and folded; seed 0 and seed 0x9e3779b9 therefore give the same sequence.
export function createRngState(seed: number): number {
  const unsigned = seed >>> 0;
  return unsigned === 0 ? ZERO_SEED_STATE : unsigned;
}

export function nextUint32(state: number): number {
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

export function nextPerMille(state: number): { state: number; roll: number } {
  const next = nextUint32(state);
  return { state: next, roll: next % 1000 };
}
