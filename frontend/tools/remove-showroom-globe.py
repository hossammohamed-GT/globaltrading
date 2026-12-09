"""Remove the baked-in earth-like globe from the owner showroom backdrop.

The owner-supplied ``scene-original.webp`` backdrop ships with a static
earth-like globe painted at the same position as the rotating canvas globe
portal. That static globe peeks above the rotating globe and must be removed
completely. The globe is a bright-rimmed disc centred on the portal; we
inpaint it by extending the local surrounding background inward (per-angle
directional sampling), so the rotating canvas globe remains the only globe.

Usage:
    python3 frontend/tools/remove-showroom-globe.py <scene.webp>
"""
import argparse
import math
from pathlib import Path

from PIL import Image

# Portal/globe geometry in the 1672x941 source scene (matches showroom CSS).
SCENE_W, SCENE_H = 1672, 941
GLOBE_CX = 836          # portal centre x (left 27.512% + width 44.976%/2)
GLOBE_CY = 394          # portal centre y (top 1.913% + height 79.915%/2)
GLOBE_R = 398           # inpaint radius: covers the static globe + its rim
SAMPLE_R = 410          # per-angle background sample radius (just outside rim)
SOFT = 10               # soft-edge blend width (px) to avoid a hard seam


def sample_background(px, cx, cy, r):
    """Per-angle background colour just outside the globe rim."""
    samples = []
    for angle in range(360):
        rad = math.radians(angle)
        dx, dy = math.cos(rad), -math.sin(rad)
        # Clamp the sample ray to the image bounds.
        max_r = 1e9
        if dx > 1e-9:
            max_r = min(max_r, (SCENE_W - 1 - cx) / dx)
        elif dx < -1e-9:
            max_r = min(max_r, (0 - cx) / dx)
        if dy > 1e-9:
            max_r = min(max_r, (SCENE_H - 1 - cy) / dy)
        elif dy < -1e-9:
            max_r = min(max_r, (0 - cy) / dy)
        r_use = min(r, max_r)
        x = int(cx + dx * r_use)
        y = int(cy + dy * r_use)
        if 0 <= x < SCENE_W and 0 <= y < SCENE_H:
            samples.append(px[x, y])
        else:
            samples.append((10, 16, 28))
    return samples


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('scene', type=Path)
    args = parser.parse_args()

    im = Image.open(args.scene).convert('RGB')
    if im.size != (SCENE_W, SCENE_H):
        raise SystemExit(f'expected {SCENE_W}x{SCENE_H} scene, got {im.size}')
    px = im.load()
    samples = sample_background(px, GLOBE_CX, GLOBE_CY, SAMPLE_R)

    out = im.copy()
    op = out.load()
    for y in range(SCENE_H):
        for x in range(SCENE_W):
            d = math.hypot(x - GLOBE_CX, y - GLOBE_CY)
            if d > GLOBE_R + SOFT:
                continue
            if d <= GLOBE_R - SOFT:
                t = 1.0
            else:
                t = (GLOBE_R + SOFT - d) / (2 * SOFT)
                t = max(0.0, min(1.0, t))
            if t <= 0:
                continue
            angle = int(math.degrees(math.atan2(-(y - GLOBE_CY), x - GLOBE_CX)) % 360)
            sample = samples[angle]
            if t >= 1:
                op[x, y] = sample
            else:
                original = px[x, y]
                op[x, y] = tuple(
                    int(original[i] * (1 - t) + sample[i] * t) for i in range(3)
                )

    out.save(args.scene)
    print(f'removed static earth globe from {args.scene} '
          f'(centre {GLOBE_CX},{GLOBE_CY} r={GLOBE_R})')


if __name__ == '__main__':
    main()
