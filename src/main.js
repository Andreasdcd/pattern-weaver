import * as Phaser from 'phaser';
import { gameConfig } from './config.js';
import dataLoader from './services/DataLoader.js';
import HubScene from './scenes/HubScene.js';
import CombatScene from './scenes/CombatScene.js';
import InventoryScene from './scenes/InventoryScene.js';

// Loading scene to verify setup and load data
class LoadingScene extends Phaser.Scene {
  constructor() {
    super({ key: 'LoadingScene' });
  }

  async create() {
    const { width, height } = this.cameras.main;

    // Display loading text
    const text = this.add.text(
      width / 2,
      height / 2,
      'Pattern Weaver - Loading...',
      {
        fontSize: '48px',
        color: '#e0e0e0',
        fontFamily: 'Arial, sans-serif'
      }
    );
    text.setOrigin(0.5);

    // Add a subtle fade-in effect
    text.setAlpha(0);
    this.tweens.add({
      targets: text,
      alpha: 1,
      duration: 1000,
      ease: 'Power2'
    });

    // Load game data
    console.log('LoadingScene: Initializing data loader...');
    const dataLoaded = await dataLoader.loadAllData();

    if (dataLoaded) {
      const status = dataLoader.getCacheStatus();
      console.log('LoadingScene: Cache Status:', status);
      console.log('LoadingScene: Game ready to start!');
      // Transition to HubScene after data is loaded
      this.time.delayedCall(1000, () => {
        this.scene.start('HubScene');
      });
    } else {
      console.error('LoadingScene: Failed to load game data');
      // Still transition to HubScene even if data loading fails
      this.time.delayedCall(2000, () => {
        this.scene.start('HubScene');
      });
    }
  }
}

// Add scenes to config, with LoadingScene first
const config = {
  ...gameConfig,
  scene: [LoadingScene, HubScene, CombatScene, InventoryScene]
};

// Initialize the game
const game = new Phaser.Game(config);

export default game;
