/**
 * CombatSystem.js - Turn-based combat system with damage calculation and win/lose logic
 */

import { Player } from '../entities/Player.js';
import { Enemy } from '../entities/Enemy.js';

export class CombatSystem {
  constructor() {
    this.player = null;
    this.enemy = null;
    this.currentTurn = 'player'; // 'player' or 'enemy'
    this.turnCount = 0;
    this.combatActive = false;
    this.actionQueue = [];
    this.combatLog = [];
    this.result = null; // 'win', 'lose', 'fled', null
  }

  /**
   * Initialize a new combat
   * @param {Enemy} enemy - Enemy to fight
   * @param {Player} player - Player character
   */
  initCombat(enemy, player = null) {
    this.player = player || new Player();
    this.enemy = enemy;
    this.currentTurn = 'player';
    this.turnCount = 0;
    this.combatActive = true;
    this.actionQueue = [];
    this.combatLog = [];
    this.result = null;

    this.addLog(`Combat started! You face a ${this.enemy.name}!`);
    return this;
  }

  /**
   * Add message to combat log
   * @param {string} message
   */
  addLog(message) {
    this.combatLog.push({
      turn: this.turnCount,
      message: message,
      timestamp: Date.now()
    });
  }

  /**
   * Execute player action
   * @param {string} action - 'attack', 'defend', or 'flee'
   * @returns {boolean} Success
   */
  executePlayerAction(action) {
    if (!this.combatActive || this.currentTurn !== 'player') {
      return false;
    }

    switch (action.toLowerCase()) {
      case 'attack':
        this.playerAttack();
        break;
      case 'defend':
        this.playerDefend();
        break;
      case 'flee':
        this.playerFlee();
        break;
      default:
        return false;
    }

    // Check for combat end after player action
    if (!this.checkCombatEnd()) {
      // Only proceed to enemy turn if combat is still active
      this.currentTurn = 'enemy';
      this.executeEnemyTurn();
    }

    return true;
  }

  /**
   * Player attacks enemy
   * @private
   */
  playerAttack() {
    const damage = this.calculateDamage(this.player.attack, this.enemy.defense);
    const actualDamage = this.enemy.takeDamage(damage);
    this.addLog(`You attacked! Dealt ${actualDamage} damage.`);

    if (!this.enemy.isAlive()) {
      this.addLog(`${this.enemy.name} was defeated!`);
    }
  }

  /**
   * Player defends
   * @private
   */
  playerDefend() {
    // Increase defense for next enemy attack
    this.player.defendingThisTurn = true;
    this.addLog(`You took a defensive stance!`);
  }

  /**
   * Player attempts to flee
   * @private
   */
  playerFlee() {
    const fleeSuccess = Math.random() < 0.5;
    if (fleeSuccess) {
      this.combatActive = false;
      this.result = 'fled';
      this.addLog(`You fled from combat successfully!`);
    } else {
      this.addLog(`Failed to flee from combat!`);
      this.currentTurn = 'enemy';
      this.executeEnemyTurn();
    }
  }

  /**
   * Execute enemy turn
   * @private
   */
  executeEnemyTurn() {
    if (!this.combatActive || !this.enemy.isAlive()) {
      return;
    }

    const aiAction = this.enemy.getAiAction();

    if (aiAction === 'attack') {
      this.enemyAttack();
    } else {
      this.enemyDefend();
    }

    // Check for combat end after enemy action
    this.checkCombatEnd();

    // Return to player turn if combat continues
    if (this.combatActive) {
      this.currentTurn = 'player';
      this.turnCount += 1;
    }
  }

  /**
   * Enemy attacks player
   * @private
   */
  enemyAttack() {
    let damage = this.calculateDamage(this.enemy.attack, this.player.defense);

    // If player was defending, reduce damage
    if (this.player.defendingThisTurn) {
      damage = Math.floor(damage * 0.5);
      this.addLog(`${this.enemy.name} attacked, but your defense reduced the damage!`);
    } else {
      this.addLog(`${this.enemy.name} attacked!`);
    }

    const actualDamage = this.player.takeDamage(damage);
    this.addLog(`You took ${actualDamage} damage.`);

    // Reset defending flag
    this.player.defendingThisTurn = false;

    if (!this.player.isAlive()) {
      this.addLog(`You were defeated!`);
    }
  }

  /**
   * Enemy defends
   * @private
   */
  enemyDefend() {
    this.enemy.defendingThisTurn = true;
    this.addLog(`${this.enemy.name} took a defensive stance!`);
  }

  /**
   * Calculate damage with formula and randomness
   * Formula: damage = attacker.attack - (defender.defense * 0.5)
   * Minimum: 1 damage
   * Randomness: 90-110% (0.9 + Math.random() * 0.2)
   * @param {number} attackerAttack
   * @param {number} defenderDefense
   * @returns {number} Calculated damage
   * @private
   */
  calculateDamage(attackerAttack, defenderDefense) {
    // Base damage calculation
    const baseDamage = attackerAttack - (defenderDefense * 0.5);
    const minDamage = Math.max(1, baseDamage);

    // Add 10% variance (90-110%)
    const variance = 0.9 + Math.random() * 0.2;
    const finalDamage = Math.floor(minDamage * variance);

    return finalDamage;
  }

  /**
   * Check for combat end conditions
   * @returns {boolean} True if combat has ended
   * @private
   */
  checkCombatEnd() {
    if (!this.player.isAlive()) {
      this.combatActive = false;
      this.result = 'lose';
      return true;
    }

    if (!this.enemy.isAlive()) {
      this.combatActive = false;
      this.result = 'win';
      // Award XP to player
      this.player.gainXp(this.enemy.xpReward);
      this.addLog(`You gained ${this.enemy.xpReward} experience!`);
      return true;
    }

    return false;
  }

  /**
   * Get current combat state
   * @returns {object}
   */
  getState() {
    return {
      combatActive: this.combatActive,
      currentTurn: this.currentTurn,
      turnCount: this.turnCount,
      result: this.result,
      playerStatus: this.player?.getStatus() || null,
      enemyStatus: this.enemy?.getStatus() || null
    };
  }

  /**
   * Get recent combat log entries
   * @param {number} limit - Number of recent entries to return
   * @returns {array}
   */
  getLog(limit = 10) {
    return this.combatLog.slice(-limit);
  }

  /**
   * Get full combat log
   * @returns {array}
   */
  getFullLog() {
    return this.combatLog;
  }

  /**
   * Reset combat system
   */
  reset() {
    this.player = null;
    this.enemy = null;
    this.currentTurn = 'player';
    this.turnCount = 0;
    this.combatActive = false;
    this.actionQueue = [];
    this.combatLog = [];
    this.result = null;
  }

  /**
   * Get available actions for current turn
   * @returns {array}
   */
  getAvailableActions() {
    if (!this.combatActive || this.currentTurn !== 'player') {
      return [];
    }
    return ['attack', 'defend', 'flee'];
  }

  /**
   * Get result message
   * @returns {string}
   */
  getResultMessage() {
    switch (this.result) {
      case 'win':
        return `You defeated ${this.enemy.name} and gained ${this.enemy.xpReward} XP!`;
      case 'lose':
        return `You were defeated by ${this.enemy.name}...`;
      case 'fled':
        return `You escaped from ${this.enemy.name}!`;
      default:
        return 'Combat ongoing...';
    }
  }
}

/**
 * TESTING EXAMPLE (can be run in console)
 *
 * import { CombatSystem } from './systems/CombatSystem.js';
 * import { Enemy } from './entities/Enemy.js';
 *
 * const combat = new CombatSystem();
 * const enemy = new Enemy('wolf');
 * combat.initCombat(enemy);
 *
 * console.log('Initial state:', combat.getState());
 * console.log('Available actions:', combat.getAvailableActions());
 *
 * // Simulate combat
 * combat.executePlayerAction('attack');
 * console.log('After player attack:', combat.getLog());
 *
 * // Continue until combat ends...
 * while (combat.combatActive) {
 *   combat.executePlayerAction('attack');
 * }
 *
 * console.log('Combat ended!');
 * console.log('Result:', combat.getResultMessage());
 * console.log('Final log:', combat.getFullLog());
 */
