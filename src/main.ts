import Phaser from 'phaser'

class BlankScene extends Phaser.Scene {
  constructor() {
    super('blank')
  }
}

new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'game',
  scene: [BlankScene],
})
