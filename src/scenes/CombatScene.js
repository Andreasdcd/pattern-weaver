import * as Phaser from 'phaser';
import { SCENE_KEYS, transitionToScene } from './SceneManager.js';

class CombatScene extends Phaser.Scene {
  constructor() {
    super({ key: SCENE_KEYS.COMBAT });
  }

  create() {
    const { width, height } = this.cameras.main;

    // Background
    this.add.rectangle(width / 2, height / 2, width, height, 0x1a1a2e);

    // Title
    this.add.text(width / 2, 30, 'Combat', {
      fontSize: '32px',
      color: '#ffffff',
      fontFamily: 'Arial, sans-serif'
    }).setOrigin(0.5);

    // Player section (left side)
    const playerX = 200;
    const playerY = 250;

    // Player placeholder
    this.add.rectangle(playerX, playerY, 40, 40, 0x4a90e2);
    this.add.text(playerX, playerY + 60, 'Player', {
      fontSize: '14px',
      color: '#ffffff',
      fontFamily: 'Arial, sans-serif'
    }).setOrigin(0.5);

    // Player health bar background
    this.add.rectangle(playerX - 60, playerY - 60, 120, 20, 0x333333);
    // Player health bar
    const playerHealthBar = this.add.rectangle(
      playerX - 60,
      playerY - 60,
      100,
      16,
      0x50c878
    );
    playerHealthBar.setOrigin(0, 0.5);

    // Player health text
    this.add.text(playerX, playerY - 80, 'HP: 100/100', {
      fontSize: '12px',
      color: '#ffffff',
      fontFamily: 'Arial, sans-serif'
    }).setOrigin(0.5);

    // Enemy section (right side)
    const enemyX = 1080;
    const enemyY = 250;

    // Enemy placeholder (circle)
    const enemy = this.add.circle(enemyX, enemyY, 15, 0x50c878);
    enemy.setStrokeStyle(2, 0xffffff);

    this.add.text(enemyX, enemyY + 60, 'Enemy', {
      fontSize: '14px',
      color: '#ffffff',
      fontFamily: 'Arial, sans-serif'
    }).setOrigin(0.5);

    // Enemy health bar background
    this.add.rectangle(enemyX - 60, enemyY - 60, 120, 20, 0x333333);
    // Enemy health bar
    const enemyHealthBar = this.add.rectangle(
      enemyX - 60,
      enemyY - 60,
      80,
      16,
      0xe94560
    );
    enemyHealthBar.setOrigin(0, 0.5);

    // Enemy health text
    this.add.text(enemyX, enemyY - 80, 'HP: 80/100', {
      fontSize: '12px',
      color: '#ffffff',
      fontFamily: 'Arial, sans-serif'
    }).setOrigin(0.5);

    // Bottom UI bar
    const uiY = 640;
    this.add.rectangle(width / 2, uiY, width, 80, 0x0a0a14);
    this.add.rectangle(width / 2, uiY, width, 80, 0x333333).setStrokeStyle(2, 0x666666);

    // Combat buttons
    const buttonY = uiY;
    const buttonWidth = 100;
    const buttonHeight = 40;

    const buttons = [
      { label: 'Attack', x: width / 2 - 150 },
      { label: 'Defend', x: width / 2 },
      { label: 'Flee', x: width / 2 + 150 }
    ];

    buttons.forEach(btn => {
      const button = this.add.rectangle(btn.x, buttonY, buttonWidth, buttonHeight, 0x9d4edd);
      button.setStrokeStyle(2, 0xffffff);
      button.setInteractive({ useHandCursor: true });

      const text = this.add.text(btn.x, buttonY, btn.label, {
        fontSize: '14px',
        color: '#ffffff',
        fontFamily: 'Arial, sans-serif'
      }).setOrigin(0.5);

      // Hover effect
      button.on('pointerover', () => {
        button.setScale(1.1);
        button.setFillStyle(0xb86eff);
      });

      button.on('pointerout', () => {
        button.setScale(1);
        button.setFillStyle(0x9d4edd);
      });

      button.on('pointerdown', () => {
        console.log(`${btn.label} pressed`);
      });
    });

    // Back to Hub button (top right)
    const backButton = this.add.rectangle(width - 80, 40, 120, 40, 0x666666);
    backButton.setStrokeStyle(2, 0xffffff);
    backButton.setInteractive({ useHandCursor: true });

    this.add.text(width - 80, 40, 'Back to Hub', {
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

export default CombatScene;
