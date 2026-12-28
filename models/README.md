# From a picture to the road

The first ten people, the dead, the cars and everything heavy started as a picture each, became 3D in [Tripo](https://www.tripo3d.ai) (model H3.5, on the studio's own account), and were made small here. Road signs, poles, canisters, blood, smoke, grass and all the sounds are still made in code.

1. `rig.py` (Blender 5.2, no window): joins and thins each mesh, puts eleven bones in the bodies, closes the hands into fists, turns and sizes the props.
2. `joints.py`: where the joints of each body are, and how big each thing is, in metres.
3. `pack.py`: quantises and gzips the meshes, shrinks the textures to WebP, and writes `src/pack/` (about 6 MB for 66 models).

```sh
blender -b --factory-startup -P models/rig.py -- models/glb <work folder> [names]
python models/pack.py <work folder> models/ground src/pack
```

Aria, the eleventh, came another way: she is a character of the studio and already had a body, made in Hunyuan3D 3.1 for something else. `aria.py` runs between the two steps above and gives her the build and the blue of the others; `pack.py` can then add her alone to a pack that already exists.

```sh
python models/aria.py <work folder>
python models/pack.py <work folder> models/ground src/pack aria
```

The original GLB files (`models/glb`) and pictures (`models/pictures`) are too heavy for the repository and stay on the studio's machine.
