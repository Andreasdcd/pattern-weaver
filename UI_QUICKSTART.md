# UI Framework Quick Start

Get started with reusable UI components in 2 minutes!

## Installation

All components are located in `src/ui/` and ready to use. No npm packages needed!

## Basic Setup

### 1. Import Components

```javascript
import { Button, Panel, HealthBar } from '../ui/index.js';
import { COLORS } from '../utils/PlaceholderAssets.js';
```

### 2. Create a Button

```javascript
const attackBtn = new Button(scene, 400, 300, {
  text: 'Attack',
  width: 120,
  height: 40,
  backgroundColor: COLORS.UI_ACCENT,
  onClick: () => {
    console.log('Attack!');
  }
});
```

### 3. Create Health Bar

```javascript
const healthBar = new HealthBar(scene, 400, 100, {
  width: 150,
  height: 20,
  maxValue: 100,
  currentValue: 75,
  showLabel: true
});

// Update health
healthBar.setValue(50); // Animate to 50 HP
```

### 4. Create Panel with Content

```javascript
const panel = new Panel(scene, 400, 300, {
  width: 300,
  height: 200,
  backgroundColor: COLORS.UI_DARK,
  borderColor: COLORS.UI_ACCENT
});

// Add content
const title = scene.add.text(0, -80, 'Title', { fontSize: '24px' });
panel.addChild(title);
```

## Common Patterns

### Button with Tooltip

```javascript
const btn = new Button(scene, x, y, { text: 'Click me', onClick: () => {} });

const tooltip = new Tooltip(scene, {
  text: 'This is a helpful tooltip'
});

btn.on('pointerover', (pointer) => tooltip.show(pointer.x, pointer.y));
btn.on('pointerout', () => tooltip.hide());
```

### Inventory Grid

```javascript
const grid = new InventoryGrid(scene, x, y, {
  rows: 4,
  columns: 4,
  slotWidth: 60,
  slotHeight: 60
});

// Add items
grid.setItem(0, { name: 'Sword' }, itemGraphic);

// Handle clicks
grid.onAnySlotClick((item, index) => {
  console.log(`Clicked: ${item.name}`);
});
```

### Character Stats Panel

```javascript
const statsPanel = new Panel(scene, x, y, {
  width: 250,
  height: 150,
  backgroundColor: COLORS.UI_MID,
  borderColor: COLORS.UI_ACCENT
});

const healthBar = new HealthBar(scene, 0, -20, {
  width: 150,
  height: 20,
  maxValue: 100,
  currentValue: 80,
  showLabel: true
});

const manaBar = new ManaBar(scene, 0, 20, {
  width: 150,
  height: 20,
  maxValue: 50,
  currentValue: 35,
  showLabel: true
});

statsPanel.addChildren([healthBar, manaBar]);
```

## Method Chaining

All components support method chaining:

```javascript
button
  .setText('New Text')
  .setBackgroundColor(COLORS.HEALTH)
  .setOnClick(() => console.log('Clicked!'));

healthBar
  .setValue(50)
  .setShowLabel(true)
  .setDimensions(200, 25);
```

## Complete Example Scene

```javascript
import Phaser from 'phaser';
import { Button, Panel, HealthBar, ManaBar } from '../ui/index.js';
import { COLORS } from '../utils/PlaceholderAssets.js';

class GameScene extends Phaser.Scene {
  create() {
    const { width, height } = this.cameras.main;

    // Main panel
    const mainPanel = new Panel(this, width / 2, height / 2, {
      width: 400,
      height: 300,
      backgroundColor: COLORS.UI_DARK,
      borderColor: COLORS.UI_ACCENT
    });

    // Health bar
    const healthBar = new HealthBar(this, 0, -60, {
      width: 200,
      height: 20,
      maxValue: 100,
      currentValue: 75,
      showLabel: true
    });
    mainPanel.addChild(healthBar);

    // Mana bar
    const manaBar = new ManaBar(this, 0, -20, {
      width: 200,
      height: 20,
      maxValue: 50,
      currentValue: 40,
      showLabel: true
    });
    mainPanel.addChild(manaBar);

    // Attack button
    const attackBtn = new Button(this, -60, 60, {
      text: 'Attack',
      width: 100,
      height: 40,
      backgroundColor: COLORS.HEALTH,
      onClick: () => this.attack()
    });
    mainPanel.addChild(attackBtn);

    // Defend button
    const defendBtn = new Button(this, 60, 60, {
      text: 'Defend',
      width: 100,
      height: 40,
      backgroundColor: COLORS.MANA,
      onClick: () => this.defend()
    });
    mainPanel.addChild(defendBtn);
  }

  attack() {
    console.log('Attacking!');
  }

  defend() {
    console.log('Defending!');
  }
}
```

## Component Reference

| Component | Size | Use For |
|-----------|------|---------|
| **Button** | ~150 lines | Interactive actions |
| **Panel** | ~180 lines | Grouping UI elements |
| **HealthBar** | ~250 lines | Character HP display |
| **ManaBar** | ~270 lines | Character mana/resources |
| **Tooltip** | ~200 lines | Hover hints |
| **InventoryGrid** | ~320 lines | Item grids |
| **TextStyles** | ~60 lines | Consistent typography |

## Color Palette (from PlaceholderAssets)

```javascript
UI Colors:
  UI_DARK     0x1a1a2e  // Very dark blue
  UI_MID      0x16213e  // Dark blue
  UI_LIGHT    0x0f3460  // Medium blue
  UI_ACCENT   0xe94560  // Pink/red accent

Text Colors:
  TEXT_PRIMARY      0xffffff  // White
  TEXT_SECONDARY    0xe0e0e0  // Light gray
  TEXT_DISABLED     0x808080  // Dark gray

Status Colors:
  HEALTH   0xff4444  // Red
  MANA     0x4444ff  // Blue
  XP       0xffd700  // Gold
```

## Testing Components

See `UIShowcaseScene.js` for a complete test scene with all components.

To view it:
1. Add `UIShowcaseScene` to your game config
2. Call `scene.start('UIShowcase')`

## Tips

- **Always use COLORS** from PlaceholderAssets for consistency
- **Chain methods** for cleaner code
- **Use TEXT_STYLES** for consistent typography
- **Add to Panels** to group related UI
- **Clean up on scene shutdown** to avoid memory leaks

## Next Steps

1. Read `UI_FRAMEWORK.md` for complete documentation
2. Check `UIShowcaseScene.js` for working examples
3. Import components into your scenes
4. Build your game UI!

## File Locations

```
src/
├── ui/
│   ├── index.js              (main export file)
│   ├── TextStyles.js         (text styles)
│   ├── Button.js             (button component)
│   ├── Panel.js              (panel container)
│   ├── HealthBar.js          (health display)
│   ├── ManaBar.js            (mana display)
│   ├── Tooltip.js            (tooltip)
│   └── InventoryGrid.js      (grid layout)
└── scenes/
    └── UIShowcaseScene.js    (demo scene)
```

---

Happy building! 🎮
