import Phaser from 'phaser';

import { BootScene }    from './scenes/BootScene.js';
import { PreloadScene } from './scenes/PreloadScene.js';
import { MenuScene }    from './scenes/MenuScene.js';
import { GameScene }    from './scenes/GameScene.js';
import { EndingScene }  from './scenes/EndingScene.js';

const config = {
  type: Phaser.AUTO,

  width:  1280,
  height: 720,

  backgroundColor: '#050509',
  parent: document.body,

  // Chất lượng render
  antialias:    true,
  antialiasGL:  true,
  roundPixels:  false,

  scene: [BootScene, PreloadScene, MenuScene, GameScene, EndingScene],

  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },

  banner: false,
};

const game = new Phaser.Game(config);

if (import.meta.env.DEV) {
  window.__game = game;
}
