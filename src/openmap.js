(function (root) {
  "use strict";

  const tileSize = 256;
  const radians = Math.PI / 180;
  const latitudeLimit = 85.05112878;
  const metersPerDegree = 111195;
  const maxCachedTiles = 160;
  const tileByteBudget = 8 * 1024 * 1024;
  const flatProjection = { a: 1, b: 0, c: 0, d: 1 };

  const clamp = (value, minimum, maximum) => Math.max(minimum, Math.min(maximum, value));
  const wrap = (value, divisor) => ((value % divisor) + divisor) % divisor;

  function mercatorY(latitude) {
    const angle = clamp(latitude, -latitudeLimit, latitudeLimit) * radians;
    return (1 - Math.asinh(Math.tan(angle)) / Math.PI) / 2;
  }

  function latitudeAt(tileY) {
    return Math.atan(Math.sinh(Math.PI * (1 - tileY * 2))) / radians;
  }

  function placeTiles(airport, view, maxZoom) {
    const { x, y, worldPerMeter } = airport.geo;
    const longitudeScale = worldPerMeter * metersPerDegree * Math.cos(airport.lat * radians);
    const latitudeScale = worldPerMeter * metersPerDegree;
    const { a, b, c, d } = view.projection ?? flatProjection;
    // Bound all four screen corners in the unprojected plane before requesting tiles.
    const inverseScale = 1 / (2 * Math.abs(a * d - b * c) * view.scale);
    const halfWidth = (Math.abs(d) * view.width + Math.abs(c) * view.height) * inverseScale;
    const halfHeight = (Math.abs(b) * view.width + Math.abs(a) * view.height) * inverseScale;
    const longitudeAt = worldX => airport.lon + (worldX - x) / longitudeScale;
    const latitudeAtWorld = worldY => airport.lat - (worldY - y) / latitudeScale;
    const west = (longitudeAt(view.centerX - halfWidth) + 180) / 360;
    const east = (longitudeAt(view.centerX + halfWidth) + 180) / 360;
    const north = mercatorY(latitudeAtWorld(view.centerY - halfHeight));
    const south = mercatorY(latitudeAtWorld(view.centerY + halfHeight));
    const worldPixelWidth = longitudeScale * 360 * view.scale;
    let zoom = clamp(Math.round(Math.log2(worldPixelWidth / tileSize)), 0, maxZoom);
    const tileRange = level => {
      const count = 2 ** level;
      return {
        count,
        firstX: Math.floor(west * count), lastX: Math.ceil(east * count) - 1,
        firstY: clamp(Math.floor(north * count), 0, count - 1),
        lastY: clamp(Math.ceil(south * count) - 1, 0, count - 1)
      };
    };
    let range = tileRange(zoom);
    while (zoom > 0 && (range.lastX - range.firstX + 1) * (range.lastY - range.firstY + 1) > 60) {
      range = tileRange(--zoom);
    }

    const { count, firstX, lastX, firstY, lastY } = range;
    const screenX = column => view.width / 2 + (x + (column / count * 360 - 180 - airport.lon) * longitudeScale - view.centerX) * view.scale;
    const screenY = row => view.height / 2 + (y + (airport.lat - latitudeAt(row / count)) * latitudeScale - view.centerY) * view.scale;
    const tiles = [];
    for (let row = firstY; row <= lastY; row++) {
      const top = screenY(row);
      const height = screenY(row + 1) - top;
      for (let column = firstX; column <= lastX; column++) {
        const left = screenX(column);
        const width = screenX(column + 1) - left;
        const dx = left + width / 2 - view.width / 2;
        const dy = top + height / 2 - view.height / 2;
        const px = a * dx + c * dy;
        const py = b * dx + d * dy;
        // The inverse bounding box also covers the corners outside the tilted
        // screen. Exclude them before queuing fetches, allowing for tile bleed.
        if (Math.abs(px) > (view.width + Math.abs(a) * width + Math.abs(c) * height) / 2 + 2
          || Math.abs(py) > (view.height + Math.abs(b) * width + Math.abs(d) * height) / 2 + 2) continue;
        tiles.push({ column: wrap(column, count), row, zoom, left, top, width, height, priority: px * px + py * py });
      }
    }
    return tiles.sort((first, second) => first.priority - second.priority);
  }

  class AirstryBasemap {
    constructor(canvas, onStatus, onData) {
      this.canvas = canvas;
      this.context = canvas.getContext("2d");
      this.onStatus = onStatus;
      this.onData = onData;
      this.layer = "diagram";
      this.cache = new Map();
      this.cachedTileBytes = 0;
      this.pending = new Map();
      this.dirty = true;
      this.visible = false;
    }

    setLayer(layer) {
      const next = layer === "map" || layer === "generated" ? layer : "diagram";
      if (next !== this.layer) this.releaseBuffers();
      this.layer = next;
      this.canvas.hidden = true;
      this.visible = false;
      this.retry();
      this.report(this.layer === "map" ? "loading" : "off");
    }

    releaseBuffers() {
      this.releaseCameraLayer();
      this.cancelTiles();
      this.cache.clear();
      this.cachedTileBytes = 0;
      this.customAirport = undefined;
      this.customGeography = undefined;
      this.canvas.width = this.canvas.height = 0;
      this.canvas.hidden = true;
      this.visible = false;
      this.dirty = true;
    }

    releaseCameraLayer() {
      if (!this.cameraLayer) return;
      this.cameraLayer.canvas.width = this.cameraLayer.canvas.height = 0;
      this.cameraLayer = null;
    }

    cancelTiles(visibleTiles) {
      for (const [key, controller] of this.pending) {
        if (visibleTiles?.has(key)) continue;
        this.pending.delete(key);
        this.cache.delete(key);
        controller.abort();
      }
    }

    retry() {
      for (const [key, entry] of this.cache) {
        if (entry.status === "failed") this.cache.delete(key);
      }
      if (this.streetSource === false) this.streetSource = undefined;
      this.dirty = true;
    }

    report(status) {
      const key = `${this.layer}/${status}`;
      if (this.status === key) return;
      this.status = key;
      this.onStatus?.(status, this.layer);
    }

    loadStreetSource() {
      if (this.streetRequest || this.streetSource !== undefined) return;
      const streetMap = root.AirstryStreetMap;
      if (!streetMap) {
        this.streetSource = false;
        return;
      }
      const metadataUrl = new URL(streetMap.tileJSON);
      this.streetRequest = fetch(metadataUrl, { signal: AbortSignal.timeout(10000) })
        .then(response => {
          if (!response.ok) throw Error("Street map metadata unavailable.");
          return response.json();
        })
        .then(({ tiles, maxzoom }) => {
          const template = tiles?.[0];
          if (!template || new URL(template).origin !== metadataUrl.origin || !Number.isInteger(maxzoom)
            || !["{z}", "{x}", "{y}"].every(token => template.includes(token))) {
            throw Error("Invalid street map tile source.");
          }
          this.streetSource = { template, maxZoom: clamp(maxzoom, 0, 18) };
        })
        .catch(() => { this.streetSource = false; })
        .finally(() => {
          this.streetRequest = undefined;
          this.dirty = true;
          this.onData?.();
        });
    }

    tile(source, position, key) {
      const { zoom, row, column } = position;
      const cached = this.cache.get(key);
      if (cached) {
        this.cache.delete(key);
        this.cache.set(key, cached);
        return cached;
      }
      if (this.pending.size >= 4) return null;

      const entry = { status: "loading" };
      this.cache.set(key, entry);
      const controller = new AbortController();
      this.pending.set(key, controller);
      const timeout = setTimeout(() => controller.abort(), 10000);
      const url = source.template.replace("{z}", zoom).replace("{x}", column).replace("{y}", row);
      fetch(url, { signal: controller.signal })
        .then(response => {
          if (!response.ok) throw Error("Street map tile unavailable.");
          return response.arrayBuffer();
        })
        .then(buffer => {
          if (this.cache.get(key) !== entry) return;
          entry.data = root.AirstryStreetMap.decode(buffer);
          entry.bytes = buffer.byteLength;
          this.cachedTileBytes += entry.bytes;
          entry.status = "ready";
        })
        .catch(() => { entry.status = "failed"; })
        .finally(() => {
          clearTimeout(timeout);
          if (this.cache.get(key) !== entry) return;
          this.pending.delete(key);
          this.dirty = true;
          this.onData?.();
        });
      return entry;
    }

    trimCache(visibleTiles) {
      for (const [key, entry] of this.cache) {
        if (this.cache.size <= maxCachedTiles && this.cachedTileBytes <= tileByteBudget) return;
        if (entry.status === "loading" || visibleTiles.has(key)) continue;
        this.cache.delete(key);
        this.cachedTileBytes -= entry.bytes ?? 0;
      }
    }

    prepareCanvas({ width, height, pixelRatio }) {
      const pixelWidth = Math.round(width * pixelRatio);
      const pixelHeight = Math.round(height * pixelRatio);
      if (this.canvas.width !== pixelWidth) this.canvas.width = pixelWidth;
      if (this.canvas.height !== pixelHeight) this.canvas.height = pixelHeight;
      this.context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      return this.context;
    }

    render(airport, view, { theme = "light", labelScales } = {}) {
      if (this.layer === "diagram") return false;
      const generated = this.layer === "generated";
      const canRender = generated ? airport.custom : airport.geo && Math.abs(airport.lat) < latitudeLimit;
      if (!this.context || !view || !canRender) {
        this.releaseCameraLayer();
        this.cancelTiles();
        this.dirty = true;
        this.canvas.hidden = true;
        this.visible = false;
        this.report("unavailable");
        return false;
      }

      if (generated && this.customAirport !== airport) {
        this.customGeography = root.AirstryCustomGeography.generate(airport);
        this.customAirport = airport;
        this.dirty = true;
      }
      const place = Number.isFinite(labelScales?.place) ? clamp(labelScales.place, 0.75, 2) : 1;
      const { a, b, c, d } = view.projection ?? flatProjection;
      const key = [this.layer, airport.icao, view.width, view.height, view.centerX, view.centerY,
        view.scale, view.pixelRatio, a, b, c, d, theme, place, !generated && view.moving].join("/");
      if (!this.dirty && key === this.viewKey) return this.visible;
      this.viewKey = key;
      this.dirty = false;
      if (generated) {
        const context = this.prepareCanvas(view);
        root.AirstryStreetMap.paintGenerated(context, this.customGeography, view, { theme, labelScales: { place } });
        this.visible = true;
        this.canvas.hidden = false;
        this.report("ready");
        return true;
      }
      if (!this.streetSource) {
        this.loadStreetSource();
        this.report(this.streetSource === false ? "unavailable" : "loading");
        return false;
      }
      const source = this.streetSource;
      const plan = placeTiles(airport, view, source.maxZoom);
      let awaiting = false;
      const ready = [];
      const visibleTiles = new Set();
      for (const position of plan) {
        const { zoom, row, column } = position;
        position.key = `${source.template}/${zoom}/${row}/${column}`;
        visibleTiles.add(position.key);
      }
      this.cancelTiles(visibleTiles);
      for (const position of plan) {
        const entry = this.tile(source, position, position.key);
        if (entry?.status === "ready") ready.push({ position, data: entry.data });
        if (!entry || entry.status === "loading") awaiting = true;
      }

      const visible = ready.length > 0 && (this.visible || ready.length * 2 >= plan.length || !awaiting);
      this.visible = visible;
      this.canvas.hidden = !visible;
      if (!visible) {
        this.releaseCameraLayer();
        this.report(awaiting ? "loading" : "unavailable");
        this.trimCache(visibleTiles);
        return false;
      }

      const context = this.prepareCanvas(view);
      // Partial frames can also reuse the existing roads as more tiles arrive.
      // Always finish with a full native-resolution redraw, even while paused.
      const temporary = view.moving || awaiting;
      if (!temporary || this.cameraLayer?.airport !== airport) this.releaseCameraLayer();
      if (temporary && !this.cameraLayer) {
        this.cameraLayer = { airport, canvas: this.canvas.ownerDocument.createElement("canvas") };
      }
      root.AirstryStreetMap.paint(context, ready, view, { theme, labelScales: { place }, cameraLayer: this.cameraLayer });
      this.trimCache(visibleTiles);
      this.report(ready.length === plan.length ? "ready" : "partial");
      return true;
    }
  }

  root.AirstryBasemap = AirstryBasemap;
})(globalThis);
