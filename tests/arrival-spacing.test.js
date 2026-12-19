"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
require("../src/airports-data.js");
const airports = require("../src/airports.js");
const Simulation = require("../src/simulation.js");
const Progression = require("../src/progression.js");

function tower(seed) {
  const random = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 2 ** 32);
  const sim = new Simulation(airports.loadAirport("EGLL"), {
    random, progression: new Progression(null, () => {}, random), seedTraffic: false,
    weatherMode: "manual", weather: { direction: 90, speed: 0, visibility: 10 },
    incidentRate: "off", airportIncidentRate: "off", ambientTraffic: "off", touchAndGoEnabled: false
  });
  sim.tickTraffic = () => {};
  sim.militaryExerciseDue = Infinity;
  sim.setRunways(["09L"], ["09R"]);
  return sim;
}

function advanceUntil(sim, done, seconds = 180) {
  const limit = sim.state.elapsed + seconds;
  while (!done() && !sim.state.gameOver && sim.state.elapsed < limit) sim.step(0.1);
  assert.ok(done(), JSON.stringify(sim.state.log.slice(0, 4)));
}

function clearPair(sim, kind = "commercial") {
  assert.ok(sim.spawn("arrival", kind));
  assert.ok(sim.spawn("arrival", kind));
  const [first, second] = sim.state.flights;
  assert.ok(sim.command(first.id, "land"));
  assert.ok(sim.command(second.id, "land"));
  assert.equal(second.arrivalSequence, 2);
  return [first, second];
}

test("manual speed can be handed back without cancelling the landing clearance or changing its route", () => {
  const sim = tower(1);
  const [first, second] = clearPair(sim);
  const route = structuredClone(second.route);
  assert.ok(sim.command(second.id, "approach-speed", 210));
  assert.ok(sim.command(second.id, "approach-speed", 155));
  assert.ok(sim.getActions(second.id).some(action => action.id === "resume-spacing"));
  assert.ok(sim.command(second.id, "resume-spacing"));
  assert.equal(second.targetApproachSpeed, null);
  assert.equal(second.landingCleared, true);
  assert.deepEqual(second.route, route);
  assert.match(sim.state.log[0].message, /Resume automatic spacing for runway 09L/);
  assert.equal(sim.command(second.id, "resume-spacing"), false);
  sim.step(1);
  assert.ok(second.sequencingSpeed < 155);
  advanceUntil(sim, () => first.status === "landing");
  assert.equal(first.arrivalSequence, 1);
  assert.equal(second.arrivalSequence, 2);
  assert.equal(second.status, "approaching");
});

test("an overtaking arrival is announced as number one on the first tick of final", () => {
  const sim = tower(1);
  const [first, second] = clearPair(sim);
  assert.ok(sim.command(second.id, "approach-speed", 210));
  assert.ok(sim.command(second.id, "approach-speed", 155));
  advanceUntil(sim, () => second.status === "landing");
  assert.equal(second.arrivalSequence, 1);
  assert.equal(first.arrivalSequence, 2);
  assert.equal(second.targetApproachSpeed, null);
  sim.step(2);
  const calls = sim.state.log.filter(call => call.callsign === second.callsign && call.speaker === "pilot"
    && call.message.includes("Number 1 on final for runway 09L"));
  assert.equal(calls.length, 1);
  advanceUntil(sim, () => first.status === "landing");
  assert.equal(first.arrivalSequence, 1);
  assert.equal(sim.state.stats.incursions, 0);
});

test("giving speed control back preserves a priority clearance and the emergency deadline", () => {
  const sim = tower(1);
  const [first, second] = clearPair(sim);
  assert.ok(sim.command(second.id, "approach-speed", 190));
  assert.ok(sim.declareEmergency(second, { reason: "Medical emergency" }));
  const deadline = second.emergency.deadline;
  assert.ok(sim.command(second.id, "direct-land"));
  assert.ok(sim.command(second.id, "resume-spacing"));
  assert.equal(second.arrivalSequence, 1);
  assert.equal(first.arrivalSequence, 2);
  advanceUntil(sim, () => second.altitude === 0);
  assert.ok(sim.state.elapsed < deadline);
  assert.equal(second.emergency.status, "landed");
  assert.equal(sim.state.stats.incursions, 0);
});

for (const kind of ["commercial", "ga"]) {
  test(`${kind} speed, displacement and threshold time agree across the approach and final`, () => {
    const sim = tower(41);
    assert.ok(sim.spawn("arrival", kind));
    const [flight] = sim.state.flights;
    assert.ok(sim.command(flight.id, "land"));
    const estimate = sim.arrivalSequenceTimes(flight);
    const measure = () => {
      const { x, y } = flight;
      sim.step(0.1);
      return { speed: flight.speed, distance: Math.hypot(flight.x - x, flight.y - y) };
    };
    let approach;
    while (flight.status === "approaching" && sim.state.elapsed < 180 && !sim.state.gameOver) {
      const sample = measure();
      if (flight.status === "approaching") approach = sample;
    }
    assert.equal(flight.status, "landing");
    assert.ok(flight.speed < approach.speed);
    const final = measure();
    assert.ok(final.speed < approach.speed);
    assert.ok(final.distance < approach.distance);
    assert.ok(Math.abs(final.distance / approach.distance - final.speed / approach.speed) < 1e-6);
    advanceUntil(sim, () => flight.leg === 1);
    assert.ok(Math.abs(sim.state.elapsed - estimate.approach - estimate.final) < 0.2);
    advanceUntil(sim, () => flight.leg === 2);
    const roll = measure();
    assert.ok(roll.speed < final.speed && roll.distance < final.distance);
  });

  test(`${kind} stand slots allow two immediate arrivals to share the runway and taxi in`, () => {
    const sim = tower(1);
    const pair = clearPair(sim, kind);
    for (const flight of pair) {
      advanceUntil(sim, () => flight.status === "runway-exit", 240);
      assert.ok(sim.command(flight.id, "taxi-in"));
      if (kind === "ga") {
        // Heathrow's GA apron is south of the departure runway.
        advanceUntil(sim, () => flight.runwayHold?.waiting);
        assert.equal(flight.runwayHold.runway, "09R");
        assert.ok(sim.command(flight.id, "cross-runway"));
      }
      advanceUntil(sim, () => flight.status === "parked");
      assert.equal(flight.groundPenalties, 0);
    }
  });
}
