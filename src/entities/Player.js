/**
 * Player.js - Player character entity with stats and actions
 */

export class Player {
  constructor() {
    this.maxHp = 100;
    this.hp = 100;
    this.maxMp = 50;
    this.mp = 50;
    this.attack = 10;
    this.defense = 5;
    this.level = 1;
    this.xp = 0;
  }

  /**
   * Apply damage to the player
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
   * Restore HP to player
   * @param {number} amount - Amount to restore
   */
  heal(amount) {
    this.hp = Math.min(this.maxHp, this.hp + amount);
  }

  /**
   * Restore MP to player
   * @param {number} amount - Amount to restore
   */
  restoreMp(amount) {
    this.mp = Math.min(this.maxMp, this.mp + amount);
  }

  /**
   * Check if player is alive
   * @returns {boolean}
   */
  isAlive() {
    return this.hp > 0;
  }

  /**
   * Gain experience points
   * @param {number} amount - XP to gain
   */
  gainXp(amount) {
    this.xp += amount;
    // Simple level up at 100 XP
    if (this.xp >= 100) {
      this.level += 1;
      this.xp -= 100;
      this.attack += 2;
      this.defense += 1;
      this.maxHp += 20;
      this.hp = this.maxHp;
      this.maxMp += 10;
      this.mp = this.maxMp;
    }
  }

  /**
   * Get player status string
   * @returns {object} Current stats object
   */
  getStatus() {
    return {
      hp: this.hp,
      maxHp: this.maxHp,
      mp: this.mp,
      maxMp: this.maxMp,
      attack: this.attack,
      defense: this.defense,
      level: this.level,
      xp: this.xp
    };
  }

  /**
   * Reset player for new combat
   */
  resetForCombat() {
    this.hp = this.maxHp;
    this.mp = this.maxMp;
  }
}
