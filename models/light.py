# The small pictures: what the game opens with. The full ones stay as they are.
# split.mjs runs this and reads what it prints: how long the list is, the list, then every picture in a row.
import io, json, os, struct, sys
from PIL import Image
PACK = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'pack')
pics = json.load(open(os.path.join(PACK, 'index.json')))['tex']; full = open(os.path.join(PACK, 'textures.bin'), 'rb').read()
out, at = {}, []
for name, (a, n) in pics.items():
    im = Image.open(io.BytesIO(full[a:a + n])).convert('RGB'); s = 256 if name.startswith('ground') else max(128, im.width // 4)
    b = io.BytesIO(); im.resize((s, s), Image.LANCZOS).save(b, 'WEBP', quality=72, method=6)
    out[name] = len(b.getvalue()); at.append(b.getvalue())
head = json.dumps(out).encode(); sys.stdout.buffer.write(struct.pack('<I', len(head)) + head + b''.join(at))
