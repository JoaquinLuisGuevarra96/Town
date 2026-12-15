// View layout numbers, kept Phaser-free so they can be unit-tested.
// The canvas height follows the panel layout, so no text can sit below the edge.

export const TILE = 32
export const GRID_W = 12
export const GRID_H = 9
export const TAVERN_TILES = 2

export const BOARD_H = GRID_H * TILE
export const HUD_Y = BOARD_H + 12
export const HUD_LINES = 9
export const HUD_LINE_H = 16
export const KEYS_Y = HUD_Y + HUD_LINES * HUD_LINE_H + 6
export const KEYS_LINES = 7
export const KEYS_LINE_H = 14
export const CANVAS_H = KEYS_Y + KEYS_LINES * KEYS_LINE_H + 14

// Every text block must end at or above the canvas edge.
export function textFitsCanvas(blockBottom: number): boolean {
  return blockBottom <= CANVAS_H
}