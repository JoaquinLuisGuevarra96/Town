import { CANVAS_H, HUD_Y, HUD_LINES, HUD_LINE_H, KEYS_Y, KEYS_LINES, KEYS_LINE_H } from '../src/layout'
import { expect, test } from 'vitest'

test('layout: HUD block ends above the canvas edge', () => {
  const hudBottom = HUD_Y + HUD_LINES * HUD_LINE_H
  expect(hudBottom).toBeLessThanOrEqual(CANVAS_H)
})

test('layout: keys block ends above the canvas edge', () => {
  const keysBottom = KEYS_Y + KEYS_LINES * KEYS_LINE_H
  expect(keysBottom).toBeLessThanOrEqual(CANVAS_H)
})
