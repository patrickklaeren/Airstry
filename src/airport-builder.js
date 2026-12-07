(function (root) {
  "use strict";

  const bounds = Object.freeze({ minX: 0, minY: 0, maxX: 1000, maxY: 700 });
  const grid = 20;
  const worldPerMeter = 0.28;
  const passengersPerTerminal = 500;
  const passengersPerParkingSpace = 2;
  const maxGateTaxiDistance = 60;
  const maxFacilityTaxiDistance = 100;
  const maxGateTerminalDistance = 65;
  const epsilon = 1e-6;
  const airportCode = "CSTM";
  const defaultName = "New Airfield";
  const starterTypes = ["terminal", "tower", "gate", "taxiway", "runway"];
  const serviceTypes = ["hangar", "operations", "fire", "police"];
  const catalog = Object.freeze({
    terminal: {
      label: "Terminal", cost: 15000, unlockCost: 0, width: 100, height: 56, upgrades: [8500, 14000],
      description: "Place near gates or connect it to another terminal. Adds capacity for 500 passengers per hour. Upgrades give commercial departures more time on the ground."
    },
    tower: {
      label: "Control tower", cost: 8000, unlockCost: 0, width: 24, height: 24, upgrades: [6000, 9500],
      description: "Required to open the airport. Upgrades give earlier collision warnings."
    },
    gate: {
      label: "Gate", cost: 2000, unlockCost: 0, width: 18, height: 18,
      description: "Place at least three gates between a terminal and a connected taxiway."
    },
    taxiway: {
      label: "Taxiway", rate: 11, unlockCost: 0, width: 6, length: true,
      description: "Click two points. Join the taxiway network to a runway threshold."
    },
    runway: {
      label: "Runway", rate: 20, unlockCost: 0, width: 14, length: true,
      description: "Click two points at least 700 m apart. Longer runways can serve larger aircraft."
    },
    "jet-bridge": {
      label: "Jet bridge", cost: 3000, unlockCost: 1000, width: 7, length: true, attachments: ["terminal", "gate"],
      description: "Connect a terminal to a nearby gate. Select the terminal, then the gate."
    },
    "parking-small": {
      label: "Small parking lot", cost: 3000, unlockCost: 1000, width: 44, height: 30, parkingSpaces: 40,
      description: "Adds 40 parking spaces and capacity for 80 passengers per hour."
    },
    "parking-medium": {
      label: "Medium parking lot", cost: 6000, unlockCost: 1750, width: 66, height: 44, parkingSpaces: 100,
      description: "Adds 100 parking spaces and capacity for 200 passengers per hour."
    },
    "parking-large": {
      label: "Large parking lot", cost: 10000, unlockCost: 3000, width: 90, height: 62, parkingSpaces: 200,
      description: "Adds 200 parking spaces and capacity for 400 passengers per hour."
    },
    "walkway-ground": {
      label: "Ground walkway", rate: 7, unlockCost: 1500, width: 9, length: true, attachments: ["terminal", "terminal"],
      description: "Connect two terminals. Ground walkways need a path that avoids taxiways and runways."
    },
    "walkway-suspended": {
      label: "Suspended walkway", rate: 11, unlockCost: 2750, width: 10, length: true, attachments: ["terminal", "terminal"],
      description: "Connect two terminals. Suspended walkways can span taxiways, and must avoid runways."
    },
    hangar: {
      label: "Hangar", cost: 7000, unlockCost: 4000, width: 46, height: 40, upgrades: [4500, 7500],
      description: "Connect to a taxiway. Supports faster general aviation pushback."
    },
    operations: {
      label: "Airport operations center", cost: 9500, unlockCost: 6000, width: 46, height: 36, upgrades: [7000, 10000],
      description: "Connect to a taxiway to dispatch snow plows and debris crews. Upgrades speed up clearance work."
    },
    fire: {
      label: "Fire station", cost: 11000, unlockCost: 6500, width: 46, height: 36, upgrades: [6000, 9500],
      description: "Connect to a taxiway to shorten the emergency response."
    },
    police: {
      label: "Police station", cost: 7000, unlockCost: 4000, width: 40, height: 34, upgrades: [5000, 7500],
      description: "Place near a terminal or taxiway to shorten drone and wildlife holds."
    }
  });
  const simpleAirfield = [
    ["terminal", { x: 320, y: 220 }],
    ["tower", { x: 440, y: 200 }],
    ["gate", { x: 260, y: 280 }],
    ["gate", { x: 320, y: 280 }],
    ["gate", { x: 380, y: 280 }],
    ["taxiway", { x: 200, y: 320 }, { x: 560, y: 320 }],
    ["runway", { x: 560, y: 320 }, { x: 920, y: 320 }]
  ];

  const success = (cost, note, message, item) => ({ ok: true, cost, note, message, item });
  const failure = (message, cost = 0, length = 0) => ({ ok: false, message, cost, length });
  const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const samePoint = (a, b) => distance(a, b) <= epsilon;
  const validPoint = point => Number.isFinite(point?.x) && Number.isFinite(point.y);
  const heading = (a, b) => (Math.atan2(b.x - a.x, a.y - b.y) * 180 / Math.PI + 360) % 360;
  const typeInfo = type => Object.hasOwn(catalog, type) ? catalog[type] : null;
  const nameOf = value => String(value ?? "").trim().slice(0, 48) || defaultName;
  const canAfford = (balance, cost) => Number.isFinite(balance) && balance >= cost;
  const normalizeRotation = degrees => Number.isInteger(degrees) && degrees % 90 === 0 ? (degrees % 360 + 360) % 360 : 0;
  const placementCost = (spec, length) => spec.rate ? Math.ceil(length * spec.rate) : spec.cost;

  function dimensions(type, rotation = 0) {
    const spec = typeInfo(type);
    if (!spec) return null;
    const { width, height } = spec;
    return normalizeRotation(rotation) % 180 ? { width: height, height: width } : { width, height };
  }

  function rectangle({ type, start, rotation }, margin = 0) {
    const { width, height } = dimensions(type, rotation);
    return {
      left: start.x - width / 2 - margin, right: start.x + width / 2 + margin,
      top: start.y - height / 2 - margin, bottom: start.y + height / 2 + margin
    };
  }

  function corners({ left, right, top, bottom }) {
    return [{ x: left, y: top }, { x: right, y: top }, { x: right, y: bottom }, { x: left, y: bottom }];
  }

  function pointInBox(point, box) {
    return point.x >= box.left && point.x <= box.right && point.y >= box.top && point.y <= box.bottom;
  }

  function boxesOverlap(first, second) {
    return first.left < second.right && first.right > second.left && first.top < second.bottom && first.bottom > second.top;
  }

  function distanceToBox(point, box) {
    return Math.hypot(Math.max(box.left - point.x, point.x - box.right, 0),
      Math.max(box.top - point.y, point.y - box.bottom, 0));
  }

  function attachmentEdge(from, to) {
    const { width, height } = dimensions(from.type, from.rotation);
    const dx = to.x - from.start.x;
    const dy = to.y - from.start.y;
    const fraction = 1 / Math.max(Math.abs(dx) / (width / 2), Math.abs(dy) / (height / 2));
    return { x: from.start.x + dx * fraction, y: from.start.y + dy * fraction };
  }

  function project(point, start, end) {
    const dx = end.x - start.x;
    const dy = end.y - start.y;
    const fraction = Math.max(0, Math.min(1, ((point.x - start.x) * dx + (point.y - start.y) * dy) / (dx * dx + dy * dy)));
    return { x: start.x + dx * fraction, y: start.y + dy * fraction };
  }

  function cross(a, b, c) {
    return (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
  }

  function segmentContains(start, end, point) {
    return samePoint(point, project(point, start, end));
  }

  function segmentsConnect(a, b, c, d) {
    const cSide = cross(a, b, c);
    const dSide = cross(a, b, d);
    const aSide = cross(c, d, a);
    const bSide = cross(c, d, b);
    return (cSide * dSide < 0 && aSide * bSide < 0)
      || segmentContains(a, b, c) || segmentContains(a, b, d) || segmentContains(c, d, a) || segmentContains(c, d, b);
  }

  function segmentDistance(a, b, c, d) {
    if (segmentsConnect(a, b, c, d)) return 0;
    return Math.min(distance(a, project(a, c, d)), distance(b, project(b, c, d)),
      distance(c, project(c, a, b)), distance(d, project(d, a, b)));
  }

  function intersectsBox(start, end, box) {
    if (pointInBox(start, box) || pointInBox(end, box)) return true;
    const points = corners(box);
    return points.some((point, index) => segmentsConnect(start, end, point, points[(index + 1) % points.length]));
  }

  function overlapsLine(first, second) {
    if (Math.abs(cross(first.start, first.end, second.start)) > epsilon
      || Math.abs(cross(first.start, first.end, second.end)) > epsilon) return false;
    const axis = Math.abs(first.end.x - first.start.x) >= Math.abs(first.end.y - first.start.y) ? "x" : "y";
    const [firstLow, firstHigh] = [first.start[axis], first.end[axis]].sort((a, b) => a - b);
    const [secondLow, secondHigh] = [second.start[axis], second.end[axis]].sort((a, b) => a - b);
    return Math.min(firstHigh, secondHigh) - Math.max(firstLow, secondLow) > epsilon;
  }

  function runwayDesignator(course) {
    return String(Math.round(course / 10) % 36 || 36).padStart(2, "0");
  }

  function runwayEndIds(start, end, runways) {
    const course = heading(start, end);
    const first = runwayDesignator(course);
    const second = runwayDesignator((course + 180) % 360);
    const used = new Set(runways.flatMap(runway => runway.endIds));
    if (!used.has(first) && !used.has(second)) return [first, second];
    for (let index = 0; ; index++) {
      const suffix = index === 0 ? "L" : index === 1 ? "R" : index === 2 ? "C" : String(index - 1);
      const reciprocal = suffix === "L" ? "R" : suffix === "R" ? "L" : suffix;
      if (!used.has(first + suffix) && !used.has(second + reciprocal)) return [first + suffix, second + reciprocal];
    }
  }

  class AirstryAirportBuilder {
    static bounds = bounds;
    static grid = grid;
    static catalog = catalog;
    static airportCode = airportCode;
    static startingBalance = 100000;
    static quickBuildCost = simpleAirfield.reduce((sum, [type, start, end]) =>
      sum + placementCost(catalog[type], end ? distance(start, end) / worldPerMeter : 0), 0);

    static dimensions(type, rotation = 0) {
      return dimensions(type, rotation);
    }

    constructor(saved = {}) {
      const unlocked = Array.isArray(saved?.unlocked) ? saved.unlocked.filter(type => typeInfo(type)) : [];
      const savedSeed = saved?.mapSeed;
      const mapSeed = Number.isInteger(savedSeed) && savedSeed >= 0 && savedSeed <= 0xffffffff ? savedSeed
        : root.crypto?.getRandomValues(new Uint32Array(1))[0] ?? Math.floor(Math.random() * 0x100000000);
      this.design = { name: nameOf(saved?.name), mapSeed, unlocked: [...new Set([...starterTypes, ...unlocked])], items: [], nextId: 1 };
      for (const item of Array.isArray(saved?.items) ? saved.items : []) {
        const spec = typeInfo(item?.type);
        if (!spec || !this.design.unlocked.includes(item.type) || !Number.isSafeInteger(item.id) || item.id < 1
          || this.design.items.some(other => other.id === item.id)) continue;
        const quote = spec.attachments && Array.isArray(item.attachments) && item.attachments.length === 2
          ? this.#quoteLink(item.type, ...item.attachments.map(id => this.design.items.find(candidate => candidate.id === id)))
          : this.quotePlacement(item.type, item.start, item.end, item.rotation);
        if (!quote.ok) continue;
        const recordedCost = Number(item.constructionCost);
        const savedCost = Number.isFinite(recordedCost) && recordedCost ? Math.max(0, Math.round(recordedCost)) : quote.cost;
        const entry = { id: item.id, type: item.type, start: quote.start,
          level: Math.max(1, Math.min((spec.upgrades?.length ?? 0) + 1, Math.round(Number(item.level) || 1))),
          constructionCost: spec.attachments ? savedCost : Math.min(quote.cost, savedCost) };
        if (quote.end) entry.end = quote.end;
        if (quote.attachments) entry.attachments = quote.attachments;
        if (quote.rotation) entry.rotation = quote.rotation;
        if (item.type === "runway") {
          const runways = this.design.items.filter(candidate => candidate.type === "runway");
          const used = new Set(runways.flatMap(runway => runway.endIds));
          entry.endIds = Array.isArray(item.endIds) && item.endIds.length === 2 && item.endIds[0] !== item.endIds[1]
            && item.endIds.every(id => typeof id === "string" && /^\d{2}[LRC0-9]*$/.test(id) && !used.has(id))
            ? [...item.endIds] : runwayEndIds(entry.start, entry.end, runways);
        }
        this.design.items.push(entry);
        this.design.nextId = Math.max(this.design.nextId, entry.id + 1);
      }
      if (Number.isSafeInteger(saved?.nextId)) this.design.nextId = Math.max(this.design.nextId, saved.nextId);
    }

    snap(point) {
      if (!validPoint(point)) return null;
      return { x: Math.round(point.x / grid) * grid, y: Math.round(point.y / grid) * grid };
    }

    rename(value) {
      this.design.name = nameOf(value);
      return this.design.name;
    }

    unlock(type, balance) {
      const spec = typeInfo(type);
      if (!spec) return failure("Building not available.");
      if (this.design.unlocked.includes(type)) return failure(`${spec.label} is already unlocked.`);
      if (!canAfford(balance, spec.unlockCost)) return failure("Insufficient funds to unlock this building.", spec.unlockCost);
      this.design.unlocked.push(type);
      return success(spec.unlockCost, `Unlock ${spec.label}`, `${spec.label} unlocked.`);
    }

    quotePlacement(type, first, last, rotation = 0) {
      return this.#quotePlacement(type, first, last, rotation);
    }

    linkAttachment(type, point, index) {
      const endpoint = catalog[type]?.attachments?.[index];
      if (!endpoint || !validPoint(point)) return null;
      const options = this.design.items.filter(item => item.type === endpoint && distanceToBox(point, rectangle(item)) <= 10);
      options.sort((a, b) => distanceToBox(point, rectangle(a)) - distanceToBox(point, rectangle(b))
        || distance(point, a.start) - distance(point, b.start));
      return options[0] ?? null;
    }

    #quotePlacement(type, first, last, rotation, ignore) {
      const spec = typeInfo(type);
      if (!spec || !this.design.unlocked.includes(type)) return failure("Unlock this building before construction.");
      if (spec.attachments) return this.#quoteLink(type, this.linkAttachment(type, first, 0), this.linkAttachment(type, last, 1));
      const start = this.snap(first);
      const end = spec.length ? this.snap(last) : null;
      if (!start) return failure("Choose a position on the map.");
      if (spec.length && !end) return failure("Choose the other end on the map.");
      rotation = spec.length ? 0 : normalizeRotation(rotation);
      const length = end ? distance(start, end) / worldPerMeter : 0;
      const cost = placementCost(spec, length);
      if (end && length < (type === "runway" ? 700 : grid / worldPerMeter)) {
        return failure(type === "runway" ? "Runways must be at least 700 m long." : "Choose two different points.", cost, length);
      }
      return this.#quotePiece({ type, start, end, rotation, id: ignore?.id }, cost, length, this.design.items, ignore);
    }

    #quoteLink(type, first, last, items = this.design.items) {
      const spec = catalog[type];
      const [origin, destination] = spec.attachments;
      if (first?.type !== origin || last?.type !== destination || first === last) {
        return failure(origin === destination ? "Choose two different terminals." : "Choose a terminal, then a nearby gate.");
      }
      if (type === "jet-bridge") {
        if (distanceToBox(last.start, rectangle(first)) > maxGateTerminalDistance) return failure("Choose a gate closer to the terminal.");
        if (items.some(item => item.type === type && item.attachments[1] === last.id)) return failure("This gate already has a jet bridge.");
      }
      const start = attachmentEdge(first, last.start);
      const end = attachmentEdge(last, first.start);
      const length = distance(start, end) / worldPerMeter;
      if (length <= epsilon) return failure("Leave space between the two buildings for the connection.");
      return this.#quotePiece({ type, start, end, attachments: [first.id, last.id] }, placementCost(spec, length), length, items);
    }

    #quotePiece(piece, cost, length, items, ignore) {
      const { type, start, end } = piece;
      const site = end ? [start, end] : corners(rectangle(piece));
      const inset = end ? catalog[type].width / 2 : 0;
      if (site.some(point => !pointInBox(point, { left: bounds.minX + inset, right: bounds.maxX - inset,
        top: bounds.minY + inset, bottom: bounds.maxY - inset }))) return failure("Place the entire piece inside the site.", cost, length);

      const obstruction = items.find(item => item !== ignore && this.placementOverlaps(piece, item));
      if (obstruction) return failure(`Overlaps a placed ${catalog[obstruction.type].label.toLowerCase()}.`, cost, length);
      return { ok: true, cost, length, start, end, rotation: piece.rotation, attachments: piece.attachments };
    }

    placementOverlaps(piece, existing) {
      if (piece.end && existing.end) {
        if (piece.attachments || existing.attachments) {
          const [link, other] = piece.attachments ? [piece, existing] : [existing, piece];
          if (link.type === "walkway-suspended" && other.type === "taxiway") return false;
          const clearance = (catalog[link.type].width + catalog[other.type].width) / 2;
          return segmentDistance(link.start, link.end, other.start, other.end) < clearance;
        }
        if (piece.type === "runway" && existing.type === "runway") {
          return segmentDistance(piece.start, piece.end, existing.start, existing.end) < catalog.runway.width;
        }
        return overlapsLine(piece, existing);
      }
      if (piece.end || existing.end) {
        const [line, fixed] = piece.end ? [piece, existing] : [existing, piece];
        if (line.attachments?.includes(fixed.id)) return false;
        return intersectsBox(line.start, line.end, rectangle(fixed, catalog[line.type].width / 2));
      }
      return boxesOverlap(rectangle(piece), rectangle(existing));
    }

    place(type, first, last, balance, rotation = 0) {
      const quote = this.quotePlacement(type, first, last, rotation);
      if (!quote.ok) return quote;
      if (!canAfford(balance, quote.cost)) return failure("Insufficient funds for construction.", quote.cost, quote.length);
      const { start, end, cost } = quote;
      const item = { id: this.design.nextId++, type, start, level: 1, constructionCost: cost };
      if (end) item.end = end;
      if (quote.attachments) item.attachments = quote.attachments;
      if (quote.rotation) item.rotation = quote.rotation;
      if (type === "runway") item.endIds = runwayEndIds(start, end, this.design.items.filter(other => other.type === "runway"));
      this.design.items.push(item);
      const label = catalog[type].label;
      return success(cost, `Construct ${label}`, `${label} placed.`, item);
    }

    rotate(id) {
      const item = this.design.items.find(candidate => candidate.id === Number(id));
      if (!item) return failure("Select a piece to rotate.");
      if (item.attachments) return failure("This connection follows the buildings at its ends.");
      const { type, start, end } = item;
      const turnedEnd = end && { x: start.x - (end.y - start.y), y: start.y + (end.x - start.x) };
      const quote = this.#quotePlacement(type, start, turnedEnd, (item.rotation ?? 0) + 90, item);
      if (!quote.ok) return failure(quote.message);
      if (type === "terminal") {
        const links = this.#rotateAttachments(item, quote.rotation);
        if (!links.ok) return links;
      }
      if (turnedEnd) item.end = quote.end;
      if (quote.rotation) item.rotation = quote.rotation;
      else delete item.rotation;
      if (type === "runway") {
        const others = this.design.items.filter(other => other !== item && other.type === "runway");
        item.endIds = runwayEndIds(start, item.end, others);
      }
      const label = catalog[type].label;
      return success(0, `Rotate ${label}`, `${label} rotated.`, item);
    }

    #rotateAttachments(terminal, rotation) {
      const attached = this.design.items.filter(item => item.attachments?.includes(terminal.id));
      if (!attached.length) return { ok: true };
      const items = this.design.items.filter(item => !attached.includes(item))
        .map(item => item === terminal ? { ...terminal, rotation } : item);
      const replacements = [];
      for (const link of attached) {
        const [first, last] = link.attachments.map(id => items.find(item => item.id === id));
        const quote = this.#quoteLink(link.type, first, last, items);
        if (!quote.ok) return failure(`Rotation would block a connected ${catalog[link.type].label.toLowerCase()}.`);
        const replacement = { ...link, start: quote.start, end: quote.end };
        replacements.push(replacement);
        items.push(replacement);
      }
      for (const [index, link] of attached.entries()) {
        link.start = replacements[index].start;
        link.end = replacements[index].end;
      }
      return { ok: true };
    }

    quickBuild(balance) {
      if (this.design.items.length) return failure("Quick build requires an empty site.");
      const cost = AirstryAirportBuilder.quickBuildCost;
      if (!canAfford(balance, cost)) return failure("Insufficient funds to quick build an airfield.", cost);
      const draft = new AirstryAirportBuilder(this.design);
      let remaining = balance;
      for (const [type, start, end] of simpleAirfield) {
        const result = draft.place(type, start, end, remaining);
        if (!result.ok) return result;
        remaining -= result.cost;
      }
      const [issue] = draft.validate();
      if (issue) return failure(issue);
      this.design = draft.design;
      return success(cost, "Quick build simple airfield", "Simple airfield built.");
    }

    quoteUpgrade(id) {
      const item = this.design.items.find(candidate => candidate.id === Number(id));
      const cost = item && catalog[item.type].upgrades?.[item.level - 1];
      if (!cost) return failure("No further upgrades available.");
      return { ok: true, cost, item, level: item.level + 1 };
    }

    upgrade(id, balance) {
      const quote = this.quoteUpgrade(id);
      if (!quote.ok) return quote;
      if (!canAfford(balance, quote.cost)) return failure("Insufficient funds for this upgrade.", quote.cost);
      const { item, cost, level } = quote;
      item.level = level;
      const label = catalog[item.type].label;
      return success(cost, `Upgrade ${label} to level ${level}`, `${label} upgraded to level ${level}.`, item);
    }

    quoteRemoval(id) {
      const item = this.design.items.find(candidate => candidate.id === Number(id));
      if (!item) return failure("Nothing to remove.");
      const attached = this.design.items.filter(candidate => candidate.attachments?.includes(item.id));
      const refund = [item, ...attached].reduce((total, piece) => total + Math.floor(piece.constructionCost / 2), 0);
      return { ok: true, item, attached, refund };
    }

    remove(id) {
      const quote = this.quoteRemoval(id);
      if (!quote.ok) return quote;
      const { item, attached, refund } = quote;
      this.design.items = this.design.items.filter(candidate => candidate !== item && !attached.includes(candidate));
      const label = catalog[item.type].label;
      const connections = attached.length ? ` and ${attached.length} connected ${attached.length === 1 ? "link" : "links"}` : "";
      return success(-refund, `Remove ${label}`, `${label}${connections} removed.`, item);
    }

    layoutConnections() {
      const items = this.design.items;
      const taxiways = items.filter(item => item.type === "taxiway");
      const runways = items.filter(item => item.type === "runway");
      const terminals = items.filter(item => item.type === "terminal");
      const gates = items.filter(item => item.type === "gate");
      const fixed = items.filter(item => !item.end);
      const groundLinks = items.filter(item => item.attachments && item.type !== "walkway-suspended");
      const entries = new Map();
      const findEntry = (item, limit) => {
        let best;
        for (const taxiway of taxiways) {
          const point = project(item.start, taxiway.start, taxiway.end);
          const length = distance(point, item.start);
          if (length > limit || (best && length >= best.length)) continue;
          if (fixed.some(other => other !== item && intersectsBox(item.start, point, rectangle(other)))
            || runways.some(runway => segmentDistance(item.start, point, runway.start, runway.end) <= catalog.runway.width / 2)
            || groundLinks.some(link => segmentDistance(item.start, point, link.start, link.end) <= catalog[link.type].width / 2)) continue;
          best = { point, length };
        }
        return best?.point;
      };
      const issues = [];
      const requirements = [];
      const addIssue = (details, message) => {
        details.push(message);
        issues.push(message);
      };
      const requirement = (label, ready, message) => {
        const details = [];
        requirements.push({ label, ready: Boolean(ready), details });
        if (!ready && message) addIssue(details, message);
        return details;
      };
      requirement("Terminal", terminals.length, "Build a terminal.");
      requirement("Control tower", items.some(item => item.type === "tower"), "Build a control tower.");
      requirement("Three gates", gates.length >= 3, `Build ${3 - gates.length} more ${gates.length === 2 ? "gate" : "gates"}.`);
      requirement("Runway", runways.length, "Build a runway.");
      const networkDetails = requirement("Taxiway network", taxiways.length, "Build a taxiway.");
      const gateTaxiDetails = requirement("Connect gates to taxiways", gates.length && taxiways.length);
      const gateTerminalDetails = requirement("Gates beside terminals", gates.length && terminals.length);
      const runwayTaxiDetails = requirement("Connect runways to taxiways", runways.length && taxiways.length);

      for (const [index, gate] of gates.entries()) {
        const entry = findEntry(gate, maxGateTaxiDistance);
        if (!entry) addIssue(gateTaxiDetails, `Connect gate ${index + 1} to a taxiway.`);
        else entries.set(gate.id, entry);
        if (!terminals.some(terminal => distanceToBox(gate.start, rectangle(terminal)) <= maxGateTerminalDistance)) {
          addIssue(gateTerminalDetails, `Place gate ${index + 1} near a terminal.`);
        }
      }
      const connectedTerminals = new Set(terminals.filter(terminal => gates.some(gate =>
        distanceToBox(gate.start, rectangle(terminal)) <= maxGateTerminalDistance)).map(terminal => terminal.id));
      const walkways = items.filter(item => item.attachments && item.type !== "jet-bridge");
      for (const terminalId of connectedTerminals) {
        for (const { attachments: [first, last] } of walkways) {
          if (first === terminalId) connectedTerminals.add(last);
          if (last === terminalId) connectedTerminals.add(first);
        }
      }
      for (const [index, terminal] of terminals.entries()) {
        if (connectedTerminals.has(terminal.id)) continue;
        addIssue(gateTerminalDetails, `Connect terminal ${index + 1} to a gate or another terminal by walkway.`);
      }

      if (taxiways.length) {
        const connected = new Set([taxiways[0]]);
        const pending = [taxiways[0]];
        for (const segment of pending) {
          for (const next of taxiways) {
            if (connected.has(next) || !segmentsConnect(segment.start, segment.end, next.start, next.end)) continue;
            connected.add(next);
            pending.push(next);
          }
        }
        if (connected.size !== taxiways.length) addIssue(networkDetails, "Join all taxiways into one connected network.");
      }

      const departureEnds = [];
      for (const runway of runways) {
        const ends = [runway.start, runway.end];
        const connections = runway.endIds.filter((_, index) => taxiways.some(taxiway =>
          segmentContains(taxiway.start, taxiway.end, ends[index])));
        if (!connections.length) addIssue(runwayTaxiDetails, `Connect a taxiway to either end of runway ${runway.endIds.join(" / ")}.`);
        departureEnds.push(...connections);
      }
      const facilities = fixed.filter(item => serviceTypes.includes(item.type));
      const facilityDetails = facilities.length && requirement("Connect airport services", true);
      for (const facility of facilities) {
        const entry = findEntry(facility, maxFacilityTaxiDistance);
        if (entry) entries.set(facility.id, entry);
        const landside = facility.type === "police" && terminals.some(terminal =>
          distanceToBox(facility.start, rectangle(terminal)) <= maxFacilityTaxiDistance);
        if (!entry && !landside) addIssue(facilityDetails, `Connect the ${catalog[facility.type].label.toLowerCase()} to a taxiway.`);
      }

      return { issues, gates, taxiways, runways, entries, departureEnds,
        requirements: requirements.map(({ label, ready, details }) => ({ label, complete: ready && !details.length, details })) };
    }

    validate() {
      return this.layoutConnections().issues;
    }

    toAirport({ allowIncomplete = false } = {}) {
      const { issues, gates, taxiways, runways, entries, departureEnds } = this.layoutConnections();
      if (issues.length && !allowIncomplete) return null;
      const pavedRunways = runways.map(({ id: pieceId, start, end, endIds }) => ({
        pieceId,
        length: distance(start, end) / worldPerMeter / 0.3048,
        widthWorld: catalog.runway.width,
        ends: [{ id: endIds[0], ...start, heading: heading(start, end) }, { id: endIds[1], ...end, heading: heading(end, start) }]
      }));
      const commercial = pavedRunways.some(runway => runway.length >= 3200);
      const stands = gates.map((gate, index) => {
        const entry = entries.get(gate.id);
        const kind = commercial && index % 3 !== 2 ? "commercial" : "ga";
        return { id: `G${index + 1}`, ...gate.start, kind,
          heading: entry ? heading(entry, gate.start) : 0, taxiwayEntry: entry };
      });
      const pavement = taxiways.map(({ id, start, end }) => ({ id: `T${id}`, points: [{ ...start }, { ...end }] }));
      const apron = stands.filter(stand => stand.taxiwayEntry)
        .map(stand => ({ id: stand.id, stand: true, points: [{ x: stand.x, y: stand.y }, stand.taxiwayEntry] }));
      const structures = this.design.items.filter(item => !item.end && item.type !== "gate");
      const links = this.design.items.filter(item => item.attachments)
        .map(({ id, type, start, end, attachments }) => ({
          id: `B${id}`, type, start: { ...start }, end: { ...end }, width: catalog[type].width, attachments: [...attachments]
        }));
      const terminals = structures.filter(item => item.type === "terminal").length;
      const parkingSpaces = structures.reduce((total, item) => total + (catalog[item.type].parkingSpaces ?? 0), 0);
      const passengersPerHour = terminals ? terminals * passengersPerTerminal + parkingSpaces * passengersPerParkingSpace : 0;
      const serviceAccess = {};
      const services = {};
      for (const item of structures) {
        if (catalog[item.type].parkingSpaces) continue;
        if ((services[item.type] ?? 0) >= item.level) continue;
        services[item.type] = item.level;
        const point = entries.get(item.id);
        if (point) serviceAccess[item.type] = { ...point };
      }
      return {
        icao: airportCode, name: this.design.name, city: "Custom airport", country: "", timezone: "UTC", custom: true,
        mapSeed: this.design.mapSeed,
        bounds: { ...bounds }, geo: { x: 0, y: 0, worldPerMeter },
        runways: pavedRunways, gates: stands, taxiways: [...pavement, ...apron],
        terminals: structures.map(item => {
          const parkingSpaces = catalog[item.type].parkingSpaces;
          return { id: `B${item.id}`, type: item.type, points: corners(rectangle(item)), ...(parkingSpaces && { parkingSpaces }) };
        }),
        links, capacity: { terminals, parkingSpaces, passengersPerHour },
        customDepartureEnds: departureEnds, services, serviceAccess
      };
    }
  }

  root.AirstryAirportBuilder = AirstryAirportBuilder;
  if (typeof module !== "undefined" && module.exports) module.exports = AirstryAirportBuilder;
})(globalThis);
