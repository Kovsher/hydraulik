import sys, glob
from PIL import Image
fs = sorted(glob.glob(sys.argv[1])); out = sys.argv[2]; cols = int(sys.argv[3]) if len(sys.argv) > 3 else 2
w = 720; ims = [Image.open(f).convert('RGB') for f in fs]
ims = [im.resize((w, round(im.height * w / im.width))) for im in ims]
h = max(im.height for im in ims); rows = (len(ims) + cols - 1) // cols
s = Image.new('RGB', (w * cols, h * rows), 'white')
for i, im in enumerate(ims): s.paste(im, ((i % cols) * w, (i // cols) * h))
s.save(out, quality=70)
