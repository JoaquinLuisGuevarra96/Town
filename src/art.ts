// Phaser-free art metadata for V2 simple art (FR-010).
export const V2_PALETTE = {
  outline: '#1b1d24',
  buildable: '#2c313a',
  road: '#4a4f5a',
  tavern: '#c98b4b',
  wood: '#8a6f4d',
  inn: '#6d8f7a',
  counter: '#7d6aa8',
  accent: '#e8d8a8',
  passerby: '#7fc7d9',
  light: '#f2c14e',
  positive: '#6fbf73',
  negative: '#d95d5d',
} as const

export const V2_PALETTE_COLORS: readonly string[] = [
  V2_PALETTE.outline,
  V2_PALETTE.buildable,
  V2_PALETTE.road,
  V2_PALETTE.tavern,
  V2_PALETTE.wood,
  V2_PALETTE.inn,
  V2_PALETTE.counter,
  V2_PALETTE.accent,
  V2_PALETTE.passerby,
  V2_PALETTE.light,
  V2_PALETTE.positive,
  V2_PALETTE.negative,
]

export type ArtAssetKey =
  | 'art-tavern'
  | 'art-inn'
  | 'art-tile'
  | 'art-road'
  | 'art-passerby'
  | 'art-storage'
  | 'art-shelf'
  | 'art-counter'
  | 'art-stock-ale'

export interface ArtAssetDef {
  key: ArtAssetKey
  path: string
  width: number
  height: number
}

export const ART_ASSETS: readonly ArtAssetDef[] = [
  { key: 'art-tavern', path: 'src/assets/art/tavern.svg', width: 96, height: 96 },
  { key: 'art-inn', path: 'src/assets/art/inn.svg', width: 96, height: 96 },
  { key: 'art-tile', path: 'src/assets/art/tile.svg', width: 48, height: 48 },
  { key: 'art-road', path: 'src/assets/art/road.svg', width: 48, height: 48 },
  { key: 'art-passerby', path: 'src/assets/art/passerby.svg', width: 32, height: 32 },
  { key: 'art-storage', path: 'src/assets/art/storage.svg', width: 32, height: 32 },
  { key: 'art-shelf', path: 'src/assets/art/shelf.svg', width: 32, height: 32 },
  { key: 'art-counter', path: 'src/assets/art/counter.svg', width: 32, height: 32 },
  { key: 'art-stock-ale', path: 'src/assets/art/stock-ale.svg', width: 16, height: 16 },
]
