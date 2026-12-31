# From a picture to the road

The people, the dead, the cars and everything heavy started as a picture each, became 3D in [Tripo](https://www.tripo3d.ai) (model H3.5, on the studio's own account), and were made small here. Road signs, poles, canisters, blood, smoke, grass and all the sounds are still made in code.

1. `rig.py` (Blender 5.2, no window): joins and thins each mesh, puts eleven bones in the bodies (the feet are cut loose from the shins when the game reads them, `ankles` in `src/models.ts`), closes the hands into fists, turns and sizes the props.
2. `joints.py`: where the joints of each body are, and how big each thing is, in metres.
3. `pack.py`: quantises and gzips the meshes, shrinks the textures to WebP, and writes `models/pack/` (about 7 MB for 66 models). This is the master. The game does not load it.
4. `split.mjs`: cuts the master into what the game loads, `src/pack/`. Everybody comes twice: a light body with about a fifth of the triangles and a quarter of the picture, and the full one, with every byte of the master. There is a file for what every stop needs (`core`) and one for each stop.
5. `npm run faces`: takes the portraits. They are kept as pictures, so nobody has to wait for a photographer when the game opens.

```sh
blender -b --factory-startup -P models/rig.py -- models/glb <work folder> [names]
python models/pack.py <work folder> models/ground models/pack
node models/split.mjs
npm run faces    # then open http://localhost:5310/?faces and wait until the tab says Done
```

Aria, the eleventh, is a character of the studio, and the first person here whose face has to be right up close. Her model has 4.9 million triangles, thinned to 120,000 before `rig.py` reads it. Her line in `joints.py` asks for four more things: `hair` ties the red hair to the head and not to the arms it lies on, `face` keeps more triangles from the neck up, and `room` lays the light mesh out again and paints it from the full one, with the skin of the face in one large piece, hair cleaned off it, and one eye copied from the other in a mirror. `build` takes the finished body to the measures of a slimmer picture of her, and `pack.py` moves her joints the same way. `pack.py` can put her alone into a pack that already exists.

```sh
python models/pack.py <work folder> models/ground models/pack aria
node models/split.mjs
```

The original GLB files (`models/glb`) and pictures (`models/pictures`) are too heavy for the repository and stay on the studio's machine.
