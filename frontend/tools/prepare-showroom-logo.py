"""Fit the prior agent-created mark into the owner's symbol/title slots without resampling."""
from pathlib import Path
import json
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
DEST = ROOT / 'public/brand/intro-mark'
# Bounds of the recovered source crops in the prior 840 x 590 material canvas.
BOUNDS = {
    'architecture': (238, 4), 'foundation': (329, 260),
    'silver-orbit': (127, 129), 'blue-orbit': (294, 66),
    'global': (5, 520), 'trading': (414, 521),
}
original = Image.open(DEST / 'mark.webp').convert('RGBA')
metadata = []
for group, names in [('symbol', list(BOUNDS)[:4]), ('wordmark', list(BOUNDS)[4:])]:
    canvas = Image.new('RGBA', original.size)
    for name in names:
        canvas.alpha_composite(Image.open(DEST / f'{name}.webp').convert('RGBA'), BOUNDS[name])
    bounds = canvas.getbbox()
    cropped = canvas.crop(bounds)
    cropped.save(DEST / f'{group}.webp', lossless=True, exact=True)
    rebuilt = Image.new('RGBA', cropped.size)
    for name in names:
        image = Image.open(DEST / f'{name}.webp').convert('RGBA')
        x, y = BOUNDS[name][0] - bounds[0], BOUNDS[name][1] - bounds[1]
        rebuilt.alpha_composite(image, (x, y))
        metadata.append(dict(id=name, group=group, left=x/cropped.width*100, top=y/cropped.height*100, width=image.width/cropped.width*100, height=image.height/cropped.height*100))
    assert np.array_equal(np.asarray(cropped), np.asarray(rebuilt))
    print(group, cropped.size, 'pixel-identical layer handoff')
# The old complete canvas is not served by the new component.
(ROOT / 'src/app/intro/showroom-logo-parts.ts').write_text('export const SHOWROOM_LOGO_PARTS = ' + json.dumps(metadata, indent=2) + ' as const;\n')
