"""Create transparent packet photos without redrawing printed labels.
Run with a Python environment containing rembg[cpu], Pillow and numpy.
Original JPEGs are preserved. Only the alpha channel is generated.
"""
from pathlib import Path
import numpy as np
from PIL import Image
from rembg import new_session, remove

root = Path(__file__).resolve().parents[1]
session = new_session('u2netp')
for source in sorted((root / 'assets/source-products').glob('organic-*.jpg')):
    original = Image.open(source).convert('RGB')
    mask = remove(original, session=session, only_mask=True).convert('L')
    # Keep label interiors fully opaque; retain antialiasing at packet edges.
    alpha = np.asarray(mask).copy()
    alpha[alpha >= 220] = 255
    alpha[alpha <= 15] = 0
    result = original.convert('RGBA')
    result.putalpha(Image.fromarray(alpha))
    assert np.array_equal(np.asarray(result)[:, :, :3], np.asarray(original))
    bounds = result.getchannel('A').getbbox()
    if bounds:
        left, top, right, bottom = bounds
        padding = round(max(right - left, bottom - top) * 0.04)
        result = result.crop((left - padding, top - padding, right + padding, bottom + padding))
    destination = root / 'public/assets/images' / source.with_suffix('.png').name
    result.save(destination, optimize=True)
    print(source.with_suffix('.png').name, flush=True)
