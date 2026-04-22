import * as Phaser from 'phaser';
import { SCENE_KEYS, transitionToScene } from './SceneManager.js';
import { CombatSystem } from '../systems/CombatSystem.js';
import { Player } from '../entities/Player.js';
import { Enemy } from '../entities/Enemy.js';
import { Button } from '../ui/Button.js';
import { HealthBar } from '../ui/HealthBar.js';
import { ManaBar } from '../ui/ManaBar.js';
import { COLORS } from '../utils/PlaceholderAssets.js';

class CombatScene extends Phaser.Scene {
  constructor() {
    super({ key: SCENE_KEYS.COMBAT });
    this.combatSystem = null;
    this.player = null;
    this.enemy = null;
    this.playerHealthBar = null;
    this.playerManaBar = null;
    this.enemyHealthBar = null;
    this.buttons = [];
    this.combatActive = false;
  }

  init(data) {
    // Get enemy type from scene data (default to 'slime')
    this.enemyType = data.enemyType || 'slime';
  }

  create() {
    const { width, height } = this.cameras.main;

    // Background
    this.add.rectangle(width / 2, height / 2, width, height, COLORS.UI_DARK);

    // Title
    this.add.text(width / 2, 30, 'Combat', {
      fontSize: '32px',
      color: '#ffffff',
      fontFamily: 'Arial, sans-serif'
    }).setOrigin(0.5);

    // Initialize combat system
    this.player = new Player();
    this.enemy = new Enemy(this.enemyType);
    this.combatSystem = new CombatSystem();
    this.combatSystem.initCombat(this.enemy, this.player);
    this.combatActive = true;

    // Player section (left side)
    this.createPlayerSection(200, 250);

    // Enemy section (right side)
    this.createEnemySection(1080, 250);

    // Combat buttons (bottom)
    this.createCombatButtons(width, 640);
  }

  createPlayerSection(x, y) {
    // Player visual (blue square)
    this.add.rectangle(x, y, 40, 40, COLORS.PLAYER);
    this.add.rectangle(x, y, 40, 40).setStrokeStyle(2, COLORS.TEXT_PRIMARY);

    // Player label
    this.add.text(x, y + 60, 'Player', {
      fontSize: '14px',
      color: '#ffffff',
      fontFamily: 'Arial, sans-serif'
    }).setOrigin(0.5);

    // Player health bar
    this.playerHealthBar = new HealthBar(this, x, y - 60, {
      width: 150,
      height: 20,
      maxValue: this.player.maxHp,
      currentValue: this.player.hp,
      showLabel: true
    });

    // Player mana bar
    this.playerManaBar = new ManaBar(this, x, y - 30, {
      width: 150,
      height: 16,
      maxValue: this.player.maxMp,
      currentValue: this.player.mp,
      showLabel: true
    });

    // Player stats text
    this.playerStatsText = this.add.text(x, y - 95, this.getPlayerStatsText(), {
      fontSize: '12px',
      color: '#ffffff',
      fontFamily: 'Arial, sans-serif'
    }).setOrigin(0.5);
  }

  createEnemySection(x, y) {
    // Enemy visual (green circle for slime)
    const enemyColor = this.enemy.type === 'slime' ? COLORS.ENEMY_SLIME :
                       this.enemy.type === 'wolf' ? COLORS.ENEMY_WOLF :
                       COLORS.ENEMY_GOBLIN;

    this.enemyVisual = this.add.circle(x, y, 20, enemyColor);
    this.enemyVisual.setStrokeStyle(2, COLORS.TEXT_PRIMARY);

    // Enemy name
    this.add.text(x, y + 60, this.enemy.name, {
      fontSize: '14px',
      color: '#ffffff',
      fontFamily: 'Arial, sans-serif'
    }).setOrigin(0.5);

    // Enemy health bar
    this.enemyHealthBar = new HealthBar(this, x, y - 60, {
      width: 150,
      height: 20,
      maxValue: this.enemy.maxHp,
      currentValue: this.enemy.hp,
      showLabel: true
    });
  }

  createCombatButtons(width, y) {
    const buttonSpacing = 160;
    const startX = width / 2 - buttonSpacing;

    // Bottom UI bar
    this.add.rectangle(width / 2, y, width, 80, 0x0a0a14);
    this.add.rectangle(width / 2, y, width, 80, 0x333333).setStrokeStyle(2, 0x666666);

    // Attack button
    this.attackButton = new Button(this, startX, y, {
      text: 'Attack',
      width: 120,
      height: 40,
      backgroundColor: COLORS.UI_ACCENT,
      onClick: () => this.onAttack()
    });

    // Defend button
    this.defendButton = new Button(this, startX + buttonSpacing, y, {
      text: 'Defend',
      width: 120,
      height: 40,
      backgroundColor: COLORS.UI_ACCENT,
      onClick: () => this.onDefend()
    });

    // Flee button
    this.fleeButton = new Button(this, startX + buttonSpacing * 2, y, {
      text: 'Flee',
      width: 120,
      height: 40,
      backgroundColor: COLORS.UI_ACCENT,
      onClick: () => this.onFlee()
    });

    this.buttons = [this.attackButton, this.defendButton, this.fleeButton];
  }

  onAttack() {
    if (!this.combatActive) return;
    this.disableButtons();
    this.executePlayerAction('attack');
  }

  onDefend() {
    if (!this.combatActive) return;
    this.disableButtons();
    this.executePlayerAction('defend');
  }

  onFlee() {
    if (!this.combatActive) return;
    this.disableButtons();
    this.executePlayerAction('flee');
  }

  executePlayerAction(action) {
    // Execute player action
    this.combatSystem.executePlayerAction(action);

    // Get combat log for latest message
    const log = this.combatSystem.getLog(3);

    // Update UI with delays for visual feedback
    this.time.delayedCall(300, () => {
      this.updateUI();

      // Show damage numbers if attack happened
      if (action === 'attack' && log.length > 0) {
        const message = log[log.length - 1].message;
        const damageMatch = message.match(/Dealt (\d+) damage/);
        if (damageMatch) {
          const damage = parseInt(damageMatch[1]);
          this.showDamageNumber(1080, 250, damage, false);
        }
      }

      // Check for enemy damage after enemy turn
      if (log.length >= 2) {
        const enemyMessage = log[log.length - 2].message;
        const playerDamageMatch = enemyMessage.match(/You took (\d+) damage/);
        if (playerDamageMatch) {
          const damage = parseInt(playerDamageMatch[1]);
          this.showDamageNumber(200, 250, damage, false);
        }
      }

      // Check if combat ended
      this.checkCombatEnd();
    });
  }

  updateUI() {
    // Update health/mana bars
    this.playerHealthBar.setValue(this.player.hp);
    this.playerManaBar.setValue(this.player.mp);
    this.enemyHealthBar.setValue(this.enemy.hp);

    // Update player stats text
    this.playerStatsText.setText(this.getPlayerStatsText());
  }

  getPlayerStatsText() {
    return `Level ${this.player.level} | XP: ${this.player.xp}/100`;
  }

  showDamageNumber(x, y, damage, isCritical = false) {
    const color = isCritical ? '#ff8800' : '#ffffff';
    const text = this.add.text(x, y - 30, `-${damage}`, {
      fontSize: '24px',
      color: color,
      fontFamily: 'Arial, sans-serif',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    // Animate damage number (fly up and fade out)
    this.tweens.add({
      targets: text,
      y: y - 80,
      alpha: 0,
      duration: 1000,
      ease: 'Cubic.easeOut',
      onComplete: () => {
        text.destroy();
      }
    });
  }

  checkCombatEnd() {
    const state = this.combatSystem.getState();

    if (state.result === 'win') {
      this.combatActive = false;
      this.showVictory();
    } else if (state.result === 'lose') {
      this.combatActive = false;
      this.showDefeat();
    } else if (state.result === 'fled') {
      this.combatActive = false;
      this.showFled();
    } else {
      // Combat continues - re-enable buttons
      this.enableButtons();
    }
  }

  showVictory() {
    const { width, height } = this.cameras.main;

    // Victory text
    const victoryText = this.add.text(width / 2, height / 2 - 50, 'Victory!', {
      fontSize: '48px',
      color: '#ffff00',
      fontFamily: 'Arial, sans-serif',
      fontStyle: 'bold'
    }).setOrigin(0.5).setAlpha(0);

    // XP gain text
    const xpText = this.add.text(width / 2, height / 2 + 20, `You gained ${this.enemy.xpReward} XP!`, {
      fontSize: '24px',
      color: '#ffffff',
      fontFamily: 'Arial, sans-serif'
    }).setOrigin(0.5).setAlpha(0);

    // Fade in victory screen
    this.tweens.add({
      targets: [victoryText, xpText],
      alpha: 1,
      duration: 500,
      ease: 'Power2'
    });

    // Return to hub after delay
    this.time.delayedCall(2500, () => {
      transitionToScene(this, SCENE_KEYS.HUB, { type: 'fade', duration: 500 });
    });
  }

  showDefeat() {
    const { width, height } = this.cameras.main;

    // Defeat text
    const defeatText = this.add.text(width / 2, height / 2 - 50, 'Defeat...', {
      fontSize: '48px',
      color: '#ff4444',
      fontFamily: 'Arial, sans-serif',
      fontStyle: 'bold'
    }).setOrigin(0.5).setAlpha(0);

    // Message text
    const messageText = this.add.text(width / 2, height / 2 + 20, 'You were defeated by ' + this.enemy.name, {
      fontSize: '24px',
      color: '#ffffff',
      fontFamily: 'Arial, sans-serif'
    }).setOrigin(0.5).setAlpha(0);

    // Fade in defeat screen
    this.tweens.add({
      targets: [defeatText, messageText],
      alpha: 1,
      duration: 500,
      ease: 'Power2'
    });

    // Return to hub after delay
    this.time.delayedCall(2500, () => {
      transitionToScene(this, SCENE_KEYS.HUB, { type: 'fade', duration: 500 });
    });
  }

  showFled() {
    const { width, height } = this.cameras.main;

    // Fled text
    const fledText = this.add.text(width / 2, height / 2, 'You escaped!', {
      fontSize: '36px',
      color: '#44ff44',
      fontFamily: 'Arial, sans-serif'
    }).setOrigin(0.5).setAlpha(0);

    // Fade in
    this.tweens.add({
      targets: fledText,
      alpha: 1,
      duration: 500,
      ease: 'Power2'
    });

    // Return to hub after delay
    this.time.delayedCall(2000, () => {
      transitionToScene(this, SCENE_KEYS.HUB, { type: 'fade', duration: 500 });
    });
  }

  disableButtons() {
    this.buttons.forEach(button => button.setEnabled(false));
  }

  enableButtons() {
    this.buttons.forEach(button => button.setEnabled(true));
  }
}

export default CombatScene;
