"""Make small JPEG copies of the plog photos for the grids on the site.

Reads every image in public/plog and writes public/plog/thumbs/<name>.jpg,
at most 1200 px on the long side. Skips thumbnails that are already newer
than their photo. Run after adding photos:  npm run thumbs
"""

from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "public" / "plog"
OUT = SRC / "thumbs"
EXTS = {".jpg", ".jpeg", ".png", ".webp"}
MAX_SIDE = 1200

OUT.mkdir(exist_ok=True)
for photo in sorted(SRC.iterdir()):
    if not photo.is_file() or photo.suffix.lower() not in EXTS:
        continue
    thumb = OUT / f"{photo.stem}.jpg"
    if thumb.exists() and thumb.stat().st_mtime >= photo.stat().st_mtime:
        continue
    with Image.open(photo) as im:
        im = ImageOps.exif_transpose(im).convert("RGB")
        im.thumbnail((MAX_SIDE, MAX_SIDE), Image.LANCZOS)
        im.save(thumb, "JPEG", quality=82, optimize=True, progressive=True)
    print(f"{photo.name} -> thumbs/{thumb.name} ({thumb.stat().st_size // 1024} KB)")
