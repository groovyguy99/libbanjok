"""Draws mesh dumps written by tests/form_probe.c into PNG pictures (simple textured software rasterizer).

Usage: python render_mesh.py DIR [OUT.png] [--yaw DEG] [--cols N]
Every DIR/mesh_*.bin becomes one cell of a contact sheet, labelled with its tick.
"""
import glob
import math
import os
import struct
import sys

import numpy as np
from PIL import Image, ImageDraw

CELL = 256


def load_textures(path):
    out = []
    with open(path, "rb") as f:
        (count,) = struct.unpack("<i", f.read(4))
        for _ in range(count):
            w, h = struct.unpack("<ii", f.read(8))
            out.append(np.frombuffer(f.read(w * h * 4), np.uint8).reshape(h, w, 4))
    return out


def load_mesh(path):
    with open(path, "rb") as f:
        n, draws = struct.unpack("<ii", f.read(8))
        recs = [struct.unpack("<5i", f.read(20)) for _ in range(draws)]
        verts = np.frombuffer(f.read(n * 40), np.float32).reshape(n, 10)
    return recs, verts


def wrap(c, size, mode):
    if mode == 2:
        return np.clip(c, 0, size - 1)
    if mode == 1:
        p = np.mod(c, 2 * size)
        return np.where(p >= size, 2 * size - 1 - p, p)
    return np.mod(c, size)


def render(recs, verts, textures, yaw, center, span):
    img = np.zeros((CELL, CELL, 3), np.float32)
    img[:] = (40, 44, 52)
    zbuf = np.full((CELL, CELL), 1e9, np.float32)
    cy, sy = math.cos(math.radians(yaw)), math.sin(math.radians(yaw))
    p = verts[:, :3] - center
    x = p[:, 0] * cy - p[:, 2] * sy
    z = p[:, 0] * sy + p[:, 2] * cy
    y = p[:, 1]
    sx = CELL / 2 + x / span * CELL
    syy = CELL / 2 - y / span * CELL
    for first, count, tex, ms, mt in recs:
        t = textures[tex] if 0 <= tex < len(textures) else None
        for i in range(first, first + count - 2, 3):
            ids = [i, i + 1, i + 2]
            xs, ys, zs = sx[ids], syy[ids], z[ids]
            x0, x1 = int(max(0, math.floor(xs.min()))), int(min(CELL - 1, math.ceil(xs.max())))
            y0, y1 = int(max(0, math.floor(ys.min()))), int(min(CELL - 1, math.ceil(ys.max())))
            if x1 < x0 or y1 < y0:
                continue
            area = (xs[1] - xs[0]) * (ys[2] - ys[0]) - (xs[2] - xs[0]) * (ys[1] - ys[0])
            if abs(area) < 1e-6:
                continue
            gx, gy = np.meshgrid(np.arange(x0, x1 + 1) + 0.5, np.arange(y0, y1 + 1) + 0.5)
            w0 = ((xs[1] - gx) * (ys[2] - gy) - (xs[2] - gx) * (ys[1] - gy)) / area
            w1 = ((xs[2] - gx) * (ys[0] - gy) - (xs[0] - gx) * (ys[2] - gy)) / area
            w2 = 1 - w0 - w1
            inside = (w0 >= 0) & (w1 >= 0) & (w2 >= 0)
            if not inside.any():
                continue
            depth = w0 * zs[0] + w1 * zs[1] + w2 * zs[2]
            v = verts[ids]
            col = w0[..., None] * v[0, 3:7] + w1[..., None] * v[1, 3:7] + w2[..., None] * v[2, 3:7]
            if t is not None:
                u = w0 * v[0, 7] + w1 * v[1, 7] + w2 * v[2, 7]
                vv = w0 * v[0, 8] + w1 * v[1, 8] + w2 * v[2, 8]
                h, w = t.shape[:2]
                tu = wrap(np.floor(u * w).astype(int), w, ms)
                tv = wrap(np.floor(vv * h).astype(int), h, mt)
                texel = t[tv, tu].astype(np.float32) / 255
                col = col * texel
            sub = zbuf[y0:y1 + 1, x0:x1 + 1]
            ok = inside & (depth < sub) & (col[..., 3] > 0.3)
            sub[ok] = depth[ok]
            img[y0:y1 + 1, x0:x1 + 1][ok] = np.clip(col[..., :3][ok] * 255, 0, 255)
    return Image.fromarray(img.astype(np.uint8))


def main():
    d = sys.argv[1]
    out = sys.argv[2] if len(sys.argv) > 2 and not sys.argv[2].startswith("--") else os.path.join(d, "sheet.png")
    yaw = float(sys.argv[sys.argv.index("--yaw") + 1]) if "--yaw" in sys.argv else 30.0
    cols = int(sys.argv[sys.argv.index("--cols") + 1]) if "--cols" in sys.argv else 6
    textures = load_textures(os.path.join(d, "textures.bin"))
    files = sorted(glob.glob(os.path.join(d, "mesh_*.bin")))
    cells = []
    for path in files:
        recs, verts = load_mesh(path)
        lo, hi = verts[:, :3].min(0), verts[:, :3].max(0)
        center = np.array([verts[:, 0].mean(), (lo[1] + hi[1]) / 2, verts[:, 2].mean()], np.float32)
        span = max(float((hi - lo).max()) * 1.25, 60.0)
        im = render(recs, verts, textures, yaw, center, span)
        ImageDraw.Draw(im).text((4, 4), os.path.basename(path)[5:9], fill=(255, 255, 0))
        cells.append(im)
    rows = (len(cells) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * CELL, max(1, rows) * CELL))
    for i, im in enumerate(cells):
        sheet.paste(im, ((i % cols) * CELL, (i // cols) * CELL))
    sheet.save(out)
    print(out, len(cells))


if __name__ == "__main__":
    main()
