import assert from 'node:assert/strict';
import { hoopLayout } from './app.mjs';
const initial = {diameter:100, margin:0, width:30, height:40, columns:2, rows:2, gap:0};
assert.equal(hoopLayout(initial).clearance, 0);
assert.equal(hoopLayout(initial).fits, true);
assert.equal(hoopLayout({...initial, margin:1}).fits, false);
assert.equal(hoopLayout({...initial, gap:4}).totalHeight, 84);
