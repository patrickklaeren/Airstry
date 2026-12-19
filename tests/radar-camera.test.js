"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
require("../src/airports-data.js");
const airports = require("../src/airports.js");
require("../src/simulation.js");
const AirstryMap = require("../src/airport-map.js");

// Exercise the real scene and label layout without timing a machine's GPU.
// Count expensive model draws, independently of how many frames are requested.
function canvas() {
  const noop = () => {};
  const context = new Proxy({
    drawImage: noop, clearRect: noop, clip: noop,
    measureText: text => ({ width: text.length * 6 }),
    createLinearGradient: () => ({ addColorStop: noop }),
    createRadialGradient: () => ({ addColorStop: noop })
  }, { get: (target, key) => target[key] ?? noop });
  return { addEventListener: noop, getContext: () => context,
    getBoundingClientRect: () => ({ width: 1366, height: 768 }) };
}

function testRadar(t, onRedraw, options = {}) {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  global.document = { createElement: canvas };
  global.Path2D = class {
    addPath() {} moveTo() {} lineTo() {} closePath() {} rect() {} roundRect() {} arc() {} quadraticCurveTo() {}
  };
  t.after(() => { delete global.document; delete global.Path2D; });
  const radar = new AirstryMap(canvas(), { onRedraw, ...options });
  t.after(() => radar.releaseBuffers());
  return radar;
}

test("the tower clears traffic and masks taxi routes without copying the full chart", t => {
  const terrain = canvas();
  let width = 1100;
  const radar = testRadar(t, undefined, { terrain, getBounds: () => ({ left: 8, top: 5, width, height: 700 }) });
  const state = { airport: airports.loadAirport("EGLL"), flights: [] };
  const copies = t.mock.method(radar.context, "drawImage");
  const clears = t.mock.method(radar.context, "clearRect");
  const clips = t.mock.method(radar.context, "clip");
  const paint = t.mock.method(radar, "paintTerrain");
  radar.render(state);
  radar.render(state);
  assert.equal(paint.mock.callCount(), 1);
  assert.deepEqual(clears.mock.calls.at(-1).arguments, [0, 0, width, 700]);
  assert.deepEqual(radar.eventPosition({ clientX: 11, clientY: 18 }), { x: 3, y: 13 });

  const flight = { id: "a", status: "ready-to-taxi", ...radar.unproject({ x: 200, y: 200 }) };
  const preview = { flightId: flight.id, points: [radar.unproject({ x: 250, y: 240 })] };
  radar.paintSurfaceRoutes(radar.context, [flight], preview);
  assert.equal(clips.mock.calls.at(-1).arguments[0], radar.surfaceForeground);
  const area = clears.mock.calls.at(-1).arguments.map(Math.round);
  assert.deepEqual(area, [192, 192, 66, 56]);
  assert.ok(!copies.mock.calls.some(call => call.arguments[0] === terrain));

  width = 700;
  radar.render(state);
  assert.equal(paint.mock.callCount(), 2);
  assert.equal(terrain.width, width);
  assert.equal(radar.canvas.width, width);
  radar.releaseBuffers();
  assert.equal(terrain.width, 0);
});

test("panning and zooming Heathrow reuse scenery while labels and building masks follow the camera", t => {
  const redraw = t.mock.fn();
  const radar = testRadar(t, redraw);
  const state = { airport: airports.loadAirport("EGLL"), flights: [], activeRunways: { departure: ["27R"] } };
  const models = t.mock.method(radar, "paintTerminals");
  const ground = t.mock.method(radar, "paintInfield");
  const render = () => radar.render(state, null);
  render();
  const corner = () => radar.buildingMasks[0].parts[0].points[0];
  const world = radar.unproject(corner());
  const checkView = () => {
    assert.equal(radar.getView().moving, true);
    const point = radar.project(world);
    assert.ok(Math.hypot(corner().x - point.x, corner().y - point.y) < 0.01);
    const runway = radar.surfaceLabels.find(label => label.destination?.id === "27R");
    assert.equal(radar.runwayLabelAt(runway).destination.id, "27R");
    const threshold = radar.project(runway.destination);
    assert.ok(Math.hypot(runway.x - threshold.x, runway.y - threshold.y) < 15);
  };
  for (let i = 0; i < 12; i++) {
    radar.panBy(-6, 3);
    render();
    checkView();
    radar.zoomBy(1.01);
    render();
    checkView();
  }
  assert.ok(models.mock.callCount() <= 2, `Repainted the terminals ${models.mock.callCount()} times`);
  assert.equal(ground.mock.callCount(), models.mock.callCount());
  const beforeClosure = models.mock.callCount();
  state.runwayDebris = { "09L": { phase: "reported", x: 300, y: 200 } };
  render();
  assert.equal(models.mock.callCount(), beforeClosure + 1);
  assert.match(radar.surfaceLabels.find(label => label.destination?.id === "27R").text, /×/);
  radar.panBy(900, 0);
  render();
  assert.equal(models.mock.callCount(), beforeClosure + 2);

  // The paused tower needs one last redraw, then it should stay idle.
  const beforeIdle = redraw.mock.callCount();
  t.mock.timers.tick(500);
  assert.equal(redraw.mock.callCount(), beforeIdle + 1);
  assert.equal(radar.cameraLayer, null);
  assert.equal(radar.getView().moving, false);
  render();
  render();
  assert.equal(models.mock.callCount(), beforeClosure + 3);
});

test("a high-DPI zoom reuses one bounded image and remeasures labels only when their size changes", t => {
  const radar = testRadar(t);
  global.devicePixelRatio = 2;
  t.after(() => { delete global.devicePixelRatio; });
  const state = { airport: airports.loadAirport("EGLL"), flights: [], activeRunways: { departure: ["27R"] } };
  const context = radar.terrain.getContext("2d");
  const widths = t.mock.method(context, "measureText");
  const measurements = () => widths.mock.calls.filter(call => call.arguments[0] === "27R").length;
  radar.render(state);
  const initial = measurements();
  assert.ok(initial > 0);
  let buffer;
  context.drawImage = (source, x, y, w, h) => {
    buffer ??= source;
    assert.equal(source, buffer);
    assert.ok(source.width * source.height <= 4_000_000);
    assert.ok(x >= -1e-6 && y >= -1e-6);
    assert.ok(x + w <= source.width + 1e-6 && y + h <= source.height + 1e-6);
  };
  const focus = { x: 130, y: 670 };
  for (const factor of [1.05, 1.4, 1.3, 1.2, 0.75, 0.8, 0.7]) {
    radar.zoomBy(factor, focus);
    radar.render(state);
  }
  assert.equal(measurements(), initial);
  radar.render(state, null, { labelScales: { runway: 1.5 } });
  assert.equal(measurements(), initial + 1);
  t.mock.timers.tick(500);
  assert.equal(buffer.width * buffer.height, 0);
});

test("zoom scales aircraft and hits immediately, then repaints the exact outline once", t => {
  const radar = testRadar(t);
  const state = { airport: airports.loadAirport("EGLL"), flights: [] };
  radar.render(state);
  const flight = { id: "a", callsign: "BAW123", type: "A320", status: "ready-to-taxi",
    heading: 270, ...radar.unproject(radar.screenCenter) };
  state.flights.push(flight);
  const bodies = t.mock.method(radar, "paintAircraftBody");
  const render = () => radar.render(state, flight.id);
  render();
  for (let i = 0; i < 8; i++) {
    flight.heading += 1e-12;
    radar.zoomBy(1.01);
    render();
    const target = radar.targetAt(radar.project(flight));
    assert.equal(target.flight, flight);
    assert.equal(target.aircraftShape.size, radar.zoom);
  }
  assert.equal(bodies.mock.callCount(), 1);
  t.mock.timers.tick(500);
  render();
  render();
  assert.equal(bodies.mock.callCount(), 2);
  flight.heading += 1;
  render();
  assert.equal(bodies.mock.callCount(), 3);
  radar.zoomBy(1.59 / radar.zoom);
  render();
  radar.zoomBy(1.02); // Gear is visible from 1.6×, even mid-gesture.
  render();
  assert.equal(bodies.mock.callCount(), 5);
  const { sprite } = radar.aircraftFrames.get(flight);
  assert.ok(sprite.width > 0);
  radar.releaseBuffers();
  assert.equal(sprite.width, 0);
  assert.equal(radar.aircraftFrames.has(flight), false);
  render();
  assert.equal(radar.targetAt(radar.project(flight)).flight, flight);
  assert.equal(bodies.mock.callCount(), 6);
});

test("stop bars share lamps while open clearances, flash phase and reduced motion stay live", t => {
  const radar = testRadar(t);
  radar.render({ airport: airports.loadAirport("EGLL"), flights: [] });
  const lamps = t.mock.method(radar, "paintAirfieldLamp");
  const bars = [60, 120, 180].map(heading => ({ ...radar.airportCenter, heading, open: false }));
  const paint = (time, reduced = false) => radar.paintRunwayStopBars(radar.context, bars, time, reduced);
  const colors = () => lamps.mock.calls.slice(-5).map(call => call.arguments[4]);
  paint(0);
  paint(0.2);
  assert.equal(lamps.mock.callCount(), 5);
  assert.deepEqual(colors().slice(0, 3), Array(3).fill(radar.colors.collisionWarning));
  bars[1].open = true;
  paint(0.3);
  assert.equal(lamps.mock.callCount(), 10);
  assert.deepEqual(colors().slice(0, 3), Array(3).fill(radar.colors.departure));
  const phase = colors().slice(-2);
  paint(0.7);
  assert.deepEqual(colors().slice(-2), phase.slice().reverse());
  paint(0.7, true);
  assert.deepEqual(colors().slice(-2), [phase[0], phase[0]]);
});

test("taxi hits follow the camera and refresh when an intersection replaces a waypoint", t => {
  const radar = testRadar(t);
  const state = { airport: airports.loadAirport("EGLL"), flights: [] };
  radar.render(state);
  const dot = { kind: "taxiway", id: "TEST", ...radar.unproject({ x: 400, y: 205 }) };
  const options = { taxiDestinations: { waypoints: [dot], taxiways: [dot.id] } };
  const render = () => radar.render(state, "a", options);
  const targets = t.mock.method(radar, "taxiWaypointTargets");
  render();
  const initial = targets.mock.callCount();
  render();
  assert.equal(targets.mock.callCount(), initial);
  assert.equal(radar.targetAt(radar.project(dot)).destination, dot);
  radar.panBy(60, 18);
  render();
  assert.equal(radar.targetAt({ x: 400, y: 205 }), undefined);
  assert.equal(radar.targetAt(radar.project(dot)).destination, dot);
  const entry = { ...dot, kind: "runway", id: "27R", entryId: "27R-S1", taxiway: "S1", remainingFeet: 9000 };
  options.taxiDestinations = { ...options.taxiDestinations, entries: [entry] };
  render();
  assert.equal(radar.targetAt(radar.project(dot)).destination, entry);
  assert.equal(radar.cycleTaxiTarget(1), entry);
  radar.releaseBuffers();
  render();
  assert.equal(radar.focusedTaxiDestination(), entry);
  assert.equal(radar.hoveredTaxiDestination, entry);
  radar.render(state, null);
  assert.equal(radar.targetAt(radar.project(dot)), undefined);
  assert.equal(radar.focusedTaxiDestination(), null);
});

test("cached flight readouts update on instrument and safety state changes", t => {
  const radar = testRadar(t);
  const state = { airport: airports.loadAirport("KVNY"), flights: [] };
  radar.render(state);
  const flight = { id: "a", callsign: "N1234", type: "C172", kind: "ga", heading: 20,
    status: "approaching", altitude: 4200, speed: 95, ...radar.unproject(radar.screenCenter) };
  state.flights.push(flight);
  const text = [];
  radar.context.fillText = value => text.push(value);
  const check = expected => {
    text.length = 0;
    radar.render(state, flight.id);
    assert.ok(text.includes(expected), text.join(", "));
  };
  check("4,200 FT  ·  95 KT");
  flight.altitude -= 100;
  state.collisionWarnings = [flight.id];
  check("COLLISION ALERT");
  state.collisionWarnings = [];
  flight.emergency = { status: "expired" };
  check("EMERGENCY OVERDUE");
  delete flight.emergency;
  check("4,100 FT  ·  95 KT");
});
