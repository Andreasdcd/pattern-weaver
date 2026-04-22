import * as Phaser from 'phaser';
import { SCENE_KEYS, transitionToScene } from './SceneManager.js';

class InventoryScene extends Phaser.Scene {
  constructor() {
    super({ key: SCENE_KEYS.INVENTORY });
  }

  create() {
    const { width, height } = this.cameras.main;

    // Background
    this.add.rectangle(width / 2, height / 2, width, height, 0x1a1a2e);

    // Title
    this.add.text(width / 2, 40, 'Inventory', {
      fontSize: '36px',
      color: '#ffffff',
      fontFamily: 'Arial, sans-serif'
    }).setOrigin(0.5);

    // Grid settings
    const cols = 5;
    const rows = 4;
    const cellSize = 60;
    const padding = 10;
    const gridWidth = cols * (cellSize + padding);
    const gridStartX = (width - gridWidth) / 2 + cellSize / 2;
    const gridStartY = 120;

    // Create grid of inventory slots
    const colors = [
      0x4a90e2,
      0xe94560,
      0x9d4edd,
      0x50c878,
      0xf39c12,
      0x1abc9c,
      0xe74c3c,
      0x3498db,
      0x2ecc71,
      0xf1c40f,
      0x9b59b6,
      0x34495e,
      0x16a085,
      0xc0392b,
      0x8e44ad,
      0x27ae60,
      0x2980b9,
      0xd35400,
      0xc23030,
      0x607d8b
    ];

    let colorIndex = 0;

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const x = gridStartX + col * (cellSize + padding);
        const y = gridStartY + row * (cellSize + padding);

        // Slot background
        const slot = this.add.rectangle(x, y, cellSize, cellSize, 0x333333);
        slot.setStrokeStyle(2, 0x666666);

        // Item placeholder
        const item = this.add.rectangle(
          x,
          y,
          cellSize - 10,
          cellSize - 10,
          colors[colorIndex % colors.length]
        );

        slot.setInteractive({ useHandCursor: true });

        // Hover effect
        slot.on('pointerover', () => {
          item.setScale(1.1);
          item.setAlpha(0.8);
        });

        slot.on('pointerout', () => {
          item.setScale(1);
          item.setAlpha(1);
        });

        slot.on('pointerdown', () => {
          console.log(`Item ${row * cols + col + 1} selected`);
        });

        colorIndex++;
      }
    }

    // Back to Hub button
    const backButton = this.add.rectangle(100, height - 40, 140, 40, 0x666666);
    backButton.setStrokeStyle(2, 0xffffff);
    backButton.setInteractive({ useHandCursor: true });

    this.add.text(100, height - 40, 'Back to Hub', {
      fontSize: '12px',
      color: '#ffffff',
      fontFamily: 'Arial, sans-serif'
    }).setOrigin(0.5);

    backButton.on('pointerover', () => {
      backButton.setScale(1.1);
      backButton.setFillStyle(0x888888);
    });

    backButton.on('pointerout', () => {
      backButton.setScale(1);
      backButton.setFillStyle(0x666666);
    });

    backButton.on('pointerdown', () => {
      transitionToScene(this, SCENE_KEYS.HUB, { type: 'fade', duration: 300 });
    });
  }
}

export default InventoryScene;
