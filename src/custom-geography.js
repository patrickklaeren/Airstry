(function (root) {
  "use strict";

  const prefixes = ["Alder", "Ash", "Bell", "Birch", "Cedar", "East", "Elm", "Fern", "Hazel", "High", "Maple", "Mill", "North", "Oak",
    "Pine", "Raven", "Rose", "Silver", "South", "Stone", "West", "Willow"];
  const suffixes = ["bank", "bridge", "brook", "bury", "combe", "dale", "field", "ford", "gate", "grove", "ham",
    "heath", "hurst", "mere", "moor", "ridge", "stead", "ton", "vale", "wick", "wood"];
  const directions = [{ x: 0, y: -1 }, { x: 1, y: 0 }, { x: 0, y: 1 }, { x: -1, y: 0 }];
  const roadClearance = 6;
  const routeStep = 12;

  function seededRandom(seed) {
    let state = seed >>> 0;
    return () => {
      state = (Math.imul(1664525, state) + 1013904223) >>> 0;
      return state / 4294967296;
    };
  }

  function regionalMap(bounds, seed) {
    const random = seededRandom(seed);
    const range = (min, max) => min + (max - min) * random();
    const { minX, minY, maxX, maxY } = bounds;
    const center = { x: (minX + maxX) / 2, y: (minY + maxY) / 2 };
    const halfWidth = (maxX - minX) / 2;
    const halfHeight = (maxY - minY) / 2;
    const span = Math.max(halfWidth, halfHeight) * 2;
    const roads = [];
    const settlements = [];
    const names = new Set();

    function settlement(point, kind, radius) {
      let index = Math.floor(random() * prefixes.length * suffixes.length);
      let name;
      do {
        name = prefixes[Math.floor(index / suffixes.length)] + suffixes[index % suffixes.length];
        index = (index + 1) % (prefixes.length * suffixes.length);
      } while (names.has(name));
      names.add(name);

      const rotation = range(0, Math.PI);
      const flattening = range(0.6, 0.85);
      const local = (x, y) => ({
        x: point.x + x * Math.cos(rotation) - y * Math.sin(rotation),
        y: point.y + x * Math.sin(rotation) + y * Math.cos(rotation)
      });
      const boundary = Array.from({ length: 10 }, (_, index) => {
        const angle = index * Math.PI / 5 + range(-0.14, 0.14);
        const extent = radius * range(0.8, 1.12);
        return local(extent * Math.cos(angle), extent * Math.sin(angle) * flattening);
      });
      settlements.push({ ...point, name, kind, boundary });

      // An intersecting main street and a few smaller streets give each settlement a readable shape.
      const bands = kind === "city" ? [-0.38, -0.19, 0, 0.19, 0.38] : [-0.27, 0, 0.27];
      for (const fraction of bands) {
        const offset = radius * fraction;
        roads.push({ kind: "minor", points: [
          local(radius * range(-0.9, -0.55), offset), local(0, offset), local(radius * range(0.55, 0.9), offset)
        ] });
      }
      roads.push({ kind: "minor", points: [local(0, -radius * 0.5), point, local(0, radius * 0.5)] });
      if (kind === "city") {
        for (const x of [-radius * 0.42, radius * 0.42]) {
          roads.push({ kind: "minor", points: [local(x, -radius * 0.43), local(x, radius * 0.43)] });
        }
      }
      return point;
    }

    function countryRoad(start, end, kind, bend) {
      const dx = end.x - start.x;
      const dy = end.y - start.y;
      const length = Math.hypot(dx, dy);
      const points = [start];
      for (const fraction of [0.23, 0.52, 0.79]) {
        const offset = range(-bend, bend);
        points.push({ x: start.x + dx * fraction - dy / length * offset, y: start.y + dy * fraction + dx / length * offset });
      }
      points.push(end);
      roads.push({ kind, points });
    }

    const hubs = directions.map(({ x, y }, index) => {
      const point = {
        x: center.x + (x ? x * (halfWidth + span * range(0.1, 0.15)) : span * range(-0.24, 0.24)),
        y: center.y + (y ? y * (halfHeight + span * range(0.1, 0.15)) : span * range(-0.17, 0.17))
      };
      return settlement(point, index % 2 ? "village" : "town", span * range(0.058, 0.076));
    });
    for (const [index, point] of hubs.entries()) {
      const next = hubs[(index + 1) % hubs.length];
      const corner = index % 2 ? { x: point.x, y: next.y } : { x: next.x, y: point.y };
      corner.x += Math.sign(corner.x - center.x) * span * range(0.02, 0.1);
      corner.y += Math.sign(corner.y - center.y) * span * range(0.01, 0.07);
      const kind = index % 2 ? "minor" : "major";
      countryRoad(point, corner, kind, span * 0.035);
      countryRoad(corner, next, kind, span * 0.035);
    }

    let previous = hubs;
    for (const [index, radius] of [1.35, 2.8, 5.5].entries()) {
      const towns = directions.map(({ x, y }, direction) => {
        const point = {
          x: center.x + span * (x * radius * range(0.9, 1.12) + y * range(-0.36, 0.36)),
          y: center.y + span * (y * radius * range(0.9, 1.12) + x * range(-0.36, 0.36))
        };
        const city = index === 2 && direction % 2 === 0;
        const kind = city ? "city" : (index + direction) % 3 ? "town" : "village";
        const town = settlement(point, kind, span * (city ? range(0.29, 0.44) : range(0.08, 0.19)));
        countryRoad(previous[direction], town, "major", span * 0.12);
        return town;
      });
      for (const [index, town] of towns.entries()) {
        countryRoad(town, towns[(index + 1) % towns.length], "minor", span * 0.19);
      }
      previous = towns;
    }

    return { roads, settlements, hubs };
  }

  function footprint(points, padding) {
    return {
      minX: Math.min(...points.map(point => point.x)) - padding,
      minY: Math.min(...points.map(point => point.y)) - padding,
      maxX: Math.max(...points.map(point => point.x)) + padding,
      maxY: Math.max(...points.map(point => point.y)) + padding
    };
  }

  function pointSegmentDistance(point, start, end) {
    const dx = end.x - start.x;
    const dy = end.y - start.y;
    const fraction = Math.max(0, Math.min(1, ((point.x - start.x) * dx + (point.y - start.y) * dy) / (dx * dx + dy * dy || 1)));
    return Math.hypot(point.x - start.x - dx * fraction, point.y - start.y - dy * fraction);
  }

  function intersectsBox(start, end, box) {
    let first = 0;
    let last = 1;
    for (const [axis, min, max] of [["x", box.minX, box.maxX], ["y", box.minY, box.maxY]]) {
      const change = end[axis] - start[axis];
      if (!change) {
        if (start[axis] < min || start[axis] > max) return false;
        continue;
      }
      const entry = (min - start[axis]) / change;
      const exit = (max - start[axis]) / change;
      first = Math.max(first, Math.min(entry, exit));
      last = Math.min(last, Math.max(entry, exit));
      if (first > last) return false;
    }
    return true;
  }

  const cross = (a, b, p) => (b.x - a.x) * (p.y - a.y) - (b.y - a.y) * (p.x - a.x);

  function segmentDistance(a, b, c, d) {
    if (cross(a, b, c) * cross(a, b, d) < 0 && cross(c, d, a) * cross(c, d, b) < 0) return 0;
    return Math.min(pointSegmentDistance(a, c, d), pointSegmentDistance(b, c, d),
      pointSegmentDistance(c, a, b), pointSegmentDistance(d, a, b));
  }

  function airportObstacles(airport) {
    const boxes = airport.terminals.map(({ points }) => footprint(points, roadClearance));
    const pavement = [];
    const addPavement = (start, end, radius) => {
      pavement.push({ start, end, radius, ...footprint([start, end], radius) });
    };
    for (const { ends, widthWorld } of airport.runways) {
      addPavement(ends[0], ends[1], (widthWorld || 14) / 2 + roadClearance);
    }
    for (const { points, stand } of airport.taxiways) {
      for (let index = 1; index < points.length; index++) addPavement(points[index - 1], points[index], (stand ? 8 : 3) + roadClearance);
    }
    for (const { type, start, end, width } of airport.links ?? []) {
      if (type !== "walkway-suspended") addPavement(start, end, width / 2 + roadClearance);
    }
    for (const gate of airport.gates) addPavement(gate, gate, 12 + roadClearance);

    return { boxes, pavement };
  }

  // Flood the space around the airport from the public roads once, then use it to connect every terminal.
  function roadNetwork(bounds, hubs, { boxes, pavement }) {
    const gridBounds = footprint([{ x: bounds.minX, y: bounds.minY }, { x: bounds.maxX, y: bounds.maxY }, ...hubs], routeStep * 2);
    const columns = Math.ceil((gridBounds.maxX - gridBounds.minX) / routeStep) + 1;
    const rows = Math.ceil((gridBounds.maxY - gridBounds.minY) / routeStep) + 1;
    const size = columns * rows;
    const nearestX = x => Math.round((x - gridBounds.minX) / routeStep);
    const nearestY = y => Math.round((y - gridBounds.minY) / routeStep);
    const pointAt = index => ({
      x: gridBounds.minX + routeStep * (index % columns),
      y: gridBounds.minY + routeStep * Math.floor(index / columns)
    });
    const visited = new Int32Array(size).fill(-1);
    const steps = new Int32Array(size);
    const blocked = new Uint8Array(size);
    const padding = routeStep / Math.SQRT2;
    for (const obstacle of [...boxes, ...pavement]) {
      const minX = Math.max(0, Math.floor((obstacle.minX - padding - gridBounds.minX) / routeStep));
      const minY = Math.max(0, Math.floor((obstacle.minY - padding - gridBounds.minY) / routeStep));
      const maxX = Math.min(columns - 1, Math.ceil((obstacle.maxX + padding - gridBounds.minX) / routeStep));
      const maxY = Math.min(rows - 1, Math.ceil((obstacle.maxY + padding - gridBounds.minY) / routeStep));
      for (let row = minY; row <= maxY; row++) {
        for (let column = minX; column <= maxX; column++) {
          const index = row * columns + column;
          const point = pointAt(index);
          if (!obstacle.start || pointSegmentDistance(point, obstacle.start, obstacle.end) <= obstacle.radius + padding) blocked[index] = 1;
        }
      }
    }

    const queue = new Int32Array(size);
    const connections = new Map();
    let count = 0;
    for (const hub of hubs) {
      const index = nearestY(hub.y) * columns + nearestX(hub.x);
      visited[index] = index;
      connections.set(index, hub);
      queue[count++] = index;
    }
    for (let cursor = 0; cursor < count; cursor++) {
      const current = queue[cursor];
      const column = current % columns;
      const row = Math.floor(current / columns);
      for (const { x, y } of directions) {
        if (column + x < 0 || column + x >= columns || row + y < 0 || row + y >= rows) continue;
        const next = current + x + y * columns;
        if (visited[next] !== -1 || blocked[next]) continue;
        visited[next] = current;
        steps[next] = steps[current] + 1;
        queue[count++] = next;
      }
    }

    const clear = (start, end) => !boxes.some(box => intersectsBox(start, end, box)) && !pavement.some(section =>
      intersectsBox(start, end, section) && segmentDistance(start, end, section.start, section.end) <= section.radius);

    return points => {
      let entrance;
      let bestIndex;
      let bestCost = Infinity;
      for (const point of points) {
        const column = nearestX(point.x);
        const row = nearestY(point.y);
        for (let y = Math.max(0, row - 2); y <= Math.min(rows - 1, row + 2); y++) {
          for (let x = Math.max(0, column - 2); x <= Math.min(columns - 1, column + 2); x++) {
            const index = y * columns + x;
            if (visited[index] === -1) continue;
            const target = pointAt(index);
            const cost = steps[index] * routeStep + Math.hypot(point.x - target.x, point.y - target.y);
            if (cost >= bestCost || !clear(point, target)) continue;
            entrance = point;
            bestIndex = index;
            bestCost = cost;
          }
        }
      }
      if (!entrance) return [];

      const route = [entrance];
      let index = bestIndex;
      while (!connections.has(index)) {
        route.push(pointAt(index));
        index = visited[index];
      }
      route.push(pointAt(index), connections.get(index));
      const simplified = [entrance];
      for (let index = 2; index < route.length; index++) {
        if (!clear(simplified.at(-1), route[index])) simplified.push(route[index - 1]);
      }
      simplified.push(route.at(-1));
      return simplified;
    };
  }

  function generate(airport) {
    const { roads, settlements, hubs } = regionalMap(airport.bounds, airport.mapSeed);
    const roadAccess = airport.terminals.filter(({ type, parkingSpaces }) => type === "terminal" || parkingSpaces > 0);
    if (roadAccess.length) {
      const route = roadNetwork(airport.bounds, hubs, airportObstacles(airport));
      for (const { points: outline } of roadAccess) {
        const { minX, minY, maxX, maxY } = footprint(outline, roadClearance + 1);
        const centerX = (minX + maxX) / 2;
        const centerY = (minY + maxY) / 2;
        const points = route([
          { x: centerX, y: minY }, { x: maxX, y: centerY }, { x: centerX, y: maxY }, { x: minX, y: centerY }
        ]);
        if (points.length) roads.push({ kind: "minor", points });
      }
    }
    return { roads, settlements };
  }

  root.AirstryCustomGeography = { generate };
  if (typeof module !== "undefined" && module.exports) module.exports = root.AirstryCustomGeography;
})(globalThis);
