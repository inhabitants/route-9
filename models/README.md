# From a picture to the road

The five people, the dead, the cars and everything heavy started as a picture each, became 3D in [Tripo](https://www.tripo3d.ai) (model H3.5, on the studio's own account), and were made small here. Road signs, poles, canisters, blood, smoke, grass and all the sounds are still made in code.

1. `rig.py` (Blender 5.2, no window): joins and thins each mesh, puts eleven bones in the bodies, closes the hands into fists, turns and sizes the props.
2. `joints.py`: where the joints of each body are, and how big each thing is, in metres.
3. `pack.py`: quantises and gzips the meshes, shrinks the textures to WebP, and writes `src/pack/` (about 3 MB for 35 models).

```sh
blender -b --factory-startup -P models/rig.py -- models/glb <work folder> [names]
python models/pack.py <work folder> models/ground src/pack
```

The original GLB files (`models/glb`) and pictures (`models/pictures`) are too heavy for the repository and stay on the studio's machine.
