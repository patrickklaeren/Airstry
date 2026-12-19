"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
require("../src/street-map.js");
require("../src/openmap.js");

const airport = { icao: "EGLL", lat: 51.4775, lon: -0.4614, geo: { x: 500, y: 230, worldPerMeter: 0.1644 } };
const view = {
  width: 1366, height: 768, pixelRatio: 2.5, centerX: 500, centerY: 230, scale: 1,
  projection: { a: 0.966, b: -0.197, c: 0.259, d: 0.734 }
};

function canvas() {
  const noop = () => {};
  const context = new Proxy({
    tiles: 0,
    labels: [],
    clip() { this.tiles++; },
    measureText: text => ({ width: text.length * 6 }),
    fillText(name, x, y) { this.labels.push({ name, x, y }); }
  }, { get: (target, key) => target[key] ?? noop });
  return { getContext: () => context, ownerDocument: { createElement: canvas } };
}

function streetMap(onData) {
  const map = new AirstryBasemap(canvas(), undefined, onData);
  map.setLayer("map");
  map.streetSource = { template: "https://tiles.example/{z}/{x}/{y}", maxZoom: 14 };
  return map;
}

test("street gestures draw each exposed tile once while labels track the camera and idle restores vectors", t => {
  const map = streetMap();
  const seen = new Map();
  t.mock.method(map, "tile", (source, position, key) => {
    if (!seen.has(key)) seen.set(key, {
      roads: {}, labels: [{ x: 0.5, y: 0.5, name: key, style: { zoom: 5, size: 12, weight: 500 } }]
    });
    return { status: "ready", data: seen.get(key) };
  });
  const frame = { ...view, moving: true };
  map.render(airport, frame);
  const scratch = map.cameraLayer.canvas;
  assert.ok(scratch.width * scratch.height < 4_010_000);
  const first = map.context.labels[0];
  for (let i = 1; i <= 15; i++) {
    map.context.labels = [];
    frame.centerX = view.centerX + i * 8;
    frame.scale = view.scale + i * 0.005;
    map.render(airport, frame);
    const label = map.context.labels.find(item => item.name === first.name);
    const expectedX = view.width / 2 + (first.x - view.width / 2 - view.projection.a * i * 8) * frame.scale;
    const expectedY = view.height / 2 + (first.y - view.height / 2 - view.projection.b * i * 8) * frame.scale;
    assert.ok(Math.hypot(label.x - expectedX, label.y - expectedY) < 0.01);
  }
  const painted = scratch.getContext("2d");
  assert.equal(painted.tiles, seen.size);
  map.render(airport, frame, { theme: "dark" });
  assert.ok(painted.tiles > seen.size);
  assert.equal(map.context.tiles, 0);
  frame.moving = false;
  map.render(airport, frame, { theme: "dark" });
  assert.equal(scratch.width, 0);
  const settled = map.context.tiles;
  assert.ok(settled > 0);
  map.render(airport, frame, { theme: "dark" });
  assert.equal(map.context.tiles, settled);
});

test("obsolete tile requests free their slots immediately and cannot overwrite the next view", async t => {
  const requests = [];
  t.mock.method(global, "fetch", (url, { signal }) => new Promise(resolve => requests.push({ signal, resolve })));
  const decode = t.mock.method(AirstryStreetMap, "decode", () => ({}));
  const redraw = t.mock.fn();
  const map = streetMap(redraw);
  map.render(airport, view);
  map.render(airport, { ...view, centerX: 5000 });
  map.render(airport, view);
  assert.equal(requests.length, 12);
  assert.ok(requests.slice(0, 8).every(request => request.signal.aborted));
  assert.ok(requests.slice(8).every(request => !request.signal.aborted));
  // Model a late response even though the client already cancelled the request.
  for (const request of requests) request.resolve({ ok: true, arrayBuffer: () => new ArrayBuffer(32) });
  await new Promise(setImmediate);
  assert.equal(decode.mock.callCount(), 4);
  assert.equal(redraw.mock.callCount(), 4);
  assert.equal(map.cachedTileBytes, 128);
  map.render(airport, { ...view, centerX: 5000 });
  map.setLayer("diagram");
  assert.ok(requests.slice(12).every(request => request.signal.aborted));
  for (const request of requests.slice(12)) request.resolve({ ok: false });
  await new Promise(setImmediate);
  assert.equal(redraw.mock.callCount(), 4);
  assert.equal(map.cache.size, 0);
  assert.equal(map.cachedTileBytes, 0);
});

test("partial street maps add only arriving tiles, then discard the temporary canvas", async t => {
  const map = streetMap();
  t.mock.method(global, "fetch", async () => ({ ok: true, arrayBuffer: () => new ArrayBuffer(32) }));
  t.mock.method(AirstryStreetMap, "decode", () => ({ labels: [], roads: {} }));
  let scratch;
  let partialFrames = 0;
  for (let frame = 0; frame < 20 && map.dirty; frame++) {
    map.render(airport, view);
    if (map.status === "map/partial") {
      partialFrames++;
      scratch ??= map.cameraLayer.canvas;
      assert.equal(scratch.getContext("2d").tiles, map.cache.size - map.pending.size);
    }
    await new Promise(setImmediate);
  }
  assert.ok(partialFrames > 1);
  assert.equal(map.status, "map/ready");
  assert.equal(scratch.width, 0);
  assert.equal(map.context.tiles, map.cache.size);
});

test("long pans evict old tiles by count and byte size without evicting the current view", async t => {
  const map = streetMap();
  let byteLength = 1024;
  t.mock.method(global, "fetch", async () => ({ ok: true, arrayBuffer: async () => ({ byteLength }) }));
  t.mock.method(AirstryStreetMap, "decode", () => ({ labels: [], roads: {} }));
  const visit = async centerX => {
    const frame = { ...view, centerX, width: 520, height: 360 };
    for (let i = 0; i < 20; i++) {
      map.context.tiles = 0;
      map.render(airport, frame);
      if (map.status === "map/ready") break;
      await new Promise(setImmediate);
    }
    assert.equal(map.status, "map/ready");
    assert.equal(map.cachedTileBytes, [...map.cache.values()].reduce((sum, tile) => sum + tile.bytes, 0));
  };
  await visit(500);
  const oldest = map.cache.keys().next().value;
  for (let i = 1; i <= 50; i++) await visit(500 + i * 2000);
  assert.ok(!map.cache.has(oldest));
  assert.equal(map.cache.size, 160);
  byteLength = 256 * 1024;
  for (let i = 1; i <= 12; i++) await visit(500 - i * 2000);
  assert.equal(map.cachedTileBytes, 8 * 1024 * 1024);
  assert.equal(map.cache.size, 32);
  // A single oversized view must remain available, or the renderer will
  // continuously request the same tiles as other requests complete.
  byteLength = 4 * 1024 * 1024;
  await visit(500);
  assert.ok(map.cachedTileBytes > 8 * 1024 * 1024);
  assert.equal(map.cache.size, map.context.tiles);
  map.releaseBuffers();
  assert.equal(map.cachedTileBytes, 0);
});
