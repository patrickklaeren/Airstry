"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
require("../src/airports-data.js");
const airports = require("../src/airports.js");
const AirportBuilder = require("../src/airport-builder.js");
const Simulation = require("../src/simulation.js");

function tower(airport = airports.loadAirport("EGLL"), checkpoint) {
  const sim = new Simulation(airport, {
    seedTraffic: false, checkpoint, random: () => 0.5,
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

function ready(sim, kind = "commercial") {
  assert.ok(sim.spawn("departure", kind));
  const flight = sim.state.flights.at(-1);
  flight.type = kind === "ga" ? "C172" : "A321";
  assert.ok(sim.command(flight.id, "pushback"));
  until(sim, () => flight.status === "ready-to-taxi");
  return flight;
}

const near = (a, b) => Math.hypot(a.x - b.x, a.y - b.y) < 0.01;
const entry = (sim, flight, runway, name) => sim.departureEntries(flight.id)
  .find(e => e.id === runway && e.taxiway === name);

function holdShort(sim, kind = "commercial", runway = "09L", taxiway) {
  sim.setRunways([runway], [runway]);
  const flight = ready(sim, kind);
  const destination = taxiway ? entry(sim, flight, runway, taxiway) : { kind: "runway", id: runway };
  assert.ok(sim.command(flight.id, "progressive-taxi", destination));
  assert.equal(sim.command(flight.id, "line-up"), false);
  until(sim, () => flight.status === "holding-short" || flight.runwayHold?.waiting);
  assert.equal(flight.status, "holding-short");
  return flight;
}

test("line up and wait opens the entry bar, stops on the centreline and survives reload", () => {
  const sim = tower();
  const flight = holdShort(sim);
  const bar = sim.state.runwayStopBars.find(b => near(b, flight));
  assert.equal(bar.open, false);
  assert.ok(sim.command(flight.id, "line-up"));
  assert.equal(flight.status, "lining-up");
  assert.equal(bar.open, true);
  assert.equal(flight.onDepartureRunway, false);
  assert.match(sim.state.log[0].message, /line up and wait/i);
  assert.ok(near(flight.route.at(-1), sim.ends.get("09L").threshold));
  until(sim, () => flight.status === "lined-up");
  assert.equal(bar.open, false);
  assert.equal(flight.onDepartureRunway, true);
  assert.equal(flight.speed, 0);
  assert.equal(flight.altitude, 0);
  assert.equal(flight.route.length, 0);
  assert.equal(sim.state.log[0].speaker, "pilot");
  assert.match(sim.state.log[0].message, /lined up.*09L/i);
  assert.ok(sim.runwayOccupiedForService(sim.runwaySurface("09L")));
  const checkpoint = JSON.parse(JSON.stringify(sim.createCheckpoint()));
  const resumed = tower(Simulation.checkpointAirport(checkpoint, "EGLL"), checkpoint);
  const [waiting] = resumed.state.flights;
  resumed.step(60);
  assert.ok(near(waiting, flight));
  assert.equal(waiting.status, "lined-up");
  assert.equal(waiting.speed, 0);
  assert.equal(waiting.onDepartureRunway, true);
  assert.ok(resumed.command(waiting.id, "takeoff"));
  until(resumed, () => waiting.status === "climbing");
  assert.equal(waiting.onDepartureRunway, false);
});

test("a lined-up intersection departure starts its roll at the assigned intersection", () => {
  const sim = tower();
  const flight = holdShort(sim, "commercial", "09L", "A8");
  const entry = flight.departureEntry;
  assert.ok(sim.command(flight.id, "line-up"));
  until(sim, () => flight.status === "lined-up");
  assert.ok(Math.abs(flight.x - entry.x) < 1);
  assert.match(sim.state.log[0].message, /09L at A8/);
  assert.ok(sim.command(flight.id, "takeoff"));
  assert.equal(flight.route.length, 1);
  assert.ok(flight.route[0].x > flight.x && flight.route[0].x < sim.ends.get("09L").opposite.x);
  until(sim, () => flight.status === "climbing");
});

test("a fault while lined up requires a vacate clearance without starting a takeoff roll", () => {
  const sim = tower();
  const flight = holdShort(sim);
  assert.ok(sim.command(flight.id, "line-up"));
  until(sim, () => flight.status === "lined-up");
  sim.requestStandReturn(flight);
  sim.step(5);
  assert.equal(flight.status, "lined-up");
  assert.equal(flight.speed, 0);
  assert.ok(!flight.rejectedTakeoffReason);
  assert.equal(sim.command(flight.id, "takeoff"), false);
  assert.ok(sim.command(flight.id, "vacate-runway"));
  until(sim, () => flight.status === "stand-return-requested");
  assert.ok(sim.command(flight.id, "taxi-in"));
});

test("vacating a line-up returns a GA flight to a taxiway without a rejected takeoff", () => {
  const sim = tower();
  const flight = holdShort(sim, "ga", "27L");
  assert.ok(sim.command(flight.id, "line-up"));
  until(sim, () => flight.status === "lined-up");
  sim.setRunways(["09L"], ["09L"]);
  assert.equal(sim.command(flight.id, "takeoff"), false);
  assert.ok(sim.command(flight.id, "vacate-runway"));
  assert.equal(flight.status, "vacating-runway");
  assert.ok(flight.route.length);
  until(sim, () => flight.status === "ready-to-taxi");
  assert.equal(flight.onDepartureRunway, false);
  assert.ok(!flight.rejectedTakeoffReason);
  assert.ok(sim.taxiAttachment(flight));
  assert.ok(sim.command(flight.id, "taxi-in"));
});

test("line-up clearance at Van Nuys does not authorise crossing 16R en route to 16L", () => {
  const sim = tower(airports.loadAirport("KVNY"));
  const flight = holdShort(sim, "ga", "16L");
  assert.ok(sim.command(flight.id, "line-up"));
  until(sim, () => flight.runwayHold?.waiting);
  assert.equal(flight.runwayHold.runway, "16R");
  assert.equal(flight.taxiHeldFrom, "lining-up");
  assert.equal(sim.command(flight.id, "takeoff"), false);
  assert.ok(sim.command(flight.id, "cross-runway"));
  until(sim, () => flight.status === "lined-up");
  assert.equal(flight.onDepartureRunway, true);
  assert.equal(flight.speed, 0);
});

test("vacating skips an exit that became blocked while the aircraft waited", () => {
  const sim = tower();
  const lead = holdShort(sim, "commercial", "09L", "A8");
  assert.ok(sim.command(lead.id, "line-up"));
  until(sim, () => lead.status === "lined-up");
  const next = holdShort(sim, "commercial", "09L", "A8");
  assert.ok(sim.command(lead.id, "vacate-runway"));
  until(sim, () => lead.status === "ready-to-taxi");
  assert.equal(next.status, "holding-short");
  assert.equal(lead.onDepartureRunway, false);
  assert.notEqual(sim.taxiAttachment(lead).segment.taxiway, "A8");
});

test("conflicting clearance past a lined-up aircraft still causes an incursion and collision", () => {
  const sim = tower();
  const waiting = holdShort(sim, "commercial", "09L", "A8");
  assert.ok(sim.command(waiting.id, "line-up"));
  until(sim, () => waiting.status === "lined-up");
  const departure = holdShort(sim);
  assert.ok(sim.command(departure.id, "takeoff"));
  until(sim, () => sim.state.stats.incursions === 1);
  until(sim, () => sim.state.stats.collisions === 1);
  assert.equal(sim.state.stats.incursions, 1);
});

test("cancelling a line-up returns to the assigned holding point without a roll", () => {
  const sim = tower();
  const flight = holdShort(sim);
  const stop = { x: flight.x, y: flight.y };
  assert.ok(sim.command(flight.id, "line-up"));
  until(sim, () => !near(flight, stop));
  assert.ok(sim.command(flight.id, "cancel-line-up"));
  until(sim, () => flight.status === "holding-short");
  assert.ok(near(flight, stop));
  assert.equal(flight.onDepartureRunway, false);
  assert.equal(sim.state.stats.departures, 0);
  assert.ok(sim.command(flight.id, "takeoff"));
});

for (const [stand, kind, taxiway] of [["401", "commercial", "S1"], ["GA1", "ga", "S1"], ["231", "commercial", "N1"]]) {
  test(`Heathrow ${stand} to 27L holds at ${taxiway} without crossing the departure runway`, () => {
    const sim = tower();
    sim.airport.gates = sim.airport.gates.filter(gate => gate.id === stand);
    sim.setRunways(["27R"], ["27L"]);
    const flight = ready(sim, kind);
    const destination = { kind: "runway", id: "27L" };
    const preview = sim.getProgressiveTaxi(flight.id, destination);
    const stop = preview.points.at(-1);
    assert.equal(sim.taxiAttachment(stop).segment.taxiway, taxiway);
    assert.equal(preview.via.at(-1), taxiway);
    assert.ok(sim.command(flight.id, "progressive-taxi", destination));
    assert.ok(sim.state.log[0].message.endsWith(taxiway + ". Hold short."));
    assert.ok(!flight.runwayHold);
    assert.ok(near(flight.route.at(-1), stop));
    until(sim, () => flight.status === "holding-short" || flight.runwayHold?.waiting);
    assert.equal(flight.status, "holding-short");
    assert.ok(near(flight, stop));
    assert.equal(sim.groundPointOnRunway(flight), false);
    assert.match(sim.state.log[0].message, /^Holding short of runway 27L\.$/);
    assert.ok(sim.command(flight.id, "takeoff"));
    assert.ok(sim.state.runwayStopBars.some(bar => near(bar, stop) && bar.open));
    assert.ok(near(flight.takeoffLineup.at(-1), sim.ends.get("27L").threshold));
    until(sim, () => flight.status === "climbing");
  });
}

test("the same stop bar has different usable distances in opposite directions", () => {
  const sim = tower();
  sim.setRunways(["09R"], ["09L", "27R"]);
  const flight = ready(sim);
  const east = entry(sim, flight, "09L", "A8");
  const west = entry(sim, flight, "27R", "A8");
  assert.ok(near(east, west));
  assert.notEqual(east.entryId, west.entryId);
  assert.equal(east.remainingFeet, 4901);
  assert.equal(west.remainingFeet, 7897);
  flight.type = "B789";
  assert.equal(entry(sim, flight, "09L", "A8"), undefined);
  assert.ok(entry(sim, flight, "27R", "A8"));
  assert.equal(sim.command(flight.id, "progressive-taxi", { ...east, remainingFeet: 20000 }), false);
  assert.equal(sim.command(flight.id, "progressive-taxi", { ...west, entryId: "unknown" }), false);
  sim.state.runwayDebris["09L"] = {};
  assert.equal(sim.command(flight.id, "progressive-taxi", west), false);
  assert.equal(sim.departureEntries(flight.id).length, 0);
  delete sim.state.runwayDebris["09L"];
  sim.setRunways(["09R"], ["09L"]);
  assert.equal(sim.command(flight.id, "progressive-taxi", west), false);
  assert.equal(flight.status, "ready-to-taxi");
});

test("a short GA intersection is available to a C172 but not a DA42", () => {
  const sim = tower();
  sim.setRunways(["27L"], ["27R"]);
  const flight = ready(sim, "ga");
  const short = entry(sim, flight, "27R", "A12");
  assert.equal(short.remainingFeet, 1789);
  flight.type = "DA42";
  assert.ok(entry(sim, flight, "27R", "A11"));
  assert.equal(entry(sim, flight, "27R", "A12"), undefined);
  assert.equal(sim.command(flight.id, "progressive-taxi", short), false);
});

test("a 27R intersection departure from Terminal 4 keeps its clearance through a crossing and reload", () => {
  const sim = tower();
  sim.airport.gates = sim.airport.gates.filter(gate => /^4\d{2}$/.test(gate.id));
  sim.setRunways(["27L"], ["27R"]);
  const flight = ready(sim);
  const a7 = entry(sim, flight, "27R", "A7");
  assert.ok(sim.command(flight.id, "progressive-taxi", a7));
  assert.match(sim.state.log[0].message, /27R at A7.*Hold short of runway 27L/);
  assert.ok(sim.command(flight.id, "takeoff"));
  until(sim, () => flight.runwayHold?.waiting);
  assert.equal(flight.runwayHold.runway, "27L");
  const checkpoint = JSON.parse(JSON.stringify(sim.createCheckpoint()));
  const resumed = tower(Simulation.checkpointAirport(checkpoint, "EGLL"), checkpoint);
  const [restored] = resumed.state.flights;
  assert.deepEqual(restored.departureEntry, a7);
  assert.ok(restored.takeoffCleared);
  assert.ok(resumed.command(restored.id, "cross-runway"));
  until(resumed, () => restored.status === "taking-off");
  assert.ok(near(restored.takeoffHoldPoint, a7));
  assert.match(resumed.state.log[0].message, /Entering runway 27R at A7/);
  const start = restored.takeoffLineup.at(-1);
  assert.ok(resumed.groundPointOnRunway({ ...start, altitude: 0 }));
  assert.ok(Math.abs(start.x - a7.x) < 1);
  assert.ok(restored.route.at(-1).x < start.x);
  until(resumed, () => restored.status === "climbing");
  assert.ok(restored.x < start.x);
  assert.equal(restored.departureEntry, null);
  assert.equal(resumed.state.stats.incursions, 0);
});

test("cancelling lineup returns to the selected bar and allows a full-length reassignment", () => {
  const sim = tower();
  sim.setRunways(["09R"], ["09L"]);
  const flight = ready(sim);
  const a8 = entry(sim, flight, "09L", "A8");
  assert.ok(sim.command(flight.id, "progressive-taxi", a8));
  until(sim, () => flight.status === "holding-short");
  assert.ok(near(flight, a8));
  assert.equal(entry(sim, flight, "09L", "A8"), undefined);
  assert.ok(entry(sim, flight, "09L", "A7"));
  assert.ok(sim.command(flight.id, "takeoff"));
  assert.ok(sim.state.runwayStopBars.some(bar => near(bar, a8) && bar.open));
  sim.step(0.1);
  assert.ok(sim.command(flight.id, "cancel-takeoff"));
  assert.match(sim.state.log[0].message, /09L at A8/);
  until(sim, () => flight.status === "holding-short");
  assert.ok(near(flight, a8));
  assert.ok(sim.command(flight.id, "progressive-taxi", { kind: "runway", id: "09L" }));
  assert.equal(flight.departureEntry, null);
  until(sim, () => flight.status === "holding-short");
  assert.ok(sim.command(flight.id, "takeoff"));
  assert.ok(near(flight.takeoffLineup.at(-1), sim.ends.get("09L").threshold));
});

test("two aircraft queue at one entry and the follower advances to its stop bar", () => {
  const sim = tower();
  sim.setRunways(["09R"], ["09L"]);
  const lead = ready(sim);
  const a8 = entry(sim, lead, "09L", "A8");
  assert.ok(sim.command(lead.id, "progressive-taxi", a8));
  until(sim, () => lead.status === "holding-short");
  const next = ready(sim);
  assert.ok(sim.command(next.id, "progressive-taxi", a8));
  until(sim, () => next.status === "holding-short");
  assert.ok(!near(next, a8));
  assert.equal(sim.command(next.id, "line-up"), false);
  assert.ok(sim.command(lead.id, "takeoff"));
  until(sim, () => near(next, a8) && !next.route.length);
  assert.equal(next.status, "holding-short");
  assert.ok(sim.command(next.id, "takeoff"));
  assert.ok(near(next.takeoffHoldPoint, a8));
});

test("a player-built mid-runway link supports GA and stays protected while in use", () => {
  const builder = new AirportBuilder();
  assert.ok(builder.quickBuild(100000).ok);
  const points = [{ x: 480, y: 320 }, { x: 480, y: 420 }, { x: 700, y: 420 }, { x: 700, y: 320 }];
  for (let i = 1; i < points.length; i++) {
    assert.ok(builder.place("taxiway", points[i - 1], points[i], 100000).ok);
  }
  const airport = builder.toAirport();
  const sim = tower(airport);
  assert.ok(sim.setRunways(["09"], ["09"]));
  const flight = ready(sim, "ga");
  const [link] = sim.departureEntries(flight.id);
  assert.ok(link);
  assert.equal(link.remainingFeet, 2577);
  assert.ok(sim.command(flight.id, "progressive-taxi", link));
  until(sim, () => flight.status === "holding-short");
  assert.ok(near(flight, link));
  assert.ok(sim.airportLayoutIssue({ ...airport, taxiways: airport.taxiways.filter(t => t.id !== link.taxiway) }));
  assert.ok(sim.command(flight.id, "takeoff"));
  assert.ok(near(flight.takeoffLineup.at(-1), points.at(-1)));
  until(sim, () => flight.status === "climbing");
  assert.ok(flight.x > 700 && flight.x < 920);
});
