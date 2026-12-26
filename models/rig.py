# Blender, headless: a model as it left Tripo becomes a light mesh with a skeleton.
# blender -b -P models/rig.py -- <folder with r9-*.glb> <output folder> [names...]
import bpy, bmesh, sys, os, math, numpy as np
from mathutils import Vector
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from joints import BODY, THING
a = sys.argv[sys.argv.index('--') + 1:]; SRC, OUT, ONLY = a[0], a[1], a[2:]
V = lambda p: Vector((p[0], -p[2], p[1]))  # glTF to Blender

def load(name):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=os.path.join(SRC, f'r9-{name}.glb'))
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

def thin(o, tris):
    n = len(o.data.polygons)
    if n > tris:
        m = o.modifiers.new('d', 'DECIMATE'); m.ratio = tris / n; m.use_collapse_triangulate = True
        bpy.ops.object.modifier_apply(modifier='d')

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

if __name__ == '__main__':
    for name, c in BODY.items():
        if ONLY and name not in ONLY: continue
        o = load(name); thin(o, c['tris']); W = weights(o, c)
        P = np.array([(v.co.x, v.co.z, -v.co.y) for v in o.data.vertices]); W = rules(P, W, c)
        if c['curl']: P = fist(P, c)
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
