# Combat System Integration Guide

## Overview
The combat system is a complete turn-based battle engine with damage calculations, status management, and win/lose logic. All calculations are internal - players only see final damage numbers and status messages.

## Files Created

### 1. `src/entities/Player.js`
Player character entity with stats and actions.

**Key Methods:**
- `takeDamage(amount)` - Apply damage (returns actual damage after defense)
- `heal(amount)` - Restore HP
- `restoreMp(amount)` - Restore MP
- `isAlive()` - Check if alive
- `gainXp(amount)` - Gain experience (auto-levels at 100 XP)
- `getStatus()` - Get current stats object
- `resetForCombat()` - Reset HP/MP before new combat

**Stats:**
- `maxHp: 100`, `hp: 100`
- `maxMp: 50`, `mp: 50`
- `attack: 10`, `defense: 5`
- `level: 1`, `xp: 0`

### 2. `src/entities/Enemy.js`
Enemy entity with stat variations by type.

**Types:** `slime`, `wolf`, `goblin`

**Stats by Type:**
- **Slime**: HP=30, ATK=6, DEF=1, XP=10
- **Wolf**: HP=50, ATK=12, DEF=3, XP=20
- **Goblin**: HP=45, ATK=9, DEF=2, XP=30

**Key Methods:**
- `takeDamage(amount)` - Apply damage
- `isAlive()` - Check if alive
- `getAiAction()` - Simple AI (80% attack, 20% defend)
- `getStatus()` - Get stats object

### 3. `src/systems/CombatSystem.js`
Core combat system managing turns, actions, damage, and victory conditions.

## Usage Example

```javascript
import { CombatSystem } from './systems/CombatSystem.js';
import { Enemy } from './entities/Enemy.js';
import { Player } from './entities/Player.js';

// Initialize
const combat = new CombatSystem();
const player = new Player(); // or pass existing player
const enemy = new Enemy('wolf');

combat.initCombat(enemy, player);

// Get available actions for current turn
const actions = combat.getAvailableActions(); // ['attack', 'defend', 'flee']

// Execute player action
combat.executePlayerAction('attack');
// Combat automatically proceeds to enemy turn and back

// Check state
const state = combat.getState();
console.log(state.playerStatus); // {hp, maxHp, mp, maxMp, attack, defense, level, xp}
console.log(state.enemyStatus); // {name, type, hp, maxHp, attack, defense, xpReward}
console.log(state.combatActive); // true/false
console.log(state.result); // null, 'win', 'lose', 'fled'

// Get recent log entries
const recentLogs = combat.getLog(5); // Last 5 entries
// Each: {turn, message, timestamp}

// Combat ended
if (!combat.combatActive) {
  console.log(combat.getResultMessage()); // "You defeated Wolf and gained 20 XP!"
}
```

## Combat Flow

1. **Player's Turn**
   - Choose action: `attack`, `defend`, or `flee`
   - `executePlayerAction(action)` processes it
   - Check win condition (enemy HP <= 0)

2. **Enemy's Turn** (if combat continues)
   - Enemy AI chooses action
   - Action executes
   - Check lose condition (player HP <= 0)

3. **Repeat** until combat ends

## Damage Formula

All calculations are internal:
```
baseDamage = attacker.attack - (defender.defense * 0.5)
minDamage = Math.max(1, baseDamage)
variance = 0.9 + Math.random() * 0.2  // 90-110%
finalDamage = Math.floor(minDamage * variance)
```

**Player sees:** "You dealt 15 damage" (not the formula)

## Defense Mechanics

- **Passive Defense:** Reduces all incoming damage by 50% of defense value
- **Active Defense:** When defending, reduces incoming damage by 50% (stacks with passive)

Example:
- Enemy DEF=3 takes 25% less damage from all attacks
- Player defending takes 75% less damage (50% + 50%)

## XP & Leveling

- Gain XP from defeating enemies
- Level up every 100 XP gained
- On level up: +2 ATK, +1 DEF, +20 maxHP, +10 maxMP

## Integration with CombatScene

```javascript
import { CombatSystem } from '../systems/CombatSystem.js';
import { Enemy } from '../entities/Enemy.js';

class CombatScene extends Phaser.Scene {
  create() {
    this.combat = new CombatSystem();
    this.combat.initCombat(new Enemy('wolf'), this.playerData);

    // Setup UI handlers
    this.updateUI();
  }

  onPlayerAction(action) {
    this.combat.executePlayerAction(action);
    this.updateUI();

    if (!this.combat.combatActive) {
      this.handleCombatEnd();
    }
  }

  updateUI() {
    const state = this.combat.getState();
    // Update HP bars, turn indicator, etc.
    // Show last log message
    const logs = this.combat.getLog(1);
    this.uiText.setText(logs[0]?.message);
  }

  handleCombatEnd() {
    const result = this.combat.result;
    if (result === 'win') {
      // Show victory screen
    } else if (result === 'lose') {
      // Show game over
    } else if (result === 'fled') {
      // Return to exploration
    }
  }
}
```

## Testing

Run tests with:
```bash
node src/systems/CombatSystem.test.mjs
```

Tests verify:
- ✓ Initialization
- ✓ Enemy stat variations
- ✓ Damage calculation variance
- ✓ Full combat simulation
- ✓ Defend action effectiveness
- ✓ Flee mechanics (50% success)
- ✓ Available actions
- ✓ Combat state object
- ✓ XP and leveling
- ✓ Defense mitigation

## Key Design Decisions

1. **Internal Formulas:** All calculations hidden from player
2. **Simplified AI:** Enemy uses basic 80/20 strategy
3. **Defense Stacking:** Passive + active defense multiply
4. **Auto-Progression:** Enemy turns execute automatically
5. **XP at Victory:** Awarded only when defeating enemy
6. **Minimum Damage:** Always 1 damage to prevent softlock
7. **Flee Mechanics:** 50% success rate, no penalty on failure
