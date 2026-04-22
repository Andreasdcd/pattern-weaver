/**
 * UI Component Integration Tests
 * Quick verification that all components import and instantiate correctly
 * Run this in a Phaser scene to verify component functionality
 *
 * USAGE:
 * In any scene's create() method, add:
 * testUIComponents(this);
 */

import { Button, Panel, HealthBar, ManaBar, Tooltip, InventoryGrid, TEXT_STYLES } from './index.js';
import { COLORS } from '../utils/PlaceholderAssets.js';

/**
 * Test all UI components
 * @param {Phaser.Scene} scene - Scene to test in
 * @returns {object} Test results
 */
export function testUIComponents(scene) {
  const results = {
    passed: 0,
    failed: 0,
    tests: []
  };

  // Test 1: Button creation and methods
  try {
    const btn = new Button(scene, 100, 100, {
      text: 'Test',
      width: 120,
      height: 40,
      backgroundColor: COLORS.UI_ACCENT,
      onClick: () => console.log('Test')
    });

    // Test methods
    btn.setText('Updated');
    btn.setBackgroundColor(COLORS.HEALTH);
    btn.setTextColor(COLORS.TEXT_PRIMARY);
    btn.setOnClick(() => {});
    btn.setEnabled(false);
    btn.setEnabled(true);

    results.tests.push({ component: 'Button', status: 'PASS' });
    results.passed++;
  } catch (e) {
    results.tests.push({ component: 'Button', status: 'FAIL', error: e.message });
    results.failed++;
  }

  // Test 2: Panel creation and methods
  try {
    const panel = new Panel(scene, 200, 100, {
      width: 300,
      height: 200,
      backgroundColor: COLORS.UI_MID,
      borderColor: COLORS.UI_ACCENT
    });

    // Test methods
    const child = scene.add.text(0, 0, 'Test', TEXT_STYLES.BODY);
    panel.addChild(child);
    panel.removeChild(child);
    panel.clearChildren();
    panel.setDimensions(400, 250);
    panel.setBackgroundColor(COLORS.UI_DARK);
    panel.setBorderColor(COLORS.HEALTH);
    panel.setBorderWidth(3);
    panel.getDimensions();
    panel.getContent();

    results.tests.push({ component: 'Panel', status: 'PASS' });
    results.passed++;
  } catch (e) {
    results.tests.push({ component: 'Panel', status: 'FAIL', error: e.message });
    results.failed++;
  }

  // Test 3: HealthBar creation and methods
  try {
    const hb = new HealthBar(scene, 300, 100, {
      width: 150,
      height: 20,
      maxValue: 100,
      currentValue: 75,
      showLabel: true
    });

    // Test methods
    hb.setValue(50, true);
    hb.setValue(100, false);
    hb.setMaxValue(120);
    hb.getPercentage();
    hb.getCurrentValue();
    hb.isCritical();
    hb.setShowLabel(false);
    hb.setDimensions(200, 25);

    results.tests.push({ component: 'HealthBar', status: 'PASS' });
    results.passed++;
  } catch (e) {
    results.tests.push({ component: 'HealthBar', status: 'FAIL', error: e.message });
    results.failed++;
  }

  // Test 4: ManaBar creation and methods
  try {
    const mb = new ManaBar(scene, 400, 100, {
      width: 150,
      height: 20,
      maxValue: 50,
      currentValue: 40,
      showLabel: true
    });

    // Test methods
    mb.setValue(25, true);
    mb.setValue(50, false);
    mb.setMaxValue(60);
    mb.getPercentage();
    mb.getCurrentValue();
    mb.hasEnough(30);
    mb.isLow();
    mb.isEmpty();
    mb.setShowLabel(false);
    mb.setBarColor(COLORS.MANA);
    mb.setDimensions(200, 25);

    results.tests.push({ component: 'ManaBar', status: 'PASS' });
    results.passed++;
  } catch (e) {
    results.tests.push({ component: 'ManaBar', status: 'FAIL', error: e.message });
    results.failed++;
  }

  // Test 5: Tooltip creation and methods
  try {
    const tooltip = new Tooltip(scene, {
      text: 'Test tooltip',
      padding: 12,
      backgroundColor: COLORS.UI_DARK,
      borderColor: COLORS.UI_ACCENT
    });

    // Test methods
    tooltip.show(100, 100);
    tooltip.hide();
    tooltip.getIsVisible();
    tooltip.setText('Updated text');
    tooltip.getText();
    tooltip.setBackgroundColor(COLORS.HEALTH);
    tooltip.setBorderColor(COLORS.MANA);
    tooltip.setTextColor(COLORS.TEXT_PRIMARY);

    results.tests.push({ component: 'Tooltip', status: 'PASS' });
    results.passed++;
  } catch (e) {
    results.tests.push({ component: 'Tooltip', status: 'FAIL', error: e.message });
    results.failed++;
  }

  // Test 6: InventoryGrid creation and methods
  try {
    const grid = new InventoryGrid(scene, 500, 100, {
      rows: 4,
      columns: 4,
      slotWidth: 40,
      slotHeight: 40,
      slotGap: 4
    });

    // Test methods
    const testItem = { id: 'test', name: 'Test Item' };
    const testGraphic = scene.add.rectangle(0, 0, 30, 30, COLORS.HEALTH);
    grid.setItem(0, testItem, testGraphic);
    grid.getItem(0);
    grid.removeItem(0);
    grid.clearItems();
    grid.onSlotClick(0, () => {});
    grid.onAnySlotClick(() => {});
    grid.getAllItems();
    grid.getOccupiedSlots();
    grid.getEmptySlots();
    grid.getGridDimensions();

    results.tests.push({ component: 'InventoryGrid', status: 'PASS' });
    results.passed++;
  } catch (e) {
    results.tests.push({ component: 'InventoryGrid', status: 'FAIL', error: e.message });
    results.failed++;
  }

  // Test 7: TextStyles
  try {
    // Verify all styles exist
    const styles = [
      TEXT_STYLES.TITLE,
      TEXT_STYLES.HEADING,
      TEXT_STYLES.BODY,
      TEXT_STYLES.SMALL,
      TEXT_STYLES.BUTTON,
      TEXT_STYLES.LABEL,
      TEXT_STYLES.DISABLED
    ];

    styles.forEach(style => {
      if (!style.fontSize || !style.color) {
        throw new Error('Invalid style structure');
      }
    });

    results.tests.push({ component: 'TextStyles', status: 'PASS' });
    results.passed++;
  } catch (e) {
    results.tests.push({ component: 'TextStyles', status: 'FAIL', error: e.message });
    results.failed++;
  }

  // Test 8: Method chaining
  try {
    const btn = new Button(scene, 600, 100, { text: 'Chain Test' });

    // Verify chaining works
    const result = btn
      .setText('Chained')
      .setBackgroundColor(COLORS.HEALTH)
      .setTextColor(COLORS.TEXT_PRIMARY)
      .setOnClick(() => {})
      .setEnabled(true);

    if (result !== btn) {
      throw new Error('Method chaining not working');
    }

    results.tests.push({ component: 'Method Chaining', status: 'PASS' });
    results.passed++;
  } catch (e) {
    results.tests.push({ component: 'Method Chaining', status: 'FAIL', error: e.message });
    results.failed++;
  }

  // Print results
  console.log('\n=== UI COMPONENT TEST RESULTS ===');
  console.log(`Total: ${results.passed + results.failed}`);
  console.log(`Passed: ${results.passed}`);
  console.log(`Failed: ${results.failed}`);
  console.log('\nDetails:');
  results.tests.forEach(test => {
    const icon = test.status === 'PASS' ? '✓' : '✗';
    console.log(`  ${icon} ${test.component}: ${test.status}${test.error ? ` - ${test.error}` : ''}`);
  });
  console.log('=================================\n');

  return results;
}

/**
 * Quick sanity check - verify all components can be imported
 * @returns {boolean} True if all imports successful
 */
export function verifyImports() {
  try {
    const components = {
      Button: typeof Button,
      Panel: typeof Panel,
      HealthBar: typeof HealthBar,
      ManaBar: typeof ManaBar,
      Tooltip: typeof Tooltip,
      InventoryGrid: typeof InventoryGrid,
      TEXT_STYLES: typeof TEXT_STYLES
    };

    const allValid = Object.values(components).every(type => type === 'function' || type === 'object');

    if (allValid) {
      console.log('✓ All UI components imported successfully');
      return true;
    } else {
      console.error('✗ Some components failed to import');
      return false;
    }
  } catch (e) {
    console.error('✗ Import error:', e.message);
    return false;
  }
}

// Export for use
export default { testUIComponents, verifyImports };

/*
 * USAGE EXAMPLES
 * ==============
 *
 * Run tests in a scene:
 *
 * create() {
 *   import { testUIComponents } from '../ui/COMPONENT_TESTS.js';
 *   const results = testUIComponents(this);
 *   console.log(results);
 * }
 *
 * Or just verify imports work:
 *
 * import { verifyImports } from '../ui/COMPONENT_TESTS.js';
 * verifyImports(); // Logs success/failure
 */
