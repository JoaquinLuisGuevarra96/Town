import Phaser from 'phaser'

import {
  buyStock,
  clean,
  createWorld,
  fireServer,
  getWealth,
  hireServer,
  loadWorld,
  moveStock,
  placeInn,
  placeTavern,
  SAVE_KEY,
  saveWorld,
  step,
  type World,
} from './core/world'

import {
  CANVAS_H,
  GRID_H,
  GRID_W,
  HUD_Y,
  KEYS_Y,
  TAVERN_TILES,
  TILE,
} from './layout'

import {
  ART_ASSETS,
} from './art'

import tavernSvg from './assets/art/tavern.svg?raw'
import innSvg from './assets/art/inn.svg?raw'
import tileSvg from './assets/art/tile.svg?raw'
import roadSvg from './assets/art/road.svg?raw'
import passerbySvg from './assets/art/passerby.svg?raw'
import storageSvg from './assets/art/storage.svg?raw'
import shelfSvg from './assets/art/shelf.svg?raw'
import counterSvg from './assets/art/counter.svg?raw'
import stockAleSvg from './assets/art/stock-ale.svg?raw'

import {
  CUE_DURATIONS,
  CUE_FREQUENCIES,
  createSoundState,
  muteLabel,
  playCue,
  toggleMute,
  type SoundCue,
  type SoundOutput,
} from './sound'

const PLACING_HINT = 'Click a 2x2 spot to place the tavern. The spot is the top-left corner.'
// V2.5.1 palette positive/negative (D-029).
const GREEN = 0x6fbf73
const RED = 0xd95d5d

const KEYS = [
  'Keys:',
  'H  hire or fire server (25, wage 1 per tick)',
  'B  order 3 ale (3 each, 8 ticks)',
  '1  storage > shelf    2  shelf > counter',
  '3  counter > shelf    4  shelf > storage',
  'I  place inn         C  clean grime',
  'S  save          L  load          M  mute',
]

type ActionResult = { ok: boolean; code?: string; world: World }

class LocalStorageAdapter {
  save(key: string, value: string): boolean {
    try {
      window.localStorage.setItem(key, value)
      return true
    } catch {
      return false
    }
  }
  load(key: string): string | null {
    try {
      return window.localStorage.getItem(key)
    } catch {
      return null
    }
  }
}

class WebAudioOutput implements SoundOutput {
  private context: AudioContext | null = null

  play(cue: SoundCue): void {
    if (!this.context) {
      this.context = new window.AudioContext()
    }
    const context = this.context
    if (context.state === 'suspended') {
      void context.resume().catch(() => {})
    }
    const now = context.currentTime
    const duration = CUE_DURATIONS[cue]
    const oscillator = context.createOscillator()
    const gain = context.createGain()
    oscillator.type = 'sine'
    oscillator.frequency.value = CUE_FREQUENCIES[cue]
    gain.gain.setValueAtTime(0.08, now)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)
    oscillator.connect(gain)
    gain.connect(context.destination)
    oscillator.start(now)
    oscillator.stop(now + duration)
  }
}

class TownScene extends Phaser.Scene {
  private world = createWorld(1)
  private storage = new LocalStorageAdapter()
  private tavernSprite: Phaser.GameObjects.Image | null = null
  private innSprite: Phaser.GameObjects.Image | null = null
  private ghost: Phaser.GameObjects.Image | null = null
  private placingInn = false
  private tokenSprites: Phaser.GameObjects.Image[] = []
  private passerbySprites: Phaser.GameObjects.Image[] = []
  private hudText: Phaser.GameObjects.Text | null = null
  private hint: Phaser.GameObjects.Text | null = null
  private toast: Phaser.GameObjects.Text | null = null
  private toastTimer: Phaser.Time.TimerEvent | null = null
  private lastRejection = ''
  private soundState = createSoundState()
  private audio: SoundOutput = new WebAudioOutput()

  constructor() {
    super('town')
  }

  preload(): void {
    const rawByAsset: Record<string, string> = {
      'art-tavern': tavernSvg,
      'art-inn': innSvg,
      'art-tile': tileSvg,
      'art-road': roadSvg,
      'art-passerby': passerbySvg,
      'art-storage': storageSvg,
      'art-shelf': shelfSvg,
      'art-counter': counterSvg,
      'art-stock-ale': stockAleSvg,
    }
    const blobUrls: string[] = []
    for (const asset of ART_ASSETS) {
      const url = URL.createObjectURL(new Blob([rawByAsset[asset.key]], { type: 'image/svg+xml' }))
      blobUrls.push(url)
      this.load.svg(asset.key, url, { width: asset.width, height: asset.height })
    }
    this.load.once('complete', () => {
      blobUrls.forEach((url) => URL.revokeObjectURL(url))
    })
  }

  create(): void {
    this.cameras.main.setBackgroundColor('#1b1d24')

    for (let y = 0; y < GRID_H; y += 1) {
      for (let x = 0; x < GRID_W; x += 1) {
        const isRoad = y === this.world.grid.roadRow
        const key = isRoad ? 'art-road' : 'art-tile'
        const sprite = this.add.image(x * TILE + TILE / 2, y * TILE + TILE / 2, key)
        sprite.setDisplaySize(TILE, TILE)
      }
    }

    // The preview asks the core, so it cannot disagree with placeTavern.
    this.ghost = this.add.image(0, 0, 'art-tile')
    this.ghost.setDisplaySize(TILE * TAVERN_TILES, TILE * TAVERN_TILES)
    this.ghost.setAlpha(0.4)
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

    this.toast = this.add.text(GRID_W * TILE / 2, 40, '', {
      color: '#ffffff',
      fontSize: '14px',
      fontFamily: 'monospace',
      backgroundColor: '#000000cc',
      padding: { x: 8, y: 4 },
    })
    this.toast.setOrigin(0.5, 0.5)
    this.toast.setVisible(false)

    this.add.text(8, KEYS_Y, KEYS.join('\n'), {
      color: '#9aa0ad',
      fontSize: '11px',
      fontFamily: 'monospace',
    })

    const makeButton = (label: string, y: number, onClick: () => void) => {
      const button = this.add.text(GRID_W * TILE - 56, y, label, {
        color: '#ffffff',
        fontSize: '12px',
        fontFamily: 'monospace',
        backgroundColor: '#333a45',
        padding: { x: 10, y: 4 },
      })
      button.setInteractive({ useHandCursor: true })
      button.on('pointerdown', (_pointer: Phaser.Input.Pointer, _x: number, _y: number, event: Phaser.Types.Input.EventData) => {
        event.stopPropagation()
        onClick()
      })
    }
    makeButton('Save', KEYS_Y, () => this.saveGame())
    makeButton('Load', KEYS_Y + 26, () => this.loadGame())

    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      this.updateGhost(pointer)
    })
    this.input.on('gameout', () => {
      this.ghost?.setVisible(false)
    })
    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      if (this.placingInn) {
        const placedInn = placeInn(this.world, { x: this.tileX(pointer), y: this.tileY(pointer) })
        this.apply(placedInn)
        this.cue(placedInn.ok ? 'place' : 'error')
        this.placingInn = false
        this.ghost?.setVisible(false)
        this.renderWorld()
        return
      }
      if (this.world.phase !== 'placing') {
        return
      }
      const placedTavern = placeTavern(this.world, { x: this.tileX(pointer), y: this.tileY(pointer) })
      this.apply(placedTavern)
      this.cue(placedTavern.ok ? 'place' : 'error')
      this.updateGhost(pointer)
    })

    this.input.keyboard?.on('keydown-H', () => {
      this.apply(this.world.staff.hired ? fireServer(this.world) : hireServer(this.world))
    })
    this.input.keyboard?.on('keydown-B', () => {
      this.apply(buyStock(this.world, 'ale', 3))
    })
    this.input.keyboard?.on('keydown-ONE', () => {
      this.apply(moveStock(this.world, 'ale', 'storage', 'shelf'))
    })
    this.input.keyboard?.on('keydown-TWO', () => {
      this.apply(moveStock(this.world, 'ale', 'shelf', 'counter'))
    })
    this.input.keyboard?.on('keydown-THREE', () => {
      this.apply(moveStock(this.world, 'ale', 'counter', 'shelf'))
    })
    this.input.keyboard?.on('keydown-FOUR', () => {
      this.apply(moveStock(this.world, 'ale', 'shelf', 'storage'))
    })
    this.input.keyboard?.on('keydown-I', () => {
      if (this.world.tavern !== null && this.world.inn === null) {
        this.placingInn = true
        this.renderWorld()
      }
    })
    this.input.keyboard?.on('keydown-C', () => {
      const result = clean(this.world)
      this.world = result.world
      this.showToast(result.ok ? 'grime cleaned' : (result.code ?? 'ERROR'))
      this.cue(result.ok ? 'clean' : 'error')
      this.renderWorld()
    })
    this.input.keyboard?.on('keydown-S', () => this.saveGame())
    this.input.keyboard?.on('keydown-L', () => this.loadGame())
    this.input.keyboard?.on('keydown-M', () => this.toggleSound())

    this.time.addEvent({
      delay: 1000,
      loop: true,
      callback: () => {
        const before = this.world
        this.world = step(before)
        if (this.world.stats.salesCount > before.stats.salesCount) {
          this.cue('sale')
        }
        this.renderWorld()
      },
    })

    this.renderWorld()
  }

  private cue(cue: SoundCue): void {
    playCue(this.soundState, this.audio, cue)
  }

  private toggleSound(): void {
    this.soundState = toggleMute(this.soundState)
    this.renderWorld()
  }

  private tileX(pointer: Phaser.Input.Pointer): number {
    return Math.floor(pointer.x / TILE)
  }

  private tileY(pointer: Phaser.Input.Pointer): number {
    return Math.floor(pointer.y / TILE)
  }

  private apply(result: ActionResult): void {
    this.world = result.world
    this.lastRejection = result.ok ? '' : (result.code ?? 'REJECTED')
    this.renderWorld()
  }

  private saveGame(): void {
    if (this.storage.load(SAVE_KEY) !== null) {
      if (!window.confirm('Overwrite the existing save?')) {
        return
      }
    }
    const result = saveWorld(this.world, this.storage, Date.now())
    this.showToast(result.ok ? 'saved' : (result.code ?? 'ERROR'))
    this.cue(result.ok ? 'save' : 'error')
    this.renderWorld()
  }

  private loadGame(): void {
    if (this.storage.load(SAVE_KEY) === null) {
      this.showToast('NO_SAVE')
      this.cue('error')
      this.renderWorld()
      return
    }
    if (!window.confirm('Load saved game? Unsaved progress will be lost.')) {
      return
    }
    const result = loadWorld(this.storage)
    if (result.ok && result.world) {
      this.world = result.world
      this.showToast('loaded')
      this.cue('load')
    } else {
      this.showToast(result.code ?? 'ERROR')
      this.cue('error')
    }
    this.renderWorld()
  }

  private showToast(message: string): void {
    if (!this.toast) {
      return
    }
    this.toast.setText(message)
    this.toast.setVisible(true)
    if (this.toastTimer) {
      this.toastTimer.remove()
    }
    this.toastTimer = this.time.delayedCall(2000, () => {
      this.toast?.setVisible(false)
    })
  }

  private updateGhost(pointer: Phaser.Input.Pointer): void {
    const ghost = this.ghost
    if (!ghost) {
      return
    }
    const x = this.tileX(pointer)
    const y = this.tileY(pointer)
    ghost.setPosition(x * TILE + TILE, y * TILE + TILE)
    if (this.placingInn) {
      const ok = placeInn(this.world, { x, y }).ok
      ghost.setTint(ok ? GREEN : RED)
      ghost.setAlpha(0.4)
    } else if (this.world.phase === 'placing') {
      const ok = placeTavern(this.world, { x, y }).ok
      ghost.setTint(ok ? GREEN : RED)
      ghost.setAlpha(0.4)
    } else {
      ghost.setVisible(false)
      return
    }
    ghost.setVisible(true)
  }

  private countPlace(place: 'storage' | 'shelf' | 'counter'): number {
    return this.world.stock.filter((s) => s.place === place).length
  }

  // One short prompt, so a stuck player can see the next action.
  private nextStep(): string {
    if (this.world.phase !== 'trading') {
      return ''
    }
    const counter = this.countPlace('counter')
    const shelf = this.countPlace('shelf')
    const storage = this.countPlace('storage')
    if (!this.world.staff.hired) {
      // Browsing needs stock on the shelf, so an empty shelf stops every sale.
      if (shelf === 0 && storage > 0) {
        return 'next: press 1 to move ale from storage to the shelf'
      }
      if (counter === 0 && shelf > 0) {
        return getWealth(this.world) >= this.world.staff.hirePrice
          ? 'next: press H to hire the server (25) so the counter refills'
          : 'next: press 2 to move ale to the counter (no server hired)'
      }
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
    if (this.innSprite) {
      this.innSprite.destroy()
      this.innSprite = null
    }
    for (const s of this.tokenSprites) s.destroy()
    this.tokenSprites = []
    for (const s of this.passerbySprites) s.destroy()
    this.passerbySprites = []

    const t = this.world.tavern
    if (t) {
      this.tavernSprite = this.add.image(
        t.anchor.x * TILE + TILE,
        t.anchor.y * TILE + TILE,
        'art-tavern',
      )
      this.tavernSprite.setDisplaySize(TILE * TAVERN_TILES, TILE * TAVERN_TILES)
      const clamp = (value: number, min: number, max: number): number => Math.max(min, Math.min(max, value))
      const drawTokens = (place: 'storage' | 'shelf' | 'counter', baseX: number, baseY: number) => {
        const units = this.world.stock.filter((s) => s.place === place)
        for (let i = 0; i < units.length; i += 1) {
          const tx = clamp(baseX + (i % 6) * 8, 8, GRID_W * TILE - 8)
          const ty = clamp(baseY + Math.floor(i / 6) * 8, 8, CANVAS_H - 8)
          const sprite = this.add.image(tx, ty, 'art-stock-ale')
          sprite.setDisplaySize(16, 16)
          this.tokenSprites.push(sprite)
        }
      }
      const storageX = t.anchor.x * TILE + 16
      const storageY = t.anchor.y * TILE - 8
      const shelfX = t.anchor.x * TILE + TILE * TAVERN_TILES + 16
      const shelfY = t.anchor.y * TILE + 16
      const counterX = t.anchor.x * TILE + 16
      const counterY = t.anchor.y * TILE + TILE * TAVERN_TILES + 16
      const storageMarker = this.add.image(clamp(storageX, 16, GRID_W * TILE - 16), clamp(storageY, 16, CANVAS_H - 16), 'art-storage')
      storageMarker.setDisplaySize(32, 32)
      this.tokenSprites.push(storageMarker)
      const shelfMarker = this.add.image(clamp(shelfX, 16, GRID_W * TILE - 16), clamp(shelfY, 16, CANVAS_H - 16), 'art-shelf')
      shelfMarker.setDisplaySize(32, 32)
      this.tokenSprites.push(shelfMarker)
      const counterMarker = this.add.image(clamp(counterX, 16, GRID_W * TILE - 16), clamp(counterY, 16, CANVAS_H - 16), 'art-counter')
      counterMarker.setDisplaySize(32, 32)
      this.tokenSprites.push(counterMarker)
      drawTokens('storage', storageX - 8, storageY - 24)
      drawTokens('shelf', shelfX + 8, shelfY - 8)
      drawTokens('counter', counterX - 8, counterY + 8)
    }

    const inn = this.world.inn
    if (inn) {
      this.innSprite = this.add.image(
        inn.anchor.x * TILE + TILE,
        inn.anchor.y * TILE + TILE,
        'art-inn',
      )
      this.innSprite.setDisplaySize(TILE * TAVERN_TILES, TILE * TAVERN_TILES)
    }

    for (const p of this.world.passersby) {
      const sprite = this.add.image(p.tile.x * TILE + TILE / 2, p.tile.y * TILE + TILE / 2, 'art-passerby')
      sprite.setDisplaySize(32, 32)
      this.passerbySprites.push(sprite)
    }

    const order = this.world.order
    const lines = [
      `wealth: ${getWealth(this.world)}`,
      `residents: ${this.world.residents.count}`,
      `server: ${this.world.staff.hired ? 'hired' : 'none'}   ${muteLabel(this.soundState)} (M)`,
      order ? `order: ${Math.max(0, order.arriveAtTick - this.world.tick)} ticks` : '',
      `stock: storage ${this.countPlace('storage')} / shelf ${this.countPlace('shelf')} / counter ${this.countPlace('counter')}`,
      `grime: ${this.world.grime}/10${this.world.highGrime ? ' (penalty active)' : ''}`,
      this.world.inn ? `inn: ${this.world.inn.visitors}/3 visitors` : 'inn: not placed (press I)',
      this.nextStep(),
      this.lastRejection ? `rejected: ${this.lastRejection}` : '',
    ]
    if (this.hudText) this.hudText.setText(lines.filter((l) => l !== '').join('\n'))
    if (this.hint) this.hint.setText(this.placingInn ? 'Click a 2x2 spot to place the inn.' : (this.world.phase === 'placing' ? PLACING_HINT : ''))
    if (!this.placingInn && this.world.phase !== 'placing') this.ghost?.setVisible(false)
  }
}

new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'game',
  width: GRID_W * TILE,
  height: CANVAS_H,
  scene: [TownScene],
})
