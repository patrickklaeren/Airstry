(function (root) {
  "use strict";

  const lightColors = {
    land: "#e8ecdf",
    settlement: "#dfe1d8",
    water: "#b8d9e0",
    majorRoad: "#a9afa9",
    secondaryRoad: "#b9beb5",
    localRoad: "#c1c7bc",
    label: "#52605d",
    labelOutline: "#f2f5eb"
  };
  const darkColors = {
    land: "#17191c",
    settlement: "#202329",
    water: "#101a23",
    majorRoad: "#626a76",
    secondaryRoad: "#505865",
    localRoad: "#414750",
    label: "#acb2bc",
    labelOutline: "#17191c"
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
  const generatedPaths = new WeakMap();

  function projectScreenPoint(x, y, view) {
    if (!view.projection) return { x, y };
    const { a, b, c, d } = view.projection;
    const dx = x - view.width / 2;
    const dy = y - view.height / 2;
    return { x: view.width / 2 + a * dx + c * dy, y: view.height / 2 + b * dx + d * dy };
  }

  function applyViewProjection(context, view) {
    if (!view.projection) return;
    const { a, b, c, d } = view.projection;
    context.translate(view.width / 2, view.height / 2);
    context.transform(a, b, c, d, 0, 0);
    context.translate(-view.width / 2, -view.height / 2);
  }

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
      appendPath(path, points, close, extent);
    }
  }

  function appendPath(path, points, close = false, extent = 1) {
    if (points.length < 2) return;
    path.moveTo(points[0].x / extent, points[0].y / extent);
    for (let index = 1; index < points.length; index++) {
      path.lineTo(points[index].x / extent, points[index].y / extent);
    }
    if (close) path.closePath();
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

  function paintTile(context, { position, data }, detail, colors) {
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
    if (detail.local) {
      context.strokeStyle = colors.localRoad;
      context.lineWidth = 0.62 * px;
      context.stroke(data.roads.local);
    }
    if (detail.secondary) {
      context.strokeStyle = colors.secondaryRoad;
      context.lineWidth = 0.83 * px;
      context.stroke(data.roads.secondary);
    }
    context.strokeStyle = colors.majorRoad;
    context.lineWidth = detail.majorWidth * px;
    context.stroke(data.roads.major);
    context.restore();
  }

  // Keep the projected roads and polygons in one image as tiles arrive or
  // the view moves. Draw only new tiles into the original camera space.
  // Place names still use the current view and native resolution every frame.
  function paintCachedTiles(context, tiles, view, detail, colors, layer) {
    const { width, height, centerX, centerY, scale, pixelRatio } = view;
    const { a, b, c, d } = view.projection ?? {};
    const key = [tiles[0].position.zoom, detail.local, detail.secondary, detail.majorWidth,
      colors.land, width, height, pixelRatio, a, b, c, d, view.moving].join("/");
    const padX = view.moving ? Math.ceil(width * 0.2) : 0;
    const padY = view.moving ? Math.ceil(height * 0.2) : 0;
    const w = width + 2 * padX;
    const h = height + 2 * padY;
    const { canvas } = layer;
    const target = canvas.getContext("2d");
    let ratio = scale / (layer.scale ?? scale);
    let dx = ((layer.centerX ?? centerX) - centerX) * scale;
    let dy = ((layer.centerY ?? centerY) - centerY) * scale;
    const center = projectScreenPoint(width / 2 + dx, height / 2 + dy, view);
    let x = center.x - w * ratio / 2;
    let y = center.y - h * ratio / 2;
    if (key !== layer.key || ratio > 1.5 || x > 0 || y > 0 || x + w * ratio < width || y + h * ratio < height) {
      // Limit the temporary surface to about 16 MiB, including on high-DPI devices.
      const density = Math.min(pixelRatio, Math.sqrt(4_000_000 / (w * h)));
      const pw = Math.ceil(w * density);
      const ph = Math.ceil(h * density);
      if (canvas.width !== pw) canvas.width = pw;
      if (canvas.height !== ph) canvas.height = ph;
      target.setTransform(density, 0, 0, density, padX * density, padY * density);
      target.fillStyle = colors.land;
      target.fillRect(-padX, -padY, w, h);
      applyViewProjection(target, view);
      Object.assign(layer, { key, scale, centerX, centerY, density, painted: new WeakSet() });
      ratio = 1;
      dx = dy = 0;
      x = -padX;
      y = -padY;
    }

    for (const { position, data } of tiles) {
      if (layer.painted.has(data)) continue;
      const left = width / 2 + (position.left - width / 2 - dx) / ratio;
      const top = height / 2 + (position.top - height / 2 - dy) / ratio;
      paintTile(target, { data, position: {
        left, top, width: position.width / ratio, height: position.height / ratio
      } }, detail, colors);
      layer.painted.add(data);
    }
    context.drawImage(canvas, 0, 0, w * layer.density, h * layer.density, x, y, w * ratio, h * ratio);
  }

  function tileLabels(tiles, zoom, view) {
    const candidates = [];
    for (const { position, data } of tiles) {
      for (const label of data.labels) {
        if (zoom < label.style.zoom) continue;
        const point = projectScreenPoint(position.left + position.width * label.x,
          position.top + position.height * label.y, view);
        candidates.push({ ...label, ...point });
      }
    }
    return candidates;
  }

  function paintLabels(context, candidates, view, colors, labelScales) {
    const scale = Number.isFinite(labelScales?.place) ? Math.max(0.75, Math.min(2, labelScales.place)) : 1;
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
    let lastStyle;
    for (const { name, x, y, style } of candidates) {
      if (x < padding || x > view.width - padding || y < halfHeight || y > view.height - halfHeight || names.has(name)) continue;
      if (style !== lastStyle) {
        context.font = `${style.weight} ${style.size * scale}px Roboto, system-ui, sans-serif`;
        lastStyle = style;
      }
      const halfWidth = context.measureText(name).width / 2;
      const bounds = { left: x - halfWidth - padding, right: x + halfWidth + padding, top: y - halfHeight, bottom: y + halfHeight };
      if (bounds.left < 0 || bounds.right > view.width) continue;
      if (placed.some(item => item.left < bounds.right && item.right > bounds.left && item.top < bounds.bottom && item.bottom > bounds.top)) continue;
      context.strokeText(name, x, y);
      context.fillText(name, x, y);
      placed.push(bounds);
      names.add(name);
    }
  }

  function paint(context, tiles, view, { theme = "light", labelScales, cameraLayer } = {}) {
    const colors = theme === "dark" ? darkColors : lightColors;
    context.save();
    context.fillStyle = colors.land;
    context.fillRect(0, 0, view.width, view.height);
    if (tiles.length) {
      const first = tiles[0].position;
      const zoom = first.zoom + Math.log2(first.width / 256);
      const detail = { local: zoom >= 13.6, secondary: zoom >= 9.5, majorWidth: zoom >= 13 ? 1.2 : 0.95 };
      if (cameraLayer) {
        paintCachedTiles(context, tiles, view, detail, colors, cameraLayer);
      } else {
        context.save();
        applyViewProjection(context, view);
        for (const tile of tiles) paintTile(context, tile, detail, colors);
        context.restore();
      }
      paintLabels(context, tileLabels(tiles, zoom, view), view, colors, labelScales);
    }
    context.restore();
  }

  function buildGeneratedPaths(geography) {
    const paths = { settlements: new Path2D(), major: new Path2D(), minor: new Path2D() };
    for (const { boundary } of geography.settlements) appendPath(paths.settlements, boundary, true);
    for (const { points, kind } of geography.roads) appendPath(paths[kind], points);
    generatedPaths.set(geography, paths);
    return paths;
  }

  function paintGenerated(context, geography, view, { theme = "light", labelScales } = {}) {
    const colors = theme === "dark" ? darkColors : lightColors;
    const paths = generatedPaths.get(geography) ?? buildGeneratedPaths(geography);
    const { width, height, centerX, centerY, scale } = view;
    const left = width / 2 - centerX * scale;
    const top = height / 2 - centerY * scale;
    context.save();
    context.fillStyle = colors.land;
    context.fillRect(0, 0, width, height);
    context.save();
    applyViewProjection(context, view);
    context.translate(left, top);
    context.scale(scale, scale);
    context.fillStyle = colors.settlement;
    context.fill(paths.settlements);
    context.lineCap = "round";
    context.lineJoin = "round";
    context.strokeStyle = colors.secondaryRoad;
    context.lineWidth = 0.8 / scale;
    context.stroke(paths.minor);
    context.strokeStyle = colors.majorRoad;
    context.lineWidth = 1.2 / scale;
    context.stroke(paths.major);
    context.restore();

    const labels = geography.settlements.map(({ name, x, y, kind }) => ({
      name, ...projectScreenPoint(left + x * scale, top + y * scale, view), style: placeStyles[kind], rank: 0
    }));
    paintLabels(context, labels, view, colors, labelScales);
    context.restore();
  }

  root.AirstryStreetMap = { tileJSON: "https://tiles.openfreemap.org/planet", decode, paint, paintGenerated };
})(globalThis);
