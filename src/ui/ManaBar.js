/**
 * Animated Mana Bar Component
 * Shows current/max mana with blue gradient
 * Similar to HealthBar but uses blue colors
 */

import * as Phaser from 'phaser';
import { COLORS } from '../utils/PlaceholderAssets.js';
import { TEXT_STYLES } from './TextStyles.js';

export class ManaBar extends Phaser.GameObjects.Container {
  /**
   * Create a new ManaBar
   * @param {Phaser.Scene} scene - The scene that owns this mana bar
   * @param {number} x - X position
   * @param {number} y - Y position
   * @param {object} options - Configuration options
   * @param {number} options.width - Bar width (default: 150)
   * @param {number} options.height - Bar height (default: 20)
   * @param {number} options.maxValue - Maximum mana value (default: 100)
   * @param {number} options.currentValue - Current mana value (default: max)
   * @param {boolean} options.showLabel - Show text label with values (default: false)
   * @param {number} options.backgroundColor - Background color (default: UI_DARK)
   * @param {number} options.borderColor - Border color (default: UI_LIGHT)
   * @param {number} options.borderWidth - Border width (default: 1)
   * @param {number} options.animationDuration - Animation duration in ms (default: 300)
   * @param {number} options.barColor - Mana bar color (default: MANA)
   */
  constructor(scene, x, y, options = {}) {
    super(scene, x, y);
    scene.add.existing(this);

    // Store configuration
    this.options = {
      width: options.width || 150,
      height: options.height || 20,
      maxValue: options.maxValue || 100,
      currentValue: Math.min(options.currentValue || 100, options.maxValue || 100),
      showLabel: options.showLabel || false,
      backgroundColor: options.backgroundColor ?? COLORS.UI_DARK,
      borderColor: options.borderColor ?? COLORS.UI_LIGHT,
      borderWidth: options.borderWidth || 1,
      animationDuration: options.animationDuration || 300,
      barColor: options.barColor ?? COLORS.MANA
    };

    // Internal state
    this.displayedValue = this.options.currentValue;
    this.valueTween = null;

    // Create graphics for background
    this.backgroundGraphics = scene.make.graphics({ x: 0, y: 0, add: false });
    this.drawBackground();
    this.add(this.backgroundGraphics);

    // Create graphics for mana bar
    this.barGraphics = scene.make.graphics({ x: 0, y: 0, add: false });
    this.drawBar();
    this.add(this.barGraphics);

    // Optional label text
    if (this.options.showLabel) {
      this.label = scene.add.text(0, 0, this.getLabel(), TEXT_STYLES.SMALL);
      this.label.setOrigin(0.5, 0.5);
      this.add(this.label);
    }
  }

  /**
   * Draw background rectangle
   * @private
   */
  drawBackground() {
    this.backgroundGraphics.clear();
    const { width, height, backgroundColor, borderColor, borderWidth } = this.options;

    // Background fill
    this.backgroundGraphics.fillStyle(backgroundColor, 1);
    this.backgroundGraphics.fillRect(-width / 2, -height / 2, width, height);

    // Border
    this.backgroundGraphics.lineStyle(borderWidth, borderColor, 1);
    this.backgroundGraphics.strokeRect(-width / 2, -height / 2, width, height);
  }

  /**
   * Draw mana bar with gradient effect
   * @private
   */
  drawBar() {
    this.barGraphics.clear();
    const { width, height, barColor } = this.options;
    const percentage = this.displayedValue / this.options.maxValue;
    const barWidth = (width - 4) * percentage; // Account for border

    // Draw mana bar (blue)
    this.barGraphics.fillStyle(barColor, 1);
    this.barGraphics.fillRect(-width / 2 + 2, -height / 2 + 2, barWidth, height - 4);

    // Optional: Add a subtle glow effect at the edge
    const glowColor = this.getGlowColor();
    this.barGraphics.fillStyle(glowColor, 0.4);
    if (barWidth > 0) {
      this.barGraphics.fillRect(-width / 2 + 2 + barWidth - 3, -height / 2 + 2, 3, height - 4);
    }
  }

  /**
   * Get glow color (lighter blue)
   * @private
   * @returns {number} Color as hex integer
   */
  getGlowColor() {
    // Create a lighter version of the mana color
    return 0x6666ff; // Lighter blue
  }

  /**
   * Get label text
   * @private
   * @returns {string} Label text showing current/max
   */
  getLabel() {
    return `${Math.ceil(this.displayedValue)}/${this.options.maxValue}`;
  }

  /**
   * Update mana value with animation
   * @param {number} newValue - New mana value
   * @param {boolean} animate - Whether to animate the change (default: true)
   * @returns {ManaBar} This for chaining
   */
  setValue(newValue, animate = true) {
    const clampedValue = Math.max(0, Math.min(newValue, this.options.maxValue));

    if (animate && this.options.animationDuration > 0) {
      // Kill any existing tween
      if (this.valueTween) {
        this.valueTween.stop();
      }

      // Create new tween
      this.valueTween = this.scene.tweens.addCounter({
        from: this.displayedValue,
        to: clampedValue,
        duration: this.options.animationDuration,
        ease: 'Linear',
        onUpdate: (tween) => {
          this.displayedValue = tween.getValue();
          this.drawBar();
          if (this.label) {
            this.label.setText(this.getLabel());
          }
        }
      });
    } else {
      this.displayedValue = clampedValue;
      this.drawBar();
      if (this.label) {
        this.label.setText(this.getLabel());
      }
    }

    this.options.currentValue = clampedValue;
    return this;
  }

  /**
   * Set maximum mana value
   * @param {number} maxValue - New max value
   * @returns {ManaBar} This for chaining
   */
  setMaxValue(maxValue) {
    this.options.maxValue = maxValue;
    // Clamp current value
    this.options.currentValue = Math.min(this.options.currentValue, maxValue);
    this.displayedValue = Math.min(this.displayedValue, maxValue);
    this.drawBar();
    if (this.label) {
      this.label.setText(this.getLabel());
    }
    return this;
  }

  /**
   * Get current mana percentage
   * @returns {number} Percentage from 0 to 1
   */
  getPercentage() {
    return this.displayedValue / this.options.maxValue;
  }

  /**
   * Get current displayed value
   * @returns {number} Current mana value
   */
  getCurrentValue() {
    return this.options.currentValue;
  }

  /**
   * Check if mana is low (below 25%)
   * @returns {boolean} True if mana is low
   */
  isLow() {
    return this.getPercentage() < 0.25;
  }

  /**
   * Check if mana is empty
   * @returns {boolean} True if mana is 0
   */
  isEmpty() {
    return this.displayedValue === 0;
  }

  /**
   * Check if enough mana for a cost
   * @param {number} cost - Mana cost to check
   * @returns {boolean} True if current mana >= cost
   */
  hasEnough(cost) {
    return this.displayedValue >= cost;
  }

  /**
   * Toggle label visibility
   * @param {boolean} show - Whether to show label
   * @returns {ManaBar} This for chaining
   */
  setShowLabel(show) {
    this.options.showLabel = show;
    if (this.label) {
      this.label.setVisible(show);
    }
    return this;
  }

  /**
   * Update bar color
   * @param {number} color - New mana bar color
   * @returns {ManaBar} This for chaining
   */
  setBarColor(color) {
    this.options.barColor = color;
    this.drawBar();
    return this;
  }

  /**
   * Update dimensions
   * @param {number} width - New width
   * @param {number} height - New height
   * @returns {ManaBar} This for chaining
   */
  setDimensions(width, height) {
    this.options.width = width;
    this.options.height = height;
    this.drawBackground();
    this.drawBar();
    return this;
  }

  /**
   * Clean up on destroy
   */
  preDestroy() {
    if (this.valueTween) {
      this.valueTween.stop();
    }
    this.backgroundGraphics?.destroy();
    this.barGraphics?.destroy();
    this.label?.destroy();
    super.preDestroy();
  }
}

// Usage Example:
/*
const manaBar = new ManaBar(scene, 400, 140, {
  width: 150,
  height: 20,
  maxValue: 50,
  currentValue: 40,
  showLabel: true,
  animationDuration: 300
});

// Update mana
manaBar.setValue(25); // Animate to 25 mana
manaBar.setValue(50, false); // Set to 50 without animation

// Check mana status
console.log(manaBar.hasEnough(30)); // true if current >= 30
console.log(manaBar.isLow()); // true if < 25%
console.log(manaBar.isEmpty()); // true if 0

// Chain methods
manaBar
  .setValue(35)
  .setShowLabel(true)
  .setDimensions(200, 25);
*/
