import * as Phaser from 'phaser';
import { SCENE_KEYS, transitionToScene } from './SceneManager.js';
import { createPlaceholderCharacter, createPlaceholderPanel } from '../utils/PlaceholderAssets.js';

class HubScene extends Phaser.Scene {
  constructor() {
    super({ key: SCENE_KEYS.HUB });
  }

  create() {
    const { width, height } = this.cameras.main;

    // Background
    this.add.rectangle(width / 2, height / 2, width, height, 0x1a1a2e);

    // Title
    this.add.text(width / 2, 60, 'Welcome to Ravensholm', {
      fontSize: '36px',
      color: '#ffffff',
      fontFamily: 'Arial, sans-serif'
    }).setOrigin(0.5);

    // Test placeholder graphics - UI Panel
    createPlaceholderPanel(this, width / 2, height - 80, 300, 60);
    this.add.text(width / 2, height - 80, 'Placeholder System Ready', {
      fontSize: '14px',
      color: '#ffffff',
      fontFamily: 'Arial, sans-serif'
    }).setOrigin(0.5);

    // Test placeholder graphics - Character
    createPlaceholderCharacter(this, width / 2 - 150, height / 2, 'player');
    createPlaceholderCharacter(this, width / 2 + 150, height / 2, 'slime');

    // Define hotspots in a circular arrangement
    const hotspots = [
      {
        key: 'inn',
        name: 'Inn',
        x: width / 2 - 200,
        y: height / 2 - 120,
        color: 0x4a90e2,
        targetScene: SCENE_KEYS.COMBAT
      },
      {
        key: 'shop',
        name: 'Shop',
        x: width / 2 + 200,
        y: height / 2 - 120,
        color: 0xe94560,
        targetScene: SCENE_KEYS.INVENTORY
      },
      {
        key: 'battle_gate',
        name: 'Battle Gate',
        x: width / 2 - 200,
        y: height / 2 + 120,
        color: 0x9d4edd,
        targetScene: SCENE_KEYS.COMBAT
      },
      {
        key: 'quest_board',
        name: 'Quest Board',
        x: width / 2 + 200,
        y: height / 2 + 120,
        color: 0x50c878,
        targetScene: SCENE_KEYS.INVENTORY
      }
    ];

    // Create hotspots
    hotspots.forEach(hotspot => {
      this.createHotspot(hotspot);
    });
  }

  createHotspot(hotspot) {
    const { x, y, color, name, targetScene } = hotspot;
    const width = 150;
    const height = 100;

    // Rectangle for building
    const rect = this.add.rectangle(x, y, width, height, color);
    rect.setStrokeStyle(2, 0xffffff);
    rect.setInteractive({ useHandCursor: true });

    // Text label
    const label = this.add.text(x, y + height / 2 + 30, name, {
      fontSize: '16px',
      color: '#ffffff',
      fontFamily: 'Arial, sans-serif'
    }).setOrigin(0.5);

    // Hover effect
    rect.on('pointerover', () => {
      rect.setScale(1.1);
      rect.setFillStyle(color | 0x220000); // Lighter shade
    });

    rect.on('pointerout', () => {
      rect.setScale(1);
      rect.setFillStyle(color);
    });

    // Click to transition
    rect.on('pointerdown', () => {
      // If Battle Gate, send enemy type to combat scene
      if (hotspot.key === 'battle_gate') {
        this.scene.start(targetScene, { enemyType: 'slime' });
      } else {
        transitionToScene(this, targetScene, { type: 'fade', duration: 300 });
      }
    });
  }
}

export default HubScene;
