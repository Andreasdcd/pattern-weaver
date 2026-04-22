/**
 * Placeholder Assets System
 * Generates colored shapes for RPG game elements using Phaser Graphics API
 * Fantasy theme with blues, purples, golds
 */

export const COLORS = {
  // UI
  UI_DARK: 0x1a1a2e,
  UI_MID: 0x16213e,
  UI_LIGHT: 0x0f3460,
  UI_ACCENT: 0xe94560,

  // Characters
  PLAYER: 0x4a90e2,
  ENEMY_SLIME: 0x50c878,
  ENEMY_WOLF: 0x8b4513,
  ENEMY_GOBLIN: 0x9d4edd,

  // Text
  TEXT_PRIMARY: 0xffffff,
  TEXT_SECONDARY: 0xe0e0e0,
  TEXT_DISABLED: 0x808080,

  // Stats
  HEALTH: 0xff4444,
  MANA: 0x4444ff,
  XP: 0xffd700
};

/**
 * Create a placeholder character sprite as a colored shape
 * @param {Phaser.Scene} scene - The Phaser scene
 * @param {number} x - X position
 * @param {number} y - Y position
 * @param {string} type - Character type: 'player', 'slime', 'wolf', 'goblin'
 * @returns {Phaser.Graphics} The graphics object representing the character
 */
export function createPlaceholderCharacter(scene, x, y, type = 'player') {
  const graphics = scene.make.graphics({ x, y, add: true });

  switch (type) {
    case 'player':
      // Blue square (40x40)
      graphics.fillStyle(COLORS.PLAYER, 1);
      graphics.fillRect(-20, -20, 40, 40);
      graphics.lineStyle(2, 0xffffff, 1);
      graphics.strokeRect(-20, -20, 40, 40);
      break;

    case 'slime':
      // Green circle (30x30 diameter)
      graphics.fillStyle(COLORS.ENEMY_SLIME, 1);
      graphics.fillCircle(0, 0, 15);
      graphics.lineStyle(1, 0x33a855, 1);
      graphics.strokeCircle(0, 0, 15);
      break;

    case 'wolf':
      // Brown rectangle (50x30)
      graphics.fillStyle(COLORS.ENEMY_WOLF, 1);
      graphics.fillRect(-25, -15, 50, 30);
      graphics.lineStyle(2, 0x654321, 1);
      graphics.strokeRect(-25, -15, 50, 30);
      break;

    case 'goblin':
      // Purple rectangle with pointed top (40x50)
      graphics.fillStyle(COLORS.ENEMY_GOBLIN, 1);
      // Triangle top (pointed head)
      graphics.fillTriangleShape([
        { x: -20, y: -25 },
        { x: 20, y: -25 },
        { x: 0, y: -35 }
      ]);
      // Body rectangle
      graphics.fillRect(-20, -25, 40, 35);
      graphics.lineStyle(1, 0x7a3aa8, 1);
      graphics.strokeRect(-20, -25, 40, 35);
      break;

    default:
      // Default to player if type unknown
      graphics.fillStyle(COLORS.PLAYER, 1);
      graphics.fillRect(-20, -20, 40, 40);
  }

  return graphics;
}

/**
 * Create a placeholder UI panel
 * @param {Phaser.Scene} scene - The Phaser scene
 * @param {number} x - X position
 * @param {number} y - Y position
 * @param {number} width - Panel width
 * @param {number} height - Panel height
 * @param {object} options - Configuration options
 * @returns {Phaser.Graphics} The graphics object representing the panel
 */
export function createPlaceholderPanel(scene, x, y, width, height, options = {}) {
  const graphics = scene.make.graphics({ x, y, add: true });

  const bgColor = options.bgColor ?? COLORS.UI_MID;
  const borderColor = options.borderColor ?? COLORS.UI_ACCENT;
  const borderWidth = options.borderWidth ?? 2;

  // Background
  graphics.fillStyle(bgColor, 1);
  graphics.fillRect(-width / 2, -height / 2, width, height);

  // Border
  graphics.lineStyle(borderWidth, borderColor, 1);
  graphics.strokeRect(-width / 2, -height / 2, width, height);

  return graphics;
}

/**
 * Create a placeholder health bar
 * @param {Phaser.Scene} scene - The Phaser scene
 * @param {number} x - X position
 * @param {number} y - Y position
 * @param {number} width - Bar width
 * @param {number} height - Bar height
 * @param {number} percentage - Health percentage (0-100)
 * @returns {Phaser.Graphics} The graphics object representing the health bar
 */
export function createPlaceholderHealthBar(scene, x, y, width, height, percentage = 100) {
  const graphics = scene.make.graphics({ x, y, add: true });

  // Background (dark)
  graphics.fillStyle(COLORS.UI_DARK, 1);
  graphics.fillRect(-width / 2, -height / 2, width, height);

  // Health bar
  graphics.fillStyle(COLORS.HEALTH, 1);
  graphics.fillRect(-width / 2, -height / 2, (width * percentage) / 100, height);

  // Border
  graphics.lineStyle(1, COLORS.UI_LIGHT, 1);
  graphics.strokeRect(-width / 2, -height / 2, width, height);

  return graphics;
}

/**
 * Create a placeholder mana bar
 * @param {Phaser.Scene} scene - The Phaser scene
 * @param {number} x - X position
 * @param {number} y - Y position
 * @param {number} width - Bar width
 * @param {number} height - Bar height
 * @param {number} percentage - Mana percentage (0-100)
 * @returns {Phaser.Graphics} The graphics object representing the mana bar
 */
export function createPlaceholderManaBar(scene, x, y, width, height, percentage = 100) {
  const graphics = scene.make.graphics({ x, y, add: true });

  // Background (dark)
  graphics.fillStyle(COLORS.UI_DARK, 1);
  graphics.fillRect(-width / 2, -height / 2, width, height);

  // Mana bar
  graphics.fillStyle(COLORS.MANA, 1);
  graphics.fillRect(-width / 2, -height / 2, (width * percentage) / 100, height);

  // Border
  graphics.lineStyle(1, COLORS.UI_LIGHT, 1);
  graphics.strokeRect(-width / 2, -height / 2, width, height);

  return graphics;
}
