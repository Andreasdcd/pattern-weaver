/**
 * UI Framework Showcase Scene
 * Demonstrates all reusable UI components in action
 * Test scene to verify component functionality
 */

import * as Phaser from 'phaser';
import { Button, Panel, HealthBar, ManaBar, Tooltip, InventoryGrid, TEXT_STYLES } from '../ui/index.js';
import { COLORS, createPlaceholderCharacter } from '../utils/PlaceholderAssets.js';
import { SCENE_KEYS } from './SceneManager.js';

class UIShowcaseScene extends Phaser.Scene {
  constructor() {
    super({ key: 'UIShowcase' });
  }

  create() {
    const { width, height } = this.cameras.main;

    // Background
    this.add.rectangle(width / 2, height / 2, width, height, COLORS.UI_DARK);

    // Title
    this.add.text(width / 2, 30, 'UI Framework Showcase', {
      ...TEXT_STYLES.TITLE
    }).setOrigin(0.5, 0);

    // Left panel - Buttons
    this.createButtonPanel(100, 120);

    // Center panel - Health & Mana
    this.createStatsPanel(width / 2, 120);

    // Right panel - Inventory Grid
    this.createInventoryPanel(width - 100, 120);

    // Bottom panel - Tooltips
    this.createTooltipPanel(width / 2, height - 100);

    // Back button
    const backButton = new Button(this, 50, height - 30, {
      text: 'Back to Hub',
      width: 120,
      height: 35,
      backgroundColor: COLORS.UI_MID,
      borderColor: COLORS.TEXT_SECONDARY,
      onClick: () => {
        console.log('Back button clicked');
        // Would transition back to Hub scene
      }
    });
  }

  /**
   * Create button demonstration panel
   * @private
   */
  createButtonPanel(x, y) {
    const panel = new Panel(this, x, y, {
      width: 200,
      height: 200,
      backgroundColor: COLORS.UI_MID,
      borderColor: COLORS.UI_ACCENT
    });

    // Title
    const title = this.add.text(-80, -80, 'Buttons', TEXT_STYLES.HEADING);
    panel.addChild(title);

    // Normal button
    const btn1 = new Button(this, -50, -20, {
      text: 'Normal',
      width: 100,
      height: 35,
      backgroundColor: COLORS.UI_ACCENT,
      onClick: () => console.log('Normal button clicked')
    });
    panel.addChild(btn1);

    // Success button
    const btn2 = new Button(this, 50, -20, {
      text: 'Success',
      width: 100,
      height: 35,
      backgroundColor: COLORS.ENEMY_SLIME,
      onClick: () => console.log('Success button clicked')
    });
    panel.addChild(btn2);

    // Danger button
    const btn3 = new Button(this, -50, 40, {
      text: 'Danger',
      width: 100,
      height: 35,
      backgroundColor: COLORS.HEALTH,
      onClick: () => console.log('Danger button clicked')
    });
    panel.addChild(btn3);

    // Disabled button
    const btn4 = new Button(this, 50, 40, {
      text: 'Disabled',
      width: 100,
      height: 35,
      backgroundColor: COLORS.TEXT_DISABLED,
      onClick: () => {}
    });
    btn4.setEnabled(false);
    panel.addChild(btn4);
  }

  /**
   * Create health and mana bar demonstration panel
   * @private
   */
  createStatsPanel(x, y) {
    const panel = new Panel(this, x, y, {
      width: 250,
      height: 200,
      backgroundColor: COLORS.UI_MID,
      borderColor: COLORS.UI_ACCENT
    });

    // Title
    const title = this.add.text(-100, -80, 'Character Stats', TEXT_STYLES.HEADING);
    panel.addChild(title);

    // Health label
    const healthLabel = this.add.text(-100, -30, 'Health:', TEXT_STYLES.LABEL);
    panel.addChild(healthLabel);

    // Health bar
    const healthBar = new HealthBar(this, 0, -10, {
      width: 150,
      height: 20,
      maxValue: 100,
      currentValue: 75,
      showLabel: true
    });
    panel.addChild(healthBar);

    // Mana label
    const manaLabel = this.add.text(-100, 30, 'Mana:', TEXT_STYLES.LABEL);
    panel.addChild(manaLabel);

    // Mana bar
    const manaBar = new ManaBar(this, 0, 50, {
      width: 150,
      height: 20,
      maxValue: 50,
      currentValue: 35,
      showLabel: true
    });
    panel.addChild(manaBar);

    // Animation buttons
    const damageBtn = new Button(this, -80, 80, {
      text: 'Take DMG',
      width: 80,
      height: 25,
      fontSize: '12px',
      backgroundColor: COLORS.HEALTH,
      onClick: () => {
        const newHealth = Math.max(0, healthBar.getCurrentValue() - 15);
        healthBar.setValue(newHealth);
      }
    });
    panel.addChild(damageBtn);

    const healBtn = new Button(this, 80, 80, {
      text: 'Heal',
      width: 80,
      height: 25,
      fontSize: '12px',
      backgroundColor: COLORS.ENEMY_SLIME,
      onClick: () => {
        const newHealth = Math.min(100, healthBar.getCurrentValue() + 15);
        healthBar.setValue(newHealth);
      }
    });
    panel.addChild(healBtn);
  }

  /**
   * Create inventory grid demonstration panel
   * @private
   */
  createInventoryPanel(x, y) {
    const panel = new Panel(this, x, y, {
      width: 200,
      height: 240,
      backgroundColor: COLORS.UI_MID,
      borderColor: COLORS.UI_ACCENT
    });

    // Title
    const title = this.add.text(-80, -100, 'Inventory', TEXT_STYLES.HEADING);
    panel.addChild(title);

    // Grid
    const grid = new InventoryGrid(this, 0, -20, {
      rows: 3,
      columns: 3,
      slotWidth: 40,
      slotHeight: 40,
      slotGap: 4,
      slotBackgroundColor: COLORS.UI_DARK,
      slotBorderColor: COLORS.UI_LIGHT,
      highlightColor: COLORS.UI_ACCENT
    });
    panel.addChild(grid);

    // Add sample items
    const items = [
      { id: 'sword', name: 'Iron Sword', color: COLORS.HEALTH },
      { id: 'shield', name: 'Steel Shield', color: COLORS.MANA },
      { id: 'potion', name: 'Health Potion', color: COLORS.ENEMY_SLIME }
    ];

    items.forEach((item, i) => {
      const itemGraphic = this.add.rectangle(0, 0, 25, 25, item.color);
      grid.setItem(i, item, itemGraphic);
    });

    // Click handler
    grid.onAnySlotClick((item, index) => {
      if (item) {
        console.log(`Selected: ${item.name}`);
      }
    });

    // Stats label
    const statsText = this.add.text(-80, 70, `Items: ${grid.getOccupiedSlots()}/9`, TEXT_STYLES.SMALL);
    panel.addChild(statsText);
  }

  /**
   * Create tooltip demonstration panel
   * @private
   */
  createTooltipPanel(x, y) {
    const panel = new Panel(this, x, y, {
      width: 400,
      height: 80,
      backgroundColor: COLORS.UI_MID,
      borderColor: COLORS.UI_ACCENT
    });

    // Title
    const title = this.add.text(-180, -20, 'Tooltips', TEXT_STYLES.LABEL);
    panel.addChild(title);

    // Create tooltip
    const tooltip = new Tooltip(this, {
      text: 'Hover for more info!',
      padding: 10,
      backgroundColor: COLORS.UI_DARK,
      borderColor: COLORS.UI_ACCENT,
      fadeInDuration: 200
    });

    // Demo button with tooltip
    const demoBtn = new Button(this, 0, 10, {
      text: 'Hover Me',
      width: 120,
      height: 35,
      backgroundColor: COLORS.UI_ACCENT,
      onClick: () => console.log('Demo button clicked')
    });
    panel.addChild(demoBtn);

    // Tooltip events
    demoBtn.on('pointerover', (pointer) => {
      tooltip.show(pointer.x, pointer.y);
    });

    demoBtn.on('pointerout', () => {
      tooltip.hide();
    });
  }
}

export default UIShowcaseScene;

/*
 * USAGE EXAMPLES
 * ==============
 *
 * To add this scene to your game:
 *
 * 1. Import in your config:
 *    import UIShowcaseScene from './scenes/UIShowcaseScene.js';
 *
 * 2. Add to scenes array:
 *    scenes: [HubScene, CombatScene, InventoryScene, UIShowcaseScene]
 *
 * 3. Start the scene:
 *    scene.start('UIShowcase');
 *
 * QUICK COMPONENT REFERENCE
 * =========================
 *
 * Button:
 *   new Button(scene, x, y, { text, width, height, onClick, ... })
 *
 * Panel:
 *   new Panel(scene, x, y, { width, height, backgroundColor, ... })
 *   panel.addChild(element)
 *
 * HealthBar:
 *   new HealthBar(scene, x, y, { width, height, maxValue, currentValue, ... })
 *   healthBar.setValue(newValue)
 *
 * ManaBar:
 *   new ManaBar(scene, x, y, { width, height, maxValue, currentValue, ... })
 *   manaBar.setValue(newValue)
 *
 * Tooltip:
 *   new Tooltip(scene, { text, backgroundColor, ... })
 *   tooltip.show(x, y)
 *   tooltip.hide()
 *
 * InventoryGrid:
 *   new InventoryGrid(scene, x, y, { rows, columns, slotWidth, ... })
 *   grid.setItem(index, item, display)
 *   grid.onAnySlotClick((item, index) => { ... })
 */
