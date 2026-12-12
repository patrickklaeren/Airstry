"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
require("../src/airports-data.js");
const airports = require("../src/airports.js");
const Simulation = require("../src/simulation.js");
const Progression = require("../src/progression.js");

function tower(options = {}) {
  let seed = 41;
  const random = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 2 ** 32);
  const simulation = new Simulation(airports.loadAirport("EGLL"), {
    random, progression: new Progression(null, () => {}, random), seedTraffic: false,
    weatherMode: "manual", weather: { direction: 90, speed: 0, visibility: 10 },
    incidentRate: "off", airportIncidentRate: "off", ambientTraffic: "off", ...options
  });
  simulation.tickTraffic = () => {};
  simulation.militaryExerciseDue = Infinity;
  return simulation;
}

function divert(simulation, kind) {
  assert.ok(simulation.spawn("arrival", kind));
  const flight = simulation.state.flights[0];
  assert.ok(simulation.command(flight.id, "divert"));
  return flight;
}

for (const kind of ["commercial", "ga"]) {
  test(`a missed ${kind} diversion handoff transfers once at the sector boundary`, () => {
    const simulation = tower();
    const { state, progression } = simulation;
    const flight = divert(simulation, kind);
    simulation.step(15);
    assert.ok(flight.diversion.exitAt > state.elapsed);
    simulation.step(flight.diversion.exitAt - state.elapsed - 5);
    assert.ok(flight.sectorExitWarning);
    assert.ok(state.log.some(entry => /sector boundary.*handoff/i.test(entry.message)));
    assert.equal(state.stats.rating, 3);
    simulation.step(6);
    assert.equal(state.flights.length, 0);
    assert.equal(state.passingTraffic.length, 1);
    assert.equal(state.passingTraffic[0].callsign, flight.callsign);
    assert.equal(state.stats.rating, 2.5);
    assert.equal(state.stats.handled, 0);
    // The slower GA flight can remain in the sector through a rent payment.
    assert.deepEqual(progression.profile.transactions.filter(t => t.amount < 0).map(t => t.kind), ["diversion"]);
    simulation.step(1080);
    assert.equal(state.passingTraffic.length, 0);
    assert.equal(state.gameOver, false);
    assert.equal(state.stats.collisions, 0);
    assert.equal(state.stats.rating, 2.5);
    assert.equal(state.log.filter(entry => /missed diversion handoff/i.test(entry.message)).length, 1);
  });
}

test("an explicit diversion handoff preserves credit and has no missed transfer penalty", () => {
  const simulation = tower();
  const flight = divert(simulation, "commercial");
  simulation.step(15);
  assert.ok(simulation.command(flight.id, "handoff"));
  simulation.step(180);
  assert.equal(simulation.state.stats.handled, 1);
  assert.equal(simulation.state.stats.rating, 3);
  assert.equal(simulation.state.log.filter(entry => /missed diversion handoff/i.test(entry.message)).length, 0);
});

test("a restored diversion beyond the boundary transfers before a stale crash deadline", () => {
  const simulation = tower();
  const flight = divert(simulation, "commercial");
  flight.x = simulation.sectorCenter.x + 4000 * simulation.units;
  flight.fuelWarning = true;
  flight.emergency = { status: "expired", reason: "Fuel emergency", crashAt: 0.01 };
  const checkpoint = JSON.parse(JSON.stringify(simulation.createCheckpoint()));
  const resumed = tower({ checkpoint });
  resumed.step(0.2);
  assert.equal(resumed.state.gameOver, false);
  assert.equal(resumed.state.flights.length, 0);
  assert.equal(resumed.state.stats.rating, 2.5);
  assert.equal(resumed.state.passingTraffic[0].destination, flight.diversion.icao);
});

test("ordinary unhandled arrivals still incur the existing sector penalty", () => {
  const simulation = tower();
  simulation.spawn("arrival", "commercial");
  const flight = simulation.state.flights[0];
  Object.assign(flight, {
    x: simulation.sectorCenter.x + 2199 * simulation.units, y: simulation.sectorCenter.y,
    heading: 90, targetHeading: 90
  });
  simulation.step(1);
  assert.equal(simulation.state.flights.length, 0);
  assert.equal(simulation.progression.profile.transactions[0].kind, "unhandled-arrival");
  assert.equal(simulation.state.stats.rating, 3);
});

test("a fuel-critical diversion stays at risk only until sector exit", () => {
  for (const leaving of [false, true]) {
    const simulation = tower();
    const flight = divert(simulation, "commercial");
    flight.fuelSeconds = 8;
    if (leaving) Object.assign(flight, {
      x: simulation.sectorCenter.x + 2199 * simulation.units, y: simulation.sectorCenter.y,
      heading: 90, targetHeading: 90
    });
    simulation.step(5);
    assert.equal(simulation.state.gameOver, !leaving);
    assert.equal(simulation.state.stats.collisions, leaving ? 0 : 1);
    // An expired emergency deadline costs one point before the crash itself.
    assert.equal(simulation.state.stats.rating, leaving ? 2.5 : 0);
  }
});

for (const collisionMode of ["passive", "realistic"]) {
  test(`an airborne collision reduces tower safety in ${collisionMode} mode`, () => {
    const simulation = tower({ collisionMode });
    const { state, progression } = simulation;
    simulation.loadDevScenario("dev1");
    for (let i = 0; i < 8; i++) simulation.recordSuccessfulFlight();
    assert.equal(state.stats.rating, 5);
    simulation.step(19);
    assert.equal(state.stats.collisions, 1);
    assert.equal(state.stats.incursions, 0);
    assert.equal(state.stats.rating, 3);
    assert.equal(state.gameOver, collisionMode === "realistic");
    assert.equal(progression.airportState("EGLL").reputation, 65);
  });
}

test("success after a collision can recover to four stars, including a resumed 0.21 shift", () => {
  const simulation = tower({ collisionMode: "passive" });
  simulation.loadDevScenario("dev1");
  simulation.step(19);
  for (let i = 0; i < 20; i++) simulation.recordSuccessfulFlight();
  assert.equal(simulation.state.stats.rating, 4);
  const checkpoint = JSON.parse(JSON.stringify(simulation.createCheckpoint()));
  checkpoint.state.stats.rating = 5;
  const resumed = tower({ checkpoint });
  assert.equal(resumed.state.stats.rating, 4);
  resumed.loadDevScenario("dev1");
  resumed.step(19);
  assert.equal(resumed.state.stats.rating, 2);
  assert.equal(resumed.state.stats.collisions, 2);
});
