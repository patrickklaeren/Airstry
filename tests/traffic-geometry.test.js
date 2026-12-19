"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
require("../src/airports-data.js");
const airports = require("../src/airports.js");
const Simulation = require("../src/simulation.js");

function tower() {
  const sim = new Simulation(airports.loadAirport("EGLL"), {
    seedTraffic: false, random: () => 0.5, weatherMode: "manual",
    weather: { direction: 270, speed: 0, visibility: 10 },
    incidentRate: "off", airportIncidentRate: "off", ambientTraffic: "off"
  });
  sim.tickTraffic = () => {};
  return sim;
}

test("a taxiway meeting a segment just within the junction tolerance stays connected", () => {
  const nodes = Simulation.buildTaxiGraph([
    { id: "A", points: [{ x: 0, y: 0 }, { x: 100, y: 0 }] },
    { id: "B", points: [{ x: 50, y: 0.0000008 }, { x: 50, y: 40 }] },
    { id: "C", points: [{ x: 70, y: -20 }, { x: 70, y: 20 }] },
    { id: "D", points: [{ x: 90, y: 0.000002 }, { x: 90, y: 20 }] }
  ], 1);
  assert.equal(nodes.find(node => node.x === 50 && node.y < 1).links.size, 3);
  assert.equal(nodes.find(node => node.x === 70 && node.y === 0).links.size, 4);
  assert.equal(nodes.find(node => node.x === 90 && node.y < 1).links.size, 1);
});

test("radar taxi targets track current traffic and match the routes a pilot can accept", () => {
  const sim = tower();
  assert.ok(sim.spawn("departure", "commercial"));
  const [flight] = sim.state.flights;
  assert.ok(sim.command(flight.id, "pushback"));
  sim.step(20);
  assert.equal(flight.status, "ready-to-taxi");
  let available;
  for (const { id, points: [a, b] } of sim.airport.taxiways) {
    const target = { kind: "taxiway", id, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    const route = sim.getProgressiveTaxi(flight.id, target);
    assert.equal(sim.canReachTaxi(flight.id, target), Boolean(route), id);
    if (route) available = target;
  }
  assert.ok(available);
  const blocker = { ...flight, id: "blocker", x: available.x, y: available.y };
  sim.state.flights.push(blocker);
  assert.equal(sim.canReachTaxi(flight.id, available), false);
  assert.equal(sim.command(flight.id, "progressive-taxi", available), false);
  sim.state.flights.pop();
  assert.ok(sim.canReachTaxi(flight.id, available));
  assert.ok(sim.command(flight.id, "progressive-taxi", available));
  assert.equal(sim.canReachTaxi(flight.id, available), false);
});

test("a crossing hold survives until its leader clears the junction", () => {
  const sim = tower();
  const point = x => ({ x: sim.airport.bounds.minX + x * sim.units, y: sim.airport.bounds.minY - 100 * sim.units });
  const taxi = (id, x, end) => ({ id, ...point(x), altitude: 0, status: "taxiing-out", kind: "ga", route: [point(end)] });
  const follower = taxi("follower", 0, 10);
  const leader = taxi("leader", 25, 60);
  follower.taxiCrossing = { leader: leader.id, point: point(25), buffer: 10 * sim.units, spacing: 6 * sim.units };
  sim.state.flights.push(follower, leader);
  assert.equal(sim.taxiQueueLimits().get(follower)?.kind, "crossing");
  Object.assign(leader, point(40));
  assert.equal(sim.taxiQueueLimits().has(follower), false);
});

test("replays retain the routes, calls and stop bars from before an impact", () => {
  const sim = tower();
  sim.loadDevScenario("dev1");
  sim.setCollisionMode("passive");
  assert.ok(sim.spawn("departure", "commercial"));
  const flight = sim.state.flights.at(-1);
  assert.ok(sim.command(flight.id, "pushback"));
  sim.step(2.7);
  assert.ok(sim.command(flight.id, "taxi"));
  sim.step(20);
  const replay = sim.getCollisionReplay();
  assert.equal(replay.frames.length, 3);
  const before = replay.frames[0];
  assert.ok(replay.frames.at(-1).log.some(entry => entry.kind === "collision"));
  assert.ok(!before.log.some(entry => entry.kind === "collision"));
  const departure = before.flights.find(item => item.id === flight.id);
  assert.ok(departure.route.length > flight.route.length);
  const { x } = departure.route[0];
  departure.route[0].x = 0;
  before.runwayStopBars[0].open = true;
  const saved = sim.getCollisionReplay().frames[0];
  assert.equal(saved.flights.find(item => item.id === flight.id).route[0].x, x);
  assert.equal(saved.runwayStopBars[0].open, false);
});
