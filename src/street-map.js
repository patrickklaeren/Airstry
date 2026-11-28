(function (root) {
  "use strict";

  const lightColors = {
    land: "#f6f7f4",
    settlement: "#e9eeeb",
    water: "#e5eff6",
    majorRoad: "#b8c2ca",
    secondaryRoad: "#c7cfd3",
    localRoad: "#d5dcd9",
    label: "#5b6871",
    labelOutline: "#f8faf7"
  };
  const darkColors = {
    land: "#1b252d",
    settlement: "#252f37",
    water: "#102432",
    majorRoad: "#53616d",
    secondaryRoad: "#45515c",
    localRoad: "#36434e",
    label: "#aabecb",
    labelOutline: "#17232c"
  };
  const settlementClasses = new Set(["residential", "commercial", "industrial", "retail", "suburb", "quarter", "neighbourhood"]);
  const roadClasses = {
    motorway: "major",
    trunk: "major",
    primary: "major",
    secondary: "secondary",
    tertiary: "secondary",
    minor: "local"
  };
  const placeStyles = {
    city: { zoom: 5, priority: 0, weight: 600, size: 14 },
    town: { zoom: 8, priority: 1, weight: 550, size: 12 },
    village: { zoom: 11, priority: 2, weight: 500, size: 11 },
    suburb: { zoom: 12, priority: 3, weight: 500, size: 11 },
    hamlet: { zoom: 13, priority: 4, weight: 500, size: 10 }
  };

  function visitFeatures(layer, type, visitor) {
    if (!layer) return;
    for (let index = 0; index < layer.length; index++) {
      const feature = layer.feature(index);
      if (feature.type === type) visitor(feature);
    }
  }

  function appendGeometry(path, feature, close = false) {
    const extent = feature.extent;
    if (extent <= 0) return;
    for (const points of feature.loadGeometry()) {
      if (points.length < 2) continue;
      path.moveTo(points[0].x / extent, points[0].y / extent);
      for (let index = 1; index < points.length; index++) {
        path.lineTo(points[index].x / extent, points[index].y / extent);
      }
      if (close) path.closePath();
    }
  }

  function decode(buffer) {
    const { VectorTile, PbfReader } = root.AirstryVectorTile;
    const { layers } = new VectorTile(new PbfReader(buffer));
    const water = new Path2D();
    const settlements = new Path2D();
    const roads = { major: new Path2D(), secondary: new Path2D(), local: new Path2D() };
    const labels = [];

    visitFeatures(layers.water, 3, feature => appendGeometry(water, feature, true));
    visitFeatures(layers.landuse, 3, feature => {
      if (settlementClasses.has(feature.properties.class)) appendGeometry(settlements, feature, true);
    });
    visitFeatures(layers.transportation, 2, feature => {
      const properties = feature.properties;
      const group = Object.hasOwn(roadClasses, properties.class) && roadClasses[properties.class];
      if (group && properties.ramp !== 1 && properties.brunnel !== "tunnel") appendGeometry(roads[group], feature);
    });
    visitFeatures(layers.place, 1, feature => {
      const properties = feature.properties;
      if (!Object.hasOwn(placeStyles, properties.class) || !properties.name || feature.extent <= 0) return;
      const firstPoint = feature.loadGeometry()[0]?.[0];
      if (!firstPoint) return;
      const x = firstPoint.x / feature.extent;
      const y = firstPoint.y / feature.extent;
      if (x < 0 || y < 0 || x >= 1 || y >= 1) return;
      const rank = Number.isFinite(properties.rank) ? properties.rank : 99;
      labels.push({ name: properties.name, x, y, rank, style: placeStyles[properties.class] });
    });

    return { water, settlements, roads, labels };
  }

  function paintTile(context, { position, data }, zoom, colors) {
    const { left, top, width, height } = position;
    context.save();
    context.beginPath();
    const edgeLeft = Math.floor(left);
    const edgeTop = Math.floor(top);
    context.rect(edgeLeft, edgeTop, Math.ceil(left + width) - edgeLeft, Math.ceil(top + height) - edgeTop);
    context.clip();
    context.translate(left, top);
    context.scale(width, height);

    context.fillStyle = colors.settlement;
    context.fill(data.settlements);
    context.fillStyle = colors.water;
    context.fill(data.water);
    context.lineCap = "round";
    context.lineJoin = "round";

    const px = 1 / Math.sqrt(width * height);
    if (zoom >= 13.6) {
      context.strokeStyle = colors.localRoad;
      context.lineWidth = 0.62 * px;
      context.stroke(data.roads.local);
    }
    if (zoom >= 9.5) {
      context.strokeStyle = colors.secondaryRoad;
      context.lineWidth = 0.83 * px;
      context.stroke(data.roads.secondary);
    }
    context.strokeStyle = colors.majorRoad;
    context.lineWidth = (zoom >= 13 ? 1.2 : 0.95) * px;
    context.stroke(data.roads.major);
    context.restore();
  }

  function paintLabels(context, tiles, view, zoom, colors, scale) {
    const candidates = [];
    for (const { position, data } of tiles) {
      for (const label of data.labels) {
        if (zoom < label.style.zoom) continue;
        candidates.push({
          ...label,
          x: position.left + position.width * label.x,
          y: position.top + position.height * label.y
        });
      }
    }
    candidates.sort((a, b) => a.style.priority - b.style.priority || a.rank - b.rank || a.y - b.y || a.x - b.x);

    const placed = [];
    const names = new Set();
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillStyle = colors.label;
    context.strokeStyle = colors.labelOutline;
    context.lineWidth = 2.5 * scale;
    context.lineJoin = "round";
    const padding = 10 * scale;
    const halfHeight = 12 * scale;
    for (const { name, x, y, style } of candidates) {
      if (names.has(name)) continue;
      context.font = `${style.weight} ${style.size * scale}px Roboto, system-ui, sans-serif`;
      const halfWidth = context.measureText(name).width / 2;
      const bounds = { left: x - halfWidth - padding, right: x + halfWidth + padding, top: y - halfHeight, bottom: y + halfHeight };
      if (bounds.left < 0 || bounds.right > view.width || bounds.top < 0 || bounds.bottom > view.height) continue;
      if (placed.some(item => item.left < bounds.right && item.right > bounds.left && item.top < bounds.bottom && item.bottom > bounds.top)) continue;
      context.strokeText(name, x, y);
      context.fillText(name, x, y);
      placed.push(bounds);
      names.add(name);
    }
  }

  function paint(context, tiles, view, { theme = "light", labelScales } = {}) {
    const colors = theme === "dark" ? darkColors : lightColors;
    context.save();
    context.fillStyle = colors.land;
    context.fillRect(0, 0, view.width, view.height);
    if (tiles.length) {
      const first = tiles[0].position;
      const zoom = first.zoom + Math.log2(first.width / 256);
      for (const tile of tiles) paintTile(context, tile, zoom, colors);
      const place = Number.isFinite(labelScales?.place) ? Math.max(0.75, Math.min(2, labelScales.place)) : 1;
      paintLabels(context, tiles, view, zoom, colors, place);
    }
    context.restore();
  }

  root.AirstryStreetMap = { tileJSON: "https://tiles.openfreemap.org/planet", decode, paint };
})(globalThis);
