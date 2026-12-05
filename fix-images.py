# fix-images.py - assign the best photo to each gallery slot, fix sideways
# orientation, crop the AI watermark, and try one Pollinations image for solar.
import os, io, urllib.parse, urllib.request
from PIL import Image

ROOT = os.path.dirname(os.path.abspath(__file__))
IMG = os.path.join(ROOT, 'images')
MAX_W = 1200

def load(name):
    return Image.open(os.path.join(IMG, name)).convert('RGB')

def rot90cw(img):
    # job photos lost their EXIF tag when recompressed; pixels are sideways.
    # original orientation "upper-right" (6) = rotate 90 deg CW to display.
    return img.transpose(Image.ROTATE_270)

def save(img, name):
    w, h = img.size
    if w > MAX_W:
        img = img.resize((MAX_W, int(h * MAX_W / w)), Image.LANCZOS)
    w, h = img.size
    if h > 1500:
        img = img.resize((int(w * 1500 / h), 1500), Image.LANCZOS)
    p = os.path.join(IMG, name)
    img.save(p, 'JPEG', quality=82, optimize=True, progressive=True)
    print(f'{name}: {img.size[0]}x{img.size[1]}, {os.path.getsize(p)//1024}KB')

# --- read all sources into memory BEFORE overwriting any target ---
testing = load('article-testing.jpg')                # AI weir technician
rig     = rot90cw(load('article-solar.jpg'))         # rig + excavator + 2 workers
orange  = rot90cw(load('article-drilling.jpg'))      # orange electrical box (fallback)
vfd     = rot90cw(load('article-pumps.jpg'))         # green VFD control box
black   = rot90cw(load('article-water-quality.jpg')) # black pump unit + worker
trench  = load('spare-job7.jpg')                     # trench + worker (upright)

# crop pollinations watermark (bottom ~6%)
w, h = testing.size
testing = testing.crop((0, 0, w, int(h * 0.94)))

save(testing, 'article-testing.jpg')
save(rig,     'article-drilling.jpg')
save(vfd,     'article-pumps.jpg')
save(black,   'article-water-quality.jpg')
save(trench,  'article-maintenance.jpg')

# --- one Pollinations attempt for the solar slot (quota has had hours to reset) ---
prompt = ('Photorealistic photograph of a solar-powered borehole pump installation: '
          'a neat array of blue photovoltaic solar panels tilted on a steel frame next to a '
          'borehole pump house with a stainless steel pump controller box on the wall, a white '
          'water tank on a stand, black LDPE piping across red dirt ground, clear deep blue '
          'sky, harsh midday African sun, rural farm setting, vivid colors, highly detailed')
url = ('https://image.pollinations.ai/prompt/' + urllib.parse.quote(prompt) +
       '?width=768&height=1024&seed=202&nologo=true&model=flux')
try:
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    data = urllib.request.urlopen(req, timeout=180).read()
    if len(data) > 20000 and data[:2] == b'\xff\xd8':
        save(Image.open(io.BytesIO(data)).convert('RGB'), 'article-solar.jpg')
        print('article-solar.jpg: pollinations OK')
    else:
        raise ValueError(f'bad response ({len(data)} bytes)')
except Exception as e:
    print('solar pollinations failed:', e, '-> using electrical-box fallback')
    save(orange, 'article-solar.jpg')

print('done')
