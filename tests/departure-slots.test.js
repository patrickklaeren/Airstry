"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
require("../src/airports-data.js");
const airports = require("../src/airports.js");
const Simulation = require("../src/simulation.js");
const Progression = require("../src/progression.js");

function tower(kind = "commercial", save = {}) {
  const random = () => 0.57;
  const sim = new Simulation(airports.loadAirport("EGLL"), {
    random, progression: new Progression(save.profile, () => {}, random), checkpoint: save.checkpoint,
    seedTraffic: false, weatherMode: "manual", weather: { direction: 90, speed: 0, visibility: 10 },
    incidentRate: "off", airportIncidentRate: "off", ambientTraffic: "off"
  });
  sim.tickTraffic = () => {};
  sim.militaryExerciseDue = Infinity;
  if (!save.checkpoint) assert.ok(sim.spawn("departure", kind));
  return sim;
}

function reload(sim) {
  const saved = { profile: sim.progression.profile, checkpoint: sim.createCheckpoint() };
  return tower("commercial", JSON.parse(JSON.stringify(saved)));
}

function pushBack(sim, flight) {
  assert.ok(sim.command(flight.id, "pushback"));
  sim.step(12);
  assert.equal(flight.status, "ready-to-taxi");
}

function delays(sim) {
  return sim.progression.profile.transactions.filter(entry => entry.kind === "delay").map(entry => entry.amount);
}

test("returning to stand keeps the original departure slot and late fees through a second pushback", () => {
  const sim = tower();
  const [flight] = sim.state.flights;
  assert.equal(flight.groundDeadline, 150);
  pushBack(sim, flight);
  assert.ok(sim.command(flight.id, "taxi-in"));
  sim.step(10);
  assert.equal(flight.status, "at-gate");
  assert.equal(flight.groundDeadline, 150);
  assert.match(sim.state.log[0].message, /original departure slot/i);
  sim.step(178 - sim.state.elapsed);
  assert.deepEqual(delays(sim), [-425]);
  assert.ok(sim.command(flight.id, "pushback"));
  assert.equal(flight.groundDeadline, 150);
  assert.equal(flight.groundPenaltyDue, 180);
  assert.equal(flight.groundPenalties, 1);
  sim.step(3);
  assert.deepEqual(delays(sim), [-425, -425]);
});

test("a flight already late keeps its penalty count and billing interval across a return and reload", () => {
  const sim = tower();
  const [flight] = sim.state.flights;
  sim.step(151);
  pushBack(sim, flight);
  assert.ok(sim.command(flight.id, "taxi-in"));
  sim.step(10);
  const resumed = reload(sim);
  const [restored] = resumed.state.flights;
  assert.equal(restored.status, "at-gate");
  assert.ok(resumed.command(restored.id, "pushback"));
  assert.equal(restored.groundDeadline, 150);
  assert.equal(restored.groundPenaltyDue, 180);
  assert.equal(restored.groundPenalties, 1);
  resumed.step(8);
  assert.equal(restored.groundPenalties, 2);
  assert.deepEqual(delays(resumed), [-425, -425]);
});

test("an older shift missing its departure slot explains the replacement at pushback and retains previous fees", () => {
  const sim = tower();
  sim.step(151);
  const [flight] = sim.state.flights;
  // Older shifts saved a returned commercial flight with both clocks cleared.
  sim.stopGroundTimer(flight);
  const resumed = reload(sim);
  const [restored] = resumed.state.flights;
  assert.equal(restored.groundDeadline, null);
  assert.ok(resumed.command(restored.id, "pushback"));
  assert.equal(restored.groundDeadline, resumed.state.elapsed + 150);
  assert.equal(restored.groundPenalties, 1);
  assert.match(resumed.state.log[0].message, /no .*slot.*150 seconds/i);
});

test("a pilot-requested fault return ends the departure without further delay penalties", () => {
  const sim = tower();
  const [flight] = sim.state.flights;
  pushBack(sim, flight);
  sim.requestStandReturn(flight);
  assert.ok(sim.command(flight.id, "taxi-in"));
  sim.step(6);
  assert.equal(flight.status, "parked");
  assert.equal(flight.groundDeadline, null);
  assert.equal(flight.groundPenaltyDue, null);
  sim.step(160);
  assert.deepEqual(delays(sim), []);
});

test("an airborne emergency return remains exempt from the original departure and handoff deadlines", () => {
  const sim = tower();
  const [flight] = sim.state.flights;
  const deadline = flight.groundDeadline;
  pushBack(sim, flight);
  assert.ok(sim.command(flight.id, "taxi"));
  assert.ok(sim.command(flight.id, "takeoff"));
  while (flight.status !== "climbing" && sim.state.elapsed < deadline) sim.step(0.1);
  assert.equal(flight.status, "climbing");
  sim.step(0.5);
  assert.ok(sim.declareEmergency(flight, { reason: "Medical emergency" }));
  sim.step(deadline + 1 - sim.state.elapsed);
  assert.equal(flight.direction, "arrival");
  assert.equal(flight.groundDeadline, null);
  assert.equal(flight.handoffDeadline, null);
  assert.deepEqual(delays(sim), []);
});

test("a weather-deferred VFR departure remains exempt through a later pushback", () => {
  const sim = tower("ga");
  const [flight] = sim.state.flights;
  pushBack(sim, flight);
  sim.setWeather({ direction: 90, speed: 0, visibility: 1 });
  assert.ok(sim.command(flight.id, "defer-departure"));
  sim.step(160);
  assert.equal(flight.status, "at-gate");
  assert.ok(flight.weatherDeferred);
  sim.setWeather({ direction: 90, speed: 0, visibility: 10 });
  pushBack(sim, flight);
  assert.equal(flight.groundDeadline, null);
  assert.deepEqual(delays(sim), []);
});
