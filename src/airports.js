(function (root) {
  "use strict";

  const { airports, countries, timezones } = root.AirstryAirportData;
  if (typeof module !== "undefined" && module.exports) require("./aerodrome-egll.js");
  const curated = new Map([["EGLL", root.AirstryHeathrow]]);
  const bounds = { minX: 0, minY: 0, maxX: 1000, maxY: 700 };
  const airportTypes = ["small_airport", "medium_airport", "large_airport"];
  const featuredCodes = ["KSFO", "EGLL", "KJFK", "RJTT", "OMDB", "YSSY", "EDDF", "WSSS", "SBGR", "FACT", "KVNY", "EGSU"];
  const featuredRank = new Map(featuredCodes.map((code, index) => [code, featuredCodes.length - index]));
  const countryAliases = { "United Kingdom": "UK Great Britain", "United States": "USA US America", "United Arab Emirates": "UAE" };
  const degreesToRadians = Math.PI / 180;
  const feetToMeters = 0.3048;
  const metersPerDegree = 111195;

  const point = (x, y) => ({ x, y });
  const points = pairs => pairs.map(([x, y]) => point(x, y));
  const path = (id, pairs) => ({ id, points: points(pairs) });
  const wrapLongitude = difference => ((difference + 540) % 360) - 180;
  const compassHeading = degrees => ((degrees % 360) + 360) % 360;
  const trackBetween = (a, b) => compassHeading(Math.atan2(b.x - a.x, a.y - b.y) / degreesToRadians);
  const headingGap = (a, b) => Math.abs(compassHeading(a - b + 180) - 180);

  function runwayHeading(end, opposite) {
    const track = trackBetween(end, opposite);
    // Allow for rounded and magnetic bearings. Some records transpose both
    // reported headings, while others have just one bad or missing value.
    const agrees = (heading, direction) => Number.isFinite(heading) && headingGap(heading, direction) <= 15;
    if (agrees(end.heading, track)) return end.heading;
    if (agrees(end.heading, track + 180) && agrees(opposite.heading, track)) return opposite.heading;
    return track;
  }

  function normalize(text) {
    return String(text || "").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()
      .replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  }

  // Snapshot records contain an identifier, IATA, name, city, country and type indexes,
  // coordinates in 1e-5 degrees, a timezone index, a scheduled-service flag, runways and optional local code.
  const entries = airports.map(record => {
    const [icao, iata, name, municipality, countryId, typeId, lat, lon, zoneId, scheduled, runways, localCode] = record;
    const country = countries[countryId];
    const city = municipality || name.replace(/\s+(airport|airfield|aerodrome)$/i, "");
    const airport = {
      icao, iata, name, city, country, type: airportTypes[typeId],
      timezone: timezones[zoneId], lat: lat / 100000, lon: lon / 100000,
      ...curated.get(icao)?.site,
    };
    const codes = [icao, iata, localCode].filter(Boolean).map(normalize);
    const normalizedCity = normalize(city);
    const normalizedName = normalize(name);
    const terms = `${codes.join(" ")} ${normalizedCity} ${normalizedName} ${normalize(country)} ${normalize(countryAliases[country])}`;
    return { airport, codes, normalizedCity, normalizedName, terms, typeId, scheduled, runways };
  });

  const airportsByCode = new Map();
  entries.forEach(entry => airportsByCode.set(normalize(entry.airport.icao), entry));
  for (const entry of entries) {
    for (const code of entry.codes.slice(1)) {
      if (!airportsByCode.has(code)) airportsByCode.set(code, entry);
    }
  }

  const featured = featuredCodes.map(code => airportsByCode.get(normalize(code))?.airport).filter(Boolean);

  function search(query, limit = 8) {
    const term = normalize(query);
    if (!term) return featured.slice(0, limit);
    const tokens = term.split(" ");
    const matches = [];
    for (const entry of entries) {
      if (entry.codes.includes(term)) {
        matches.push({ entry, score: entry.codes[0] === term ? 1100 : 1000 });
        continue;
      }
      if (!tokens.every(token => entry.terms.includes(token))) continue;
      let score = entry.typeId * 24 + (featuredRank.get(entry.airport.icao) || 0);
      if (entry.normalizedCity === term) score += 320;
      else if (entry.normalizedCity.startsWith(term)) score += 210;
      else if (entry.normalizedName.startsWith(term)) score += 170;
      else if (entry.codes.some(code => code.startsWith(term))) score += 160;
      else if (entry.normalizedName.includes(term)) score += 120;
      matches.push({ entry, score });
    }
    matches.sort((first, second) => second.score - first.score || first.entry.airport.icao.localeCompare(second.entry.airport.icao));
    return matches.slice(0, limit).map(match => match.entry.airport);
  }

  function findAlternate(origin, { minimumRunwayFeet = 0, commercial = false } = {}) {
    if (!Number.isFinite(origin?.lat) || !Number.isFinite(origin.lon)) return null;
    const latitude = origin.lat * degreesToRadians;
    const cosLatitude = Math.cos(latitude);
    // Exclude duplicate and co-located airfields, within about 1 km of the origin.
    const minimumSeparation = Math.sin(0.005 * degreesToRadians) ** 2;
    let best = null;
    for (const { airport, scheduled, runways } of entries) {
      if (airport.icao === origin.icao || !runways.some(row => row[6] > 0 && row[6] >= minimumRunwayFeet)) continue;
      const preferred = Boolean(commercial && scheduled);
      if (best?.preferred && !preferred) continue;
      const targetLatitude = airport.lat * degreesToRadians;
      const longitudeDifference = wrapLongitude(airport.lon - origin.lon) * degreesToRadians;
      const separation = Math.sin((targetLatitude - latitude) / 2) ** 2
        + cosLatitude * Math.cos(targetLatitude) * Math.sin(longitudeDifference / 2) ** 2;
      if (separation <= minimumSeparation || (best && best.preferred === preferred && separation >= best.separation)) continue;
      best = { airport, targetLatitude, longitudeDifference, preferred, separation };
    }

    if (!best) return null;
    const { airport: { icao, name }, targetLatitude, longitudeDifference } = best;
    const east = Math.sin(longitudeDifference) * Math.cos(targetLatitude);
    const north = cosLatitude * Math.sin(targetLatitude)
      - Math.sin(latitude) * Math.cos(targetLatitude) * Math.cos(longitudeDifference);
    return { icao, name, heading: compassHeading(Math.atan2(east, north) / degreesToRadians) };
  }

  function passingTrafficAirports(origin) {
    if (!Number.isFinite(origin?.lat) || !Number.isFinite(origin.lon)) return [];
    const longitudeScale = Math.cos(origin.lat * degreesToRadians) * metersPerDegree;
    const sectors = Array.from({ length: 8 }, () => []);
    for (const { airport, scheduled } of entries) {
      if (!scheduled || airport.icao === origin.icao) continue;
      const x = wrapLongitude(airport.lon - origin.lon) * longitudeScale;
      const y = (origin.lat - airport.lat) * metersPerDegree;
      const distance = Math.hypot(x, y);
      if (distance < 60000) continue;
      const heading = compassHeading(Math.atan2(x, -y) / degreesToRadians);
      sectors[Math.round(heading / 45) % sectors.length].push({ icao: airport.icao, x, y, heading, distance });
    }
    return sectors.flatMap(sector => sector.sort((a, b) => a.distance - b.distance).slice(0, 3));
  }

  function projectRunways(airport, rows) {
    const latitudeScale = metersPerDegree;
    const longitudeScale = latitudeScale * Math.cos(airport.lat * degreesToRadians);
    const project = (latitude, longitude) => point(
      wrapLongitude(longitude / 100000 - airport.lon) * longitudeScale,
      (airport.lat - latitude / 100000) * latitudeScale,
    );

    // Each runway row stores both designators, both endpoint coordinates, feet, true headings,
    // and an optional flag when one missing endpoint is reconstructed from the reported length.
    const projected = rows.map(row => {
      const [lowId, highId, lowLat, lowLon, highLat, highLon, length, width, lowHeading, highHeading, inferred] = row;
      let low = project(lowLat, lowLon);
      let high = project(highLat, highLon);
      // Keep the designators and runway order. Only reverse the coordinates
      // when both numbers point within 30° of the opposite direction.
      const track = trackBetween(low, high);
      if (headingGap(parseInt(lowId, 10) * 10, track + 180) <= 30 &&
          headingGap(parseInt(highId, 10) * 10, track) <= 30) {
        [low, high] = [high, low];
      }
      const ends = [{ id: lowId, ...low, heading: lowHeading }, { id: highId, ...high, heading: highHeading }];
      return {
        id: `${lowId}/${highId}`, length, width, inferred: Boolean(inferred),
        ends: ends.map((end, index) => ({ ...end, heading: runwayHeading(end, ends[1 - index]) })),
      };
    });

    const endPoints = projected.flatMap(runway => runway.ends);
    const xs = endPoints.map(end => end.x);
    const ys = endPoints.map(end => end.y);
    const minX = Math.min(...xs);
    const maxX = Math.max(...xs);
    const minY = Math.min(...ys);
    const maxY = Math.max(...ys);
    let scale = Math.min(640 / Math.max(1, maxX - minX), 420 / Math.max(1, maxY - minY));
    let originX = 490 - (minX + maxX) * scale / 2;
    let originY = 345 - (minY + maxY) * scale / 2;
    if (airport.icao === "KSFO") {
      scale = 1 / 6.6;
      originX = 460;
      originY = 368;
    }
    const runways = projected.map(runway => ({
      ...runway,
      widthWorld: Math.max(5, (runway.width || 80) * feetToMeters * scale),
      ends: runway.ends.map(end => ({ ...end, x: originX + end.x * scale, y: originY + end.y * scale })),
    }));
    return { runways, geo: { x: originX, y: originY, worldPerMeter: scale } };
  }

  function withStandConnectors(layout) {
    const connectors = layout.gates.map(gate => ({
      stand: gate.id,
      points: [point(gate.x, gate.y), gate.taxiwayEntry],
    }));
    return { ...layout, taxiways: [...layout.taxiways, ...connectors] };
  }

  function sfoStandEntry(gate, taxiways) {
    const heading = gate.heading * degreesToRadians;
    const behind = position => (gate.x - position.x) * Math.sin(heading) + (position.y - gate.y) * Math.cos(heading);
    let nearest;
    let nearestDistance = Infinity;
    for (const { points } of taxiways) {
      for (let index = 1; index < points.length; index++) {
        const start = points[index - 1];
        const end = points[index];
        const from = behind(start);
        const to = behind(end);
        if (from < 0 && to < 0) continue;

        const dx = end.x - start.x;
        const dy = end.y - start.y;
        const projection = ((gate.x - start.x) * dx + (gate.y - start.y) * dy) / (dx * dx + dy * dy);
        const lower = from < 0 ? -from / (to - from) : 0;
        const upper = to < 0 ? -from / (to - from) : 1;
        const fraction = Math.max(lower, Math.min(upper, projection));
        const entry = point(start.x + fraction * dx, start.y + fraction * dy);
        const distance = Math.hypot(entry.x - gate.x, entry.y - gate.y);
        if (distance < nearestDistance) {
          nearest = entry;
          nearestDistance = distance;
        }
      }
    }
    return nearest;
  }

  function sfoGround() {
    const gate = (id, x, y, heading, kind = "commercial") => ({ id, x, y, heading, kind });
    // The tower view simplifies the ground diagram so stands and taxi junctions stay readable.
    // SFO reference: https://www.faa.gov/aero_docs/dtpp/2612/00375AD.PDF
    const layout = {
      coastline: points([
        [-16000, -16000], [31, -16000], [31, -320], [111, -34], [142, 11], [157, 53], [191, 75],
        [200, 109], [226, 120], [246, 150], [305, 147], [333, 159], [380, 160],
        [414, 173], [468, 170], [482, 176], [524, 177], [540, 183], [589, 188],
        [605, 207], [609, 240], [620, 275], [624, 310], [649, 342], [664, 378],
        [683, 410], [714, 436], [733, 469], [734, 496], [718, 526], [686, 550],
        [645, 554], [603, 548], [577, 533], [532, 523], [489, 525], [469, 545],
        [451, 590], [423, 624], [383, 633], [363, 629], [341, 648], [346, 670],
        [325, 695], [330, 721], [356, 735], [368, 762], [421, 811], [525, 1020], [525, 16000], [-16000, 16000],
      ]),
      terminals: [
        {
          // The passenger wings share an outside wall. The roof sections only position skylights and panels.
          ...path("Passenger terminals", [
            [210, 366], [191, 362], [193, 349], [219, 354], [237, 373], [240, 371], [256, 396],
            [264.8, 392.3], [260, 386], [282, 363], [303, 357], [306, 371], [290, 376], [282.1, 385.1],
            [286.4, 392.6], [294, 385], [323, 385], [324, 399], [302, 399], [288, 415], [277.2, 405.9],
            [269, 412], [274.9, 422.5], [276, 422], [300, 451], [318, 455], [317, 469], [293, 468],
            [289, 464], [288, 475], [269, 497], [257, 489], [275, 468], [277.9, 450.4], [273.1, 442.6],
            [267, 446], [263.5, 440.7], [251, 459], [226, 467], [221, 455], [242, 447], [253, 430],
            [261.5, 437.7], [250.9, 421.9], [229, 432], [207, 425], [211, 412], [231.2, 417.9],
            [227, 411], [241, 401], [223.3, 381.8],
          ]),
          roofSections: [
            // International, then concourses A through G.
            [[223, 382], [240, 371], [256, 396], [282, 385], [289, 397], [269, 412], [283, 437], [267, 446], [249, 419], [235, 424], [227, 411], [241, 401]],
            [[264, 428], [276, 422], [300, 451], [318, 455], [317, 469], [293, 468], [282, 457]],
            [[278, 450], [290, 452], [288, 475], [269, 497], [257, 489], [275, 468]],
            [[253, 430], [264, 440], [251, 459], [226, 467], [221, 455], [242, 447]],
            [[248, 408], [255, 420], [229, 432], [207, 425], [211, 412], [231, 418]],
            [[270, 399], [260, 386], [282, 363], [303, 357], [306, 371], [290, 376]],
            [[288, 415], [275, 404], [294, 385], [323, 385], [324, 399], [302, 399]],
            [[226, 385], [237, 373], [219, 354], [193, 349], [191, 362], [210, 366]],
          ].map(points),
        },
        path("GA", [[267, 172], [353, 175], [353, 188], [266, 185]]),
        path("Cargo", [[367, 188], [420, 198], [417, 211], [365, 201]]),
      ],
      gates: [
        gate("A1", 310, 482, 355), gate("A3", 327, 461, 270), gate("B6", 287, 497, 315), gate("B9", 260, 506, 0),
        gate("C2", 234, 482, 340), gate("C8", 208, 467, 70), gate("D4", 212, 443, 0), gate("D7", 193, 422, 90),
        gate("E5", 287, 353, 170), gate("E9", 319, 358, 240), gate("F2", 330, 381, 235), gate("F8", 324, 410, 0),
        gate("G4", 220, 345, 138), gate("G9", 188, 370, 60), gate("GA1", 276, 195, 0, "ga"),
        gate("GA2", 299, 196, 0, "ga"), gate("GA3", 323, 197, 0, "ga"), gate("GA4", 346, 198, 0, "ga"),
      ],
      taxiways: [
        path("A", [[200, 280], [221, 289], [257, 308], [316, 340], [373, 371], [428, 400], [477, 427], [524, 452], [581, 482], [636, 511], [670, 529]]),
        path("B", [[192, 306], [221, 321], [270, 347], [309, 369], [360, 396], [414, 425], [464, 451], [511, 476], [555, 500], [612, 531]]),
        path("C", [[225, 191], [268, 215], [328, 247], [403, 287], [463, 319], [516, 347], [570, 376], [627, 406], [677, 433], [708, 449]]),
        path("D", [[327, 556], [351, 510], [373, 469], [396, 426], [414, 392], [443, 337], [476, 274], [496, 235]]),
        path("E", [[398, 607], [421, 563], [447, 515], [476, 460], [503, 409], [525, 367], [551, 318], [573, 276], [590, 245]]),
        path("F", [[176, 380], [182, 362], [199, 349], [223, 343], [270, 347], [309, 369], [336, 385], [353, 410], [361, 445], [353, 466], [333, 483], [313, 501], [282, 516], [248, 512], [218, 495], [195, 473], [180, 443], [176, 412], [176, 380]]),
        path("G", [[221, 321], [223, 343]]),
        path("H", [[316, 340], [309, 369]]),
        path("J", [[373, 371], [360, 396], [353, 410]]),
        path("K", [[414, 425], [396, 426], [361, 445]]),
        path("L", [[373, 469], [353, 466]]),
        path("M", [[351, 510], [313, 501]]),
        path("N", [[327, 556], [352, 569], [377, 595], [398, 607]]),
        path("P", [[200, 280], [216, 259], [212, 217], [225, 191]]),
        path("Q", [[221, 289], [221, 321]]),
        path("R", [[496, 235], [516, 256], [563, 241], [590, 245]]),
        path("S", [[670, 529], [680, 504], [696, 474], [708, 449]]),
        path("T", [[268, 215], [276, 202], [347, 204], [362, 218], [328, 247]]),
        path("U", [[463, 319], [443, 337], [428, 400]]),
        path("V", [[525, 367], [516, 347]]),
        path("W", [[476, 460], [464, 451], [477, 427], [503, 409]]),
        path("X", [[511, 476], [524, 452]]),
        path("Y", [[555, 500], [581, 482]]),
      ],
    };
    for (const gate of layout.gates) gate.taxiwayEntry = sfoStandEntry(gate, layout.taxiways);
    return withStandConnectors(layout);
  }

  function generatedGround(runways, scheduled, type) {
    const primary = runways.reduce((longest, runway) => runway.length > longest.length ? runway : longest);
    const [start, end] = primary.ends;
    const distance = Math.hypot(end.x - start.x, end.y - start.y);
    const axis = point((end.x - start.x) / distance, (end.y - start.y) / distance);
    const across = point(-axis.y, axis.x);
    const middle = point((start.x + end.x) / 2, (start.y + end.y) / 2);
    const at = (along, lateral) => point(middle.x + axis.x * along + across.x * lateral, middle.y + axis.y * along + across.y * lateral);
    const runwayLateral = runways.flatMap(runway => runway.ends).map(endPoint => (endPoint.x - middle.x) * across.x + (endPoint.y - middle.y) * across.y);
    const left = Math.min(...runwayLateral);
    const right = Math.max(...runwayLateral);
    const side = right <= -left ? 1 : -1;
    const outer = (side > 0 ? right : left) + side * 47;
    const commercial = Boolean(scheduled) && primary.length >= 3500;
    const commercialCount = type === "large_airport" ? 8 : 5;
    const gateCount = commercial ? commercialCount + 3 : 6;
    const gateSpacing = 20;
    const apronLength = gateCount * gateSpacing;
    const centerOffsets = Array.from({ length: gateCount }, (_, index) => (index - (gateCount - 1) / 2) * gateSpacing);
    const padHeading = compassHeading(Math.atan2(across.x * side, -across.y * side) / degreesToRadians);
    const gates = centerOffsets.map((offset, index) => {
      const isCommercial = commercial && index < commercialCount;
      return {
        id: isCommercial ? `A${index + 1}` : `GA${index - (commercial ? commercialCount : 0) + 1}`,
        kind: isCommercial ? "commercial" : "ga", heading: padHeading,
        taxiwayEntry: at(offset, outer),
        ...at(offset, outer + side * 20),
      };
    });
    const apronEnd = apronLength / 2 + 12;
    const apronLead = at(0, outer);
    const taxiways = [{ id: "P", points: [at(-apronEnd, outer), apronLead, at(apronEnd, outer)] }];
    for (const [index, runway] of runways.entries()) {
      const [first, second] = runway.ends;
      const length = Math.hypot(second.x - first.x, second.y - first.y);
      const normal = point(-(second.y - first.y) / length, (second.x - first.x) / length);
      const runwaySide = normal.x * across.x + normal.y * across.y >= 0 ? side : -side;
      const offset = runwaySide * Math.max(18, runway.widthWorld + 11);
      const sideOf = atEnd => point(atEnd.x + normal.x * offset, atEnd.y + normal.y * offset);
      const firstTaxi = sideOf(first);
      const secondTaxi = sideOf(second);
      const junction = point((firstTaxi.x + secondTaxi.x) / 2, (firstTaxi.y + secondTaxi.y) / 2);
      const name = String.fromCharCode(65 + index);
      taxiways.push({ id: name, points: [first, firstTaxi, junction, secondTaxi, second] });
      taxiways.push({ id: `${name}1`, points: [junction, apronLead] });
    }
    const terminals = [{
      id: commercial ? "A" : "GA",
      points: [at(-apronEnd, outer + side * 31), at(apronEnd, outer + side * 31), at(apronEnd, outer + side * 54), at(-apronEnd, outer + side * 54)],
    }];
    return withStandConnectors({ gates, taxiways, terminals });
  }

  function fitLayout({ runways, geo }, { gates, taxiways, terminals }) {
    const objects = [
      ...runways.flatMap(runway => runway.ends), ...gates,
      ...taxiways.flatMap(taxiway => taxiway.points), ...terminals.flatMap(terminal => terminal.points),
    ];
    const xs = objects.map(position => position.x);
    const ys = objects.map(position => position.y);
    const minX = Math.min(...xs);
    const maxX = Math.max(...xs);
    const minY = Math.min(...ys);
    const maxY = Math.max(...ys);
    const padding = 52;
    const right = bounds.maxX - padding;
    const bottom = bounds.maxY - padding;
    if (minX >= padding && maxX <= right && minY >= padding && maxY <= bottom) return { runways, gates, taxiways, terminals, geo };

    const scale = Math.min(1, (right - padding) / (maxX - minX), (bottom - padding) / (maxY - minY));
    const offsetX = Math.max(padding - minX * scale, Math.min(0, right - maxX * scale));
    const offsetY = Math.max(padding - minY * scale, Math.min(0, bottom - maxY * scale));
    const fit = position => ({ ...position, x: position.x * scale + offsetX, y: position.y * scale + offsetY });
    const fitPath = item => ({ ...item, points: item.points.map(fit) });
    return {
      runways: runways.map(runway => ({ ...runway, widthWorld: runway.widthWorld * scale, ends: runway.ends.map(fit) })),
      gates: gates.map(gate => ({ ...fit(gate), taxiwayEntry: fit(gate.taxiwayEntry) })),
      taxiways: taxiways.map(fitPath),
      terminals: terminals.map(fitPath),
      geo: { ...fit(geo), worldPerMeter: geo.worldPerMeter * scale },
    };
  }

  function loadAirport(code) {
    const entry = airportsByCode.get(normalize(code));
    if (!entry) return null;
    const { airport } = entry;
    const projected = projectRunways(airport, entry.runways);
    const chart = curated.get(airport.icao);
    let layout;
    if (chart) layout = withStandConnectors(chart.layout(projected));
    else if (airport.icao === "KSFO") layout = { ...projected, ...sfoGround() };
    else layout = fitLayout(projected, generatedGround(projected.runways, entry.scheduled, airport.type));
    return { ...airport, ...layout, bounds: { ...bounds } };
  }

  const api = {
    defaultAirport: loadAirport("KSFO"), featured, search, loadAirport, runwayHeading, findAlternate, passingTrafficAirports,
    count: entries.length,
    source: "https://ourairports.com/data/",
  };
  root.AirstryAirports = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(globalThis);
