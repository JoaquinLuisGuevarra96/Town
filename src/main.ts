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

class TownScene extends Phaser.Scene {
  private world = createWorld(1)
  private tavernSprite: Phaser.GameObjects.Rectangle | null = null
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

    this.hint = this.add.text(8, 8, 'Click a 2x2 spot to place the tavern', {
      color: '#e7e9ee',
      fontSize: '14px',
    })

    this.hudText = this.add.text(8, 300, '', {
      color: '#e7e9ee',
      fontSize: '12px',
      fontFamily: 'monospace',
    })

    this.add.text(8, 560, 'Keys: H hire/fire, B buy 3 ale, 1 storage->shelf, 2 shelf->counter, 3 counter->shelf, 4 shelf->storage', {
      color: '#9aa0ad',
      fontSize: '11px',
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
        TILE * 2,
        TILE * 2,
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
      drawTokens(shelf, t.anchor.x * TILE + TILE * 2 + 4, t.anchor.y * TILE + 4)
      drawTokens(counter, t.anchor.x * TILE + 4, t.anchor.y * TILE + TILE * 2 + 4)
    }

    for (const p of this.world.passersby) {
      const arc = this.add.circle(p.tile.x * TILE + TILE / 2, p.tile.y * TILE + TILE / 2, 5, 0x7fc7d9)
      this.passerbySprites.push(arc)
    }

    const counts = {
      storage: this.world.stock.filter((s) => s.place === 'storage').length,
      shelf: this.world.stock.filter((s) => s.place === 'shelf').length,
      counter: this.world.stock.filter((s) => s.place === 'counter').length,
    }
    const order = this.world.order
    const orderText = order ? `order: ${Math.max(0, order.arriveAtTick - this.world.tick)} ticks` : 'order: --'
    const lines = [
      `wealth: ${getWealth(this.world)}`,
      `residents: ${this.world.residents.count}`,
      `server: ${this.world.staff.hired ? 'hired' : 'none'} (wage ${this.world.staff.wagePerTick})`,
      `${orderText}`,
      `stock: storage ${counts.storage} / shelf ${counts.shelf} / counter ${counts.counter}`,
      `phase: ${this.world.phase}`,
      this.lastRejection ? `rejected: ${this.lastRejection}` : '',
    ]
    if (this.hudText) this.hudText.setText(lines.filter((l) => l !== '').join('\n'))
    if (this.hint) {
      this.hint.setText(this.world.phase === 'placing' ? 'Click a 2x2 spot to place the tavern' : '')
    }
  }
}

new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'game',
  width: 12 * TILE,
  height: 9 * TILE + 120,
  scene: [TownScene],
})
