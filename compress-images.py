# Compress gallery photos to web-friendly sizes (max width 1200px, q82 JPEG).
import os
from PIL import Image

IMG_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'images')
FILES = [
    'article-testing.jpg', 'article-solar.jpg', 'article-drilling.jpg',
    'article-pumps.jpg', 'article-water-quality.jpg', 'article-maintenance.jpg',
]
MAX_W = 1200

for f in FILES:
    p = os.path.join(IMG_DIR, f)
    if not os.path.exists(p):
        print(f'MISSING {f}')
        continue
    before = os.path.getsize(p) // 1024
    img = Image.open(p).convert('RGB')
    w, h = img.size
    if w > MAX_W:
        img = img.resize((MAX_W, int(h * MAX_W / w)), Image.LANCZOS)
    tmp = p + '.tmp.jpg'
    img.save(tmp, 'JPEG', quality=82, optimize=True, progressive=True)
    os.replace(tmp, p)
    after = os.path.getsize(p) // 1024
    print(f'{f}: {w}x{h} -> {img.size[0]}x{img.size[1]}, {before}KB -> {after}KB')
