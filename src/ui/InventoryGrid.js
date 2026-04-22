/**
 * Inventory Grid Component
 * Grid layout with configurable rows/columns
 * Supports item slots, highlighting, and click handlers
 */

import * as Phaser from 'phaser';
import { COLORS } from '../utils/PlaceholderAssets.js';
import { TEXT_STYLES } from './TextStyles.js';

export class InventoryGrid extends Phaser.GameObjects.Container {
  /**
   * Create a new InventoryGrid
   * @param {Phaser.Scene} scene - The scene that owns this grid
   * @param {number} x - X position
   * @param {number} y - Y position
   * @param {object} options - Configuration options
   * @param {number} options.rows - Number of rows (default: 4)
   * @param {number} options.columns - Number of columns (default: 4)
   * @param {number} options.slotWidth - Width of each slot (default: 60)
   * @param {number} options.slotHeight - Height of each slot (default: 60)
   * @param {number} options.slotGap - Gap between slots (default: 8)
   * @param {number} options.slotBackgroundColor - Empty slot color (default: UI_MID)
   * @param {number} options.slotBorderColor - Slot border color (default: UI_LIGHT)
   * @param {number} options.slotBorderWidth - Border width (default: 1)
   * @param {number} options.highlightColor - Hover highlight color (default: UI_ACCENT)
   * @param {array} options.items - Initial items array (default: empty)
   */
  constructor(scene, x, y, options = {}) {
    super(scene, x, y);
    scene.add.existing(this);

    // Store configuration
    this.options = {
      rows: options.rows || 4,
      columns: options.columns || 4,
      slotWidth: options.slotWidth || 60,
      slotHeight: options.slotHeight || 60,
      slotGap: options.slotGap || 8,
      slotBackgroundColor: options.slotBackgroundColor ?? COLORS.UI_MID,
      slotBorderColor: options.slotBorderColor ?? COLORS.UI_LIGHT,
      slotBorderWidth: options.slotBorderWidth || 1,
      highlightColor: options.highlightColor ?? COLORS.UI_ACCENT,
      items: options.items || []
    };

    // Internal state
    this.slots = [];
    this.selectedSlot = null;
    this.slotClickHandlers = {};

    // Create grid
    this.createGrid();
  }

  /**
   * Create the grid of slots
   * @private
   */
  createGrid() {
    const { rows, columns, slotWidth, slotHeight, slotGap } = this.options;

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < columns; col++) {
        const x = col * (slotWidth + slotGap) - (columns * (slotWidth + slotGap)) / 2 + slotWidth / 2;
        const y = row * (slotHeight + slotGap) - (rows * (slotHeight + slotGap)) / 2 + slotHeight / 2;
        const index = row * columns + col;

        this.createSlot(x, y, index);
      }
    }
  }

  /**
   * Create a single slot
   * @private
   * @param {number} x - Slot X position
   * @param {number} y - Slot Y position
   * @param {number} index - Slot index
   */
  createSlot(x, y, index) {
    const { slotWidth, slotHeight, slotBackgroundColor, slotBorderColor, slotBorderWidth } = this.options;

    // Container for slot
    const slotContainer = this.scene.add.container(x, y);
    this.add(slotContainer);

    // Background graphics
    const graphics = this.scene.make.graphics({ x: 0, y: 0, add: false });
    graphics.fillStyle(slotBackgroundColor, 1);
    graphics.fillRect(-slotWidth / 2, -slotHeight / 2, slotWidth, slotHeight);
    graphics.lineStyle(slotBorderWidth, slotBorderColor, 1);
    graphics.strokeRect(-slotWidth / 2, -slotHeight / 2, slotWidth, slotHeight);
    slotContainer.add(graphics);

    // Item icon/content (will be added dynamically)
    const itemContainer = this.scene.add.container(0, 0);
    slotContainer.add(itemContainer);

    // Slot data
    const slot = {
      index,
      container: slotContainer,
      graphics,
      itemContainer,
      item: this.options.items[index] || null,
      isHighlighted: false,
      x,
      y
    };

    // Make interactive
    slotContainer.setInteractive(
      new Phaser.Geom.Rectangle(-slotWidth / 2, -slotHeight / 2, slotWidth, slotHeight),
      Phaser.Geom.Rectangle.Contains
    );

    slotContainer.on('pointerover', () => this.highlightSlot(index));
    slotContainer.on('pointerout', () => this.unhighlightSlot(index));
    slotContainer.on('pointerdown', () => this.selectSlot(index));

    this.slots.push(slot);
  }

  /**
   * Highlight a slot
   * @private
   * @param {number} index - Slot index
   */
  highlightSlot(index) {
    const slot = this.slots[index];
    if (!slot) return;

    slot.isHighlighted = true;
    slot.graphics.clear();

    const { slotWidth, slotHeight, slotBackgroundColor, highlightColor, slotBorderWidth } = this.options;

    // Draw with highlight
    slot.graphics.fillStyle(slotBackgroundColor, 1);
    slot.graphics.fillRect(-slotWidth / 2, -slotHeight / 2, slotWidth, slotHeight);
    slot.graphics.lineStyle(slotBorderWidth * 2, highlightColor, 1);
    slot.graphics.strokeRect(-slotWidth / 2, -slotHeight / 2, slotWidth, slotHeight);
  }

  /**
   * Remove highlight from a slot
   * @private
   * @param {number} index - Slot index
   */
  unhighlightSlot(index) {
    const slot = this.slots[index];
    if (!slot) return;

    slot.isHighlighted = false;
    slot.graphics.clear();

    const { slotWidth, slotHeight, slotBackgroundColor, slotBorderColor, slotBorderWidth } = this.options;

    // Draw normal
    slot.graphics.fillStyle(slotBackgroundColor, 1);
    slot.graphics.fillRect(-slotWidth / 2, -slotHeight / 2, slotWidth, slotHeight);
    slot.graphics.lineStyle(slotBorderWidth, slotBorderColor, 1);
    slot.graphics.strokeRect(-slotWidth / 2, -slotHeight / 2, slotWidth, slotHeight);
  }

  /**
   * Select a slot and call its handler
   * @private
   * @param {number} index - Slot index
   */
  selectSlot(index) {
    this.selectedSlot = index;

    // Call handler if exists
    if (this.slotClickHandlers[index]) {
      const slot = this.slots[index];
      this.slotClickHandlers[index](slot.item, index);
    }
  }

  /**
   * Set an item in a slot
   * @param {number} index - Slot index
   * @param {object} item - Item object
   * @param {Phaser.GameObjects.GameObject} display - Visual representation of item
   * @returns {InventoryGrid} This for chaining
   */
  setItem(index, item, display = null) {
    const slot = this.slots[index];
    if (!slot) return this;

    // Clear existing item
    slot.itemContainer.removeAll(true);

    // Set new item
    slot.item = item;

    // Add display if provided
    if (display) {
      slot.itemContainer.add(display);
      display.setOrigin(0.5, 0.5);
    }

    return this;
  }

  /**
   * Get item in slot
   * @param {number} index - Slot index
   * @returns {object} Item object or null
   */
  getItem(index) {
    const slot = this.slots[index];
    return slot ? slot.item : null;
  }

  /**
   * Remove item from slot
   * @param {number} index - Slot index
   * @returns {InventoryGrid} This for chaining
   */
  removeItem(index) {
    return this.setItem(index, null);
  }

  /**
   * Clear all items from grid
   * @returns {InventoryGrid} This for chaining
   */
  clearItems() {
    this.slots.forEach((slot, index) => {
      this.removeItem(index);
    });
    return this;
  }

  /**
   * Set click handler for a slot
   * @param {number} index - Slot index
   * @param {function} handler - Callback function (item, slotIndex) => void
   * @returns {InventoryGrid} This for chaining
   */
  onSlotClick(index, handler) {
    this.slotClickHandlers[index] = handler;
    return this;
  }

  /**
   * Set click handler for all slots
   * @param {function} handler - Callback function (item, slotIndex) => void
   * @returns {InventoryGrid} This for chaining
   */
  onAnySlotClick(handler) {
    for (let i = 0; i < this.slots.length; i++) {
      this.slotClickHandlers[i] = handler;
    }
    return this;
  }

  /**
   * Get all items in grid
   * @returns {array} Array of items (with null for empty slots)
   */
  getAllItems() {
    return this.slots.map(slot => slot.item);
  }

  /**
   * Get grid dimensions (total width and height)
   * @returns {object} Object with width and height
   */
  getGridDimensions() {
    const { columns, rows, slotWidth, slotHeight, slotGap } = this.options;
    return {
      width: columns * (slotWidth + slotGap) - slotGap,
      height: rows * (slotHeight + slotGap) - slotGap
    };
  }

  /**
   * Get number of occupied slots
   * @returns {number} Count of non-null items
   */
  getOccupiedSlots() {
    return this.slots.filter(slot => slot.item !== null).length;
  }

  /**
   * Get number of empty slots
   * @returns {number} Count of empty slots
   */
  getEmptySlots() {
    return this.slots.filter(slot => slot.item === null).length;
  }

  /**
   * Clean up on destroy
   */
  preDestroy() {
    this.slots.forEach(slot => {
      slot.graphics?.destroy();
      slot.itemContainer?.destroy(true);
      slot.container?.destroy();
    });
    this.slots = [];
    super.preDestroy();
  }
}

// Usage Example:
/*
const grid = new InventoryGrid(scene, 400, 300, {
  rows: 4,
  columns: 4,
  slotWidth: 60,
  slotHeight: 60,
  slotGap: 8,
  slotBackgroundColor: COLORS.UI_MID,
  slotBorderColor: COLORS.UI_LIGHT,
  highlightColor: COLORS.UI_ACCENT
});

// Add items with graphics
const item1 = { id: 'sword', name: 'Iron Sword' };
const itemGraphic1 = scene.add.rectangle(0, 0, 40, 40, COLORS.HEALTH);
grid.setItem(0, item1, itemGraphic1);

// Handle slot clicks
grid.onAnySlotClick((item, slotIndex) => {
  if (item) {
    console.log(`Clicked on ${item.name} at slot ${slotIndex}`);
  } else {
    console.log(`Clicked empty slot ${slotIndex}`);
  }
});

// Get grid info
console.log(grid.getOccupiedSlots()); // Number of items
console.log(grid.getAllItems()); // Array of all items

// Chain methods
grid
  .clearItems()
  .setItem(5, { id: 'potion', name: 'Health Potion' });
*/
