/**
 * Reusable Button Component
 * Extends Phaser.GameObjects.Container for composability
 * Supports text, callbacks, hover states, and click feedback
 */

import * as Phaser from 'phaser';
import { COLORS } from '../utils/PlaceholderAssets.js';
import { TEXT_STYLES, createTextStyle } from './TextStyles.js';

export class Button extends Phaser.GameObjects.Container {
  /**
   * Create a new Button
   * @param {Phaser.Scene} scene - The scene that owns this button
   * @param {number} x - X position
   * @param {number} y - Y position
   * @param {object} options - Configuration options
   * @param {string} options.text - Button text
   * @param {number} options.width - Button width (default: 120)
   * @param {number} options.height - Button height (default: 40)
   * @param {number} options.backgroundColor - Button background color (default: UI_ACCENT)
   * @param {number} options.textColor - Text color (default: TEXT_PRIMARY)
   * @param {string} options.fontSize - Font size (default: "18px")
   * @param {function} options.onClick - Callback when button is clicked
   * @param {object} options.textStyle - Custom text style override
   * @param {number} options.borderColor - Border color (default: TEXT_PRIMARY)
   * @param {number} options.borderWidth - Border width in pixels (default: 2)
   * @param {number} options.hoverScale - Scale on hover (default: 1.05)
   * @param {number} options.hoverAlpha - Alpha on hover (default: 0.9)
   */
  constructor(scene, x, y, options = {}) {
    super(scene, x, y);
    scene.add.existing(this);

    // Store options
    this.options = {
      text: options.text || 'Button',
      width: options.width || 120,
      height: options.height || 40,
      backgroundColor: options.backgroundColor ?? COLORS.UI_ACCENT,
      textColor: options.textColor ?? COLORS.TEXT_PRIMARY,
      fontSize: options.fontSize || '18px',
      onClick: options.onClick || (() => {}),
      borderColor: options.borderColor ?? COLORS.TEXT_PRIMARY,
      borderWidth: options.borderWidth || 2,
      hoverScale: options.hoverScale || 1.05,
      hoverAlpha: options.hoverAlpha || 0.9,
      textStyle: options.textStyle || null
    };

    // State
    this.isHovered = false;
    this.isPressed = false;

    // Create background
    this.background = scene.make.graphics({ x: 0, y: 0, add: false });
    this.drawBackground();
    this.add(this.background);

    // Create text
    const textStyle = this.options.textStyle || createTextStyle(TEXT_STYLES.BUTTON, {
      fontSize: this.options.fontSize,
      color: `#${this.options.textColor.toString(16).padStart(6, '0')}`
    });

    this.textObject = scene.add.text(0, 0, this.options.text, textStyle);
    this.textObject.setOrigin(0.5, 0.5);
    this.add(this.textObject);

    // Make interactive
    this.setInteractive(
      new Phaser.Geom.Rectangle(-this.options.width / 2, -this.options.height / 2, this.options.width, this.options.height),
      Phaser.Geom.Rectangle.Contains
    );

    // Set hand cursor on hover
    this.on('pointerover', () => this.handleHoverIn());
    this.on('pointerout', () => this.handleHoverOut());
    this.on('pointerdown', () => this.handlePress());
    this.on('pointerup', () => this.handleRelease());
  }

  /**
   * Draw the button background
   * @private
   */
  drawBackground() {
    this.background.clear();
    const { width, height, backgroundColor, borderColor, borderWidth } = this.options;

    // Fill background
    this.background.fillStyle(backgroundColor, 1);
    this.background.fillRect(-width / 2, -height / 2, width, height);

    // Draw border
    this.background.lineStyle(borderWidth, borderColor, 1);
    this.background.strokeRect(-width / 2, -height / 2, width, height);
  }

  /**
   * Handle pointer over event
   * @private
   */
  handleHoverIn() {
    this.isHovered = true;
    this.setScale(this.options.hoverScale);
    this.setAlpha(this.options.hoverAlpha);
  }

  /**
   * Handle pointer out event
   * @private
   */
  handleHoverOut() {
    this.isHovered = false;
    this.setScale(1);
    this.setAlpha(1);
  }

  /**
   * Handle pointer down event
   * @private
   */
  handlePress() {
    this.isPressed = true;
    this.setScale(this.options.hoverScale * 0.95); // Slightly smaller on press
  }

  /**
   * Handle pointer up event
   * @private
   */
  handleRelease() {
    this.isPressed = false;
    if (this.isHovered) {
      this.setScale(this.options.hoverScale);
      this.options.onClick();
    } else {
      this.setScale(1);
    }
  }

  /**
   * Update button text
   * @param {string} text - New text
   * @returns {Button} This for chaining
   */
  setText(text) {
    this.textObject.setText(text);
    this.options.text = text;
    return this;
  }

  /**
   * Update button color
   * @param {number} color - New background color
   * @returns {Button} This for chaining
   */
  setBackgroundColor(color) {
    this.options.backgroundColor = color;
    this.drawBackground();
    return this;
  }

  /**
   * Update text color
   * @param {number} color - New text color
   * @returns {Button} This for chaining
   */
  setTextColor(color) {
    this.options.textColor = color;
    this.textObject.setColor(`#${color.toString(16).padStart(6, '0')}`);
    return this;
  }

  /**
   * Set click callback
   * @param {function} callback - Function to call on click
   * @returns {Button} This for chaining
   */
  setOnClick(callback) {
    this.options.onClick = callback;
    return this;
  }

  /**
   * Enable/disable button
   * @param {boolean} enabled - Whether button is enabled
   * @returns {Button} This for chaining
   */
  setEnabled(enabled) {
    this.setInteractive();
    this.textObject.setAlpha(enabled ? 1 : 0.5);
    if (!enabled) {
      this.disableInteractive();
    }
    return this;
  }

  /**
   * Clean up on destroy
   */
  preDestroy() {
    this.background?.destroy();
    this.textObject?.destroy();
    super.preDestroy();
  }
}

// Usage Example:
/*
const button = new Button(scene, 400, 300, {
  text: 'Attack',
  width: 120,
  height: 40,
  backgroundColor: COLORS.UI_ACCENT,
  textColor: COLORS.TEXT_PRIMARY,
  fontSize: '20px',
  onClick: () => {
    console.log('Button clicked!');
    // Trigger attack logic
  }
});

// Chain methods
button
  .setText('New Text')
  .setBackgroundColor(COLORS.HEALTH)
  .setOnClick(() => console.log('New callback'));
*/
