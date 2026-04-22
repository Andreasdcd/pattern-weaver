/**
 * CombatSystem.test.js - Simple test suite for combat system
 * Run with: node --input-type=module src/systems/CombatSystem.test.js
 */

import { CombatSystem } from './CombatSystem.js';
import { Enemy } from '../entities/Enemy.js';
import { Player } from '../entities/Player.js';

console.log('=== COMBAT SYSTEM TEST SUITE ===\n');

// Test 1: Basic initialization
console.log('Test 1: Basic Initialization');
const combat = new CombatSystem();
const slime = new Enemy('slime');
combat.initCombat(slime);

console.log('✓ Combat initialized');
console.log('  Player HP:', combat.player.hp);
console.log('  Enemy:', slime.name, '- HP:', slime.hp);
console.log('  Current turn:', combat.currentTurn);
console.log('  Combat active:', combat.combatActive);

// Test 2: Enemy stats variation
console.log('\nTest 2: Enemy Stats Variation');
const enemies = ['slime', 'wolf', 'goblin'];
enemies.forEach(type => {
  const enemy = new Enemy(type);
  console.log(`  ${enemy.name}: HP=${enemy.maxHp}, ATK=${enemy.attack}, DEF=${enemy.defense}, XP=${enemy.xpReward}`);
});

// Test 3: Damage calculation
console.log('\nTest 3: Damage Calculation (10 samples each)');
const combat2 = new CombatSystem();
combat2.initCombat(new Enemy('wolf'));

console.log('  Player (ATK=10) attacking Wolf (DEF=3):');
const damages = [];
for (let i = 0; i < 10; i++) {
  const dmg = combat2.calculateDamage(10, 3);
  damages.push(dmg);
}
console.log('  Damages:', damages);
console.log('  Min:', Math.min(...damages), 'Max:', Math.max(...damages), 'Avg:', Math.floor(damages.reduce((a,b) => a+b) / damages.length));

// Test 4: Combat flow simulation
console.log('\nTest 4: Combat Flow Simulation (Player vs Slime)');
const combat3 = new CombatSystem();
const testSlime = new Enemy('slime');
combat3.initCombat(testSlime);

let turnCount = 0;
const maxTurns = 50;

while (combat3.combatActive && turnCount < maxTurns) {
  const action = 'attack';
  combat3.executePlayerAction(action);
  turnCount++;
}

console.log(`  Combat ended in ${turnCount} turns`);
console.log(`  Result: ${combat3.getResultMessage()}`);
console.log(`  Final player HP: ${combat3.player.hp}`);
console.log(`  Final enemy HP: ${combat3.enemy.hp}`);
console.log(`  XP gained: ${combat3.player.xp}`);
console.log('  Last 5 log entries:');
combat3.getLog(5).forEach(entry => {
  console.log(`    Turn ${entry.turn}: ${entry.message}`);
});

// Test 5: Defend action effectiveness
console.log('\nTest 5: Defend Action Effectiveness');
const combat4 = new CombatSystem();
const testWolf = new Enemy('wolf');
combat4.initCombat(testWolf);

console.log('  Round 1: Player defends');
combat4.executePlayerAction('defend');
const playerHpAfterDefend = combat4.player.hp;
console.log('  Player HP after defending:', playerHpAfterDefend);

console.log('  Round 2: Player attacks');
combat4.executePlayerAction('attack');
console.log('  Enemy HP:', combat4.enemy.hp);

// Test 6: Flee action
console.log('\nTest 6: Flee Action (testing 10 attempts)');
let fleeSuccesses = 0;
for (let i = 0; i < 10; i++) {
  const combat5 = new CombatSystem();
  combat5.initCombat(new Enemy('goblin'));
  combat5.executePlayerAction('flee');
  if (combat5.result === 'fled') {
    fleeSuccesses++;
  }
}
console.log(`  Flee successes: ${fleeSuccesses}/10 (expected ~5)`);

// Test 7: Available actions
console.log('\nTest 7: Available Actions');
const combat6 = new CombatSystem();
combat6.initCombat(new Enemy('slime'));
console.log('  Available actions:', combat6.getAvailableActions());

// Test 8: Combat state object
console.log('\nTest 8: Combat State');
const combat7 = new CombatSystem();
combat7.initCombat(new Enemy('wolf'));
const state = combat7.getState();
console.log('  State keys:', Object.keys(state));
console.log('  Combat active:', state.combatActive);
console.log('  Current turn:', state.currentTurn);
console.log('  Player status keys:', Object.keys(state.playerStatus));
console.log('  Enemy status keys:', Object.keys(state.enemyStatus));

// Test 9: Player XP and leveling
console.log('\nTest 9: Player XP and Level Progression');
const combat8 = new CombatSystem();
const player = new Player();
console.log(`  Initial: Level=${player.level}, XP=${player.xp}, ATK=${player.attack}, DEF=${player.defense}`);

// Simulate gaining XP
player.gainXp(60);
console.log(`  After 60 XP: Level=${player.level}, XP=${player.xp}`);
player.gainXp(50);
console.log(`  After 50 more XP: Level=${player.level}, XP=${player.xp}, ATK=${player.attack}, DEF=${player.defense}`);

// Test 10: Defense reduction
console.log('\nTest 10: Defense Mitigation');
const combat9 = new CombatSystem();
const player2 = new Player();
const enemy2 = new Enemy('goblin');
combat9.player = player2;
combat9.enemy = enemy2;

console.log(`  Player DEF=${player2.defense}, Enemy DEF=${enemy2.defense}`);
console.log(`  Base damage with both at max stats: Player ATK=${player2.attack}, Enemy ATK=${enemy2.attack}`);

// Expected damage calculation
const playerExpectedMinDamage = Math.max(1, player2.attack - (enemy2.defense * 0.5));
const enemyExpectedMinDamage = Math.max(1, enemy2.attack - (player2.defense * 0.5));
console.log(`  Expected min damage (Player → Enemy): ${playerExpectedMinDamage}`);
console.log(`  Expected min damage (Enemy → Player): ${enemyExpectedMinDamage}`);

console.log('\n=== ALL TESTS COMPLETED ===');
