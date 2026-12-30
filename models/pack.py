# Everything the page needs to know about the models, in one small file: quantised meshes, gzipped, then WebP textures.
# python pack.py <folder written by rig.py> <ground textures> <models/pack> [names]
# With names, only those are added, or changed if they were the last to come in: nobody else's bytes move.
import sys, os, json, gzip, io, numpy as np
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from joints import BODY, THING, bones
RAW, TEX, OUT = sys.argv[1:4]; ADD = sys.argv[4:]

def spread(im, uv, idx):
    """Bleed the colour of every island into the black around it, so far-away textures do not get dark seams."""
    n = im.width; m = Image.new('L', (n, n)); g = ImageDraw.Draw(m)
    for t in (uv[idx.reshape(-1, 3)] * n): g.polygon([tuple(p) for p in t], fill=255, outline=255)
    a = np.asarray(im.convert('RGB')).astype('f4'); k = (np.asarray(m) > 0).astype('f4')[..., None]
    lev = [(a * k, k)]
    while lev[-1][0].shape[0] > 1:
        c, w = lev[-1]; h = c.shape[0] // 2; q = lambda x: x[:h * 2, :h * 2].reshape(h, 2, h, 2, -1).sum((1, 3)); lev.append((q(c), q(w)))
    out = lev[-1][0] / np.maximum(lev[-1][1], 1e-6)
    for c, w in reversed(lev[:-1]):
        up = out.repeat(2, 0).repeat(2, 1); up = np.pad(up, ((0, c.shape[0] - up.shape[0]), (0, c.shape[1] - up.shape[1]), (0, 0)), 'edge'); out = np.where(w > 0, c / np.maximum(w, 1e-6), up)
    return Image.fromarray(np.clip(out, 0, 255).astype('u1'))

mesh, tex, head, pics = io.BytesIO(), io.BytesIO(), {}, {}
if ADD:
    had = json.load(open(os.path.join(OUT, 'index.json'))); head, pics = had['mesh'], had['tex']
    mesh.write(gzip.decompress(open(os.path.join(OUT, 'models.bin'), 'rb').read())); tex.write(open(os.path.join(OUT, 'textures.bin'), 'rb').read())
    again = [n for n in ADD if n in head]
    if again:  # a new body for somebody who is already in: only whoever came last can be taken out
        m, t = min(head.pop(n)['p'] for n in again), min(pics.pop(n)[0] for n in again)
        if any(h[k] > m for h in head.values() for k in 'pquibw' if k in h) or any(p[0] > t for p in pics.values()): sys.exit(f'somebody comes after {again}. Pack everything again instead.')
        mesh.truncate(m); mesh.seek(m); tex.truncate(t); tex.seek(t)
def put(b):
    while mesh.tell() % 4: mesh.write(b'\0')
    at = mesh.tell(); mesh.write(b); return at
def picture(name, im, q):
    b = io.BytesIO(); im.save(b, 'WEBP', quality=q, method=6); pics[name] = [tex.tell(), len(b.getvalue())]; tex.write(b.getvalue()); return len(b.getvalue())

for name, c in {**BODY, **THING}.items():
    if ADD and name not in ADD: continue
    f = os.path.join(RAW, name + '.npz')
    if not os.path.exists(f): print('missing', name); continue
    d = np.load(f); P = d['pos'].astype('f8'); uv = d['uv']; idx = d['idx']
    if name in BODY: P = P * c['m']
    lo, hi = P.min(0), P.max(0); span = np.maximum(hi - lo, 1e-6); n = len(P)
    h = dict(n=n, t=len(idx), lo=[round(float(v), 4) for v in lo], hi=[round(float(v), 4) for v in hi])
    h['p'] = put(np.round((P - lo) / span * 65535).astype('<u2').tobytes())
    h['q'] = put(np.round(d['nor'] * 127).astype('i1').tobytes())
    h['u'] = put(np.round(np.clip(uv, 0, 1) * 65535).astype('<u2').tobytes())
    h['i'] = put(idx.astype('<u2').tobytes())
    if 'w' in d:
        W = d['w']; o = np.argsort(-W, 1)[:, :4]; w = np.take_along_axis(W, o, 1); w = np.round(w / w.sum(1, keepdims=True) * 255).astype('i4'); w[:, 0] += 255 - w.sum(1)
        h['b'] = put(o.astype('u1').tobytes()); h['w'] = put(w.astype('u1').tobytes())
        c = bones(c); m = c['m']; J = lambda p, s=1: [round(p[0] * s * m, 4), round(p[1] * m, 4), round(p[2] * m, 4)]; far = c.get('stretch', 1); x0 = c['sh'][0] + .03
        L = lambda p: ((x0 + (p[0] - x0) * far) if p[0] > x0 else p[0], p[1], p[2])
        mid = lambda k: [0, round(c[k][0] * m, 4), round(c[k][1] * m, 4)]
        h['j'] = [mid('hip'), mid('chest'), mid('neck')] + [q for s in (1, -1) for q in (J(L(c['sh']), s), J(L(c['el']), s), J(L(c['wr']), s))] + [q for s in (1, -1) for q in (J(c['leg'], s), J(c['knee'], s), J(c['ank'], s))]
    im = Image.open(os.path.join(RAW, name + '.png')).convert('RGB'); s = c['tex']; big = max(1024, s); im = im.resize((big, big), Image.LANCZOS) if im.width > big else im
    size = picture(name, spread(im, uv, idx).resize((s, s), Image.LANCZOS), 82)
    head[name] = h; print(f'{name:10} {n:5} verts {len(idx)//3:5} tris  tex {size//1024} KB')
for k, f in () if ADD else (('soil', 'soil1'), ('meadow', 'meadow'), ('asphalt', 'asphalt'), ('shore', 'shore'), ('turf', 'turf'), ('snow', 'snow')): print(k, picture('ground-' + k, Image.open(os.path.join(TEX, f + '.png')).convert('RGB'), 80) // 1024, 'KB')
z = gzip.compress(mesh.getvalue(), 9); t = tex.getvalue(); os.makedirs(OUT, exist_ok=True)
open(os.path.join(OUT, 'models.bin'), 'wb').write(z); open(os.path.join(OUT, 'textures.bin'), 'wb').write(t)
json.dump({'mesh': head, 'tex': pics}, open(os.path.join(OUT, 'index.json'), 'w'), separators=(',', ':'))
print('meshes', len(mesh.getvalue()) // 1024, 'KB ->', len(z) // 1024, 'KB; textures', len(t) // 1024, 'KB')
