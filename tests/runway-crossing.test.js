"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
require("../src/airports-data.js");
const airports = require("../src/airports.js");
const Simulation = require("../src/simulation.js");

// Bengaluru's generated apron is north of 09L, so departures to 09R must cross it.
function tower(code = "VOBL", checkpoint) {
  const sim = new Simulation(airports.loadAirport(code), {
    random: () => 0.5, seedTraffic: false, checkpoint,
    weatherMode: "manual", weather: { direction: 90, speed: 0, visibility: 10 },
    incidentRate: "off", airportIncidentRate: "off", ambientTraffic: "off"
  });
  sim.tickTraffic = () => {};
  return sim;
}

function until(sim, done) {
  const deadline = sim.state.elapsed + 300;
  while (!done() && !sim.state.gameOver && sim.state.elapsed < deadline) sim.step(0.1);
  assert.ok(done(), JSON.stringify(sim.state.log.slice(0, 4)));
}

function departure(sim, kind = "commercial", runway = "09R", destination = { kind: "runway", id: runway }) {
  sim.setRunways(sim.state.activeRunways.arrival, [runway]);
  assert.ok(sim.spawn("departure", kind));
  const flight = sim.state.flights.at(-1);
  assert.ok(sim.command(flight.id, "pushback"));
  until(sim, () => flight.status === "ready-to-taxi");
  assert.ok(sim.command(flight.id, "progressive-taxi", destination));
  return flight;
}

function waitAtBar(sim, flight) {
  until(sim, () => flight.runwayHold?.waiting);
  const { key } = flight.runwayHold;
  assert.equal(flight.speed, 0);
  assert.equal(sim.groundPointOnRunway(flight), false);
  const bar = sim.state.runwayStopBars.find(b => b.runway === key && Math.hypot(b.x - flight.x, b.y - flight.y) < 1);
  assert.ok(bar);
  assert.equal(bar.open, false);
  assert.equal(sim.command(flight.id, "resume-taxi"), false);
  assert.equal(sim.command(flight.id, "takeoff"), false);
  return key;
}

function permit(sim, flight) {
  const { key, runway } = flight.runwayHold;
  assert.ok(sim.command(flight.id, "cross-runway"));
  assert.ok(sim.state.runwayStopBars.some(b => b.runway === key && b.open));
  assert.ok(sim.state.log[0].message.startsWith(`Cross runway ${runway}.`));
  assert.equal(sim.command(flight.id, "cross-runway"), false);
}

test("Bengaluru A5 to 09R stops at 09L and retains the original destination", () => {
  const sim = tower();
  const flight = departure(sim);
  assert.equal(flight.gate, "A5");
  const destination = flight.route.at(-1);
  assert.match(sim.state.log[0].message, /Hold short of runway 09L/);
  assert.equal(waitAtBar(sim, flight), "09L");
  sim.step(45);
  assert.match(sim.state.log[0].message, /Holding short of runway 09L. Request crossing/);
  permit(sim, flight);
  until(sim, () => sim.groundPointOnRunway(flight));
  until(sim, () => flight.status === "holding-short");
  assert.equal(flight.x, destination.x);
  assert.equal(flight.y, destination.y);
  assert.equal(flight.runway, "09R");
  assert.equal(sim.state.runwayStopBars.some(b => b.open), false);
});

test("Heathrow Terminal 4 departures hold short of 27L on the way to 27R", () => {
  const sim = tower("EGLL");
  // Only Terminal 4 has free stands on this shift.
  sim.airport.gates = sim.airport.gates.filter(gate => /^4\d{2}$/.test(gate.id));
  sim.setRunways(["27L"], ["27R"]);
  const flight = departure(sim, "commercial", "27R");
  assert.match(flight.gate, /^4\d{2}$/);
  assert.equal(waitAtBar(sim, flight), "09R");
  assert.equal(flight.runwayHold.runway, "27L");
  permit(sim, flight);
  until(sim, () => sim.groundPointOnRunway(flight));
  until(sim, () => flight.status === "holding-short");
  assert.equal(flight.runway, "27R");
  assert.equal(sim.state.stats.incursions, 0);
});

test("early takeoff clearance cannot bypass a crossing or be lost on reload", () => {
  const sim = tower();
  const flight = departure(sim, "ga");
  assert.ok(sim.command(flight.id, "takeoff"));
  waitAtBar(sim, flight);
  const restore = sim => tower(sim.airport.icao, JSON.parse(JSON.stringify(sim.createCheckpoint())));
  const held = restore(sim);
  const restored = held.state.flights[0];
  assert.ok(restored.takeoffCleared);
  waitAtBar(held, restored);
  permit(held, restored);
  const released = restore(held);
  until(released, () => released.state.flights[0].status === "taking-off");
  assert.equal(released.state.flights[0].runway, "09R");
});

test("an inbound taxi to stand uses the active reciprocal designator for the same strip", () => {
  const sim = tower();
  sim.setRunways(["09R"], ["27R"]);
  assert.ok(sim.spawn("arrival", "commercial"));
  const flight = sim.state.flights[0];
  assert.ok(sim.command(flight.id, "direct-land"));
  until(sim, () => flight.status === "runway-exit");
  assert.ok(sim.command(flight.id, "taxi-in"));
  const stand = flight.gate;
  assert.equal(waitAtBar(sim, flight), "09L");
  assert.equal(flight.runwayHold.runway, "27R");
  permit(sim, flight);
  until(sim, () => flight.status === "parked");
  assert.equal(flight.gate, stand);
});

test("an emergency escort keeps its stand reserved while waiting for a crossing", () => {
  const sim = tower();
  sim.setRunways(["09R"], ["09L"]);
  assert.ok(sim.spawn("arrival", "commercial"));
  const flight = sim.state.flights[0];
  assert.ok(sim.declareEmergency(flight, { reason: "Fuel emergency", deadline: 600 }));
  assert.ok(sim.command(flight.id, "direct-land"));
  assert.equal(waitAtBar(sim, flight), "09L");
  assert.equal(flight.taxiHeldFrom, "emergency-escort");
  const stand = flight.gate;
  assert.ok(stand);
  assert.notEqual(sim.gateFor(flight.kind, null, undefined, stand)?.id, stand);
  permit(sim, flight);
  until(sim, () => flight.status === "parked");
  assert.equal(flight.gate, stand);
});

test("a replacement taxiway route needs its own permission and can be abandoned for a stand", () => {
  const sim = tower();
  const flight = departure(sim);
  waitAtBar(sim, flight);
  const junction = sim.airport.taxiways.find(taxiway => taxiway.id === "B1").points[0];
  assert.ok(sim.command(flight.id, "progressive-taxi", { kind: "taxiway", id: "B1", ...junction }));
  waitAtBar(sim, flight);
  permit(sim, flight);
  assert.ok(sim.command(flight.id, "hold-taxi"));
  assert.ok(sim.command(flight.id, "taxi-in"));
  assert.equal(flight.runwayHold, null);
  assert.equal(sim.state.runwayStopBars.some(b => b.open), false);
  until(sim, () => flight.status === "at-gate");
});

test("one crossing clearance per physical strip on a multi-runway San Francisco route", () => {
  const sim = tower("KSFO");
  const flight = departure(sim, "commercial", "28R");
  for (const key of ["01L", "01R", "10R", "10L"]) {
    assert.equal(waitAtBar(sim, flight), key);
    assert.ok(!flight.crossingClearances?.length);
    permit(sim, flight);
  }
  until(sim, () => flight.status === "holding-short");
  assert.equal(flight.runway, "28R");
});

test("a full-length Oshkosh 31 departure holds on A1 before entering the runway", () => {
  const sim = tower("KOSH");
  const flight = departure(sim, "ga", "31");
  assert.ok(!flight.runwayHold);
  until(sim, () => flight.status === "holding-short");
  assert.equal(sim.taxiAttachment(flight).segment.taxiway, "A1");
  assert.ok(sim.command(flight.id, "takeoff"));
  until(sim, () => flight.status === "climbing");
});

test("taxiing to C across the Oshkosh threshold counts as a single runway entry", () => {
  const sim = tower("KOSH");
  const beyond = sim.airport.taxiways.find(taxiway => taxiway.id === "C").points.at(-2);
  const flight = departure(sim, "ga", "31", { kind: "taxiway", id: "C", ...beyond });
  assert.equal(waitAtBar(sim, flight), "13");
  permit(sim, flight);
  until(sim, () => sim.groundPointOnRunway(flight));
  until(sim, () => !sim.groundPointOnRunway(flight));
  until(sim, () => {
    assert.equal(sim.groundPointOnRunway(flight), false);
    return flight.status === "at-taxi-point";
  });
  assert.equal(flight.taxiway, "C");
});

test("a queue advances to the bar without sharing the lead aircraft's permission", () => {
  const sim = tower();
  const leader = departure(sim);
  const follower = departure(sim);
  waitAtBar(sim, leader);
  until(sim, () => follower.taxiFollowing === leader.id && follower.speed === 0);
  permit(sim, leader);
  waitAtBar(sim, follower);
  assert.equal(follower.runwayHold.key, "09L");
  assert.equal(sim.state.stats.incursions, 0);
});

test("a takeoff clearance at Van Nuys does not authorise crossing the parallel strip during line-up", () => {
  const sim = tower("KVNY");
  const flight = departure(sim, "ga", "16L");
  until(sim, () => flight.status === "holding-short");
  assert.ok(sim.command(flight.id, "takeoff"));
  assert.equal(waitAtBar(sim, flight), "16R");
  assert.equal(flight.taxiHeldFrom, "taking-off");
  permit(sim, flight);
  until(sim, () => flight.status === "climbing");
});

for (const [arrival, parallel] of [["16L", "16R"], ["34R", "34L"]]) {
  test(`the Van Nuys ${arrival} landing exit stops short of closed ${parallel} before taxi to stand`, () => {
    const sim = tower("KVNY");
    sim.setRunways([arrival], [parallel]);
    assert.ok(sim.spawn("arrival", "ga", { allowTraining: false }));
    const flight = sim.state.flights[0];
    assert.ok(sim.command(flight.id, "direct-land"));
    assert.ok(sim.spotRunwayDebris(parallel));
    assert.equal(waitAtBar(sim, flight), "16R");
    assert.equal(flight.taxiHeldFrom, "landing");
    assert.equal(flight.runwayHold.runway, parallel);
    assert.equal(sim.command(flight.id, "cross-runway"), false);
    delete sim.state.runwayDebris["16R"];
    sim.step(1);
    permit(sim, flight);
    until(sim, () => flight.status === "runway-exit");
    assert.equal(sim.groundPointOnRunway(flight), false);
    assert.ok(sim.command(flight.id, "taxi-in"));
    until(sim, () => flight.status === "parked");
  });
}

test("a controller can still authorise a dangerous crossing in front of landing traffic", () => {
  const sim = tower();
  const flight = departure(sim);
  waitAtBar(sim, flight);
  assert.ok(sim.spawn("arrival", "commercial"));
  const arrival = sim.state.flights.at(-1);
  assert.ok(sim.command(arrival.id, "direct-land"));
  until(sim, () => arrival.status === "landing" && arrival.leg === 2 && arrival.x > flight.x - 22);
  assert.equal(sim.state.stats.incursions, 0);
  permit(sim, flight);
  until(sim, () => sim.state.gameOver);
  assert.equal(sim.state.stats.incursions, 1);
  assert.equal(sim.state.stats.collisions, 1);
});

for (const reason of ["snow", "condition", "debris"]) {
  test(`${reason} closure blocks both ends, preserves the route and needs clearance on reopening`, () => {
    const sim = tower();
    const flight = departure(sim);
    if (reason === "snow") sim.state.runwaySnow["09L"] = 100;
    if (reason === "condition") sim.runwayCondition = id => sim.runwaySurfaceKey(id) === "09L" ? 20 : 100;
    if (reason === "debris") assert.ok(sim.spotRunwayDebris("27R"));
    waitAtBar(sim, flight);
    const route = structuredClone(flight.route);
    for (const end of ["09L", "27R"]) {
      sim.setRunways([end], ["09R"]);
      assert.equal(flight.runwayHold.runway, end);
      assert.equal(sim.command(flight.id, "cross-runway"), false);
      sim.step(2);
      assert.deepEqual(flight.route, route);
    }
    sim.state.runwaySnow["09L"] = 0;
    delete sim.state.runwayDebris["09L"];
    delete sim.runwayCondition;
    sim.step(1);
    assert.equal(flight.status, "taxi-held");
    permit(sim, flight);
    until(sim, () => flight.status === "holding-short");
  });
}

test("a closure between clearance and entry revokes permission, but lets traffic already on the strip exit", () => {
  const sim = tower();
  const flight = departure(sim);
  waitAtBar(sim, flight);
  permit(sim, flight);
  sim.step(0.4);
  sim.state.runwaySnow["09L"] = 100;
  waitAtBar(sim, flight);
  assert.equal(sim.command(flight.id, "cross-runway"), false);
  sim.state.runwaySnow["09L"] = 0;
  permit(sim, flight);
  until(sim, () => sim.groundPointOnRunway(flight));
  sim.state.runwaySnow["09L"] = 100;
  until(sim, () => flight.status === "holding-short");
  assert.equal(sim.groundPointOnRunway(flight), false);
});
