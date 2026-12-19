"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
require("../src/airports-data.js");
const airports = require("../src/airports.js");
const Simulation = require("../src/simulation.js");

function tower(checkpoint) {
  const airport = checkpoint ? Simulation.checkpointAirport(checkpoint, "EGLL") : airports.loadAirport("EGLL");
  const sim = new Simulation(airport, {
    checkpoint, seedTraffic: false, random: () => 0.5,
    weatherMode: "manual", weather: { direction: 90, speed: 0, visibility: 10 },
    incidentRate: "off", airportIncidentRate: "off", ambientTraffic: "off"
  });
  sim.tickTraffic = () => {};
  return sim;
}

const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

test("Heathrow's chart registers both displaced thresholds and the full departure pavement", () => {
  const sim = tower();
  const { geo, gates, terminals } = sim.airport;
  assert.equal(airports.search("LHR")[0].curated, true);
  assert.equal(new Set(gates.map(g => g.id)).size, 43);
  const north = sim.ends.get("09L");
  const south = sim.ends.get("09R");
  for (const [west, east, length] of [[north, "27R", 3901], [south, "27L", 3658]]) {
    assert.equal(Math.round(distance(west.threshold, west.opposite) / geo.worldPerMeter), length);
    assert.equal(west.runway.widthWorld / geo.worldPerMeter, 50);
    assert.equal(west.heading, 88);
    assert.equal(sim.ends.get(east).heading, 268);
    assert.equal(sim.ends.get(east).landingThreshold, west.opposite);
    const offset = distance(west.threshold, west.landingThreshold) / geo.worldPerMeter;
    assert.ok(offset > 290 && offset < 330);
    assert.ok(sim.groundPointOnRunway({ ...west.threshold, altitude: 0 }));
  }
  for (const id of ["T5A", "T5B", "T5C", "T3", "T2A", "T2B", "Tower"]) {
    assert.ok(terminals.find(t => t.id === id).points.every(p => p.y > north.threshold.y && p.y < south.opposite.y));
  }
  for (const id of ["T4", "Cargo"]) {
    assert.ok(terminals.find(t => t.id === id).points.every(p => p.y > south.threshold.y));
  }
});

test("all Heathrow stands and chart links are connected to the four departure holds", () => {
  const sim = tower();
  assert.equal(sim.searchTaxiGraph(sim.graph[0]).costs.size, sim.graph.length);
  for (const gate of sim.airport.gates) {
    const ready = { ...gate.taxiwayEntry, status: "ready-to-taxi", kind: gate.kind, id: gate.id };
    for (const runway of sim.ends.keys()) {
      const route = sim.runwayTaxiRoute(ready, runway);
      assert.ok(route?.points.length, gate.id + " to " + runway);
      const stop = route.points.at(-1);
      assert.ok(sim.taxiAttachment(stop));
      assert.ok(!sim.groundPointOnRunway({ ...stop, altitude: 0 }));
      assert.ok(sim.state.runwayStopBars.some(bar => distance(stop, bar) < 1));
    }
  }
});

test("adjacent stands on opposite sides of Charlie and Kilo can push back together", () => {
  for (const pair of [["535", "551"], ["536", "552"], ["537", "553"], ["211", "233"], ["212", "234"]]) {
    const sim = tower();
    sim.airport.gates = sim.airport.gates.filter(g => pair.includes(g.id));
    for (let i = 0; i < 2; i++) {
      assert.ok(sim.spawn("departure", "commercial"));
      assert.ok(sim.command(sim.state.flights[i].id, "pushback"));
    }
    sim.step(24);
    assert.ok(sim.state.flights.every(f => f.status === "ready-to-taxi"), pair.join(" and "));
  }
});

for (const runway of ["09L", "09R"]) {
  test("a saved final for " + runway + " resumes over the displaced landing threshold", () => {
    const sim = tower();
    sim.setRunways([runway], ["27R"]);
    assert.ok(sim.spawn("arrival", "commercial"));
    const flight = sim.state.flights[0];
    assert.ok(sim.command(flight.id, "direct-land"));
    while (flight.status === "approaching" && sim.state.elapsed < 180) sim.step(0.1);
    assert.equal(flight.status, "landing");
    const resumed = tower(JSON.parse(JSON.stringify(sim.createCheckpoint())));
    const inbound = resumed.state.flights[0];
    const end = resumed.ends.get(runway);
    assert.equal(inbound.route[0], end.landingThreshold);
    assert.ok(inbound.touchdown.x > end.landingThreshold.x);
    while (inbound.status === "landing" && resumed.state.elapsed < 300) resumed.step(0.1);
    assert.equal(inbound.status, "runway-exit");
    assert.equal(resumed.groundPointOnRunway(inbound), false);
  });
}
