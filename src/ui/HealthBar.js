/**
 * Animated Health Bar Component
 * Shows current/max health with color gradient (green → yellow → red)
 * Includes smooth transitions and optional label
 */

import * as Phaser from 'phaser';
import { COLORS } from '../utils/PlaceholderAssets.js';
import { TEXT_STYLES } from './TextStyles.js';

export class HealthBar extends Phaser.GameObjects.Container {
  /**
   * Create a new HealthBar
   * @param {Phaser.Scene} scene - The scene that owns this health bar
   * @param {number} x - X position
   * @param {number} y - Y position
   * @param {object} options - Configuration options
   * @param {number} options.width - Bar width (default: 150)
   * @param {number} options.height - Bar height (default: 20)
   * @param {number} options.maxValue - Maximum health value (default: 100)
   * @param {number} options.currentValue - Current health value (default: max)
   * @param {boolean} options.showLabel - Show text label with values (default: false)
   * @param {number} options.backgroundColor - Background color (default: UI_DARK)
   * @param {number} options.borderColor - Border color (default: UI_LIGHT)
   * @param {number} options.borderWidth - Border width (default: 1)
   * @param {number} options.animationDuration - Animation duration in ms (default: 300)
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
      animationDuration: options.animationDuration || 300
    };

    // Internal state
    this.displayedValue = this.options.currentValue;
    this.tweens = [];

    // Create graphics for background
    this.backgroundGraphics = scene.make.graphics({ x: 0, y: 0, add: false });
    this.drawBackground();
    this.add(this.backgroundGraphics);

    // Create graphics for health bar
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
   * Draw health bar
   * @private
   */
  drawBar() {
    this.barGraphics.clear();
    const { width, height } = this.options;
    const percentage = this.displayedValue / this.options.maxValue;
    const barWidth = (width - 4) * percentage; // Account for border

    // Get color based on health percentage
    const barColor = this.getHealthColor(percentage);

    // Draw bar
    this.barGraphics.fillStyle(barColor, 1);
    this.barGraphics.fillRect(-width / 2 + 2, -height / 2 + 2, barWidth, height - 4);
  }

  /**
   * Get color based on health percentage
   * Green (100%) -> Yellow (50%) -> Red (0%)
   * @private
   * @param {number} percentage - Health percentage (0-1)
   * @returns {number} Color as hex integer
   */
  getHealthColor(percentage) {
    if (percentage > 0.5) {
      // Green to Yellow (100% to 50%)
      const ratio = (percentage - 0.5) / 0.5; // 0 to 1
      const r = Math.round(255 * (1 - ratio)); // 0 to 255
      const g = 255;
      const b = 0;
      return (r << 16) | (g << 8) | b;
    } else {
      // Yellow to Red (50% to 0%)
      const ratio = percentage / 0.5; // 0 to 1
      const r = 255;
      const g = Math.round(255 * ratio); // 255 to 0
      const b = 0;
      return (r << 16) | (g << 8) | b;
    }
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
   * Update health value with animation
   * @param {number} newValue - New health value
   * @param {boolean} animate - Whether to animate the change (default: true)
   * @returns {HealthBar} This for chaining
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
   * Set maximum value
   * @param {number} maxValue - New max value
   * @returns {HealthBar} This for chaining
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
   * Get current health percentage
   * @returns {number} Percentage from 0 to 1
   */
  getPercentage() {
    return this.displayedValue / this.options.maxValue;
  }

  /**
   * Get current displayed value
   * @returns {number} Current health value
   */
  getCurrentValue() {
    return this.options.currentValue;
  }

  /**
   * Check if health is critical (below 25%)
   * @returns {boolean} True if health is critical
   */
  isCritical() {
    return this.getPercentage() < 0.25;
  }

  /**
   * Toggle label visibility
   * @param {boolean} show - Whether to show label
   * @returns {HealthBar} This for chaining
   */
  setShowLabel(show) {
    this.options.showLabel = show;
    if (this.label) {
      this.label.setVisible(show);
    }
    return this;
  }

  /**
   * Update dimensions
   * @param {number} width - New width
   * @param {number} height - New height
   * @returns {HealthBar} This for chaining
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
const healthBar = new HealthBar(scene, 400, 100, {
  width: 150,
  height: 20,
  maxValue: 100,
  currentValue: 75,
  showLabel: true,
  animationDuration: 300
});

// Update health
healthBar.setValue(50); // Animate to 50 HP
healthBar.setValue(100, false); // Set to 100 without animation

// Check status
console.log(healthBar.getPercentage()); // 1.0
console.log(healthBar.isCritical()); // false

// Chain methods
healthBar
  .setValue(25)
  .setShowLabel(true)
  .setDimensions(200, 25);
*/
