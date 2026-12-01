"""Makes a 3840x256 character-wheel card (30 pictures of 128x128; row 0 idle, row 1 walk) from mesh dumps.

Usage: python make_wheel_card.py DIR OUT.png YAW
DIR/idle and DIR/walk come from tests/form_probe.c mode 3, for example
  banjo_form_probe DIR/idle 3 111 30 1
  banjo_form_probe DIR/walk 3 12 30 2
The card in TestReTooie uses YAW 200.
"""
import sys, glob, os, math
import numpy as np
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import render_mesh as rm
D = sys.argv[1]; out = sys.argv[2]; yaw = float(sys.argv[3])
CARD = 128; SS = 4
rm.CELL = CARD * SS
rows = []
allv = []
for name in ('idle', 'walk'):
    tex = rm.load_textures(os.path.join(D, name, 'textures.bin'))
    meshes = [rm.load_mesh(p) for p in sorted(glob.glob(os.path.join(D, name, 'mesh_*.bin')))]
    rows.append((tex, meshes))
    for r, v in meshes: allv.append(v[:, :3])
a = np.concatenate(allv); lo, hi = a.min(0), a.max(0)
center = np.array([0, (lo[1] + hi[1]) / 2, 0], np.float32)
span = float(hi[1] - lo[1]) * 1.12
sheet = Image.new('RGBA', (CARD * 30, CARD * 2), (0, 0, 0, 0))
BG = (40, 44, 52)
for ri, (tex, meshes) in enumerate(rows):
    for i, (recs, v) in enumerate(meshes):
        im = np.asarray(rm.render(recs, v, tex, yaw, center, span)).astype(np.float32)
        alpha = (np.abs(im - np.array(BG)).sum(2) > 0).astype(np.float32) * 255
        rgba = np.dstack([im * alpha[..., None] / 255, alpha]).reshape(CARD, SS, CARD, SS, 4).mean((1, 3))
        rgb = rgba[..., :3] * 255 / np.maximum(rgba[..., 3:], 1)  # undo dark fringe from background mix
        card = np.dstack([np.clip(rgb, 0, 255), rgba[..., 3]]).astype(np.uint8)
        sheet.paste(Image.fromarray(card, 'RGBA'), (i * CARD, ri * CARD))
sheet.save(out); print(out, sheet.size, lo, hi)
