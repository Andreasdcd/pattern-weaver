/**
 * Reusable Panel Component
 * Container with border and background
 * Extends Phaser.GameObjects.Container for composability
 */

import * as Phaser from 'phaser';
import { COLORS } from '../utils/PlaceholderAssets.js';

export class Panel extends Phaser.GameObjects.Container {
  /**
   * Create a new Panel
   * @param {Phaser.Scene} scene - The scene that owns this panel
   * @param {number} x - X position (center)
   * @param {number} y - Y position (center)
   * @param {object} options - Configuration options
   * @param {number} options.width - Panel width (default: 300)
   * @param {number} options.height - Panel height (default: 200)
   * @param {number} options.backgroundColor - Background fill color (default: UI_MID)
   * @param {number} options.borderColor - Border color (default: UI_ACCENT)
   * @param {number} options.borderWidth - Border width in pixels (default: 2)
   * @param {number} options.alpha - Panel alpha (default: 1)
   * @param {boolean} options.interactive - Whether panel accepts clicks (default: false)
   * @param {string} options.name - Panel identifier (optional)
   */
  constructor(scene, x, y, options = {}) {
    super(scene, x, y);
    scene.add.existing(this);

    // Store configuration
    this.options = {
      width: options.width || 300,
      height: options.height || 200,
      backgroundColor: options.backgroundColor ?? COLORS.UI_MID,
      borderColor: options.borderColor ?? COLORS.UI_ACCENT,
      borderWidth: options.borderWidth || 2,
      alpha: options.alpha ?? 1,
      interactive: options.interactive || false,
      name: options.name || null
    };

    // Create background graphics
    this.graphics = scene.make.graphics({ x: 0, y: 0, add: false });
    this.drawPanel();
    this.add(this.graphics);

    // Container for child elements
    this.contentContainer = scene.add.container(0, 0);
    this.add(this.contentContainer);

    // Set alpha
    this.setAlpha(this.options.alpha);

    // Make interactive if requested
    if (this.options.interactive) {
      this.setInteractive(
        new Phaser.Geom.Rectangle(
          -this.options.width / 2,
          -this.options.height / 2,
          this.options.width,
          this.options.height
        ),
        Phaser.Geom.Rectangle.Contains
      );
    }
  }

  /**
   * Draw the panel background and border
   * @private
   */
  drawPanel() {
    this.graphics.clear();
    const { width, height, backgroundColor, borderColor, borderWidth } = this.options;

    // Draw background
    this.graphics.fillStyle(backgroundColor, 1);
    this.graphics.fillRect(-width / 2, -height / 2, width, height);

    // Draw border
    this.graphics.lineStyle(borderWidth, borderColor, 1);
    this.graphics.strokeRect(-width / 2, -height / 2, width, height);
  }

  /**
   * Add a child element to the panel's content container
   * @param {Phaser.GameObjects.GameObject} child - Element to add
   * @returns {Panel} This for chaining
   */
  addChild(child) {
    this.contentContainer.add(child);
    return this;
  }

  /**
   * Add multiple child elements
   * @param {Phaser.GameObjects.GameObject[]} children - Array of elements
   * @returns {Panel} This for chaining
   */
  addChildren(children) {
    children.forEach(child => this.addChild(child));
    return this;
  }

  /**
   * Remove a child element
   * @param {Phaser.GameObjects.GameObject} child - Element to remove
   * @returns {Panel} This for chaining
   */
  removeChild(child) {
    this.contentContainer.remove(child);
    return this;
  }

  /**
   * Clear all children from the panel
   * @returns {Panel} This for chaining
   */
  clearChildren() {
    this.contentContainer.removeAll(true);
    return this;
  }

  /**
   * Update panel dimensions
   * @param {number} width - New width
   * @param {number} height - New height
   * @returns {Panel} This for chaining
   */
  setDimensions(width, height) {
    this.options.width = width;
    this.options.height = height;
    this.drawPanel();
    return this;
  }

  /**
   * Update background color
   * @param {number} color - New background color
   * @returns {Panel} This for chaining
   */
  setBackgroundColor(color) {
    this.options.backgroundColor = color;
    this.drawPanel();
    return this;
  }

  /**
   * Update border color
   * @param {number} color - New border color
   * @returns {Panel} This for chaining
   */
  setBorderColor(color) {
    this.options.borderColor = color;
    this.drawPanel();
    return this;
  }

  /**
   * Update border width
   * @param {number} width - New border width in pixels
   * @returns {Panel} This for chaining
   */
  setBorderWidth(width) {
    this.options.borderWidth = width;
    this.drawPanel();
    return this;
  }

  /**
   * Get panel dimensions
   * @returns {object} Object with width and height properties
   */
  getDimensions() {
    return {
      width: this.options.width,
      height: this.options.height
    };
  }

  /**
   * Get the content container for direct manipulation
   * @returns {Phaser.GameObjects.Container} The content container
   */
  getContent() {
    return this.contentContainer;
  }

  /**
   * Clean up on destroy
   */
  preDestroy() {
    this.graphics?.destroy();
    this.contentContainer?.destroy(true);
    super.preDestroy();
  }
}

// Usage Example:
/*
const panel = new Panel(scene, 400, 300, {
  width: 300,
  height: 200,
  backgroundColor: COLORS.UI_DARK,
  borderColor: COLORS.UI_LIGHT,
  borderWidth: 2
});

// Add content to panel
const title = scene.add.text(0, -80, 'Panel Title', { fontSize: '20px', color: '#fff' });
const text = scene.add.text(0, 0, 'Panel content goes here', { fontSize: '14px', color: '#fff' });

panel.addChildren([title, text]);

// Chain methods
panel
  .setBackgroundColor(COLORS.UI_MID)
  .setBorderColor(COLORS.HEALTH)
  .setDimensions(400, 250);
*/
