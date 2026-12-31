import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync, statSync} from 'node:fs';
const dir = new URL('./assets/polyhaven/', import.meta.url);
test('every Poly Haven surface ships colour, normal and roughness maps', () => {
  for (const type of ['asphalt','gravel','concrete','wood','tile','brick','grass']) for (const map of ['col','nor','arm']) {
    const file = new URL(`${type}_${map}.jpg`, dir); assert.ok(existsSync(file), file.pathname); assert.ok(statSync(file).size < 700000);
  }
});
test('every arena mood has lighting, and outdoor moods have a sky', () => {
  for (const mood of ['day','sunset','night','indoor']) assert.ok(existsSync(new URL(`${mood}_env.hdr`, dir)));
  for (const mood of ['day','sunset','night']) assert.ok(existsSync(new URL(`${mood}_sky.jpg`, dir)));
});
