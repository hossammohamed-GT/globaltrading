"""Prepare a relief-lit material study using the supplied logo's exact alpha shapes."""
import json
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
DEST = ROOT / 'public/brand/reveal'
DEST.mkdir(parents=True, exist_ok=True)
metadata = json.loads((ROOT / 'src/app/intro/logo-assembly.ts').read_text().split('= ', 1)[1].split(' as const')[0].strip().rstrip(';'))
parts = []
composite = Image.new('RGBA', (840, 590))
for part in metadata:
    source = Image.open(ROOT / f"public/brand/assembly/{part['id']}.webp").convert('RGBA')
    x, y = round(part['left'] * 8.4), round(part['top'] * 7.3)
    if part['id'] in ('global', 'trading'):
        y -= 142
    else:
        source = source.resize((round(source.width * .8), round(source.height * .8)), Image.Resampling.LANCZOS)
        x, y = round(x * .8 + 84), round(y * .8)
    alpha = source.getchannel('A')
    yy, xx = np.mgrid[:source.height, :source.width]
    gy = (yy + y) / 590
    gx = (xx + x) / 840
    if part['id'] == 'blue-orbit':
        stops = [(0, (4,35,91)), (.22,(12,110,209)), (.39,(15,189,255)), (.52,(4,55,132)), (.66,(8,130,225)), (1,(0,32,83))]
    elif part['id'] in ('architecture', 'foundation'):
        stops = [(0,(230,244,255)), (.16,(250,252,255)), (.3,(172,207,226)), (.43,(32,132,193)), (.65,(8,63,127)), (1,(9,45,90))]
    else:
        stops = [(0,(243,248,253)), (.3,(175,189,199)), (.45,(255,247,231)), (.63,(164,176,188)), (.85,(247,243,232)), (1,(126,143,158))]
    colors = np.stack([np.interp(gy, [p[0] for p in stops], [p[1][c] for p in stops]) for c in range(3)], axis=-1)
    # Alpha-derived bevel; no generated replacement geometry.
    height = np.asarray(alpha.filter(ImageFilter.GaussianBlur(1.3)), dtype=float) / 255
    dy, dx = np.gradient(height)
    light = np.clip((-dx - dy) * 170, -90, 115)
    colors += light[...,None] + (np.sin(gx * 13 + gy * 5) * 8)[...,None]
    material = Image.fromarray(np.uint8(np.clip(colors, 0, 255))).convert('RGBA')
    material.putalpha(alpha)
    layer = Image.new('RGBA', composite.size)
    layer.alpha_composite(material, (x, y))
    composite.alpha_composite(layer)
    bounds = layer.getbbox()
    layer.crop(bounds).save(DEST / f"{part['id']}.webp", lossless=True, exact=True)
    parts.append(dict(id=part['id'], left=bounds[0]/8.4, top=bounds[1]/5.9, width=(bounds[2]-bounds[0])/8.4, height=(bounds[3]-bounds[1])/5.9))
composite.save(DEST / 'mark.webp', lossless=True, exact=True)
# Dark-steel wordmark for the bright scene; all alpha/geometry is unchanged.
light = np.asarray(composite).copy()
light[500:, :, :3] = np.uint8(light[500:, :, :3].astype(float) * .32)
Image.fromarray(light).save(DEST / 'mark-light.webp', lossless=True, exact=True)
for name in ('global', 'trading'):
    image = np.asarray(Image.open(DEST / f'{name}.webp').convert('RGBA')).copy()
    image[:, :, :3] = np.uint8(image[:, :, :3].astype(float) * .32)
    Image.fromarray(image).save(DEST / f'{name}-light.webp', lossless=True, exact=True)
(ROOT / 'src/app/intro/reveal-parts.ts').write_text('export const REVEAL_PARTS = ' + json.dumps(parts, indent=2) + ' as const;\n')
rebuilt = Image.new('RGBA', composite.size)
for part in parts:
    image = Image.open(DEST / f"{part['id']}.webp")
    rebuilt.alpha_composite(image, (round(part['left']*8.4), round(part['top']*5.9)))
assert np.array_equal(np.asarray(rebuilt), np.asarray(composite))
rebuilt_light = Image.new('RGBA', composite.size)
for part in parts:
    name = part['id'] + ('-light' if part['id'] in ('global', 'trading') else '')
    image = Image.open(DEST / f'{name}.webp')
    rebuilt_light.alpha_composite(image, (round(part['left']*8.4), round(part['top']*5.9)))
assert np.array_equal(np.asarray(rebuilt_light), light)
print('Six relief-lit source-shape layers reconstruct both settled material studies exactly.')
