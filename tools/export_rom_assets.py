"""Makes Banjo's models, animations and sounds from the ROM saved by tools/setup.py.

Usage: python tools/export_rom_assets.py <big-endian US 1.0 ROM>

Steps: extract the raw character assets (tools/extract_assets.py), parse the animations
(tools/export_animations.py), convert the seven models with tools/export_model.cjs (needs Node.js), decode the
sound banks (tools/export_audio.py), then write generated/native_mesh_assets.c and generated/native_audio_assets.c.
The intermediate files go in .assets/ and demo/, which are not committed."""
import os, subprocess, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
ASSETS = os.path.join(ROOT, '.assets', 'bk_character_assets')
# Model asset for each form, in the order export_native_assets.py reads them.
MODELS = [('', '034E_ASSET_34E_MODEL_BANJOKAZOOIE_HIGH_POLY'), ('_termite', '034F_ASSET_34F_MODEL_BANJO_TERMITE'),
          ('_pumpkin', '036F_ASSET_36F_MODEL_BANJO_PUMPKIN'), ('_walrus', '0359_ASSET_359_MODEL_BANJO_WALRUS'),
          ('_croc', '0374_ASSET_374_MODEL_BANJO_CROC'), ('_bee', '0362_ASSET_362_MODEL_BANJO_BEE'),
          ('_washy', '0356_ASSET_356_MODEL_BANJO_WISHYWASHY')]


def run(cmd):
    print('export: running ' + ' '.join(cmd))
    if subprocess.call(cmd, cwd=ROOT) != 0:
        print('export: this step failed')
        sys.exit(1)


def main():
    if len(sys.argv) != 2:
        print(__doc__)
        sys.exit(1)
    rom = os.path.abspath(sys.argv[1])
    py = sys.executable
    node = 'node'
    try:
        subprocess.check_output([node, '--version'])
    except OSError:
        print('export: Node.js was not found. Install it from https://nodejs.org and run setup again.')
        sys.exit(1)
    os.makedirs(os.path.join(ROOT, 'demo'), exist_ok=True)
    run([py, 'tools/extract_assets.py', rom, ASSETS])
    run([py, 'tools/export_animations.py', ASSETS])
    for suffix, name in MODELS:
        run([node, 'tools/export_model.cjs', os.path.join(ASSETS, name + '.bin'),
             os.path.join('demo', 'model' + suffix + '.json')])
    run([py, 'tools/export_audio.py', rom])
    run([py, 'tools/export_native_assets.py'])
    run([py, 'tools/export_native_audio.py'])


if __name__ == '__main__':
    main()
