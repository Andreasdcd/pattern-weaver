/**
 * DataLoader Service
 * Handles loading, caching, and retrieving JSON data files
 */

class DataLoader {
  constructor() {
    this.cache = {
      enemies: null,
      items: null,
      abilities: null,
      progression: null
    };
    this.isLoaded = false;
  }

  /**
   * Load all data files
   */
  async loadAllData() {
    try {
      console.log('DataLoader: Starting to load all data files...');

      await this.loadEnemies();
      await this.loadItems();
      await this.loadAbilities();
      await this.loadProgression();

      this.isLoaded = true;
      console.log('DataLoader: All data loaded successfully!');
      return true;
    } catch (error) {
      console.error('DataLoader: Error loading data:', error);
      return false;
    }
  }

  /**
   * Load enemies data
   */
  async loadEnemies() {
    try {
      const response = await fetch('/data/enemies.json');
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      this.cache.enemies = await response.json();
      console.log('DataLoader: Enemies loaded -', Object.keys(this.cache.enemies).length, 'enemies');
    } catch (error) {
      console.error('DataLoader: Error loading enemies:', error);
      throw error;
    }
  }

  /**
   * Load items data
   */
  async loadItems() {
    try {
      const response = await fetch('/data/items.json');
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      this.cache.items = await response.json();
      const totalItems = (this.cache.items.weapons?.length || 0) + (this.cache.items.armor?.length || 0);
      console.log('DataLoader: Items loaded -', totalItems, 'items');
    } catch (error) {
      console.error('DataLoader: Error loading items:', error);
      throw error;
    }
  }

  /**
   * Load abilities data
   */
  async loadAbilities() {
    try {
      const response = await fetch('/data/abilities.json');
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      this.cache.abilities = await response.json();
      console.log('DataLoader: Abilities loaded -', Object.keys(this.cache.abilities).length, 'abilities');
    } catch (error) {
      console.error('DataLoader: Error loading abilities:', error);
      throw error;
    }
  }

  /**
   * Load progression data
   */
  async loadProgression() {
    try {
      const response = await fetch('/data/progression.json');
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      this.cache.progression = await response.json();
      console.log('DataLoader: Progression loaded -', this.cache.progression.xpTable.length, 'levels');
    } catch (error) {
      console.error('DataLoader: Error loading progression:', error);
      throw error;
    }
  }

  /**
   * Get enemy by ID
   * @param {string} enemyId - Enemy ID
   * @returns {object} Enemy data
   */
  getEnemy(enemyId) {
    if (!this.cache.enemies) {
      console.warn('DataLoader: Enemies not loaded yet');
      return null;
    }
    return this.cache.enemies[enemyId] || null;
  }

  /**
   * Get all enemies
   * @returns {object} All enemies
   */
  getAllEnemies() {
    return this.cache.enemies || {};
  }

  /**
   * Get item by ID
   * @param {string} itemId - Item ID
   * @returns {object} Item data
   */
  getItem(itemId) {
    if (!this.cache.items) {
      console.warn('DataLoader: Items not loaded yet');
      return null;
    }

    // Search in weapons
    const weapon = this.cache.items.weapons?.find(w => w.id === itemId);
    if (weapon) return weapon;

    // Search in armor
    const armor = this.cache.items.armor?.find(a => a.id === itemId);
    if (armor) return armor;

    return null;
  }

  /**
   * Get all weapons
   * @returns {array} All weapons
   */
  getWeapons() {
    return this.cache.items?.weapons || [];
  }

  /**
   * Get all armor
   * @returns {array} All armor
   */
  getArmor() {
    return this.cache.items?.armor || [];
  }

  /**
   * Get ability by ID
   * @param {string} abilityId - Ability ID
   * @returns {object} Ability data
   */
  getAbility(abilityId) {
    if (!this.cache.abilities) {
      console.warn('DataLoader: Abilities not loaded yet');
      return null;
    }
    return this.cache.abilities[abilityId] || null;
  }

  /**
   * Get all abilities
   * @returns {object} All abilities
   */
  getAllAbilities() {
    return this.cache.abilities || {};
  }

  /**
   * Get XP table
   * @returns {array} XP table
   */
  getXpTable() {
    return this.cache.progression?.xpTable || [];
  }

  /**
   * Get XP required for specific level
   * @param {number} level - Level number
   * @returns {number} XP required
   */
  getXpForLevel(level) {
    if (!this.cache.progression) {
      console.warn('DataLoader: Progression not loaded yet');
      return 0;
    }
    const entry = this.cache.progression.xpTable.find(e => e.level === level);
    return entry?.xpRequired || 0;
  }

  /**
   * Get stat growth
   * @returns {object} Stat growth data
   */
  getStatGrowth() {
    return this.cache.progression?.statGrowth || {};
  }

  /**
   * Get cache status
   * @returns {object} Cache status
   */
  getCacheStatus() {
    return {
      isLoaded: this.isLoaded,
      enemies: this.cache.enemies ? Object.keys(this.cache.enemies).length : 0,
      items: (this.cache.items?.weapons?.length || 0) + (this.cache.items?.armor?.length || 0),
      abilities: this.cache.abilities ? Object.keys(this.cache.abilities).length : 0,
      progressionLevels: this.cache.progression?.xpTable.length || 0
    };
  }
}

// Create and export singleton instance
const dataLoader = new DataLoader();
export default dataLoader;
