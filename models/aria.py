# Aria was made for something else, thin and with ink lines painted on. This gives her the build and the colours of the rest of the cast.
# python models/aria.py <folder written by rig.py>   (between rig.py and pack.py; reads aria.npz and aria.png, writes over them, keeps the originals as *.thin)
import sys, os, shutil, numpy as np
from PIL import Image, ImageDraw, ImageFilter
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from joints import BODY
A = sys.argv[1]; c = BODY['aria']
for f in ('aria.npz', 'aria.png'):
    if not os.path.exists(os.path.join(A, f + '.thin')): shutil.copy(os.path.join(A, f), os.path.join(A, f + '.thin'))
with open(os.path.join(A, 'aria.npz.thin'), 'rb') as f: d = dict(np.load(f))
P, W, uv, idx = d['pos'].astype('f8'), d['w'], d['uv'], d['idx'].reshape(-1, 3)

def fat(P, pts, k, w):
    """Away from a bent line, by k. `w`: how much each point belongs to it."""
    best = np.full(len(P), 9.); near = np.zeros_like(P)
    for a, b in zip(pts, pts[1:]):
        a, b = np.array(a), np.array(b); t = np.clip(((P - a) @ (b - a)) / ((b - a) @ (b - a)), 0, 1)[:, None]; q = a + t * (b - a); r = np.linalg.norm(P - q, axis=1); m = r < best; best[m] = r[m]; near[m] = q[m]
    return P + (P - near) * (k - 1) * w[:, None]

y = P[:, 1].copy()
for s, arm, leg in ((1, (3, 4), (7, 8)), (-1, (5, 6), (9, 10))):
    L = lambda p: (p[0] * s, p[1], p[2])
    wr, el = np.array(L(c['wr'])), np.array(L(c['el'])); tip = wr + (wr - el) * .8
    a = W[:, list(arm)].sum(1); out = np.clip(((P - wr) @ (wr - el)) / ((wr - el) @ (wr - el)) * 4 + .5, 0, 1)
    P = fat(P, [L(c['sh']), el, wr, tip], 1.22, a * (1 - out)); P = fat(P, [L(c['sh']), el, wr, tip], 1.32, a * out)
    g = W[:, list(leg)].sum(1); foot = np.clip((.21 - y) / .03, 0, 1)
    P = fat(P, [L(c['leg']), L(c['knee']), L(c['ank']), (c['ank'][0] * s, .0, c['ank'][2])], 1.16, g); P = fat(P, [L(c['knee']), L(c['ank']), (c['ank'][0] * s, .0, c['ank'][2])], 1.22, g * foot)
    P[:, 0] += s * .012 * g
# The head, and the hair that hangs from it, about the base of the neck.
n = np.array([0, c['neck'][0] - .02, 0]); h = np.clip((y - (n[1] - .12)) / .16, 0, 1) * np.maximum(W[:, 2], (y > n[1] - .12) * (W[:, [3, 4, 5, 6]].sum(1) < .2) * .75)
P = P + (P - n) * .2 * h[:, None]
P[:, 1] -= P[:, 1].min(); d['pos'] = P.astype('f4'); np.savez(os.path.join(A, 'aria.npz'), **d)

im = Image.open(os.path.join(A, 'aria.png.thin')).convert('RGB').filter(ImageFilter.MedianFilter(7)); N = im.width; t = np.asarray(im).astype('f4')
r, g, b = t[..., 0], t[..., 1], t[..., 2]; l = t @ (.3, .59, .11)
# The faded shirt becomes the blue everybody wears.
k = np.clip((b - r - 14) / 16, 0, 1) * np.clip((175 - l) / 40, 0, 1); blue = np.stack([l * .34, l * .66, l * 1.75], -1); t = t * (1 - k[..., None]) + blue * k[..., None]
# Boots.
TOP = .185
m = Image.new('L', (N, N)); q = ImageDraw.Draw(m)
for f in idx[(y[idx] < TOP).any(1)]:  # a triangle across the edge is cut along it
    cut = []
    for i, k in zip(f, np.roll(f, -1)):
        if y[i] < TOP: cut.append(tuple(uv[i] * N))
        if (y[i] < TOP) != (y[k] < TOP): e = (TOP - y[i]) / (y[k] - y[i]); cut.append(tuple((uv[i] + (uv[k] - uv[i]) * e) * N))
    q.polygon(cut, fill=255, outline=255)
k = (np.asarray(m.filter(ImageFilter.MaxFilter(5))) / 255.)[..., None]; boot = np.stack([l * .2 + 14, l * .19 + 14, l * .22 + 20], -1); t = t * (1 - k) + boot * k
Image.fromarray(np.clip(t, 0, 255).astype('u1')).save(os.path.join(A, 'aria.png')); print('aria', N, P.min(0).round(3), P.max(0).round(3))
