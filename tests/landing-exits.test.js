"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
require("../src/airports-data.js");
const airports = require("../src/airports.js");
const Simulation = require("../src/simulation.js");

function tower(airport = airports.loadAirport("EGLL"), checkpoint) {
  const sim = new Simulation(airport, {
    checkpoint, seedTraffic: false, random: () => 0.5,
    weatherMode: "manual", weather: { direction: 90, speed: 0, visibility: 10 },
    incidentRate: "off", airportIncidentRate: "off", ambientTraffic: "off", touchAndGoEnabled: false
  });
  sim.tickTraffic = () => {};
  if (!checkpoint) sim.setRunways(["09L"], ["09L"]);
  return sim;
}

function until(sim, done) {
  const deadline = sim.state.elapsed + 240;
  while (!done() && !sim.state.gameOver && sim.state.elapsed < deadline) sim.step(0.1);
  assert.ok(done(), JSON.stringify(sim.state.log.slice(0, 3)));
}

function onFinal(sim, type, speed) {
  assert.ok(sim.spawn("arrival", type === "C172" ? "ga" : "commercial"));
  const flight = sim.state.flights.at(-1);
  flight.type = type;
  if (speed) assert.ok(sim.command(flight.id, "approach-speed", speed));
  assert.ok(sim.command(flight.id, "direct-land"));
  until(sim, () => flight.status === "landing");
  return flight;
}

function vacate(sim, flight, taxiway) {
  assert.equal(flight.landingExit.taxiway, taxiway);
  until(sim, () => flight.status === "runway-exit");
  assert.equal(sim.groundPointOnRunway(flight), false);
  assert.ok(sim.taxiAttachment(flight));
  assert.ok(sim.state.log.some(call => call.speaker === "pilot" && call.callsign === flight.callsign &&
    call.message.includes(`Runway ${flight.runway} vacated via ${taxiway}.`)));
  assert.ok(sim.command(flight.id, "taxi-in"));
}

test("09L arrivals brake for different exits by aircraft type and skip reverse turns", () => {
  let previous = 0;
  for (const [type, exit] of [["C172", "A9W"], ["A320", "A8"], ["B77W", "A6"], ["A388", "A5"]]) {
    const sim = tower();
    const flight = onFinal(sim, type);
    const { point, speed } = flight.landingExit;
    assert.ok(point.x > previous, type);
    previous = point.x;
    until(sim, () => flight.leg === 2);
    let last = flight.speed;
    while (flight.leg === 2 && sim.state.elapsed < 240) {
      sim.step(0.1);
      assert.ok(flight.speed <= last + 1e-6);
      last = flight.speed;
    }
    assert.ok(last <= speed + 2, type);
    vacate(sim, flight, exit);
  }
});

test("a slower A320 can take an earlier turn-off and resume halfway through its turn", () => {
  const sim = tower();
  const flight = onFinal(sim, "A320", 110);
  assert.equal(flight.landingExit.taxiway, "A9W");
  until(sim, () => flight.leg > 3 && flight.route[0]?.taxiBend);
  const saved = JSON.parse(JSON.stringify(sim.createCheckpoint()));
  const resumed = tower(Simulation.checkpointAirport(saved, "EGLL"), saved);
  const restored = resumed.state.flights[0];
  assert.deepEqual(restored.landingExit, flight.landingExit);
  vacate(resumed, restored, "A9W");
  vacate(sim, flight, "A9W");
  assert.equal(restored.gate, flight.gate);
  assert.equal(restored.heading, flight.heading);
});

for (const backtrack of [false, true]) {
  test(backtrack ? "a single custom threshold connection allows backtracking after braking"
    : "a custom airfield skips a disconnected spur and reverse turn for a usable rapid exit", () => {
    const airport = {
      ...airports.loadAirport("EGLL"), custom: true,
      runways: [{ id: "09L/27R", length: 8000, widthWorld: 10, ends: [
        { x: 100, y: 350, id: "09L", heading: 90 }, { x: 900, y: 350, id: "27R", heading: 270 }
      ] }],
      gates: [{ id: "G1", x: 600, y: 480, kind: "ga", taxiwayEntry: { x: 600, y: 450 } }],
      taxiways: [
        { id: "A", points: [{ x: 100, y: 350 }, { x: 100, y: 450 }, { x: 900, y: 450 }] },
        { id: "G1", stand: true, points: [{ x: 600, y: 450 }, { x: 600, y: 480 }] }
      ]
    };
    if (!backtrack) airport.taxiways.push(
      { id: "B", points: [{ x: 400, y: 350 }, { x: 400, y: 370 }] },
      { id: "C", points: [{ x: 435, y: 350 }, { x: 335, y: 450 }] },
      { id: "D", points: [{ x: 500, y: 350 }, { x: 600, y: 450 }] },
      { id: "E", points: [{ x: 900, y: 350 }, { x: 900, y: 450 }] }
    );
    const sim = tower(airport);
    const flight = onFinal(sim, "C172");
    assert.ok(flight.landingExit.point.x > flight.touchdown.x);
    vacate(sim, flight, backtrack ? "A" : "D");
    until(sim, () => flight.status === "parked");
    assert.equal(flight.gate, "G1");
  });
}

for (const timing of ["before final", "on final"]) {
  test(`a departure assigned to A8 ${timing} leaves A7 as the first available exit`, () => {
    const sim = tower();
    assert.ok(sim.spawn("departure", "commercial"));
    const departure = sim.state.flights[0];
    departure.type = "A320";
    assert.ok(sim.command(departure.id, "pushback"));
    until(sim, () => departure.status === "ready-to-taxi");
    const entry = sim.departureEntries(departure.id).find(e => e.taxiway === "A8");
    if (timing === "before final") {
      assert.ok(sim.command(departure.id, "progressive-taxi", entry));
      until(sim, () => departure.status === "holding-short");
    }
    const arrival = onFinal(sim, "A320");
    if (timing === "on final") {
      assert.equal(arrival.landingExit.taxiway, "A8");
      assert.ok(sim.command(departure.id, "progressive-taxi", entry));
      until(sim, () => arrival.leg === 2);
      assert.equal(departure.status, "taxiing-out");
    }
    vacate(sim, arrival, "A7");
    assert.equal(departure.status, "holding-short");
    assert.equal(sim.state.stats.incursions, 0);
  });
}

test("an emergency on final replaces the planned exit with a stop on the runway", () => {
  const sim = tower();
  const flight = onFinal(sim, "A320");
  assert.ok(flight.landingExit);
  assert.ok(sim.declareEmergency(flight, { reason: "Medical emergency" }));
  assert.equal(flight.landingExit, null);
  until(sim, () => flight.response?.phase === "stopped");
  assert.ok(sim.groundPointOnRunway(flight));
});

test("a touch-and-go stays on the runway until the aircraft rejoins the circuit", () => {
  const sim = tower();
  assert.ok(sim.spawn("arrival", "ga"));
  const [flight] = sim.state.flights;
  flight.touchAndGoesRemaining = 1;
  assert.ok(sim.command(flight.id, "direct-land"));
  until(sim, () => flight.status === "landing");
  assert.equal(flight.landingExit, null);
  until(sim, () => flight.status === "approaching");
  assert.equal(flight.approachMode, "circuit");
});
