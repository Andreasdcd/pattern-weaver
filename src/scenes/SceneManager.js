/**
 * SceneManager
 * Handles scene keys and transition helpers
 */

export const SCENE_KEYS = {
  HUB: 'HubScene',
  COMBAT: 'CombatScene',
  INVENTORY: 'InventoryScene'
};

/**
 * Transition from current scene to target scene
 * @param {Phaser.Scene} currentScene - The scene initiating the transition
 * @param {string} targetSceneKey - Key of the target scene
 * @param {object} options - Transition options (type, duration, data)
 */
export function transitionToScene(currentScene, targetSceneKey, options = {}) {
  const {
    type = 'fade',
    duration = 300,
    data = {}
  } = options;

  switch (type) {
    case 'fade':
      currentScene.cameras.main.fadeOut(duration);
      currentScene.time.delayedCall(duration, () => {
        currentScene.scene.start(targetSceneKey, data);
      });
      break;

    case 'slide-right':
      currentScene.cameras.main.scrollX += currentScene.game.canvas.width;
      currentScene.tweens.add({
        targets: currentScene.cameras.main,
        scrollX: 0,
        duration: duration,
        ease: 'Power2.inOut'
      });
      currentScene.time.delayedCall(duration, () => {
        currentScene.scene.start(targetSceneKey, data);
      });
      break;

    default:
      currentScene.scene.start(targetSceneKey, data);
  }
}

/**
 * Stop current scene and start new one
 * @param {Phaser.Scene} scene
 * @param {string} targetSceneKey
 */
export function switchScene(scene, targetSceneKey) {
  scene.scene.stop();
  scene.scene.start(targetSceneKey);
}
