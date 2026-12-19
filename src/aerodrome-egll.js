(function (root) {
  "use strict";

  // UK AIP AD 2-EGLL-2-1, change 12/26. The chart shows aprons rather than
  // individual parking positions. Each playable stand has its own lead-in.
  const site = {
    lat: 51 + 28 / 60 + 39 / 3600,
    lon: -(27 / 60 + 41 / 3600),
    curated: true
  };

  function layout({ runways, geo }) {
    // Register both edges of the drawing against the two published threshold
    // pairs. Preserve the pavement west of the displaced easterly thresholds.
    const project = (latitude, longitude) => ({
      x: geo.x + (longitude - site.lon) * Math.cos(site.lat * Math.PI / 180) * 111195 * geo.worldPerMeter,
      y: geo.y + (site.lat - latitude) * 111195 * geo.worldPerMeter
    });
    const interpolate = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
    function strip(id, length, west, east, startX, endX) {
      const runway = runways.find(item => item.id === id);
      const [start, end] = runway.ends;
      const usable = Math.hypot(east.x - west.x, east.y - west.y);
      const full = length * geo.worldPerMeter;
      Object.assign(start, interpolate(east, west, full / usable), {
        heading: 88, landingThreshold: west
      });
      Object.assign(end, east, { heading: 268 });
      runway.length = Math.round(length / 0.3048);
      runway.widthWorld = 50 * geo.worldPerMeter;
      return x => interpolate(start, end, (x - startX) / (endX - startX));
    }

    const north = strip("09L/27R", 3901,
      project(51 + 28 / 60 + 39 / 3600, -(29 / 60 + 5.97 / 3600)),
      project(51 + 28 / 60 + 39.63 / 3600, -(25 / 60 + 59.82 / 3600)), 182, 1391);
    const south = strip("09R/27L", 3658,
      project(51 + 27 / 60 + 53.25 / 3600, -(28 / 60 + 56.33 / 3600)),
      project(51 + 27 / 60 + 53.82 / 3600, -(26 / 60 + 2.76 / 3600)), 237, 1373);

    // Local drawing units with the centre lines at y=255 and y=695.
    // Interpolate between the axes so runway links meet the paint exactly.
    const at = (x, y) => interpolate(north(x), south(x), (y - 255) / 440);
    const points = pairs => pairs.map(([x, y]) => at(x, y));
    const taxiways = [];
    const path = (id, ...pairs) => taxiways.push({ id, points: points(pairs) });
    const vertical = (id, x, from, to) => path(id, [x, from], [x, to]);
    const horizontal = (id, y, from, to) => path(id, [from, y], [to, y]);

    // Alpha (outer) and Bravo (inner) continue around the central terminals.
    // The two western spurs towards Terminal 5A are Links 56 and 57.
    const ring = (id, west, east, top, bottom) => {
      const r = 16;
      path(id, [west + r, top], [east - r, top], [east - 5, top + 5], [east, top + r],
        [east, bottom - r], [east - 5, bottom - 5], [east - r, bottom], [west + r, bottom],
        [west + 5, bottom - 5], [west, bottom - r], [west, top + r], [west + 5, top + 5], [west + r, top]);
    };
    ring("A", 277, 1332, 310, 635);
    ring("B", 310, 1298, 344, 600);
    horizontal("Link 57", 310, 160, 293);
    horizontal("Link 56", 344, 176, 326);
    path("A13", [176, 344], [160, 310], [157, 303], [154, 281], [164, 264], [182, 255]);
    horizontal("Link 54", 500, 277, 310);
    horizontal("Link 55", 426, 277, 310);
    vertical("Link 58", 296, 310, 344);
    vertical("Link 60", 355, 310, 344);
    vertical("C", 411, 310, 635);
    vertical("D", 523, 310, 635);
    vertical("E", 622, 310, 635);
    path("F", [662, 344], [662, 495], [710, 569], [731, 600]);
    path("G", [622, 427], [715, 427], [781, 524]);
    path("H", [780, 310], [780, 344], [825, 408]);
    path("R", [783, 562], [808, 600], [808, 635]);
    horizontal("Link 36", 495, 622, 662);
    horizontal("Link 35", 569, 622, 710);
    for (const [id, x] of [[11, 866], [12, 928], [13, 992]]) vertical("Link " + id, x, 310, 344);
    for (const [id, x] of [[34, 864], [33, 906], [32, 949], [31, 1016], [30, 1064]]) vertical("Link " + id, x, 600, 635);
    vertical("K", 1126, 310, 635);
    vertical("L", 1234, 310, 635);
    for (const [id, y] of [[25, 466], [26, 497], [27, 545], [28, 579]]) horizontal("Link " + id, y, 1298, 1332);
    vertical("Link 29", 1282, 600, 635);
    // Eastern junctions around the maintenance area.
    path("M", [1332, 463], [1454, 332], [1489, 332]);
    path("Link 21", [1332, 381], [1371, 335], [1371, 310]);
    path("Link 22", [1316, 310], [1371, 310], [1412, 310], [1454, 332]);
    path("Link 23", [1332, 417], [1412, 330], [1412, 310]);
    path("Link 28", [1332, 579], [1367, 595], [1367, 635]);

    // Entries and rapid exits on 09L/27R.
    for (const [id, x] of [["A12", 351], ["A11", 515], ["A8", 928], ["A7", 992]]) vertical(id, x, 310, 255);
    path("A10W", [565, 255], [590, 291], [593, 310]);
    path("A10E", [688, 255], [632, 282], [614, 295], [614, 310]);
    path("A9W", [754, 255], [780, 292], [780, 310]);
    path("A9E", [853, 255], [817, 292], [817, 310]);
    path("A6", [1054, 255], [1078, 291], [1087, 310]);
    path("A5", [1124, 255], [1190, 286], [1195, 310]);
    path("A4", [1270, 255], [1294, 292], [1294, 310]);
    path("A3", [1316, 310], [1351, 279], [1351, 255]);
    vertical("A2", 1371, 310, 255);
    path("A1", [1412, 310], [1412, 286], [1404, 267], [1391, 255]);

    // Yankee and Sierra wrap around the west end of 09R. A crossing of
    // the runway itself is only possible where north and south links meet.
    path("Y", [184, 555], [310, 555]);
    vertical("Y", 221, 555, 635);
    horizontal("Link 53", 600, 221, 326);
    horizontal("Link 52", 635, 221, 293);
    vertical("Link 51", 355, 600, 635);
    path("N11", [221, 635], [214, 662], [214, 695], [237, 695]);
    path("S11", [214, 695], [214, 730], [232, 762], [259, 775]);
    path("S", [259, 775], [403, 775], [457, 755], [958, 755], [992, 750], [1019, 746], [1221, 746], [1240, 764], [1340, 764]);
    for (const [id, x] of [["N10", 282], ["N8", 338], ["N7", 490], ["N3", 1234], ["N2W", 1282]]) vertical(id, x, 635, 695);
    path("N6", [630, 635], [630, 651], [704, 695]);
    path("N5W", [818, 635], [848, 695]);
    path("N5E", [905, 635], [882, 695]);
    path("N4W", [1010, 635], [1010, 655], [933, 695]);
    path("N4E", [1126, 635], [1070, 695]);
    vertical("N2E", 1332, 619, 695);
    path("N1", [1367, 635], [1373, 695]);
    vertical("S7", 490, 695, 755);
    path("S6", [704, 695], [646, 728], [646, 755]);
    path("S5W", [848, 695], [883, 755]);
    path("S5E", [882, 695], [949, 728], [949, 755]);
    path("S4W", [1035, 695], [992, 750]);
    path("S4E", [1035, 695], [1081, 730], [1081, 746]);
    path("S3", [1234, 695], [1207, 746]);
    path("S1", [1373, 695], [1351, 764], [1340, 764]);
    vertical("Z", 543, 755, 873);
    path("W", [883, 755], [934, 830], [946, 846], [955, 934]);
    path("T", [1126, 746], [1082, 795], [1015, 869], [955, 934], [960, 956], [974, 970], [1018, 970], [1080, 940]);
    path("V", [1157, 870], [1207, 746]);
    horizontal("Link 41", 799, 1207, 1324);
    path("S", [1240, 764], [1218, 764], [1207, 799]);
    path("S", [1340, 764], [1324, 799]);
    path("Link 42", [946, 846], [982, 854], [1015, 869]);
    path("Link 43", [992, 750], [958, 795], [934, 830]);
    horizontal("Link 44", 795, 958, 1082);

    const terminals = [];
    function building(id, outline, type = "terminal", roofs) {
      terminals.push({ id, type, points: points(outline), roofSections: roofs?.map(points) });
    }
    const block = (id, x1, y1, x2, y2, type) =>
      building(id, [[x1, y1], [x2, y1], [x2, y2], [x1, y2]], type);

    // T5's main building and two parallel satellite piers.
    block("T5A", 187, 375, 237, 521);
    block("T5B", 348, 416, 364, 553);
    block("T5C", 461, 413, 473, 536);
    block("T5 car park", 157, 380, 179, 512, "hangar");
    block("Fire station", 565, 457, 597, 488, "fire");
    block("Tower", 689, 440, 703, 454, "tower");

    // The connected T3 piers share one roof perimeter to avoid internal walls.
    building("T3", [
      [695, 404], [704, 393], [730, 398], [784, 448], [856, 394], [903, 371],
      [975, 371], [975, 383], [909, 383], [866, 405], [836, 430], [873, 487],
      [900, 508], [887, 521], [868, 516], [855, 549], [924, 549], [924, 562],
      [837, 562], [815, 524], [768, 555], [785, 580], [771, 586], [705, 486],
      [716, 478], [761, 544], [809, 511], [784, 470], [724, 412]
    ], "terminal", [
      [[695, 404], [704, 393], [730, 398], [796, 456], [784, 470], [724, 412]],
      [[784, 448], [856, 394], [903, 371], [975, 371], [975, 383], [909, 383], [866, 405], [805, 467]],
      [[784, 448], [836, 430], [887, 521], [837, 562]],
      [[837, 549], [924, 549], [924, 562], [837, 562]],
      [[705, 486], [716, 478], [785, 580], [771, 586]]
    ]);
    building("T1", [[965, 390], [1013, 369], [1070, 433], [1041, 475], [998, 452]], "hangar");
    building("T2A", [[951, 524], [990, 524], [990, 498], [1078, 498],
      [1078, 556], [993, 556], [993, 546], [951, 546]]);
    block("T2B", 1171, 395, 1187, 550);
    building("T4", [[1003, 935], [1040, 895], [1038, 886], [1131, 780], [1145, 785],
      [1109, 841], [1131, 863], [1080, 921], [1057, 905], [1011, 945]], "terminal", [
      [[1003, 935], [1131, 780], [1145, 785], [1011, 945]],
      [[1038, 886], [1093, 831], [1131, 863], [1080, 921]]
    ]);
    block("Cargo", 661, 821, 754, 853, "hangar");
    block("Cargo west", 574, 771, 596, 889, "hangar");
    block("Cargo east", 619, 771, 643, 889, "hangar");
    block("Freight", 486, 777, 503, 842, "hangar");
    block("Royal Suite", 764, 828, 806, 842, "hangar");
    block("East fire station", 1477, 310, 1501, 324, "fire");
    block("Maintenance", 1531, 393, 1629, 415, "hangar");
    building("Engineering", [[1450, 538], [1521, 508], [1530, 530], [1460, 558]], "hangar");

    // Positions on the concourse roofs, away from aircraft and taxiway signs.
    const signs = {
      T5A: [212, 450], T5B: [356, 480], T5C: [467, 476],
      T3: [836, 488], T2A: [1031, 529], T2B: [1179, 470],
      T4: [1081, 875], Cargo: [708, 837]
    };
    for (const building of terminals) {
      if (signs[building.id]) building.sign = at(...signs[building.id]);
    }

    const gates = [];
    function stand(id, x, y, lane, kind = "commercial") {
      const gate = at(x, y);
      // Project onto the actual segment, including diagonal pushbacks at T3 and T4.
      let taxiwayEntry;
      let nearest = Infinity;
      for (const taxiway of taxiways) {
        if (taxiway.id !== lane) continue;
        for (let i = 1; i < taxiway.points.length; i++) {
          const a = taxiway.points[i - 1];
          const b = taxiway.points[i];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const t = ((gate.x - a.x) * dx + (gate.y - a.y) * dy) / (dx * dx + dy * dy);
          const entry = interpolate(a, b, Math.max(0, Math.min(1, t)));
          const gap = Math.hypot(entry.x - gate.x, entry.y - gate.y);
          if (gap < nearest) {
            nearest = gap;
            taxiwayEntry = entry;
          }
        }
      }
      const heading = (Math.atan2(gate.x - taxiwayEntry.x, taxiwayEntry.y - gate.y) * 180 / Math.PI + 360) % 360;
      gates.push({ id: String(id), ...gate, taxiwayEntry, kind, heading });
    }
    // Stands along each pier push straight onto the adjoining taxi lane.
    const row = (first, x, lane, positions) =>
      positions.forEach((y, i) => stand(first + i, x, y, lane));
    row(501, 256, "A", [385, 432, 479, 526]);
    row(531, 329, "B", [405, 451, 497, 543]);
    row(535, 383, "C", [409, 455, 501, 547]);
    row(551, 440, "C", [432, 478, 524]);
    row(554, 494, "D", [408, 457, 506]);
    row(211, 1100, "K", [473, 520]);
    row(231, 1149, "K", [401, 449, 497, 545]);
    row(235, 1209, "L", [401, 449, 497, 545]);
    stand(301, 719, 376, "B");
    stand(302, 763, 395, "H");
    stand(303, 695, 492, "F");
    stand(304, 724, 538, "F");
    stand(305, 857, 578, "B");
    stand(306, 903, 578, "B");
    stand(401, 1036, 875, "T");
    stand(402, 1070, 837, "T");
    stand(403, 1104, 800, "T");
    stand(404, 1137, 838, "V");
    stand(601, 678, 796, "S");
    stand(602, 732, 796, "S");
    stand("GA1", 776, 808, "S", "ga");
    stand("GA2", 814, 808, "S", "ga");
    stand("GA3", 850, 808, "S", "ga");
    return { runways, geo, taxiways, gates, terminals };
  }

  root.AirstryHeathrow = { site, layout };
})(globalThis);
