import { describe, expect, it } from 'vitest'

import designMd from '../docs/design.md?raw'
import packageJson from '../package.json?raw'
import mainTs from '../src/main.ts?raw'
import { ART_ASSETS, V2_PALETTE_COLORS } from '../src/art'
import { CANVAS_H, GRID_W, TILE } from '../src/layout'

const svgSources = import.meta.glob('../src/assets/art/*.svg', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

const expectedSvgs = [
  { name: 'tavern.svg', w: 96, h: 96 },
  { name: 'inn.svg', w: 96, h: 96 },
  { name: 'tile.svg', w: 48, h: 48 },
  { name: 'road.svg', w: 48, h: 48 },
  { name: 'passerby.svg', w: 32, h: 32 },
  { name: 'storage.svg', w: 32, h: 32 },
  { name: 'shelf.svg', w: 32, h: 32 },
  { name: 'counter.svg', w: 32, h: 32 },
  { name: 'stock-ale.svg', w: 16, h: 16 },
]

function svgSource(name: string): string {
  const entry = Object.entries(svgSources).find(([path]) => path.endsWith(`/assets/art/${name}`))
  expect(entry, `missing svg ${name}`).toBeDefined()
  return entry![1]
}

describe('FR-010 art assets exist and are ASCII', () => {
  it('has all nine SVG files with correct sizes', () => {
    expect(Object.keys(svgSources)).toHaveLength(expectedSvgs.length)
    for (const e of expectedSvgs) {
      const content = svgSource(e.name)
      for (let i = 0; i < content.length; i += 1) {
        expect(content.charCodeAt(i)).toBeLessThanOrEqual(127)
      }
      expect(content).toContain(`width="${e.w}"`)
      expect(content).toContain(`height="${e.h}"`)
      expect(content).toContain(`viewBox="0 0 ${e.w} ${e.h}"`)
    }
  })
})

describe('FR-010 palette stays within V2.5', () => {
  it('uses only palette colors in SVGs', () => {
    const paletteLower = new Set(V2_PALETTE_COLORS.map((c) => c.toLowerCase()))
    const colorRe = /#[0-9a-fA-F]{6}/g
    for (const e of expectedSvgs) {
      const content = svgSource(e.name)
      const matches = content.match(colorRe) ?? []
      expect(matches.length).toBeGreaterThan(0)
      for (const m of matches) {
        expect(paletteLower.has(m.toLowerCase())).toBe(true)
      }
    }
  })
})

describe('FR-010 view uses SVG art for core entities', () => {
  it('loads SVG textures and renders images (not debug rectangles/circles for core)', () => {
    const main = mainTs
    expect(main).toContain('preload()')
    expect(main).toContain('this.load.svg(')
    expect(main).toContain('add.image(')

    const keys = ART_ASSETS.map((a) => a.key)
    expect(keys).toHaveLength(9)
    for (const key of keys) {
      // loaded in preload map
      expect(main).toContain(`'${key}'`)
    }

    // every SVG is rendered as a sprite (not only loaded)
    for (const key of ['art-tavern', 'art-inn', 'art-passerby', 'art-storage', 'art-shelf', 'art-counter', 'art-stock-ale']) {
      expect(main).toMatch(new RegExp(`add\\.image\\([\\s\\S]*?'${key}'`))
    }
    // tile and road are rendered via a key variable selected from the two literals
    expect(main).toMatch(/const key = isRoad \? 'art-road' : 'art-tile'/)
    expect(main).toMatch(/add\.image\([^)]*, key\)/)

    // no debug shapes for the core entities
    expect(main).not.toMatch(/add\.(rectangle|circle)\(/)
  })
})

describe('FR-010 48 px tile fits 1280 by 720', () => {
  it('uses TILE 48 and canvas 576x706', () => {
    expect(TILE).toBe(48)
    expect(GRID_W * TILE).toBe(576)
    expect(CANVAS_H).toBe(706)
    expect(576).toBeLessThanOrEqual(1280)
    expect(706).toBeLessThanOrEqual(720)
  })
})

describe('FR-010 no new dependency or per-render texture generation', () => {
  it('has no new deps and does not call load.svg in create/render', () => {
    const pkg = JSON.parse(packageJson) as { dependencies?: Record<string, string>; devDependencies?: Record<string, string> }
    // Art change adds no new runtime dependency.
    expect(Object.keys(pkg.dependencies ?? {}).sort()).toEqual(['phaser'])

    const preloadIdx = mainTs.indexOf('preload()')
    const createIdx = mainTs.indexOf('create():')
    expect(preloadIdx).toBeGreaterThan(-1)
    expect(createIdx).toBeGreaterThan(preloadIdx)
    const preloadSection = mainTs.slice(preloadIdx, createIdx)
    expect(preloadSection).toContain('this.load.svg(')

    const renderIdx = mainTs.indexOf('renderWorld()')
    expect(renderIdx).toBeGreaterThan(-1)
    const afterRender = mainTs.slice(renderIdx)
    expect(afterRender).not.toContain('this.load.svg(')
    expect(afterRender).not.toContain('generateTexture(')
  })
})

describe('FR-010 provenance lists all art assets', () => {
  it('mentions all nine assets in design.md V2.5', () => {
    const names = ['tavern.svg', 'inn.svg', 'tile.svg', 'road.svg', 'passerby.svg', 'storage.svg', 'shelf.svg', 'counter.svg', 'stock-ale.svg']
    for (const n of names) {
      expect(designMd).toContain(n)
    }
    expect(designMd).toContain('self-made')
    expect(designMd).toContain('project-owned')
    expect(designMd).toContain('2026-12-16')
    expect(designMd).toContain('V2.5.1')
  })
})