/**
 * Tooltip Component
 * Shows on hover with dark background and text
 * Auto-positions near cursor with fade in/out animations
 */

import * as Phaser from 'phaser';
import { COLORS } from '../utils/PlaceholderAssets.js';
import { TEXT_STYLES } from './TextStyles.js';

export class Tooltip extends Phaser.GameObjects.Container {
  /**
   * Create a new Tooltip
   * @param {Phaser.Scene} scene - The scene that owns this tooltip
   * @param {object} options - Configuration options
   * @param {string} options.text - Tooltip text
   * @param {number} options.padding - Padding around text (default: 12)
   * @param {number} options.backgroundColor - Background color (default: UI_DARK)
   * @param {number} options.borderColor - Border color (default: UI_ACCENT)
   * @param {number} options.borderWidth - Border width (default: 1)
   * @param {number} options.textStyle - Text style object (default: SMALL)
   * @param {number} options.fadeInDuration - Fade in duration in ms (default: 200)
   * @param {number} options.fadeOutDuration - Fade out duration in ms (default: 100)
   * @param {number} options.offsetX - Horizontal offset from cursor (default: 15)
   * @param {number} options.offsetY - Vertical offset from cursor (default: 15)
   * @param {number} options.maxWidth - Maximum width before text wraps (default: 200)
   * @param {boolean} options.visible - Initially visible (default: false)
   */
  constructor(scene, options = {}) {
    super(scene, 0, 0);
    scene.add.existing(this);

    // Store configuration
    this.options = {
      text: options.text || 'Tooltip',
      padding: options.padding || 12,
      backgroundColor: options.backgroundColor ?? COLORS.UI_DARK,
      borderColor: options.borderColor ?? COLORS.UI_ACCENT,
      borderWidth: options.borderWidth || 1,
      textStyle: options.textStyle || TEXT_STYLES.SMALL,
      fadeInDuration: options.fadeInDuration || 200,
      fadeOutDuration: options.fadeOutDuration || 100,
      offsetX: options.offsetX || 15,
      offsetY: options.offsetY || 15,
      maxWidth: options.maxWidth || 200,
      visible: options.visible || false
    };

    // Internal state
    this.isVisible = this.options.visible;
    this.currentText = this.options.text;
    this.tweens = [];

    // Create text object
    this.textObject = scene.add.text(0, 0, this.currentText, {
      ...this.options.textStyle,
      wordWrap: { width: this.options.maxWidth }
    });
    this.textObject.setOrigin(0, 0);
    this.add(this.textObject);

    // Create background graphics
    this.backgroundGraphics = scene.make.graphics({ x: 0, y: 0, add: false });
    this.add(this.backgroundGraphics);

    // Move background to back
    this.sendToBack(this.backgroundGraphics);

    // Set initial visibility
    this.setVisible(this.options.visible);
    this.setAlpha(this.options.visible ? 1 : 0);

    // Input handler for cursor tracking
    this.scene.input.on('pointermove', (pointer) => {
      if (this.isVisible) {
        this.updatePosition(pointer.x, pointer.y);
      }
    });
  }

  /**
   * Update background graphics
   * @private
   */
  updateBackground() {
    this.backgroundGraphics.clear();
    const bounds = this.textObject.getBounds();
    const { padding, backgroundColor, borderColor, borderWidth } = this.options;

    const width = bounds.width + padding * 2;
    const height = bounds.height + padding * 2;

    // Background
    this.backgroundGraphics.fillStyle(backgroundColor, 1);
    this.backgroundGraphics.fillRect(-padding, -padding, width, height);

    // Border
    this.backgroundGraphics.lineStyle(borderWidth, borderColor, 1);
    this.backgroundGraphics.strokeRect(-padding, -padding, width, height);
  }

  /**
   * Update tooltip position (called on pointermove)
   * @private
   * @param {number} pointerX - Cursor X position
   * @param {number} pointerY - Cursor Y position
   */
  updatePosition(pointerX, pointerY) {
    const { offsetX, offsetY } = this.options;
    const { width: gameWidth, height: gameHeight } = this.scene.cameras.main;

    let x = pointerX + offsetX;
    let y = pointerY + offsetY;

    // Get tooltip bounds
    const bounds = this.getBounds();
    const tooltipWidth = bounds.width;
    const tooltipHeight = bounds.height;

    // Clamp to screen
    if (x + tooltipWidth > gameWidth) {
      x = pointerX - offsetX - tooltipWidth;
    }
    if (y + tooltipHeight > gameHeight) {
      y = pointerY - offsetY - tooltipHeight;
    }

    this.setPosition(x, y);
  }

  /**
   * Show tooltip with fade in animation
   * @param {number} pointerX - Initial cursor X (optional)
   * @param {number} pointerY - Initial cursor Y (optional)
   * @returns {Tooltip} This for chaining
   */
  show(pointerX, pointerY) {
    if (this.isVisible) {
      return this;
    }

    this.isVisible = true;
    this.setVisible(true);
    this.updateBackground();

    if (pointerX !== undefined && pointerY !== undefined) {
      this.updatePosition(pointerX, pointerY);
    }

    // Fade in
    if (this.fadeInTween) {
      this.fadeInTween.stop();
    }

    this.fadeInTween = this.scene.tweens.add({
      targets: this,
      alpha: 1,
      duration: this.options.fadeInDuration,
      ease: 'Linear'
    });

    return this;
  }

  /**
   * Hide tooltip with fade out animation
   * @returns {Tooltip} This for chaining
   */
  hide() {
    if (!this.isVisible) {
      return this;
    }

    // Fade out
    if (this.fadeOutTween) {
      this.fadeOutTween.stop();
    }

    this.fadeOutTween = this.scene.tweens.add({
      targets: this,
      alpha: 0,
      duration: this.options.fadeOutDuration,
      ease: 'Linear',
      onComplete: () => {
        this.isVisible = false;
        this.setVisible(false);
      }
    });

    return this;
  }

  /**
   * Check if tooltip is visible
   * @returns {boolean} True if visible
   */
  getIsVisible() {
    return this.isVisible;
  }

  /**
   * Set tooltip text
   * @param {string} text - New tooltip text
   * @returns {Tooltip} This for chaining
   */
  setText(text) {
    this.currentText = text;
    this.textObject.setText(text);
    this.updateBackground();
    return this;
  }

  /**
   * Get tooltip text
   * @returns {string} Current tooltip text
   */
  getText() {
    return this.currentText;
  }

  /**
   * Update background color
   * @param {number} color - New background color
   * @returns {Tooltip} This for chaining
   */
  setBackgroundColor(color) {
    this.options.backgroundColor = color;
    this.updateBackground();
    return this;
  }

  /**
   * Update border color
   * @param {number} color - New border color
   * @returns {Tooltip} This for chaining
   */
  setBorderColor(color) {
    this.options.borderColor = color;
    this.updateBackground();
    return this;
  }

  /**
   * Update text color
   * @param {number} color - New text color
   * @returns {Tooltip} This for chaining
   */
  setTextColor(color) {
    this.textObject.setColor(`#${color.toString(16).padStart(6, '0')}`);
    return this;
  }

  /**
   * Clean up on destroy
   */
  preDestroy() {
    if (this.fadeInTween) {
      this.fadeInTween.stop();
    }
    if (this.fadeOutTween) {
      this.fadeOutTween.stop();
    }
    this.backgroundGraphics?.destroy();
    this.textObject?.destroy();
    super.preDestroy();
  }
}

// Usage Example:
/*
const tooltip = new Tooltip(scene, {
  text: 'Click to attack\nCosts 10 Mana',
  padding: 12,
  backgroundColor: COLORS.UI_DARK,
  borderColor: COLORS.UI_ACCENT,
  fadeInDuration: 200,
  fadeOutDuration: 100
});

// Show on hover
button.on('pointerover', (pointer) => {
  tooltip.show(pointer.x, pointer.y);
});

// Hide on out
button.on('pointerout', () => {
  tooltip.hide();
});

// Update text dynamically
tooltip.setText('New tooltip text');

// Chain methods
tooltip
  .setBackgroundColor(COLORS.HEALTH)
  .setBorderColor(COLORS.TEXT_PRIMARY)
  .setTextColor(COLORS.TEXT_PRIMARY);
*/
