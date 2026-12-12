"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
require("../src/airports-data.js");
const airports = require("../src/airports.js");
const Simulation = require("../src/simulation.js");
const Progression = require("../src/progression.js");

function tower(icao = "KSNA", end = "02R", save = {}) {
  const random = () => 0.61;
  const simulation = new Simulation(airports.loadAirport(icao), {
    random, progression: new Progression(save.profile, () => {}, random), checkpoint: save.checkpoint,
    seedTraffic: false, activeRunways: { arrival: [end], departure: [end] },
    weatherMode: "manual", weather: { direction: 20, speed: 0, visibility: 10 },
    incidentRate: "off", airportIncidentRate: "off", ambientTraffic: "off"
  });
  simulation.tickTraffic = () => {};
  simulation.militaryExerciseDue = Infinity;
  return simulation;
}

function saveShift(simulation) {
  return JSON.parse(JSON.stringify({ profile: simulation.progression.profile, checkpoint: simulation.createCheckpoint() }));
}

test("a full cycle on KSNA's short runway halves the forecast and collected rent, then service recovers", () => {
  const simulation = tower();
  const { profile } = simulation.progression;
  assert.equal(simulation.operatingForecast().gateRent, 3475);
  simulation.step(121);
  assert.equal(profile.balance, 28475);
  assert.deepEqual(profile.transactions.map(entry => entry.amount), [1575, 1900]);
  assert.ok(profile.transactions.every(entry => entry.kind === "gate-rent" && entry.note.includes("50%")));
  simulation.setRunways(["02R", "02L"], ["02L"]);
  assert.equal(simulation.operatingForecast().gateRent, 6950);
  simulation.step(120);
  assert.equal(profile.balance, 35425);
});

test("each carrier needs at least one type that fits both roles", () => {
  // Albany's 05 fits Rex's SF34, while Qantas needs the longer 14.
  const simulation = tower("YABA", "05");
  const airlines = simulation.progression.airportState("YABA").airlines;
  const half = airlines.QFA.contract.rent / 2;
  simulation.setRunways(["05", "14"], ["05"]);
  assert.deepEqual(simulation.operatingForecast().reducedRents, { QFA: half });
  simulation.step(121);
  assert.equal(simulation.progression.profile.income, half + airlines.RXA.contract.rent);
  simulation.setRunways(["05"], ["14"]);
  assert.deepEqual(simulation.operatingForecast().reducedRents, { QFA: half });
  simulation.setRunways(["14"], ["05", "14"]);
  assert.deepEqual(simulation.operatingForecast().reducedRents, {});
});

test("a short weather interruption keeps the full rent through reload, a whole lost cycle does not", () => {
  const simulation = tower("KSNA", "02L");
  simulation.step(100);
  simulation.setWeather({ direction: 20, speed: 0, visibility: 0.2 });
  const resumed = tower("KSNA", "02L", saveShift(simulation));
  assert.equal(resumed.operatingForecast().gateRent, 6950);
  resumed.step(21);
  assert.equal(resumed.progression.profile.income, 6950);
  assert.equal(resumed.operatingForecast().gateRent, 3475);
  resumed.step(120);
  assert.equal(resumed.progression.profile.income, 10425);
});

test("a mid-cycle save on unsuitable runways does not reset access, existing 0.21 saves get grace", () => {
  const simulation = tower();
  simulation.step(60);
  const saved = saveShift(simulation);
  const restored = tower("KSNA", "02R", saved);
  restored.step(61);
  assert.equal(restored.progression.profile.income, 3475);
  for (const { contract } of Object.values(saved.profile.airports.KSNA.airlines)) {
    if (contract) delete contract.hadRunwayAccess;
  }
  const migrated = tower("KSNA", "02R", saved);
  migrated.step(61);
  assert.equal(migrated.progression.profile.income, 6950);
  assert.equal(migrated.operatingForecast().gateRent, 3475);
});

test("temporary closures spare a carrier while complete shutdown still pauses rent and shops", () => {
  const simulation = tower("KSNA", "02L");
  simulation.setRunways(["02L", "02R"], ["02L", "02R"]);
  assert.ok(simulation.progression.buyShop("KSNA").ok);
  simulation.step(100);
  assert.ok(simulation.spotRunwayDebris("02L"));
  assert.equal(simulation.operatingForecast().income, 6950 + 740);
  simulation.step(21);
  assert.equal(simulation.progression.profile.income, 6950 + 740);
  assert.equal(simulation.operatingForecast().income, 3475 + 740);
  simulation.setRunways(["02L"], ["02L"]);
  assert.equal(simulation.operatingForecast().incomePaused, true);
  assert.equal(simulation.operatingForecast().income, 0);
  simulation.step(120);
  assert.equal(simulation.progression.profile.income, 6950 + 740);
});
