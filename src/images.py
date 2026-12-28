# python src/images.py : raw PNG -> responsive WebP. The house is toned down slightly to match the daylight of the other photos.
import glob, os
from PIL import Image, ImageEnhance
for f in glob.glob('src/img-raw/*.png'):
    n = os.path.basename(f)[:-4]; i = Image.open(f).convert('RGB')
    i = ImageEnhance.Color(i).enhance(.68 if n == 'haus' else .88)
    for w in (800, 1400): i.resize((w, round(i.height * w / i.width)), Image.LANCZOS).save(f'site/img/{n}-{w}.webp', quality=80, method=6)
