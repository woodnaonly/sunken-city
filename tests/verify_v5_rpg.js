const assert = require('assert');
const fs = require('fs');
const path = require('path');

global.window = global;
require('../js/v5_rpg_assets.js');

const rootDir = path.join(__dirname, '..');
const v5Assets = window.V5_RPG_ASSETS;
const keys = Object.keys(v5Assets || {});
assert.strictEqual(keys.length, 71, `Expected 71 V5 RPG pixel assets, got ${keys.length}`);

// Required V5 milestone assets
const requiredKeys = [
  'titleBg', 'cg1World', 'cg2Biolab', 'cg3Escape', 'cg4Trawl', 'cg5Atoll', 'cg6Brig',
  'seaChartMap', 'bgOnshoreLab', 'bgPirateBrig', 'labBunkerExt',
  'patrolBoatSurf', 'clamBubbleVent', 'reefCliffBlock',
  'xiaoxi', 'sanqi', 'sanqiTanktop', 'sanqiTankSwim', 'bustSanqiTanktop',
  'pirSuperstruct', 'shipTileBow', 'shipTileStern', 'shipTileRail',
  'propOpenHelm', 'propBunk2', 'propDistStove', 'propSteelLocker'
];
for (const rk of requiredKeys) {
  assert.ok(typeof v5Assets[rk] === 'string' && v5Assets[rk].startsWith('data:image/'), `Missing or invalid base64 data URI for ${rk}`);
}

// Verify every raw PNG in assets/v5_rpg/ is actively referenced in js/game_app.js (zero dead assets)
const rawDir = path.join(rootDir, 'assets', 'v5_rpg');
const rawFiles = fs.readdirSync(rawDir).filter((f) => f.endsWith('.png'));
const engineCode = fs.readFileSync(path.join(rootDir, 'js', 'game_app.js'), 'utf8');
assert.strictEqual(rawFiles.length, 71, `Expected 71 raw PNG files in assets/v5_rpg, got ${rawFiles.length}`);
for (const rf of rawFiles) {
  assert.ok(engineCode.includes(rf), `Unused asset detected in assets/v5_rpg: ${rf}`);
}

// Assert obsolete v1.0 prototype files are completely purged
for (const dead of ['js/simulation_core.js', 'js/open_source_assets.js', 'js/game_data.js', 'js/audio_synth.js', 'js/legacy_sim_app_v1.js', 'assets/sprites_png', 'CREDITS_OPEN_SOURCE.md']) {
  assert.ok(!fs.existsSync(path.join(rootDir, dead)), `Obsolete prototype file still exists: ${dead}`);
}

// Verify bundled standalone HTML & Android WebView HTML are lean, 100% offline, and carry Android Back hook
for (const rel of ['dist/waterworld_rpg.html', 'android/app/src/main/assets/index.html']) {
  const full = path.join(rootDir, rel);
  assert.ok(fs.existsSync(full), `Missing built bundle: ${rel}`);
  const html = fs.readFileSync(full, 'utf8');
  assert.ok(html.length > 1_500_000 && html.length < 2_000_000, `Expected lean V5 bundle (~1.77MB) for ${rel}, got ${html.length}`);
  assert.ok(!html.includes('cdn.tailwindcss.com'), `${rel} must not depend on external Tailwind CDN`);
  assert.ok(!html.includes('fonts.googleapis.com'), `${rel} must not depend on external Google Fonts`);
  assert.ok(!html.includes('OPEN_SOURCE_ASSETS') && !html.includes('SimCore'), `${rel} must not contain legacy v1.0 bloat`);
  assert.ok(html.includes('__handleAndroidBack') && html.includes('WaterworldRPG') && html.includes('V5_RPG_ASSETS'), `${rel} missing V5 hooks`);
}

console.log('CLEAN V5 REPO VERIFICATION PASSED: 71/71 active V5 assets, 0 dead files, 0 external CDN calls.');
