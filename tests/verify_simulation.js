const assert = require('assert');
global.window = global;

require('../js/open_source_assets.js');
require('../js/game_data.js');
require('../js/audio_synth.js');
require('../js/simulation_core.js');

const SC = window.SimCore;
const GD = window.GAME_DATA;
const ASSETS = window.OPEN_SOURCE_ASSETS;

// 1. Open-source sprites check
assert.ok(Object.keys(ASSETS.sprites).length >= 150, 'Expected >=150 open-source pixel sprites');
assert.ok(GD.ZONES.length === 4 && GD.DEPTH_BANDS.length === 4, 'Expected 4 zones and 4 depth bands');

// 2. GridVessel BFS flooding & watertight bulkhead door isolation check
const vessel = new SC.GridVessel({ rows: 3, cols: 3, defaultDoorsOpen: true });
vessel.inflictCellDamage(2, 0, { hpDamage: 25, breachAdd: 1.0 });
for (let i = 0; i < 30; i++) vessel.update(0.1);
assert.ok(vessel.getCell(2, 1).waterLevel > 0, 'Open bulkhead door should allow BFS water spread');

const vesselIsolated = new SC.GridVessel({ rows: 3, cols: 3, defaultDoorsOpen: false });
vesselIsolated.inflictCellDamage(2, 0, { hpDamage: 25, breachAdd: 1.0 });
for (let i = 0; i < 20; i++) vesselIsolated.update(0.1);
assert.strictEqual(vesselIsolated.getCell(2, 1).waterLevel, 0, 'Closed watertight door must block BFS water spread');

// 3. DiveController 4-budget & graded retention check
const dive = new SC.DiveController({ shipX: 200, startX: 200, startY: 120, baseAir: 60 });
dive.addCargoItem({ name: 'Relic A', tier: 'INTACT', slots: 2, weight: 12 });
dive.addCargoItem({ name: 'Relic B', tier: 'DAMAGED', slots: 1, weight: 5 });
dive.setInput({ moveX: 0, moveY: -1, sprint: true });
const snapDive = dive.update(0.5);
assert.ok(Number.isFinite(snapDive.air) && snapDive.air < 60, 'Dive air must drain cleanly');
assert.strictEqual(SC.DiveController.computeRetainedItemLimit(0.0, 4), 1, '0% air retains 1 item');
assert.strictEqual(SC.DiveController.computeRetainedItemLimit(0.5, 4), 4, '>30% air retains all items');

// 4. Dual-bar Tension Fishing & Naval Battle part targeting check
const fish = new SC.FishingMiniGame({ fishId: 'f1', fishName: 'TestFish', stamina: 60 });
fish.setReelInput(true);
const snapFish = fish.update(0.2);
assert.ok(Number.isFinite(snapFish.tension) && Number.isFinite(snapFish.fishStamina));

const enemy = SC.NavalBattleController.createEnemyVessel({ name: 'Smoker Raider', cols: 3 });
const battle = new SC.NavalBattleController({ playerVessel: vessel, enemyVessel: enemy, timeScale: 0.25 });
battle.aimAtEnemyPart('ENGINE_SAIL');
battle.firePlayerCannon(0);
const snapBattle = battle.update(0.5);
assert.strictEqual(snapBattle.selectedTargetPart, 'ENGINE_SAIL');

console.log('ALL TESTS PASSED:', Object.keys(ASSETS.sprites).length, 'sprites,', GD.SALVAGE_ITEMS.length, 'salvage items,', GD.FISH_SPECIES.length, 'fish/events.');
