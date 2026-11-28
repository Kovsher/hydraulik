import sys, os, glob
from PIL import Image, ImageDraw
src, out = sys.argv[1], sys.argv[2]
fs = sorted(glob.glob(os.path.join(src, '*.jpg')))
W, H, C = 180, 240, 10
per = 50
for s in range(0, len(fs), per):
    chunk = fs[s:s+per]; rows = (len(chunk)+C-1)//C
    sheet = Image.new('RGB', (W*C, (H+16)*rows), 'white'); dr = ImageDraw.Draw(sheet)
    for i, f in enumerate(chunk):
        im = Image.open(f).convert('RGB'); im.thumbnail((W, H))
        x, y = (i%C)*W, (i//C)*(H+16)
        sheet.paste(im, (x, y)); dr.text((x+2, y+H+2), os.path.basename(f)[:-4], fill='black')
    sheet.save(f'{out}-{s//per}.jpg', quality=70)
