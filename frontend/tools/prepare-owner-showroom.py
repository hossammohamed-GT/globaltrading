"""Extract owner-supplied showroom layers and remove dark-matte spill for white mode."""
from pathlib import Path
from html.parser import HTMLParser
from io import BytesIO
import argparse
import base64
import numpy as np
from PIL import Image, ImageFilter

parser = argparse.ArgumentParser()
parser.add_argument('source', type=Path)
parser.add_argument('white_scene', type=Path)
args = parser.parse_args()
ROOT = Path(__file__).resolve().parents[1]
DEST = ROOT / 'public/images/showroom-intro'
DEST.mkdir(parents=True, exist_ok=True)
images = {}
class Extract(HTMLParser):
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == 'img' and attrs.get('src', '').startswith('data:'):
            name = attrs.get('id') or attrs.get('class', '').replace(' ', '-')
            images[name] = Image.open(BytesIO(base64.b64decode(attrs['src'].split(',', 1)[1]))).convert('RGBA')
Extract().feed(args.source.read_text())
full = images['logoFullLock']
pixels = np.asarray(full).astype(float)
rgb = pixels[:, :, :3]
# Dark navy matte contamination is not part of the metallic foreground.
core = (rgb.max(axis=2) > 110) & (pixels[:, :, 3] > 145)
core |= ((rgb.mean(axis=2) > 78) & (rgb.std(axis=2) < 26) & (pixels[:, :, 3] > 190))
mask = Image.fromarray(np.uint8(core) * 255).filter(ImageFilter.MaxFilter(3))
alpha = np.minimum(np.asarray(mask), pixels[:, :, 3]).astype(np.uint8)
alpha[pixels[:, :, 3] < 95] = 0
for name, image in [('logo', full)] + [(f'piece-{i}', images[f'logo-layer-logo-piece-logo-piece-{i}']) for i in range(1, 6)]:
    data = np.asarray(image).copy()
    data[:, :, 3] = np.minimum(data[:, :, 3], alpha)
    cleaned = Image.fromarray(data)
    cleaned.save(DEST / f'{name}.webp', lossless=True, exact=True)
scene = Image.open(args.white_scene).convert('RGB')
scene.save(DEST / 'scene-white.webp', quality=94)
scene.resize((960, 536), Image.Resampling.LANCZOS).save(DEST / 'scene-white-small.webp', quality=90)
# Illustrative detail crops only; category text/icons are real HTML/SVG.
for name, box in [('sanitary', (25, 155, 250, 405)), ('tiles', (235, 235, 410, 445)), ('lighting', (990, 230, 1160, 440)), ('glass', (1160, 180, 1370, 415))]:
    scene.crop(box).resize((320, 280), Image.Resampling.LANCZOS).save(DEST / f'{name}.webp', quality=90)
print('Extracted five owner logo layers, cleaned dark matte, and prepared white architectural assets.')
