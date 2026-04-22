/**
 * Enemy.js - Enemy entity with stat variations by type
 */

export class Enemy {
  constructor(type = 'slime') {
    if (!['slime', 'wolf', 'goblin'].includes(type)) {
      type = 'slime';
    }
    this.type = type;
    this.name = this.getName();
    this.maxHp = this.getMaxHp();
    this.hp = this.maxHp;
    this.attack = this.getAttack();
    this.defense = this.getDefense();
    this.xpReward = this.getXpReward();
  }

  /**
   * Get enemy name by type
   * @returns {string}
   */
  getName() {
    const names = {
      slime: 'Slime',
      wolf: 'Wolf',
      goblin: 'Goblin'
    };
    return names[this.type] || 'Unknown';
  }

  /**
   * Get max HP by type
   * @returns {number}
   */
  getMaxHp() {
    const stats = {
      slime: 30,
      wolf: 50,
      goblin: 45
    };
    return stats[this.type] || 30;
  }

  /**
   * Get attack power by type
   * @returns {number}
   */
  getAttack() {
    const stats = {
      slime: 6,
      wolf: 12,
      goblin: 9
    };
    return stats[this.type] || 6;
  }

  /**
   * Get defense by type
   * @returns {number}
   */
  getDefense() {
    const stats = {
      slime: 1,
      wolf: 3,
      goblin: 2
    };
    return stats[this.type] || 1;
  }

  /**
   * Get XP reward by type
   * @returns {number}
   */
  getXpReward() {
    const rewards = {
      slime: 10,
      wolf: 20,
      goblin: 30
    };
    return rewards[this.type] || 10;
  }

  /**
   * Apply damage to the enemy
   * @param {number} amount - Raw damage amount to apply
   * @returns {number} Actual damage taken (after defense calculation)
   */
  takeDamage(amount) {
    // Defense reduces damage by 50% of defense value
    const mitigated = amount - (this.defense * 0.5);
    const actualDamage = Math.max(1, mitigated); // Minimum 1 damage
    this.hp = Math.max(0, this.hp - actualDamage);
    return actualDamage;
  }

  /**
   * Check if enemy is alive
   * @returns {boolean}
   */
  isAlive() {
    return this.hp > 0;
  }

  /**
   * Determine AI action
   * Simple AI: 80% attack, 20% defend
   * @returns {string} 'attack' or 'defend'
   */
  getAiAction() {
    const rand = Math.random();
    return rand < 0.8 ? 'attack' : 'defend';
  }

  /**
   * Get enemy status string
   * @returns {object} Current stats object
   */
  getStatus() {
    return {
      name: this.name,
      type: this.type,
      hp: this.hp,
      maxHp: this.maxHp,
      attack: this.attack,
      defense: this.defense,
      xpReward: this.xpReward
    };
  }
}
