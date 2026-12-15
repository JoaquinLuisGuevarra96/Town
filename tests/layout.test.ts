import { expect, test } from 'vitest'

import { CANVAS_H, HUD_LINE_H, HUD_LINES, HUD_Y, KEYS_LINE_H, KEYS_LINES, KEYS_Y, textFitsCanvas } from '../src/layout'

test('layout: HUD block ends above the canvas edge', () => {
  const hudBottom = HUD_Y + HUD_LINES * HUD_LINE_H
  expect(hudBottom).toBeLessThanOrEqual(CANVAS_H)
})

test('layout: keys block ends above the canvas edge', () => {
  const keysBottom = KEYS_Y + KEYS_LINES * KEYS_LINE_H
  expect(keysBottom).toBeLessThanOrEqual(CANVAS_H)
})

test('layout: textFitsCanvas returns true at the edge and false past it', () => {
  expect(textFitsCanvas(CANVAS_H)).toBe(true)
  expect(textFitsCanvas(CANVAS_H + 1)).toBe(false)
})
