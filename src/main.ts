import Phaser from 'phaser'

import {
  buyStock,
  createWorld,
  fireServer,
  getWealth,
  hireServer,
  moveStock,
  placeTavern,
  step,
} from './core/world'

const TILE = 32
const GRID_W = 12
const GRID_H = 9
const TAVERN_TILES = 2

const PLACING_HINT = 'Click a 2x2 spot to place the tavern. The spot is the top-left corner.'

// The canvas height comes from the panel layout, so no text can sit below the
// bottom edge of the canvas. The M5 play pass found the key help drawn at y=560
// on a 408 pixel canvas, which hid the only instruction that names the server.
const BOARD_H = GRID_H * TILE
const HUD_Y = BOARD_H + 12
const HUD_LINES = 9
const HUD_LINE_H = 16
const KEYS_Y = HUD_Y + HUD_LINES * HUD_LINE_H + 6
const KEYS_LINES = 5
const KEYS_LINE_H = 14
const CANVAS_H = KEYS_Y + KEYS_LINES * KEYS_LINE_H + 14

const KEYS = [
  'Keys:',
  'H  hire or fire the server (25 to hire, wage 1 per tick)',
  'B  order 3 ale (3 each, arrives after 8 ticks)',
  '1  storage -> shelf        2  shelf -> counter',
  '3  counter -> shelf        4  shelf -> storage',
]

class TownScene extends Phaser.Scene {
  private world = createWorld(1)
  private tavernSprite: Phaser.GameObjects.Rectangle | null = null
  private ghost: Phaser.GameObjects.Rectangle | null = null
  private tokenSprites: Phaser.GameObjects.Arc[] = []
  private passerbySprites: Phaser.GameObjects.Arc[] = []
  private hudText: Phaser.GameObjects.Text | null = null
  private hint: Phaser.GameObjects.Text | null = null
  private lastRejection = ''

  constructor() {
    super('town')
  }

  create(): void {
    this.cameras.main.setBackgroundColor('#1b1d24')

    for (let y = 0; y < GRID_H; y += 1) {
      for (let x = 0; x < GRID_W; x += 1) {
        const isRoad = y === this.world.grid.roadRow
        this.add.rectangle(
          x * TILE + TILE / 2,
          y * TILE + TILE / 2,
          TILE - 1,
          TILE - 1,
          isRoad ? 0x4a4f5a : 0x2c313a,
        )
      }
    }

    // Placement preview: green when the core would accept the spot, red when not.
    // It uses placeTavern on the current world, so the preview cannot drift from the rule.
    this.ghost = this.add.rectangle(0, 0, TILE * TAVERN_TILES, TILE * TAVERN_TILES, 0x3fa34d, 0.4)
    this.ghost.setVisible(false)

    this.hint = this.add.text(8, 8, PLACING_HINT, {
      color: '#e7e9ee',
      fontSize: '14px',
      wordWrap: { width: GRID_W * TILE - 16 },
    })

    this.hudText = this.add.text(8, HUD_Y, '', {
      color: '#e7e9ee',
      fontSize: '12px',
      fontFamily: 'monospace',
    })

    this.add.text(8, KEYS_Y, KEYS.join('\n'), {
      color: '#9aa0ad',
      fontSize: '11px',
      fontFamily: 'monospace',
    })

    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      this.updateGhost(pointer)
    })

    this.input.on('gameout', () => {
      this.ghost?.setVisible(false)
    })

    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      const x = Math.floor(pointer.x / TILE)
      const y = Math.floor(pointer.y / TILE)
      if (this.world.phase === 'placing') {
        const result = placeTavern(this.world, { x, y })
        if (result.ok) {
          this.world = result.world
          this.lastRejection = ''
        } else {
          this.lastRejection = result.code ?? 'REJECTED'
        }
        this.renderWorld()
        this.updateGhost(pointer)
        return
      }
    })

    this.input.keyboard?.on('keydown-H', () => {
      if (this.world.staff.hired) {
        const r = fireServer(this.world)
        this.world = r.world
        this.lastRejection = r.ok ? '' : (r.code ?? '')
      } else {
        const r = hireServer(this.world)
        this.world = r.world
        this.lastRejection = r.ok ? '' : (r.code ?? '')
      }
      this.renderWorld()
    })

    this.input.keyboard?.on('keydown-B', () => {
      const r = buyStock(this.world, 'ale', 3)
      this.world = r.world
      this.lastRejection = r.ok ? '' : (r.code ?? '')
      this.renderWorld()
    })

    this.input.keyboard?.on('keydown-ONE', () => {
      const r = moveStock(this.world, 'ale', 'storage', 'shelf')
      this.world = r.world
      this.lastRejection = r.ok ? '' : (r.code ?? '')
      this.renderWorld()
    })

    this.input.keyboard?.on('keydown-TWO', () => {
      const r = moveStock(this.world, 'ale', 'shelf', 'counter')
      this.world = r.world
      this.lastRejection = r.ok ? '' : (r.code ?? '')
      this.renderWorld()
    })

    this.input.keyboard?.on('keydown-THREE', () => {
      const r = moveStock(this.world, 'ale', 'counter', 'shelf')
      this.world = r.world
      this.lastRejection = r.ok ? '' : (r.code ?? '')
      this.renderWorld()
    })

    this.input.keyboard?.on('keydown-FOUR', () => {
      const r = moveStock(this.world, 'ale', 'shelf', 'storage')
      this.world = r.world
      this.lastRejection = r.ok ? '' : (r.code ?? '')
      this.renderWorld()
    })

    this.time.addEvent({
      delay: 1000,
      loop: true,
      callback: () => {
        this.world = step(this.world)
        this.renderWorld()
      },
    })

    this.renderWorld()
  }

  private updateGhost(pointer: Phaser.Input.Pointer): void {
    if (!this.ghost) {
      return
    }
    if (this.world.phase !== 'placing' || this.world.tavern !== null) {
      this.ghost.setVisible(false)
      return
    }
    const x = Math.floor(pointer.x / TILE)
    const y = Math.floor(pointer.y / TILE)
    const probe = placeTavern(this.world, { x, y })
    this.ghost.setPosition(x * TILE + TILE, y * TILE + TILE)
    this.ghost.setFillStyle(probe.ok ? 0x3fa34d : 0xc0392b, 0.4)
    this.ghost.setVisible(true)
  }

  private countPlace(place: 'storage' | 'shelf' | 'counter'): number {
    return this.world.stock.filter((s) => s.place === place).length
  }

  // One short prompt, so a player who is stuck can see the next action.
  private nextStep(): string {
    if (this.world.phase !== 'trading') {
      return ''
    }
    const counter = this.countPlace('counter')
    const shelf = this.countPlace('shelf')
    const storage = this.countPlace('storage')
    const hirePrice = this.world.staff.hirePrice
    if (!this.world.staff.hired && counter === 0) {
      if (getWealth(this.world) >= hirePrice) {
        return `next: press H to hire the server (${hirePrice}) so the counter refills`
      }
      // Below the hire price, H is refused. The hand move is the way back.
      if (shelf > 0) {
        return 'next: press 2 to move ale to the counter (no server hired)'
      }
      if (storage > 0) {
        return 'next: press 1 to move ale from storage to the shelf'
      }
    }
    if (!this.world.staff.hired && shelf === 0 && storage > 0) {
      return 'next: press 1 to move ale from storage to the shelf'
    }
    if (counter + shelf + storage === 0 && this.world.order === null) {
      return 'next: press B to order 3 ale'
    }
    return ''
  }

  private renderWorld(): void {
    if (this.tavernSprite) {
      this.tavernSprite.destroy()
      this.tavernSprite = null
    }
    for (const s of this.tokenSprites) s.destroy()
    this.tokenSprites = []
    for (const s of this.passerbySprites) s.destroy()
    this.passerbySprites = []

    const t = this.world.tavern
    if (t) {
      this.tavernSprite = this.add.rectangle(
        t.anchor.x * TILE + TILE,
        t.anchor.y * TILE + TILE,
        TILE * TAVERN_TILES,
        TILE * TAVERN_TILES,
        0xc98b4b,
      )
    }

    if (t) {
      const storage = this.world.stock.filter((s) => s.place === 'storage')
      const shelf = this.world.stock.filter((s) => s.place === 'shelf')
      const counter = this.world.stock.filter((s) => s.place === 'counter')
      const drawTokens = (list: typeof storage, baseX: number, baseY: number) => {
        for (let i = 0; i < list.length; i += 1) {
          const arc = this.add.circle(baseX + (i % 6) * 6, baseY + Math.floor(i / 6) * 6, 3, 0xe8d8a8)
          this.tokenSprites.push(arc)
        }
      }
      drawTokens(storage, t.anchor.x * TILE + 4, t.anchor.y * TILE - 12)
      drawTokens(shelf, t.anchor.x * TILE + TILE * TAVERN_TILES + 4, t.anchor.y * TILE + 4)
      drawTokens(counter, t.anchor.x * TILE + 4, t.anchor.y * TILE + TILE * TAVERN_TILES + 4)
    }

    for (const p of this.world.passersby) {
      const arc = this.add.circle(
        p.tile.x * TILE + TILE / 2,
        p.tile.y * TILE + TILE / 2,
        5,
        0x7fc7d9,
      )
      this.passerbySprites.push(arc)
    }

    const counts = {
      storage: this.countPlace('storage'),
      shelf: this.countPlace('shelf'),
      counter: this.countPlace('counter'),
    }
    const order = this.world.order
    const orderText = order
      ? `order: ${Math.max(0, order.arriveAtTick - this.world.tick)} ticks`
      : 'order: --'
    const lines = [
      `wealth: ${getWealth(this.world)}`,
      `residents: ${this.world.residents.count}`,
      `server: ${this.world.staff.hired ? 'hired' : 'none'} (wage ${this.world.staff.wagePerTick})`,
      `${orderText}`,
      `stock: storage ${counts.storage} / shelf ${counts.shelf} / counter ${counts.counter}`,
      `phase: ${this.world.phase}`,
      this.nextStep(),
      this.lastRejection ? `rejected: ${this.lastRejection}` : '',
    ]
    if (this.hudText) this.hudText.setText(lines.filter((l) => l !== '').join('\n'))
    if (this.hint) {
      this.hint.setText(this.world.phase === 'placing' ? PLACING_HINT : '')
    }
  }
}

new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'game',
  width: GRID_W * TILE,
  height: CANVAS_H,
  scene: [TownScene],
})
