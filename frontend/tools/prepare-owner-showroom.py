"""Extract the owner's original showroom media without recompression or recoloring."""
import argparse
import base64
import hashlib
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DEST = ROOT / 'public/images/showroom-intro'
parser = argparse.ArgumentParser()
parser.add_argument('source', type=Path)
args = parser.parse_args()
DEST.mkdir(parents=True, exist_ok=True)
# Remove superseded white-mode and owner-logo runtime assets if present.
for stale in ['scene-white.webp', 'scene-white-small.webp', 'logo.webp', *[f'piece-{i}.webp' for i in range(1, 6)]]:
    (DEST / stale).unlink(missing_ok=True)

class Extract(HTMLParser):
    def __init__(self):
        super().__init__()
        self.card = 0
        self.saved = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag != 'img' or not attrs.get('src', '').startswith('data:'):
            return
        name = {'scene-base': 'scene-original', 'textUae': 'text-uae', 'textTagline': 'text-tagline'}.get(attrs.get('id') or attrs.get('class'))
        if attrs.get('class') == 'division-card-img':
            name = ('sanitary', 'tiles', 'lighting', 'glass')[self.card]
            self.card += 1
        if not name:
            return
        mime, encoded = attrs['src'].split(',', 1)
        assert mime == 'data:image/webp;base64'
        data = base64.b64decode(encoded)
        path = DEST / f'{name}.webp'
        path.write_bytes(data)
        assert hashlib.sha256(path.read_bytes()).digest() == hashlib.sha256(data).digest()
        self.saved.append(name)
        print(name, len(data), hashlib.sha256(data).hexdigest())

extract = Extract()
extract.feed(args.source.read_text())
assert len(extract.saved) == 7
print('Seven original media assets extracted byte-for-byte; owner logo layers intentionally excluded.')
