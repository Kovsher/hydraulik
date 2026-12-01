"""Build site media + src/content/works.json from scripts/works.py and research/ig.json.

Usage: ~/Desktop/nudes/research/.venv/bin/python -I scripts/build.py
Needs research/ig.json (fresh: Instagram CDN links expire) and research/stage/covers
(scripts/fetch_covers.py). Raw videos land in research/stage/video; delete research/stage afterwards.
If a source is gone, already-built files in public/media are kept.
"""
import json, os, subprocess, sys, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "scripts"))
from works import CATEGORIES, STILLS, WORKS  # noqa: E402
from PIL import Image, ImageOps  # noqa: E402
import imageio_ffmpeg  # noqa: E402

FF = imageio_ffmpeg.get_ffmpeg_exe()
STAGE = os.path.join(ROOT, "research", "stage")
COVERS = os.path.join(STAGE, "covers")
RAWV = os.path.join(STAGE, "video")
PUB = os.path.join(ROOT, "public", "media")
os.makedirs(RAWV, exist_ok=True)

ig = json.load(open(os.path.join(ROOT, "research", "ig.json")))
ig = json.loads(ig) if isinstance(ig, str) else ig
POSTS = {p["code"]: p for p in ig["posts"]}


def webp(src, dst, max_w):
    if not os.path.exists(src):
        if os.path.exists(dst):
            im = Image.open(dst)
            return im.size
        raise SystemExit(f"missing {src}")
    im = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
    if im.width > max_w:
        im = im.resize((max_w, round(im.height * max_w / im.width)), Image.LANCZOS)
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    im.save(dst, "WEBP", quality=80, method=6)
    return im.size


def fetch(url, dst, tries=4):
    if os.path.exists(dst):
        return
    for attempt in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
            with urllib.request.urlopen(req, timeout=60) as r, open(dst + ".part", "wb") as f:
                while chunk := r.read(1 << 20):
                    f.write(chunk)
            os.rename(dst + ".part", dst)
            return
        except OSError as e:
            print("retry", os.path.basename(dst), e)
    raise SystemExit(f"could not download {dst}")


def clip(src, dst, seconds=30, width=540, audio=True):
    if os.path.exists(dst) and not os.path.exists(src):
        return
    args = [FF, "-y", "-loglevel", "error", "-i", src, "-t", str(seconds),
            "-vf", f"scale={width}:-2:flags=lanczos,fps=30", "-c:v", "libx264", "-profile:v", "high",
            "-preset", "slow", "-crf", "28", "-pix_fmt", "yuv420p", "-movflags", "+faststart"]
    args += ["-c:a", "aac", "-b:a", "64k", "-ac", "1"] if audio else ["-an"]
    subprocess.run(args + [dst], check=True)


out = []
for w in WORKS:
    p = POSTS[w["code"]]
    d = os.path.join(PUB, "works", w["slug"])
    item = {k: w[k] for k in ("slug", "kind", "cat", "title", "note")}
    item["feature"] = bool(w.get("feature"))
    item["ig"] = f"https://www.instagram.com/{'reel' if w['kind'] == 'reel' else 'p'}/{w['code']}/"
    item["date"] = p.get("taken")
    if w["kind"] == "photos":
        item["images"] = []
        for n, i in enumerate(w["imgs"], 1):
            size = webp(os.path.join(COVERS, f"{w['code']}_{i}.jpg"), os.path.join(d, f"{n:02d}.webp"), 1200)
            item["images"].append({"src": f"/media/works/{w['slug']}/{n:02d}.webp", "w": size[0], "h": size[1]})
    else:
        size = webp(os.path.join(COVERS, f"{w['code']}_0.jpg"), os.path.join(d, "cover.webp"), 720)
        item["images"] = [{"src": f"/media/works/{w['slug']}/cover.webp", "w": size[0], "h": size[1]}]
        raw = os.path.join(RAWV, f"{w['code']}.mp4")
        dst = os.path.join(d, "clip.mp4")
        if not os.path.exists(dst):
            fetch(p["media"][0]["video"], raw)
            clip(raw, dst)
        item["video"] = f"/media/works/{w['slug']}/clip.mp4"
        item["videoMB"] = round(os.path.getsize(dst) / 1e6, 2)
    out.append(item)
    print(w["slug"], item.get("videoMB", ""))

# Silent short loop of the newest gold reel for the hero "phone" card.
hero = os.path.join(PUB, "hero-reel.mp4")
if not os.path.exists(hero):
    clip(os.path.join(RAWV, "Dfpi_8NN3ta.mp4"), hero, seconds=12, width=480, audio=False)

stills = {}
for key, name in STILLS.items():
    size = webp(os.path.join(COVERS, f"{key}.jpg"), os.path.join(PUB, "stills", f"{name}.webp"), 1000)
    stills[name] = {"src": f"/media/stills/{name}.webp", "w": size[0], "h": size[1]}

json.dump({"categories": CATEGORIES, "works": out, "stills": stills},
          open(os.path.join(ROOT, "src", "content", "works.json"), "w"), ensure_ascii=False, indent=1)
print("works", len(out), "stills", len(stills))
