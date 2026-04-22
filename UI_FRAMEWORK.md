# UI Framework Documentation

Complete guide to the reusable UI components for Phaser 3.

## Overview

The UI Framework provides plug-and-play components that extend Phaser's `GameObjects.Container`, allowing for:
- Easy composition and nesting
- Method chaining for fluent API
- Consistent styling through centralized text styles
- Smooth animations and transitions
- Full interactivity support

All components use the color palette from `PlaceholderAssets.COLORS`.

---

## Components

### 1. Button

Reusable button with hover states, click feedback, and customizable styling.

**Location:** `src/ui/Button.js`

**Features:**
- Text content with customizable font size
- Hover scale and alpha effects
- Click feedback (scale on press)
- Customizable colors and borders
- Enable/disable functionality
- Method chaining

**Usage:**
```javascript
import { Button } from '../ui/index.js';
import { COLORS } from '../utils/PlaceholderAssets.js';

const button = new Button(scene, 400, 300, {
  text: 'Attack',
  width: 120,
  height: 40,
  backgroundColor: COLORS.UI_ACCENT,
  textColor: COLORS.TEXT_PRIMARY,
  fontSize: '20px',
  onClick: () => {
    console.log('Button clicked!');
  }
});

// Method chaining
button
  .setText('New Text')
  .setBackgroundColor(COLORS.HEALTH)
  .setOnClick(() => console.log('New callback'));

// Enable/disable
button.setEnabled(false); // Grayed out and unclickable
```

**Methods:**
- `setText(text)` - Update button text
- `setBackgroundColor(color)` - Update background color
- `setTextColor(color)` - Update text color
- `setOnClick(callback)` - Set click handler
- `setEnabled(enabled)` - Enable/disable button

**Options:**
```javascript
{
  text: 'Button',              // Button text
  width: 120,                  // Button width (px)
  height: 40,                  // Button height (px)
  backgroundColor: UI_ACCENT,  // Fill color
  textColor: TEXT_PRIMARY,     // Text color
  fontSize: '18px',            // Font size
  onClick: () => {},           // Click callback
  borderColor: TEXT_PRIMARY,   // Border color
  borderWidth: 2,              // Border width (px)
  hoverScale: 1.05,            // Scale on hover
  hoverAlpha: 0.9              // Alpha on hover
}
```

---

### 2. Panel

Container with border and background, perfect for grouping UI elements.

**Location:** `src/ui/Panel.js`

**Features:**
- Customizable dimensions and colors
- Border styling
- Content container for child elements
- Smooth alpha transitions
- Interactive or static modes
- Method chaining

**Usage:**
```javascript
import { Panel } from '../ui/index.js';
import { COLORS } from '../utils/PlaceholderAssets.js';

const panel = new Panel(scene, 400, 300, {
  width: 300,
  height: 200,
  backgroundColor: COLORS.UI_DARK,
  borderColor: COLORS.UI_LIGHT,
  borderWidth: 2
});

// Add content
const title = scene.add.text(0, -80, 'Panel Title', { fontSize: '20px' });
const text = scene.add.text(0, 0, 'Content here', { fontSize: '14px' });

panel.addChildren([title, text]);

// Chain methods
panel
  .setBackgroundColor(COLORS.UI_MID)
  .setBorderColor(COLORS.UI_ACCENT)
  .setDimensions(400, 250);
```

**Methods:**
- `addChild(child)` - Add single child element
- `addChildren(children)` - Add multiple children
- `removeChild(child)` - Remove child element
- `clearChildren()` - Remove all children
- `setDimensions(width, height)` - Update dimensions
- `setBackgroundColor(color)` - Update background
- `setBorderColor(color)` - Update border color
- `setBorderWidth(width)` - Update border width
- `getDimensions()` - Get current dimensions
- `getContent()` - Get content container reference

**Options:**
```javascript
{
  width: 300,                  // Panel width (px)
  height: 200,                 // Panel height (px)
  backgroundColor: UI_MID,     // Fill color
  borderColor: UI_ACCENT,      // Border color
  borderWidth: 2,              // Border width (px)
  alpha: 1,                    // Initial alpha
  interactive: false,          // Accepts clicks
  name: null                   // Panel identifier
}
```

---

### 3. HealthBar

Animated health bar with color gradient (green → yellow → red).

**Location:** `src/ui/HealthBar.js`

**Features:**
- Dynamic color based on health percentage
- Smooth value transitions
- Optional text label showing current/max
- Critical state detection (< 25%)
- Customizable dimensions
- Method chaining

**Color Coding:**
- **Green** (100%): Healthy
- **Yellow** (50%): Damaged
- **Red** (0%): Critical

**Usage:**
```javascript
import { HealthBar } from '../ui/index.js';

const healthBar = new HealthBar(scene, 400, 100, {
  width: 150,
  height: 20,
  maxValue: 100,
  currentValue: 75,
  showLabel: true,
  animationDuration: 300
});

// Update health with animation
healthBar.setValue(50); // Animate to 50 HP

// Update without animation
healthBar.setValue(100, false);

// Check status
if (healthBar.isCritical()) {
  console.log('Health is critical!');
}

// Chain methods
healthBar
  .setValue(25)
  .setShowLabel(true)
  .setDimensions(200, 25);
```

**Methods:**
- `setValue(newValue, animate)` - Update health value
- `setMaxValue(maxValue)` - Update max health
- `getPercentage()` - Get health as 0-1
- `getCurrentValue()` - Get current health
- `isCritical()` - Check if < 25%
- `setShowLabel(show)` - Toggle label
- `setDimensions(width, height)` - Update size

**Options:**
```javascript
{
  width: 150,                  // Bar width (px)
  height: 20,                  // Bar height (px)
  maxValue: 100,               // Maximum health
  currentValue: 100,           // Starting health
  showLabel: false,            // Show "75/100" text
  backgroundColor: UI_DARK,    // Background color
  borderColor: UI_LIGHT,       // Border color
  borderWidth: 1,              // Border width (px)
  animationDuration: 300       // Animation time (ms)
}
```

---

### 4. ManaBar

Similar to HealthBar but uses blue colors and no gradient.

**Location:** `src/ui/ManaBar.js`

**Features:**
- Blue color scheme
- Smooth animations
- Optional label
- Mana-specific utilities (hasEnough, isEmpty, isLow)
- Method chaining

**Usage:**
```javascript
import { ManaBar } from '../ui/index.js';

const manaBar = new ManaBar(scene, 400, 140, {
  width: 150,
  height: 20,
  maxValue: 50,
  currentValue: 40,
  showLabel: true
});

// Check if enough mana for spell
if (manaBar.hasEnough(20)) {
  console.log('Enough mana to cast spell');
}

// Use mana
manaBar.setValue(manaBar.getCurrentValue() - 20);

// Check status
if (manaBar.isLow()) {
  console.log('Mana is low!');
}
```

**Methods:**
- `setValue(newValue, animate)` - Update mana
- `setMaxValue(maxValue)` - Update max mana
- `getPercentage()` - Get mana as 0-1
- `getCurrentValue()` - Get current mana
- `hasEnough(cost)` - Check if can afford cost
- `isLow()` - Check if < 25%
- `isEmpty()` - Check if 0
- `setShowLabel(show)` - Toggle label
- `setBarColor(color)` - Update bar color
- `setDimensions(width, height)` - Update size

**Options:**
```javascript
{
  width: 150,                  // Bar width (px)
  height: 20,                  // Bar height (px)
  maxValue: 100,               // Maximum mana
  currentValue: 100,           // Starting mana
  showLabel: false,            // Show "50/100" text
  backgroundColor: UI_DARK,    // Background color
  borderColor: UI_LIGHT,       // Border color
  borderWidth: 1,              // Border width (px)
  animationDuration: 300,      // Animation time (ms)
  barColor: MANA               // Bar color (default: blue)
}
```

---

### 5. Tooltip

Hover tooltip with dark background and fade animations.

**Location:** `src/ui/Tooltip.js`

**Features:**
- Auto-positioning near cursor
- Fade in/out animations
- Respects screen boundaries
- Customizable text and colors
- Word wrapping support
- Method chaining

**Usage:**
```javascript
import { Tooltip } from '../ui/index.js';
import { COLORS } from '../utils/PlaceholderAssets.js';

// Create tooltip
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

// Update text
tooltip.setText('New tooltip text');

// Chain methods
tooltip
  .setBackgroundColor(COLORS.HEALTH)
  .setBorderColor(COLORS.TEXT_PRIMARY)
  .setTextColor(COLORS.TEXT_PRIMARY);
```

**Methods:**
- `show(pointerX, pointerY)` - Show tooltip with fade
- `hide()` - Hide tooltip with fade
- `getIsVisible()` - Check if visible
- `setText(text)` - Update tooltip text
- `getText()` - Get current text
- `setBackgroundColor(color)` - Update background
- `setBorderColor(color)` - Update border
- `setTextColor(color)` - Update text color

**Options:**
```javascript
{
  text: 'Tooltip',             // Tooltip text
  padding: 12,                 // Padding around text (px)
  backgroundColor: UI_DARK,    // Background color
  borderColor: UI_ACCENT,      // Border color
  borderWidth: 1,              // Border width (px)
  textStyle: SMALL,            // Text style object
  fadeInDuration: 200,         // Fade in time (ms)
  fadeOutDuration: 100,        // Fade out time (ms)
  offsetX: 15,                 // Offset from cursor X (px)
  offsetY: 15,                 // Offset from cursor Y (px)
  maxWidth: 200,               // Max text width before wrap (px)
  visible: false               // Initially visible
}
```

---

### 6. InventoryGrid

Grid layout for inventory with clickable slots and item display.

**Location:** `src/ui/InventoryGrid.js`

**Features:**
- Configurable rows and columns
- Highlight on hover
- Click handlers per slot
- Add/remove/clear items
- Item display objects
- Inventory statistics
- Method chaining

**Usage:**
```javascript
import { InventoryGrid } from '../ui/index.js';
import { COLORS } from '../utils/PlaceholderAssets.js';

// Create grid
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

// Add items
const item1 = { id: 'sword', name: 'Iron Sword' };
const itemGraphic1 = scene.add.rectangle(0, 0, 40, 40, COLORS.HEALTH);
grid.setItem(0, item1, itemGraphic1);

// Handle clicks
grid.onAnySlotClick((item, slotIndex) => {
  if (item) {
    console.log(`Clicked ${item.name} at slot ${slotIndex}`);
  } else {
    console.log(`Clicked empty slot ${slotIndex}`);
  }
});

// Get info
console.log(grid.getOccupiedSlots()); // Number of items
console.log(grid.getAllItems());      // All items array
console.log(grid.getGridDimensions()); // Total size

// Chain methods
grid
  .clearItems()
  .setItem(5, { id: 'potion' }, itemGraphic);
```

**Methods:**
- `setItem(index, item, display)` - Add item to slot
- `getItem(index)` - Get item from slot
- `removeItem(index)` - Remove item from slot
- `clearItems()` - Remove all items
- `onSlotClick(index, handler)` - Handler for specific slot
- `onAnySlotClick(handler)` - Handler for all slots
- `getAllItems()` - Get all items array
- `getOccupiedSlots()` - Count non-null items
- `getEmptySlots()` - Count empty slots
- `getGridDimensions()` - Get total width/height

**Options:**
```javascript
{
  rows: 4,                     // Number of rows
  columns: 4,                  // Number of columns
  slotWidth: 60,               // Slot width (px)
  slotHeight: 60,              // Slot height (px)
  slotGap: 8,                  // Gap between slots (px)
  slotBackgroundColor: UI_MID, // Slot fill color
  slotBorderColor: UI_LIGHT,   // Slot border color
  slotBorderWidth: 1,          // Slot border width (px)
  highlightColor: UI_ACCENT,   // Hover highlight color
  items: []                    // Initial items array
}
```

---

## TextStyles

Centralized text style definitions for consistent typography.

**Location:** `src/ui/TextStyles.js`

**Available Styles:**
- `TITLE` - Large, bold (36px)
- `HEADING` - Medium, bold (24px)
- `BODY` - Regular text (16px)
- `SMALL` - Small text (12px)
- `BUTTON` - Button text, bold (18px)
- `LABEL` - Label text (14px)
- `DISABLED` - Reduced contrast (16px)

**Usage:**
```javascript
import { TEXT_STYLES, createTextStyle } from '../ui/index.js';

// Use predefined style
const titleText = scene.add.text(400, 50, 'Title', TEXT_STYLES.TITLE);
const bodyText = scene.add.text(400, 100, 'Body text', TEXT_STYLES.BODY);

// Create custom variation
const customStyle = createTextStyle(TEXT_STYLES.BODY, {
  fontSize: '20px',
  color: '#ff0000'
});

const customText = scene.add.text(400, 150, 'Custom', customStyle);

// Convert color
const hexColor = colorIntToHex(0xffffff); // "#ffffff"
```

**Utilities:**
- `colorIntToHex(colorInt)` - Convert 0xRRGGBB to "#RRGGBB"
- `createTextStyle(baseStyle, overrides)` - Create custom style

---

## Importing Components

### All at once:
```javascript
import { Button, Panel, HealthBar, ManaBar, Tooltip, InventoryGrid, TEXT_STYLES } from '../ui/index.js';
```

### Individual imports:
```javascript
import { Button } from '../ui/Button.js';
import { HealthBar } from '../ui/HealthBar.js';
```

---

## Best Practices

1. **Use method chaining** for cleaner, more readable code
   ```javascript
   healthBar.setValue(50).setShowLabel(true).setDimensions(200, 25);
   ```

2. **Leverage panels** to group related UI elements
   ```javascript
   const statsPanel = new Panel(scene, x, y, options);
   statsPanel.addChildren([healthBar, manaBar, nameText]);
   ```

3. **Reuse TextStyles** for visual consistency
   ```javascript
   // Good
   const text = scene.add.text(x, y, 'Text', TEXT_STYLES.BODY);

   // Avoid
   const text = scene.add.text(x, y, 'Text', { fontSize: '16px', color: '#fff' });
   ```

4. **Use colors from PlaceholderAssets** for theme consistency
   ```javascript
   backgroundColor: COLORS.UI_DARK,  // Good
   backgroundColor: 0xff0000,         // Avoid
   ```

5. **Clean up resources** in scene shutdown
   ```javascript
   shutdown() {
     this.children.forEach(child => child.destroy());
   }
   ```

---

## Example Scene

See `UIShowcaseScene.js` for a complete demonstration of all components in action.

**To use the showcase:**
1. Add `UIShowcaseScene` to your scene list in config
2. Call `this.scene.start('UIShowcase')`
3. See all components and their interactions

---

## Plugin & Play

All components are:
- ✓ Fully self-contained
- ✓ Extend Phaser GameObjects.Container
- ✓ Support method chaining
- ✓ Include proper cleanup on destroy
- ✓ Use centralized color and text styling
- ✓ Have clear documentation and examples

Simply import and use in any Phaser 3 scene!

---

## Performance Tips

- **Reuse tooltips** instead of creating new ones each time
- **Update bars smoothly** using setValue with animation enabled
- **Batch grid operations** using `setItem` multiple times
- **Destroy panels** when scenes transition to free memory
- **Use static content** in panels when possible (no animation)

---

## Troubleshooting

**Button not responding to clicks?**
- Ensure `interactive: true` if using panel
- Check z-index if covered by other elements
- Verify onClick callback is defined

**Health bar not animating?**
- Set `animationDuration > 0`
- Check that tweens are running (no paused tweens)
- Verify values are within valid range

**Tooltip not showing?**
- Call `show()` with pointer coordinates
- Check scene has input enabled
- Verify alpha is being set correctly

**Grid slots not highlighting?**
- Ensure `interactive: true`
- Check highlightColor is different from slotBackgroundColor
- Verify hover handlers are attached

---

## File Structure

```
src/ui/
├── index.js              # Main exports
├── TextStyles.js         # Text style definitions
├── Button.js             # Button component
├── Panel.js              # Panel container
├── HealthBar.js          # Health bar component
├── ManaBar.js            # Mana bar component
├── Tooltip.js            # Tooltip component
└── InventoryGrid.js      # Grid component

src/scenes/
└── UIShowcaseScene.js    # Demo and test scene
```

---

## Version

UI Framework v1.0
- All components stable and production-ready
- Phaser 3.55+ compatible
- No external dependencies beyond Phaser
