"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const Progression = require("../src/progression.js");

const north = { ends: [{ id: "09L" }, { id: "27R" }] };
const south = { ends: [{ id: "09R" }, { id: "27L" }] };
const layout = { icao: "EGLL", runways: [north, south] };

test("wear follows physical runways, including changes to active ends and maintenance", () => {
  const career = new Progression();
  career.openAirport(layout);
  const active = { arrival: ["09L"], departure: ["27R", "27L"] };
  const work = { "09R": { closed: true } };
  career.advance("EGLL", 10, active, work);
  const worn = 100 - 0.033 * 10;
  assert.equal(career.runwayCondition("EGLL", "09L"), worn);
  assert.equal(career.runwayCondition("EGLL", "27R"), worn);
  assert.equal(career.runwayCondition("EGLL", "27L"), 100);

  work["09R"].closed = false;
  active.departure.shift();
  active.arrival[0] = "09R";
  career.advance("EGLL", 10, active, work);
  assert.equal(career.runwayCondition("EGLL", "27R"), worn);
  assert.equal(career.runwayCondition("EGLL", "27L"), worn);
});

test("reopening a layout replaces the runway and carrier records used by the live shift", () => {
  const career = new Progression();
  career.openAirport(layout, [{ prefix: "BAW", name: "British Airways", types: ["A320"] }]);
  assert.deepEqual(career.activeAirlines("EGLL"), ["BAW"]);
  career.advance("EGLL", 10, { arrival: "09L", departure: "27L" });
  const previous = career.airportState("EGLL");
  const current = career.openAirport({ ...layout, runways: [south] }, []);
  assert.deepEqual(career.activeAirlines("EGLL"), []);
  assert.equal(career.runwayAt(current, "09L"), undefined);
  career.advance("EGLL", 120, { arrival: "09R", departure: "27L" });
  assert.equal(career.profile.income, 0);
  assert.ok(career.runwayCondition(" egll ", "27L") < career.runwayAt(previous, "27L").condition);
  const resumed = new Progression(JSON.parse(JSON.stringify(career.profile)));
  assert.equal(resumed.runwayCondition("EGLL", "09R"), career.runwayCondition("EGLL", "27L"));
});

test("the income chart keeps the latest 24 intervals and combines payments within each", () => {
  const career = new Progression();
  career.openAirport(layout);
  for (let i = 0; i < 30; i++) {
    career.post("EGLL", 120, "landing", "Arrival");
    career.post("EGLL", 80, "takeoff", "Departure");
    career.advance("EGLL", 120, { arrival: "09L", departure: "27L" });
  }
  assert.deepEqual(career.profile.incomeHistory,
    Array.from({ length: 24 }, (_, i) => ({ time: (6 + i) * 120, amount: 200 })));
  assert.equal(career.profile.income, 6000);
});
