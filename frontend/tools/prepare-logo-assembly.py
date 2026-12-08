"""Extract disjoint artwork layers without redrawing or recoloring the supplied mark."""
from collections import deque
from pathlib import Path
from PIL import Image, ImageChops

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / 'public/brand/global-trading.webp'
DEST = ROOT / 'public/brand/assembly'
NAMES = ('architecture', 'foundation', 'silver-orbit', 'blue-orbit', 'global', 'trading')


def prepare():
    source = Image.open(SOURCE).convert('RGBA')
    w, h = source.size
    assert (w, h) == (840, 730), 'Review new source geometry before extraction.'
    alpha = source.getchannel('A').load()
    seen = bytearray(w * h)
    components = []
    for y in range(640):
        for x in range(w):
            if seen[y * w + x] or alpha[x, y] < 50:
                continue
            queue = deque([(x, y)])
            seen[y * w + x] = 1
            points = []
            while queue:
                xx, yy = queue.popleft()
                points.append((xx, yy))
                for nx, ny in ((xx-1, yy), (xx+1, yy), (xx, yy-1), (xx, yy+1)):
                    if 0 <= nx < w and 0 <= ny < 640 and not seen[ny*w+nx] and alpha[nx, ny] >= 50:
                        seen[ny*w+nx] = 1
                        queue.append((nx, ny))
            if len(points) > 1000:
                components.append(points)
    components.sort(key=len, reverse=True)
    assert len(components) == 4, 'Source artwork changed; review semantic extraction.'
    labels = bytearray(w * h)
    queue = deque()
    for points, label in zip(components, (4, 3, 1, 2)):
        for x, y in points:
            labels[y*w+x] = label
            queue.append((x, y))
    while queue:
        x, y = queue.popleft()
        for nx, ny in ((x-1, y), (x+1, y), (x, y-1), (x, y+1)):
            if 0 <= nx < w and 0 <= ny < 640 and not labels[ny*w+nx] and alpha[nx, ny]:
                labels[ny*w+nx] = labels[y*w+x]
                queue.append((nx, ny))
    layers = [Image.new('RGBA', source.size) for _ in NAMES]
    pixels = [layer.load() for layer in layers]
    original = source.load()
    for y in range(h):
        for x in range(w):
            if not alpha[x, y]:
                continue
            label = (5 if x < 400 else 6) if y >= 640 else (labels[y*w+x] or 1)
            pixels[label-1][x, y] = original[x, y]
    DEST.mkdir(parents=True, exist_ok=True)
    composite = Image.new('RGBA', source.size)
    metadata = []
    for name, layer in zip(NAMES, layers):
        path = DEST / f'{name}.webp'
        bounds = layer.getbbox()
        cropped = layer.crop(bounds)
        cropped.save(path, lossless=True, exact=True)
        restored = Image.new('RGBA', source.size)
        restored.paste(Image.open(path).convert('RGBA'), bounds[:2])
        composite = Image.alpha_composite(composite, restored)
        metadata.append({'id': name, 'left': bounds[0] / w * 100, 'top': bounds[1] / h * 100, 'width': (bounds[2] - bounds[0]) / w * 100, 'height': (bounds[3] - bounds[1]) / h * 100})
    assert composite.getchannel('A').tobytes() == source.getchannel('A').tobytes()
    for background in ('white', 'black'):
        base = Image.new('RGBA', source.size, background)
        difference = ImageChops.difference(Image.alpha_composite(base, composite), Image.alpha_composite(base, source))
        assert not difference.convert('RGB').getbbox(), 'Artwork reconstruction must be pixel-identical.'
    import json
    target = ROOT / 'src/app/intro/logo-assembly.ts'
    target.write_text('export const LOGO_PARTS = ' + json.dumps(metadata, indent=2) + ' as const;\n')
    print('Six semantic layers reconstruct the supplied mark exactly on white and black.')


if __name__ == '__main__':
    prepare()
