/**
 * Centralized Text Styling System
 * Consistent typography for all UI components
 * Imports COLORS from PlaceholderAssets
 */

import { COLORS } from '../utils/PlaceholderAssets.js';

export const TEXT_STYLES = {
  /**
   * Title style - Large, bold, primary text color
   * Used for scene titles and main headings
   */
  TITLE: {
    fontSize: '36px',
    fontFamily: 'Arial, sans-serif',
    color: `#${COLORS.TEXT_PRIMARY.toString(16).padStart(6, '0')}`,
    fontStyle: 'bold'
  },

  /**
   * Heading style - Medium, bold
   * Used for panel titles and section headers
   */
  HEADING: {
    fontSize: '24px',
    fontFamily: 'Arial, sans-serif',
    color: `#${COLORS.TEXT_PRIMARY.toString(16).padStart(6, '0')}`,
    fontStyle: 'bold'
  },

  /**
   * Body style - Regular font size, primary text color
   * Used for main content and descriptions
   */
  BODY: {
    fontSize: '16px',
    fontFamily: 'Arial, sans-serif',
    color: `#${COLORS.TEXT_PRIMARY.toString(16).padStart(6, '0')}`
  },

  /**
   * Small style - Smaller font, secondary text color
   * Used for stats, labels, and minor text
   */
  SMALL: {
    fontSize: '12px',
    fontFamily: 'Arial, sans-serif',
    color: `#${COLORS.TEXT_SECONDARY.toString(16).padStart(6, '0')}`
  },

  /**
   * Button style - Medium font, bold, for interactive elements
   */
  BUTTON: {
    fontSize: '18px',
    fontFamily: 'Arial, sans-serif',
    color: `#${COLORS.TEXT_PRIMARY.toString(16).padStart(6, '0')}`,
    fontStyle: 'bold'
  },

  /**
   * Label style - Small, secondary color, for stat labels
   */
  LABEL: {
    fontSize: '14px',
    fontFamily: 'Arial, sans-serif',
    color: `#${COLORS.TEXT_SECONDARY.toString(16).padStart(6, '0')}`
  },

  /**
   * Disabled style - Reduced contrast for disabled elements
   */
  DISABLED: {
    fontSize: '16px',
    fontFamily: 'Arial, sans-serif',
    color: `#${COLORS.TEXT_DISABLED.toString(16).padStart(6, '0')}`
  }
};

/**
 * Helper function to get color hex string from integer
 * @param {number} colorInt - Color as integer (e.g., 0xffffff)
 * @returns {string} Hex color string (e.g., "#ffffff")
 */
export function colorIntToHex(colorInt) {
  return `#${colorInt.toString(16).padStart(6, '0')}`;
}

/**
 * Helper function to create custom text style
 * Useful for one-off variations
 * @param {object} baseStyle - Base style object from TEXT_STYLES
 * @param {object} overrides - Properties to override
 * @returns {object} New style object
 */
export function createTextStyle(baseStyle = TEXT_STYLES.BODY, overrides = {}) {
  return {
    ...baseStyle,
    ...overrides
  };
}
