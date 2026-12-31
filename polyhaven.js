// Poly Haven (polyhaven.com) CC0 textures and HDRIs, pre-sized for the web in assets/polyhaven/.
// Surfaces start with the game's generated canvas look and swap to the photo-scanned maps once they load,
// so a slow or failed download never leaves an arena blank.
import * as T from 'three';
import {HDRLoader} from './vendor/loaders/HDRLoader.js';

const BASE = './assets/polyhaven/';
// Real-world size of one texture tile in metres, used to set repeats from each surface's size.
const TILE = {asphalt:3, gravel:2.5, concrete:3, wood:2, tile:2.4, brick:2.2, grass:3};
export const SURFACE_SOURCES = {asphalt:'asphalt_02', gravel:'gravelly_sand', concrete:'concrete_floor_worn_001', wood:'wood_floor_worn', tile:'floor_tiles_06', brick:'red_brick_03', grass:'sparse_grass'};
export const SKY_SOURCES = {day:'kloofendal_48d_partly_cloudy_puresky', sunset:'belfast_sunset_puresky', night:'rogland_clear_night', indoor:'cayley_interior'};

const textureLoader = new T.TextureLoader();
const maps = new Map();
function loadMap(file, srgb) {
  if (!maps.has(file)) maps.set(file, new Promise((resolve, reject) => textureLoader.load(BASE + file, texture => {
    texture.wrapS = texture.wrapT = T.RepeatWrapping;
    texture.anisotropy = 8;
    if (srgb) texture.colorSpace = T.SRGBColorSpace;
    resolve(texture);
  }, undefined, reject)));
  return maps.get(file);
}

// Upgrade a MeshStandardMaterial in place. width/height are the face size in metres (for the repeat).
export function upgradeSurface(material, type, width = 10, height = 10) {
  if (!SURFACE_SOURCES[type]) return;
  const tile = TILE[type] || 3, repeat = [Math.max(1, width / tile), Math.max(1, height / tile)];
  Promise.all([loadMap(`${type}_col.jpg`, true), loadMap(`${type}_nor.jpg`, false), loadMap(`${type}_arm.jpg`, false)]).then(([col, nor, arm]) => {
    const own = texture => { const t = texture.clone(); t.repeat.set(...repeat); t.needsUpdate = true; return t; };
    material.map = own(col);
    material.normalMap = own(nor);
    material.normalScale = new T.Vector2(type === 'grass' || type === 'gravel' ? 1.2 : .9, type === 'grass' || type === 'gravel' ? 1.2 : .9);
    material.roughnessMap = own(arm);   // green channel = roughness
    material.aoMap = material.roughnessMap; // red channel = ambient occlusion
    material.aoMapIntensity = .8;
    material.roughness = type === 'tile' ? .75 : 1;
    material.metalness = 0;
    material.bumpMap = null;
    material.color.set(0xffffff);
    material.needsUpdate = true;
  }).catch(error => console.warn('Poly Haven texture unavailable', type, error?.message || error));
}

// Sky and lighting per arena mood.
export function moodFor(index) {
  if (index >= 5 && index <= 8) return 'indoor';
  if (index === 9) return 'night';
  if (index === 1) return 'sunset';
  return 'day';
}
const ENV_INTENSITY = {day:.55, sunset:.32, night:.16, indoor:.42};
const FOG = {day:'#b9c6cf', sunset:'#a29cad', night:'#141c26'};
const hdrLoader = new HDRLoader();
const envs = new Map(), skies = new Map();
let pmrem = null, token = 0;

export function applyArenaSky({renderer, scene, index, dome, sun, enabled}) {
  const mood = moodFor(index), mine = ++token;
  if (!enabled) return;
  if (mood === 'sunset') { sun.color.set(0xffb26e); sun.intensity = 2.5; sun.position.set(-18, 8, 5); scene.children.filter(o => o.isHemisphereLight).forEach(o => o.intensity = .55); }
  pmrem ||= new T.PMREMGenerator(renderer);
  if (!envs.has(mood)) envs.set(mood, new Promise((resolve, reject) => hdrLoader.load(`${BASE}${mood}_env.hdr`, hdr => {
    hdr.mapping = T.EquirectangularReflectionMapping;
    const target = pmrem.fromEquirectangular(hdr); hdr.dispose(); resolve(target.texture);
  }, undefined, reject)));
  envs.get(mood).then(env => {
    if (mine !== token) return;
    scene.environment = env; scene.environmentIntensity = ENV_INTENSITY[mood];
  }).catch(error => console.warn('Poly Haven HDRI unavailable', error?.message || error));
  if (mood === 'indoor') return;
  if (!skies.has(mood)) skies.set(mood, loadMap(`${mood}_sky.jpg`, true).then(texture => {
    const sky = texture.clone(); sky.mapping = T.EquirectangularReflectionMapping; sky.wrapS = T.RepeatWrapping; sky.repeat.set(1, 1); sky.needsUpdate = true; return sky;
  }));
  skies.get(mood).then(sky => {
    if (mine !== token) return;
    scene.background = sky;
    scene.backgroundIntensity = 1;
    if (scene.fog) scene.fog.color.set(FOG[mood]);
    dome.visible = false;
  }).catch(error => console.warn('Poly Haven sky unavailable', error?.message || error));
}
