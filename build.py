#!/usr/bin/env python3
"""Builds standalone single-file dist/沉城-SunkenCity.html and syncs Android WebView assets."""
from pathlib import Path

ROOT = Path(__file__).resolve().parent
tpl = (ROOT / 'src' / 'index_template.html').read_text(encoding='utf-8')
modules = [
    'open_source_assets.js',
    'game_data.js',
    'audio_synth.js',
    'simulation_core.js',
    'v5_rpg_assets.js',
    'game_app.js',
]
blocks = []
for name in modules:
    code = (ROOT / 'js' / name).read_text(encoding='utf-8').replace('</script>', '<\\/script>')
    blocks.append(f'  <!-- Module: {name} -->\n  <script>\n{code}\n  </script>')

bundled_html = tpl.replace('  <!-- __INJECT_SCRIPTS_HERE__ -->', '\n'.join(blocks))

out_dist = ROOT / 'dist' / '沉城-SunkenCity.html'
out_dist.parent.mkdir(exist_ok=True)
out_dist.write_text(bundled_html, encoding='utf-8')
print(f'Built {out_dist} ({out_dist.stat().st_size / 1024:.1f} KB)')

android_asset = ROOT / 'android' / 'app' / 'src' / 'main' / 'assets' / 'index.html'
if android_asset.parent.exists():
    android_asset.write_text(bundled_html, encoding='utf-8')
    print(f'Synced {android_asset} ({android_asset.stat().st_size / 1024:.1f} KB)')
