import json, sys, os, urllib.request, concurrent.futures as cf
d = json.load(open(sys.argv[1])); d = json.loads(d) if isinstance(d, str) else d
out = sys.argv[2]
own = [p for p in d['posts'] if p.get('user') == 'siarheihydraulik']
jobs = []
for p in own:
    for i, m in enumerate(p['media']):
        if m.get('img'): jobs.append((m['img'], os.path.join(out, f"{p['code']}_{i}.jpg")))
def get(j):
    u, f = j
    if os.path.exists(f): return
    try:
        req = urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0'})
        open(f, 'wb').write(urllib.request.urlopen(req, timeout=30).read())
    except Exception as e: print('ERR', f, e)
with cf.ThreadPoolExecutor(8) as ex: list(ex.map(get, jobs))
print(len(jobs))
