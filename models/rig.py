# Blender, headless: a model as it left Tripo becomes a light mesh with a skeleton.
# blender -b -P models/rig.py -- <folder with r9-*.glb> <output folder> [names...]
import bpy, bmesh, sys, os, math, numpy as np
from mathutils import Vector
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from joints import BODY, THING, build
a = sys.argv[sys.argv.index('--') + 1:]; SRC, OUT, ONLY = a[0], a[1], a[2:]
V = lambda p: Vector((p[0], -p[2], p[1]))  # glTF to Blender

def load(name, glb=None):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=os.path.join(SRC, f'r9-{glb or name}.glb'))
    obs = [o for o in bpy.context.scene.objects if o.type == 'MESH']
    bpy.ops.object.select_all(action='DESELECT')
    for o in obs: o.select_set(True)
    bpy.context.view_layer.objects.active = obs[0]
    if len(obs) > 1: bpy.ops.object.join()
    bpy.ops.object.parent_clear(type='CLEAR_KEEP_TRANSFORM'); bpy.ops.object.transform_apply()
    o = bpy.context.view_layer.objects.active
    im = next((i for i in bpy.data.images if 'basecolor' in i.name.lower()), None) or bpy.data.images[0]
    im.filepath_raw = os.path.join(OUT, name + '.png'); im.file_format = 'PNG'; im.save()
    if o.data.has_custom_normals: bpy.ops.mesh.customdata_custom_splitnormals_clear()
    bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=2e-4); bm.to_mesh(o.data); bm.free()
    return o

def thin(o, tris, face=None):
    n = len(o.data.polygons)
    if face and n > 10 * tris:  # eyes and a mouth are worth more triangles than a shirt: everything above this height, in front of this depth
        thin(o, 10 * tris); n = len(o.data.polygons)
        g = o.vertex_groups.new(name='rest'); ahead = [v.index for v in o.data.vertices if v.co.z > face[0] and -v.co.y > face[1]]; g.add(range(len(o.data.vertices)), 1, 'REPLACE'); g.add(ahead, .5, 'REPLACE')
        m = o.modifiers.new('d', 'DECIMATE'); m.ratio = tris / n; m.use_collapse_triangulate = True; m.vertex_group = 'rest'; m.vertex_group_factor = face[2]
        bpy.ops.object.modifier_apply(modifier='d'); o.vertex_groups.clear()
        k = sum(1 for f in o.data.polygons if f.center.z > face[0] and -f.center.y > face[1]); print('  face', k, 'of', len(o.data.polygons))
    elif n > tris:
        m = o.modifiers.new('d', 'DECIMATE'); m.ratio = tris / n; m.use_collapse_triangulate = True
        bpy.ops.object.modifier_apply(modifier='d')

def raster(tris, vals, out, seen):
    """Fills `out` with whatever each corner holds, triangle by triangle."""
    for q, v in zip(tris, vals):
        (x0, y0), (x1, y1) = np.maximum(np.floor(q.min(0)), 0).astype(int), np.ceil(q.max(0)).astype(int); X, Y = np.meshgrid(np.arange(x0, min(x1 + 1, out.shape[1])), np.arange(y0, min(y1 + 1, out.shape[0])))
        a, b, c = q; d, e = b - a, c - a; D = d[0] * e[1] - d[1] * e[0]
        if abs(D) < 1e-9 or not X.size: continue
        s = ((X - a[0]) * e[1] - (Y - a[1]) * e[0]) / D; t = (d[0] * (Y - a[1]) - d[1] * (X - a[0])) / D; k = (s >= -.01) & (t >= -.01) & (s + t <= 1.01); s, t = s[k][:, None], t[k][:, None]
        out[Y[k], X[k]] = v[0] * (1 - s - t) + v[1] * s + v[2] * t; seen[Y[k], X[k]] = True

def mend(me, new, face, room):
    """Hair that was painted on the skin under it goes, and the eye that came out wrong becomes the other one in a mirror."""
    S = new.size[0]; px = np.zeros(S * S * 4, 'f4'); new.pixels.foreach_get(px); px = px.reshape(S, S, 4)
    uv = np.zeros(len(me.loops) * 2, 'f4'); me.uv_layers[0].data.foreach_get('uv', uv); uv = uv.reshape(-1, 3, 2)[face]
    co = np.array([[(me.vertices[i].co.x, me.vertices[i].co.z) for i in me.polygons[f].vertices] for f in face])
    at, on = np.zeros((S, S, 2)), np.zeros((S, S), bool); raster(uv * S - .5, co, at, on); x, h = at[..., 0], at[..., 1]
    bad = on & (px[..., 1] < .42 * px[..., 0]) & (h < room['hairline'])
    for cx, cy, rx, ry in room['rub']: bad |= on & (((x - cx) / rx) ** 2 + ((h - cy) / ry) ** 2 < 1)
    for _ in range(4): bad[1:-1, 1:-1] |= bad[:-2, 1:-1] | bad[2:, 1:-1] | bad[1:-1, :-2] | bad[1:-1, 2:]
    bad &= on; Y, X = np.nonzero(bad); px[bad, :3] = np.median(px[on & ~bad][:, :3], 0)
    near = [(Y + a, X + b) for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1))]; w = np.stack([on[n] for n in near])[..., None]
    for _ in range(1500): px[Y, X, :3] = (np.stack([px[n][:, :3] for n in near]) * w).sum(0) / np.maximum(w.sum(0), 1)
    K, lo = 20000, co.reshape(-1, 2).min(0); size = ((co.reshape(-1, 2).max(0) - lo) * K).astype(int) + 2; back, seen = np.zeros((size[1], size[0], 2)), np.zeros((size[1], size[0]), bool); raster((co - lo) * K, uv, back, seen)
    cx, cy, rx, ry = room['eye']; w = np.clip((1 - np.sqrt(((x - cx) / rx) ** 2 + ((h - cy) / ry) ** 2)) / .25, 0, 1) * on; Y, X = np.nonzero(w > 0)
    c, r = np.clip((2 * room['mid'] - x[Y, X] - lo[0]) * K, 0, size[0] - 1).astype(int), np.clip((h[Y, X] - lo[1]) * K, 0, size[1] - 1).astype(int); ok = seen[r, c]; Y, X = Y[ok], X[ok]; p = back[r[ok], c[ok]] * S - .5
    i = np.floor(p).astype(int); f = (p - i).astype('f4'); fx, fy = f[:, :1], f[:, 1:]; src = px[..., :3].copy(); g = lambda a, b: src[np.clip(i[:, 1] + a, 0, S - 1), np.clip(i[:, 0] + b, 0, S - 1)]
    k = w[Y, X][:, None]; k = k * k * (3 - 2 * k); px[Y, X, :3] = src[Y, X] * (1 - k) + k * ((g(0, 0) * (1 - fx) + g(0, 1) * fx) * (1 - fy) + (g(1, 0) * (1 - fx) + g(1, 1) * fx) * fy)
    new.pixels.foreach_set(px.reshape(-1)); print('  mended', int(bad.sum()), 'texels of hair on skin,', len(Y), 'of the eye')

def repaint(o, full, room, name):
    """The picture that comes with a body gives a face as much room as the sole of a shoe, in pieces. This lays the light mesh out again,
    the skin of the face in one piece and `room` times as large as the rest, and paints it from the full one."""
    me = o.data; im = next(n.image for n in full.data.materials[0].node_tree.nodes if n.type == 'TEX_IMAGE'); s = im.copy(); s.scale(1024, 1024)
    px = np.zeros(1024 * 1024 * 4, 'f4'); s.pixels.foreach_get(px); px = px.reshape(1024, 1024, 4)
    uv = np.zeros(len(me.loops) * 2, 'f4'); me.uv_layers[0].data.foreach_get('uv', uv); uv = uv.reshape(-1, 2)
    y0, z0 = room['at']; skin = set()
    for f in me.polygons:
        q = f.center
        if q.z < y0 or -q.y < z0 or abs(q.x) > room['wide'] or -f.normal.y < .05: continue
        u = uv[list(f.loop_indices)]; c = np.mean([px[int(v[1] * 1023) % 1024, int(v[0] * 1023) % 1024, :3] for v in [*u, u.mean(0)]], 0)
        if c[1] > .42 * c[0]: skin.add(f.index)  # red hair is much less green than any skin, brow or eye
    edge = {}
    for f in me.polygons:
        for k in f.edge_keys: edge.setdefault(k, []).append(f.index)
    near = lambda i: {j for k in me.polygons[i].edge_keys for j in edge[k] if j != i}
    parts, left = [], set(skin)
    while left:
        part, todo = set(), [left.pop()]
        while todo: i = todo.pop(); part.add(i); more = near(i) & left; left -= more; todo += more
        parts.append(part)
    skin = max(parts, key=len); print('  face in one piece:', len(skin), 'triangles')
    while me.uv_layers: me.uv_layers.remove(me.uv_layers[0])
    me.uv_layers.new(name='uv')
    # Everything else falls into pieces by where it looks: six ways, smoothed until they are few and large.
    P6 = np.array([(1, 0, 0), (-1, 0, 0), (0, 1, 0), (0, -1, 0), (0, 0, 1), (0, 0, -1)], 'f4'); n = len(me.polygons)
    nor = np.zeros(n * 3, 'f4'); me.polygons.foreach_get('normal', nor); ar = np.zeros(n, 'f4'); me.polygons.foreach_get('area', ar)
    fit = np.clip(nor.reshape(-1, 3) @ P6.T, 0, 1) ** 2; around = [list(near(i)) for i in range(n)]; vote = fit * ar[:, None]
    to = np.repeat(np.arange(n), [len(a) for a in around]); fro = np.array([j for a in around for j in a]); many = np.maximum(np.bincount(to, minlength=n), 1)[:, None]
    for _ in range(40): vote = .5 * fit * ar[:, None] + .5 * np.stack([np.bincount(to, vote[fro, c], n) for c in range(6)], 1) / many
    way = vote.argmax(1); way[list(skin)] = 9
    def pieces():
        no, k = np.full(n, -1), 0
        for i in range(n):
            if no[i] >= 0: continue
            todo = [i]; no[i] = k
            while todo:
                for j in around[todo.pop()]:
                    if no[j] < 0 and way[j] == way[i]: no[j] = k; todo.append(j)
            k += 1
        return no, k
    for _ in range(6):  # crumbs join whoever they touch most
        no, k = pieces(); count = np.bincount(no, minlength=k)
        for p in np.argsort(count):
            if count[p] >= 14: break
            mine = np.flatnonzero(no == p); ways = [way[j] for i in mine for j in around[i] if no[j] != p and way[j] != 9]
            if ways: way[mine] = np.bincount(ways).argmax()
    no, k = pieces(); print('  the rest in', k - 1, 'pieces')
    def edit(which, op):
        bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
        me.vertices.foreach_set('select', [False] * len(me.vertices)); me.edges.foreach_set('select', [False] * len(me.edges)); me.polygons.foreach_set('select', [which is None or (f.index in skin) == which for f in me.polygons])
        bpy.context.scene.tool_settings.mesh_select_mode = (False, False, True); bpy.ops.object.mode_set(mode='EDIT'); op(); bpy.ops.object.mode_set(mode='OBJECT')
    vi = np.zeros(len(me.loops), 'i4'); me.loops.foreach_get('vertex_index', vi); vi = vi.reshape(-1, 3).tolist()
    def unwrap(no):
        """Opens the pieces, each as large as it is on the body. Returns the picture, who is joined on it, and how squeezed every triangle came out."""
        seam = {e for e, fs in edge.items() if len({no[i] for i in fs}) > 1}
        for e in me.edges: e.use_seam = e.key in seam
        edit(None, lambda: bpy.ops.uv.unwrap(method='ANGLE_BASED', margin=.003))
        uv = np.zeros(len(me.loops) * 2, 'f4'); me.uv_layers[0].data.foreach_get('uv', uv); uv = uv.reshape(-1, 3, 2); q = np.round(uv, 5).tolist(); up = list(range(n))
        def root(i):
            while up[i] != i: up[i] = up[up[i]]; i = up[i]
            return i
        for (u, v), fs in edge.items():
            for j in fs[1:]:
                if all(q[fs[0]][vi[fs[0]].index(w)] == q[j][vi[j].index(w)] for w in (u, v)): up[root(j)] = root(fs[0])
        no = np.unique([root(i) for i in range(n)], return_inverse=True)[1]; a, b = uv[:, 1] - uv[:, 0], uv[:, 2] - uv[:, 0]; flat = abs(a[:, 0] * b[:, 1] - a[:, 1] * b[:, 0]) / 2
        grow = np.sqrt(np.bincount(no, ar) / np.maximum(np.bincount(no, flat), 1e-12)); return uv * grow[no][:, None, None], no, np.sqrt(flat / np.maximum(ar, 1e-12)) * grow[no]
    for turn in range(5):  # whatever came out squeezed is cut loose and opened on its own
        uv, no, thick = unwrap(pieces()[0]); tight = (thick < .6) & (way != 9); print('  opened in', no.max() + 1, 'pieces, squeezed', round(100 * ar[tight].sum() / ar.sum(), 1), '%')
        if turn == 4 or ar[tight].sum() < .01 * ar.sum(): break
        for _ in range(2): tight |= np.bincount(to, tight[fro], n) >= 2
        way[tight & (way != 9)] += 10 * (turn + 1)
    face_no = np.bincount(no[list(skin)]).argmax(); uv[no == face_no] *= room['times']; uv += no[:, None, None] * 3  # and the face larger
    me.uv_layers[0].data.foreach_set('uv', uv.reshape(-1)); edit(None, lambda: bpy.ops.uv.pack_islands(rotate=True, scale=True, margin_method='ADD', margin=.003, shape_method='CONCAVE'))
    new = bpy.data.images.new('new', 2048, 2048); mat = bpy.data.materials.new('new'); mat.use_nodes = True; t = mat.node_tree.nodes.new('ShaderNodeTexImage'); t.image = new; mat.node_tree.nodes.active = t
    me.materials.clear(); me.materials.append(mat); me.polygons.foreach_set('material_index', [0] * len(me.polygons))
    for f in me.polygons: f.use_smooth = True
    g = bpy.context.scene; g.render.engine = 'CYCLES'; g.cycles.samples = 4; bpy.ops.object.select_all(action='DESELECT'); full.select_set(True); o.select_set(True); bpy.context.view_layer.objects.active = o
    bpy.ops.object.bake(type='DIFFUSE', pass_filter={'COLOR'}, use_selected_to_active=True, cage_extrusion=.006, max_ray_distance=.02, margin=12)
    mend(me, new, np.flatnonzero(no == face_no), room)
    new.filepath_raw = os.path.join(OUT, name + '.png'); new.file_format = 'PNG'; new.save(); bpy.data.objects.remove(full)

def weights(o, c):
    """Heat from the bones through a closed copy of the body, carried back to the real mesh."""
    arm = bpy.data.armatures.new('a'); A = bpy.data.objects.new('a', arm); bpy.context.collection.objects.link(A)
    bpy.context.view_layer.objects.active = A; bpy.ops.object.mode_set(mode='EDIT')
    L = lambda p, s: (p[0] * s, p[1], p[2]); mid = lambda k: (0, c[k][0], c[k][1])
    top = (0, c['neck'][0] + .12, c['neck'][1])
    seg = {0: (mid('hip'), mid('chest')), 1: (mid('chest'), mid('neck')), 2: (mid('neck'), top)}
    for s, B, G in ((1, 3, 7), (-1, 5, 9)):
        tip = [c['wr'][i] + (c['wr'][i] - c['el'][i]) * .6 for i in range(3)]
        seg[B] = (L(c['sh'], s), L(c['el'], s)); seg[B + 1] = (L(c['el'], s), L(tip, s))
        toe = (c['ank'][0], .01, c['ank'][2] + .02)
        seg[G] = (L(c['leg'], s), L(c['knee'], s)); seg[G + 1] = (L(c['knee'], s), L(toe, s))
    for i, (p, q) in seg.items(): b = arm.edit_bones.new(f'b{i}'); b.head = V(p); b.tail = V(q)
    bpy.ops.object.mode_set(mode='OBJECT')
    k = o.copy(); k.data = o.data.copy(); bpy.context.collection.objects.link(k)
    m = k.modifiers.new('r', 'REMESH'); m.mode = 'VOXEL'; m.voxel_size = c.get('voxel', .011)
    bpy.ops.object.select_all(action='DESELECT'); k.select_set(True); bpy.context.view_layer.objects.active = k
    bpy.ops.object.modifier_apply(modifier='r')
    A.select_set(True); bpy.context.view_layer.objects.active = A
    bpy.ops.object.parent_set(type='ARMATURE_AUTO')
    from mathutils.kdtree import KDTree
    N = len(k.data.vertices); W = np.zeros((N, 11), 'f4'); name = {g.index: int(g.name[1:]) for g in k.vertex_groups if g.name.startswith('b')}
    for v in k.data.vertices:
        for g in v.groups:
            if g.group in name: W[v.index, name[g.group]] = g.weight
    lost = W.sum(1) < 1e-4
    print('  heat', N, 'lost', int(lost.sum()))
    good = [v for v in k.data.vertices if not lost[v.index]]; t = KDTree(len(good))
    for v in good: t.insert(v.co, v.index)
    t.balance()
    R = np.zeros((len(o.data.vertices), 11), 'f4')
    for v in o.data.vertices:
        for _, i, d in t.find_n(v.co, 4): R[v.index] += W[i] / (d + .003)
    return R

def rules(P, W, c):
    """What the heat cannot know: hair and hats are head, a rucksack is chest, a hand is not a thigh."""
    x, y, z = np.abs(P[:, 0]), P[:, 1], P[:, 2]
    y0, wide = c['head']; h = np.clip((y - y0) / .03 + .5, 0, 1) * (x < wide) * (z > c.get('headz', -9)); W *= (1 - h)[:, None]; W[:, 2] += h * np.maximum(1, W.sum(1))
    far = x > c['sh'][0] + .06
    arm = far & (np.abs(y - np.interp(x, [c['sh'][0], c['el'][0], c['wr'][0], .5], [c['sh'][1], c['el'][1], c['wr'][1], c['wr'][1] - .08])) < .11)
    W[np.ix_(arm, [0, 7, 8, 9, 10])] = 0
    W[P[:, 0] > .01, 9:11] *= 0 if 'leg' not in c else np.clip(1 - (P[P[:, 0] > .01, 0:1] - .01) / .03, 0, 1)
    W[P[:, 0] < -.01, 7:9] *= np.clip(1 - (-P[P[:, 0] < -.01, 0:1] - .01) / .03, 0, 1)
    for bone, key in ((1, 'chestbox'), (0, 'hipbox'), (2, 'headbox')):
        for b in c.get(key, []):
            k = (P[:, 0] > b[0]) & (P[:, 0] < b[1]) & (y > b[2]) & (y < b[3]) & (z > b[4]) & (z < b[5]); W[k] = 0; W[k, bone] = 1
    W /= np.maximum(W.sum(1, keepdims=True), 1e-6)
    # four bones per vertex are enough
    s = np.sort(W, 1)[:, -4:-3]; W[W < np.maximum(s, .02)] = 0
    return W / np.maximum(W.sum(1, keepdims=True), 1e-6)

def fist(P, c):
    """Close the hand: past the knuckles the fingers roll towards the palm."""
    for s in (1, -1):
        w = np.array(c['wr']) * (s, 1, 1); e = np.array(c['el']) * (s, 1, 1); d = (w - e) / np.linalg.norm(w - e)
        side = np.cross(d, (0, 1, 0)); side /= np.linalg.norm(side); palm = np.cross(side, d); palm *= -np.sign(palm[1])
        t = (P - w) @ d; k = t > 0; k &= P[:, 0] * s > c['el'][0]
        if 'hand' in c:  # a glove twice the size of a hand, fingers fanned out: smaller, and the fingers side by side
            small, fan = c['hand']; L = np.percentile(t[k], 99.5); q = P[k] - w; near = np.clip(t[k] / (.3 * L), 0, 1)[:, None]; tips = np.clip((t[k] - .42 * L) / (.3 * L), 0, 1)
            q = q * (1 + (small - 1) * near); q -= ((q @ side) * (1 - fan) * tips)[:, None] * side; P[k] = q + w; t = (P - w) @ d
        L = max(np.percentile(t[k], 99.5), .03); a = .42 * L; r = (L - a) / c['curl']  # palm length, then the roll
        u = t[k] - a; bent = u > 0; q = P[k]; v = (q - w) @ palm
        g = np.clip(u, 0, None) / r; along = np.where(bent, a + (r - v) * np.sin(g), t[k]); down = np.where(bent, r - (r - v) * np.cos(g), v)
        P[k] = q + (along - t[k])[:, None] * d + (down - v)[:, None] * palm
    return P

def dump(o, name, c, W=None, P=None):
    me = o.data; me.calc_loop_triangles()
    if P is not None:
        for v, p in zip(me.vertices, P): v.co = V(p)
        me.update()
    for f in me.polygons: f.use_smooth = True
    if c.get('sharp', 180) < 180: bpy.context.view_layer.objects.active = o; o.select_set(True); bpy.ops.object.shade_smooth_by_angle(angle=math.radians(c['sharp']))
    me.calc_loop_triangles()
    tri = np.array([t.loops[:] for t in me.loop_triangles]).reshape(-1); lv = np.zeros(len(me.loops), 'i4'); me.loops.foreach_get('vertex_index', lv)
    co = np.zeros(len(me.vertices) * 3, 'f4'); me.vertices.foreach_get('co', co); co = co.reshape(-1, 3)
    no = np.zeros(len(me.loops) * 3, 'f4'); me.corner_normals.foreach_get('vector', no); no = no.reshape(-1, 3)
    uv = np.zeros(len(me.loops) * 2, 'f4'); me.uv_layers[0].data.foreach_get('uv', uv); uv = uv.reshape(-1, 2)
    y = lambda q: np.stack([q[:, 0], q[:, 2], -q[:, 1]], 1)
    key = np.concatenate([lv[:, None], np.round(uv * 8192).astype('i4'), np.round(no * 60).astype('i4')], 1)
    _, first, inv = np.unique(key[tri], axis=0, return_index=True, return_inverse=True); L = tri[first]
    d = dict(pos=y(co[lv[L]]), nor=y(no[L]), uv=uv[L] * (1, -1) + (0, 1), idx=inv.reshape(-1).astype('u2'))
    if W is not None: d['w'] = W[lv[L]]
    np.savez(os.path.join(OUT, name + '.npz'), **d); print('OK', name, 'verts', len(L), 'tris', len(tri) // 3)

def hair(o, P, W, c):
    """Red hair that falls down the back lies against the arms, and the heat gives it to them. It follows the head, and lower down the chest."""
    me = o.data; im = next(n.image for n in me.materials[0].node_tree.nodes if n.type == 'TEX_IMAGE'); S = im.size[0]; px = np.zeros(S * S * 4, 'f4'); im.pixels.foreach_get(px); px = px.reshape(S, S, 4)
    uv = np.zeros(len(me.loops) * 2, 'f4'); me.uv_layers[0].data.foreach_get('uv', uv); vi = np.zeros(len(me.loops), 'i4'); me.loops.foreach_get('vertex_index', vi)
    q = np.clip(uv.reshape(-1, 3, 2).mean(1) * S, 0, S - 1).astype(int); k = px[q[:, 1], q[:, 0]]; red = (k[:, 0] > .25) & (k[:, 1] < .4 * k[:, 0]) & (k[:, 2] < .85 * k[:, 0])
    part = np.bincount(vi, np.repeat(red, 3), len(P)) / np.maximum(np.bincount(vi, minlength=len(P)), 1); lo, hi, wide = c['hair']
    is_hair = (part > .15) & (P[:, 1] > lo - .02) & (np.abs(P[:, 0]) < wide); f = .35 + .65 * np.clip((P[is_hair, 1] - lo) / (hi - lo), 0, 1); W[is_hair] = 0; W[is_hair, 2] = f; W[is_hair, 1] = 1 - f
    print('  hair', is_hair.sum(), 'below the chin', (is_hair & (P[:, 1] < hi)).sum()); return W

if __name__ == '__main__':
    for name, c in BODY.items():
        if ONLY and name not in ONLY: continue
        o = load(name, c.get('glb')); full = None
        if 'room' in c: full = o.copy(); full.data = o.data.copy(); bpy.context.collection.objects.link(full)
        thin(o, c['tris'], c.get('face'))
        if full: repaint(o, full, c['room'], name)
        W = weights(o, c)
        P = np.array([(v.co.x, v.co.z, -v.co.y) for v in o.data.vertices]); W = rules(P, W, c)
        if 'hair' in c: W = hair(o, P, W, c)
        if c['curl']: P = fist(P, c)
        P = build(P, c)
        if c.get('stretch'):  # arms that reach the ground
            x0 = c['sh'][0] + .03; x = np.abs(P[:, 0]); P[:, 0] = np.sign(P[:, 0]) * np.where(x > x0, x0 + (x - x0) * c['stretch'], x)
        dump(o, name, c, W, P)
    for name, c in THING.items():
        if ONLY and name not in ONLY or not os.path.exists(os.path.join(SRC, f'r9-{name}.glb')): continue
        o = load(name)
        if c.get('cut'):
            bm = bmesh.new(); bm.from_mesh(o.data)
            inside = lambda q, b: b[0] < q.x < b[1] and b[2] < q.z < b[3] and b[4] < -q.y < b[5]
            bmesh.ops.delete(bm, geom=[f for f in bm.faces if any(inside(f.calc_center_median(), b) for b in c['cut'])], context='FACES')
            bmesh.ops.holes_fill(bm, edges=[e for e in bm.edges if e.is_boundary], sides=80); bmesh.ops.triangulate(bm, faces=bm.faces); bm.to_mesh(o.data); bm.free()
        thin(o, c['tris'])
        P = np.array([(v.co.x, v.co.z, -v.co.y) for v in o.data.vertices]); at = c.get('at', (0, 0, 0)); s = np.broadcast_to(c['size'], 3); t = math.radians(c.get('turn', 0))
        P = P - at; P = np.stack([P[:, 0] * math.cos(t) + P[:, 2] * math.sin(t), P[:, 1], -P[:, 0] * math.sin(t) + P[:, 2] * math.cos(t)], 1) * s
        dump(o, name, {'sharp': 40, **c}, None, P)
