(function (root) {
  "use strict";

  // Radio designators from FAA JO 7340.2, with RXA from Airservices Australia's MATS.
  const WORLD_AIRLINES = [
    { name: "United", prefix: "UAL", telephony: "United", types: ["B738", "A320", "B77W"] },
    { name: "Delta", prefix: "DAL", telephony: "Delta", types: ["B739", "A321", "A220"] },
    { name: "American", prefix: "AAL", telephony: "American", types: ["B738", "A321"] },
    { name: "Alaska", prefix: "ASA", telephony: "Alaska", types: ["B738", "B739"] },
    { name: "SkyWest", prefix: "SKW", telephony: "SkyWest", types: ["E175", "CRJ7"] },
    { name: "Southwest", prefix: "SWA", telephony: "Southwest", types: ["B738", "B737"] },
    { name: "JetBlue", prefix: "JBU", telephony: "JetBlue", types: ["A320", "A220"] },
    { name: "Air Canada", prefix: "ACA", telephony: "Air Canada", types: ["A220", "B789", "DH8D"] },
    { name: "British Airways", prefix: "BAW", telephony: "Speedbird", types: ["A320", "B789"] },
    { name: "Lufthansa", prefix: "DLH", telephony: "Lufthansa", types: ["A320", "A321"] },
    { name: "Emirates", prefix: "UAE", telephony: "Emirates", types: ["B77W", "A388"] },
    { name: "Qantas", prefix: "QFA", telephony: "Qantas", types: ["B738", "B789", "DH8D"] },
    { name: "Japan Airlines", prefix: "JAL", telephony: "Japan Air", types: ["B738", "B789"] },
    { name: "Regional Express", prefix: "RXA", telephony: "Rex", types: ["SF34"] }
  ];
  const EUROPEAN_AIRLINES = [
    { name: "easyJet", prefix: "EZY", telephony: "Easy", types: ["A319", "A320", "A20N", "A21N"] },
    { name: "Ryanair", prefix: "RYR", telephony: "Ryanair", types: ["B738", "B38M"] },
    { name: "Air France", prefix: "AFR", telephony: "Airfrans", types: ["A320", "A220", "B789"] },
    { name: "KLM", prefix: "KLM", telephony: "KLM", types: ["B738", "B739", "A21N", "B789", "B77W"] },
    { name: "Iberia", prefix: "IBE", telephony: "Iberia", types: ["A320", "A321", "A21N"] },
    { name: "SWISS", prefix: "SWR", telephony: "Swiss", types: ["A220", "A320", "A321", "B77W"] },
    { name: "Wizz Air", prefix: "WZZ", telephony: "Wizzair", types: ["A320", "A321", "A21N"] },
    { name: "Aer Lingus", prefix: "EIN", telephony: "Shamrock", types: ["A320", "A20N", "A21N"] }
  ];
  const AIRLINES = [...WORLD_AIRLINES, ...EUROPEAN_AIRLINES];
  const EUROPEAN_PREFIXES = new Set(EUROPEAN_AIRLINES.map(({ prefix }) => prefix));
  const EUROPEAN_PASSING_AIRLINES = [...AIRLINES, ...EUROPEAN_AIRLINES];
  const TELEPHONY_BY_PREFIX = new Map(AIRLINES.map(({ prefix, telephony }) => [prefix, telephony]));
  const GA_TYPES = ["C172", "PA28", "SR22", "C208", "BE36", "DA40", "DA42", "BE58"];
  const APPROACH_INSTRUCTIONS = {
    direct: "Proceed direct to final",
    downwind: "Join downwind",
    base: "Join base",
    circuit: "Join the traffic pattern",
    holding: "Enter the holding pattern"
  };
  const WEATHER_PATTERNS = [
    { sky: "Clear", visibility: [9, 10], wind: [5, 13] },
    { sky: "Few clouds", visibility: [8, 10], wind: [6, 15] },
    { sky: "Overcast", visibility: [5, 9], wind: [7, 17] },
    { sky: "Overcast", visibility: [3, 6], wind: [11, 21], precipitation: [16, 44] },
    { sky: "Overcast", visibility: [1.5, 4], wind: [14, 24], precipitation: [54, 85] },
    { sky: "Overcast", visibility: [0.2, 2.8], wind: [3, 11], mist: true }
  ];
  const VISIBILITY_MINIMUMS = Object.freeze({
    ga: Object.freeze({ land: 1, takeoff: 0.5 }),
    commercial: Object.freeze({ land: 0.5, takeoff: 0.3 })
  });
  const SKY_CONDITIONS = new Set(["Clear", "Few clouds", "Overcast"]);
  const WEATHER_PRESETS = {
    calm: { turn: 0, speed: 3, gust: 0, rain: 0, snow: 0, mist: false, visibility: 10, temperature: 17, sky: "Clear" },
    changeable: { turn: 15, speed: 12, gust: 19, rain: 24, snow: 0, mist: false, visibility: 6.5, temperature: 13, sky: "Few clouds" },
    windy: { turn: 25, speed: 24, gust: 36, rain: 0, snow: 0, mist: false, visibility: 9, temperature: 12, sky: "Few clouds" },
    stormy: { turn: 20, speed: 34, gust: 51, rain: 90, snow: 0, mist: false, visibility: 1.8, temperature: 10, sky: "Overcast" },
    snowy: { turn: -10, speed: 12, gust: 17, rain: 0, snow: 75, mist: false, visibility: 1.5, temperature: -6, sky: "Overcast" },
    chaos: { turn: 55, speed: 50, gust: 75, rain: 65, snow: 65, mist: true, visibility: 0.4, temperature: -1, sky: "Overcast" }
  };
  const TAXI_STATUSES = new Set(["taxiing-out", "taxiing-in", "taxiing-to-point", "vacating-runway"]);
  const MOVING_TAXI_STATUSES = new Set([...TAXI_STATUSES, "holding-short", "lining-up", "returning-to-hold"]);
  const DEPARTURE_RUNWAY_STATUSES = new Set(["lining-up", "lined-up", "taking-off", "rejecting-takeoff",
    "takeoff-rejected", "vacating-runway", "returning-to-hold"]);
  const AIRPORT_HOLD_STATUSES = new Set([...MOVING_TAXI_STATUSES, "pushing-back", "taking-off", "emergency-escort"]);
  const AIRPORT_HOLD_ACTIONS = new Set(["pushback", "taxi", "resume-taxi", "cross-runway", "line-up", "takeoff", "land", "taxi-in", "vacate-runway"]);
  const GROUND_WAYPOINT_STATUSES = new Set([
    ...MOVING_TAXI_STATUSES, "pushing-back", "taking-off", "landing", "rejecting-takeoff", "emergency-escort"
  ]);
  const STAND_STATUSES = new Set(["at-gate", "pushing-back", "taxiing-in", "emergency-escort", "parked"]);
  const TERMINAL_STATUSES = new Set(["parked", "handed-off"]);
  const WAITING_STATUSES = new Set([
    "at-gate", "ready-to-taxi", "taxi-held", "at-taxi-point", "holding-short", "lined-up", "approaching",
    "runway-exit", "handoff-ready", "diverting", "takeoff-rejected", "stand-return-requested"
  ]);
  const RETURN_TO_STAND_STATUSES = new Set(["ready-to-taxi", "at-taxi-point", "taxiing-to-point", "taxiing-out", "holding-short"]);
  const AIRCRAFT_MOVEMENT_SCALE = 0.55;
  // Keep the same knots-to-map scale from initial approach through the landing roll.
  const approachMotion = (flight, speed) => ({ speed, pace: speed * (flight.kind === "ga" ? 24 / 95 : 35 / 155) });
  const finalMotion = flight => {
    const normal = flight.kind === "ga" ? 75 : 135;
    if (flight.status === "landing") return approachMotion(flight, flight.landingSpeed ?? normal);
    // Pilots stabilise on final, but carry some of the approach speed into touchdown.
    const inbound = flight.targetApproachSpeed ?? flight.sequencingSpeed ?? normal + 20;
    const adjustment = clamp((inbound - normal - 20) * 0.4, -15, 15);
    return approachMotion(flight, Math.min(inbound, normal + adjustment));
  };
  const rolloutMotion = flight => approachMotion(flight, flight.kind === "ga" ? 48 : 100);
  const TOUCHDOWN_FRACTION = 0.24;
  const TAXI_ACCELERATION = 30;
  const TAXI_BRAKING = 26;
  const TAXI_BRAKE_ANGLE = 12;
  const TAXI_BEND_MAX_ANGLE = 80;
  const TAXI_BEND_MAX_OFFSET = 1;
  const APPROACH_ALTITUDE_LIMITS = { min: 1000, max: 10000, step: 100 };
  const FINAL_DESCENT_CAPTURE = 200;
  const APPROACH_DESCENT_FEET_PER_UNIT = 8;
  const THRESHOLD_CROSSING_HEIGHT = 50;
  const MAX_THRESHOLD_ALTITUDE = 170;
  const MAX_TOUCHDOWN_ALTITUDE = 30;
  const MAX_FLIGHT_BANK = 28;
  const FLIGHT_ROLL_RATE = 50;
  const RADIANS_PER_DEGREE = Math.PI / 180;
  const BANK_TANGENT = Math.tan(MAX_FLIGHT_BANK * RADIANS_PER_DEGREE);
  const COLLISION_MODES = new Set(["passive", "realistic"]);
  const COLLISION_WARNING_INTERVAL = 0.1;
  const COLLISION_HISTORY_LIMIT = 12;
  const REPLAY_SAMPLE_INTERVAL = 0.25;
  const REPLAY_SAMPLE_LIMIT = 12;
  const REPLAY_RADIO_LIMIT = 12;
  const SHIFT_CHECKPOINT_VERSION = 1;
  const SHIFT_COUNTERS = [
    "nextFlightId", "nextArrivalSequence", "nextPassingFlightId", "trafficProgress",
    "arrivalEmergencyCheckAt", "militaryTrafficCheckAt", "nextCollisionWarningAt"
  ];
  const SHIFT_DEADLINES = ["weatherDue", "passingTrafficDue", "militaryExerciseDue", "airportIncidentDue"];
  const APPROACH_SPEED_LIMITS = {
    C172: [65, 105], PA28: [65, 110], DA40: [70, 115], SR22: [80, 140], BE36: [75, 135], C208: [80, 145],
    DA42: [80, 155], BE58: [95, 165], SF34: [95, 165], DH8D: [115, 190], E175: [110, 195], CRJ7: [110, 195],
    B77W: [130, 220], B789: [130, 220], A388: [130, 220]
  };
  // Simplified runway eligibility thresholds for the simulation.
  const MINIMUM_RUNWAY_FEET = {
    C172: 700, DA40: 700, DA42: 2150, BE58: 2500,
    SF34: 3200, DH8D: 3800, B77W: 6300, B789: 6300, A388: 6300
  };
  const WAKE_CLASSES = { B77W: "heavy", B789: "heavy", A388: "super" };
  // Simulated seconds between liftoffs, indexed by leading and following aircraft class.
  const WAKE_WINDOWS = {
    light: { light: 12, medium: 7, heavy: 5, super: 5 },
    medium: { light: 27, medium: 18, heavy: 10, super: 8 },
    heavy: { light: 45, medium: 33, heavy: 24, super: 18 },
    super: { light: 60, medium: 48, heavy: 35, super: 26 }
  };
  const LONGEST_WAKE_WINDOW = WAKE_WINDOWS.super.light;
  const wakeClass = flight => WAKE_CLASSES[flight.type] || (flight.kind === "ga" ? "light" : "medium");
  const SECTOR_RADIUS = 2200;
  const SECTOR_EXIT_WARNING_SECONDS = 25;
  const FIRST_ARRIVAL_DELAY = [30, 60];
  const OPENING_DEPARTURE_STATES = [
    ["at-gate"],
    ["at-gate", "at-gate"],
    ["at-gate", "ready-to-taxi"],
    ["at-gate", "holding-short"],
    ["at-gate", "at-gate", "at-gate"]
  ];
  const GA_TRAFFIC_CHANCE = 0.31;
  const TOUCH_AND_GO_CHANCE = 0.4;
  const CIRCUIT_ALTITUDE = 1000;
  const TRAFFIC_INTERVAL = { calm: 90, chaos: 12 };
  const CHAOS_TRAFFIC = { startsAt: 0.65, extraRate: 2.6, extraCapacity: 8 };
  const AMBIENT_TRAFFIC_LEVELS = {
    off: { limit: 0 },
    low: { limit: 1, interval: [30, 55] },
    normal: { limit: 2, interval: [13, 27] },
    high: { limit: 5, interval: [5, 12] }
  };
  const AMBIENT_SECTORS = ["North", "Northeast", "East", "Southeast", "South", "Southwest", "West", "Northwest"];
  const HANDOFF_RADAR_DURATION = 32;
  const FIRST_MILITARY_EXERCISE = [110, 175];
  const MILITARY_EXERCISE_INTERVAL = [280, 440];
  const MILITARY_EXERCISE_DURATION = [70, 105];
  const MILITARY_WARNING_TIME = 16;
  const MILITARY_AVOIDANCE_TIME = 7;
  const INCIDENT_RATES = {
    off: { chance: 0, gap: Infinity, takeoffWarning: 0, departureEmergency: 0, taxiFault: 0, standReturn: 0, excursion: 0 },
    low: { chance: 0.08, gap: 360, takeoffWarning: 0.01, departureEmergency: 0.01, taxiFault: 0.00045, standReturn: 0.012, excursion: 0.005 },
    medium: { chance: 0.20, gap: 240, takeoffWarning: 0.03, departureEmergency: 0.025, taxiFault: 0.0012, standReturn: 0.028, excursion: 0.013 },
    high: { chance: 0.40, gap: 180, takeoffWarning: 0.06, departureEmergency: 0.05, taxiFault: 0.0026, standReturn: 0.06, excursion: 0.03 }
  };
  const STAND_RETURN_REASONS = ["Passenger medical emergency", "Engine instrument warning", "Electrical fault indication", "Hydraulic fault indication"];
  const AIRPORT_INCIDENT_INTERVALS = {
    off: null,
    low: [360, 650],
    medium: [240, 420],
    high: [150, 260]
  };
  const AIRPORT_INCIDENTS = [
    { id: "drone", title: "Drone sighting", duration: [20, 30] },
    { id: "birds", title: "Bird activity", duration: [10, 22] },
    { id: "disabled-vehicle", title: "Disabled airport vehicle", duration: [15, 30] },
    { id: "debris" },
    { id: "wildlife", title: "Wildlife on the airfield", duration: [12, 28] }
  ];
  const EMERGENCY_REASONS = ["Engine trouble", "Medical emergency", "Fuel leak", "Flight-control problem"];
  const DEPARTURE_EMERGENCY_REASONS = ["Engine trouble", "Bird strike", "Unsafe gear indication", "Flight-control problem"];
  const AIRBORNE_EMERGENCY_GRACE = 60;
  const ARRIVAL_EMERGENCY_CHECK_INTERVAL = 65;
  const EMERGENCY_LANDING_TIME = 150;
  const EMERGENCY_CRASH_GRACE = [30, 90];
  const CRASH_PRONE_EMERGENCIES = new Set(["Fuel emergency", "Fuel leak", "Flight-control problem"]);
  const EMERGENCY_RESPONSE_TIME = [25, 120];
  const EMERGENCY_STAND_RETRY = 3;
  const WEATHER_INTERVAL = [240, 360];
  const RUNWAY_SNOW_CLOSURE = 80;
  const RUNWAY_SNOW_RATE = 0.225;
  const SNOW_PLOW_COST_PER_RUNWAY = 350;
  const SNOW_PLOW_MAX_SECONDS = 60;
  const OPERATIONS_CENTER_REQUIRED = "Build an airport operations center to dispatch a crew.";
  const DEBRIS_CLEANUP_COST = 450;
  const DEBRIS_DRIVE_SECONDS = 14;
  const DEBRIS_COLLECTION_SECONDS = 5;
  const MAINTENANCE_DRIVE_SECONDS = 10;
  const MAINTENANCE_ENTRY_SECONDS = 4;
  const MAINTENANCE_EXIT_SECONDS = 8;
  const DEPARTURE_GROUND_LIMIT = 150;
  const DEPARTURE_HANDOFF_LIMIT = 30;
  const ARRIVAL_SLOT_SPACING = 30;
  const ARRIVAL_SLOT_QUEUE_LIMIT = 120;
  const ARRIVAL_ROUTING_ALLOWANCE = 150;
  // Arrival endurance uses a conservative 45-minute reserve benchmark for all aircraft.
  const ARRIVAL_FUEL_RESERVE = 45 * 60;
  const ARRIVAL_FUEL_ALLOWANCE = [25 * 60, 40 * 60];
  const FUEL_SECONDS_PER_SIM_SECOND = 4;
  const FUEL_EMERGENCY_REMAINING = 14 * 60;
  const FUEL_EMERGENCY_GRACE = 45;
  const GROUND_DELAY_INTERVAL = 30;
  const GA_INSTRUMENT_CHANCE = 0.15;
  const POOR_RUNWAY_CONDITION = 55;
  const CLOSED_RUNWAY_CONDITION = 25;
  const GO_AROUNDS_BEFORE_DIVERSION = 3;
  const GO_AROUND_CLIMBOUT_SECONDS = 6;
  const GO_AROUND_RUNWAY_MARGIN = 18;

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const moveBetween = (a, b, fraction) => ({
    x: a.x + (b.x - a.x) * fraction,
    y: a.y + (b.y - a.y) * fraction
  });
  const runwayRepairSeconds = (condition, target) => Math.max(1, Math.ceil((target - condition) * 1.5));

  function moveServiceVehicle(vehicle, route, fraction) {
    const legLengths = route.slice(1).map((point, index) => distance(route[index], point));
    let remaining = legLengths.reduce((total, length) => total + length, 0) * fraction;
    for (const [index, length] of legLengths.entries()) {
      if (remaining >= length && index < legLengths.length - 1) {
        remaining -= length;
        continue;
      }
      const from = route[index];
      const to = route[index + 1];
      Object.assign(vehicle, moveBetween(from, to, length ? clamp(remaining / length, 0, 1) : 1), {
        heading: compassHeading(from, to)
      });
      break;
    }
  }

  const positionOf = ({ x, y, altitude }) => ({ x, y, altitude });
  const altitudeRadius = flight => flight.kind === "ga" ? 8 : 20;

  function positionAlong(start, end, fraction) {
    return { ...moveBetween(start, end, fraction), altitude: start.altitude + (end.altitude - start.altitude) * fraction };
  }

  function clipInterval(interval, start, end, min, max) {
    const motion = end - start;
    if (!motion) return start >= min && start <= max;
    const enter = (min - start) / motion;
    const leave = (max - start) / motion;
    interval.from = Math.max(interval.from, Math.min(enter, leave));
    interval.to = Math.min(interval.to, Math.max(enter, leave));
    return interval.from <= interval.to;
  }

  // Projecting a route along a threshold can round to either side of the same edge.
  function clipRunwayFootprint(interval, surface, start, end, margin = 1e-9) {
    const { threshold, axisX, axisY, length, halfWidth } = surface;
    const startX = start.x - threshold.x;
    const startY = start.y - threshold.y;
    const endX = end.x - threshold.x;
    const endY = end.y - threshold.y;
    return clipInterval(interval, startX * axisX + startY * axisY, endX * axisX + endY * axisY, -margin, length + margin)
      && clipInterval(interval, startY * axisX - startX * axisY, endY * axisX - endX * axisY, -halfWidth - margin, halfWidth + margin);
  }

  function runwayOccupancy(surface, start, end) {
    if (start.altitude > 0 && end.altitude > 0) return null;
    const interval = { from: 0, to: 1 };
    if (!clipInterval(interval, start.altitude, end.altitude, 0, 0) || !clipRunwayFootprint(interval, surface, start, end)) {
      return null;
    }
    return interval;
  }

  // Find when both horizontal and vertical separation are lost during a step.
  function contactInterval(a, nextA, b, nextB, horizontal, vertical) {
    // Relative position varies linearly. If both ends are outside the
    // clearance on the same side, even a fast crossing cannot close the gap.
    const x = a.x - b.x;
    const nextX = nextA.x - nextB.x;
    if ((x > horizontal && nextX > horizontal) || (x < -horizontal && nextX < -horizontal)) return null;
    const y = a.y - b.y;
    const nextY = nextA.y - nextB.y;
    if ((y > horizontal && nextY > horizontal) || (y < -horizontal && nextY < -horizontal)) return null;

    let first = 0;
    let last = 1;
    const altitude = a.altitude - b.altitude;
    const climb = nextA.altitude - nextB.altitude - altitude;
    if (climb) {
      const enters = (-vertical - altitude) / climb;
      const leaves = (vertical - altitude) / climb;
      first = Math.max(first, Math.min(enters, leaves));
      last = Math.min(last, Math.max(enters, leaves));
    } else if (Math.abs(altitude) > vertical) {
      return null;
    }
    if (first > last) return null;

    const dx = nextX - x;
    const dy = nextY - y;
    const motion = dx * dx + dy * dy;
    if (!motion) return x * x + y * y <= horizontal * horizontal ? { from: first, to: last } : null;

    const nearest = -(x * dx + y * dy) / motion;
    const closestX = x + dx * nearest;
    const closestY = y + dy * nearest;
    const clearance = horizontal * horizontal - closestX * closestX - closestY * closestY;
    if (clearance < 0) return null;
    const interval = Math.sqrt(clearance / motion);
    const from = Math.max(first, nearest - interval);
    const to = Math.min(last, nearest + interval);
    return from <= to ? { from, to } : null;
  }

  function contactFraction(a, nextA, b, nextB, horizontal, vertical) {
    return contactInterval(a, nextA, b, nextB, horizontal, vertical)?.from ?? null;
  }

  function collisionContactFraction(a, nextA, b, nextB, horizontal, vertical, runwaySurfaces) {
    const contact = contactInterval(a, nextA, b, nextB, horizontal, vertical);
    if (!contact) return null;

    const airborne = { ...contact };
    const bothAirborne = clipInterval(airborne, a.altitude, nextA.altitude, Number.EPSILON, Infinity)
      && clipInterval(airborne, b.altitude, nextB.altitude, Number.EPSILON, Infinity);
    let earliest = bothAirborne ? airborne.from : Infinity;
    if (earliest === contact.from) return earliest;

    // A low approach can meet runway traffic before touching down. Clip the whole
    // contact interval, since aircraft can enter a runway after losing separation.
    for (const surface of runwaySurfaces) {
      const aRunway = { ...contact };
      if (!clipRunwayFootprint(aRunway, surface, a, nextA) || aRunway.from >= earliest) continue;
      for (const otherSurface of runwaySurfaces) {
        const bothOnRunways = { ...aRunway };
        if (clipRunwayFootprint(bothOnRunways, otherSurface, b, nextB)) earliest = Math.min(earliest, bothOnRunways.from);
      }
    }
    return Number.isFinite(earliest) ? earliest : null;
  }

  function predictedContact(a, b, horizontal, vertical, runwaySurfaces) {
    let aIndex = 1;
    let bIndex = 1;
    let aStart = a[0];
    let bStart = b[0];
    let time = 0;
    while (aIndex < a.length && bIndex < b.length) {
      const aPoint = a[aIndex];
      const bPoint = b[bIndex];
      const end = Math.min(aPoint.time, bPoint.time);
      const aEnd = aPoint.time === end ? aPoint : positionAlong(aStart, aPoint, (end - time) / (aPoint.time - time));
      const bEnd = bPoint.time === end ? bPoint : positionAlong(bStart, bPoint, (end - time) / (bPoint.time - time));
      if (collisionContactFraction(aStart, aEnd, bStart, bEnd, horizontal, vertical, runwaySurfaces) !== null) return true;
      if (aPoint.time === end) aIndex++;
      if (bPoint.time === end) bIndex++;
      aStart = aEnd;
      bStart = bEnd;
      time = end;
    }
    return false;
  }

  function forecastBounds(path) {
    const first = path[0];
    const bounds = { minX: first.x, maxX: first.x, minY: first.y, maxY: first.y,
      minAltitude: first.altitude, maxAltitude: first.altitude };
    for (let index = 1; index < path.length; index++) {
      const { altitude } = path[index];
      extendBounds(bounds, path[index]);
      bounds.minAltitude = Math.min(bounds.minAltitude, altitude);
      bounds.maxAltitude = Math.max(bounds.maxAltitude, altitude);
    }
    return bounds;
  }

  function forecastsMayMeet(a, b, horizontal, vertical) {
    return boundsOverlap(a, b, horizontal)
      && a.maxAltitude + vertical >= b.minAltitude && b.maxAltitude + vertical >= a.minAltitude;
  }

  function weatherNumber(value, fallback) {
    const number = typeof value === "string" && value.trim() ? Number(value) : value;
    return Number.isFinite(number) ? number : fallback;
  }

  function precipitationCondition(rain, snow) {
    if (rain && snow) return "Rain and snow";
    if (snow) return snow < 30 ? "Light snow" : snow >= 65 ? "Heavy snow" : "Snow";
    if (rain) return rain < 30 ? "Light rain" : rain >= 65 ? "Heavy rain" : "Rain";
    return "";
  }

  function normalizeWeather(weather, previous) {
    const source = weather || {};
    const fallback = previous || {};
    const legacyCondition = typeof source.condition === "string" ? source.condition.toLowerCase() : "";
    const degrees = Math.round(weatherNumber(source.direction, fallback.direction ?? 0));
    const direction = (degrees % 360 + 360) % 360;
    const speed = clamp(Math.round(weatherNumber(source.speed, fallback.speed ?? 0)), 0, 90);
    const gustSpeed = clamp(Math.round(weatherNumber(source.gust, fallback.gust ?? 0)), 0, 90);
    const gust = gustSpeed > speed ? gustSpeed : 0;
    const rainFallback = legacyCondition ? (legacyCondition.includes("rain") ? 24 : 0) : fallback.rain ?? 0;
    const snowFallback = legacyCondition ? (legacyCondition.includes("snow") ? 24 : 0) : fallback.snow ?? 0;
    const rain = clamp(Math.round(weatherNumber(source.rain, rainFallback)), 0, 100);
    const snow = clamp(Math.round(weatherNumber(source.snow, snowFallback)), 0, 100);
    const mist = typeof source.mist === "boolean" ? source.mist
      : legacyCondition ? legacyCondition.includes("mist") : fallback.mist ?? false;
    const visibility = Math.round(clamp(weatherNumber(source.visibility, fallback.visibility ?? 10), 0, 10) * 10) / 10;
    const temperature = clamp(Math.round(weatherNumber(source.temperature, fallback.temperature ?? 15)), -60, 55);
    const sky = SKY_CONDITIONS.has(source.sky) ? source.sky
      : SKY_CONDITIONS.has(source.condition) ? source.condition : fallback.sky ?? "Overcast";
    const precipitation = precipitationCondition(rain, snow);
    const condition = mist && precipitation ? `${precipitation} with mist`
      : precipitation || (mist ? "Mist" : visibility < 3 ? "Low visibility" : sky);
    const preset = Object.hasOwn(WEATHER_PRESETS, source.preset) ? source.preset : null;
    return { direction, speed, gust, rain, snow, mist, visibility, temperature, sky, condition, preset };
  }

  function compassHeading(a, b) {
    return (Math.atan2(b.x - a.x, a.y - b.y) * 180 / Math.PI + 360) % 360;
  }

  function angleDifference(a, b) {
    return ((a - b + 540) % 360) - 180;
  }

  function offset(point, heading, length) {
    const angle = heading * Math.PI / 180;
    return { x: point.x + Math.sin(angle) * length, y: point.y - Math.cos(angle) * length };
  }

  function lastClearPoint(start, end, isClear) {
    let clear = 0;
    let blocked = 1;
    for (let iteration = 0; iteration < 12; iteration++) {
      const middle = (clear + blocked) / 2;
      if (isClear(moveBetween(start, end, middle))) clear = middle;
      else blocked = middle;
    }
    return moveBetween(start, end, clear);
  }

  const AIR_ROUTE_EPSILON = 1e-6;
  const AIR_ARC_SAMPLE_DEGREES = 10;

  function normalizedHeading(heading) {
    return ((heading % 360) + 360) % 360;
  }

  function steersOnGround(flight, leg = flight.leg) {
    return MOVING_TAXI_STATUSES.has(flight.status) || flight.status === "emergency-escort"
      || flight.status === "taking-off" || flight.status === "rejecting-takeoff" || flight.status === "runway-excursion"
      || (flight.status === "landing" && leg >= 2);
  }

  function groundTurnRate(flight) {
    return flight.kind === "ga" ? 110 : 84;
  }

  function airSweep(start, end, direction) {
    const angle = normalizedHeading(direction * (end - start));
    return angle <= AIR_ROUTE_EPSILON || angle >= 360 - AIR_ROUTE_EPSILON ? 0 : direction * angle;
  }

  // A sample's signed radius applies to the leg leading into it.
  function appendArc(route, center, radial, sweep, radius, end, taxiBend) {
    const count = Math.ceil(Math.abs(sweep) / AIR_ARC_SAMPLE_DEGREES);
    const direction = Math.sign(sweep);
    for (let index = 1; index <= count; index++) {
      const angle = radial + sweep * index / count;
      const { x, y } = index === count && end ? end : offset(center, angle, radius);
      route.push({ x, y, heading: normalizedHeading(angle + direction * 90), turnRadius: direction * radius,
        ...(taxiBend && { taxiBend }) });
    }
  }

  function roundTaxiBends(flight, points, units, canRound) {
    const route = [];
    const preferredRadius = (flight.kind === "ga" ? 7 : 10) * units;
    let previous = flight;
    for (const [index, corner] of points.entries()) {
      const next = points[index + 1];
      const inbound = compassHeading(previous, corner);
      const outbound = next ? compassHeading(corner, next) : inbound;
      const sweep = angleDifference(outbound, inbound);
      const angle = Math.abs(sweep);
      if (angle < 1 || angle >= TAXI_BEND_MAX_ANGLE) {
        route.push(corner);
        previous = corner;
        continue;
      }
      const halfAngle = angle * RADIANS_PER_DEGREE / 2;
      const tangent = Math.tan(halfAngle);
      // Keep the arc inside the pavement and leave room for the next corner.
      const radius = Math.min(preferredRadius, TAXI_BEND_MAX_OFFSET * units / (1 - Math.cos(halfAngle)),
        0.45 * Math.min(distance(previous, corner), distance(corner, next)) / tangent);
      if (radius < 2 * units) {
        route.push(corner);
        previous = corner;
        continue;
      }
      const trim = radius * tangent;
      const entry = offset(corner, inbound + 180, trim);
      const exit = offset(corner, outbound, trim);
      if (!canRound(entry, corner, exit)) {
        route.push(corner);
        previous = corner;
        continue;
      }
      const direction = Math.sign(sweep);
      const center = offset(entry, inbound + direction * 90, radius);
      const taxiBend = { center, corner: { x: corner.x, y: corner.y }, entry, exit };
      route.push(entry);
      appendArc(route, center, inbound - direction * 90, sweep, radius, exit, taxiBend);
      previous = exit;
    }
    return route;
  }

  function groundArc(start, waypoint) {
    if (!waypoint.taxiBend) return null;
    const { center } = waypoint.taxiBend;
    const radius = Math.abs(waypoint.turnRadius);
    const side = Math.sign(waypoint.turnRadius);
    const course = normalizedHeading(compassHeading(center, start) + side * 90);
    const sweep = angleDifference(waypoint.heading, course);
    return { center, radius, side, course, sweep, length: radius * Math.abs(sweep) * RADIANS_PER_DEGREE };
  }

  function groundArcPosition(arc, progress) {
    return offset(arc.center, arc.course + arc.sweep * progress - arc.side * 90, arc.radius);
  }

  function joinAirLeg(route, start, target, radius) {
    if (Math.abs(angleDifference(compassHeading(start, target), start.heading)) <= AIR_ROUTE_EPSILON) return start;
    let best;
    for (const direction of [-1, 1]) {
      const center = offset(start, start.heading + direction * 90, radius);
      const gap = distance(center, target);
      if (gap < radius - AIR_ROUTE_EPSILON) continue;

      // Match the circle's forward tangent to the remaining line to the target.
      const radial = start.heading - direction * 90;
      const tangentAngle = Math.acos(clamp(radius / gap, 0, 1)) * 180 / Math.PI;
      const tangentRadial = compassHeading(center, target) - direction * tangentAngle;
      const sweep = airSweep(radial, tangentRadial, direction);
      const length = radius * Math.abs(sweep) * Math.PI / 180 + Math.sqrt(Math.max(0, gap * gap - radius * radius));
      if (!best || length < best.length) best = { center, radial, sweep, length };
    }
    if (!best || Math.abs(best.sweep) <= AIR_ROUTE_EPSILON) return start;
    appendArc(route, best.center, best.radial, best.sweep, radius);
    return route.at(-1);
  }

  function turnOntoAirLeg(route, start, end, heading, radius) {
    let best;
    for (const direction of [-1, 1]) {
      const startCenter = offset(start, start.heading + direction * 90, radius);
      const endCenter = offset(end, heading + direction * 90, radius);
      const length = distance(startCenter, endCenter);
      if (length <= AIR_ROUTE_EPSILON) continue;
      const tangent = compassHeading(startCenter, endCenter);
      const firstSweep = airSweep(start.heading, tangent, direction);
      const lastSweep = airSweep(tangent, heading, direction);
      const distanceAround = radius * (Math.abs(firstSweep) + Math.abs(lastSweep)) * Math.PI / 180;
      const totalLength = length + distanceAround;
      if (!best || totalLength < best.totalLength) {
        best = { startCenter, endCenter, direction, tangent, firstSweep, lastSweep, totalLength };
      }
    }
    const { startCenter, endCenter, direction, tangent, firstSweep, lastSweep } = best;
    const radial = tangent - direction * 90;
    appendArc(route, startCenter, start.heading - direction * 90, firstSweep, radius);
    route.push({ ...offset(endCenter, radial, radius), heading: tangent });
    appendArc(route, endCenter, radial, lastSweep, radius, end);
    return route.at(-1);
  }

  function curvedAirRoute(start, points, radius) {
    const waypoints = [];
    for (const { x, y } of points) {
      const point = { x, y };
      const previous = waypoints.at(-1);
      if (!previous || distance(previous, point) > AIR_ROUTE_EPSILON) waypoints.push(point);
    }
    if (!waypoints.length) return [];

    // A fix at the aircraft's current position still defines the outbound course.
    const atFirstFix = distance(start, waypoints[0]) <= AIR_ROUTE_EPSILON;
    if (atFirstFix && waypoints.length === 1) return [];
    const route = [];
    let position = atFirstFix ? start : joinAirLeg(route, start, waypoints[0], radius);
    for (let index = 0; index < waypoints.length - 1; index++) {
      const corner = waypoints[index];
      const next = waypoints[index + 1];
      const inboundLength = distance(position, corner);
      const inbound = inboundLength > AIR_ROUTE_EPSILON ? compassHeading(position, corner) : position.heading;
      const outbound = compassHeading(corner, next);
      const sweep = angleDifference(outbound, inbound);
      const angle = Math.abs(sweep);

      if (angle <= AIR_ROUTE_EPSILON) {
        if (inboundLength > AIR_ROUTE_EPSILON) route.push({ ...corner, heading: inbound });
        position = { ...corner, heading: outbound };
        continue;
      }
      // A reversal has no ordinary fillet. Join the next fix on its assigned line.
      if (inboundLength <= AIR_ROUTE_EPSILON || angle >= 175) {
        if (inboundLength > AIR_ROUTE_EPSILON) route.push({ ...corner, heading: inbound });
        position = turnOntoAirLeg(route, { ...corner, heading: inbound }, next, outbound, radius);
        continue;
      }

      const cornerRatio = Math.tan(angle * Math.PI / 360);
      // Leave space for the following turn on the shared leg.
      const trim = Math.min(radius * cornerRatio, inboundLength * 0.45, distance(corner, next) * 0.45);
      const fittedRadius = trim / cornerRatio;
      const direction = Math.sign(sweep);
      const entry = offset(corner, inbound + 180, trim);
      const exit = offset(corner, outbound, trim);
      const center = offset(entry, inbound + direction * 90, fittedRadius);
      route.push({ ...entry, heading: inbound });
      appendArc(route, center, inbound - direction * 90, sweep, fittedRadius, exit);
      position = route.at(-1);
    }

    const { x, y } = points.at(-1);
    const final = { x, y };
    if (distance(position, final) > AIR_ROUTE_EPSILON) route.push({ ...final, heading: compassHeading(position, final) });
    else Object.assign(route.at(-1), { x: final.x, y: final.y });
    return route;
  }

  function projectOntoSegment(point, a, b) {
    const x = b.x - a.x;
    const y = b.y - a.y;
    const squareLength = x * x + y * y;
    if (!squareLength) return a;

    const projection = ((point.x - a.x) * x + (point.y - a.y) * y) / squareLength;
    return moveBetween(a, b, clamp(projection, 0, 1));
  }

  function pointToSegment(point, a, b) {
    return distance(point, projectOntoSegment(point, a, b));
  }

  function segmentBounds(a, b, margin = 0) {
    return {
      minX: Math.min(a.x, b.x) - margin, maxX: Math.max(a.x, b.x) + margin,
      minY: Math.min(a.y, b.y) - margin, maxY: Math.max(a.y, b.y) + margin
    };
  }

  function extendBounds(bounds, point) {
    bounds.minX = Math.min(bounds.minX, point.x);
    bounds.maxX = Math.max(bounds.maxX, point.x);
    bounds.minY = Math.min(bounds.minY, point.y);
    bounds.maxY = Math.max(bounds.maxY, point.y);
  }

  function boundsOverlap(a, b, margin = 0) {
    return a.maxX + margin >= b.minX && b.maxX + margin >= a.minX
      && a.maxY + margin >= b.minY && b.maxY + margin >= a.minY;
  }

  const samePoint = (a, b) => a.x === b.x && a.y === b.y;
  const segmentKey = ([a, b]) => [`${a.x},${a.y}`, `${b.x},${b.y}`].sort().join("/");

  function taxiwaySegments(airport) {
    return airport.taxiways.flatMap(({ points }) => points.slice(1).map((point, index) => [points[index], point]));
  }

  function sharesTaxiway(a, b, start, end, tolerance) {
    const length = distance(start, end);
    if (length <= tolerance) return false;
    const dx = (end.x - start.x) / length;
    const dy = (end.y - start.y) / length;
    const across = point => (point.x - start.x) * dy - (point.y - start.y) * dx;
    if (Math.abs(across(a)) > tolerance || Math.abs(across(b)) > tolerance) return false;
    const along = point => (point.x - start.x) * dx + (point.y - start.y) * dy;
    const first = along(a);
    const last = along(b);
    return Math.min(length, Math.max(first, last)) - Math.max(0, Math.min(first, last)) > tolerance;
  }

  function firstAirspaceEntry(path, area) {
    for (let index = 1; index < path.length; index++) {
      const start = path[index - 1];
      const end = path[index];
      if (distance(start, area) <= area.radius) return start.time;
      if (pointToSegment(area, start, end) > area.radius) continue;
      const length = distance(start, end);
      const x = area.x - start.x;
      const y = area.y - start.y;
      const along = (x * (end.x - start.x) + y * (end.y - start.y)) / length;
      const entry = along - Math.sqrt(Math.max(0, area.radius ** 2 - (x ** 2 + y ** 2 - along ** 2)));
      return start.time + (end.time - start.time) * clamp(entry / length, 0, 1);
    }
    return Infinity;
  }

  const INTERSECTION_EPSILON = 1e-9;
  function segmentIntersection(a, b, c, d) {
    const ax = b.x - a.x;
    const ay = b.y - a.y;
    const bx = d.x - c.x;
    const by = d.y - c.y;
    const determinant = ax * by - ay * bx;
    const epsilon = INTERSECTION_EPSILON;
    if (Math.abs(determinant) < epsilon) return null;
    const dx = c.x - a.x;
    const dy = c.y - a.y;
    const alongA = (dx * by - dy * bx) / determinant;
    const alongB = (dx * ay - dy * ax) / determinant;
    if (alongA < -epsilon || alongA > 1 + epsilon || alongB < -epsilon || alongB > 1 + epsilon) return null;
    return moveBetween(a, b, clamp(alongA, 0, 1));
  }

  function segmentsCross(a, b, c, d, buffer = 0) {
    const orientation = (start, end, point) =>
      (end.x - start.x) * (point.y - start.y) - (end.y - start.y) * (point.x - start.x);
    if (orientation(a, b, c) * orientation(a, b, d) < 0
      && orientation(c, d, a) * orientation(c, d, b) < 0) return true;

    return Math.min(
      pointToSegment(a, c, d), pointToSegment(b, c, d),
      pointToSegment(c, a, b), pointToSegment(d, a, b)
    ) <= buffer;
  }

  function closest(items, position) {
    return items.reduce((best, item) =>
      !best || distance(item, position) < distance(best, position) ? item : best, null);
  }

  function runwayLength(runway) {
    return runway.lengthFeet || runway.lengthFt
      || (runway.lengthMeters ? runway.lengthMeters * 3.281 : runway.length);
  }

  function minimumRunway(type, kind) {
    return MINIMUM_RUNWAY_FEET[type] ?? (kind === "ga" ? 1400 : 4000);
  }

  function departureRunwayName(flight) {
    return flight.runway + (flight.departureEntry ? ` at ${flight.departureEntry.taxiway}` : "");
  }

  function runwayFleet(length) {
    return AIRLINES.map(airline => ({ ...airline,
      types: airline.types.filter(type => minimumRunway(type, "commercial") <= length)
    })).filter(airline => airline.types.length);
  }

  function supportsCommercialTraffic(airport, longestRunway) {
    return longestRunway >= 3200 && airport.gates.some(gate => gate.kind === "commercial");
  }

  function pendingEmergency(flight) {
    const status = flight.emergency?.status;
    return status === "active" || status === "expired";
  }

  function directApproach(pattern) {
    const { along, across, finalAlong, width, lead, point } = pattern;
    const final = point(finalAlong, 0);
    if (finalAlong - along >= across) return [final];

    // Join final on a 45-degree intercept without extending the route around the entry sector.
    const intercept = clamp(across, width, width + lead);
    return [point(finalAlong - intercept, intercept), final];
  }

  function baseApproach(pattern) {
    const { along, across, finalAlong, width, lead, point } = pattern;
    const final = point(finalAlong, 0);
    const base = point(finalAlong, width);
    if (across >= width) return [base, final];

    // Move outside the circuit before joining base when already inside it.
    const entryAlong = Math.abs(along - finalAlong) >= lead / 2 ? along : along + lead;
    const outerTrack = width + 2 * lead;
    return [point(entryAlong, outerTrack), point(finalAlong, outerTrack), base, final];
  }

  function downwindApproach(pattern, aircraftHeading) {
    const { along, across, heading, midpoint, finalAlong, width, lead, point } = pattern;
    const base = point(finalAlong, width);
    const final = point(finalAlong, 0);
    const onDownwind = Math.abs(angleDifference(aircraftHeading, heading + 180)) <= 45
      && Math.abs(across - width) < lead / 4 && along > finalAlong + lead;
    if (onDownwind) {
      const joinAlong = Math.min(midpoint, along - Math.abs(across - width));
      return [point(joinAlong, width), base, final];
    }

    const join = point(midpoint, width);
    const entryAlong = midpoint + lead;
    const entryAcross = width + lead;
    const entry = point(entryAlong, entryAcross);
    const circuit = [entry, join, base, final];
    if (along >= entryAlong && across >= entryAcross) return circuit;

    const outerTrack = Math.max(entryAcross + lead, across + lead);
    if (along >= entryAlong + 2 * lead) {
      return [point(along, outerTrack), point(entryAlong + lead, outerTrack), ...circuit];
    }

    // Arrivals on the approach side reposition outside the downwind leg.
    const turnAlong = Math.max(entryAlong + lead, along + lead);
    return [
      point(along, outerTrack),
      point(turnAlong, outerTrack),
      point(turnAlong, entryAcross),
      ...circuit
    ];
  }

  function holdingRacetrack(pattern) {
    const { along, across, finalAlong, width, lead, point } = pattern;
    const fixAlong = finalAlong - 2 * lead;
    const farAlong = fixAlong - 2 * lead;
    const inboundTrack = width + 1.5 * lead;
    const radius = 0.6 * lead;
    const arc = (centerAlong, startAngle) => {
      const points = [];
      for (let step = 1; step <= 6; step++) {
        const angle = startAngle + step * Math.PI / 6;
        points.push(point(centerAlong + radius * Math.cos(angle), inboundTrack + radius * (1 + Math.sin(angle))));
      }
      return points;
    };
    const circuit = [
      point(fixAlong, inboundTrack),
      ...arc(fixAlong, -Math.PI / 2),
      point(farAlong, inboundTrack + 2 * radius),
      ...arc(farAlong, Math.PI / 2)
    ];

    const leadInAlong = farAlong - 2 * lead;
    const innerTrack = inboundTrack - lead;
    const outside = across >= inboundTrack + radius;
    let entryTrack = outside ? inboundTrack + 2 * radius + lead : innerTrack;
    if (Math.abs(across - entryTrack) < lead / 4) entryTrack += outside ? lead / 2 : -lead / 2;
    const entry = along <= leadInAlong
      ? [point(leadInAlong, inboundTrack)]
      : [point(along, entryTrack), point(Math.min(leadInAlong, along - lead), entryTrack),
        point(Math.min(leadInAlong, along - lead), inboundTrack)];
    return { circuit, route: [...entry, ...circuit] };
  }

  class AirstrySimulation {
    static snowClosureThreshold = RUNWAY_SNOW_CLOSURE;
    static visibilityMinimums = VISIBILITY_MINIMUMS;

    static telephonyForCallsign(callsign) {
      const prefix = /^([A-Z]{3})\d+[A-Z]*$/i.exec(callsign)?.[1];
      return TELEPHONY_BY_PREFIX.get(prefix?.toUpperCase());
    }

    static eligibleAirlinesFor(airport) {
      const longestRunway = Math.max(0, ...airport.runways.filter(runway => runway.ends.length === 2)
        .map(runway => runwayLength(runway) || 5000));
      return supportsCommercialTraffic(airport, longestRunway)
        ? runwayFleet(longestRunway) : [];
    }

    static checkpointAirport(checkpoint, icao) {
      const state = checkpoint?.state;
      const airport = state?.airport;
      if (checkpoint?.version !== SHIFT_CHECKPOINT_VERSION || !airport || airport.icao !== icao
        || !Number.isFinite(state.elapsed) || state.elapsed < 0 || !state.weather || !state.stats
        || !Array.isArray(state.flights) || !Array.isArray(state.passingTraffic) || !Array.isArray(state.log)
        || !Array.isArray(state.collisions) || !Array.isArray(state.collisionWarnings)
        || !Array.isArray(airport.runways) || !Array.isArray(airport.gates) || !Array.isArray(airport.taxiways)
        || !airport.runways.some(runway => runway.ends?.length === 2)
        || !["minX", "minY", "maxX", "maxY"].every(key => Number.isFinite(airport.bounds?.[key]))) return null;
      return airport;
    }

    constructor(airport, options = {}) {
      this.progression = options.progression;
      this.random = options.random || Math.random;
      this.initialArrivals = options.initialArrivals === true;
      this.#configureAirport(airport);
      this.activeIncursions = new Set();
      this.departureWakes = new Map();
      this.collisionReplaySamples = [];
      this.collisionReplays = new Map();
      this.nextReplaySample = 0;
      this.nextFlightId = 1;
      this.nextArrivalSequence = 1;
      this.lastArrivalRunway = null;
      this.nextPassingFlightId = 1;
      this.passingTrafficDue = Infinity;
      this.militaryExerciseDue = Infinity;
      this.trafficProgress = 0;
      this.firstArrivalDue = null;
      this.lastIncidentAt = -Infinity;
      this.arrivalEmergencyCheckAt = AIRBORNE_EMERGENCY_GRACE + 15;
      this.airportIncidentDue = Infinity;
      const weatherMode = options.weatherMode === "manual" ? "manual" : "random";
      this.weatherDue = weatherMode === "random" ? this.range(...WEATHER_INTERVAL) : Infinity;
      this.state = {
        airport,
        flights: [],
        passingTraffic: [],
        ambientTraffic: "off",
        militaryExercise: null,
        weather: options.weather ? this.normalizeWeather(options.weather) : this.makeWeather(),
        weatherMode,
        activeRunways: { arrival: [], departure: [] },
        paused: Boolean(options.paused),
        collisionMode: "realistic",
        gameOver: false,
        collisionWarnings: [],
        collisions: [],
        speed: 1,
        difficulty: 35,
        touchAndGoEnabled: options.touchAndGoEnabled !== false,
        incidentRate: "low",
        airportIncidentRate: "off",
        airportIncident: null,
        runwayStopBars: this.buildRunwayStopBars(),
        runwaySnow: Object.fromEntries(this.runwaySurfaces.map(({ threshold }) => [threshold.id, 0])),
        snowPlow: null,
        runwayDebris: {},
        runwayMaintenance: {},
        elapsed: 0,
        stats: { handled: 0, arrivals: 0, departures: 0, goArounds: 0, peak: 0, collisions: 0, incursions: 0, rating: 3 },
        log: []
      };

      this.setDifficulty(options.difficulty ?? 35);
      this.setSpeed(options.speed ?? 1);
      this.setCollisionMode(options.collisionMode);
      this.setIncidentRate(options.incidentRate);
      if (this.progression) {
        const eligibleAirlines = this.commercialTraffic ? this.airlines : [];
        if (options.transferProfile) this.progression.transferTo(airport, eligibleAirlines);
        else this.progression.openAirport(airport, eligibleAirlines);
      }
      if (AirstrySimulation.checkpointAirport(options.checkpoint, airport.icao)) {
        this.#restoreCheckpoint(options.checkpoint);
        return;
      }
      const arrival = this.runwaySelection(options.activeRunways?.arrival);
      const departure = this.runwaySelection(options.activeRunways?.departure, this.customDepartureEnds);
      const suggested = arrival && departure ? null : this.suggestedRunways();
      this.state.activeRunways = { arrival: arrival ?? [suggested.arrival], departure: departure ?? [suggested.departure] };
      const active = this.state.activeRunways;
      this.log(null, `Runways ${active.arrival.join(", ")} arrival / ${active.departure.join(", ")} departure in use.`, "system");
      if (options.seedTraffic !== false) {
        if (this.initialArrivals) {
          if (this.commercialTraffic) {
            this.spawn("departure", "commercial");
            this.spawn("arrival", "commercial");
          }
          this.spawn("departure", "ga");
          this.spawn("arrival", "ga");
        } else {
          this.firstArrivalDue = this.range(...FIRST_ARRIVAL_DELAY);
          this.#seedOpeningDepartures();
        }
      }
      this.setAirportIncidentRate(options.airportIncidentRate ?? (this.initialArrivals ? "off" : "low"));
      this.setAmbientTraffic(options.ambientTraffic ?? "normal");
      if (this.progression && !this.initialArrivals) this.militaryExerciseDue = this.range(...FIRST_MILITARY_EXERCISE);
      if (!this.initialArrivals) {
        const savedRunways = this.progression?.airportState?.(airport.icao)?.runways ?? {};
        for (const { key, ends, maintenanceTarget } of Object.values(savedRunways)) {
          if (Number.isInteger(maintenanceTarget)) this.#dispatchRunwayMaintenance(ends[0], key, maintenanceTarget);
        }
      }
    }

    getState() {
      return this.state;
    }

    createCheckpoint() {
      const { runwayStopBars, ...state } = this.state;
      return {
        version: SHIFT_CHECKPOINT_VERSION, state,
        counters: Object.fromEntries(SHIFT_COUNTERS.map(key => [key, this[key]])),
        deadlines: Object.fromEntries(SHIFT_DEADLINES.map(key => [key, Number.isFinite(this[key]) ? this[key] : null])),
        firstArrivalDue: this.firstArrivalDue, lastArrivalRunway: this.lastArrivalRunway,
        lastIncidentAt: Number.isFinite(this.lastIncidentAt) ? this.lastIncidentAt : null,
        activeIncursions: [...this.activeIncursions].map(surface => surface.threshold.id),
        departureWakes: [...this.departureWakes].map(([id, wakes]) => [id,
          wakes.filter(wake => state.elapsed - wake.time < LONGEST_WAKE_WINDOW)]).filter(([, wakes]) => wakes.length)
      };
    }

    #restoreCheckpoint(checkpoint) {
      const { state, counters, deadlines, firstArrivalDue, lastArrivalRunway, lastIncidentAt,
        activeIncursions, departureWakes } = structuredClone(checkpoint);
      const arrival = this.runwaySelection(state.activeRunways?.arrival);
      const departure = this.runwaySelection(state.activeRunways?.departure, this.customDepartureEnds);
      const suggested = arrival && departure ? null : this.suggestedRunways();
      this.state = { ...this.state, ...state, airport: this.airport,
        activeRunways: { arrival: arrival ?? [suggested.arrival], departure: departure ?? [suggested.departure] } };
      for (const key of SHIFT_COUNTERS) if (Number.isFinite(counters?.[key])) this[key] = counters[key];
      for (const key of SHIFT_DEADLINES) this[key] = deadlines?.[key] ?? Infinity;
      this.firstArrivalDue = Number.isFinite(firstArrivalDue) ? firstArrivalDue : null;
      this.lastArrivalRunway = this.ends.has(lastArrivalRunway) ? lastArrivalRunway : null;
      this.lastIncidentAt = lastIncidentAt ?? -Infinity;
      this.activeIncursions = new Set(this.runwaySurfaces.filter(({ threshold }) => activeIncursions?.includes(threshold.id)));
      this.departureWakes = new Map(departureWakes ?? []);
      // Older shifts could retain five stars after a collision.
      this.adjustTowerSafety(0);
      for (const flight of this.state.flights) {
        this.#restoreRouteReferences(flight);
        // Older shifts only saved the taxi path, without crossing instructions.
        if (flight.runwayHold === undefined) this.planRunwayHold(flight);
      }
      this.updateRunwayStopBars();
    }

    #restoreRouteReferences(flight) {
      // JSON preserves waypoint coordinates. Restore the identities used to group
      // samples of a taxi arc and to detect the threshold and touchdown events.
      const bends = new Map();
      for (const waypoint of flight.route) {
        const bend = waypoint.taxiBend;
        if (!bend) continue;
        const key = JSON.stringify([bend.entry, bend.corner, bend.exit]);
        if (bends.has(key)) waypoint.taxiBend = bends.get(key);
        else bends.set(key, bend);
      }
      if (flight.status !== "landing") return;
      const threshold = this.ends.get(flight.runway)?.landingThreshold;
      flight.route = flight.route.map(point => {
        if (threshold && samePoint(point, threshold)) return threshold;
        if (flight.touchdown && samePoint(point, flight.touchdown)) return flight.touchdown;
        return point;
      });
    }

    #configureAirport(airport) {
      this.airport = airport;
      const { minX, minY, maxX, maxY } = airport.bounds;
      this.units = Math.max(maxX - minX, maxY - minY, 1) / 1000;
      this.sectorCenter = { x: (minX + maxX) / 2, y: (minY + maxY) / 2 };
      this.ends = new Map();
      this.runways = airport.runways.filter(runway => runway.ends.length === 2);
      for (const runway of this.runways) {
        for (const [index, end] of runway.ends.entries()) {
          const opposite = runway.ends[1 - index];
          // Taxi, takeoff and runway occupancy use all the pavement. Arrivals
          // may cross a displaced threshold further down the same centreline.
          // Older shifts retain their original layout, including any transposed source headings.
          const heading = root.AirstryAirports?.runwayHeading?.(end, opposite) ?? end.heading ?? compassHeading(end, opposite);
          this.ends.set(end.id, { id: end.id, threshold: end, landingThreshold: end.landingThreshold ?? end, opposite, runway, heading });
        }
      }
      if (!this.ends.size) throw new Error("This airport has no usable runways.");
      const departureEnds = airport.custom ? airport.customDepartureEnds?.filter(id => this.ends.has(id)) : null;
      this.customDepartureEnds = departureEnds?.length ? new Set(departureEnds) : null;
      this.runwaySurfaces = this.runways.flatMap(runway => {
        const [threshold, opposite] = runway.ends;
        const length = distance(threshold, opposite);
        if (!length) return [];
        return [{ threshold, length,
          axisX: (opposite.x - threshold.x) / length,
          axisY: (opposite.y - threshold.y) / length,
          halfWidth: (runway.widthWorld || 9 * this.units) / 2,
          name: `${threshold.id}/${opposite.id}` }];
      });
      this.longestRunway = Math.max(...this.runways.map(runway => runwayLength(runway) || 5000));
      this.commercialTraffic = supportsCommercialTraffic(airport, this.longestRunway);
      this.gaTypes = GA_TYPES.filter(type => minimumRunway(type, "ga") <= this.longestRunway);
      if (!this.gaTypes.length) this.gaTypes = ["C172"];
      this.airlines = runwayFleet(this.longestRunway);
      const europeanAirspace = /^(?:[EL]|BI)/.test(airport.icao);
      this.passingAirlines = europeanAirspace ? EUROPEAN_PASSING_AIRLINES : WORLD_AIRLINES;
      this.previewAirlines = europeanAirspace
        ? [...this.airlines, ...this.airlines.filter(({ prefix }) => EUROPEAN_PREFIXES.has(prefix))]
        : this.airlines.filter(({ prefix }) => !EUROPEAN_PREFIXES.has(prefix));
      this.graph = AirstrySimulation.buildTaxiGraph(airport.taxiways, this.units);
      this.taxiSegments = this.graph.flatMap(first => [...first.links]
        .filter(([second]) => first.id < second.id)
        .map(([second, edge]) => ({ first, second, taxiway: edge.taxiway, stand: edge.stand,
          bounds: segmentBounds(first, second, 1e-6 * this.units) })));
      this.taxiSegmentsByName = new Map();
      for (const segment of this.taxiSegments) {
        if (!this.taxiSegmentsByName.has(segment.taxiway)) this.taxiSegmentsByName.set(segment.taxiway, []);
        this.taxiSegmentsByName.get(segment.taxiway).push(segment);
      }
      this.runwayTaxiCache = new WeakMap();
      this.taxiAccessCache = new WeakMap();
      this.runwayTaxiApproaches = new Map();
      this.maintenanceRoutes = new Map();
    }

    #matchingRunways(airport) {
      return this.runways.filter(runway => airport.runways.some(candidate => candidate.widthWorld === runway.widthWorld
        && candidate.pieceId === runway.pieceId
        && runway.ends.every((end, index) => end.id === candidate.ends[index]?.id && samePoint(end, candidate.ends[index]))));
    }

    airportLayoutIssue(airport) {
      const state = this.state;
      const keptRunways = new Set(this.#matchingRunways(airport));
      const liveFlights = state.flights.filter(flight => !TERMINAL_STATUSES.has(flight.status));
      for (const runway of this.runways) {
        if (keptRunways.has(runway)) continue;
        const key = runway.ends[0].id;
        const surface = this.runwaySurface(key);
        const assigned = liveFlights.some(flight => runway.ends.some(end => end.id === flight.runway) || flight.goAroundRunway === key);
        const serviced = state.runwayMaintenance[key] || state.runwayDebris[key]
          || state.snowPlow?.runway === key || state.snowPlow?.queue?.includes(key);
        if (assigned || serviced || (surface && this.runwayOccupiedForService(surface))) {
          return `Runway ${runway.ends.map(end => end.id).join(" / ")} is in use. Wait until it clears before removing it.`;
        }
      }

      const groundFlights = liveFlights.filter(flight => flight.altitude === 0);
      for (const flight of groundFlights) {
        const status = flight.taxiHeldFrom ?? flight.status;
        if (!flight.gate || !STAND_STATUSES.has(status)) continue;
        const stand = this.airport.gates.find(gate => gate.id === flight.gate);
        if (stand && !airport.gates.some(gate => samePoint(stand, gate))) return `Stand ${stand.id} is assigned to ${flight.callsign}.`;
      }

      const nextSegments = taxiwaySegments(airport);
      const nextKeys = new Set(nextSegments.map(segmentKey));
      const retired = taxiwaySegments(this.airport).filter(segment => !nextKeys.has(segmentKey(segment)));
      if (!retired.length) return "";

      const paths = groundFlights.flatMap(flight => {
        const route = [flight, ...flight.route];
        const paths = [route];
        const bends = new Set(flight.route.map(point => point.taxiBend).filter(Boolean));
        for (const { entry, corner, exit } of bends) paths.push([entry, corner, exit]);
        if (flight.runwayQueueRoute?.length) paths.push([route.at(-1), ...flight.runwayQueueRoute]);
        if (flight.departureEntry) {
          const entry = this.runwayIntersections.get(flight.runway)?.get(flight.departureEntry.entryId);
          if (entry) paths.push([entry.anchor, entry.taxiwayPoint]);
        }
        if ((flight.status === "lined-up" || flight.status === "takeoff-rejected") && flight.vacateRoute) {
          paths.push([flight, ...flight.vacateRoute]);
        }
        if (this.isLiningUp(flight) && flight.takeoffLineup) paths.push(flight.takeoffLineup);
        if (flight.response?.phase === "stopped") {
          paths.push([flight, ...flight.response.exit]);
          for (const vehicle of flight.response.vehicles) paths.push([vehicle, ...vehicle.route]);
        }
        return paths;
      });
      for (const job of Object.values(state.runwayMaintenance)) paths.push(...Object.values(job.route));
      for (const job of Object.values(state.runwayDebris)) if (job.vehicle) paths.push(job.inbound, job.outbound);
      if (state.snowPlow?.route) paths.push(state.snowPlow.route);
      if (state.airportIncident?.vehicle) paths.push([state.airportIncident.vehicle]);
      const tolerance = 0.00001 * this.units;
      const usesRetiredPavement = paths.some(path => path.some((point, index) => {
        if (index && retired.some(([start, end]) => sharesTaxiway(path[index - 1], point, start, end, tolerance))) return true;
        return retired.some(([start, end]) => pointToSegment(point, start, end) <= tolerance)
          && !nextSegments.some(([start, end]) => pointToSegment(point, start, end) <= tolerance);
      }));
      return usesRetiredPavement ? "A flight or service vehicle still uses this taxiway. Wait until it clears before removing it." : "";
    }

    applyAirportLayout(airport) {
      const state = this.state;
      if (JSON.stringify(state.airport) === JSON.stringify(airport)) return { changed: false };
      const issue = this.airportLayoutIssue(airport);
      if (issue) return { changed: false, issue };
      const keptRunways = this.#matchingRunways(airport);
      const keptEnds = new Set(keptRunways.flatMap(runway => runway.ends.map(end => end.id)));
      const activeIncursions = new Set([...this.activeIncursions].map(surface => surface.threshold.id));
      const gateIds = new Map(this.airport.gates.map(gate => [gate.id, airport.gates.find(candidate => samePoint(gate, candidate))?.id]));
      for (const flight of state.flights) if (flight.gate) flight.gate = gateIds.get(flight.gate) ?? null;
      this.#configureAirport(airport);
      state.airport = airport;
      this.progression?.openAirport(airport, this.commercialTraffic ? this.airlines : []);
      this.activeIncursions = new Set(this.runwaySurfaces.filter(surface => keptEnds.has(surface.threshold.id)
        && activeIncursions.has(surface.threshold.id)));
      this.departureWakes = new Map([...this.departureWakes].filter(([end]) => keptEnds.has(end)));
      state.runwaySnow = Object.fromEntries(this.runwaySurfaces.map(({ threshold: { id } }) => [id,
        keptEnds.has(id) ? (state.runwaySnow[id] ?? 0) : 0]));
      const arrival = state.activeRunways.arrival.filter(id => keptEnds.has(id));
      const departure = state.activeRunways.departure.filter(id => keptEnds.has(id)
        && (!this.customDepartureEnds || this.customDepartureEnds.has(id)));
      const suggested = this.suggestedRunways();
      this.setRunways(arrival.length ? arrival : [suggested.arrival], departure.length ? departure : [suggested.departure]);
      state.runwayStopBars = this.buildRunwayStopBars();
      for (const flight of state.flights) {
        if (flight.crossingClearances) flight.crossingClearances = flight.crossingClearances.filter(({ key }) => keptEnds.has(key));
        this.planRunwayHold(flight);
      }
      this.updateRunwayStopBars();
      this.updateCollisionWarnings();
      this.log(null, "Updated airport layout. Tower operations resumed.", "system");
      return { changed: true };
    }

    getCollisionReplay(id = this.state.collisions.at(-1)?.id) {
      const replay = this.collisionReplays.get(id);
      return replay ? structuredClone(replay) : null;
    }

    loadDevScenario(code) {
      const state = this.state;
      if (this.initialArrivals || state.gameOver) return { error: "Test scenarios require an active tower session." };
      if (!["dev1", "dev2", "dev3", "dev4"].includes(code)) return { error: "Unknown test scenario." };

      const trainer = { kind: "ga", type: "C172", instrumentRated: true };
      const arrivals = state.activeRunways.arrival.map(id => this.ends.get(id));
      const departures = state.activeRunways.departure.map(id => this.ends.get(id))
        .filter(end => this.runwayFitsAircraft(trainer, end));
      const preferred = departures.find(end => !this.clearanceReason(trainer, end, "takeoff"));
      const departure = preferred ?? departures.find(end => this.runwayAvailable(end.id));
      let queue;
      if (code === "dev2" && !arrivals.some(end => this.runwayFitsAircraft(trainer, end, "land"))) {
        return { error: "Heavy traffic needs an active arrival runway long enough for a trainer." };
      }
      if (code === "dev3" && !departure) return { error: "Line-up needs an open departure runway long enough for a trainer." };
      if (code === "dev4") {
        const candidates = preferred ? [preferred, ...departures.filter(end => end !== preferred)] : departures;
        for (const end of candidates) {
          const slots = this.#devQueueSlots(end);
          if (slots.length >= 2) {
            queue = { end, slots };
            break;
          }
        }
        if (!queue) return { error: "The active departure runways need a connected taxiway with room for a queue." };
      }

      state.flights = [];
      this.activeIncursions.clear();
      this.departureWakes.clear();
      this.lastArrivalRunway = null;
      this.trafficProgress = 0;
      this.firstArrivalDue = state.elapsed + 20;
      this.arrivalEmergencyCheckAt = state.elapsed + AIRBORNE_EMERGENCY_GRACE;

      let message;
      if (code === "dev1") {
        for (const heading of [90, 270]) {
          const position = offset(this.sectorCenter, heading + 180, 70 * this.units);
          const flight = this.#devTrainer("arrival", position, heading, arrivals[0]);
          this.continueStraight(flight, "vector");
          this.scheduleArrival(flight, arrivals[0]);
          this.log(flight, `Maintaining heading ${heading === 90 ? "090" : "270"} at 2,600 feet.`, "request");
        }
        message = "Head-on traffic set up. Resume to watch the conflict or vector an aircraft away.";
      } else if (code === "dev2") {
        const options = { allowTraining: false, devTraffic: true };
        for (let i = 0; i < 4; i++) this.spawn("departure", i % 2 ? "ga" : "commercial", options);
        for (let i = state.flights.length; i < 12; i++) this.spawn("arrival", i % 2 ? "ga" : "commercial", options);
        const parked = state.flights.filter(flight => flight.direction === "departure").length;
        message = `Heavy traffic staged. ${parked} at stands, ${state.flights.length - parked} inbound.`;
      } else if (code === "dev3") {
        const position = moveBetween(departure.threshold, departure.opposite, 0.03);
        const flight = this.#devTrainer("departure", position, departure.heading, departure);
        this.transition(flight, "lined-up");
        flight.vacateRoute = this.stoppedRunwayExitRoute(flight, departure);
        this.log(flight, `Lined up on runway ${departure.id}. Ready for takeoff.`, "request");
        message = `${flight.callsign} is lined up on runway ${departure.id}.`;
      } else {
        const { end, slots } = queue;
        for (const { point, forward } of slots) {
          const flight = this.#devTrainer("departure", point, end.heading, end);
          this.transition(flight, "holding-short", forward);
          flight.heading = compassHeading(flight, flight.route[0] ?? end.threshold);
          this.log(flight, `In the departure queue for runway ${end.id}.`, "request");
        }
        message = `${slots.length} aircraft in the departure queue for runway ${end.id}.`;
      }

      state.stats.peak = Math.max(state.stats.peak, state.flights.length);
      this.updateCollisionWarnings();
      this.updateRunwayStopBars();
      this.log(null, `Test scenario ${code} loaded.`, "system");
      this.collisionReplaySamples.length = 0;
      this.nextReplaySample = state.elapsed;
      this.sampleCollisionReplay();
      return { message, flightId: state.flights[0]?.id };
    }

    #devTrainer(direction, position, heading, end) {
      const flightNumber = this.nextFlightId++;
      const callsign = this.callsignFor("ga", null, flightNumber);
      const flight = this.#newFlight({ flightNumber, callsign, direction, position, approach: end,
        kind: "ga", type: "C172", instrumentRated: true });
      flight.heading = heading;
      this.state.flights.push(flight);
      return flight;
    }

    #devQueueSlots(end) {
      const spacing = 14 * this.units;
      const epsilon = 1e-6 * this.units;
      const runway = this.runwaySurfaceKey(end.id);
      const approaches = [...this.getRunwayTaxiApproaches(end)];
      for (const bar of this.state.runwayStopBars) {
        if (bar.runway !== runway) continue;
        const { segment, point: anchor } = this.taxiAttachment(bar) ?? {};
        if (!segment) continue;
        for (const exit of [segment.first, segment.second]) {
          if (this.taxiConnectorIsClear(anchor, exit)) approaches.push({ anchor, exit });
        }
      }
      let best = [];
      for (const { anchor, exit } of approaches) {
        const lineup = this.takeoffLineupRoute({ ...anchor, status: "holding-short" }, end);
        if (!lineup) continue;
        const lineupLegs = lineup.map((to, i) => [lineup[i - 1] ?? anchor, to]);
        const clearOfLineup = (from, to) => {
          const trim = (point, other) => distance(point, anchor) < epsilon
            ? moveBetween(point, other, Math.min(1, 4 * epsilon / distance(point, other))) : point;
          const start = trim(from, to);
          const finish = trim(to, from);
          return lineupLegs.every(([a, b]) => !segmentsCross(start, finish, a, b, epsilon));
        };
        // The lead and queue share the hold point, with separate paths on either side of it.
        if (distance(anchor, exit) >= epsilon && !clearOfLineup(anchor, exit)) continue;
        const search = this.searchTaxiGraph(exit, (from, to) => this.taxiConnectorIsClear(from, to) && clearOfLineup(from, to));
        let tail = exit;
        for (const [node, cost] of search.costs) {
          if (cost > search.costs.get(tail)) tail = node;
        }
        const path = [anchor, ...this.taxiPathTo(tail, search).map(({ x, y }) => ({ x, y }))];
        const slots = [{ point: anchor, forward: [] }];
        let remaining = spacing;
        for (let i = 1; i < path.length; i++) {
          const start = path[i - 1];
          const endPoint = path[i];
          const length = distance(start, endPoint);
          for (; remaining <= length; remaining += spacing) {
            const point = moveBetween(start, endPoint, remaining / length);
            if (slots.some(slot => distance(slot.point, point) < spacing - epsilon)) continue;
            slots.push({ point, forward: path.slice(0, i).reverse() });
            if (slots.length === 4) return slots;
          }
          remaining -= length;
        }
        if (slots.length > best.length) best = slots;
      }
      return best;
    }

    serviceLevel(service) {
      const level = this.airport.custom ? this.airport.services?.[service] : 0;
      return Number.isFinite(level) ? clamp(Math.floor(level), 0, 3) : 0;
    }

    setDifficulty(value) {
      if (Number.isFinite(Number(value))) this.state.difficulty = clamp(Math.round(Number(value)), 0, 100);
    }

    setTouchAndGoEnabled(enabled) {
      this.state.touchAndGoEnabled = Boolean(enabled);
    }

    setIncidentRate(rate) {
      if (!Object.hasOwn(INCIDENT_RATES, rate)) return false;
      this.state.incidentRate = rate;
      return true;
    }

    setAmbientTraffic(level) {
      if (!Object.hasOwn(AMBIENT_TRAFFIC_LEVELS, level)) return false;
      if (this.state.ambientTraffic === level) return true;
      this.state.ambientTraffic = level;
      if (level === "off") this.state.passingTraffic = this.state.passingTraffic.filter(flight => flight.fromHandoff);
      this.passingTrafficDue = this.progression && !this.initialArrivals && level !== "off" ? this.state.elapsed + 5 : Infinity;
      return true;
    }

    setAirportIncidentRate(rate) {
      if (!Object.hasOwn(AIRPORT_INCIDENT_INTERVALS, rate)) return false;
      if (this.state.airportIncidentRate === rate) return true;
      this.state.airportIncidentRate = rate;
      if (rate === "off" && !this.state.airportIncident?.forced) this.endAirportIncident();
      if (!this.state.airportIncident) this.scheduleAirportIncident();
      return true;
    }

    scheduleAirportIncident() {
      const interval = AIRPORT_INCIDENT_INTERVALS[this.state.airportIncidentRate];
      this.airportIncidentDue = interval && !this.initialArrivals
        ? this.state.elapsed + this.range(...interval) : Infinity;
    }

    endAirportIncident() {
      if (!this.state.airportIncident) return;
      this.state.airportIncident = null;
      this.log(null, "Airport movement hold lifted. Normal operations resume.", "system");
    }

    tickAirportIncident() {
      const state = this.state;
      if (state.airportIncident) {
        if (state.elapsed >= state.airportIncident.endsAt) {
          this.endAirportIncident();
          this.scheduleAirportIncident();
        }
        return;
      }
      if (this.initialArrivals || state.airportIncidentRate === "off" || state.elapsed < this.airportIncidentDue) return;
      this.#startAirportIncident(false);
      if (!state.airportIncident) this.scheduleAirportIncident();
    }

    spawnAirportIncident() {
      const incident = this.#startAirportIncident(true);
      if (incident) this.updateRunwayStopBars();
      return incident;
    }

    #startAirportIncident(forced) {
      const state = this.state;
      if (state.gameOver || this.initialArrivals) return null;
      const active = new Set([...state.activeRunways.arrival, ...state.activeRunways.departure].map(end => this.runwaySurfaceKey(end)));
      const debrisRunways = this.runwaySurfaces.filter(({ threshold }) => active.has(threshold.id) && this.runwayAvailable(threshold.id));
      const incidents = debrisRunways.length ? AIRPORT_INCIDENTS : AIRPORT_INCIDENTS.filter(incident => incident.id !== "debris");
      let selected = this.choose(incidents);
      const vehicle = selected.id === "disabled-vehicle" ? this.disabledVehicleLocation() : undefined;
      if (selected.id === "disabled-vehicle" && !vehicle) {
        if (!forced) return null;
        selected = this.choose(incidents.filter(incident => incident.id !== "disabled-vehicle"));
      }
      const { id, title, duration } = selected;
      if (id === "debris") {
        const runway = this.choose(debrisRunways);
        return this.spotRunwayDebris(runway.threshold.id) ? { id, title: `Debris on runway ${runway.name}` } : null;
      }
      const police = id === "drone" || id === "wildlife" ? this.serviceLevel("police") : 0;
      const seconds = Math.round(this.range(...duration) * (police ? 0.95 - 0.15 * police : 1));
      const ongoing = state.airportIncident;
      const endsAt = Math.max(state.elapsed, ongoing?.endsAt ?? 0) + seconds;
      const site = vehicle ? { x: vehicle.x, y: vehicle.y, locationLabel: vehicle.location }
        : this.#airborneIncidentLocation(id);
      const incident = { id, title, endsAt, ...site, ...(vehicle && { vehicle }), ...(forced && { forced }) };
      // Extend the active movement hold without removing a disabled vehicle awaiting recovery.
      if (ongoing?.vehicle && !vehicle) Object.assign(ongoing, { endsAt, forced });
      else state.airportIncident = incident;
      const location = site ? ` ${site.locationLabel}.` : "";
      const response = vehicle ? " Recovery crew responding." : "";
      const remaining = ongoing ? Math.ceil(endsAt - state.elapsed) : seconds;
      this.log(null, `${title}.${location}${response} Hold all ground movements, takeoffs and landings for ${remaining} seconds.`, "warning");
      return incident;
    }

    #airborneIncidentLocation(id) {
      if (id !== "birds" && id !== "drone") return undefined;
      const { arrival, departure } = this.state.activeRunways;
      const active = id === "birds" ? arrival : [...new Set([...arrival, ...departure])];
      const end = this.choose(active.map(runway => this.ends.get(runway))) ?? this.choose([...this.ends.values()]);
      const course = compassHeading(end.threshold, end.opposite);
      const drone = id === "drone";
      const distanceToThreshold = this.range(24, drone ? 55 : 65) * this.units;
      const approach = offset(end.threshold, course + 180, distanceToThreshold);
      const side = this.random() < 0.5 ? -1 : 1;
      const distanceFromCenterline = (drone ? this.range(45, 90) : this.range(4, 15)) * this.units;
      const point = offset(approach, course + side * 90, distanceFromCenterline);
      const sector = AMBIENT_SECTORS[Math.round(compassHeading(end.threshold, point) / 45) % AMBIENT_SECTORS.length];
      const locationLabel = drone ? `${sector} of runway ${end.id}` : `Approach to runway ${end.id}`;
      return { ...point, locationLabel };
    }

    disabledVehicleLocation() {
      const traffic = this.state.flights.filter(flight => flight.altitude <= altitudeRadius(flight)
        && flight.status !== "handed-off");
      const isUnoccupied = point => traffic.every(flight =>
        distance(point, flight) > this.aircraftRadius(flight.kind) + 4 * this.units);
      const clearOfRunways = point => this.taxiConnectorIsClear(point, point);
      const namedTaxiways = new Set((this.airport.taxiways || []).filter(taxiway => !taxiway.stand).map(taxiway => taxiway.id));
      const taxiwaySites = this.taxiSegments.flatMap(({ first, second, taxiway }) => {
        if (!taxiway || !namedTaxiways.has(taxiway)) return [];
        const point = [0.5, 0.3, 0.7].map(fraction => moveBetween(first, second, fraction))
          .find(candidate => isUnoccupied(candidate) && clearOfRunways(candidate));
        return point ? [{ ...point, heading: compassHeading(first, second), location: `Taxiway ${taxiway}` }] : [];
      });
      if (taxiwaySites.length) return this.choose(taxiwaySites);

      const apronSites = this.airport.gates.flatMap(gate => {
        const point = gate.taxiwayEntry ?? gate;
        return clearOfRunways(point) && isUnoccupied(point)
          ? [{ x: point.x, y: point.y, heading: gate.heading ?? 0, location: `Apron near stand ${gate.id}` }] : [];
      });
      if (apronSites.length) return this.choose(apronSites);

      const runwaySites = this.runways.flatMap(({ ends: [first, second] }) => {
        const point = moveBetween(first, second, 0.5);
        return isUnoccupied(point)
          ? [{ ...point, heading: compassHeading(first, second), location: `Runway ${first.id}/${second.id}` }] : [];
      });
      return this.choose(runwaySites);
    }

    airportMovementHoldReason() {
      const incident = this.state.airportIncident;
      return incident ? `${incident.title}. Airport movements temporarily suspended.` : "";
    }

    airportMovementHeld(flight) {
      return this.state.airportIncident && (AIRPORT_HOLD_STATUSES.has(flight.status)
        || (flight.status === "landing" && flight.leg >= 3));
    }

    setPaused(paused) {
      this.state.paused = this.state.gameOver || Boolean(paused);
    }

    setCollisionMode(mode) {
      if (COLLISION_MODES.has(mode)) this.state.collisionMode = mode;
    }

    setSpeed(speed) {
      if (!Number.isFinite(Number(speed))) return;
      this.state.speed = clamp(Number(speed), 0.25, 8);
      this.nextCollisionWarningAt = 0;
    }

    range(min, max) {
      return min + this.random() * (max - min);
    }

    choose(items) {
      return items[Math.min(items.length - 1, Math.floor(this.random() * items.length))];
    }

    weatherHeading(randomize) {
      if (this.airport.icao === "KSFO") return 290;
      const ends = [...this.ends.values()].filter(end => !this.customDepartureEnds || this.customDepartureEnds.has(end.id));
      const longestLength = Math.max(...ends.map(end => runwayLength(end.runway) || 5000));
      const longestRunwayEnds = ends.filter(end => (runwayLength(end.runway) || 5000) === longestLength);
      return (randomize ? this.choose(longestRunwayEnds) : longestRunwayEnds[0]).heading;
    }

    normalizeWeather(weather) {
      return normalizeWeather(weather, this.state?.weather);
    }

    weatherForPreset(id) {
      if (!Object.hasOwn(WEATHER_PRESETS, id)) return null;
      const { turn, ...preset } = WEATHER_PRESETS[id];
      return this.normalizeWeather({ ...preset, direction: this.weatherHeading(false) + turn, preset: id });
    }

    makeWeather(previous) {
      const pattern = this.choose(WEATHER_PATTERNS);
      const direction = Math.round((previous
        ? previous.direction + this.range(-75, 75)
        : this.weatherHeading(true) + this.range(-24, 24)) / 10) * 10;
      const speed = Math.round(this.range(...pattern.wind));
      const latitude = Number.isFinite(this.airport.lat) ? Math.abs(this.airport.lat) : 38;
      const typicalTemperature = 27 - 0.42 * latitude;
      const temperature = Math.round(previous
        ? previous.temperature + this.range(-3, 3)
        : typicalTemperature + this.range(-10, 10));
      const precipitation = pattern.precipitation ? this.range(...pattern.precipitation) : 0;
      const [minimumVisibility, maximumVisibility] = pattern.visibility;
      // The thickest random fog develops during a shift. Manual weather can start there.
      const visibilityFloor = previous ? minimumVisibility : Math.max(0.8, minimumVisibility);
      return this.normalizeWeather({
        direction,
        speed,
        gust: speed >= 12 && this.random() > 0.35 ? speed + Math.round(this.range(3, 8)) : 0,
        rain: temperature > 2 ? precipitation : 0,
        snow: temperature <= 2 ? precipitation : 0,
        mist: pattern.mist === true,
        visibility: this.range(visibilityFloor, maximumVisibility),
        sky: pattern.sky,
        temperature
      });
    }

    setWeather(weather, { mode = "manual" } = {}) {
      const state = this.state;
      state.weather = this.normalizeWeather(weather);
      state.weatherMode = mode === "random" ? "random" : "manual";
      this.weatherDue = state.weatherMode === "random" ? state.elapsed + this.range(...WEATHER_INTERVAL) : Infinity;
      const { direction, speed, condition, visibility } = state.weather;
      this.log(null, `${condition}. Wind ${String(direction).padStart(3, "0")}° at ${speed} kt. Visibility ${visibility} mi.`, "weather");
      if (!this.gaWeatherRestricted()) {
        for (const flight of state.flights) {
          if (flight.status !== "at-gate" || !flight.weatherDeferred) continue;
          flight.weatherDeferred = false;
          this.log(flight, `VFR conditions restored. At stand ${flight.gate}, ready for pushback.`, "request");
        }
      }
      return state.weather;
    }

    resetWeather() {
      return this.setWeather(this.makeWeather(), { mode: "random" });
    }

    windFor(runwayEndId) {
      const end = this.ends.get(runwayEndId);
      if (!end) return null;
      const { direction, speed, gust = 0 } = this.state.weather;
      const angle = angleDifference(direction, end.heading) * Math.PI / 180;
      return {
        headwind: Math.round(speed * Math.cos(angle)),
        crosswind: Math.round(Math.max(speed, gust) * Math.abs(Math.sin(angle)))
      };
    }

    runwayCondition(runwayEndId) {
      return this.progression?.runwayCondition(this.airport.icao, runwayEndId) ?? 100;
    }

    runwaySurfaceKey(runwayEndId) {
      return this.ends.get(runwayEndId)?.runway.ends[0].id;
    }

    runwaySnowStatus(runwayEndId) {
      const key = this.runwaySurfaceKey(runwayEndId);
      const amount = this.state.runwaySnow[key] ?? 0;
      const status = this.state.snowPlow?.runway === key && key !== undefined ? "plowing"
        : amount >= RUNWAY_SNOW_CLOSURE ? "closed" : amount > 0 ? "snow" : "clear";
      return { amount, status };
    }

    runwaySnowClosureReason(runwayEndId) {
      const key = this.runwaySurfaceKey(runwayEndId);
      if (key === undefined) return "";
      if (this.state.snowPlow?.runway === key) return `Runway ${runwayEndId} closed for snow plowing.`;
      if (this.state.runwaySnow[key] >= RUNWAY_SNOW_CLOSURE) return `Runway ${runwayEndId} closed by snow buildup.`;
      return "";
    }

    runwayDebrisClosureReason(runwayEndId) {
      const key = this.runwaySurfaceKey(runwayEndId);
      return this.state.runwayDebris[key] ? `Runway ${runwayEndId} closed due to debris.` : "";
    }

    runwayMaintenanceClosureReason(runwayEndId) {
      const key = this.runwaySurfaceKey(runwayEndId);
      return this.state.runwayMaintenance[key]?.closed ? `Runway ${runwayEndId} closed for maintenance work.` : "";
    }

    runwayClosureReason(runwayEndId) {
      if (this.runwayExcursionClosed(runwayEndId)) return `Runway ${runwayEndId} closed for aircraft recovery.`;
      return this.runwayMaintenanceClosureReason(runwayEndId) || this.runwayDebrisClosureReason(runwayEndId)
        || this.runwaySnowClosureReason(runwayEndId)
        || (this.runwayCondition(runwayEndId) <= CLOSED_RUNWAY_CONDITION ? `Runway ${runwayEndId} closed for maintenance.` : "");
    }

    runwayExcursionClosed(runwayEndId) {
      const runway = this.ends.get(runwayEndId)?.runway;
      return Boolean(runway && this.state.flights.some(flight => flight.groundIncident
        && flight.groundIncident.kind !== "stand-return" && this.ends.get(flight.runway)?.runway === runway
        && (flight.status === "runway-excursion" || flight.response?.runwayOccupied)));
    }

    runwayAvailable(runwayEndId) {
      return !this.runwayClosureReason(runwayEndId);
    }

    runwaySupportsOperatingIncome(runwayEndId) {
      const runway = this.ends.get(runwayEndId)?.runway;
      if (!runway || this.state.airportIncident || !this.runwayAvailable(runwayEndId)) return false;
      // A player can still try landing during an emergency response.
      // Occupied pavement is nonetheless unavailable for normal operation.
      return !this.state.flights.some(flight => flight.response?.runwayOccupied
        && this.ends.get(flight.runway)?.runway === runway);
    }

    canServeAirline(prefix) {
      const airline = this.airlines.find(candidate => candidate.prefix === prefix);
      const { arrival, departure } = this.state.activeRunways;
      // A single fleet type must be able to complete the visit, even if the two runways differ.
      const usable = (flight, id, operation) => !this.clearanceReason(flight, this.ends.get(id), operation)
        && this.runwaySupportsOperatingIncome(id);
      return airline?.types.some(type => {
        const flight = { kind: "commercial", type };
        return arrival.some(id => usable(flight, id, "land")) && departure.some(id => usable(flight, id, "takeoff"));
      }) ?? false;
    }

    operatingForecast() {
      const { activeRunways, runwayMaintenance } = this.state;
      return this.progression?.operatingForecast(this.airport.icao, activeRunways, runwayMaintenance,
        id => this.runwaySupportsOperatingIncome(id), prefix => this.canServeAirline(prefix));
    }

    runwayMaintenanceQuote(runwayEndId, target = 100) {
      const physicalKey = this.runwaySurfaceKey(runwayEndId);
      const runway = this.progression?.runwayAt?.(this.progression.airportState(this.airport.icao), runwayEndId);
      const fail = reason => ({ ok: false, enabled: false, reason, message: reason });
      if (this.state.gameOver || this.initialArrivals || !this.progression) {
        return fail("Runway maintenance is available during a tower session.");
      }
      if (!runway || !this.runwaySurface(physicalKey)) return fail("Runway unavailable.");
      if (this.state.runwayMaintenance[physicalKey]) return fail("Maintenance has already been ordered for this runway.");
      const quote = this.progression.runwayRepairQuote(this.airport.icao, runway.key, target);
      if (!quote.ok) return { ...quote, enabled: false, reason: quote.message };
      if (!this.#maintenanceRoute(physicalKey)) return fail("No maintenance access to this runway.");
      const repairSeconds = runwayRepairSeconds(quote.condition, quote.targetCondition);
      const closureSeconds = MAINTENANCE_ENTRY_SECONDS + repairSeconds + MAINTENANCE_EXIT_SECONDS;
      const reason = quote.affordable ? "" : "Insufficient balance for this repair.";
      return { ...quote, enabled: !reason, reason, message: reason, repairSeconds, closureSeconds };
    }

    orderRunwayMaintenance(runwayEndId, target) {
      const quote = this.runwayMaintenanceQuote(runwayEndId, target);
      if (!quote.enabled) return { ok: false, message: quote.reason };
      const physicalKey = this.runwaySurfaceKey(runwayEndId);
      const icao = this.airport.icao;
      const runway = this.progression.runwayAt(this.progression.airportState(icao), runwayEndId);
      const paid = this.progression.orderRunwayMaintenance(icao, runway.key, quote.targetCondition);
      if (!paid.ok) return paid;
      this.#dispatchRunwayMaintenance(physicalKey, runway.key, quote.targetCondition);
      return { ok: true, message: `Maintenance crew dispatched to runway ${this.runwaySurface(physicalKey).name}.` };
    }

    #dispatchRunwayMaintenance(physicalKey, key, targetCondition) {
      const route = this.#maintenanceRoute(physicalKey);
      if (!route) return;
      const driveSeconds = MAINTENANCE_DRIVE_SECONDS * (1 - 0.15 * Math.max(0, this.serviceLevel("operations") - 1));
      const vehicle = {};
      moveServiceVehicle(vehicle, route.approach, 0);
      this.state.runwayMaintenance[physicalKey] = {
        key, targetCondition, phase: "driving", closed: false, progress: 0, vehicle, route,
        driveStartedAt: this.state.elapsed, driveSeconds, endsAt: null
      };
      this.log(null, `Maintenance vehicle dispatched to runway ${this.runwaySurface(physicalKey).name}.`, "system");
    }

    #maintenanceRoute(key) {
      if (this.maintenanceRoutes.has(key)) return this.maintenanceRoutes.get(key);
      const end = this.ends.get(key);
      const surface = this.runwaySurface(key);
      if (!end || !surface) return null;
      const clearOfOtherRunways = points => points.every((point, index) => !this.runwaySurfaces.some(other =>
        other !== surface && clipRunwayFootprint({ from: 0, to: 1 }, other, points[index - 1] ?? point, point)));
      // Work on a stretch away from intersections so other runways stay usable.
      for (const fraction of [0.12, 0.88, 0.32, 0.68, 0.5]) {
        const pointAt = value => moveBetween(end.threshold, end.opposite, value);
        const start = pointAt(fraction);
        const direction = fraction < 0.5 ? 1 : -1;
        const work = [0.3, 0.15, 0.06, -0.06].map(span => [start, pointAt(fraction + span * direction)])
          .find(clearOfOtherRunways);
        if (!work) continue;
        const side = this.taxiSide(end, start);
        const mapped = this.stoppedRunwayExitRoute(start, end);
        const candidates = [this.serviceRunwayRoute(end, start), mapped.length ? [start, ...mapped].reverse() : null];
        for (const apron of [side, moveBetween(start, side, -1)]) {
          candidates.push([offset(apron, end.heading + 180, 30 * this.units), apron, start]);
        }
        for (const candidate of candidates) {
          if (!candidate || !clearOfOtherRunways(candidate)) continue;
          const access = this.#maintenanceAccess(surface, candidate);
          if (!access || !clearOfOtherRunways(access.approach)) continue;
          const route = { ...access, work, exit: [work[1], ...access.entry.slice().reverse()] };
          this.maintenanceRoutes.set(key, route);
          return route;
        }
      }
      this.maintenanceRoutes.set(key, null);
      return null;
    }

    #maintenanceAccess(surface, route) {
      const margin = 3 * this.units;
      const holdingArea = {
        ...surface,
        threshold: { x: surface.threshold.x - surface.axisX * margin, y: surface.threshold.y - surface.axisY * margin },
        length: surface.length + 2 * margin,
        halfWidth: surface.halfWidth + margin
      };
      if (clipRunwayFootprint({ from: 0, to: 1 }, holdingArea, route[0], route[0])) return null;
      const points = route.map(({ x, y }) => ({ x, y }));
      for (let index = 1; index < points.length; index++) {
        const before = points[index - 1];
        const after = points[index];
        const interval = { from: 0, to: 1 };
        if (!clipRunwayFootprint(interval, holdingArea, before, after)) continue;
        const span = distance(before, after);
        const hold = moveBetween(before, after, Math.max(0, interval.from - this.units / span));
        const approach = [...points.slice(0, index), hold];
        if (index === 1 && distance(before, hold) < 8 * this.units) {
          approach.unshift(offset(before, compassHeading(after, before), 20 * this.units));
        }
        return { approach, entry: [hold, ...points.slice(index)] };
      }
      return null;
    }

    updateRunwayMaintenance() {
      const { runwayMaintenance, runwayDebris, snowPlow, airportIncident, elapsed } = this.state;
      for (const [physicalKey, job] of Object.entries(runwayMaintenance)) {
        const surface = this.runwaySurface(physicalKey);
        const { vehicle, route } = job;
        if (job.phase === "driving") {
          const fraction = clamp((elapsed - job.driveStartedAt) / job.driveSeconds, 0, 1);
          moveServiceVehicle(vehicle, route.approach, fraction);
          if (fraction < 1) continue;
          job.phase = "waiting";
        }
        if (job.phase === "waiting") {
          if (airportIncident || snowPlow?.runway === physicalKey || runwayDebris[physicalKey]
            || this.runwayOccupiedForService(surface)) continue;
          const repairSeconds = runwayRepairSeconds(this.runwayCondition(physicalKey), job.targetCondition);
          Object.assign(job, { phase: "repairing", closed: true, startedAt: elapsed, repairSeconds,
            endsAt: elapsed + MAINTENANCE_ENTRY_SECONDS + repairSeconds + MAINTENANCE_EXIT_SECONDS });
          this.log(null, `Runway ${surface.name} closed for maintenance work.`, "system");
        }
        const seconds = elapsed - job.startedAt;
        const workEnds = MAINTENANCE_ENTRY_SECONDS + job.repairSeconds;
        job.progress = clamp(seconds / (job.endsAt - job.startedAt), 0, 1);
        if (seconds < MAINTENANCE_ENTRY_SECONDS) {
          moveServiceVehicle(vehicle, route.entry, seconds / MAINTENANCE_ENTRY_SECONDS);
        } else if (seconds < workEnds) {
          moveServiceVehicle(vehicle, route.work, (seconds - MAINTENANCE_ENTRY_SECONDS) / job.repairSeconds);
        } else if (elapsed < job.endsAt) {
          job.phase = "returning";
          moveServiceVehicle(vehicle, route.exit, (seconds - workEnds) / MAINTENANCE_EXIT_SECONDS);
        } else {
          this.progression.completeRunwayMaintenance(this.airport.icao, job.key);
          delete runwayMaintenance[physicalKey];
          const reopened = this.runwayAvailable(physicalKey) ? " Runway available." : "";
          this.log(null, `Maintenance complete on runway ${surface.name}. Restored to ${job.targetCondition}%.${reopened}`, "system");
        }
      }
    }

    snowPlowQuote() {
      const { snowPlow, runwaySnow, weather } = this.state;
      const cost = this.runwaySurfaces.length * SNOW_PLOW_COST_PER_RUNWAY;
      let reason = "";
      if (this.state.gameOver || this.initialArrivals) reason = "Snow plowing is available during a tower session.";
      else if (snowPlow) reason = "Snow plowing is already in progress.";
      else if (this.airport.custom && !this.serviceLevel("operations")) reason = OPERATIONS_CENTER_REQUIRED;
      else if (!cost || (!weather.snow && !Object.values(runwaySnow).some(amount => amount > 0))) reason = "No snow to clear.";
      else if (this.progression && this.progression.profile.balance < cost) reason = "Insufficient balance for snow plowing.";
      return { cost, enabled: !reason, reason };
    }

    orderSnowPlowing() {
      const quote = this.snowPlowQuote();
      if (!quote.enabled) return { ok: false, message: quote.reason };
      const paid = this.progression?.payForSnowPlowing(this.airport.icao, quote.cost);
      if (paid && !paid.ok) return paid;
      const state = this.state;
      const active = [...state.activeRunways.arrival, ...state.activeRunways.departure].map(id => this.runwaySurfaceKey(id));
      const remaining = this.runwaySurfaces.map(({ threshold }) => threshold.id);
      const queue = [...new Set(active.filter(key => remaining.includes(key)).concat(remaining))];
      state.snowPlow = { runway: null, startedAt: null, endsAt: null, queue, route: null, vehicle: null, progress: 0 };
      this.log(null, "Snow plowing ordered. Runways will close one at a time when clear.", "system");
      this.updateSnowPlow();
      return { ok: true, message: "Snow plowing ordered." };
    }

    updateRunwaySnow(dt) {
      const { weather, runwaySnow, snowPlow } = this.state;
      if (this.initialArrivals) return;
      const warm = Math.max(weather.temperature, 0);
      const rate = weather.snow ? RUNWAY_SNOW_RATE * (weather.snow / 100) * clamp(1 - warm / 20, 0.2, 1)
        : warm ? -(0.075 + warm * 0.012) : 0;
      if (!rate) return;
      const closed = [];
      const improved = [];
      for (const { threshold, name } of this.runwaySurfaces) {
        const key = threshold.id;
        if (snowPlow?.runway === key) continue;
        const previous = runwaySnow[key];
        const amount = clamp(previous + rate * dt, 0, 100);
        runwaySnow[key] = amount;
        if (previous < RUNWAY_SNOW_CLOSURE && amount >= RUNWAY_SNOW_CLOSURE) closed.push(name);
        if (previous >= RUNWAY_SNOW_CLOSURE && amount < RUNWAY_SNOW_CLOSURE) improved.push(name);
      }
      if (closed.length) this.log(null, `Snow buildup closed ${closed.length === 1 ? "runway" : "runways"} ${closed.join(", ")}.`, "weather");
      if (improved.length) this.log(null, `Snow eased below the closure limit on ${improved.length === 1 ? "runway" : "runways"} ${improved.join(", ")}.`, "weather");
    }

    runwaySurface(key) {
      return this.runwaySurfaces.find(surface => surface.threshold.id === key);
    }

    runwayOccupiedForService(surface) {
      const key = surface.threshold.id;
      return this.state.flights.some(flight => flight.status !== "handed-off"
        && (runwayOccupancy(surface, flight, flight)
          || (this.runwaySurfaceKey(flight.runway) === key && (flight.response?.runwayOccupied
            || flight.status === "taking-off" || flight.status === "lining-up" || flight.status === "runway-excursion"))));
    }

    updateSnowPlow() {
      const state = this.state;
      const job = state.snowPlow;
      if (!job) return;

      if (job.runway !== null) {
        const end = this.ends.get(job.runway);
        job.progress = clamp((state.elapsed - job.startedAt) / (job.endsAt - job.startedAt), 0, 1);
        if (job.route) moveServiceVehicle(job.vehicle, job.route, job.progress);
        else Object.assign(job.vehicle, moveBetween(end.threshold, end.opposite, job.progress));
        if (state.elapsed < job.endsAt) return;
        state.runwaySnow[job.runway] = 0;
        const cleared = job.runway;
        Object.assign(job, { runway: null, startedAt: null, endsAt: null, route: null, vehicle: null, progress: 0 });
        const reopened = this.runwayAvailable(cleared) ? " Runway available." : "";
        this.log(null, `Snow plowing complete on runway ${this.runwaySurface(cleared).name}.${reopened}`, "system");
      }

      if (!job.queue.length) {
        state.snowPlow = null;
        return;
      }
      if (state.airportIncident) return;
      const key = job.queue[0];
      const end = this.ends.get(key);
      const surface = this.runwaySurface(key);
      const cleanupVehicle = state.runwayDebris[key]?.vehicle;
      if (cleanupVehicle || state.runwayMaintenance[key]?.closed || this.runwayOccupiedForService(surface)) return;

      const baseDuration = clamp((runwayLength(end.runway) || 5000) / 160, 24, SNOW_PLOW_MAX_SECONDS);
      const duration = baseDuration * (1 - 0.15 * Math.max(0, this.serviceLevel("operations") - 1));
      const { x, y } = end.threshold;
      let route = null;
      if (this.airport.custom && this.airport.serviceAccess?.operations) {
        const sweep = this.customDepartureEnds?.has(end.opposite.id) && !this.customDepartureEnds.has(key)
          ? this.ends.get(end.opposite.id) : end;
        const inbound = this.serviceRunwayRoute(sweep, sweep.threshold);
        const outbound = this.serviceRunwayRoute(sweep, sweep.opposite);
        if (inbound && outbound) route = [...inbound, ...outbound.reverse()];
      }
      job.queue.shift();
      Object.assign(job, {
        runway: key, startedAt: state.elapsed, endsAt: state.elapsed + duration, route,
        vehicle: { x, y, heading: compassHeading(end.threshold, end.opposite) }
      });
      if (route) moveServiceVehicle(job.vehicle, route, 0);
      this.log(null, `Runway ${surface.name} closed for snow plowing.`, "weather");
    }

    spotRunwayDebris(runwayEndId) {
      const key = this.runwaySurfaceKey(runwayEndId);
      const surface = this.runwaySurface(key);
      if (!surface || this.state.runwayDebris[key] || this.state.gameOver || this.initialArrivals) return false;
      const { threshold, opposite } = this.ends.get(key);
      const position = moveBetween(threshold, opposite, this.range(0.3, 0.7));
      this.state.runwayDebris[key] = { ...position, phase: "spotted", vehicle: null, endsAt: null };
      this.log(null, `Debris spotted on runway ${surface.name}. Runway closed until cleanup.`, "warning");
      return true;
    }

    debrisCleanupQuote(runwayEndId) {
      const record = this.state.runwayDebris[this.runwaySurfaceKey(runwayEndId)];
      let reason = "";
      if (this.state.gameOver || this.initialArrivals) reason = "Debris cleanup is available during a tower session.";
      else if (!record) reason = "No debris reported on this runway.";
      else if (record.phase !== "spotted") reason = "Debris cleanup has already been ordered.";
      else if (this.airport.custom && !this.serviceLevel("operations")) reason = OPERATIONS_CENTER_REQUIRED;
      else if (this.progression && this.progression.profile.balance < DEBRIS_CLEANUP_COST) reason = "Insufficient balance for debris cleanup.";
      return { cost: DEBRIS_CLEANUP_COST, enabled: !reason, reason };
    }

    orderDebrisCleanup(runwayEndId) {
      const quote = this.debrisCleanupQuote(runwayEndId);
      if (!quote.enabled) return { ok: false, message: quote.reason };
      const paid = this.progression?.payForDebrisCleanup(this.airport.icao, quote.cost);
      if (paid && !paid.ok) return paid;
      const key = this.runwaySurfaceKey(runwayEndId);
      this.state.runwayDebris[key].phase = "waiting";
      this.log(null, `Debris cleanup ordered for runway ${this.runwaySurface(key).name}.`, "system");
      this.updateDebrisCleanups();
      return { ok: true, message: "Debris cleanup ordered." };
    }

    startDebrisCleanup(key, record) {
      const end = this.ends.get(key);
      const position = { x: record.x, y: record.y };
      const entry = moveBetween(end.threshold, end.opposite, 0.08);
      const exit = moveBetween(end.threshold, end.opposite, 0.92);
      const mapped = this.serviceRunwayRoute(end, position);
      const inbound = mapped ?? [this.taxiSide(end, entry), entry, position];
      const outbound = mapped ? [...mapped].reverse() : [position, exit, this.taxiSide(end, exit)];
      const startedAt = this.state.elapsed;
      const driveSeconds = DEBRIS_DRIVE_SECONDS * (1 - 0.15 * Math.max(0, this.serviceLevel("operations") - 1));
      Object.assign(record, {
        phase: "driving", startedAt, driveSeconds, endsAt: startedAt + driveSeconds * 2 + DEBRIS_COLLECTION_SECONDS,
        vehicle: {}, inbound, outbound
      });
      moveServiceVehicle(record.vehicle, inbound, 0);
      this.log(null, `Cleanup vehicle dispatched to runway ${this.runwaySurface(key).name}.`, "system");
    }

    updateDebrisCleanups() {
      const { runwayDebris, snowPlow, runwayMaintenance, airportIncident, elapsed } = this.state;
      for (const [key, record] of Object.entries(runwayDebris)) {
        if (record.phase === "spotted") continue;
        const surface = this.runwaySurface(key);
        if (record.phase === "waiting") {
          if (!airportIncident && snowPlow?.runway !== key && !runwayMaintenance[key]?.closed
            && !this.runwayOccupiedForService(surface)) this.startDebrisCleanup(key, record);
          continue;
        }

        const travelTime = elapsed - record.startedAt;
        const collectedAt = record.driveSeconds + DEBRIS_COLLECTION_SECONDS;
        if (travelTime < record.driveSeconds) {
          moveServiceVehicle(record.vehicle, record.inbound, travelTime / record.driveSeconds);
        } else if (travelTime < collectedAt) {
          record.phase = "collecting";
          moveServiceVehicle(record.vehicle, record.inbound, 1);
        } else if (elapsed < record.endsAt) {
          if (record.phase !== "returning") this.log(null, `Debris collected on runway ${surface.name}. Vehicle exiting.`, "system");
          record.phase = "returning";
          moveServiceVehicle(record.vehicle, record.outbound, (travelTime - collectedAt) / record.driveSeconds);
        } else {
          delete runwayDebris[key];
          const message = this.runwayAvailable(key) ? " Runway available." : "";
          this.log(null, `Cleanup vehicle clear of runway ${surface.name}.${message}`, "system");
        }
      }
    }

    gaWeatherRestricted() {
      const { visibility, mist, rain, snow } = this.state.weather;
      return Boolean(this.progression) && (visibility < 3 || mist || rain >= 70 || snow >= 55);
    }

    vfrWeatherBlocked(flight) {
      return flight.kind === "ga" && !flight.instrumentRated && this.gaWeatherRestricted();
    }

    visibilityRestriction(flight, operation) {
      if (this.vfrWeatherBlocked(flight)) {
        return { reason: "VFR operations suspended by weather.", waiver: "VFR weather waiver" };
      }
      const minimum = VISIBILITY_MINIMUMS[flight.kind][operation];
      if (this.state.weather.visibility >= minimum) return null;
      return {
        reason: `Visibility below ${minimum} mi for ${operation === "land" ? "landing" : "takeoff"}.`,
        waiver: "Low visibility waiver"
      };
    }

    visibilityClearanceReason(flight, operation) {
      return this.visibilityRestriction(flight, operation)?.reason ?? "";
    }

    suggestedRunways(canUse = id => this.runwayAvailable(id)) {
      const ends = [...this.ends.values()];
      const scoreRunway = end => {
        const { headwind, crosswind } = this.windFor(end.id);
        const length = runwayLength(end.runway) || 5000;
        const lengthBonus = clamp(length / 1000, 0, 12);
        const shortRunwayPenalty = this.commercialTraffic && length < Math.min(this.longestRunway, 4000) ? 24 : 0;
        const score = headwind * 1.1 - crosswind * 0.65 + lengthBonus - shortRunwayPenalty;
        return { end, score };
      };
      const rankRunways = candidates => {
        const open = candidates.filter(end => canUse(end.id));
        return (open.length ? open : candidates).map(scoreRunway).sort((a, b) => b.score - a.score);
      };
      const rank = rankRunways(ends);
      const arrival = rank[0].end;
      const departureRank = this.customDepartureEnds
        ? rankRunways(ends.filter(end => this.customDepartureEnds.has(end.id))) : rank;
      const parallel = departureRank.find(({ end, score }) =>
        end.runway !== arrival.runway
        && Math.abs(angleDifference(end.heading, arrival.heading)) <= 25
        && score >= rank[0].score - 5);
      const preferred = departureRank.find(({ end }) => end === arrival) ?? departureRank[0];
      const { end: departure } = parallel ?? preferred;
      return { arrival: arrival.id, departure: departure.id };
    }

    runwaySelection(value, eligible) {
      const ids = Array.isArray(value) ? [...new Set(value)] : [value];
      return ids.length && ids.every(id => this.ends.has(id) && (!eligible || eligible.has(id))) ? ids : null;
    }

    setRunways(arrivalIds, departureIds) {
      const arrival = this.runwaySelection(arrivalIds);
      const departure = this.runwaySelection(departureIds, this.customDepartureEnds);
      if (!arrival || !departure) return false;
      const previous = this.state.activeRunways;
      const sameSelection = (a, b) => a.length === b.length && a.every(id => b.includes(id));
      if (sameSelection(previous.arrival, arrival) && sameSelection(previous.departure, departure)) return true;
      this.state.activeRunways = { arrival, departure };

      for (const flight of this.state.flights) {
        if (flight.runwayHold) flight.runwayHold.runway = this.crossingDesignator(flight.runwayHold.key);
        if (!departure.includes(flight.runway)) {
          if (flight.takeoffCleared) this.cancelPendingTakeoff(flight, "The active departure runway changed.");
          else if (this.isLiningUp(flight) && flight.takeoffHoldPoint) this.cancelTakeoff(flight);
        }
        const airborneLanding = flight.status === "landing" && flight.leg < 2;
        if ((flight.status === "approaching" || flight.status === "going-around" || airborneLanding)
          && !arrival.includes(flight.runway)) {
          if (flight.landingCleared || airborneLanding) {
            this.startGoAround(flight, `Runway ${flight.runway} is no longer active for arrivals.`);
            if (flight.status === "diverting") continue;
          }
          this.assignArrivalRunway(flight, this.arrivalRunwayFor(flight).id);
        }
      }
      this.log(null, `Runways changed to ${arrival.join(", ")} arrival / ${departure.join(", ")} departure.`, "system");
      this.updateArrivalSequences();
      this.updateRunwayStopBars();
      return true;
    }

    arrivalRunwayFor(flight) {
      const active = this.state.activeRunways.arrival.map(id => this.ends.get(id));
      const open = active.filter(end => this.runwayAvailable(end.id));
      const fitting = open.filter(end => this.runwayFitsAircraft(flight, end, "land"));
      const suitable = fitting.filter(end => !this.clearanceReason(flight, end, "land"));
      const choices = [suitable, fitting, open, active].find(ends => ends.length);
      const traffic = new Map();
      for (const other of this.state.flights) {
        if (other === flight || other.direction !== "arrival" || !["approaching", "going-around", "landing"].includes(other.status)) continue;
        traffic.set(other.runway, (traffic.get(other.runway) ?? 0) + 1);
      }
      const start = choices.findIndex(end => end.id === this.lastArrivalRunway) + 1;
      const rotated = [...choices.slice(start), ...choices.slice(0, start)];
      const runway = rotated.reduce((first, next) => (traffic.get(next.id) ?? 0) < (traffic.get(first.id) ?? 0) ? next : first);
      this.lastArrivalRunway = runway.id;
      return runway;
    }

    assignArrivalRunway(flight, runway) {
      if (flight.runway === runway) return;
      const cancelled = flight.landingCleared;
      this.leaveArrivalSequence(flight);
      flight.landingCleared = false;
      flight.windEventRoll = null;
      flight.runway = runway;
      if (!this.isStraightApproach(flight)) {
        if (flight.approachMode !== "holding") this.joinArrivalSequence(flight);
        this.setApproachRoute(flight);
      }
      const instruction = `Expect runway ${runway} for arrival.`;
      this.log(flight, cancelled ? `Landing clearance cancelled. ${instruction}` : instruction);
    }

    log(flight, message, kind = "clearance", speaker = kind === "request" ? "pilot" : "tower") {
      const callsign = flight?.callsign || "TOWER";
      const telephony = flight?.telephony ?? AirstrySimulation.telephonyForCallsign(callsign);
      this.state.log.unshift({
        time: this.state.elapsed,
        callsign,
        ...(telephony ? { telephony } : {}),
        message,
        kind,
        speaker
      });
      if (this.state.log.length > 100) this.state.log.pop();
    }

    adjustTowerSafety(change) {
      const { stats } = this.state;
      stats.rating = clamp(stats.rating + change, 0, stats.collisions ? 4 : 5);
    }

    recordSuccessfulFlight() {
      this.state.stats.handled++;
      this.adjustTowerSafety(0.25);
    }

    startDepartureTimer(flight, allowance = 0) {
      if (!this.progression || flight.kind !== "commercial") return;
      const extraTime = 30 * Math.max(0, this.serviceLevel("terminal") - 1);
      flight.groundDeadline = this.state.elapsed + DEPARTURE_GROUND_LIMIT + extraTime + allowance;
      flight.groundPenaltyDue = flight.groundDeadline;
      flight.groundPenalties ??= 0;
    }

    scheduleArrival(flight, end) {
      const scale = this.units * AIRCRAFT_MOVEMENT_SCALE;
      const flightTime = distance(flight, end.landingThreshold) / (this.movement(flight).pace * scale);
      // Allow for an exit at the far end. Slow aircraft can spend longer on the
      // runway than the default slot gap, especially on long commercial strips.
      const runwayTime = distance(end.landingThreshold, end.opposite) / scale
        * (TOUCHDOWN_FRACTION / finalMotion(flight).pace + (1 - TOUCHDOWN_FRACTION) / rolloutMotion(flight).pace);
      const earliestSlot = this.state.elapsed + Math.ceil(flightTime + runwayTime) + ARRIVAL_ROUTING_ALLOWANCE;
      let slot = earliestSlot;
      for (const other of this.state.flights) {
        if (other === flight || other.direction !== "arrival" || !Number.isFinite(other.groundDeadline)) continue;
        const sameStrip = this.ends.get(other.runway)?.runway === end.runway;
        const gap = sameStrip ? Math.max(ARRIVAL_SLOT_SPACING, Math.ceil(runwayTime)) : ARRIVAL_SLOT_SPACING;
        slot = Math.max(slot, other.groundDeadline + gap);
      }
      flight.groundDeadline = Math.min(slot, earliestSlot + ARRIVAL_SLOT_QUEUE_LIMIT);
      flight.groundPenaltyDue = flight.groundDeadline;
    }

    stopGroundTimer(flight) {
      flight.groundDeadline = null;
      flight.groundPenaltyDue = null;
    }

    updateGroundDelay(flight) {
      if (!Number.isFinite(flight.groundPenaltyDue) || this.state.elapsed < flight.groundPenaltyDue || this.leftSector(flight)) return;
      flight.groundPenaltyDue += GROUND_DELAY_INTERVAL;
      flight.groundPenalties++;
      this.progression.recordDelay(this.airport.icao, flight);
      if (flight.groundPenalties === 1) {
        const reason = flight.direction === "arrival" ? "Scheduled stand time missed." : "Ground time exceeded.";
        this.log(flight, `${reason} Delay penalty applied.`, "warning");
      }
    }

    updateHandoffDelay(flight) {
      if (!Number.isFinite(flight.handoffDeadline) || flight.handoffLate
        || this.state.elapsed <= flight.handoffDeadline + 1e-6) return;
      flight.handoffLate = true;
      this.progression?.recordDelay(this.airport.icao, flight, "handoff delay");
      this.log(flight, this.progression ? "Departure handoff overdue. Delay penalty applied." : "Departure handoff overdue.", "warning");
    }

    // The radar uses the same junctions for painted turns as the routing engine.
    static buildTaxiGraph(taxiways, units) {
      const nodes = [];
      const mergeDistance = 1e-6 * units;
      const nodeAt = point => {
        let node = nodes.find(candidate => Math.abs(candidate.x - point.x) <= mergeDistance
          && distance(candidate, point) <= mergeDistance);
        if (!node) {
          node = { id: nodes.length, x: point.x, y: point.y, links: new Map() };
          nodes.push(node);
        }
        return node;
      };
      const connect = (a, b, taxiway) => {
        if (a === b || a.links.has(b)) return;
        const edge = { length: distance(a, b), taxiway: taxiway.id, stand: Boolean(taxiway.stand) };
        a.links.set(b, edge);
        b.links.set(a, edge);
      };
      const segments = [];
      for (const taxiway of taxiways || []) {
        for (let index = 1; index < taxiway.points.length; index++) {
          const start = nodeAt(taxiway.points[index - 1]);
          const end = nodeAt(taxiway.points[index]);
          if (start !== end) {
            // Cover both near-coincident endpoints and the fractional tolerance
            // used by segmentIntersection. Preserve source order for tied routes.
            const margin = mergeDistance + INTERSECTION_EPSILON * distance(start, end);
            segments.push({ start, end, taxiway, junctions: new Set(), bounds: segmentBounds(start, end, margin) });
          }
        }
      }

      for (const [index, a] of segments.entries()) {
        for (let other = index + 1; other < segments.length; other++) {
          const b = segments[other];
          if (!boundsOverlap(a.bounds, b.bounds)) continue;
          const crossing = segmentIntersection(a.start, a.end, b.start, b.end);
          const shared = crossing ? [crossing] : [a.start, a.end, b.start, b.end].filter(point =>
            pointToSegment(point, a.start, a.end) <= mergeDistance
            && pointToSegment(point, b.start, b.end) <= mergeDistance);
          for (const point of shared) {
            const junction = nodeAt(point);
            a.junctions.add(junction);
            b.junctions.add(junction);
          }
        }
      }

      for (const segment of segments) {
        let previous = segment.start;
        const junctions = [...segment.junctions].sort((a, b) => distance(segment.start, a) - distance(segment.start, b));
        for (const junction of junctions) {
          connect(previous, junction, segment.taxiway);
          previous = junction;
        }
        connect(previous, segment.end, segment.taxiway);
      }
      return nodes;
    }

    searchTaxiGraph(entry, canUseEdge) {
      const costs = new Map([[entry, 0]]);
      const parents = new Map();
      const pending = new Set([entry]);
      while (pending.size) {
        let node;
        for (const candidate of pending) {
          if (!node || costs.get(candidate) < costs.get(node)) node = candidate;
        }
        pending.delete(node);
        for (const [next, edge] of node.links) {
          if (canUseEdge && !canUseEdge(node, next)) continue;
          const cost = costs.get(node) + edge.length;
          if (cost >= (costs.get(next) ?? Infinity)) continue;
          costs.set(next, cost);
          parents.set(next, node);
          pending.add(next);
        }
      }
      return { costs, parents };
    }

    taxiPathTo(node, { costs, parents }) {
      if (!costs.has(node)) return [];
      const nodes = [];
      for (let cursor = node; cursor; cursor = parents.get(cursor)) nodes.push(cursor);
      return nodes.reverse();
    }

    taxiPoints(path, target) {
      return [...path.map(({ x, y }) => ({ x, y })), target];
    }

    canAssignTaxi(flight) {
      if (flight.groundIncident?.kind === "stand-return" || flight.taxiHeldFrom === "emergency-escort") return false;
      if (flight.status === "taxi-held") {
        return flight.taxiHeldFrom !== "vacating-runway" || this.taxiConnectorIsClear(flight, flight);
      }
      if (flight.status === "holding-short") {
        return this.state.activeRunways.departure.some(id => id !== flight.runway)
          || (!flight.route.length && Boolean(flight.departureEntry || this.runwayIntersections.get(flight.runway)?.size));
      }
      return flight.status === "ready-to-taxi" || flight.status === "at-taxi-point";
    }

    taxiClearanceFlight(flightId) {
      if (this.state.gameOver) return null;
      const flight = this.state.flights.find(item => item.id === flightId);
      return flight && this.canAssignTaxi(flight) ? flight : null;
    }

    defaultRunwayTaxiRoute(flight) {
      if (flight.direction !== "departure") return null;
      const candidates = this.state.activeRunways.departure.filter(id =>
        flight.status !== "holding-short" || id !== flight.runway || flight.departureEntry);
      const destinations = candidates.map(id => ({ id, usable: !this.clearanceReason(flight, this.ends.get(id), "takeoff") }));
      destinations.sort((a, b) => Number(b.usable) - Number(a.usable));
      for (const { id } of destinations) {
        const route = this.runwayTaxiRoute(flight, id);
        if (route) return route;
      }
      return null;
    }

    departureEntries(flightId) {
      const flight = this.taxiClearanceFlight(flightId);
      if (!flight || flight.direction !== "departure" || this.state.airportIncident) return [];
      const entries = [];
      for (const runway of this.state.activeRunways.departure) {
        for (const { destination } of this.runwayIntersections.get(runway).values()) {
          if (flight.status === "holding-short" && flight.departureEntry?.entryId === destination.entryId) continue;
          if (this.runwayTaxiTarget(flight, runway, destination.entryId)) entries.push(destination);
        }
      }
      return entries;
    }

    runwayTaxiTarget(flight, runway, entryId) {
      const end = this.ends.get(runway);
      if (!end) return null;
      const intersection = this.runwayIntersections.get(runway)?.get(entryId);
      if (entryId != null && (!intersection || !this.runwayAvailable(runway)
        || intersection.destination.remainingFeet < minimumRunway(flight.type, flight.kind))) return null;
      const key = `${flight.id}:${flight.status}:${flight.x}:${flight.y}`;
      const targetId = entryId ?? runway;
      if (!this.runwayTaxiCache.has(flight)) this.runwayTaxiCache.set(flight, new Map());
      const cache = this.runwayTaxiCache.get(flight);
      const cached = cache.get(targetId);
      if (cached?.key === key) return this.taxiQueuePosition(cached, end);

      if (!this.taxiSegments.length) {
        const threshold = offset(end.threshold, end.heading + 180, 6 * this.units);
        const anchor = this.taxiSide(end, threshold);
        const context = { key, flight, anchor };
        cache.set(runway, context);
        return this.taxiQueuePosition(context, end);
      }

      const access = this.flightTaxiAccess(flight);
      if (!access) return null;
      const approaches = this.getRunwayTaxiApproaches(end);
      const entries = intersection ? [intersection] : approaches.filter(option => option.atThreshold);
      const exitFor = ({ segment, anchor, exit }) => segment === access.segment
        && this.taxiConnectorIsClear(access.entry, anchor) ? access.entry : exit;
      let approach;
      let search = access.search;
      if (entries.length) {
        // Reach the departure bar from outside its own runway. Crossings of
        // other strips still go through the usual clearance process.
        const searches = access.departureSearches ??= new Map();
        if (!searches.has(end.runway)) {
          searches.set(end.runway, this.searchTaxiGraph(access.entry, (a, b) =>
            !segmentsCross(a, b, end.threshold, end.opposite, (end.runway.widthWorld || 9 * this.units) / 2)));
        }
        search = searches.get(end.runway);
        // Two bars can lead to the same threshold (e.g. S1 and N1 at 27L).
        // Prefer the shortest taxi route to a full-length entry.
        let best = Infinity;
        for (const option of entries) {
          const exit = exitFor(option);
          const cost = (search.costs.get(exit) ?? Infinity) + distance(exit, option.anchor);
          if (cost < best) {
            approach = option;
            best = cost;
          }
        }
      }
      if (!approach && !intersection) {
        // Some layouts have a remote holding point or need a crossing to
        // reach the only entrance. Keep the existing route and crossing hold.
        search = access.search;
        approach = approaches.find(({ exit }) => search.costs.has(exit));
      }
      if (!approach) return null;
      const context = { key, flight, search, prefix: access.prefix, anchor: approach.anchor,
        exit: exitFor(approach), thresholdTaxiway: approach.atThreshold ? approach.segment.taxiway : null,
        entry: intersection?.destination };
      cache.set(targetId, context);
      return this.taxiQueuePosition(context, end);
    }

    getRunwayTaxiApproaches(end) {
      const cached = this.runwayTaxiApproaches.get(end.id);
      if (cached) return cached;

      const limit = 100 * this.units;
      const approaches = [];
      const clearOfRunways = (a, b) => this.runways.every(runway =>
        !segmentsCross(a, b, ...runway.ends, (runway.widthWorld || 0) / 2 + 7 * this.units));

      for (const segment of this.taxiSegments) {
        const { first, second } = segment;
        const projection = projectOntoSegment(end.threshold, first, second);
        const gap = distance(projection, end.threshold);
        if (gap > limit) continue;
        const atThreshold = !segment.stand && gap < this.units;
        for (const exit of [first, second]) {
          if (!clearOfRunways(exit, exit)) continue;
          const anchor = clearOfRunways(exit, projection) ? projection
            : lastClearPoint(exit, projection, position => clearOfRunways(exit, position));
          if (distance(anchor, end.threshold) <= limit) approaches.push({ anchor, exit, segment, atThreshold });
        }
      }
      approaches.sort((a, b) => distance(a.anchor, end.threshold) - distance(b.anchor, end.threshold)
        || distance(a.exit, a.anchor) - distance(b.exit, b.anchor));
      this.runwayTaxiApproaches.set(end.id, approaches);
      return approaches;
    }

    taxiQueuePosition(context, end) {
      const { anchor, search, exit, flight } = context;
      if (!exit) {
        const target = this.holdingPoint(end, flight, anchor);
        return { ...context, target, advance: target === anchor ? [] : [anchor] };
      }

      const spacing = 14 * this.units;
      const slotAvailable = point => this.taxiPointIsAvailable(flight, point)
        && this.state.flights.every(other => {
          if (other === flight) return true;
          const reserved = this.departureHoldPoint(other);
          return !reserved || distance(reserved, point) >= spacing - 0.001;
        });
      if (slotAvailable(anchor)) return { ...context, target: anchor, advance: [] };

      const approach = [...this.taxiPathTo(exit, search), anchor];
      let remaining = spacing;
      for (let index = approach.length - 1; index > 0; index--) {
        const from = approach[index];
        const node = approach[index - 1];
        const length = distance(from, node);
        while (remaining <= length) {
          const target = moveBetween(from, node, remaining / length);
          if (this.taxiConnectorIsClear(node, target) && slotAvailable(target)) {
            const advance = approach.slice(index).map(({ x, y }) => ({ x, y }));
            return { ...context, exit: node, target, advance };
          }
          remaining += spacing;
        }
        remaining -= length;
      }
      return null;
    }

    taxiConnectorIsClear(start, end) {
      return this.runways.every(runway =>
        !segmentsCross(start, end, ...runway.ends, (runway.widthWorld || 0) / 2));
    }

    taxiAttachment(position) {
      let attachment;
      const epsilon = 1e-6 * this.units;
      for (const segment of this.taxiSegments) {
        const { minX, maxX, minY, maxY } = segment.bounds;
        if (position.x < minX || position.x > maxX || position.y < minY || position.y > maxY) continue;
        const point = projectOntoSegment(position, segment.first, segment.second);
        const gap = distance(position, point);
        if (gap > epsilon || (attachment && gap >= attachment.gap)) continue;
        attachment = { segment, point, gap };
      }
      return attachment;
    }

    taxiAccessFrom(position) {
      const attachment = this.taxiAttachment(position);
      if (!attachment) return null;
      const { segment, point } = attachment;
      const endpoints = [segment.first, segment.second];
      const entry = endpoints.find(node => distance(node, point) <= 1e-6 * this.units) || {
        id: "access", ...point,
        links: new Map(endpoints.map(node => [node, { length: distance(point, node), taxiway: segment.taxiway }]))
      };
      return { ...attachment, entry, search: this.searchTaxiGraph(entry) };
    }

    flightTaxiAccess(flight) {
      const key = `${flight.status}:${flight.x}:${flight.y}`;
      const bend = flight.route?.[0]?.taxiBend;
      const cached = this.taxiAccessCache.get(flight);
      if (cached?.key === key && cached.bend === bend) return cached.access;
      // Finish the part of the turn already under the aircraft before rerouting.
      const access = this.taxiAccessFrom(bend?.exit ?? flight);
      if (access && bend) access.prefix = flight.route.filter(point => point.taxiBend === bend);
      this.taxiAccessCache.set(flight, { key, bend, access });
      return access;
    }

    progressiveTaxiwayTarget(destination) {
      if (!Number.isFinite(destination.x) || !Number.isFinite(destination.y)) return null;
      let target;
      for (const segment of this.taxiSegmentsByName.get(destination.id) || []) {
        const point = projectOntoSegment(destination, segment.first, segment.second);
        const gap = distance(destination, point);
        if (gap > 7 * this.units || (target && gap >= target.gap)) continue;
        target = { segment, point, gap };
      }
      return target;
    }

    taxiRouteToPoint(access, target) {
      if (!access || !target) return null;
      const prefix = access.prefix ?? [];
      if (access.segment === target.segment) return [...prefix, ...this.taxiPoints([access.entry], target.point)];

      const cost = node => (access.search.costs.get(node) ?? Infinity) + distance(node, target.point);
      const { first, second } = target.segment;
      const path = this.taxiPathTo(cost(first) <= cost(second) ? first : second, access.search);
      return path.length ? [...prefix, ...this.taxiPoints(path, target.point)] : null;
    }

    taxiPointIsAvailable(flight, point, from = point) {
      const radius = this.aircraftRadius(flight.kind);
      const clear = (other, clearance) => from === point
        ? Math.abs(other.x - point.x) > clearance || Math.abs(other.y - point.y) > clearance
          || distance(other, point) > clearance
        : pointToSegment(other, from, point) > clearance;
      return this.state.flights.every(other => {
        if (other === flight || other.status === "handed-off" || other.altitude > altitudeRadius(other)) return true;
        const clearance = radius + this.aircraftRadius(other.kind);
        const assigned = this.departureHoldPoint(other)
          || (TAXI_STATUSES.has(other.status) || other.status === "taxi-held" ? other.route.at(-1) : null);
        return clear(other, clearance) && (!assigned || clear(assigned, clearance));
      });
    }

    runwayTaxiRoute(flight, runway, entryId) {
      const context = this.runwayTaxiTarget(flight, runway, entryId);
      if (!context) return null;
      const { exit, search, target, advance, prefix = [] } = context;
      if (!exit && !this.taxiConnectorIsClear(target, target)) return null;
      const path = exit ? this.taxiPathTo(exit, search) : [];
      const taxiways = path.slice(1).map((node, index) => path[index].links.get(node)?.taxiway).filter(Boolean);
      // The last link ends at the bar partway along the taxiway, beyond the last graph node.
      if (context.thresholdTaxiway) taxiways.push(context.thresholdTaxiway);
      const via = taxiways.filter((name, index) => name !== taxiways[index - 1]);
      return { kind: "runway", id: runway, entry: context.entry, points: [...prefix, ...this.taxiPoints(path, target)], advance, via };
    }

    // The radar checks every named taxiway for each HUD refresh. A target
    // segment is reachable if its endpoint is in the aircraft's search tree.
    // Only reconstruct the waypoints for a preview or an actual clearance.
    canReachTaxi(flightId, destination) {
      if (destination?.kind !== "taxiway") return Boolean(this.getProgressiveTaxi(flightId, destination));
      const flight = this.taxiClearanceFlight(flightId);
      return Boolean(flight && this.#reachableTaxiway(flight, destination));
    }

    #reachableTaxiway(flight, destination) {
      const target = this.progressiveTaxiwayTarget(destination);
      if (!target || distance(flight, target.point) < 0.4 * this.units
          || !this.taxiConnectorIsClear(target.point, target.point)
          || !this.taxiPointIsAvailable(flight, target.point)) return null;
      const access = this.flightTaxiAccess(flight);
      return access?.search.costs.has(target.segment.first) ? { access, target } : null;
    }

    getProgressiveTaxi(flightId, destination) {
      const flight = this.taxiClearanceFlight(flightId);
      if (!flight || !destination) return null;
      const { kind, id, entryId } = destination;
      if (kind === "runway") {
        if (flight.direction !== "departure" || !this.state.activeRunways.departure.includes(id)
          || (flight.status === "holding-short" && id === flight.runway && entryId === flight.departureEntry?.entryId)) return null;
        return this.runwayTaxiRoute(flight, id, entryId);
      }

      if (kind !== "taxiway") return null;
      const reachable = this.#reachableTaxiway(flight, destination);
      return reachable ? { kind, id, points: this.taxiRouteToPoint(reachable.access, reachable.target) } : null;
    }

    taxiSide(end, position, separation = 25) {
      const clearance = runway => Math.max(10 * this.units, (runway.widthWorld || 0) / 2 + 4 * this.units);
      const clearOfAllRunways = point => this.runways.every(runway =>
        pointToSegment(point, ...runway.ends) > clearance(runway));
      const gap = Math.max(separation * this.units, clearance(end.runway) + 3 * this.units);
      const left = offset(position, end.heading - 90, gap);
      const right = offset(position, end.heading + 90, gap);
      const reference = closest(this.graph.filter(clearOfAllRunways), position) || closest(this.airport.gates, position);
      const sides = [left, right].sort((a, b) => (reference ? distance(a, reference) - distance(b, reference) : 0));
      return sides.find(clearOfAllRunways) || sides[0];
    }

    departureHoldPoint(flight) {
      if (flight.status === "holding-short") return flight;
      if (this.isLiningUp(flight)) return flight.takeoffHoldPoint;
      if (flight.status === "taxiing-out" || flight.taxiHeldFrom === "taxiing-out"
        || flight.status === "returning-to-hold") return flight.route.at(-1);
      return null;
    }

    holdingPoint(end, flight, anchor) {
      const assigned = this.state.flights.filter(other => other !== flight)
        .map(other => this.departureHoldPoint(other)).filter(Boolean);
      const spacing = 14 * this.units;
      if (!assigned.some(other => distance(anchor, other) < spacing - 0.001)) return anchor;

      const threshold = offset(end.threshold, end.heading + 180, 6 * this.units);
      const away = compassHeading(threshold, anchor);
      for (let separation = spacing; ; separation += spacing) {
        const points = [offset(anchor, away, separation), offset(anchor, end.heading + 180, separation)];
        for (const point of points) {
          if (this.taxiConnectorIsClear(anchor, point)
            && !assigned.some(other => distance(point, other) < spacing - 0.001)) return point;
        }
        if (separation > 1000 * this.units) return anchor;
      }
    }

    mappedRunwayConnections(end) {
      const connections = [];
      const halfWidth = (end.runway.widthWorld || 9 * this.units) / 2;
      for (const segment of this.taxiSegments) {
        const { first, second } = segment;
        const intersection = segmentIntersection(first, second, end.threshold, end.opposite);
        const taxiwayPoints = intersection ? [intersection] : [first, second];
        for (const taxiwayPoint of taxiwayPoints) {
          const runwayPoint = projectOntoSegment(taxiwayPoint, end.threshold, end.opposite);
          if (distance(taxiwayPoint, runwayPoint) <= halfWidth) {
            connections.push({ segment, taxiwayPoint, runwayPoint });
          }
        }
      }
      return connections;
    }

    crossingDesignator(key) {
      const { arrival, departure } = this.state.activeRunways;
      return [...arrival, ...departure].find(id => this.runwaySurfaceKey(id) === key) ?? key;
    }

    // Plan against the actual path, including progressive destinations and bends.
    // Each permission covers only the next entry onto one physical strip.
    planRunwayHold(flight) {
      const previous = flight.runwayHold;
      flight.runwayHold = null;
      const status = flight.taxiHeldFrom ?? flight.status;
      const lineup = status === "taking-off" || status === "lining-up";
      const exiting = status === "emergency-escort" || (status === "landing" && flight.leg >= 3 && !flight.touchAndGoActive);
      if (!MOVING_TAXI_STATUSES.has(status) && !lineup && !exiting) return;
      const assigned = this.runwaySurfaceKey(flight.runway);
      const permissions = new Set(flight.crossingClearances?.map(({ key }) => key));
      let from = flight;
      let travelled = 0;
      for (const [index, to] of flight.route.entries()) {
        // Clearance for takeoff covers the assigned runway and its roll, but
        // some line-up routes first taxi across a neighbouring runway.
        if (status === "taking-off" && index === flight.route.length - 1) return;
        let first;
        for (const surface of this.runwaySurfaces) {
          const interval = { from: 0, to: 1 };
          // Leaving pavement already occupied never requires another clearance.
          if (!clipRunwayFootprint(interval, surface, from, to)) continue;
          if (lineup && surface.threshold.id === assigned && interval.from === 0) return;
          if (interval.from === 0 || (exiting && surface.threshold.id === assigned)) continue;
          if (permissions.delete(surface.threshold.id)) continue;
          if (!first || interval.from < first.fraction) first = { surface, fraction: interval.from };
        }
        if (first) {
          const { surface, fraction } = first;
          const key = surface.threshold.id;
          if (lineup && key === assigned) return;
          const end = this.ends.get(key);
          const outside = point => pointToSegment(point, end.threshold, end.opposite) > surface.halfWidth + 7 * this.units;
          // A junction may split the taxiway between its stop bar and the pavement.
          let leg = index;
          let start = from;
          let inside = moveBetween(from, to, fraction);
          while (leg > 0 && !outside(start)) {
            inside = start;
            leg--;
            start = flight.route[leg - 1] ?? flight;
            travelled -= groundArc(start, inside)?.length ?? distance(start, inside);
          }
          let point = outside(start) && !flight.route[leg].taxiBend
            ? lastClearPoint(start, inside, outside) : { x: start.x, y: start.y };
          // At intersecting strips there may be no space to stop in between.
          // Ask for both permissions before moving onto the first runway.
          if (this.groundPointOnRunway({ ...point, altitude: 0 }) && !this.groundPointOnRunway(flight)) {
            point = { x: flight.x, y: flight.y };
            start = flight;
            leg = 0;
            travelled = 0;
          }
          const remaining = Math.max(0, travelled + distance(start, point));
          flight.runwayHold = { key, runway: this.crossingDesignator(key), point, leg: flight.leg + leg,
            heading: compassHeading(start, flight.route[leg]), distance: remaining,
            waiting: Boolean(previous?.waiting && previous.key === key && remaining < 1e-6 * this.units) };
          return;
        }
        travelled += groundArc(from, to)?.length ?? distance(from, to);
        from = to;
      }
    }

    crossingInstruction(flight) {
      return flight.runwayHold ? ` Hold short of runway ${flight.runwayHold.runway}.` : "";
    }

    holdTaxi(flight) {
      flight.taxiHeldFrom = flight.status;
      flight.status = "taxi-held";
      flight.taxiFollowing = null;
      flight.taxiWaitingFor = null;
      flight.taxiCrossing = null;
      flight.phaseStarted = this.state.elapsed;
      flight.wait = 0;
      flight.speed = 0;
    }

    requestCrossing(flight) {
      this.holdTaxi(flight);
      flight.runwayHold.waiting = true;
      this.log(flight, `Holding short of runway ${flight.runwayHold.runway}. Request crossing.`, "request", "pilot");
    }

    checkCrossingClearances(flight) {
      // A closure before entry revokes permission. Aircraft already on the
      // pavement have consumed it and must be allowed to clear the runway.
      const remaining = flight.crossingClearances.filter(({ key }) => this.runwayAvailable(key));
      if (remaining.length === flight.crossingClearances.length) return;
      flight.crossingClearances = remaining;
      this.planRunwayHold(flight);
      this.log(flight, "Crossing clearance cancelled." + this.crossingInstruction(flight), "warning");
    }

    registerDepartureEntries(runway, { segment, runwayPoint }, outside, anchor, bar) {
      const lengthFeet = runwayLength(runway);
      if (!segment.taxiway || segment.stand || !lengthFeet) return;
      // Both directions can use the same stop bar, with different lengths
      // remaining. Measure from the centreline, including displaced pavement.
      for (const { id } of runway.ends) {
        const { threshold, opposite } = this.ends.get(id);
        const length = distance(threshold, opposite);
        const remaining = distance(runwayPoint, opposite);
        // Leave the threshold to full-length departures and skip approaches
        // that would require a reverse turn through a rapid exit.
        if (length - remaining < this.units || remaining < this.units ||
          Math.abs(angleDifference(bar.heading, compassHeading(threshold, opposite))) > 110) continue;
        const remainingFeet = Math.floor(lengthFeet * remaining / length);
        const entryId = `${id}@${anchor.x.toFixed(4)},${anchor.y.toFixed(4)}`;
        const destination = { kind: "runway", id, entryId, taxiway: segment.taxiway, remainingFeet, ...anchor };
        this.runwayIntersections.get(id).set(entryId, { destination, anchor, exit: outside, segment,
          taxiwayPoint: bar.entry, runwayPoint });
      }
    }

    buildRunwayStopBars() {
      const bars = [];
      this.runwayIntersections = new Map([...this.ends.keys()].map(id => [id, new Map()]));
      for (const runway of this.runways) {
        const end = this.ends.get(runway.ends[0].id);
        const margin = (runway.widthWorld || 9 * this.units) / 2 + 7 * this.units;
        const isClear = point => pointToSegment(point, end.threshold, end.opposite) > margin;
        for (const connection of this.mappedRunwayConnections(end)) {
          const { segment, taxiwayPoint } = connection;
          for (const outside of [segment.first, segment.second]) {
            if (!isClear(outside)) continue;
            const point = lastClearPoint(outside, taxiwayPoint, isClear);
            const heading = compassHeading(outside, taxiwayPoint);
            if (this.groundPointOnRunway({ ...point, altitude: 0 }) || bars.some(bar =>
              bar.runway === end.id && distance(bar, point) < this.units
              && Math.abs(angleDifference(bar.heading, heading)) < 30)) continue;
            const { x, y } = taxiwayPoint;
            const bar = { ...point, heading, runway: end.id, entry: { x, y }, open: false };
            bars.push(bar);
            this.registerDepartureEntries(runway, connection, outside, point, bar);
          }
        }
      }
      // A through taxiway can have a bar on each side of the same strip.
      for (const entries of this.runwayIntersections.values()) {
        const names = new Set();
        const repeated = new Set();
        for (const { destination: { taxiway } } of entries.values()) {
          if (names.has(taxiway)) repeated.add(taxiway);
          names.add(taxiway);
        }
        for (const { destination, runwayPoint } of entries.values()) {
          if (repeated.has(destination.taxiway)) {
            const side = Math.round(compassHeading(runwayPoint, destination) / 45) % 8;
            destination.taxiway += " " + ["N", "NE", "E", "SE", "S", "SW", "W", "NW"][side];
          }
          Object.freeze(destination);
        }
      }
      for (const end of this.ends.values()) {
        const runway = end.runway.ends[0].id;
        const holding = this.getRunwayTaxiApproaches(end)[0]?.anchor;
        if (!holding || bars.some(bar => bar.runway === runway && distance(bar, holding) < 3 * this.units)) continue;
        // A mapped holding point can be before a bend rather than beside the pavement edge.
        const lineup = this.takeoffLineupRoute({ ...holding, status: "holding-short" }, end);
        const entry = lineup?.find(point => distance(holding, point) > 1e-6 * this.units);
        if (entry) bars.push({ ...holding, heading: compassHeading(holding, entry), runway,
          entry: { x: entry.x, y: entry.y }, holdShort: true, open: false });
      }
      return bars;
    }

    updateRunwayStopBars() {
      const state = this.state;
      // At short links or bends the hold may sit on a different taxi segment
      // from the runway intersection. Keep those bars only while in use.
      const bars = state.runwayStopBars;
      while (bars.at(-1)?.routeOnly) bars.pop();
      const includeBar = ({ key, point, heading }) => {
        if (bars.some(bar => bar.runway === key && distance(bar, point) < this.units)) return;
        bars.push({ ...point, heading, runway: key, entry: offset(point, heading, this.units), routeOnly: true });
      };
      for (const flight of state.flights) {
        if (flight.runwayHold) includeBar(flight.runwayHold);
        flight.crossingClearances?.forEach(includeBar);
        // Use the same footprint as incursion detection. An entry clearance
        // alone does not mean the aircraft is on its departure runway yet.
        const surface = DEPARTURE_RUNWAY_STATUSES.has(flight.taxiHeldFrom ?? flight.status)
          && this.runwaySurface(this.runwaySurfaceKey(flight.runway));
        flight.onDepartureRunway = Boolean(surface && runwayOccupancy(surface, flight, flight));
      }
      const crossing = state.airportIncident || state.gameOver ? [] : state.flights.filter(flight =>
        flight.altitude === 0 && flight.route.length && !(flight.taxiFollowing && flight.speed === 0)
        && ((flight.status !== "taxi-held" && flight.crossingClearances?.length) || flight.status === "emergency-escort"
          || (flight.status !== "taxi-held" && this.isLiningUp(flight))));
      for (const bar of state.runwayStopBars) {
        bar.open = Boolean(crossing.length && this.runwayAvailable(bar.runway)
          && crossing.some(flight => this.approachingRunwayEntry(flight, bar)));
      }
    }

    approachingRunwayEntry(flight, bar) {
      if (distance(flight, bar) > 18 * this.units) return false;
      if ((MOVING_TAXI_STATUSES.has(flight.status) && flight.status !== "lining-up")
        || flight.status === "landing" || this.runwaySurfaceKey(flight.runway) !== bar.runway) {
        return flight.crossingClearances?.some(({ key, point }) => key === bar.runway && distance(point, bar) < this.units);
      }
      if (flight.runwayHold) return false;
      const ahead = offset(bar, bar.heading, 1);
      const passed = (flight.x - bar.x) * (ahead.x - bar.x) + (flight.y - bar.y) * (ahead.y - bar.y);
      if (passed > this.aircraftRadius(flight.kind) + 2 * this.units) return false;
      if (bar.holdShort) {
        const surface = this.runwaySurface(bar.runway);
        const enters = flight.route.some((point, index) => runwayOccupancy(surface,
          { ...(flight.route[index - 1] ?? flight), altitude: 0 }, { ...point, altitude: 0 }));
        if (!enters) return false;
      }
      return flight.route.some((point, index) => {
        const previous = flight.route[index - 1] ?? flight;
        return Math.abs(angleDifference(compassHeading(previous, point), bar.heading)) < 35
          && pointToSegment(bar.entry, previous, point) < 1.5 * this.units;
      });
    }

    mappedRunwayExit(connection, end, preferForward = false) {
      const { segment, taxiwayPoint, runwayPoint } = connection;
      const sides = [segment.first, segment.second].filter(point => this.taxiConnectorIsClear(point, point));
      // A through taxiway can offer a rapid exit in one direction and a
      // reverse turn in the other. A stopped aircraft can use either side.
      const forward = preferForward && sides.length === 2
        ? sides.filter(point => Math.abs(angleDifference(compassHeading(taxiwayPoint, point),
          compassHeading(end.threshold, end.opposite))) <= 95) : [];
      const choices = forward.length ? forward : sides;
      const preferredExit = choices.length > 1 ? closest(choices, this.taxiSide(end, runwayPoint)) : choices[0];
      if (preferredExit) {
        const exitDistance = distance(taxiwayPoint, preferredExit);
        const nearby = moveBetween(taxiwayPoint, preferredExit, Math.min(1, 25 * this.units / exitDistance));
        const exitPoint = this.taxiConnectorIsClear(nearby, nearby) ? nearby : preferredExit;
        return [taxiwayPoint, exitPoint];
      }

      const access = this.taxiAccessFrom(taxiwayPoint);
      if (!access) return [];
      let nearestExit;
      let nearestCost = Infinity;
      for (const [node, cost] of access.search.costs) {
        if (cost >= nearestCost || !this.taxiConnectorIsClear(node, node)) continue;
        nearestExit = node;
        nearestCost = cost;
      }
      return this.taxiPathTo(nearestExit, access.search).map(({ x, y }) => ({ x, y }));
    }

    runwayExitAvailable(flight, route) {
      // A departing aircraft at the stop bar may be short of the point
      // where the arrival will finish vacating. Check the whole turn-off.
      return route.every((point, i) => !i || this.taxiPointIsAvailable(flight, point, route[i - 1]));
    }

    runwayExitRoute(flight, end, rollout) {
      flight.landingExit = null;
      if (!this.taxiSegments.length) return [rollout, this.taxiSide(end, rollout)];

      const { touchdown, landingSpeed } = flight;
      const touchdownDistance = distance(end.threshold, touchdown);
      const length = runwayLength(end.runway) || 5000;
      const feetPerUnit = length / distance(end.threshold, end.opposite);
      const heading = compassHeading(end.threshold, end.opposite);
      // Game braking model. Use aircraft runway requirements as a proxy for
      // braking performance, and scale stopping distance with ground speed squared.
      const groundSpeed = Math.max(1, landingSpeed - this.windFor(end.id).headwind);
      const normalSpeed = flight.kind === "ga" ? 75 : 135;
      const brakingFactor = { light: 0.74, medium: 0.74, heavy: 0.82, super: 0.96 }[wakeClass(flight)];
      const availableFeet = length - touchdownDistance * feetPerUnit;
      const stopFeet = Math.min(availableFeet, minimumRunway(flight.type, flight.kind) * brakingFactor * (groundSpeed / normalSpeed) ** 2);
      const slowPoint = moveBetween(touchdown, end.opposite, stopFeet / availableFeet);
      const stands = this.airport.gates.filter(gate => gate.kind === flight.kind);
      const eligible = stands.length ? stands : this.airport.gates;
      const exits = [];
      for (const connection of this.mappedRunwayConnections(end)) {
        const { runwayPoint, segment } = connection;
        const feet = (distance(end.threshold, runwayPoint) - touchdownDistance) * feetPerUnit;
        // A custom runway may have its only connection behind touchdown.
        if ((feet <= 0 && !this.airport.custom) || segment.stand) continue;
        const exit = this.mappedRunwayExit(connection, end, true);
        if (!exit.length) continue;
        const turn = Math.abs(angleDifference(compassHeading(runwayPoint, exit.at(-1)), heading));
        const speed = turn <= 45 ? 40 : turn <= 65 ? 26 : 16;
        const canTurn = feet > 0 && turn <= 95 && feet >= stopFeet * (1 - (speed / groundSpeed) ** 2);
        const route = [runwayPoint, ...exit.filter(point => distance(point, runwayPoint) > 1e-6 * this.units)];
        const available = this.runwayExitAvailable(flight, route);
        exits.push({ route, taxiway: segment.taxiway, speed, canTurn, available, feet });
      }
      // First clear forward exit, otherwise slow down before backtracking.
      exits.sort((a, b) => Number(b.available) - Number(a.available) || Number(b.canTurn) - Number(a.canTurn)
        || (a.canTurn ? a.feet - b.feet : Math.abs(a.feet - stopFeet) - Math.abs(b.feet - stopFeet)));
      for (const { route, taxiway, speed, canTurn } of exits) {
        // Ignore disconnected spurs. The pilot must be able to reach a suitable
        // stand after vacating, even if the stand is currently occupied.
        const access = this.taxiAccessFrom(route.at(-1));
        if (!access || !eligible.some(gate => access.search.costs.has(this.taxiAttachment(gate)?.segment.first))) continue;
        if (canTurn) {
          const rounded = roundTaxiBends({ ...touchdown, kind: flight.kind }, route, this.units,
            (_, corner) => corner === route[0]);
          flight.landingExit = { taxiway, speed, point: rounded[0] };
          return rounded;
        }
        flight.landingExit = { taxiway, speed: 16, point: slowPoint };
        return [slowPoint, ...route];
      }
      return [rollout];
    }

    stoppedRunwayExitRoute(flight, end, preferredExitPosition = flight) {
      if (!this.taxiSegments.length) return [this.taxiSide(end, flight)];

      const connections = this.mappedRunwayConnections(end)
        .sort((a, b) => distance(preferredExitPosition, a.runwayPoint) - distance(preferredExitPosition, b.runwayPoint));
      let blockedExit;
      for (const connection of connections) {
        const exit = this.mappedRunwayExit(connection, end);
        if (!exit.length) continue;
        const route = [connection.runwayPoint, ...exit];
        if (flight.status !== "lined-up" || this.runwayExitAvailable(flight, route)) return route;
        blockedExit ??= route;
      }
      if (blockedExit) return blockedExit;
      const backtrack = (flight.takeoffLineup || []).slice().reverse();
      const exit = backtrack.findIndex(point => this.taxiConnectorIsClear(point, point) && this.taxiAttachment(point));
      return backtrack.slice(0, exit + 1);
    }

    serviceTaxiRoute(service, exit) {
      const origin = this.airport.custom && this.airport.serviceAccess?.[service];
      if (!origin || !exit.length) return null;
      const access = this.taxiAccessFrom(origin);
      const route = this.taxiRouteToPoint(access, this.taxiAttachment(exit.at(-1)));
      return route ? [...route, ...exit.slice(0, -1).reverse()] : null;
    }

    serviceRunwayRoute(end, target) {
      if (!this.airport.custom || !this.airport.serviceAccess?.operations) return null;
      return this.serviceTaxiRoute("operations", [target, ...this.stoppedRunwayExitRoute(target, end)]);
    }

    takeoffLineupRoute(flight, end) {
      if (flight.departureEntry) {
        const entry = this.runwayIntersections.get(end.id)?.get(flight.departureEntry.entryId);
        if (!entry || distance(entry.anchor, flight) > this.units * 0.01) return null;
        return [entry.taxiwayPoint, entry.runwayPoint];
      }
      if (!this.taxiSegments.length) return [end.threshold];
      const access = this.flightTaxiAccess(flight);
      if (!access) return null;

      let shortest = null;
      let shortestLength = Infinity;
      for (const { segment, taxiwayPoint, runwayPoint } of this.mappedRunwayConnections(end)) {
        const approach = this.taxiRouteToPoint(access, { segment, point: taxiwayPoint });
        if (!approach) continue;
        const route = [...approach, runwayPoint, end.threshold];
        const length = route.reduce((total, point, index) => total + distance(point, route[index - 1] || flight), 0);
        if (length < shortestLength) {
          shortest = route;
          shortestLength = length;
        }
      }
      return shortest;
    }

    isLiningUp(flight) {
      const status = flight.taxiHeldFrom ?? flight.status;
      return status === "lining-up" || (status === "taking-off" && flight.leg < (flight.takeoffLineup?.length ?? 2) - 1);
    }

    gateFor(kind, position, canReach = () => true, preferredGate) {
      const occupied = this.state.flights.filter(flight => flight !== position
        && STAND_STATUSES.has(flight.taxiHeldFrom ?? flight.status)).map(flight => flight.gate);
      const matches = this.airport.gates.filter(gate => gate.kind === kind);
      const eligible = matches.length ? matches : this.airport.gates;
      const radius = this.aircraftRadius(kind);
      const free = eligible.filter(gate => !occupied.includes(gate.id) && this.state.flights.every(other =>
        other === position || other.status === "handed-off" || other.altitude > altitudeRadius(other)
        || distance(gate, other) > radius + this.aircraftRadius(other.kind)) && canReach(gate));
      return free.find(gate => gate.id === preferredGate) ?? (position ? closest(free, position) : this.choose(free));
    }

    standTaxiPlan(flight) {
      const preferredGate = flight.direction === "departure" ? flight.gate : null;
      if (!this.taxiSegments.length) {
        const gate = this.gateFor(flight.kind, flight, undefined, preferredGate);
        return gate ? { gate, points: [gate] } : null;
      }

      const access = this.flightTaxiAccess(flight);
      if (!access) return null;
      const reachable = new Map();
      const gate = this.gateFor(flight.kind, flight, candidate => {
        const target = this.taxiAttachment(candidate);
        if (!target || !access.search.costs.has(target.segment.first)) return false;
        reachable.set(candidate, target);
        return true;
      }, preferredGate);
      if (!gate) return null;
      const points = this.taxiRouteToPoint(access, reachable.get(gate));
      return { gate, points: [...points, gate] };
    }

    pushbackPoint(flight) {
      const gate = this.airport.gates.find(gate => gate.id === flight.gate);
      if (gate?.taxiwayEntry) return gate.taxiwayEntry;
      if (this.taxiSegments.length) return this.taxiAttachment(flight)?.point;
      const length = (flight.kind === "ga" ? 14 : 22) * this.units;
      return offset(flight, flight.heading + 180, length);
    }

    callsignFor(kind, airline, id) {
      if (kind === "commercial") {
        const number = Math.floor(this.range(101, 4960));
        const candidate = airline.prefix + number;
        return this.state.flights.some(flight => flight.callsign === candidate)
          ? airline.prefix + (5000 + id)
          : candidate;
      }
      const nationalPrefixes = { EG: "G-", CY: "C-", ED: "D-", LF: "F-", EH: "PH-", Y: "VH-", RJ: "JA" };
      const region = Object.keys(nationalPrefixes).find(code => this.airport.icao.startsWith(code));
      const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ";
      if (region && region !== "RJ") {
        const suffix = Array.from({ length: nationalPrefixes[region].length === 3 ? 3 : 4 },
          (_, index) => letters[(Math.floor(this.range(0, letters.length)) + id + index) % letters.length]);
        return nationalPrefixes[region] + suffix.join("");
      }
      const number = 100 + (Math.floor(this.range(0, 899)) + id) % 900;
      const suffix = region === "RJ" ? "7" : this.choose(letters) + this.choose(letters);
      return (region ? "JA" : "N") + number + suffix;
    }

    spawnEmergencyIncident() {
      if (this.initialArrivals || this.state.gameOver) return null;
      const kind = this.choose(["ga", "commercial"]);
      if (!this.spawn("arrival", kind, { emergencyArrival: true })) return null;
      return this.state.flights.at(-1);
    }

    #seedOpeningDepartures() {
      for (const departureStatus of this.choose(OPENING_DEPARTURE_STATES)) {
        const kind = this.commercialTraffic && this.random() >= GA_TRAFFIC_CHANCE ? "commercial" : "ga";
        const options = { opening: true, departureStatus };
        if (this.spawn("departure", kind, options)) continue;
        const otherKind = kind === "ga" ? "commercial" : "ga";
        if (!this.commercialTraffic || !this.spawn("departure", otherKind, options)) break;
      }
    }

    #positionOpeningDeparture(flight, status) {
      if (!status || status === "at-gate") return;
      const entry = this.pushbackPoint(flight);
      if (!entry || !this.taxiAttachment(entry) || !this.taxiConnectorIsClear(entry, entry)
        || !this.taxiPointIsAvailable(flight, entry)) return;

      const taxiingFlight = { ...flight, ...entry, status: "ready-to-taxi" };
      const route = this.defaultRunwayTaxiRoute(taxiingFlight);
      if (!route) return;

      if (status === "holding-short" && !route.advance.length) {
        const end = this.ends.get(route.id);
        const hold = route.points.at(-1);
        const lineup = !this.clearanceReason(flight, end, "takeoff") && this.takeoffLineupRoute(hold, end);
        const next = lineup && lineup.find(point => distance(hold, point) > 1e-6 * this.units);
        if (next) {
          Object.assign(flight, { x: hold.x, y: hold.y, heading: compassHeading(hold, next), runway: route.id });
          this.transition(flight, "holding-short");
          return;
        }
      }

      Object.assign(flight, { x: entry.x, y: entry.y });
      this.transition(flight, "ready-to-taxi");
    }

    spawn(direction, kind, { allowTraining = true, emergencyArrival = false, devTraffic = false,
      opening = false, departureStatus } = {}) {
      if (this.state.gameOver) return false;
      const configuredRunways = this.state.activeRunways[direction].map(id => this.ends.get(id))
        .filter(end => emergencyArrival || devTraffic || this.runwayCondition(end.id) > CLOSED_RUNWAY_CONDITION);
      const openRunways = configuredRunways.filter(end => this.runwayAvailable(end.id));
      const runways = devTraffic || (direction === "arrival" && !openRunways.length) ? configuredRunways : openRunways;
      if (!runways.length) return false;
      const operation = direction === "arrival" ? "land" : "takeoff";
      const fitsActiveRunway = (type, kind) => runways.some(end => this.runwayFitsAircraft({ type, kind }, end, operation));
      if (!this.commercialTraffic) kind = "ga";
      let airlines = this.progression ? this.airlines : this.previewAirlines;
      if (kind === "commercial" && this.progression) {
        const active = this.progression.activeAirlines(this.airport.icao);
        airlines = airlines.filter(airline => active.includes(airline.prefix));
      }
      if (kind === "commercial") {
        airlines = airlines.filter(airline => airline.types.some(type => fitsActiveRunway(type, "commercial")));
        if (!airlines.length) kind = "ga";
      }
      const instrumentOnly = this.gaWeatherRestricted();
      const instrumentRated = kind === "ga" && (emergencyArrival || devTraffic || (opening && instrumentOnly)
        || (Boolean(this.progression) && this.random() < GA_INSTRUMENT_CHANCE));
      if (kind === "ga" && !instrumentRated && instrumentOnly) return false;
      const gate = direction === "departure"
        ? this.gateFor(kind, null, stand => !opening || this.pushbackPoint({ ...stand, gate: stand.id })) : null;
      if (direction === "departure" && !gate) return false;

      const flightNumber = this.nextFlightId++;
      const airline = kind === "commercial" ? this.choose(airlines) : null;
      const availableTypes = airline?.types || this.gaTypes;
      const fittingTypes = availableTypes.filter(type => fitsActiveRunway(type, kind));
      const types = emergencyArrival && !fittingTypes.length ? availableTypes : fittingTypes;
      if (!types.length) return false;
      let holdingSlot = 0;
      if (!gate) {
        const holdingSlots = new Set(this.state.flights.filter(flight => flight.direction === "arrival")
          .map(flight => flight.holdingSlot));
        while (holdingSlots.has(holdingSlot)) holdingSlot++;
      }
      const lane = holdingSlot % 4;
      const distanceFromThreshold = (this.initialArrivals
        ? 245 + 32 * lane + this.range(0, 30)
        : 900 + 56 * lane + this.range(0, 90)) * this.units;
      const training = kind === "ga" && direction === "arrival" && allowTraining && !emergencyArrival && this.state.touchAndGoEnabled
        && !this.initialArrivals && !this.gaWeatherRestricted() && !this.state.flights.some(flight =>
          flight.touchAndGoesRemaining !== undefined && flight.status !== "diverting" && !TERMINAL_STATUSES.has(flight.status))
        && this.random() < TOUCH_AND_GO_CHANCE;
      const callsign = this.callsignFor(kind, airline, flightNumber);
      const type = this.choose(types);
      const approach = gate ? null : this.arrivalRunwayFor({ kind, type, instrumentRated });
      const runwayAligned = this.initialArrivals || training || emergencyArrival || devTraffic;
      const position = gate || (runwayAligned
        ? offset(offset(approach.landingThreshold, approach.heading + 180, distanceFromThreshold),
          approach.heading + 90, (18 + 30 * lane) * this.units)
        : offset(this.sectorCenter, this.range(0, 360), distanceFromThreshold));
      const flight = this.#newFlight({ flightNumber, callsign, airline, direction, kind, type,
        instrumentRated, position, gate, approach, holdingSlot, training });
      if (gate) {
        this.startDepartureTimer(flight, opening ? this.firstArrivalDue : 0);
        if (opening) this.#positionOpeningDeparture(flight, departureStatus);
      } else if (training) {
        flight.touchAndGoesRemaining = this.choose([1, 2, 3]);
        this.setApproachRoute(flight);
      } else this.scheduleArrival(flight, approach);
      this.state.flights.push(flight);
      this.state.stats.peak = Math.max(this.state.stats.peak,
        this.state.flights.filter(item => !TERMINAL_STATUSES.has(item.status)).length);
      let announcement;
      if (flight.status === "ready-to-taxi") announcement = `Pushback complete from stand ${gate.id}. Request taxi.`;
      else if (flight.status === "holding-short") announcement = `Holding short of runway ${flight.runway}. Request takeoff.`;
      else if (gate) announcement = `At stand ${gate.id}. Ready for pushback.`;
      else if (training) announcement = `Joining the traffic pattern for runway ${approach.id}. Request touch-and-go practice (${flight.touchAndGoesRemaining} planned).`;
      else announcement = `Inbound for runway ${approach.id}.`;
      this.log(flight, announcement, "request");
      if (emergencyArrival) this.declareEmergency(flight);
      return true;
    }

    #newFlight({ flightNumber, callsign, airline, direction, kind, type, instrumentRated, position, gate, approach,
      holdingSlot = 0, training = false }) {
      const departure = direction === "departure";
      const holdingAltitude = 2600 + holdingSlot * 450;
      const flight = {
        id: `flight-${flightNumber}`,
        callsign,
        telephony: airline?.telephony,
        airline: airline?.name || "General aviation",
        airlineCode: airline?.prefix,
        instrumentRated,
        type,
        kind,
        direction,
        status: departure ? "at-gate" : "approaching",
        x: position.x,
        y: position.y,
        heading: departure ? (gate?.heading ?? 0) : compassHeading(position, approach.landingThreshold),
        targetHeading: null,
        bank: 0,
        altitude: departure ? 0 : training ? CIRCUIT_ALTITUDE : holdingAltitude,
        speed: departure ? 0 : kind === "ga" ? 95 : 155,
        gate: gate?.id || null,
        runway: approach?.id ?? null,
        route: [],
        approachMode: departure ? null : training ? "circuit" : "inbound",
        targetApproachSpeed: null,
        targetApproachAltitude: null,
        landingCleared: false,
        goAroundCount: 0,
        takeoffCleared: false,
        groundDeadline: null,
        groundPenaltyDue: null,
        groundPenalties: 0,
        taxiHeldFrom: null,
        wait: 0,
        phaseStarted: this.state.elapsed,
        holdingSlot,
        holdingAltitude,
        lane: holdingSlot % 4,
        leg: 0
      };
      if (!departure && !this.initialArrivals) this.initializeArrivalFuel(flight);
      return flight;
    }

    initializeArrivalFuel(flight) {
      flight.fuelReserveSeconds = ARRIVAL_FUEL_RESERVE;
      flight.fuelSeconds = ARRIVAL_FUEL_RESERVE + this.range(...ARRIVAL_FUEL_ALLOWANCE);
    }

    updateArrivalFuel(flight, dt) {
      if (this.initialArrivals || flight.direction !== "arrival" || flight.altitude <= 0 || flight.status === "handed-off") return;
      if (flight.fuelSeconds === undefined) this.initializeArrivalFuel(flight);
      flight.fuelSeconds = Math.max(0, flight.fuelSeconds - dt * FUEL_SECONDS_PER_SIM_SECOND);
      const minutes = Math.ceil(flight.fuelSeconds / 60);
      if (!flight.fuelWarning && flight.fuelSeconds <= flight.fuelReserveSeconds) {
        flight.fuelWarning = true;
        this.log(flight, `Minimum fuel. ${minutes} minutes remaining. Unable to accept further delay.`, "warning", "pilot");
      }
      if (flight.fuelEmergency || flight.fuelSeconds > FUEL_EMERGENCY_REMAINING) return;

      const crashAt = this.state.elapsed + flight.fuelSeconds / FUEL_SECONDS_PER_SIM_SECOND;
      const deadline = Math.max(this.state.elapsed, crashAt - FUEL_EMERGENCY_GRACE);
      if (pendingEmergency(flight)) {
        this.log(flight, `Fuel critical. ${minutes} minutes remaining. Request immediate landing.`, "emergency", "pilot");
      } else if (!this.declareEmergency(flight, { reason: "Fuel emergency", deadline, crashAt })) {
        return;
      }
      flight.fuelEmergency = true;
      const emergency = flight.emergency;
      emergency.deadline = Math.min(emergency.deadline, deadline);
      if (crashAt <= (emergency.crashAt ?? Infinity)) {
        emergency.crashAt = crashAt;
        emergency.crashReason = "Fuel exhaustion";
      }
    }

    #canStartRandomEmergency() {
      const state = this.state;
      const { gap } = INCIDENT_RATES[state.incidentRate];
      return state.elapsed >= AIRBORNE_EMERGENCY_GRACE && state.elapsed - this.lastIncidentAt >= gap
        && !state.flights.some(pendingEmergency);
    }

    #tickArrivalEmergencies() {
      const state = this.state;
      const { chance } = INCIDENT_RATES[state.incidentRate];
      if (this.initialArrivals || !chance) return;
      if (state.elapsed < this.arrivalEmergencyCheckAt) return;
      this.arrivalEmergencyCheckAt = state.elapsed + ARRIVAL_EMERGENCY_CHECK_INTERVAL;
      if (!this.#canStartRandomEmergency()) return;
      const arrivals = state.flights.filter(flight => flight.direction === "arrival" && !flight.emergency && flight.altitude > 0
        && (flight.status === "approaching" || flight.status === "going-around" || (flight.status === "landing" && flight.leg < 2)));
      if (arrivals.length && this.random() < chance && this.declareEmergency(this.choose(arrivals))) {
        this.lastIncidentAt = state.elapsed;
      }
    }

    #maybeReturnDeparture(flight) {
      const { departureEmergency } = INCIDENT_RATES[this.state.incidentRate];
      if (this.initialArrivals || this.state.gameOver || !departureEmergency
        || !this.#canStartRandomEmergency() || this.random() >= departureEmergency) return false;
      // At liftoff the normal climbing movement has not yet increased altitude.
      flight.altitude = Math.max(flight.altitude, 1);
      if (!this.declareEmergency(flight, { reason: this.choose(DEPARTURE_EMERGENCY_REASONS) })) return false;
      this.lastIncidentAt = this.state.elapsed;
      return true;
    }

    #returnDeparture(flight) {
      const departedRunway = this.runwaySurfaceKey(flight.runway);
      flight.direction = "arrival";
      flight.runway = this.arrivalRunwayFor(flight).id;
      flight.gate = null;
      flight.handoffDeadline = null;
      flight.holdingAltitude = flight.kind === "ga" ? 1200 : 2000;
      flight.goAroundRunway = departedRunway;
      flight.goAroundAt = this.state.elapsed;
      this.transition(flight, "approaching");
      this.continueStraight(flight, "vector");
    }

    declareEmergency(flight, { reason, deadline = this.state.elapsed + EMERGENCY_LANDING_TIME, crashAt } = {}) {
      if (!flight || flight.altitude <= 0 || flight.emergency || flight.status === "handed-off" || this.state.gameOver) return false;
      const returning = flight.direction === "departure";
      if (returning) {
        if (flight.status !== "climbing" && flight.status !== "handoff-ready") return false;
        this.#returnDeparture(flight);
      }
      reason ??= this.choose(EMERGENCY_REASONS);
      flight.emergency = {
        deadline,
        reason,
        crashAt: crashAt === undefined
          ? CRASH_PRONE_EMERGENCIES.has(reason) ? deadline + this.range(...EMERGENCY_CRASH_GRACE) : null
          : crashAt,
        status: "active",
        ...(returning && { returning: true })
      };
      delete flight.touchAndGoesRemaining;
      flight.touchAndGoActive = false;
      if (flight.approachMode === "circuit") flight.approachMode = "downwind";
      if (flight.status === "landing" && flight.leg < 2) {
        // Keep the already cleared final and stop on the runway for emergency services.
        const end = this.ends.get(flight.runway);
        flight.landingExit = null;
        flight.route = [...flight.route.slice(0, 2 - flight.leg), this.landingRollout(flight, end)];
      }
      this.stopGroundTimer(flight);
      const request = returning ? `Request return to runway ${flight.runway}. Maintaining heading for climb-out.`
        : flight.status === "diverting" ? "Request immediate handoff." : "Request priority full-stop landing.";
      const fuel = reason === "Fuel emergency" && Number.isFinite(flight.fuelSeconds)
        ? `${Math.ceil(flight.fuelSeconds / 60)} minutes of fuel remaining. ` : "";
      this.log(flight, `Declaring an emergency. ${reason}. ${fuel}${request}`, "emergency", "pilot");
      return true;
    }

    approachSpeedRange(flight) {
      const [min, max] = APPROACH_SPEED_LIMITS[flight.type] || (flight.kind === "ga" ? [65, 130] : [110, 210]);
      return { min, max, step: 5 };
    }

    approachAltitudeRange() {
      return APPROACH_ALTITUDE_LIMITS;
    }

    approachAltitudeTarget(flight) {
      return flight.targetApproachAltitude ?? flight.goAroundAltitude
        ?? (flight.touchAndGoesRemaining !== undefined && flight.approachMode !== "holding"
          ? CIRCUIT_ALTITUDE : flight.holdingAltitude ?? flight.altitude);
    }

    joinArrivalSequence(flight, cleared = false) {
      if (this.initialArrivals) return;
      const queue = this.state.flights.filter(other => other !== flight && other.runway === flight.runway && other.sequenceOrder);
      if (!cleared && !queue.length) return;
      if (!flight.sequenceOrder) {
        flight.sequenceOrder = this.nextArrivalSequence++;
        flight.arrivalSequence = queue.length + 1;
        if (queue.length) this.log(flight, `Join the approach sequence for runway ${flight.runway}.`);
      }
      if (cleared && pendingEmergency(flight)) flight.sequencePriority = true;
    }

    leaveArrivalSequence(flight) {
      if (!flight.sequenceOrder) return;
      if (flight.sequenceHold) flight.approachMode = flight.sequenceHold;
      flight.sequenceOrder = null;
      flight.sequencePriority = false;
      flight.arrivalSequence = null;
      flight.sequenceHold = null;
      flight.sequencingSpeed = null;
    }

    arrivalRunwayCommitted(flight) {
      if (flight.status === "landing" && (flight.leg < 2 || flight.touchAndGoActive)) return true;
      return flight.response?.runwayOccupied || (["landing", "runway-exit", "taxiing-in"].includes(flight.status)
        && this.groundPointOnRunway(flight));
    }

    arrivalSequenceTimes(flight) {
      const runway = this.ends.get(flight.runway);
      const scale = this.units * AIRCRAFT_MOVEMENT_SCALE;
      const finalPace = finalMotion(flight).pace * scale;
      if (this.arrivalRunwayCommitted(flight)) {
        const remaining = flight.status === "landing" && flight.leg === 0 ? distance(flight, runway.landingThreshold) : 0;
        return { approach: 0, final: remaining / finalPace };
      }
      if (flight.sequenceHold) return { approach: Infinity, final: 0 };
      const { pace, speed } = this.movement(flight);
      const nominalRadius = this.airTurnRadius(speed);
      let previous = flight;
      let length = 0;
      for (const waypoint of flight.route) {
        length += this.airLegLength(previous, waypoint, nominalRadius);
        previous = waypoint;
      }
      return {
        approach: length / (pace * scale),
        final: distance(previous, runway.landingThreshold) / finalPace
      };
    }

    resumeSequencedApproach(flight) {
      flight.approachMode = flight.sequenceHold;
      flight.sequenceHold = null;
      this.setApproachRoute(flight);
    }

    holdSequencedApproach(flight) {
      flight.sequenceHold = flight.approachMode;
      flight.approachMode = "holding";
      this.setApproachRoute(flight);
      this.log(flight, flight.landingCleared ? `Holding for spacing on runway ${flight.runway}.`
        : `Holding for landing clearance on runway ${flight.runway}.`, "request", "pilot");
    }

    updateArrivalSequences(dt = 0) {
      if (this.initialArrivals) return;
      const queues = new Map();
      for (const flight of this.state.flights) {
        if (!flight.sequenceOrder) continue;
        if (!this.state.activeRunways.arrival.includes(flight.runway)
          || (flight.status !== "approaching" && !this.arrivalRunwayCommitted(flight))) {
          this.leaveArrivalSequence(flight);
          continue;
        }
        if (!queues.has(flight.runway)) queues.set(flight.runway, []);
        queues.get(flight.runway).push(flight);
      }

      for (const queue of queues.values()) {
        // A manual speed can put a later clearance on final first. Once committed,
        // rank aircraft by progress to touchdown, with runway occupants ahead.
        const toTouchdown = f => f.status === "landing" && f.leg < 2 ? distance(f, f.touchdown) : 0;
        queue.sort((a, b) => {
          const first = this.arrivalRunwayCommitted(a);
          const second = this.arrivalRunwayCommitted(b);
          if (first && second) return toTouchdown(a) - toTouchdown(b) || a.sequenceOrder - b.sequenceOrder;
          return Number(Boolean(second)) - Number(Boolean(first))
            || Number(Boolean(b.sequencePriority)) - Number(Boolean(a.sequencePriority)) || a.sequenceOrder - b.sequenceOrder;
        });
        let earliest = 0;
        for (const [index, flight] of queue.entries()) {
          if (flight.arrivalSequence > index + 1 && flight.status === "landing" && flight.leg < 2) {
            this.log(flight, `Number ${index + 1} on final for runway ${flight.runway}.`, "system", "pilot");
          }
          flight.arrivalSequence = index + 1;
          if (flight.sequenceHold && index === 0 && flight.landingCleared) {
            this.resumeSequencedApproach(flight);
            this.log(flight, `Number one for runway ${flight.runway}. Continue approach.`);
          }
          let { approach, final } = this.arrivalSequenceTimes(flight);
          if (flight.status === "approaching" && !flight.sequenceHold && flight.targetApproachSpeed == null) {
            const { min } = this.approachSpeedRange(flight);
            const { speed } = this.movement(flight);
            const nominal = flight.kind === "ga" ? 95 : 155;
            const spacing = earliest - final;
            const target = spacing > 0 ? clamp(speed * approach / spacing, min, nominal) : nominal;
            const adjusted = speed + clamp(target - speed, -6 * dt, 6 * dt);
            flight.sequencingSpeed = adjusted < nominal ? adjusted : null;
            const leader = queue[index - 1];
            if (dt > 0 && leader && target === min && distance(flight, leader) < 70 * this.units) {
              this.holdSequencedApproach(flight);
              approach = Infinity;
              final = 0;
            }
          } else flight.sequencingSpeed = null;
          const wake = wakeClass(flight);
          earliest = Math.max(earliest, approach + final) + (wake === "super" || wake === "heavy" ? 18 : 12);
        }
      }
    }

    isStraightApproach(flight) {
      return flight.status === "going-around" || (flight.status === "approaching"
        && (flight.approachMode === "inbound" || flight.approachMode === "vector"));
    }

    isStraightFlight(flight) {
      return flight.status === "handoff-ready" || flight.status === "diverting" || this.isStraightApproach(flight);
    }

    continueStraight(flight, mode, heading = null) {
      flight.approachMode = mode;
      flight.approachFinal = null;
      flight.holdRoute = null;
      flight.targetHeading = heading;
      flight.turnPreview = null;
      flight.sectorExitWarning = false;
      this.setRoute(flight, []);
    }

    setApproachRoute(flight, repeatCircuit = false) {
      flight.targetHeading = null;
      flight.turnPreview = null;
      flight.sectorExitWarning = false;
      const end = this.ends.get(flight.runway);
      const threshold = end.landingThreshold;
      const heading = compassHeading(threshold, end.opposite);
      const radians = heading * Math.PI / 180;
      const axisX = Math.sin(radians);
      const axisY = -Math.cos(radians);
      const dx = flight.x - threshold.x;
      const dy = flight.y - threshold.y;
      const along = dx * axisX + dy * axisY;
      const lane = flight.lane || 0;
      const signedAcross = dy * axisX - dx * axisY;
      const epsilon = 1e-6 * this.units;
      const across = Math.abs(signedAcross) > epsilon ? Math.abs(signedAcross) : 0;
      const side = across && !repeatCircuit ? Math.sign(signedAcross) : flight.approachSide || -1;
      const point = (x, y) => ({
        x: threshold.x + x * axisX - y * side * axisY,
        y: threshold.y + x * axisY + y * side * axisX
      });
      flight.approachSide = side;

      const width = (82 + lane * 12) * this.units;
      const lead = 48 * this.units;
      const settleFraction = 0.55;
      let finalAlong = -(115 + lane * 12) * this.units;
      // Shorten final only when its two fixes will still be distinct.
      if (flight.approachMode === "direct" && !across && along < -AIR_ROUTE_EPSILON / settleFraction
          && Math.abs(angleDifference(flight.heading, heading)) <= 45) {
        finalAlong = Math.max(finalAlong, along, Math.min(-8 * this.units, along + lead));
      }
      const pattern = {
        along, across, heading, finalAlong, width, lead, point,
        midpoint: distance(threshold, end.opposite) / 2
      };

      if (flight.approachMode === "holding") {
        const hold = holdingRacetrack(pattern);
        flight.approachFinal = null;
        flight.holdRoute = hold.circuit;
        this.setAirRoute(flight, hold.route);
        return;
      }

      let route;
      if (repeatCircuit) {
        const crosswindAlong = 2 * pattern.midpoint + lead;
        route = [point(crosswindAlong, 0), point(crosswindAlong, width), point(finalAlong, width), point(finalAlong, 0)];
      } else if (flight.approachMode === "circuit" || flight.approachMode === "downwind") {
        route = downwindApproach(pattern, flight.heading);
      } else {
        route = flight.approachMode === "base" ? baseApproach(pattern) : directApproach(pattern);
      }
      const settledFinal = point(finalAlong + Math.min(48 * this.units, -finalAlong * settleFraction), 0);
      flight.approachFinal = settledFinal;
      flight.holdRoute = null;
      this.setAirRoute(flight, [...route, settledFinal]);
      if (!flight.route.length) this.finishRoute(flight);
    }

    setAirRoute(flight, points) {
      flight.route = curvedAirRoute(flight, points, this.airTurnRadius(this.movement(flight).speed));
      flight.leg = 0;
    }

    setRoute(flight, route) {
      let current = flight;
      const threshold = this.units * (GROUND_WAYPOINT_STATUSES.has(flight.status) ? 1e-6 : 0.4);
      const points = route.filter(point => {
        if (distance(current, point) < threshold) return false;
        current = point;
        return true;
      });
      if (MOVING_TAXI_STATUSES.has(flight.status) || flight.status === "emergency-escort") {
        const firstStraight = points.findIndex(point => !point.taxiBend);
        const prefixLength = firstStraight < 0 ? points.length : firstStraight;
        const prefix = points.slice(0, prefixLength);
        const rounded = roundTaxiBends(prefix.at(-1) ?? flight, points.slice(prefixLength), this.units,
          (entry, corner, exit) => this.taxiConnectorIsClear(entry, corner)
            && this.taxiConnectorIsClear(corner, exit) && this.taxiConnectorIsClear(entry, exit));
        flight.route = [...prefix, ...rounded];
      } else flight.route = points;
      flight.leg = 0;
      flight.crossingClearances = null;
      flight.runwayHold = null;
      if (points.length) this.planRunwayHold(flight);
    }

    transition(flight, status, route = []) {
      if (flight.status === "going-around" && status !== "going-around") {
        flight.missedApproachReason = null;
        flight.goAroundAltitude = null;
      }
      flight.status = status;
      flight.taxiFollowing = null;
      flight.taxiWaitingFor = null;
      flight.taxiCrossing = null;
      flight.phaseStarted = this.state.elapsed;
      flight.wait = 0;
      this.setRoute(flight, route);
    }

    startGoAround(flight, reason = null, heading = null) {
      this.leaveArrivalSequence(flight);
      flight.landingExit = null;
      flight.landingCleared = false;
      flight.touchAndGoActive = false;
      flight.targetApproachAltitude = null;
      flight.goAroundCount = (flight.goAroundCount ?? 0) + 1;
      this.state.stats.goArounds++;
      const divert = flight.goAroundCount >= GO_AROUNDS_BEFORE_DIVERSION;
      if (reason) {
        const onward = heading === null ? "present heading" : `heading ${String(heading || 360).padStart(3, "0")}`;
        this.log(flight, `Missed approach. ${reason} ${divert ? "Going around." : `Going around on ${onward}.`}`, "missed", "pilot");
      } else {
        const instruction = divert ? "" : " Maintain present heading.";
        this.log(flight, `Go around runway ${flight.runway}.${instruction}`, "warning");
      }
      if (divert) {
        this.startDiversion(flight, { charge: !reason });
        return;
      }

      flight.missedApproachReason = reason;
      flight.goAroundAt = this.state.elapsed;
      flight.goAroundRunway = this.runwaySurfaceKey(flight.runway);
      const holdingAltitude = flight.holdingAltitude ?? flight.altitude;
      flight.goAroundAltitude = Math.max(holdingAltitude, Math.min(flight.altitude + 220, holdingAltitude + 220));
      this.transition(flight, "going-around");
      this.continueStraight(flight, "vector", heading);
      flight.speed = this.movement(flight).speed;
    }

    startDiversion(flight, { instructed = false, charge = instructed } = {}) {
      this.leaveArrivalSequence(flight);
      const alternate = root.AirstryAirports?.findAlternate?.(this.airport, {
        minimumRunwayFeet: minimumRunway(flight.type, flight.kind),
        commercial: flight.kind === "commercial"
      });
      flight.diversion = alternate ?? { icao: "", name: "", heading: flight.heading };
      const restriction = charge && this.visibilityRestriction(flight, "land");
      const penalized = charge && !restriction && Boolean(this.progression);
      flight.diversion.reason = restriction ? restriction.reason : instructed ? "Tower instructed diversion." : "Third go-around.";
      flight.diversion.penalized = penalized;
      flight.runway = null;
      flight.goAroundRunway = null;
      flight.holdingSlot = null;
      flight.landingCleared = false;
      flight.touchAndGoActive = false;
      flight.targetApproachSpeed = null;
      flight.targetApproachAltitude = null;
      this.stopGroundTimer(flight);
      this.transition(flight, "diverting");
      this.continueStraight(flight, null, flight.diversion.heading);
      flight.speed = this.movement(flight).speed;
      const destination = alternate ? `${alternate.name} (${alternate.icao})` : "an alternate airfield";
      const instruction = instructed ? `Divert to ${destination}.` : `Diverting to ${destination} after three go-arounds.`;
      const cost = restriction ? ` ${restriction.waiver}.` : penalized ? " Diversion penalty applied." : "";
      this.log(flight, `${instruction}${cost} ${instructed ? "Hand off to Center." : "Request handoff."}`, "diversion", instructed ? "tower" : "pilot");
      if (penalized) this.progression.recordDiversion(this.airport.icao, flight);
    }

    runwayFitsAircraft(flight, end, operation) {
      const requiredLength = minimumRunway(flight.type, flight.kind);
      const minimumLength = flight.kind === "ga" && this.longestRunway < 700 ? this.longestRunway : requiredLength;
      const length = runwayLength(end.runway);
      const available = operation === "land" && end.threshold.landingThreshold
        ? length * distance(end.landingThreshold, end.opposite) / distance(end.threshold, end.opposite) : length;
      return !length || available >= minimumLength;
    }

    clearanceReason(flight, end, operation) {
      const airportHold = this.airportMovementHoldReason();
      if (airportHold) return airportHold;
      const closure = this.runwayClosureReason(end.id);
      if (closure) return closure;
      if (!this.runwayFitsAircraft(flight, end, operation)) return `${end.id} is too short for ${flight.type}.`;
      const visibility = this.visibilityClearanceReason(flight, operation);
      if (visibility) return visibility;

      const wind = this.windFor(end.id);
      if (wind.headwind < -10) return `Tailwind exceeds 10 kt on runway ${end.id}.`;
      const crosswindLimit = flight.kind === "ga" ? 19 : 31;
      if (wind.crosswind > crosswindLimit) return `Crosswind exceeds ${crosswindLimit} kt for ${flight.type}.`;
      return "";
    }

    missedApproachClearanceReason(flight) {
      const surface = this.runwaySurface(flight.goAroundRunway);
      if (!surface) return "";
      // Keep the missed clearance protected through pattern and runway changes.
      const ahead = offset(flight, flight.heading,
        this.movement(flight).pace * this.units * AIRCRAFT_MOVEMENT_SCALE * GO_AROUND_CLIMBOUT_SECONDS);
      const stillClimbingOut = this.state.elapsed - flight.goAroundAt < GO_AROUND_CLIMBOUT_SECONDS;
      if (stillClimbingOut || clipRunwayFootprint({ from: 0, to: 1 }, surface, flight, ahead, GO_AROUND_RUNWAY_MARGIN * this.units)) {
        return flight.emergency?.returning && !flight.goAroundCount
          ? "Wait for the aircraft to climb clear of its departure runway."
          : "Wait for the aircraft to climb clear of the missed approach runway.";
      }
      return "";
    }

    landingClearanceReason(flight, runway, direct = false) {
      const missedApproach = this.missedApproachClearanceReason(flight);
      if (missedApproach) return missedApproach;
      if (!this.state.activeRunways.arrival.includes(runway)) return "Choose an active arrival runway.";
      const airportHold = this.airportMovementHoldReason();
      if (airportHold) return airportHold;
      const closure = this.runwayClosureReason(runway);
      if (closure) return closure;
      if (flight.runway === runway && flight.landingCleared) return direct ? "" : "Landing clearance already issued.";
      return this.clearanceReason(flight, this.ends.get(runway), "land");
    }

    canClearLanding(flightId, runway, direct = false) {
      const flight = this.state.flights.find(item => item.id === flightId);
      return !this.state.gameOver && Boolean(flight) && ["approaching", "going-around"].includes(flight.status)
        && !this.landingClearanceReason(flight, runway ?? flight.runway, direct);
    }

    runwayDisruptionReason(flight, end, operation) {
      const { speed, gust } = this.state.weather;
      const strongestWind = Math.max(speed, gust);
      const { crosswind } = this.windFor(end.id);
      const crosswindLimit = flight.kind === "ga" ? 19 : 31;
      const strength = clamp((strongestWind - 24) / 26, 0, 1);
      const crosswindRisk = clamp((crosswind / crosswindLimit - 0.65) / 0.35, 0, 1);
      const gustRisk = clamp((strongestWind - speed - 6) / 18, 0, 1);
      const windRisk = (0.12 * strength + 0.15 * crosswindRisk + 0.07 * gustRisk)
        * (operation === "takeoff" ? 0.8 : 1);
      const condition = this.runwayCondition(end.id);
      const pavementRisk = operation === "land" && condition <= POOR_RUNWAY_CONDITION
        ? 0.12 + (POOR_RUNWAY_CONDITION - condition) * 0.014 : 0;
      const risk = windRisk + (1 - windRisk) * pavementRisk;
      if (!risk) return "";
      // Keep one draw per clearance while wind and runway conditions change.
      flight.windEventRoll ??= this.random();
      if (flight.windEventRoll >= risk) return "";
      if (flight.windEventRoll >= windRisk) return `Poor runway surface on ${end.id}.`;
      const conditions = gustRisk ? (crosswindRisk ? "Crosswind gusts" : "Wind gusts")
        : (crosswindRisk ? "Strong crosswinds" : "Strong winds");
      const maneuver = operation === "takeoff" ? "the takeoff roll" : "the approach";
      return `${conditions} disrupted ${maneuver}.`;
    }

    takeoffClearanceReason(flight) {
      const end = this.ends.get(flight.runway);
      if (!end || !this.state.activeRunways.departure.includes(end.id)) return "The active departure runway changed.";
      const reason = this.clearanceReason(flight, end, "takeoff");
      if (reason) return reason;
      if (flight.departureEntry) {
        const entry = this.runwayIntersections.get(end.id).get(flight.departureEntry.entryId);
        if (!entry) return "The assigned intersection is no longer connected. Assign a new entry.";
        if (entry.destination.remainingFeet < minimumRunway(flight.type, flight.kind)) {
          return `Insufficient runway at ${entry.destination.taxiway} for ${flight.type}. Assign a different entry.`;
        }
      }
      if ((flight.taxiHeldFrom ?? flight.status) !== "holding-short" || flight.route.length) return "";
      return this.takeoffLineupRoute(flight, end) ? "" : "No mapped taxiway leads onto the runway.";
    }

    departureWakeAdvisory(flight) {
      if (flight.direction !== "departure" || !flight.runway) return null;
      const followingClass = wakeClass(flight);
      const wakes = this.departureWakes.get(flight.runway) || [];
      let strongest = null;
      let secondsLeft = 0;
      for (const wake of wakes) {
        if (wake.flightId === flight.id) continue;
        const window = WAKE_WINDOWS[wake.aircraftClass][followingClass];
        const remaining = window - (this.state.elapsed - wake.time);
        if (remaining <= 0) continue;
        secondsLeft = Math.max(secondsLeft, remaining);
        const strength = remaining / window;
        if (!strongest || strength > strongest.strength) strongest = { ...wake, strength };
      }
      return strongest && { ...strongest, secondsLeft };
    }

    registerDepartureWake(flight) {
      if (this.initialArrivals) return;
      const advisory = this.departureWakeAdvisory(flight);
      const time = this.state.elapsed;
      const wakes = (this.departureWakes.get(flight.runway) || []).filter(wake => time - wake.time < LONGEST_WAKE_WINDOW);
      wakes.push({ flightId: flight.id, callsign: flight.callsign, aircraftClass: wakeClass(flight), time });
      this.departureWakes.set(flight.runway, wakes);
      if (!advisory || (advisory.strength < 0.65 && this.random() >= advisory.strength ** 2)) return;
      flight.wakeEncounter = {
        callsign: advisory.callsign, aircraftClass: advisory.aircraftClass,
        until: time + 4 + 9 * advisory.strength, climbFactor: 0.72 - 0.52 * advisory.strength
      };
      this.log(flight, `Encountering wake turbulence from ${advisory.callsign}. Reducing climb rate.`, "warning", "pilot");
    }

    wakeClimbFactor(flight) {
      const encounter = flight.wakeEncounter;
      return encounter?.until > this.state.elapsed ? encounter.climbFactor : 1;
    }

    checkRunwayRollIncident(flight, end, departure) {
      const checked = departure ? "takeoffConfigurationChecked" : "landingIncidentChecked";
      const { excursion, standReturn, takeoffWarning } = INCIDENT_RATES[this.state.incidentRate];
      if (flight[checked] || flight.groundIncident || flight.emergency || this.initialArrivals || !excursion) return;
      flight[checked] = true;
      const roll = this.random();
      if (roll < excursion) {
        this.startRunwayExcursion(flight, end, this.random() < 0.5 ? "overrun" : "veer-off", departure);
      } else if (roll < excursion + standReturn) {
        this.requestStandReturn(flight);
      } else if (departure && roll < excursion + standReturn + takeoffWarning) {
        this.rejectTakeoff(flight, end, "Takeoff configuration warning.");
      }
    }

    startRunwayExcursion(flight, end, kind, departure) {
      const heading = compassHeading(end.threshold, end.opposite);
      const { pace, speed } = this.movement(flight);
      const length = distance(end.threshold, end.opposite);
      const overrun = kind === "overrun";
      const side = this.random() < 0.5 ? -90 : 90;
      const center = offset(flight, heading, Math.min(length * 0.16, 25 * this.units));
      const stop = overrun ? offset(end.opposite, heading, 14 * this.units)
        : offset(center, heading + side, (end.runway.widthWorld || 9 * this.units) / 2 + 8 * this.units);
      const title = overrun ? "Runway overrun" : "Veered off runway";
      const reason = overrun ? "Unable to stop before the runway end." : "Loss of directional control during the roll.";
      const phase = departure ? "takeoff" : "landing";
      flight.groundIncident = { kind, title, reason: `${reason} During ${phase} on runway ${end.id}.` };
      flight.landingExit = null;
      flight.braking = { pace, speed, distance: distance(flight, stop) };
      flight.takeoffCleared = false;
      flight.touchAndGoActive = false;
      flight.touchAndGoesRemaining = 0;
      this.leaveArrivalSequence(flight);
      this.stopGroundTimer(flight);
      this.transition(flight, "runway-excursion", [stop]);
      this.log(flight, `${title} during ${phase} on runway ${end.id}. Runway closed. Request emergency services.`, "emergency", "pilot");
    }

    requestStandReturn(flight) {
      const reason = `${this.choose(STAND_RETURN_REASONS)}.`;
      flight.groundIncident = { kind: "stand-return", title: "Return to stand requested", reason };
      const cancelled = flight.takeoffCleared;
      flight.takeoffCleared = false;
      if (flight.status === "lined-up") {
        this.log(flight, `${reason} Request clearance to vacate runway ${flight.runway} and return to stand.`, "warning", "pilot");
      } else if (flight.status === "taking-off") {
        this.rejectTakeoff(flight, this.ends.get(flight.runway), `${reason} Request return to stand after vacating.`);
      } else if (flight.status === "landing") {
        if (flight.touchAndGoActive) this.makeFullStop(flight, this.ends.get(flight.runway));
        this.log(flight, `${reason} Request priority taxi to stand once clear of the runway.`, "warning", "pilot");
      } else if (flight.status === "pushing-back" || flight.status === "vacating-runway") {
        this.log(flight, `${reason} Request return to stand once clear.`, "warning", "pilot");
      } else {
        this.holdForStandReturn(flight, `${cancelled ? "Takeoff clearance cancelled. " : ""}${reason} `);
      }
      this.stopGroundTimer(flight);
    }

    holdForStandReturn(flight, message = "") {
      const bend = flight.route[0]?.taxiBend;
      this.transition(flight, "stand-return-requested", bend ? flight.route.filter(point => point.taxiBend === bend) : []);
      flight.taxiHeldFrom = null;
      flight.runwayQueueRoute = null;
      flight.speed = 0;
      this.log(flight, `${message}Holding position. Request taxi to stand.`, "warning", "pilot");
    }

    checkTaxiIncident(flight, dt) {
      const { taxiFault } = INCIDENT_RATES[this.state.incidentRate];
      if (this.initialArrivals || !taxiFault || flight.groundIncident || flight.emergency || this.state.airportIncident) return;
      if (!TAXI_STATUSES.has(flight.status) && flight.status !== "pushing-back" && flight.status !== "lined-up"
        && !(flight.status === "holding-short" && flight.route.length)) return;
      if (this.random() >= taxiFault * dt) return;
      if (flight.status === "lined-up" || !this.groundPointOnRunway(flight)) this.requestStandReturn(flight);
    }

    getActions(flightId) {
      if (this.state.gameOver) return [];
      const flight = this.state.flights.find(item => item.id === flightId);
      if (!flight) return [];
      const active = this.state.activeRunways;
      const action = (id, label, reason) => {
        if (AIRPORT_HOLD_ACTIONS.has(id)) reason = this.airportMovementHoldReason() || reason;
        return { id, label, enabled: !reason, ...(reason ? { reason } : {}) };
      };
      const cancelTakeoff = () => (flight.taxiHeldFrom ?? flight.status) === "lining-up"
        ? action("cancel-line-up", "Cancel line-up") : action("cancel-takeoff", "Cancel takeoff");
      const cancelLanding = () => action("cancel-land", "Cancel landing clearance");
      const vfrBlocked = this.vfrWeatherBlocked(flight);
      const canDefer = vfrBlocked && flight.direction === "departure" && !flight.weatherDeferred;
      const defer = (label, reason) => canDefer ? [action("defer-departure", label, reason)] : [];
      const divert = () => ({ ...action("divert", "Divert aircraft"), weatherWaiver: this.visibilityRestriction(flight, "land") });
      const toStand = label => action("taxi-in", label, this.standTaxiPlan(flight) ? "" : "No reachable stands available.");
      const heldCanReroute = flight.status === "taxi-held" && this.canAssignTaxi(flight);
      const returnToStand = flight.direction === "departure"
        && (heldCanReroute || RETURN_TO_STAND_STATUSES.has(flight.taxiHeldFrom ?? flight.status))
        ? canDefer ? defer("Return to stand and defer", this.standTaxiPlan(flight) ? "" : "No reachable stands available.")
          : [toStand("Return to stand")] : [];
      switch (flight.status) {
        case "stand-return-requested":
          return [toStand(flight.direction === "departure" ? "Return to stand" : "Taxi to stand")];
        case "at-gate": {
          const cancelDeparture = { ...action("cancel-departure", "Cancel departure"),
            weatherWaiver: this.visibilityRestriction(flight, "takeoff") };
          if (flight.weatherDeferred) return [cancelDeparture];
          return [action("pushback", "Clear pushback", vfrBlocked ? "VFR operations suspended by weather."
            : this.pushbackPoint(flight) ? "" : "This stand has no mapped taxiway connection."),
            ...defer("Defer departure"), cancelDeparture];
        }
        case "pushing-back":
          return defer("Return to stand and defer");
        case "ready-to-taxi":
        case "at-taxi-point":
          return [action("taxi", "Clear taxi"), ...(flight.direction === "arrival" ? [toStand("Taxi to stand")] : returnToStand)];
        case "taxiing-out":
          return [flight.takeoffCleared ? cancelTakeoff()
            : action("takeoff", "Clear takeoff", this.takeoffClearanceReason(flight)), action("hold-taxi", "Hold position"), ...returnToStand];
        case "taxiing-in":
          return [action("hold-taxi", "Hold position"), ...defer("Defer at stand")];
        case "taxiing-to-point":
          return [action("hold-taxi", "Hold position"), ...returnToStand];
        case "vacating-runway":
          return [action("hold-taxi", "Hold position"), ...defer("Return to stand and defer")];
        case "returning-to-hold":
          return defer("Return to stand and defer");
        case "taxi-held": {
          const alternatives = heldCanReroute ? [action("taxi", "Clear taxi")] : [];
          const stand = flight.direction === "arrival" && heldCanReroute ? [toStand("Taxi to stand")]
            : flight.taxiHeldFrom === "vacating-runway" ? defer("Return to stand and defer")
              : flight.taxiHeldFrom === "taxiing-in" ? defer("Defer at stand") : returnToStand;
          if (flight.runwayHold?.waiting) {
            const { runway } = flight.runwayHold;
            const cross = action("cross-runway", `Cross ${runway}`, this.runwayClosureReason(runway));
            if (flight.taxiHeldFrom === "emergency-escort") return [cross];
            if (this.isLiningUp(flight)) return [cross, cancelTakeoff(), ...alternatives, ...stand];
            return [cross, ...(flight.takeoffCleared ? [cancelTakeoff()] : []), ...alternatives, ...stand];
          }
          const onDepartureRoute = flight.direction === "departure" && active.departure.includes(flight.runway)
            && (flight.taxiHeldFrom === "taxiing-out" || flight.taxiHeldFrom === "holding-short");
          const takeoff = flight.takeoffCleared ? [cancelTakeoff()]
            : onDepartureRoute ? [action("takeoff", "Clear takeoff", this.takeoffClearanceReason(flight))] : [];
          return [action("resume-taxi", "Resume taxi"), ...takeoff, ...alternatives, ...stand];
        }
        case "holding-short": {
          const actions = [];
          if (active.departure.includes(flight.runway)) {
            const reason = this.takeoffClearanceReason(flight);
            actions.push(flight.takeoffCleared ? cancelTakeoff() : action("takeoff", "Clear takeoff", reason));
            if (!flight.route.length && !flight.takeoffCleared) actions.push(action("line-up", "Line up and wait", reason));
          }
          if (flight.route.length) actions.push(action("hold-taxi", "Hold position"));
          if (this.canAssignTaxi(flight)) actions.push(action("taxi", "Clear taxi"));
          return [...actions, ...returnToStand];
        }
        case "lined-up":
        case "takeoff-rejected": {
          const reason = flight.vacateRoute?.length ? "" : "No mapped runway exit available.";
          const vacate = action("vacate-runway", "Vacate runway", reason);
          if (flight.groundIncident) return [vacate];
          const release = flight.status === "lined-up"
            ? [action("takeoff", "Clear takeoff", this.takeoffClearanceReason(flight))] : [];
          return [...release, vacate, ...defer("Vacate runway and defer", reason)];
        }
        case "lining-up":
        case "taking-off":
          return this.isLiningUp(flight) && flight.takeoffHoldPoint ? [cancelTakeoff(), ...defer("Return to stand and defer")] : [];
        case "approaching":
        case "going-around": {
          const diversion = divert();
          // Visibility and VFR restrictions apply to every runway. Keep an
          // existing landing clearance cancellable, even as weather changes.
          if (diversion.weatherWaiver && !flight.landingCleared) return [diversion];
          const actions = [action("approach", "Assign approach"), action("approach-speed", "Set approach speed"),
            action("approach-altitude", "Set approach altitude"), action("vector", "Assign heading")];
          if (flight.targetApproachSpeed != null) actions.push(action("resume-spacing", "Resume automatic spacing"));
          if (active.arrival.length > 1) actions.unshift(action("arrival-runway", "Assign arrival runway"));
          if (flight.status === "approaching") actions.unshift(action("go-around", "Go around"));
          if (flight.landingCleared) actions.unshift(cancelLanding());
          else {
            const reason = this.landingClearanceReason(flight, flight.runway);
            actions.unshift(action("land", flight.touchAndGoesRemaining > 0 ? "Clear touch-and-go" : "Clear to land", reason));
          }
          return [...actions, diversion];
        }
        case "landing":
          return flight.altitude > 0 && flight.leg < 2 ? [action("go-around", "Go around"), cancelLanding(), divert()] : [];
        case "runway-exit":
          return [toStand("Taxi to stand")];
        case "climbing":
        case "handoff-ready":
          return [action("handoff", "Hand off to departure")];
        case "diverting":
          return [action("handoff", "Hand off diversion")];
        default:
          return [];
      }
    }

    startRunwayEntry(flight, end, lineUpOnly = false) {
      const lineup = flight.status === "lined-up" ? [] : this.takeoffLineupRoute(flight, end);
      if (!lineup) return false;
      flight.takeoffCleared = false;
      flight.takeoffHoldPoint = { x: flight.x, y: flight.y };
      flight.vacateRoute = null;
      if (lineUpOnly) {
        this.transition(flight, "lining-up", lineup);
        flight.takeoffLineup = [flight.takeoffHoldPoint, ...flight.route];
        return true;
      }
      // Start the roll where the selected taxiway meets the centreline.
      // Reserve the last fifth of the aircraft's minimum field length as margin.
      const start = lineup.at(-1) ?? flight;
      const rollDistance = Math.max(flight.kind === "ga" ? 0.38 : 0.64, flight.departureEntry
        ? 0.8 * minimumRunway(flight.type, flight.kind) / flight.departureEntry.remainingFeet : 0);
      flight.windEventRoll = null;
      flight.takeoffConfigurationChecked = false;
      this.transition(flight, "taking-off", [...lineup, moveBetween(start, end.opposite, rollDistance)]);
      flight.takeoffLineup = [flight.takeoffHoldPoint, ...flight.route.slice(0, -1)];
      return true;
    }

    rejectTakeoff(flight, end, reason) {
      const { pace, speed } = this.movement(flight);
      const runwayRemaining = distance(flight, end.opposite);
      const stoppingDistance = Math.min(runwayRemaining, pace * this.units * AIRCRAFT_MOVEMENT_SCALE * 2);
      const stop = moveBetween(flight, end.opposite, runwayRemaining ? stoppingDistance / runwayRemaining : 0);
      flight.takeoffCleared = false;
      flight.takeoffHoldPoint = null;
      flight.rejectedTakeoffReason = reason;
      flight.braking = { pace, speed, distance: stoppingDistance };
      this.transition(flight, "rejecting-takeoff", [stop]);
      this.log(flight, `Takeoff rejected. ${reason} Stopping on runway ${end.id}.`, "rejected", "pilot");
      if (!flight.route.length) this.finishRoute(flight);
    }

    cancelPendingTakeoff(flight, reason = "") {
      flight.takeoffCleared = false;
      const message = `Takeoff clearance cancelled. Hold short of runway ${departureRunwayName(flight)}.`;
      this.log(flight, reason ? `${message} ${reason}` : message, reason ? "warning" : "clearance");
    }

    cancelTakeoff(flight, reason = "") {
      if (flight.takeoffCleared) {
        this.cancelPendingTakeoff(flight, reason);
        return;
      }

      if (flight.status === "taxi-held") this.resumeTaxi(flight);
      const instruction = flight.status === "lining-up" ? "Line-up" : "Takeoff clearance";
      const returnRoute = (flight.takeoffLineup || [flight.takeoffHoldPoint]).slice(0, flight.leg + 1).reverse();
      flight.takeoffHoldPoint = null;
      flight.takeoffLineup = null;
      this.transition(flight, "returning-to-hold", returnRoute);
      const message = `${instruction} cancelled. Hold short of runway ${departureRunwayName(flight)}.`;
      this.log(flight, reason ? `${message} ${reason}` : message, reason ? "warning" : "clearance");
      if (!flight.route.length) this.finishRoute(flight);
    }

    resumeTaxi(flight) {
      flight.status = flight.taxiHeldFrom;
      flight.taxiHeldFrom = null;
      flight.phaseStarted = this.state.elapsed;
      flight.wait = 0;
    }

    discardHeldTaxi(flight) {
      if (flight.status !== "taxi-held") return;
      if (this.isLiningUp(flight)) {
        flight.takeoffLineup = null;
        flight.takeoffHoldPoint = null;
      }
      if (flight.taxiHeldFrom === "vacating-runway") {
        flight.gate = null;
        flight.vacateRoute = null;
        this.log(flight, `Runway ${flight.runway} vacated.`, "request", "pilot");
      }
      flight.taxiHeldFrom = null;
      flight.retryFromStand = false;
    }

    sendToStand(flight, deferred = false) {
      const plan = this.standTaxiPlan(flight);
      if (!plan) return false;
      const { gate, points } = plan;
      const returning = flight.direction === "departure";
      const cancelled = flight.takeoffCleared;
      this.discardHeldTaxi(flight);
      flight.gate = gate.id;
      flight.retryFromStand = returning && !flight.groundIncident && (deferred || !flight.rejectedTakeoffReason);
      flight.weatherDeferred = deferred;
      flight.rejectedTakeoffReason = null;
      flight.takeoffCleared = false;
      flight.runwayQueueRoute = null;
      flight.departureEntry = null;
      flight.taxiway = null;
      if (returning) flight.runway = null;
      this.transition(flight, "taxiing-in", points);
      const message = `${returning ? "Return" : "Taxi"} to stand ${gate.id}${deferred ? " and defer departure" : ""}.`
        + this.crossingInstruction(flight);
      this.log(flight, cancelled ? `Takeoff clearance cancelled. ${message}` : message);
      if (!flight.route.length) this.finishRoute(flight);
      return true;
    }

    vacateRunway(flight) {
      // A departure can advance to the stop bar during a long wait on the runway.
      if (flight.status === "lined-up" && !this.runwayExitAvailable(flight, flight.vacateRoute)) {
        flight.vacateRoute = this.stoppedRunwayExitRoute(flight, this.ends.get(flight.runway));
      }
      this.transition(flight, "vacating-runway", flight.vacateRoute);
      this.log(flight, `Vacate runway ${flight.runway} at the assigned exit.` + this.crossingInstruction(flight));
      if (!flight.route.length) this.finishRoute(flight);
    }

    deferDeparture(flight) {
      const status = flight.taxiHeldFrom ?? flight.status;
      switch (status) {
        case "at-gate":
          flight.weatherDeferred = true;
          this.stopGroundTimer(flight);
          this.log(flight, `Defer departure. Remain at stand ${flight.gate} until VFR conditions return.`);
          return true;
        case "pushing-back":
        case "returning-to-hold":
        case "vacating-runway":
        case "taxiing-in":
          flight.weatherDeferred = true;
          if (flight.status === "taxi-held" && !flight.runwayHold?.waiting) this.resumeTaxi(flight);
          this.log(flight, status === "taxiing-in" ? "Continue to stand. Defer departure until VFR conditions return."
            : "Return to stand when clear. Defer departure until VFR conditions return.");
          return true;
        case "lining-up":
        case "taking-off":
          flight.weatherDeferred = true;
          this.cancelTakeoff(flight);
          return true;
        case "lined-up":
        case "takeoff-rejected":
          flight.weatherDeferred = true;
          this.vacateRunway(flight);
          return true;
        default:
          return this.sendToStand(flight, true);
      }
    }

    returnDeferredDeparture(flight) {
      if (!flight.weatherDeferred) return false;
      if (this.sendToStand(flight, true)) return true;
      flight.weatherDeferred = false;
      this.log(flight, "No reachable stand available. Hold position and request taxi.", "warning", "pilot");
      return false;
    }

    clearTaxiToRunway(flight, { id: runway, points, advance, via, entry }) {
      const cancelled = flight.takeoffCleared ? "Takeoff clearance cancelled. " : "";
      this.discardHeldTaxi(flight);
      flight.weatherDeferred = false;
      flight.runway = runway;
      flight.departureEntry = entry ?? null;
      flight.taxiway = null;
      flight.rejectedTakeoffReason = null;
      flight.takeoffCleared = false;
      flight.runwayQueueRoute = advance;
      this.transition(flight, "taxiing-out", points);
      const instruction = via.length ? ` via ${via.join(", ")}` : "";
      this.log(flight, `${cancelled}Taxi to runway ${departureRunwayName(flight)}${instruction}.` + (this.crossingInstruction(flight) || " Hold short."));
      if (!flight.route.length) this.finishRoute(flight);
    }

    clearProgressiveTaxi(flightId, destination) {
      if (this.state.airportIncident) return false;
      const route = this.getProgressiveTaxi(flightId, destination);
      if (!route) return false;
      const flight = this.taxiClearanceFlight(flightId);
      if (route.kind === "runway") {
        this.clearTaxiToRunway(flight, route);
      } else {
        const cancelled = flight.takeoffCleared ? "Takeoff clearance cancelled. " : "";
        this.discardHeldTaxi(flight);
        flight.weatherDeferred = false;
        if (flight.direction === "departure") flight.runway = null;
        else flight.gate = null;
        flight.departureEntry = null;
        flight.taxiway = route.id;
        flight.takeoffCleared = false;
        flight.runwayQueueRoute = null;
        this.transition(flight, "taxiing-to-point", route.points);
        this.log(flight, `${cancelled}Taxi to the assigned point on taxiway ${route.id} and hold position.`
          + this.crossingInstruction(flight));
        if (!flight.route.length) this.finishRoute(flight);
      }
      this.updateCollisionWarnings();
      this.updateRunwayStopBars();
      return true;
    }

    command(flightId, actionId, details) {
      if (actionId === "progressive-taxi") return this.clearProgressiveTaxi(flightId, details);
      const flight = this.state.flights.find(item => item.id === flightId);
      if (this.state.gameOver || !flight) return false;
      const landing = actionId === "land" || actionId === "direct-land";
      const runway = landing ? details ?? flight.runway : flight.runway;
      const end = this.ends.get(runway);
      if (landing) {
        if (!this.canClearLanding(flightId, runway, actionId === "direct-land")) return false;
      } else if (!this.getActions(flightId).some(action => action.id === actionId && action.enabled)) {
        return false;
      }

      switch (actionId) {
        case "pushback": {
          let revision = "";
          if (!Number.isFinite(flight.groundDeadline)) {
            // Older shifts could save a returned flight without its original slot.
            this.startDepartureTimer(flight);
            if (Number.isFinite(flight.groundDeadline)) {
              const seconds = Math.round(flight.groundDeadline - this.state.elapsed);
              revision = ` No departure slot was recorded. Take off within ${seconds} seconds.`;
            }
          }
          this.transition(flight, "pushing-back", [this.pushbackPoint(flight)]);
          this.log(flight, `Pushback approved from stand ${flight.gate}.${revision}`);
          if (!flight.route.length) this.finishRoute(flight);
          break;
        }
        case "taxi": {
          const route = this.defaultRunwayTaxiRoute(flight);
          if (!route) return false;
          this.clearTaxiToRunway(flight, route);
          break;
        }
        case "hold-taxi": {
          this.holdTaxi(flight);
          this.log(flight, "Hold position.");
          break;
        }
        case "cross-runway": {
          const { key, runway, point, heading } = flight.runwayHold;
          (flight.crossingClearances ??= []).push({ key, point, heading });
          this.resumeTaxi(flight);
          this.planRunwayHold(flight);
          this.log(flight, `Cross runway ${runway}. Continue taxi.` + this.crossingInstruction(flight));
          break;
        }
        case "resume-taxi": {
          this.resumeTaxi(flight);
          const destination = flight.status === "taxiing-to-point" ? `the assigned point on taxiway ${flight.taxiway}`
            : flight.status === "vacating-runway" ? `vacate runway ${flight.runway}`
              : flight.status === "taxiing-out" || flight.status === "holding-short" ? `runway ${departureRunwayName(flight)}` : `stand ${flight.gate}`;
          this.log(flight, `Resume taxi to ${destination}.` + this.crossingInstruction(flight));
          break;
        }
        case "line-up": {
          if (!this.startRunwayEntry(flight, end, true)) return false;
          this.log(flight, `Runway ${departureRunwayName(flight)}, line up and wait.` + this.crossingInstruction(flight));
          break;
        }
        case "takeoff": {
          const status = flight.taxiHeldFrom ?? flight.status;
          if (status === "taxiing-out" || (status === "holding-short" && flight.route.length)) {
            const wasHeld = flight.status === "taxi-held";
            if (wasHeld) this.resumeTaxi(flight);
            flight.takeoffCleared = true;
            this.log(flight, `${wasHeld ? "Resume taxi. " : ""}Runway ${departureRunwayName(flight)}, cleared for takeoff on reaching the holding point.`
              + this.crossingInstruction(flight));
          } else {
            if (!this.startRunwayEntry(flight, end)) return false;
            flight.taxiHeldFrom = null;
            this.log(flight, `Runway ${departureRunwayName(flight)}, cleared for takeoff.` + this.crossingInstruction(flight));
          }
          break;
        }
        case "cancel-line-up":
        case "cancel-takeoff":
          this.cancelTakeoff(flight);
          break;
        case "cancel-departure": {
          const restriction = this.visibilityRestriction(flight, "takeoff");
          if (!restriction) this.progression?.recordDepartureCancellation(this.airport.icao, flight);
          const reason = restriction ? ` ${restriction.waiver}.` : this.progression ? " Cancellation penalty applied." : "";
          this.log(flight, `Departure cancelled at stand ${flight.gate}.${reason}`, restriction ? "clearance" : "warning");
          this.state.flights = this.state.flights.filter(other => other !== flight);
          break;
        }
        case "vacate-runway":
          this.vacateRunway(flight);
          break;
        case "defer-departure":
          if (!this.deferDeparture(flight)) return false;
          break;
        case "arrival-runway":
          if (!this.state.activeRunways.arrival.includes(details)) return false;
          this.assignArrivalRunway(flight, details);
          break;
        case "approach": {
          if (typeof details !== "string" || !Object.hasOwn(APPROACH_INSTRUCTIONS, details)) return false;
          if (details === "circuit" && flight.touchAndGoesRemaining === undefined) return false;
          if (flight.approachMode === details && !flight.sequenceHold) {
            if (details !== "holding") this.joinArrivalSequence(flight);
            this.updateArrivalSequences();
            return true;
          }
          const cancelled = flight.landingCleared && details === "holding";
          if (cancelled) flight.landingCleared = false;
          if (details === "holding") this.leaveArrivalSequence(flight);
          else flight.sequenceHold = null;
          if (flight.status === "going-around") this.transition(flight, "approaching");
          flight.approachMode = details;
          flight.wait = 0;
          if (details !== "holding") this.joinArrivalSequence(flight);
          this.setApproachRoute(flight);
          const instruction = APPROACH_INSTRUCTIONS[details];
          const message = details === "holding" ? `${instruction}.` : `${instruction} for runway ${end.id}.`;
          this.log(flight, cancelled ? `Landing clearance cancelled. ${message}` : message);
          break;
        }
        case "approach-speed": {
          const { min, max } = this.approachSpeedRange(flight);
          if (!Number.isInteger(details) || details < min || details > max) return false;
          flight.targetApproachSpeed = details;
          flight.sequencingSpeed = null;
          if (flight.sequenceHold) this.resumeSequencedApproach(flight);
          flight.speed = details;
          this.log(flight, `Maintain ${details} knots.`);
          break;
        }
        case "resume-spacing":
          flight.targetApproachSpeed = null;
          flight.speed = this.movement(flight).speed;
          this.log(flight, flight.arrivalSequence ? `Resume automatic spacing for runway ${flight.runway}.` : "Resume normal speed.");
          break;
        case "approach-altitude": {
          const { min, max, step } = this.approachAltitudeRange();
          if (!Number.isInteger(details) || details < min || details > max || (details - min) % step !== 0) return false;
          flight.targetApproachAltitude = details;
          this.log(flight, `Maintain ${details.toLocaleString("en")} feet.`);
          break;
        }
        case "vector": {
          if (!Number.isInteger(details) || details < 0 || details > 360) return false;
          const cancelled = flight.landingCleared;
          flight.landingCleared = false;
          this.leaveArrivalSequence(flight);
          if (flight.status === "going-around") flight.missedApproachReason = null;
          const heading = details % 360;
          flight.wait = 0;
          this.continueStraight(flight, "vector", heading);
          const instruction = `Fly heading ${String(heading || 360).padStart(3, "0")}.`;
          this.log(flight, cancelled ? `Landing clearance cancelled. ${instruction}` : instruction);
          break;
        }
        case "cancel-land":
          this.log(flight, `Landing clearance cancelled for runway ${end.id}.`);
          if (flight.status === "landing") this.startGoAround(flight);
          else {
            flight.landingCleared = false;
            this.leaveArrivalSequence(flight);
            this.continueStraight(flight, "vector");
          }
          break;
        case "divert":
          this.startDiversion(flight, { instructed: true });
          break;
        case "direct-land":
        case "land": {
          const changedRunway = flight.runway !== runway;
          const alreadyCleared = flight.landingCleared && !changedRunway;
          const leavingHold = flight.approachMode === "holding" && (!flight.sequenceHold || changedRunway || actionId === "direct-land");
          const direct = leavingHold || this.isStraightApproach(flight) || (actionId === "direct-land" && flight.approachMode !== "direct");
          if (changedRunway) this.leaveArrivalSequence(flight);
          flight.runway = runway;
          if (flight.status === "going-around") this.transition(flight, "approaching");
          flight.landingCleared = true;
          this.joinArrivalSequence(flight, true);
          if (alreadyCleared && !direct) {
            this.updateArrivalSequences();
            return true;
          }
          if (!alreadyCleared) flight.windEventRoll = null;
          const clearance = flight.touchAndGoesRemaining > 0 ? "cleared touch-and-go" : "cleared to land";
          this.log(flight, alreadyCleared ? `Join final directly for runway ${end.id}.`
            : `${leavingHold ? "Leave the holding pattern and proceed direct. " : ""}Runway ${end.id}, ${clearance}.`);
          if (direct) {
            flight.sequenceHold = null;
            flight.approachMode = "direct";
            flight.wait = 0;
            this.setApproachRoute(flight);
          } else if (changedRunway) this.setApproachRoute(flight);
          else if (!flight.route.length) this.finishRoute(flight);
          break;
        }
        case "taxi-in":
          if (!this.sendToStand(flight)) return false;
          break;
        case "handoff": {
          const diversion = flight.status === "diverting" ? flight.diversion : null;
          this.updateHandoffDelay(flight);
          flight.handoffDeadline = null;
          this.continueAfterHandoff(flight, diversion);
          this.transition(flight, "handed-off");
          if (diversion) {
            const destination = diversion.icao || "the alternate airfield";
            flight.emergency = null;
            this.state.stats.handled++;
            this.log(flight, `Contact Center for diversion to ${destination}. Good day.`, "complete");
          } else {
            this.state.stats.departures++;
            this.recordSuccessfulFlight();
            this.log(flight, "Contact Departure. Good day.", "complete");
          }
          break;
        }
        case "go-around":
          this.startGoAround(flight);
          break;
      }
      this.updateArrivalSequences();
      this.updateCollisionWarnings();
      this.updateRunwayStopBars();
      return true;
    }

    movement(flight) {
      const ga = flight.kind === "ga";
      switch (flight.status) {
        case "pushing-back": {
          const hangar = ga ? this.serviceLevel("hangar") : 0;
          return { pace: ga ? 7 + hangar : 9, speed: ga ? 4 + hangar : 5 };
        }
        case "taxiing-out":
        case "taxiing-in":
        case "taxiing-to-point":
        case "vacating-runway":
        case "holding-short":
        case "lining-up":
        case "returning-to-hold":
          return { pace: ga ? 15 : 20, speed: ga ? 14 : 18 };
        case "taking-off":
          return this.isLiningUp(flight)
            ? { pace: 28, speed: 30 }
            : { pace: ga ? 51 : 72, speed: ga ? 65 : 148 };
        case "rejecting-takeoff":
        case "runway-excursion": {
          const braking = flight.braking;
          const remaining = distance(flight, flight.route[0]);
          const speedFraction = Math.sqrt(clamp(remaining / braking.distance, 0, 1));
          return { pace: Math.max(4, braking.pace * speedFraction), speed: Math.max(1, Math.round(braking.speed * speedFraction)) };
        }
        case "climbing":
        case "handoff-ready":
        case "diverting":
          return { pace: ga ? 32 : 49, speed: ga ? 110 : 185 };
        case "going-around": {
          const standardSpeed = ga ? 110 : 185;
          const speed = flight.targetApproachSpeed ?? Math.min(standardSpeed, this.approachSpeedRange(flight).max);
          return { pace: (ga ? 32 : 49) * speed / standardSpeed, speed };
        }
        case "approaching": {
          return approachMotion(flight, flight.targetApproachSpeed ?? flight.sequencingSpeed ?? (ga ? 95 : 155));
        }
        case "landing": {
          if (flight.leg >= 3) return { pace: ga ? 12 : 20, speed: 16 };
          if (flight.leg >= 2) {
            if (flight.touchAndGoActive) return approachMotion(flight, 70);
            if (flight.landingExit) {
              const { point, speed } = flight.landingExit;
              const remaining = clamp(distance(flight, point) / distance(flight.touchdown, point), 0, 1);
              // Lose the first few knots at touchdown, then brake to the turn speed.
              const initial = flight.landingSpeed - 5;
              return approachMotion(flight, Math.sqrt(speed ** 2 + (initial ** 2 - speed ** 2) * remaining));
            }
            const { pace, speed } = rolloutMotion(flight);
            const stop = flight.route.at(-1);
            if (!flight.emergency || !stop) return { pace, speed };
            const remaining = distance(flight, stop) / (distance(flight.touchdown, stop) || 1);
            const braking = Math.sqrt(clamp(remaining, 0, 1));
            return { pace: Math.max(4, pace * braking), speed: Math.max(3, Math.round(speed * braking)) };
          }
          return finalMotion(flight);
        }
        case "emergency-escort":
          return { pace: 13, speed: 12 };
        default:
          return { pace: 0, speed: 0 };
      }
    }

    verticalRate(flight, climbing) {
      const ga = flight.kind === "ga";
      const referenceSpeed = ga ? 95 : 155;
      const speedFactor = clamp(flight.speed / referenceSpeed, 0.6, 1.5);
      const densityFactor = 1 - clamp(flight.altitude / 14000, 0, 0.8) * (climbing ? 0.28 : 0.16);
      const baseRate = climbing ? (ga ? 160 : 440) : (ga ? 365 : 610);
      return baseRate * (0.78 + 0.22 * speedFactor) * densityFactor;
    }

    altitudeAfterMovement(flight, position, leg, movementTime) {
      let target = flight.altitude;
      if (flight.status === "landing") {
        if (leg >= 2) return 0;
        const end = this.ends.get(flight.runway);
        const touchdownFraction = distance(position, flight.touchdown) / distance(end.landingThreshold, flight.touchdown);
        target = leg === 0
          ? THRESHOLD_CROSSING_HEIGHT + distance(position, end.landingThreshold) / this.units * APPROACH_DESCENT_FEET_PER_UNIT
          : THRESHOLD_CROSSING_HEIGHT * touchdownFraction;
        target = Math.min(flight.altitude, target);
      } else if (flight.status === "approaching" || flight.status === "going-around") {
        target = this.approachAltitudeTarget(flight);
        if (flight.targetApproachAltitude == null) target = Math.max(flight.altitude, target);
        if (flight.landingCleared && flight.approachFinal) {
          const threshold = this.ends.get(flight.runway).landingThreshold;
          let distanceToThreshold = distance(flight.approachFinal, threshold);
          for (const [index, point] of flight.route.entries()) {
            distanceToThreshold += distance(index ? flight.route[index - 1] : position, point);
          }
          distanceToThreshold /= this.units;
          if (flight.targetApproachAltitude == null || distanceToThreshold <= FINAL_DESCENT_CAPTURE) {
            target = Math.min(target, THRESHOLD_CROSSING_HEIGHT + distanceToThreshold * APPROACH_DESCENT_FEET_PER_UNIT);
          }
        }
      } else if (flight.status === "climbing" || flight.status === "handoff-ready" || flight.status === "diverting") {
        const climb = movementTime * (flight.kind === "ga" ? 160 : 440) * this.wakeClimbFactor(flight);
        return Math.max(flight.altitude, Math.min(6500, flight.altitude + climb));
      }
      const difference = target - flight.altitude;
      if (!difference) return target;
      const change = this.verticalRate(flight, difference > 0) * movementTime;
      return flight.altitude + clamp(difference, -change, change);
    }

    highApproachReason(flight, end) {
      const { pace, speed } = finalMotion(flight);
      const timeToThreshold = distance(flight, end.landingThreshold) / (pace * this.units);
      const availableDescent = this.verticalRate({ ...flight, speed }, false) * timeToThreshold;
      return flight.altitude > availableDescent + MAX_THRESHOLD_ALTITUDE
        ? `Too high to land on runway ${end.id}.` : "";
    }

    landingRollout(flight, end) {
      return moveBetween(end.landingThreshold, end.opposite, flight.kind === "ga" ? 0.61 : 0.78);
    }

    makeFullStop(flight, end) {
      const stop = flight.route[0];
      const exit = this.stoppedRunwayExitRoute(stop, end, end.opposite);
      flight.touchAndGoActive = false;
      flight.touchAndGoesRemaining = 0;
      this.setRoute(flight, [stop, ...exit]);
      flight.leg = 2;
      this.scheduleArrival(flight, end);
    }

    startEmergencyResponse(flight, end) {
      const excursion = flight.status === "runway-excursion";
      const entry = excursion ? projectOntoSegment(flight, end.threshold, end.opposite) : flight;
      const exit = this.stoppedRunwayExitRoute(entry, end);
      if (!exit.length) {
        const clear = this.taxiSide(end, entry);
        const taxiway = closest(this.graph.filter(point => this.taxiConnectorIsClear(clear, point)), clear);
        exit.push(clear);
        if (taxiway) exit.push({ x: taxiway.x, y: taxiway.y });
      }
      if (excursion && distance(entry, exit[0]) > 1e-6 * this.units) exit.unshift(entry);
      const baseDuration = this.range(...EMERGENCY_RESPONSE_TIME);
      const fire = this.serviceLevel("fire");
      let duration = baseDuration;
      if (fire) duration = Math.max(15, baseDuration * (0.95 - fire * 0.15));
      else if (this.airport.custom) duration = Math.min(EMERGENCY_RESPONSE_TIME[1], baseDuration + 25);
      const outbound = compassHeading(flight, exit[0]);
      let inbound = this.serviceTaxiRoute("fire", exit);
      if (!inbound) {
        const access = this.taxiAccessFrom(exit.at(-1));
        const apron = closest(this.airport.gates.filter(gate => gate.taxiwayEntry), exit.at(-1));
        const toApron = apron ? this.taxiRouteToPoint(access, this.taxiAttachment(apron.taxiwayEntry)) : null;
        inbound = [...(toApron || [])].reverse().concat([...exit].reverse());
      }
      const vehicles = ["fire", "medical"].map((kind, index) => {
        const escortOffset = (index ? -9 : 9) * this.units;
        const target = offset(flight, outbound, escortOffset);
        const [origin, ...route] = [...inbound, target];
        const length = route.reduce((total, point, leg) => total + distance(route[leg - 1] ?? origin, point), 0);
        return {
          kind, ...origin, heading: compassHeading(origin, route.find(point => distance(origin, point) > 0) ?? target),
          route, pace: length / (duration * (index ? 0.82 : 0.62)), escortOffset
        };
      });
      flight.response = { phase: "stopped", clearAt: this.state.elapsed + duration, runwayOccupied: true, vehicles, exit };
      if (flight.emergency) flight.emergency.status = "landed";
      this.transition(flight, "emergency-stopped");
      flight.speed = 0;
      flight.altitude = 0;
      this.progression?.recordEmergencyResponse(this.airport.icao, flight);
      const response = !this.airport.custom ? "Emergency services responding."
        : fire ? "On-site fire crew responding." : "Off-site emergency services responding.";
      const position = excursion ? `Stopped beyond the pavement at runway ${flight.runway}.` : `Stopped on runway ${flight.runway}.`;
      this.log(flight, `${position} ${response}`, "emergency", "pilot");
    }

    driveEmergencyVehicles(response, dt) {
      for (const vehicle of response.vehicles) {
        let travel = dt * vehicle.pace;
        while (travel > 0 && vehicle.route.length) {
          const next = vehicle.route[0];
          const remaining = distance(vehicle, next);
          if (remaining) vehicle.heading = compassHeading(vehicle, next);
          Object.assign(vehicle, moveBetween(vehicle, next, remaining ? Math.min(1, travel / remaining) : 1));
          if (travel < remaining) break;
          travel -= remaining;
          vehicle.route.shift();
        }
      }
    }

    beginEmergencyEscort(flight) {
      const { response } = flight;
      const exit = response.phase === "stopped" ? response.exit : [];
      const position = exit.length ? { ...flight, ...exit.at(-1) } : flight;
      const plan = this.standTaxiPlan(position);
      if (!plan && !exit.length) return;
      flight.gate = plan?.gate.id ?? null;
      response.phase = "escorting";
      this.transition(flight, "emergency-escort", [...exit, ...(plan?.points ?? [])]);
      const destination = plan ? `to stand ${plan.gate.id}` : "clear of the runway to wait for a stand";
      const action = flight.groundIncident ? "Recovery crew towing the aircraft" : "Emergency services escorting the aircraft";
      this.log(flight, `${action} ${destination}.` + this.crossingInstruction(flight), "emergency");
      if (!flight.route.length) this.finishRoute(flight);
    }

    moveEmergencyEscort(flight) {
      const { response } = flight;
      const { threshold, opposite, runway } = this.ends.get(flight.runway);
      for (const vehicle of response.vehicles) {
        Object.assign(vehicle, offset(flight, flight.heading, vehicle.escortOffset), { heading: flight.heading });
      }
      if (flight.groundIncident) {
        if (response.runwayOccupied && distance(flight, response.exit.at(-1)) <= 2 * this.units && !this.groundPointOnRunway(flight)) {
          this.clearRunwayRecovery(flight);
        }
        return;
      }
      const stillOnRunway = pointToSegment(flight, threshold, opposite) <= (runway.widthWorld || 9 * this.units) / 2;
      if (response.runwayOccupied && !stillOnRunway) {
        this.log(flight, `Runway ${flight.runway} clear of the emergency aircraft.`, "system");
      }
      response.runwayOccupied = stillOnRunway;
    }

    clearRunwayRecovery(flight) {
      flight.response.runwayOccupied = false;
      this.log(flight, `Aircraft recovery complete on runway ${flight.runway}.`, "system");
    }

    finishTaxiIn(flight) {
      const retry = flight.retryFromStand || flight.weatherDeferred;
      const recovered = flight.groundIncident && flight.groundIncident.kind !== "stand-return";
      // A voluntary trip back to the stand is still the same scheduled departure.
      if (!flight.retryFromStand || flight.weatherDeferred) this.stopGroundTimer(flight);
      flight.retryFromStand = false;
      flight.groundIncident = null;
      flight.weatherDeferred = Boolean(flight.weatherDeferred && this.vfrWeatherBlocked(flight));
      this.transition(flight, retry ? "at-gate" : "parked");
      flight.speed = 0;
      if (recovered) {
        this.log(flight, `Recovered to stand ${flight.gate}.`, "complete", "pilot");
      } else if (flight.direction === "arrival") {
        this.state.stats.arrivals++;
        this.recordSuccessfulFlight();
        this.log(flight, `Parked at stand ${flight.gate}.`, "complete", "pilot");
      } else {
        if (retry) flight.heading = this.airport.gates.find(gate => gate.id === flight.gate)?.heading ?? flight.heading;
        const slot = flight.weatherDeferred ? " Departure deferred until VFR conditions return."
          : Number.isFinite(flight.groundDeadline) ? " Original departure slot retained." : "";
        this.log(flight, `Returned to stand ${flight.gate}.${slot}`, "complete", "pilot");
      }
    }

    finishRoute(flight) {
      const end = this.ends.get(flight.runway);
      switch (flight.status) {
        case "pushing-back":
          if (flight.groundIncident) {
            this.holdForStandReturn(flight);
            break;
          }
          this.transition(flight, "ready-to-taxi");
          flight.speed = 0;
          if (this.returnDeferredDeparture(flight)) break;
          this.log(flight, "Pushback complete. Request taxi.", "request");
          break;
        case "taxiing-out":
        case "returning-to-hold":
        case "holding-short": {
          if (this.returnDeferredDeparture(flight)) break;
          const advance = flight.runwayQueueRoute;
          flight.runwayQueueRoute = null;
          if (advance?.length) {
            this.transition(flight, "holding-short", advance);
            if (flight.route.length) {
              flight.speed = 0;
              this.log(flight, `In the departure queue for runway ${departureRunwayName(flight)}.`, "request");
              break;
            }
          }
          if (flight.takeoffCleared) {
            const reason = this.takeoffClearanceReason(flight);
            if (!reason && this.startRunwayEntry(flight, end)) {
              this.log(flight, flight.runwayHold ? `Taxiing for departure.${this.crossingInstruction(flight)}`
                : `Entering runway ${departureRunwayName(flight)} for takeoff.`, "clearance", "pilot");
              break;
            }
            this.cancelPendingTakeoff(flight, reason || "No mapped taxiway leads onto the runway.");
          }
          this.transition(flight, "holding-short");
          flight.speed = 0;
          this.log(flight, `Holding short of runway ${departureRunwayName(flight)}.`, "request");
          break;
        }
        case "taxiing-to-point":
          this.transition(flight, "at-taxi-point");
          flight.speed = 0;
          this.log(flight, `Holding on taxiway ${flight.taxiway}. Request onward taxi.`, "request");
          break;
        case "rejecting-takeoff":
          // Ranking from the far end prefers forward exits and keeps any backtrack short.
          flight.vacateRoute = this.stoppedRunwayExitRoute(flight, end, end.opposite);
          flight.takeoffLineup = null;
          flight.braking = null;
          this.transition(flight, "takeoff-rejected");
          flight.speed = 0;
          this.log(flight, `Stopped on runway ${flight.runway}. Request instructions to vacate.`, "request");
          break;
        case "runway-excursion":
          flight.takeoffLineup = null;
          flight.takeoffHoldPoint = null;
          flight.braking = null;
          this.startEmergencyResponse(flight, end);
          break;
        case "vacating-runway":
          this.log(flight, `Runway ${flight.runway} vacated.${flight.weatherDeferred || flight.groundIncident ? "" : " Request onward taxi."}`, "request");
          flight.runway = null;
          flight.departureEntry = null;
          flight.vacateRoute = null;
          if (flight.groundIncident) {
            this.holdForStandReturn(flight);
            break;
          }
          flight.gate = null;
          this.transition(flight, "ready-to-taxi");
          flight.speed = 0;
          this.returnDeferredDeparture(flight);
          break;
        case "lining-up":
          flight.speed = 0;
          // Align with the centreline before reporting ready for departure.
          break;
        case "taking-off": {
          flight.heading = compassHeading(end.threshold, end.opposite);
          const clearPoint = offset(end.opposite, flight.heading, 75 * this.units);
          flight.departureEntry = null;
          flight.takeoffHoldPoint = null;
          flight.takeoffLineup = null;
          this.transition(flight, "climbing", [clearPoint]);
          flight.handoffDeadline = this.state.elapsed + DEPARTURE_HANDOFF_LIMIT;
          this.registerDepartureWake(flight);
          break;
        }
        case "climbing":
          this.transition(flight, "handoff-ready");
          break;
        case "approaching": {
          if (flight.sequenceHold) {
            this.setAirRoute(flight, flight.holdRoute);
            break;
          }
          if (flight.arrivalSequence && flight.targetApproachSpeed == null && (!flight.landingCleared || flight.arrivalSequence > 1)) {
            this.holdSequencedApproach(flight);
            break;
          }
          if (flight.landingCleared) {
            const reason = this.clearanceReason(flight, end, "land") || this.highApproachReason(flight, end);
            if (reason) {
              this.startGoAround(flight, reason);
              break;
            }
            flight.landingCleared = false;
            flight.targetApproachAltitude = null;
            flight.landingSpeed = finalMotion(flight).speed;
            flight.targetApproachSpeed = null;
            flight.sequencingSpeed = null;
            flight.speed = flight.landingSpeed;
            flight.touchdown = moveBetween(end.landingThreshold, end.opposite, TOUCHDOWN_FRACTION);
            flight.touchAndGoActive = flight.touchAndGoesRemaining > 0;
            flight.landingIncidentChecked = false;
            const rollout = this.landingRollout(flight, end);
            flight.landingExit = null;
            const exit = flight.touchAndGoActive || flight.emergency ? [rollout] : this.runwayExitRoute(flight, end, rollout);
            this.transition(flight, "landing", [end.landingThreshold, flight.touchdown, ...exit]);
            if (flight.arrivalSequence > 1) this.updateArrivalSequences();
            break;
          }
          this.leaveArrivalSequence(flight);
          if (flight.approachMode === "holding") {
            this.setAirRoute(flight, flight.holdRoute);
          } else if (flight.approachMode === "circuit") {
            this.setApproachRoute(flight, true);
          } else {
            this.continueStraight(flight, "inbound");
          }
          break;
        }
        case "landing": {
          if (flight.touchAndGoActive) {
            this.leaveArrivalSequence(flight);
            flight.touchAndGoActive = false;
            flight.touchAndGoesRemaining--;
            if (!this.state.activeRunways.arrival.includes(flight.runway)) flight.runway = this.arrivalRunwayFor(flight).id;
            flight.approachMode = "circuit";
            this.transition(flight, "approaching");
            this.setApproachRoute(flight, flight.runway === end.id);
            if (!flight.touchAndGoesRemaining) this.scheduleArrival(flight, this.ends.get(flight.runway));
            const next = flight.touchAndGoesRemaining > 0
              ? `Request another touch-and-go (${flight.touchAndGoesRemaining} remaining).`
              : "Request full-stop landing on the next circuit.";
            this.log(flight, `Touch-and-go complete. Remaining in the traffic pattern. ${next}`, "request");
            break;
          }
          if (flight.emergency) {
            this.startEmergencyResponse(flight, end);
            break;
          }
          this.transition(flight, "runway-exit");
          flight.speed = 0;
          flight.altitude = 0;
          const via = flight.landingExit?.taxiway ? ` via ${flight.landingExit.taxiway}` : "";
          const position = this.taxiConnectorIsClear(flight, flight)
            ? `Runway ${flight.runway} vacated${via}.` : `Stopped on runway ${flight.runway}.`;
          this.log(flight, `${position} Request taxi to stand.`, "request");
          break;
        }
        case "emergency-escort":
          if (flight.groundIncident && flight.response.runwayOccupied) {
            this.clearRunwayRecovery(flight);
          }
          if (!flight.gate) {
            flight.response.phase = "waiting-stand";
            flight.response.retryAt = this.state.elapsed + EMERGENCY_STAND_RETRY;
            this.transition(flight, "emergency-waiting-stand");
            flight.speed = 0;
            break;
          }
          flight.response = null;
          flight.emergency = null;
          this.finishTaxiIn(flight);
          break;
        case "taxiing-in":
          this.finishTaxiIn(flight);
          break;
      }
    }

    airTurnRadius(speed) {
      // Compress distance for the tower view while keeping faster aircraft on wider turns.
      return 24 * this.units * (speed / 125) ** 2;
    }

    rollBank(flight, demand, duration) {
      const bank = flight.bank ?? 0;
      const limit = FLIGHT_ROLL_RATE * duration;
      return bank + clamp(demand - bank, -limit, limit);
    }

    turningToHeading(flight) {
      return Number.isFinite(flight.targetHeading) && Math.abs(angleDifference(flight.targetHeading, flight.heading)) > 0.05;
    }

    straightFlightPosition(flight, movementTime) {
      const { pace, speed } = this.movement(flight);
      const travel = pace * this.units * movementTime;
      const error = Number.isFinite(flight.targetHeading) ? angleDifference(flight.targetHeading, flight.heading) : 0;
      const demand = clamp(error * 2, -MAX_FLIGHT_BANK, MAX_FLIGHT_BANK);
      const bank = this.rollBank(flight, demand, movementTime);
      const averageBank = ((flight.bank ?? 0) + bank) / 2;
      const turnRate = Math.tan(averageBank * RADIANS_PER_DEGREE) / BANK_TANGENT;
      const maximumTurn = (travel / this.airTurnRadius(speed) || 0) / RADIANS_PER_DEGREE;
      let turn = turnRate * maximumTurn;
      if (Math.abs(error) <= 0.05 || (Math.sign(turn) === Math.sign(error) && Math.abs(turn) > Math.abs(error))) turn = error;
      const halfArc = turn * RADIANS_PER_DEGREE / 2;
      const chord = halfArc ? travel * Math.sin(halfArc) / halfArc : travel;
      const position = offset(flight, flight.heading + turn / 2, chord);
      return { ...position, speed, heading: (flight.heading + turn + 360) % 360, bank,
        altitude: this.altitudeAfterMovement(flight, position, flight.leg, movementTime) };
    }

    airLegLength(from, to, nominalRadius) {
      const arc = to.turnRadius ? angleDifference(to.heading, from.heading) : 0;
      // Tighter turns take as long as the nominal turn at the assigned speed.
      return arc ? Math.abs(arc * RADIANS_PER_DEGREE) * Math.max(Math.abs(to.turnRadius), nominalRadius)
        : distance(from, to);
    }

    advanceAirRoute(flight, movementTime) {
      const { pace, speed } = this.movement(flight);
      const nominalRadius = this.airTurnRadius(speed);
      let remaining = movementTime;
      while (flight.route.length && remaining > 1e-8) {
        const next = flight.route[0];
        const heading = next.heading ?? compassHeading(flight, next);
        const arc = next.turnRadius ? angleDifference(heading, flight.heading) : 0;
        const radius = Math.abs(next.turnRadius) || 0;
        const duration = this.airLegLength(flight, next, nominalRadius) / (pace * this.units);
        const used = Math.min(remaining, duration);
        const progress = duration > 0 ? used / duration : 1;
        const course = arc ? (flight.heading + arc * progress + 360) % 360 : heading;
        let position = progress === 1 ? next : moveBetween(flight, next, progress);
        let bankTarget = 0;
        if (arc) {
          const side = Math.sign(next.turnRadius);
          const center = offset(next, heading + side * 90, radius);
          if (progress < 1) position = offset(center, course - side * 90, radius);
          bankTarget = side * Math.min(MAX_FLIGHT_BANK, Math.atan(BANK_TANGENT * nominalRadius / radius) / RADIANS_PER_DEGREE);
        }
        flight.x = position.x;
        flight.y = position.y;
        flight.heading = course;
        flight.bank = this.rollBank(flight, bankTarget, used);
        flight.speed = speed;
        flight.altitude = this.altitudeAfterMovement(flight, position, flight.leg, used);
        remaining -= used;
        if (progress < 1) break;
        flight.route.shift();
        flight.leg++;
      }
    }

    previewHeadingTurn(flight) {
      if (!this.turningToHeading(flight)) return null;
      const sample = { ...flight };
      const points = [];
      for (let step = 0; step < 64 && this.turningToHeading(sample); step++) {
        Object.assign(sample, this.straightFlightPosition(sample, 0.25));
        points.push({ x: sample.x, y: sample.y });
      }
      return points;
    }

    taxiQueueLegs(flight, horizon, followCorners = false) {
      const canYield = MOVING_TAXI_STATUSES.has(flight.status)
        || flight.status === "pushing-back" || flight.status === "emergency-escort"
        || (flight.status === "landing" && flight.leg >= 2 && !flight.touchAndGoActive)
        || (flight.status === "taking-off" && this.isLiningUp(flight));
      if (!canYield || !flight.route.length || this.airportMovementHeld(flight)) return [];

      const forecastTravel = this.movement(flight).pace * AIRCRAFT_MOVEMENT_SCALE * horizon;
      const lookahead = Math.min(Math.max(72, forecastTravel + 18) * this.units, flight.runwayHold?.distance ?? Infinity);
      const legs = [];
      let start = flight;
      let traveled = 0;
      let previousBend;
      for (const [index, waypoint] of flight.route.entries()) {
        // For junction detection, use the centreline corner that the rounded manoeuvre connects.
        const bend = waypoint.taxiBend ?? (followCorners ? flight.route[index + 1]?.taxiBend : undefined);
        if (followCorners && bend && bend === previousBend) continue;
        previousBend = bend;
        const target = followCorners && bend ? bend.corner : waypoint;
        const legLength = distance(start, target);
        if (!legLength) continue;
        const length = Math.min(legLength, lookahead - traveled);
        const end = { ...moveBetween(start, target, length / legLength), altitude: 0 };
        const heading = compassHeading(start, end);
        const incoming = legs.at(-1)?.approach ?? flight.heading ?? heading;
        const approach = followCorners && bend ? compassHeading(bend.entry, bend.corner) : heading;
        legs.push({ start, end, length, traveled, heading, bend, incoming, approach });
        traveled += length;
        if (traveled >= lookahead) break;
        start = end;
      }
      return legs;
    }

    groundPointOnRunway(point) {
      return this.runwaySurfaces.some(surface => runwayOccupancy(surface, point, point));
    }

    taxiBlockerAhead(flight, legs, other, spacing, minimumSpacing) {
      for (const leg of legs) {
        const contact = contactFraction(leg.start, leg.end, other, other, spacing, 0);
        if (contact === null) continue;
        const forward = (other.x - leg.start.x) * (leg.end.x - leg.start.x)
          + (other.y - leg.start.y) * (leg.end.y - leg.start.y);
        if (!contact && !leg.traveled) {
          // Let the leader clear a bend while its follower stays behind the buffer.
          const canClearBend = other.taxiFollowing === flight.id
            && pointToSegment(other, leg.start, leg.end) >= minimumSpacing;
          if (forward <= 0 || canClearBend) continue;
        }
        const position = { ...moveBetween(leg.start, leg.end, contact), altitude: 0 };
        if (this.groundPointOnRunway(position)) continue;
        const next = other.route[0];
        const heading = next && distance(other, next) > 1e-6 ? compassHeading(other, next) : other.heading;
        const angle = Math.abs(angleDifference(leg.heading, heading));
        const aligned = pointToSegment(other, leg.start, leg.end) <= 1.5 * this.units;
        const kind = aligned && angle < 45 ? null : aligned && angle >= 135 ? "opposite" : "blocked";
        return { distance: leg.traveled + contact * leg.length, kind };
      }
      return null;
    }

    taxiCrossing(a, b, spacing) {
      const tolerance = 1e-6 * this.units;
      let nearest = null;
      for (let indexA = 0; indexA < a.junctionLegs.length; indexA++) {
        const legA = a.junctionLegs[indexA];
        for (let indexB = 0; indexB < b.junctionLegs.length; indexB++) {
          const legB = b.junctionLegs[indexB];
          const point = segmentIntersection(legA.start, legA.end, legB.start, legB.end);
          if (!point) continue;
          const fromA = distance(legA.start, point);
          const fromB = distance(legB.start, point);
          const approachA = fromA < tolerance ? legA.incoming : legA.approach;
          const approachB = fromB < tolerance ? legB.incoming : legB.approach;
          if (Math.abs(angleDifference(approachA, approachB)) < 1) continue;
          const sine = Math.abs(Math.sin((legA.heading - legB.heading) * RADIANS_PER_DEGREE));
          if (sine <= 0.01) continue;
          const distanceA = legA.traveled + fromA;
          const distanceB = legB.traveled + fromB;
          if ((nearest && distanceA + distanceB >= nearest.distanceA + nearest.distanceB)
            || this.groundPointOnRunway({ ...point, altitude: 0 })) continue;
          // The aircraft waiting on a shallow approach needs extra room to stay clear of the other path.
          const exitA = legA.length - fromA > tolerance ? legA.heading : a.junctionLegs[indexA + 1]?.heading;
          const exitB = legB.length - fromB > tolerance ? legB.heading : b.junctionLegs[indexB + 1]?.heading;
          nearest = { distanceA, distanceB, point, buffer: (spacing + this.units) / sine,
            aNeedsApproach: exitA !== undefined && Math.abs(angleDifference(exitA, approachB + 180)) < 2,
            bNeedsApproach: exitB !== undefined && Math.abs(angleDifference(exitB, approachA + 180)) < 2 };
        }
      }
      return nearest;
    }

    taxiCrossingHold(waiting, leader) {
      const crossing = waiting.taxiCrossing;
      if (crossing?.leader === leader.id && distance(leader, crossing.point) <= crossing.buffer
        && pointToSegment(leader, waiting, crossing.point) < crossing.spacing) {
        // The leader's remaining route may no longer touch the junction. Keep
        // braking toward the hold point until the leader has physically cleared it.
        return { distance: Math.max(0, distance(waiting, crossing.point) - crossing.buffer), kind: "crossing", crossing };
      }
      return null;
    }

    taxiJunctionLimits(a, b, spacing, minimumSpacing, blockA, blockB) {
      const crossing = this.taxiCrossing(a, b, spacing);
      const holdA = !a.onRunway && this.taxiCrossingHold(a.flight, b.flight);
      const holdB = !b.onRunway && this.taxiCrossingHold(b.flight, a.flight);
      if (!crossing && !holdA && !holdB) return null;

      // Give way outside the runway to traffic leaving it. Otherwise prefer the
      // aircraft that can clear the junction while the other stays safely back.
      const tightBlockA = blockA && this.taxiBlockerAhead(a.flight, a.legs, b.flight, minimumSpacing, minimumSpacing);
      const tightBlockB = blockB && this.taxiBlockerAhead(b.flight, b.legs, a.flight, minimumSpacing, minimumSpacing);
      const waitedA = Boolean(holdA || a.flight.taxiCrossing?.leader === b.flight.id);
      const waitedB = Boolean(holdB || b.flight.taxiCrossing?.leader === a.flight.id);
      let aFirst = Boolean(holdB);
      if (crossing) {
        if (crossing.aNeedsApproach !== crossing.bNeedsApproach) aFirst = !crossing.aNeedsApproach;
        else if (a.onRunway !== b.onRunway) aFirst = a.onRunway;
        else if (Boolean(tightBlockA) !== Boolean(tightBlockB)) aFirst = !tightBlockA;
        else if (waitedA !== waitedB) aFirst = waitedB;
        else aFirst = crossing.distanceA < crossing.distanceB
          || (crossing.distanceA === crossing.distanceB && a.flight.id < b.flight.id);
      }
      const held = aFirst ? holdB : holdA;
      const waiterBlock = aFirst ? blockB : blockA;
      const priorityBlock = aFirst ? tightBlockA : tightBlockB;
      const stop = crossing ? Math.max(0, (aFirst ? crossing.distanceB : crossing.distanceA) - crossing.buffer) : held.distance;
      const waiting = { distance: Math.min(stop, waiterBlock?.distance ?? Infinity), kind: "crossing",
        crossing: crossing ? { point: crossing.point, buffer: crossing.buffer, spacing: spacing + this.units,
          leader: (aFirst ? a.flight : b.flight).id } : held.crossing };
      return aFirst ? { a: priorityBlock, b: waiting } : { a: waiting, b: priorityBlock };
    }

    taxiQueueLimits(horizon = 0) {
      const limits = new Map();
      const ground = this.state.flights.filter(flight => flight.altitude === 0 && flight.status !== "handed-off");
      if (ground.length < 2 || !ground.some(flight => flight.route.length)) return limits;
      const traffic = ground.map(flight => {
        const legs = this.taxiQueueLegs(flight, horizon);
        const junctionLegs = legs.some(leg => leg.bend) ? this.taxiQueueLegs(flight, horizon, true) : legs;
        const last = legs.at(-1);
        // Include the actual curved path and the unrounded centreline used
        // for junction priority. Stationary traffic still blocks a taxiway.
        const bounds = segmentBounds(flight, flight);
        for (const { end } of legs) extendBounds(bounds, end);
        if (junctionLegs !== legs) for (const { end } of junctionLegs) extendBounds(bounds, end);
        return { flight, legs, junctionLegs, reach: last ? last.traveled + last.length : 0,
          bounds, radius: this.aircraftRadius(flight.kind), onRunway: this.groundPointOnRunway(flight) };
      });
      const limit = (flight, leader, restriction) => {
        if (!restriction) return;
        const previous = limits.get(flight);
        const leaders = previous?.leaders ?? (horizon ? new Set() : null);
        leaders?.add(leader.id);
        if (!previous || restriction.distance < previous.distance
          || (restriction.distance === previous.distance && leader.id < previous.leader)) {
          limits.set(flight, { ...restriction, leader: leader.id, leaders });
        }
      };
      for (const [index, a] of traffic.entries()) {
        for (let other = index + 1; other < traffic.length; other++) {
          const b = traffic[other];
          if (!a.reach && !b.reach) continue;
          const radii = a.radius + b.radius;
          const spacing = radii * 1.2 + 2 * this.units;
          // A leader which has just cleared the intersection can still hold
          // its follower even when their remaining paths no longer overlap.
          if (!boundsOverlap(a.bounds, b.bounds, spacing)
            && a.flight.taxiCrossing?.leader !== b.flight.id && b.flight.taxiCrossing?.leader !== a.flight.id) continue;
          const minimumSpacing = radii + this.units;
          if (distance(a.flight, b.flight) > a.reach + b.reach + spacing) continue;
          const blockA = !b.onRunway && this.taxiBlockerAhead(a.flight, a.legs, b.flight, spacing, minimumSpacing);
          const blockB = !a.onRunway && this.taxiBlockerAhead(b.flight, b.legs, a.flight, spacing, minimumSpacing);
          const junction = a.reach && b.reach && !(a.onRunway && b.onRunway)
            ? this.taxiJunctionLimits(a, b, spacing, minimumSpacing, blockA, blockB) : null;
          limit(a.flight, b.flight, junction ? junction.a : blockA);
          limit(b.flight, a.flight, junction ? junction.b : blockB);
        }
      }
      return limits;
    }

    tickFlight(flight, dt, queue) {
      flight.taxiFollowing = null;
      flight.taxiWaitingFor = null;
      flight.taxiCrossing = queue?.crossing ?? null;
      if (WAITING_STATUSES.has(flight.status)) flight.wait += dt;
      this.checkTaxiIncident(flight, dt);
      if (flight.crossingClearances?.length) this.checkCrossingClearances(flight);
      if (flight.status === "taxi-held" || flight.status === "stand-return-requested") return;
      const response = flight.response;
      if (response?.phase === "stopped") {
        this.driveEmergencyVehicles(response, dt);
        if (this.state.airportIncident || this.state.elapsed < response.clearAt) return;
        dt = Math.min(dt, this.state.elapsed - response.clearAt);
        this.beginEmergencyEscort(flight);
      } else if (response?.phase === "waiting-stand") {
        if (!this.state.airportIncident && this.state.elapsed >= response.retryAt) {
          response.retryAt = this.state.elapsed + EMERGENCY_STAND_RETRY;
          this.beginEmergencyEscort(flight);
        }
        return;
      }
      const takeoffRestriction = flight.status === "taking-off" || flight.status === "lining-up"
        ? this.runwayClosureReason(flight.runway) || this.visibilityClearanceReason(flight, "takeoff") : "";
      if (takeoffRestriction && this.isLiningUp(flight) && flight.takeoffHoldPoint) {
        this.cancelTakeoff(flight, takeoffRestriction);
      } else if (flight.status === "taking-off" && !this.isLiningUp(flight) && (flight.speed > 30 || takeoffRestriction)) {
        const end = this.ends.get(flight.runway);
        const start = flight.takeoffLineup?.at(-1) ?? end.threshold;
        const rollFraction = distance(start, flight) / distance(start, flight.route[0]);
        const reason = this.clearanceReason(flight, end, "takeoff")
          || (rollFraction >= 0.25 ? this.runwayDisruptionReason(flight, end, "takeoff") : "");
        if (reason) this.rejectTakeoff(flight, end, reason);
        else if (rollFraction >= 0.25) this.checkRunwayRollIncident(flight, end, true);
      } else if (flight.status === "landing" && flight.leg < 2) {
        const end = this.ends.get(flight.runway);
        const reason = this.clearanceReason(flight, end, "land") || this.runwayDisruptionReason(flight, end, "land");
        if (reason) this.startGoAround(flight, reason);
      } else if (flight.status === "landing" && flight.touchAndGoActive && flight.leg >= 2) {
        const end = this.ends.get(flight.runway);
        const reason = this.clearanceReason(flight, end, "takeoff");
        if (reason) {
          this.makeFullStop(flight, end);
          this.log(flight, `Making a full stop. ${reason}`, "warning", "pilot");
        }
      }

      if (this.airportMovementHeld(flight)) {
        flight.speed = 0;
        return;
      }

      const movementTime = dt * AIRCRAFT_MOVEMENT_SCALE;
      if (this.isStraightFlight(flight)) {
        Object.assign(flight, this.straightFlightPosition(flight, movementTime));
        return;
      }
      if (flight.status === "approaching" && flight.route.length) {
        this.advanceAirRoute(flight, movementTime);
        if (!flight.route.length) this.finishRoute(flight);
        return;
      }
      const next = flight.route[0];
      if (!next && flight.status === "lining-up") {
        const end = this.ends.get(flight.runway);
        const heading = compassHeading(end.threshold, end.opposite);
        const turn = angleDifference(heading, flight.heading);
        const limit = groundTurnRate(flight) * movementTime;
        flight.heading = normalizedHeading(flight.heading + clamp(turn, -limit, limit));
        if (Math.abs(turn) <= limit) {
          this.transition(flight, "lined-up");
          flight.vacateRoute = this.stoppedRunwayExitRoute(flight, end);
          flight.takeoffHoldPoint = null;
          flight.takeoffLineup = null;
          this.log(flight, `Lined up and waiting on runway ${departureRunwayName(flight)}.`, "request", "pilot");
        }
        return;
      }
      if (!next) return;
      flight.bank = this.rollBank(flight, 0, movementTime);
      const { pace, speed } = this.movement(flight);
      const arc = groundArc(flight, next);
      const remaining = arc?.length ?? distance(flight, next);
      const course = arc?.course ?? (remaining > 0 ? compassHeading(flight, next) : flight.heading);
      const steering = steersOnGround(flight);
      const hold = flight.runwayHold;
      const limit = Math.min(queue?.distance ?? Infinity, hold?.distance ?? Infinity);
      const travelLimit = limit > 1e-8 * this.units ? limit : 0;
      let movingTime = movementTime;
      let heading = course;
      let rollingPace = pace;
      let brakingForTraffic = false;
      if (steering && travelLimit > 0) {
        const currentHeading = Number.isFinite(flight.heading) ? flight.heading : course;
        const turn = angleDifference(course, currentHeading);
        const turnRate = groundTurnRate(flight);
        const steeringTime = Math.abs(turn) / turnRate;
        movingTime = Math.max(0, movementTime - steeringTime);
        // Align before moving when a bend cannot fit inside the pavement.
        if (!movingTime) heading = normalizedHeading(currentHeading + Math.sign(turn) * turnRate * movementTime);

        const taxiing = MOVING_TAXI_STATUSES.has(flight.status) || flight.status === "emergency-escort"
          || (flight.status === "taking-off" && this.isLiningUp(flight))
          || (flight.status === "landing" && flight.leg >= 3);
        if (arc) rollingPace = Math.min(rollingPace, arc.radius * turnRate * RADIANS_PER_DEGREE / this.units);
        const nextLeg = flight.route[1];
        const endCourse = arc ? next.heading : course;
        const brakingForTurn = nextLeg && Math.abs(angleDifference(compassHeading(next, nextLeg), endCourse)) >= TAXI_BRAKE_ANGLE;
        const entryPace = nextLeg?.taxiBend ? Math.abs(nextLeg.turnRadius) * turnRate * RADIANS_PER_DEGREE / this.units : 0;
        if (nextLeg?.taxiBend || brakingForTurn || (taxiing && !nextLeg)) {
          rollingPace = Math.min(rollingPace, Math.sqrt(entryPace ** 2 + 2 * TAXI_BRAKING * remaining / this.units));
        }
        if (taxiing) {
          const previousPace = steeringTime > 1e-8 ? 0 : pace * clamp((flight.speed ?? 0) / speed, 0, 1);
          rollingPace = Math.min(rollingPace, previousPace + TAXI_ACCELERATION * movingTime);
          const trafficPace = Math.sqrt(2 * TAXI_BRAKING * travelLimit / this.units);
          brakingForTraffic = trafficPace < rollingPace;
          rollingPace = Math.min(rollingPace, trafficPace);
        }
      }
      const normalTravel = rollingPace * this.units * movingTime;
      const travel = Math.min(normalTravel, travelLimit);
      if (queue && queue.distance <= limit && (brakingForTraffic || (travel < normalTravel && travel < remaining))) {
        flight.taxiFollowing = queue.leader;
        flight.taxiWaitingFor = queue.kind;
      }
      const progress = remaining ? Math.min(1, travel / remaining) : 1;
      const position = arc && progress > 0 && progress < 1 ? groundArcPosition(arc, progress) : moveBetween(flight, next, progress);
      if (flight.crossingClearances?.length) {
        const nextPosition = { ...position, altitude: 0 };
        flight.crossingClearances = flight.crossingClearances.filter(({ key }) =>
          !runwayOccupancy(this.runwaySurface(key), flight, nextPosition));
      }
      const turning = steering && travelLimit > 0 && remaining > 0;
      if (arc && travel > 0) heading = normalizedHeading(course + arc.sweep * progress);
      if (flight.status !== "pushing-back" && (turning || (travel > 0 && remaining > this.units * 0.05))) flight.heading = heading;
      flight.x = position.x;
      flight.y = position.y;
      const speedFraction = normalTravel && pace ? travel / (pace * this.units * movingTime) : 0;
      flight.speed = speed * speedFraction;
      const used = rollingPace ? Math.min(movingTime, remaining / (rollingPace * this.units)) : 0;
      flight.altitude = this.altitudeAfterMovement(flight, position, flight.leg, used);
      if (hold) {
        hold.distance = Math.max(0, hold.distance - Math.min(travel, remaining));
        if (hold.distance <= 1e-8 * this.units) {
          this.requestCrossing(flight);
          return;
        }
      }
      if (flight.status === "emergency-escort") this.moveEmergencyEscort(flight);
      if (progress === 1) {
        const touchdown = flight.status === "landing" && next === flight.touchdown;
        if (flight.status === "landing") {
          const end = this.ends.get(flight.runway);
          if ((next === end.landingThreshold && flight.altitude > MAX_THRESHOLD_ALTITUDE)
            || (touchdown && flight.altitude > MAX_TOUCHDOWN_ALTITUDE)) {
            this.startGoAround(flight, `Too high to land on runway ${end.id}.`);
            return;
          }
          if (touchdown) flight.altitude = 0;
        }
        flight.route.shift();
        flight.leg++;
        // The automatic exit after rollout can itself cross a parallel runway.
        if (flight.status === "landing" && flight.leg === 3 && flight.route.length) this.planRunwayHold(flight);
        if (touchdown && flight.route.length) {
          const end = this.ends.get(flight.runway);
          // An intersection may have filled up while the aircraft was on final.
          if (flight.landingExit && !this.runwayExitAvailable(flight, flight.route)) {
            this.setRoute(flight, this.runwayExitRoute(flight, end, this.landingRollout(flight, end)));
            flight.leg = 2;
          }
          this.checkRunwayRollIncident(flight, end, false);
          if (flight.status === "runway-excursion") return;
        }
        if (!flight.route.length) {
          const departing = flight.status === "taking-off";
          this.finishRoute(flight);
          if (departing) return "takeoff";
        }
        if (touchdown) return "landing";
      }
    }

    aircraftRadius(kind) {
      const scale = this.airport.geo?.worldPerMeter || 0.17 * this.units;
      return kind === "ga"
        ? clamp(5 * scale, 1.5 * this.units, 4 * this.units)
        : clamp(16 * scale, 3 * this.units, 6 * this.units);
    }

    forecastFlight(flight, horizon, queue) {
      const path = [{ ...positionOf(flight), time: 0 }];
      if (this.airportMovementHeld(flight)) return [...path, { ...path[0], time: horizon }];
      if (this.turningToHeading(flight) || (flight.status === "approaching" && flight.route.length)) {
        const sample = { ...flight, route: flight.route.slice() };
        const straight = this.isStraightFlight(flight);
        for (let time = 0; time < horizon;) {
          const step = Math.min(0.4, horizon - time);
          if (straight) Object.assign(sample, this.straightFlightPosition(sample, step * AIRCRAFT_MOVEMENT_SCALE));
          else this.advanceAirRoute(sample, step * AIRCRAFT_MOVEMENT_SCALE);
          time += step;
          path.push({ ...positionOf(sample), time });
        }
        return path;
      }
      if (this.isStraightFlight(flight)) {
        return [...path, { ...positionOf(this.straightFlightPosition(flight, horizon * AIRCRAFT_MOVEMENT_SCALE)), time: horizon }];
      }
      let taxiDistance = Math.min(queue?.distance ?? Infinity, flight.runwayHold?.distance ?? Infinity);
      let heading = flight.heading;
      for (const [index, waypoint] of flight.route.entries()) {
        let current = path.at(-1);
        if (current.time >= horizon || taxiDistance <= 1e-8 * this.units) break;
        const leg = flight.leg + index;
        // Most forecasts end on the current leg, with no need to copy the aircraft.
        const { pace } = this.movement(index === 0 ? flight : { ...flight, leg });
        if (!pace) break;
        const arc = groundArc(current, waypoint);
        const turnRate = groundTurnRate(flight);
        const worldPace = (arc ? Math.min(pace * this.units, arc.radius * turnRate * RADIANS_PER_DEGREE) : pace * this.units)
          * AIRCRAFT_MOVEMENT_SCALE;
        const duration = (arc?.length ?? distance(current, waypoint)) / worldPace;
        if (!duration) continue;
        const course = arc?.course ?? compassHeading(current, waypoint);
        if (steersOnGround(flight, leg) && Number.isFinite(heading)) {
          const turnTime = Math.abs(angleDifference(course, heading)) / (turnRate * AIRCRAFT_MOVEMENT_SCALE);
          const alignedAt = Math.min(horizon, current.time + turnTime);
          if (alignedAt > current.time) {
            current = { ...current, time: alignedAt };
            path.push(current);
            if (alignedAt >= horizon) break;
          }
        }
        if (flight.status !== "pushing-back") heading = arc ? waypoint.heading : course;
        const travelTime = Math.min(duration, horizon - current.time, taxiDistance / worldPace);
        taxiDistance -= travelTime * worldPace;
        const position = arc && travelTime < duration ? groundArcPosition(arc, travelTime / duration) : moveBetween(current, waypoint, travelTime / duration);
        const origin = current.altitude === flight.altitude ? flight : { ...flight, altitude: current.altitude };
        path.push({ ...position, time: current.time + travelTime,
          altitude: this.altitudeAfterMovement(origin, position, leg, travelTime * AIRCRAFT_MOVEMENT_SCALE) });
      }
      const last = path.at(-1);
      if (last.time < horizon) path.push({ ...last, time: horizon });
      return path;
    }

    emergencyRunwayBlocker(flight) {
      const runway = this.ends.get(flight.runway)?.runway;
      if (!runway) return null;
      return this.state.flights.find(other => other !== flight && other.response?.runwayOccupied && !other.groundIncident
        && this.ends.get(other.runway)?.runway === runway);
    }

    updateCollisionWarnings() {
      const state = this.state;
      this.nextCollisionWarningAt = state.elapsed + COLLISION_WARNING_INTERVAL * Math.max(1, state.speed);
      const horizon = Math.max(4, state.speed * 1.6) + 2 * Math.max(0, this.serviceLevel("tower") - 1);
      const taxiQueues = this.taxiQueueLimits(horizon);
      const forecasts = state.flights.filter(flight => flight.status !== "handed-off").map(flight => {
        flight.turnPreview = this.previewHeadingTurn(flight);
        const path = this.forecastFlight(flight, horizon, taxiQueues.get(flight));
        const bounds = forecastBounds(path);
        const moving = bounds.minX !== bounds.maxX || bounds.minY !== bounds.maxY || bounds.minAltitude !== bounds.maxAltitude;
        return { flight, path, bounds, moving, radius: this.aircraftRadius(flight.kind), vertical: altitudeRadius(flight) };
      });
      const warningIds = new Set();
      for (const { flight, path } of forecasts) {
        if (flight.status !== "landing" || flight.leg >= 2 || path.at(-1).altitude > 0) continue;
        const blocker = this.emergencyRunwayBlocker(flight);
        if (blocker) {
          warningIds.add(flight.id);
          warningIds.add(blocker.id);
        }
      }
      for (let first = 0; first < forecasts.length; first++) {
        const a = forecasts[first];
        for (let second = first + 1; second < forecasts.length; second++) {
          const b = forecasts[second];
          if (!a.moving && !b.moving) continue;
          const horizontal = (a.radius + b.radius) * 1.2;
          const vertical = a.vertical + b.vertical + 35;
          if (forecastsMayMeet(a.bounds, b.bounds, horizontal, vertical)
            && predictedContact(a.path, b.path, horizontal, vertical, this.runwaySurfaces)) {
            warningIds.add(a.flight.id);
            warningIds.add(b.flight.id);
          }
        }
      }
      state.collisionWarnings = [...warningIds];
    }

    recordIncursion(flight, message, involved = flight ? [flight] : []) {
      this.state.stats.incursions++;
      this.adjustTowerSafety(-1);
      const detail = flight?.callsign ? `${message.replace(/\.$/, "")} · ${flight.callsign}` : message;
      this.progression?.recordIncursion(this.airport.icao, involved, detail);
      this.log(flight, message, "incursion");
    }

    recordRunwayIncursions(trajectories) {
      if (trajectories.length < 2) {
        this.activeIncursions.clear();
        return;
      }

      for (const surface of this.runwaySurfaces) {
        const previouslyActive = this.activeIncursions.has(surface);
        const events = [];
        for (const { flight, start } of trajectories) {
          const interval = runwayOccupancy(surface, start, flight);
          if (!interval) continue;
          events.push({ time: interval.from, entering: true, flight });
          if (interval.to < 1) events.push({ time: interval.to, entering: false, flight });
        }
        events.sort((a, b) => a.time - b.time || Number(b.entering) - Number(a.entering));

        const occupants = new Set();
        for (const { time, entering, flight } of events) {
          if (entering) {
            occupants.add(flight);
            if (occupants.size === 2 && !(time === 0 && previouslyActive)) {
              const involved = [...occupants];
              const callsigns = involved.map(aircraft => aircraft.callsign).join(" and ");
              this.recordIncursion(null, `Runway ${surface.name} incursion involving ${callsigns}.`, involved);
            }
          } else {
            occupants.delete(flight);
          }
        }
        if (occupants.size >= 2) this.activeIncursions.add(surface);
        else this.activeIncursions.delete(surface);
      }
    }

    collisionReplayFrame() {
      const { elapsed, flights, passingTraffic, activeRunways, weather, collisionWarnings,
        runwayStopBars, runwaySnow, runwayDebris, runwayMaintenance, snowPlow, airportIncident, militaryExercise, log } = this.state;
      const runwayConditions = this.progression && Object.fromEntries(this.runwaySurfaces.map(({ threshold }) =>
        [threshold.id, this.runwayCondition(threshold.id)]));
      // Movement only shifts the route or replaces it. Share immutable waypoint
      // geometry between samples, while keeping each remaining route and all
      // mutable state independent. getCollisionReplay clones the result for UI use.
      const frame = structuredClone({ elapsed, flights: flights.map(flight => ({ ...flight, route: null })),
        passingTraffic, activeRunways, weather, collisionWarnings, runwayConditions,
        runwayStopBars, runwaySnow, runwayDebris, runwayMaintenance, snowPlow, airportIncident, militaryExercise,
        log: log.slice(0, REPLAY_RADIO_LIMIT) });
      for (let index = 0; index < flights.length; index++) frame.flights[index].route = flights[index].route.slice();
      return frame;
    }

    sampleCollisionReplay() {
      const { elapsed } = this.state;
      if (this.initialArrivals || elapsed + 1e-8 < this.nextReplaySample) return;
      this.collisionReplaySamples.push(this.collisionReplayFrame());
      if (this.collisionReplaySamples.length > REPLAY_SAMPLE_LIMIT) this.collisionReplaySamples.shift();
      this.nextReplaySample = (Math.floor((elapsed + 1e-8) / REPLAY_SAMPLE_INTERVAL) + 1) * REPLAY_SAMPLE_INTERVAL;
    }

    recordCollisionReplay(collision, trajectories, fraction, destroyed) {
      if (this.initialArrivals) return;
      const before = this.collisionReplaySamples.filter(frame => frame.elapsed < collision.elapsed - 1e-8);
      const early = before.findLast(frame => frame.elapsed <= collision.elapsed - 2 + 1e-8) ?? before[0];
      const later = before.findLast(frame => frame.elapsed <= collision.elapsed - 1 + 1e-8);
      const near = later && later !== early ? later : before.at(-1);
      const frames = [early, near === early ? undefined : near].filter(Boolean);
      const impact = this.collisionReplayFrame();
      const movement = new Map(trajectories.map(trajectory => [trajectory.flight.id, trajectory]));
      impact.elapsed = collision.elapsed;
      impact.flights = impact.flights.filter(flight => !destroyed.has(flight.id));
      for (const flight of impact.flights) {
        const trajectory = movement.get(flight.id);
        if (trajectory) Object.assign(flight, positionAlong(trajectory.start, trajectory.flight, fraction));
      }
      // The collision radio call was just logged at the end of this tick.
      if (impact.log[0]?.kind === "collision") impact.log[0].time = collision.elapsed;
      impact.log = impact.log.filter(entry => entry.time <= collision.elapsed + 1e-8);
      frames.push(impact);
      this.collisionReplays.set(collision.id, { collision: structuredClone(collision), frames });
    }

    resolveCollisions(trajectories, dt, movements = []) {
      const state = this.state;
      const contacts = [];
      for (const { flight, movement } of movements) {
        if (movement !== "landing") continue;
        const blocker = this.emergencyRunwayBlocker(flight);
        if (!blocker) continue;
        const a = trajectories.find(item => item.flight === flight);
        const b = trajectories.find(item => item.flight === blocker);
        if (a && b) contacts.push({ a, b, fraction: 1, runway: flight.runway });
      }
      for (let first = 0; first < trajectories.length; first++) {
        const a = trajectories[first];
        for (let second = first + 1; second < trajectories.length; second++) {
          const b = trajectories[second];
          if (a.flight.x === a.start.x && a.flight.y === a.start.y && a.flight.altitude === a.start.altitude
            && b.flight.x === b.start.x && b.flight.y === b.start.y && b.flight.altitude === b.start.altitude) continue;
          const horizontal = a.radius + b.radius;
          const vertical = a.vertical + b.vertical;
          const fraction = collisionContactFraction(a.start, a.flight, b.start, b.flight, horizontal, vertical, this.runwaySurfaces);
          if (fraction !== null) contacts.push({ a, b, fraction });
        }
      }
      for (const a of trajectories) {
        const crashAt = a.flight.emergency?.crashAt;
        if (pendingEmergency(a.flight) && Number.isFinite(crashAt) && crashAt <= state.elapsed) {
          contacts.push({ a, fraction: 1 });
        }
      }
      if (!contacts.length) return;

      contacts.sort((a, b) => a.fraction - b.fraction);
      const destroyed = new Set();
      for (const { a, b, fraction, runway } of contacts) {
        const involved = b ? [a.flight, b.flight] : [a.flight];
        const flightIds = involved.map(flight => flight.id);
        if (flightIds.some(id => destroyed.has(id))) continue;
        const callsigns = involved.map(flight => flight.callsign);
        const position = b && !runway
          ? moveBetween(moveBetween(a.start, a.flight, fraction), moveBetween(b.start, b.flight, fraction), 0.5)
          : { x: a.flight.x, y: a.flight.y };
        const collision = { id: ++state.stats.collisions, ...position,
          elapsed: state.elapsed - (1 - fraction) * dt, flightIds, callsigns, ...(!b && { kind: "crash" }) };
        this.adjustTowerSafety(-2);
        state.collisions.push(collision);
        if (state.collisions.length > COLLISION_HISTORY_LIMIT) this.collisionReplays.delete(state.collisions.shift().id);
        const message = !b ? `${callsigns[0]} crashed. ${a.flight.emergency.crashReason ?? a.flight.emergency.reason}.`
          : runway ? `Collision on runway ${runway} during emergency response involving ${callsigns.join(" and ")}.`
            : `Collision involving ${callsigns.join(" and ")}.`;
        this.log(null, message, "collision");
        this.recordCollisionReplay(collision, trajectories, fraction, destroyed);
        for (const id of flightIds) destroyed.add(id);
        if (state.collisionMode === "realistic") {
          state.gameOver = true;
          this.setPaused(true);
          break;
        }
      }
      state.flights = state.flights.filter(flight => !destroyed.has(flight.id));
      state.collisionWarnings = state.gameOver ? [] : state.collisionWarnings.filter(id => !destroyed.has(id));
    }

    tickTraffic(dt) {
      const state = this.state;
      if (this.firstArrivalDue !== null) {
        if (state.elapsed >= this.firstArrivalDue) {
          this.firstArrivalDue = null;
          const kind = this.random() < GA_TRAFFIC_CHANCE ? "ga" : "commercial";
          this.spawn("arrival", kind, { allowTraining: false, opening: true });
        }
        return;
      }

      const difficulty = state.difficulty / 100;
      const trafficInterval = TRAFFIC_INTERVAL.calm * (1 - difficulty) + TRAFFIC_INTERVAL.chaos * difficulty;
      const chaosRamp = Math.max(0, (difficulty - CHAOS_TRAFFIC.startsAt) / (1 - CHAOS_TRAFFIC.startsAt));
      const trafficRate = 1 + CHAOS_TRAFFIC.extraRate * chaosRamp ** 2;
      this.trafficProgress += dt * trafficRate / trafficInterval;
      const cap = Math.round(9 + difficulty * 19 + CHAOS_TRAFFIC.extraCapacity * chaosRamp);
      if (this.trafficProgress >= 1) {
        this.trafficProgress -= 1;
        if (state.flights.filter(flight => !TERMINAL_STATUSES.has(flight.status)).length < cap) {
          const direction = this.random() < 0.54 ? "arrival" : "departure";
          const kind = this.random() < GA_TRAFFIC_CHANCE ? "ga" : "commercial";
          if (!this.spawn(direction, kind)) this.spawn("arrival", kind);
        }
      }
    }

    continueAfterHandoff(flight, diversion) {
      const { pace, speed } = this.movement(flight);
      const elapsed = this.state.elapsed;
      const start = positionOf(flight);
      const end = offset(start, flight.heading, pace * this.units * AIRCRAFT_MOVEMENT_SCALE * HANDOFF_RADAR_DURATION);
      const destination = diversion?.icao || (diversion ? "Alternate" : "Departure");
      const wakeTime = Math.max(0, (flight.wakeEncounter?.until ?? elapsed) - elapsed);
      this.state.passingTraffic.push({
        ...start, start, end, heading: flight.heading, speed: flight.speed || speed,
        id: `handoff-${flight.id}`, callsign: flight.callsign, airlineCode: flight.airlineCode,
        type: flight.type, kind: flight.kind, destination,
        climbRate: diversion ? 0 : flight.kind === "ga" ? 22 : 45, wakeTime,
        wakeClimbFactor: flight.wakeEncounter?.climbFactor ?? 1,
        enteredAt: elapsed, duration: HANDOFF_RADAR_DURATION, progress: 0, fromHandoff: true
      });
    }

    spawnPassingTraffic() {
      const airports = this.passingAirports ??= root.AirstryAirports?.passingTrafficAirports?.(this.airport) ?? [];
      const destinations = airports.length >= 2 ? airports : AMBIENT_SECTORS.map((name, index) => {
        const heading = index * 45;
        return { ...offset({ x: 0, y: 0 }, heading, 1), icao: `${name} sector`, heading };
      });
      const pick = items => items[Math.floor(Math.random() * items.length)];
      const origin = pick(destinations);
      const opposite = destinations.filter(airport => Math.abs(angleDifference(airport.heading, origin.heading)) >= 120);
      const destination = pick(opposite.length ? opposite : destinations.filter(airport => airport !== origin));
      const heading = compassHeading(origin, destination);
      const center = offset(this.sectorCenter, heading + 90, (Math.random() - 0.5) * 260 * this.units);
      const start = offset(center, heading + 180, 410 * this.units);
      const end = offset(center, heading, 410 * this.units);
      const airline = pick(this.passingAirlines);
      const id = this.nextPassingFlightId++;
      const speed = Math.round(330 + Math.random() * 140);
      this.state.passingTraffic.push({
        ...start, heading, speed, start, end,
        id: `passing-${id}`, callsign: `${airline.prefix}${7000 + id % 3000}`, airlineCode: airline.prefix,
        type: pick(airline.types), kind: "commercial",
        altitude: 21000 + Math.floor(Math.random() * 19) * 1000,
        origin: origin.icao, destination: destination.icao,
        enteredAt: this.state.elapsed, duration: distance(start, end) * 8 / (speed * this.units * AIRCRAFT_MOVEMENT_SCALE),
        progress: 0
      });
    }

    tickPassingTraffic() {
      const { elapsed, passingTraffic, ambientTraffic } = this.state;
      for (let index = passingTraffic.length - 1; index >= 0; index--) {
        const flight = passingTraffic[index];
        const time = elapsed - flight.enteredAt;
        const progress = time / flight.duration;
        if (progress >= 1) passingTraffic.splice(index, 1);
        else {
          Object.assign(flight, moveBetween(flight.start, flight.end, progress), { progress });
          if (flight.fromHandoff) {
            const effectiveClimbTime = time - (1 - flight.wakeClimbFactor) * Math.min(time, flight.wakeTime);
            flight.altitude = flight.start.altitude + flight.climbRate * effectiveClimbTime;
          }
        }
      }
      const level = AMBIENT_TRAFFIC_LEVELS[ambientTraffic];
      if (elapsed < this.passingTrafficDue || passingTraffic.filter(flight => !flight.fromHandoff).length >= level.limit) return;
      this.spawnPassingTraffic();
      const [min, max] = level.interval;
      this.passingTrafficDue = elapsed + min + Math.random() * (max - min);
    }

    tickMilitaryExercise() {
      const state = this.state;
      if (!state.militaryExercise && state.elapsed >= this.militaryExerciseDue) {
        const end = this.ends.get(this.choose(state.activeRunways.arrival));
        const side = this.random() < 0.5 ? -1 : 1;
        const backcourse = offset(end.threshold, end.heading + 180, 420 * this.units);
        const position = offset(backcourse, end.heading + 90 * side, this.range(155, 230) * this.units);
        const sector = AMBIENT_SECTORS[Math.round(compassHeading(this.sectorCenter, position) / 45) % AMBIENT_SECTORS.length];
        state.militaryExercise = {
          ...position, sector, radius: this.range(95, 125) * this.units, startedAt: state.elapsed,
          endsAt: state.elapsed + this.range(...MILITARY_EXERCISE_DURATION)
        };
        this.militaryTrafficCheckAt = state.elapsed;
        this.log(null, `Military exercise in the ${sector.toLowerCase()} sector. Keep aircraft clear of the restricted area. Entry incurs a penalty.`, "warning");
      }
      const exercise = state.militaryExercise;
      if (!exercise) return;
      if (state.elapsed >= exercise.endsAt) {
        state.militaryExercise = null;
        this.militaryExerciseDue = state.elapsed + this.range(...MILITARY_EXERCISE_INTERVAL);
        this.log(null, "Military exercise complete. The restricted airspace is open.", "system");
        return;
      }
      if (state.elapsed < this.militaryTrafficCheckAt) return;
      this.militaryTrafficCheckAt = state.elapsed + 0.5;
      for (const flight of state.flights) this.checkMilitaryRoute(flight, exercise);
    }

    checkMilitaryRoute(flight, exercise) {
      const airborneArrival = flight.status === "approaching" || flight.status === "going-around"
        || (flight.status === "landing" && flight.altitude > 0);
      const outbound = flight.altitude > 0 && (flight.status === "climbing"
        || flight.status === "handoff-ready" || flight.status === "diverting");
      if (!airborneArrival && !outbound) return;
      const horizon = Math.min(MILITARY_WARNING_TIME, exercise.endsAt - this.state.elapsed);
      const reach = this.movement(flight).pace * this.units * AIRCRAFT_MOVEMENT_SCALE * horizon;
      if (distance(flight, exercise) > exercise.radius + reach) {
        flight.militaryWarning = null;
        return;
      }
      if (airborneArrival && flight.militaryAvoidance?.exercise === exercise.startedAt
        && flight.targetHeading === flight.militaryAvoidance.heading) return;
      const entryTime = firstAirspaceEntry(this.forecastFlight(flight, horizon), exercise);
      if (!Number.isFinite(entryTime)) {
        flight.militaryWarning = null;
        return;
      }
      if (outbound || entryTime > MILITARY_AVOIDANCE_TIME) {
        if (flight.militaryWarning !== exercise.startedAt) {
          flight.militaryWarning = exercise.startedAt;
          const request = outbound ? "Request handoff." : "Request vectors around the exercise.";
          this.log(flight, `Restricted military airspace ahead. ${request}`, "warning", "pilot");
        }
        return;
      }
      const outward = compassHeading(exercise, flight);
      const side = angleDifference(flight.heading, outward) < 0 ? -1 : 1;
      const heading = Math.round((outward + 45 * side + 360) % 360) % 360;
      if (flight.landingCleared || flight.status === "landing") {
        this.startGoAround(flight, "Restricted military airspace ahead.", heading);
      } else {
        this.continueStraight(flight, "vector", heading);
        this.log(flight, `Turning clear of the military exercise on heading ${String(heading || 360).padStart(3, "0")}. Request onward clearance.`, "warning", "pilot");
      }
      if (flight.status !== "diverting") flight.militaryAvoidance = { exercise: exercise.startedAt, heading };
    }

    recordMilitaryEntries(trajectories, exercise, dt) {
      // Use the zone active during this movement, including the partial tick before it expires.
      const activeFraction = Math.min(1, (exercise.endsAt - (this.state.elapsed - dt)) / dt);
      if (activeFraction <= 0) return;

      for (const { flight, start } of trajectories) {
        if (flight.militaryViolationAt === exercise.startedAt || (start.altitude <= 0 && flight.altitude <= 0)
          || distance(start, exercise) <= exercise.radius) continue;
        const end = activeFraction === 1 ? flight : moveBetween(start, flight, activeFraction);
        if (pointToSegment(exercise, start, end) > exercise.radius) continue;

        flight.militaryViolationAt = exercise.startedAt;
        this.progression?.recordRestrictedAirspace(this.airport.icao, flight);
        this.log(flight, this.progression ? "Restricted military airspace entered. Financial and reputation penalties applied."
          : "Restricted military airspace entered.", "warning");
      }
    }

    canLeaveSector(flight) {
      return flight.status === "diverting"
        || (flight.direction === "arrival" && this.isStraightApproach(flight) && !flight.fuelWarning && !pendingEmergency(flight));
    }

    leftSector(flight) {
      return this.canLeaveSector(flight)
        && distance(flight, this.sectorCenter) > SECTOR_RADIUS * this.units;
    }

    warnBeforeSectorExit(flight) {
      let leavingSoon = false;
      if (this.canLeaveSector(flight) && !this.turningToHeading(flight)) {
        // The forward intersection of the current heading with the sector circle.
        const radius = SECTOR_RADIUS * this.units;
        const x = this.sectorCenter.x - flight.x;
        const y = this.sectorCenter.y - flight.y;
        const angle = flight.heading * RADIANS_PER_DEGREE;
        const along = x * Math.sin(angle) - y * Math.cos(angle);
        const inside = radius ** 2 - x ** 2 - y ** 2;
        if (inside >= 0) {
          const remaining = along + Math.sqrt(along ** 2 + inside);
          const seconds = remaining / (this.movement(flight).pace * AIRCRAFT_MOVEMENT_SCALE * this.units);
          if (flight.status === "diverting") flight.diversion.exitAt = this.state.elapsed + seconds;
          leavingSoon = seconds <= SECTOR_EXIT_WARNING_SECONDS;
        }
      }
      if (Boolean(flight.sectorExitWarning) === leavingSoon) return;
      flight.sectorExitWarning = leavingSoon;
      if (leavingSoon) {
        const request = flight.status === "diverting" ? "Request diversion handoff to Center."
          : this.visibilityRestriction(flight, "land") ? "Request diversion due to weather." : "Request approach or a new heading.";
        this.log(flight, `Approaching the sector boundary. ${request}`, "warning", "pilot");
      }
    }

    recordSectorExit(flight) {
      if (flight.status === "diverting") {
        this.continueAfterHandoff(flight, flight.diversion);
        this.adjustTowerSafety(-0.5);
        this.log(flight, "Missed diversion handoff. Center took over at the sector boundary. Tower safety −0.5.", "warning");
        return;
      }
      this.stopGroundTimer(flight);
      if (!this.progression) {
        this.log(flight, "Leaving the sector. Contacting Center.", "system", "pilot");
        return;
      }
      const waived = this.vfrWeatherBlocked(flight);
      this.log(flight, `Leaving the sector. Contacting Center. ${waived ? "VFR weather waiver." : "Unhandled arrival penalty applied."}`,
        "warning", "pilot");
      if (!waived) this.progression.recordUnhandledArrival(this.airport.icao, flight);
    }

    updateEmergency(flight) {
      if (!pendingEmergency(flight)) return;
      if (flight.status === "landing" && flight.leg >= 2) {
        flight.emergency.status = "landed";
        this.log(flight, "Emergency aircraft on the ground.", "request", "pilot");
      } else if (flight.emergency.status === "active" && this.state.elapsed >= flight.emergency.deadline) {
        flight.emergency.status = "expired";
        this.recordIncursion(flight, "Emergency landing deadline missed.");
      }
    }

    tick(dt) {
      const state = this.state;
      this.sampleCollisionReplay();
      const militaryExercise = state.militaryExercise;
      const trajectories = state.flights.filter(flight => flight.status !== "handed-off")
        .map(flight => ({ flight, start: positionOf(flight), radius: this.aircraftRadius(flight.kind), vertical: altitudeRadius(flight) }));
      state.elapsed += dt;
      this.tickAirportIncident();
      this.tickMilitaryExercise();
      this.updateRunwaySnow(dt);
      this.updateSnowPlow();
      this.updateDebrisCleanups();
      this.updateRunwayMaintenance();
      this.progression?.advance(this.airport.icao, dt, state.activeRunways, state.runwayMaintenance,
        id => this.runwaySupportsOperatingIncome(id), prefix => this.canServeAirline(prefix));
      this.#tickArrivalEmergencies();
      this.updateArrivalSequences(dt);
      const movements = [];
      const taxiQueues = this.taxiQueueLimits();
      for (const flight of state.flights) {
        const movement = this.tickFlight(flight, dt, taxiQueues.get(flight));
        if (movement) movements.push({ flight, movement });
        if (flight.goAroundRunway && !this.missedApproachClearanceReason(flight)) flight.goAroundRunway = null;
        if (flight.status === "diverting" && this.leftSector(flight)) {
          // Center takes responsibility before this tick's fuel and crash deadlines.
          flight.emergency = null;
          continue;
        }
        this.updateArrivalFuel(flight, dt);
        this.updateEmergency(flight);
      }
      if (militaryExercise) this.recordMilitaryEntries(trajectories, militaryExercise, dt);
      this.recordRunwayIncursions(trajectories);
      this.resolveCollisions(trajectories, dt, movements);
      for (const { flight, movement } of movements) {
        if (!state.flights.includes(flight)) continue;
        this.progression?.recordMovement(this.airport.icao, flight, movement);
        if (movement !== "takeoff") continue;
        this.stopGroundTimer(flight);
        if (!this.#maybeReturnDeparture(flight)) this.log(flight, "Airborne. Ready for handoff.", "request");
      }
      for (const flight of state.flights) {
        if (flight.wakeEncounter?.until <= state.elapsed) {
          flight.wakeEncounter = null;
          if (flight.status === "climbing" || flight.status === "handoff-ready") {
            this.log(flight, "Clear of wake turbulence. Resuming normal climb.", "system", "pilot");
          }
        }
        if (this.progression) this.updateGroundDelay(flight);
        if (this.progression || flight.status === "diverting") this.warnBeforeSectorExit(flight);
        this.updateHandoffDelay(flight);
      }
      if (state.gameOver) return;

      const completed = flight => TERMINAL_STATUSES.has(flight.status) && state.elapsed - flight.phaseStarted > 7;
      if (state.flights.some(flight => this.leftSector(flight) || completed(flight))) {
        const leaving = [];
        state.flights = state.flights.filter(flight => {
          if (this.leftSector(flight)) {
            leaving.push(flight);
            return false;
          }
          return !completed(flight);
        });
        for (const flight of leaving) this.recordSectorExit(flight);
      }

      this.tickTraffic(dt);
      this.tickPassingTraffic();

      if (state.weatherMode === "random" && state.elapsed >= this.weatherDue) {
        this.setWeather(this.makeWeather(state.weather), { mode: "random" });
      }
    }

    step(deltaSeconds) {
      if (this.state.paused || !Number.isFinite(deltaSeconds) || deltaSeconds <= 0) return this.state;
      let remaining = deltaSeconds * this.state.speed;
      while (remaining > 0.0001 && !this.state.gameOver) {
        const untilPlowingComplete = (this.state.snowPlow?.endsAt ?? Infinity) - this.state.elapsed;
        let dt = Math.min(0.1, remaining, untilPlowingComplete > 0 ? untilPlowingComplete : Infinity);
        for (const { endsAt } of Object.values(this.state.runwayMaintenance)) {
          const untilComplete = (endsAt ?? Infinity) - this.state.elapsed;
          if (untilComplete > 0) dt = Math.min(dt, untilComplete);
        }
        for (const flight of this.state.flights) {
          if (!pendingEmergency(flight)) continue;
          const { status, deadline, crashAt } = flight.emergency;
          const next = status === "active" ? deadline : crashAt ?? Infinity;
          const untilEmergencyEvent = next - this.state.elapsed;
          if (untilEmergencyEvent > 0) dt = Math.min(dt, untilEmergencyEvent);
        }
        this.tick(dt);
        remaining -= dt;
      }
      // Forecasts can refresh less often while collisions still resolve on every tick.
      if (!this.state.gameOver && this.state.elapsed >= this.nextCollisionWarningAt - 1e-8) this.updateCollisionWarnings();
      this.updateRunwayStopBars();
      return this.state;
    }
  }

  root.AirstrySimulation = AirstrySimulation;
  if (typeof module !== "undefined" && module.exports) module.exports = AirstrySimulation;
})(typeof window === "undefined" ? globalThis : window);
