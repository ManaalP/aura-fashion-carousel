#!/usr/bin/env python3
"""
prepare_models.py
Normalizes raw model photos:
- Removes backgrounds (rembg or thresholding for studio whites)
- Crops to bounding box
- Scales every model to identical height (MODEL_H)
- Pastes onto identical transparent canvas (CANVAS_W, CANVAS_H) with feet anchored 20px above bottom
"""
import pathlib
import sys
from PIL import Image, ImageFilter

try:
    from rembg import remove
    HAS_REMBG = True
except ImportError:
    HAS_REMBG = False

SRC = pathlib.Path("public/models-raw")
DST = pathlib.Path("public/models")
CANVAS_W, CANVAS_H = 700, 1500        # identical for every model
MODEL_H = 1440                        # every model rendered at this height
DST.mkdir(parents=True, exist_ok=True)

def process_file(f: pathlib.Path):
    img = Image.open(f).convert("RGBA")
    if HAS_REMBG:
        cut = remove(img)
    else:
        # Fallback background cleaner if rembg is not installed
        datas = img.getdata()
        newData = []
        for item in datas:
            # If pixel is near pure studio white
            if item[0] > 238 and item[1] > 238 and item[2] > 238:
                newData.append((255, 255, 255, 0))
            else:
                newData.append(item)
        img.putdata(newData)
        cut = img

    bbox = cut.getbbox()
    if not bbox:
        print(f"SKIP {f.name}: nothing detected")
        return False
    cut = cut.crop(bbox)
    w, h = cut.size
    ratio = h / max(1, w)
    if ratio < 2.0:
        print(f"WARN {f.name}: aspect {ratio:.2f}, may be cropped or not full-body")
    
    scale = MODEL_H / h
    cut = cut.resize((max(1, round(w * scale)), MODEL_H), Image.LANCZOS)
    if cut.width > CANVAS_W:
        s = CANVAS_W / cut.width
        cut = cut.resize((CANVAS_W, round(cut.height * s)), Image.LANCZOS)

    canvas = Image.new("RGBA", (CANVAS_W, CANVAS_H), (0, 0, 0, 0))
    x = (CANVAS_W - cut.width) // 2
    y = CANVAS_H - cut.height - 20    # 20px bottom margin = shared floor line
    canvas.paste(cut, (x, y), cut)
    canvas.save(DST / f"{f.stem}.png", optimize=True)
    print(f"OK   {f.name} -> {cut.size}")
    return True

if __name__ == "__main__":
    count = 0
    for f in sorted(SRC.glob("*.*")):
        if f.suffix.lower() in [".png", ".jpg", ".jpeg", ".webp"]:
            if process_file(f):
                count += 1
    print(f"Finished processing {count} models.")
