"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
require("../src/airports-data.js");
const airports = require("../src/airports.js");
const Simulation = require("../src/simulation.js");

function tower(airport, checkpoint) {
  return new Simulation(airport, {
    random: () => 0.5, seedTraffic: false, checkpoint,
    weatherMode: "manual", weather: { direction: 356, speed: 15, visibility: 10 },
    incidentRate: "off", airportIncidentRate: "off", ambientTraffic: "off"
  });
}

function checkCharlotte(sim) {
  assert.deepEqual(sim.suggestedRunways(), { arrival: "01R", departure: "01L" });
  for (const id of ["01L", "01R", "36", "19L", "19R", "18"]) {
    const northbound = id.startsWith("01") || id === "36";
    const end = sim.ends.get(id);
    assert.equal(end.threshold.y > end.opposite.y, northbound, id);
    assert.equal(end.heading, northbound ? 356 : 176, id);
    assert.deepEqual(sim.windFor(id), { headwind: northbound ? 15 : -15, crosswind: 0 });
    for (const operation of ["takeoff", "land"]) {
      const reason = sim.clearanceReason({ kind: "commercial", type: "A320" }, end, operation);
      assert.equal(reason, northbound ? "" : `Tailwind exceeds 10 kt on runway ${id}.`);
    }
  }
}

test("Charlotte wind suggestions and clearances agree with flight direction on all three parallels", () => {
  const sim = tower(airports.loadAirport("KCLT"));
  checkCharlotte(sim);
  sim.setWeather({ ...sim.state.weather, direction: 176 });
  assert.deepEqual(sim.suggestedRunways(), { arrival: "19L", departure: "19R" });
});

test("resuming an older Charlotte shift corrects swapped headings without moving its thresholds", () => {
  const saved = JSON.parse(JSON.stringify(tower(airports.loadAirport("KCLT")).createCheckpoint()));
  for (const runway of saved.state.airport.runways.slice(0, 2)) {
    runway.ends[0].heading = 176;
    runway.ends[1].heading = 356;
  }
  checkCharlotte(tower(Simulation.checkpointAirport(saved, "KCLT"), saved));
});

test("reversed coordinates are paired with their original runway IDs and small heading offsets survive", () => {
  const [south, north] = airports.loadAirport("4IA6").runways[0].ends;
  assert.equal(south.id, "18");
  assert.equal(north.id, "36");
  assert.ok(south.y < north.y);
  const [east, west] = airports.loadAirport("7NC5").runways[0].ends;
  assert.equal(east.heading, 40);
  assert.equal(west.heading, 220);
});

test("all catalogue runway headings agree with their projected travel direction", t => {
  const errors = [];
  let total = 0;
  for (const [code] of globalThis.AirstryAirportData.airports) {
    for (const { ends } of airports.loadAirport(code).runways) {
      for (const [i, end] of ends.entries()) {
        const other = ends[1 - i];
        const travel = Math.atan2(other.x - end.x, end.y - other.y) * 180 / Math.PI;
        const error = Math.abs((end.heading - travel + 540) % 360 - 180);
        if (!(error <= 15)) errors.push(`${code} ${end.id}: ${error.toFixed(1)}°`);
        total++;
      }
    }
  }
  t.diagnostic(`Checked ${total} ends across ${airports.count} airports.`);
  assert.equal(errors.length, 0, `Heading mismatches: ${errors.slice(0, 10).join(", ")}`);
});

test("flag new source headings over 90° from the surveyed direction before automatic correction", () => {
  // Reviewed in the 2026-11-28 snapshot. A data refresh can retire any of
  // these exceptions, but an additional one needs a check of its coordinates.
  const reviewed = new Set(`
    17FL/36 1Q1/31 1Y3/35 22XS/33 2M7/33 2TS8/33 31VA/20 35C/36 36WI/36 3C1/21 3J6/01 3MO/36 3NJ6/20 3TA/35
    3TA0/36 3TA5/19 3WI9/36 42KY/36 43MI/36 43Y/20 47KS/35 47Y/33 4D8/36 4TA0/35 4WI4/34 53GA/24 54M/36
    55XS/19 56FL/20 56S/34 57B/19 57D/01 5CA7/34 5D2/35 5D9/36 5F5/36 5I6/36 5K4/27 5KY7/35 60M/19 61K/36
    62C/19 62K/36 63K/35 63S/19 64I/36 65LA/20 69G/36 6B4/31 6M8/36 6MN0/36 6TE6/19 7B9/01 7B9/19 7S3/20
    7TE7/36 7W4/26 7Y2/27 7Y9/29 81NM/35 82IS/31 87MO/36 89NY/24 89TS/36 8CA8/35 8K8/18 8N4/20 8S2/25 8TE4/25
    91C/36 92A/21 93MS/36 98G/24 9CL2/25 9G1/35 9TN2/19 A63/36 AR05/36 AR09/36 AU-0324/24 AU-0539/05 C86/36
    CA20/19 CA69/30 CL35/26 CN37/19 CN37/34 CO00/35 CO80/22 CO80/30 CO90/35 D61/34 DTG/36 E70/36 E79/30
    FA60/27 FD38/34 FD48/36 FL74/35 GA62/36L H07/36 I62/27 ID92/23 IN30/36 K04M/33 K09R/34 K0A4/22 K0A9/24
    K12Y/31 K14J/20 K14M/26 K15M/01 K17/35 K19S/35 K1B2/21 K1B2/35 K1D7/19 K1D8/19 K1G4/35 K1L1/35 K1L8/01
    K1R1/36 K1S9/35 K1U2/22 K1V6/35 K22F/35 K22S/31 K23M/34 K24A/33 K2B3/36 K2E7/35 K2F0/32 K2GC/35 K2H0/32
    K2H9/33 K2K3/35 K2K4/35 K2K7/33 K2K9/35 K2O3/34 K2R2/36 K2S4/35 K2V6/34 K33M/33 KCLT/01L KCLT/19R KCLT/01R
    KCLT/19L KGFD/36 KINF/01 KLWT/26 KNEN/12 LDPV/18 LECT/14 LECT/32 LKCE/13 LKCE/31 LKRA/22 LKRA/04 LTAO/22L
    NTGV/01 NTGV/19 PATK/01 PATK/19 SAOC/05 SAOC/23 SBVG/22 SJLC/30 SSHX/36 UUYY/18 UUYY/36
  `.trim().split(/\s+/));
  const unreviewed = [];
  for (const record of globalThis.AirstryAirportData.airports) {
    const longitudeScale = Math.cos(record[6] / 100000 * Math.PI / 180);
    for (const row of record[10]) {
      const east = ((row[5] - row[3] + 54e6) % 36e6 - 18e6) * longitudeScale;
      const north = row[4] - row[2];
      const track = Math.atan2(east, north) * 180 / Math.PI;
      for (const i of [0, 1]) {
        const reported = row[8 + i];
        if (!Number.isFinite(reported)) continue;
        const error = Math.abs((reported - (track + i * 180) + 900) % 360 - 180);
        const key = `${record[0]}/${row[i]}`;
        if (error > 90 && !reviewed.has(key)) unreviewed.push(key);
      }
    }
  }
  assert.deepEqual(unreviewed, [], "Check the source bearings and endpoint order for these runway ends");
});
