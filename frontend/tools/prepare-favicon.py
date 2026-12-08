"""Create tab icons from the original symbol, without redrawing or recoloring it."""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
source = Image.open(ROOT / 'public/brand/global-trading.webp').convert('RGBA')
# The wordmark starts at y=640; use the genuine symbol for small tab sizes.
symbol = source.crop((0, 0, source.width, 640))
symbol = symbol.crop(symbol.getbbox())
side = max(symbol.size)
canvas = Image.new('RGBA', (side + 48, side + 48))
canvas.alpha_composite(symbol, ((canvas.width - symbol.width) // 2, (canvas.height - symbol.height) // 2))
canvas.save(ROOT / 'public/favicon.ico', sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])
canvas.resize((32, 32), Image.Resampling.LANCZOS).save(ROOT / 'public/brand/favicon-32.png')
canvas.resize((180, 180), Image.Resampling.LANCZOS).save(ROOT / 'public/brand/apple-touch-icon.png')
print('Generated transparent symbol-only tab icons from the original artwork.')
