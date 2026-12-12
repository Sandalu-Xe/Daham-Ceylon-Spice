"""Generate transparent WebP card thumbnails; preserve original PNGs for full-size views."""
from pathlib import Path
from PIL import Image

root = Path(__file__).resolve().parents[1]
images = root / 'public/images'
out = images / 'optimized'
out.mkdir(exist_ok=True)
files = sorted(images.glob('*.png'))
original_bytes = sum(p.stat().st_size for p in files)
for source in files:
    for width in (480, 960):
        image = Image.open(source).convert('RGBA')
        image.thumbnail((width, width), Image.Resampling.LANCZOS)
        image.save(out / f'{source.stem}-{width}.webp', 'WEBP', lossless=True, method=6)
print(f'Full-resolution PNG bytes: {original_bytes:,}')
for width in (480, 960):
    total = sum(p.stat().st_size for p in out.glob(f'*-{width}.webp'))
    print(f'{width}px WebP bytes: {total:,} ({100 * (1 - total / original_bytes):.1f}% smaller)')
