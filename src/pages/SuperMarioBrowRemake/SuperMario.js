import Phaser from "phaser";

export default function createSuperMarioGame(parent) {
  return new Phaser.Game({
    type: Phaser.AUTO,
    parent,
    width: window.innerWidth,
    height: window.innerHeight,
    scene: {},
  });
}
