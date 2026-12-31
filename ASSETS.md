# Local art pack

The source repository is intentionally separate from the large user-supplied art pack. Copy the `models/rigged`, `portraits`, and `references` folders from the complete local Porch War bundle into the same paths in this checkout.

The game can run with procedural characters and surfaces if those folders are absent. Character Studio requires the GLBs. Missing portrait files are hidden automatically. Files are loaded locally; no model-generation service is required.

There are thirteen converted characters: `character-00.glb` corresponds to `character.fbx`; `character-01.glb` through `character-12.glb` correspond to the numbered FBX source files. Existing weighted skeletons were preserved. Eight procedural gameplay clips are included: Idle, Walk, Punch, Kick, Block, Hit, Special and KO. The browser also corrects limb directions across the different imported bone coordinate systems. These are prototype animation motions, not motion-captured finished fight animations.

Default civilian skin assignments are provisional. The new portrait illustrations are the target designs; the earlier FBX models do not reproduce those illustrations. Use Character Studio to inspect and assign source skins. The six fantasy, horror and military models are available as alternate skins, not the defaults for the family roster.

The ten portrait images map to Becky, Ricky, Kevin, Lucy, Charlie, Debbie, Hank, Jolene, Earl and Mr. Ronnie. Bubba and Karen have no new supplied portrait in this set.

Seven environment images guide six arenas; two are diner views. Their layout, lighting and surface details informed the 3D scenery. Small local image crops provide selected material textures. The arenas remain real-time 3D approximations, not exact photorealistic reconstructions.

All art was supplied by the project owner. Source FBX files were not modified. No rights or licenses for redistributing those assets are asserted by this source repository. Three.js and its bundled addons retain their MIT license in `vendor/THREE-LICENSE.txt`.

Photo reskins use front projection onto existing rigs. They are approximate and do not reconstruct photo-matching geometry. Environment references may be served from original Downloads images through ignored local-assets.json on this machine.

**v0.3:** Web-optimized copies of the thirteen character GLBs (13 MB total) and the converted Ferris wheel prop are now committed under `models/`. The original full-size GLBs are still in the v0.2-art release. Only the portrait pack and environment references remain external. The `.max` rig pack (people_freePack) is in 3ds Max format, which can't be opened outside 3ds Max. It needs exporting to FBX before it can join the roster.

## Poly Haven textures and skies (CC0)
All files in `assets/polyhaven/` come from [Poly Haven](https://polyhaven.com) and are CC0 (public domain, no attribution required; credited here anyway). They were downloaded through api.polyhaven.com and resized for the web: colour and normal maps at 1024 px, roughness/AO maps at 512 px, HDRIs shrunk to 512×256 for lighting, and outdoor skies tone-mapped to 2048×1024 JPGs.

| Game surface / mood | Poly Haven asset |
|---|---|
| Asphalt | asphalt_02 |
| Gravel / dirt lot | gravelly_sand |
| Concrete | concrete_floor_worn_001 |
| Wood floor | wood_floor_worn |
| Tile floor | floor_tiles_06 |
| Brick walls | red_brick_03 |
| Grass | sparse_grass |
| Day sky and lighting (Trailer Park, Speedway, Superstore, Flea Market) | kloofendal_48d_partly_cloudy_puresky |
| Sunset sky and lighting (Motel Pool) | belfast_sunset_puresky |
| Night sky and lighting (Gas Station) | rogland_clear_night |
| Indoor lighting (Grocery, Diner, Dive Bar, Bingo Hall) | cayley_interior |
