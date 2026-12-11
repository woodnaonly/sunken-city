#!/usr/bin/env python3
"""Builds standalone single-file dist/沉城-SunkenCity.html from modular sources."""
from pathlib import Path

ROOT = Path(__file__).resolve().parent
tpl = (ROOT / 'src' / 'index_template.html').read_text(encoding='utf-8')
modules = [
    'open_source_assets.js',
    'game_data.js',
    'audio_synth.js',
    'simulation_core.js',
    'game_app.js',
]
blocks = []
for name in modules:
    code = (ROOT / 'js' / name).read_text(encoding='utf-8').replace('</script>', '<\\/script>')
    blocks.append(f'  <!-- Module: {name} -->\n  <script>\n{code}\n  </script>')

out = ROOT / 'dist' / '沉城-SunkenCity.html'
out.parent.mkdir(exist_ok=True)
out.write_text(tpl.replace('  <!-- __INJECT_SCRIPTS_HERE__ -->', '\n'.join(blocks)), encoding='utf-8')
print(f'Built {out} ({out.stat().st_size / 1024:.1f} KB)')
