/**
 * CombatScene.example.js - Example implementation of combat system in Phaser 3
 * This is a reference implementation showing how to integrate CombatSystem
 * Copy and adapt this for your actual CombatScene
 */

import * as Phaser from 'phaser';
import { CombatSystem } from '../systems/CombatSystem.js';
import { Enemy } from '../entities/Enemy.js';

export class CombatScene extends Phaser.Scene {
  constructor() {
    super('CombatScene');
  }

  init(data) {
    // Receive player data from previous scene
    this.playerData = data.player || null;
    this.enemyType = data.enemyType || 'slime';
  }

  create() {
    // Initialize combat system
    this.combat = new CombatSystem();
    const enemy = new Enemy(this.enemyType);
    this.combat.initCombat(enemy, this.playerData);

    // Setup UI
    this.setupUI();
    this.updateDisplay();
  }

  setupUI() {
    // Background
    this.add.rectangle(400, 300, 800, 600, 0x1a1a2e);

    // Enemy display
    this.enemyNameText = this.add.text(600, 100, '', { font: '24px Arial', fill: '#fff' });
    this.enemyHpText = this.add.text(600, 140, '', { font: '16px Arial', fill: '#0f0' });
    this.enemyHpBar = this.add.graphics();

    // Player display
    this.playerHpText = this.add.text(100, 100, '', { font: '16px Arial', fill: '#0f0' });
    this.playerHpBar = this.add.graphics();

    // Turn indicator
    this.turnText = this.add.text(400, 50, '', { font: '20px Arial', fill: '#fff', align: 'center' });

    // Combat log
    this.logText = this.add.text(50, 350, '', { font: '14px Arial', fill: '#fff' });

    // Action buttons (will be enabled/disabled as needed)
    this.attackButton = this.createButton(150, 500, 'ATTACK', () => this.onAction('attack'));
    this.defendButton = this.createButton(350, 500, 'DEFEND', () => this.onAction('defend'));
    this.fleeButton = this.createButton(550, 500, 'FLEE', () => this.onAction('flee'));

    // Result display (hidden initially)
    this.resultText = this.add.text(400, 300, '', { font: '32px Arial', fill: '#fff', align: 'center' });
  }

  createButton(x, y, text, callback) {
    const button = this.add.rectangle(x, y, 150, 40, 0x2a2a4e);
    button.setInteractive({ useHandCursor: true });
    button.on('pointerover', () => button.setFillStyle(0x3a3a6e));
    button.on('pointerout', () => button.setFillStyle(0x2a2a4e));
    button.on('pointerdown', callback);

    const label = this.add.text(x, y, text, { font: '14px Arial', fill: '#fff' });
    label.setOrigin(0.5);

    button.label = label;
    button.callback = callback;
    return button;
  }

  updateDisplay() {
    const state = this.combat.getState();

    // Update enemy display
    this.enemyNameText.setText(`${state.enemyStatus.name}`);
    this.drawHealthBar(this.enemyHpBar, 500, 140, state.enemyStatus);
    this.enemyHpText.setText(`HP: ${state.enemyStatus.hp}/${state.enemyStatus.maxHp}`);

    // Update player display
    this.drawHealthBar(this.playerHpBar, 50, 140, state.playerStatus);
    this.playerHpText.setText(`HP: ${state.playerStatus.hp}/${state.playerStatus.maxHp}`);

    // Update turn indicator
    const turnMessage = state.combatActive
      ? `${state.currentTurn === 'player' ? 'YOUR' : 'ENEMY'} TURN (Round ${state.turnCount + 1})`
      : 'COMBAT ENDED';
    this.turnText.setText(turnMessage);

    // Update combat log
    const logs = this.combat.getLog(3);
    this.logText.setText(logs.map(log => `[Turn ${log.turn}] ${log.message}`).join('\n'));

    // Update button states
    this.updateButtonStates();

    // If combat ended
    if (!state.combatActive) {
      this.showResult(this.combat.getResultMessage());
    }
  }

  drawHealthBar(graphics, x, y, status) {
    graphics.clear();
    const barWidth = 300;
    const barHeight = 20;

    // Background
    graphics.fillStyle(0x333333);
    graphics.fillRect(x, y, barWidth, barHeight);

    // Health bar
    const healthPercent = status.hp / status.maxHp;
    const healthColor = healthPercent > 0.5 ? 0x00ff00 : (healthPercent > 0.25 ? 0xffff00 : 0xff0000);
    graphics.fillStyle(healthColor);
    graphics.fillRect(x, y, barWidth * healthPercent, barHeight);

    // Border
    graphics.lineStyle(2, 0xffffff);
    graphics.strokeRect(x, y, barWidth, barHeight);
  }

  updateButtonStates() {
    const state = this.combat.getState();
    const isPlayerTurn = state.combatActive && state.currentTurn === 'player';

    this.attackButton.setActive(isPlayerTurn);
    this.defendButton.setActive(isPlayerTurn);
    this.fleeButton.setActive(isPlayerTurn);

    this.attackButton.setFillStyle(isPlayerTurn ? 0x2a2a4e : 0x1a1a2e);
    this.defendButton.setFillStyle(isPlayerTurn ? 0x2a2a4e : 0x1a1a2e);
    this.fleeButton.setFillStyle(isPlayerTurn ? 0x2a2a4e : 0x1a1a2e);

    this.attackButton.label.setFill(isPlayerTurn ? '#fff' : '#666');
    this.defendButton.label.setFill(isPlayerTurn ? '#fff' : '#666');
    this.fleeButton.label.setFill(isPlayerTurn ? '#fff' : '#666');
  }

  onAction(action) {
    this.combat.executePlayerAction(action);
    this.updateDisplay();
  }

  showResult(message) {
    this.resultText.setText(message);
    this.resultText.setOrigin(0.5);

    // Add continue prompt after delay
    this.time.delayedCall(2000, () => {
      const continueText = this.add.text(400, 400, 'Press SPACE to continue', {
        font: '16px Arial',
        fill: '#ffff00'
      });
      continueText.setOrigin(0.5);

      this.input.keyboard.on('keydown-SPACE', () => {
        this.handleCombatEnd();
      });
    });
  }

  handleCombatEnd() {
    const result = this.combat.result;
    const playerData = this.combat.player.getStatus();

    if (result === 'win') {
      this.scene.start('ExplorationScene', { player: this.combat.player });
    } else if (result === 'lose') {
      // Return to title/game over
      this.scene.start('TitleScene');
    } else if (result === 'fled') {
      // Return to exploration
      this.scene.start('ExplorationScene', { player: this.combat.player });
    }
  }
}
