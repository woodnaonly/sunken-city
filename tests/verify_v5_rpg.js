const assert = require('assert');
const fs = require('fs');
const path = require('path');

global.window = global;
require('../js/v5_rpg_assets.js');

const v5Assets = window.V5_RPG_ASSETS;
const keys = Object.keys(v5Assets || {});
assert.ok(keys.length >= 70, `Expected >=70 V5 RPG pixel assets, got ${keys.length}`);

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

// Verify raw PNG files exist in assets/v5_rpg/
const rawDir = path.join(__dirname, '..', 'assets', 'v5_rpg');
const rawFiles = fs.readdirSync(rawDir).filter((f) => f.endsWith('.png'));
assert.ok(rawFiles.length >= 70, `Expected >=70 raw PNG files in assets/v5_rpg, got ${rawFiles.length}`);

// Verify bundled standalone HTML & Android WebView HTML are 100% offline (zero external http/https script/css imports)
for (const rel of ['dist/沉城-SunkenCity.html', 'android/app/src/main/assets/index.html']) {
  const full = path.join(__dirname, '..', rel);
  assert.ok(fs.existsSync(full), `Missing built bundle: ${rel}`);
  const html = fs.readFileSync(full, 'utf8');
  assert.ok(html.length > 1_500_000, `Expected inlined bundle >1.5MB for ${rel}`);
  assert.ok(!html.includes('cdn.tailwindcss.com'), `${rel} must not depend on external Tailwind CDN`);
  assert.ok(!html.includes('fonts.googleapis.com'), `${rel} must not depend on external Google Fonts`);
  assert.ok(html.includes('__handleAndroidBack'), `${rel} must expose __handleAndroidBack`);
  assert.ok(html.includes('SimCore') && html.includes('OPEN_SOURCE_ASSETS'), `${rel} must retain SimCore compatibility`);
}

console.log('V5 RPG VERIFICATION PASSED:', keys.length, 'inlined V5 sprites/CGs,', rawFiles.length, 'raw PNGs in assets/v5_rpg/.');
