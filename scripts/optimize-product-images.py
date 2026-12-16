"""Create lightweight local previews without changing original product or certificate files.

Requires Pillow. Run again whenever original media is replaced.
"""
from pathlib import Path
from PIL import Image

root = Path(__file__).resolve().parents[1]
assets = root / 'public/assets'
images = assets / 'images'
out = images / 'optimized'
out.mkdir(exist_ok=True)
before = sum(p.stat().st_size for p in out.glob('*.webp'))
for source in sorted(images.glob('*.png')):
    widths = (192,) if source.stem == 'logo' else (320, 480, 960)
    for width in widths:
        with Image.open(source) as original:
            image = original.convert('RGBA')
            image.thumbnail((width, width), Image.Resampling.LANCZOS)
            image.save(out / f'{source.stem}-{width}.webp', 'WEBP', quality=86, method=6)
for source in sorted(images.glob('*.jpg')):
    for width in (960, 1920):
        with Image.open(source) as original:
            image = original.convert('RGB')
            image.thumbnail((width, width), Image.Resampling.LANCZOS)
            image.save(out / f'{source.stem}-{width}.webp', 'WEBP', quality=82, method=6)
for source in sorted((assets / 'certificates').glob('*.jpg')):
    for width in (600, 1200):
        with Image.open(source) as original:
            image = original.convert('RGB')
            image.thumbnail((width, width * 2), Image.Resampling.LANCZOS)
            image.save(source.with_name(f'{source.stem}-{width}.webp'), 'WEBP', quality=90, method=6)
after = sum(p.stat().st_size for p in out.glob('*.webp'))
print(f'Image previews: {before:,} → {after:,} bytes')
