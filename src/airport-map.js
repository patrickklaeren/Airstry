(function (global) {
  'use strict';

  const lightColors = {
    departure: '#1a7f37',
    arrival: '#0969da',
    waiting: '#9a6700',
    waitingBadge: '#fff8e4',
    goAround: '#6639ba',
    goAroundBadge: '#f5efff',
    ground: '#59636e',
    water: '#e5f2fa',
    diagram: '#f6f8fa',
    land: '#f4f6f3',
    shore: '#a8c3d1',
    snowTint: '255, 255, 255',
    gridMajor: '#59636e29',
    gridMinor: '#59636e13',
    bayLabel: '#527084',
    taxiwayEdge: '#aab8c1',
    taxiway: '#d7dfe4',
    taxiwayLine: '#9a804d',
    taxiwayLabel: '#71572f',
    taxiwayLabelFill: '#fff8eb',
    taxiwayLabelEdge: '#c8af85',
    taxiPreview: '#8250df',
    taxiChoice: '#0969a9',
    terminal: '#cbd6df',
    terminalEdge: '#889bab',
    terminalStripe: '#59636e1f',
    gate: '#677888',
    runwayActive: '#53677f',
    runway: '#778698',
    runwayEdge: '#66788a',
    runwayLine: '#f6f8fa',
    runwayExtension: '#7e91a273',
    badge: '#ffffff',
    selectedBadge: '#f1f8ff',
    badgeEdge: '#abb7c4',
    aircraftOutline: '#ffffff',
    emergency: '#9a490b',
    emergencyBadge: '#fff1df',
    collisionWarning: '#c12332',
    collisionBadge: '#fff0ee'
  };
  const darkColors = {
    departure: '#73db92',
    arrival: '#77bdff',
    waiting: '#f5bf66',
    waitingBadge: '#46351a',
    goAround: '#c6a4ff',
    goAroundBadge: '#352547',
    ground: '#bdcddc',
    water: '#102432',
    diagram: '#1b252d',
    land: '#1b252d',
    shore: '#396276',
    snowTint: '164, 189, 207',
    gridMajor: '#7795b233',
    gridMinor: '#7795b219',
    bayLabel: '#93b2c9',
    taxiwayEdge: '#688192',
    taxiway: '#354c5c',
    taxiwayLine: '#aa956e',
    taxiwayLabel: '#f2d199',
    taxiwayLabelFill: '#2e2a22',
    taxiwayLabelEdge: '#8e7854',
    taxiPreview: '#bc8cff',
    taxiChoice: '#7bd5ff',
    terminal: '#384b5c',
    terminalEdge: '#819bad',
    terminalStripe: '#82a9ca29',
    gate: '#9aafbf',
    runwayActive: '#334b62',
    runway: '#46596b',
    runwayEdge: '#7b92a8',
    runwayLine: '#e8eef3',
    runwayExtension: '#95acbf82',
    badge: '#202d3c',
    selectedBadge: '#19354d',
    badgeEdge: '#70869d',
    aircraftOutline: '#122333',
    emergency: '#ffc27d',
    emergencyBadge: '#432c19',
    collisionWarning: '#ff858b',
    collisionBadge: '#4d2029'
  };
  const MONO = '"SFMono-Regular", Consolas, "Liberation Mono", monospace';
  const airStatuses = new Set(['approaching', 'climbing', 'handoff-ready', 'going-around']);
  const groundStatuses = new Set(['at-gate', 'pushing-back', 'ready-to-taxi', 'taxiing-in', 'taxiing-out', 'taxiing-to-point', 'returning-to-hold']);
  const waitingStatuses = new Set(['holding-short', 'runway-exit', 'taxi-held', 'at-taxi-point']);
  const completedStatuses = new Set(['parked', 'handed-off']);
  const rejectedTakeoffStatuses = new Set(['rejecting-takeoff', 'takeoff-rejected', 'vacating-runway']);
  const disruptions = {
    goAround: { label: 'GO-AROUND', color: 'goAround', fill: 'goAroundBadge' },
    missedApproach: { label: 'MISSED APPROACH', color: 'waiting', fill: 'waitingBadge' },
    rejectedTakeoff: { label: 'TAKEOFF REJECTED', color: 'waiting', fill: 'waitingBadge' }
  };
  const handoffFadeDuration = 1000;
  const collisionEffectDuration = 1250;
  const vectorMinimumLength = 12;
  const radians = Math.PI / 180;
  const clamp = (value, minimum, maximum) => Math.min(Math.max(value, minimum), maximum);
  const labelScale = value => Number.isFinite(value) ? clamp(value, 0.75, 2) : 1;
  const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const overlaps = (a, b, gap) => a.left - gap < b.right && a.right + gap > b.left &&
    a.top - gap < b.bottom && a.bottom + gap > b.top;
  const contains = (bounds, point, padding = 0) => point.x >= bounds.left - padding && point.x <= bounds.right + padding &&
    point.y >= bounds.top - padding && point.y <= bounds.bottom + padding;
  const sameDestination = (a, b) => a === b || Boolean(a && b &&
    a.kind === b.kind && a.id === b.id && a.x === b.x && a.y === b.y);
  const taxiDestinationEligible = (destination, options) => Boolean(destination && options &&
    (destination.kind === 'runway'
      ? options.runway === destination.id
      : !options.taxiways || options.taxiways.includes(destination.id)));
  const isAirborne = flight => airStatuses.has(flight.status) || flight.altitude > 10;
  const hasPosition = flight => Number.isFinite(flight?.x) && Number.isFinite(flight?.y);
  const canVector = flight => hasPosition(flight) && (flight.status === 'approaching' || flight.status === 'going-around');
  const headingTo = (origin, target) => (Math.round(Math.atan2(target.x - origin.x, origin.y - target.y) / radians) + 360) % 360;
  const extendHeading = (origin, heading, length) => ({
    x: origin.x + Math.sin(heading * radians) * length,
    y: origin.y - Math.cos(heading * radians) * length
  });

  function flightDisruption(flight) {
    const surfaceStatus = flight.status === 'taxi-held' ? flight.taxiHeldFrom : flight.status;
    if (flight.rejectedTakeoffReason && rejectedTakeoffStatuses.has(surfaceStatus)) return disruptions.rejectedTakeoff;
    if (flight.status !== 'going-around') return null;
    if (flight.missedApproachReason) return disruptions.missedApproach;
    return Number.isFinite(flight.goAroundAt) ? disruptions.goAround : null;
  }

  function distanceToSegment(point, start, end) {
    const dx = end.x - start.x;
    const dy = end.y - start.y;
    const lengthSquared = dx * dx + dy * dy;
    if (!lengthSquared) return distance(point, start);
    const progress = clamp(((point.x - start.x) * dx + (point.y - start.y) * dy) / lengthSquared, 0, 1);
    return Math.hypot(point.x - start.x - dx * progress, point.y - start.y - dy * progress);
  }

  class AirstryMap {
    constructor(canvas, options = {}) {
      this.canvas = canvas;
      this.context = canvas.getContext('2d');
      this.terrain = document.createElement('canvas');
      this.onSelect = options.onSelect;
      this.onViewChange = options.onViewChange;
      this.onTaxiDestination = options.onTaxiDestination;
      this.onTaxiDestinationHover = options.onTaxiDestinationHover;
      this.onLandingClearance = options.onLandingClearance;
      this.onVector = options.onVector;
      this.onVectorCancel = options.onVectorCancel;
      this.getInsets = options.getInsets;
      this.zoom = 1;
      this.offset = { x: 0, y: 0 };
      this.targets = [];
      this.destinationTargets = [];
      this.trails = new Map();
      this.handoffFadeStarts = new WeakMap();
      this.cursor = null;
      this.hoveredTaxiDestination = null;
      this.canvas.addEventListener('pointerdown', event => this.pointerDown(event));
      this.canvas.addEventListener('pointermove', event => this.pointerMove(event));
      this.canvas.addEventListener('pointerup', event => this.pointerUp(event));
      this.canvas.addEventListener('pointercancel', event => {
        if (!this.cursor || this.cursor.id === event.pointerId) this.cancelDrag();
      });
      this.canvas.addEventListener('pointerleave', () => {
        if (!this.cursor) {
          if (this.vectorAim) this.vectorAim.target = null;
          this.updatePointerTarget(null);
        }
      });
      this.canvas.addEventListener('wheel', event => {
        event.preventDefault();
        this.zoomBy(Math.exp(-clamp(event.deltaY, -180, 180) * 0.002), this.eventPosition(event));
      }, { passive: false });
    }

    setAirport(airport) {
      if (this.airport === airport) return;
      this.airport = airport;
      this.surfaceLabels = [];
      this.destinationTargets = [];
      this.taxiwayDestinations = new Map();
      for (const { id, points: taxiPoints = [] } of airport.taxiways || []) {
        if (!id) continue;
        for (let index = 1; index < taxiPoints.length; index++) {
          const start = taxiPoints[index - 1];
          const end = taxiPoints[index];
          const length = distance(start, end);
          const current = this.taxiwayDestinations.get(String(id));
          if (!length || (current && current.length >= length)) continue;
          this.taxiwayDestinations.set(String(id), {
            length, destination: { kind: 'taxiway', id: String(id), x: (start.x + end.x) / 2, y: (start.y + end.y) / 2 }
          });
        }
      }
      const bounds = airport.bounds;
      this.worldSpan = Math.max(bounds.maxX - bounds.minX, bounds.maxY - bounds.minY, 1);
      const points = [...airport.runways.flatMap(runway => runway.ends), ...(airport.gates || [])];
      const field = points.length ? {
        minX: Math.min(...points.map(point => point.x)),
        maxX: Math.max(...points.map(point => point.x)),
        minY: Math.min(...points.map(point => point.y)),
        maxY: Math.max(...points.map(point => point.y))
      } : bounds;
      this.fit = {
        width: Math.min(bounds.maxX - bounds.minX, field.maxX - field.minX + this.worldSpan * 0.45),
        height: Math.min(bounds.maxY - bounds.minY, field.maxY - field.minY + this.worldSpan * 0.14)
      };
      this.airportCenter = {
        x: (bounds.minX + bounds.maxX) * 0.19 + (field.minX + field.maxX) * 0.31,
        y: (bounds.minY + bounds.maxY) * 0.19 + (field.minY + field.maxY) * 0.31
      };
      this.trails.clear();
      this.resetView();
    }

    resetView() {
      this.cancelVector();
      this.flightFocus = null;
      this.center = this.airportCenter;
      this.zoom = 1;
      this.heldFitScale = undefined;
      this.offset = { x: 0, y: 0 };
      this.invalidateView();
    }

    focusFlight(flight) {
      if (!hasPosition(flight)) return;
      this.flightFocus = { id: flight.id, pending: true, initialView: this.getView() };
    }

    updateFlightFocus(flight, delta, reducedMotion) {
      const focus = this.flightFocus;
      if (!focus) return;
      if (!hasPosition(flight) || flight.id !== focus.id) {
        this.flightFocus = null;
        return;
      }
      if (this.cursor || (this.vectorAim && !this.vectorAim.waitingForCamera)) return;

      const centerOffsetX = this.width / 2 - this.screenCenter.x;
      const centerOffsetY = this.height / 2 - this.screenCenter.y;
      const targetScale = this.layoutFitScale * this.zoom;
      const targetX = flight.x + centerOffsetX / targetScale;
      const targetY = flight.y + centerOffsetY / targetScale;
      if (focus.travel) {
        focus.travel.elapsed += delta;
      } else {
        if (!focus.pending) {
          const { left, top, right, bottom } = this.usableArea;
          const position = this.project(flight);
          if (Math.abs(position.x - this.screenCenter.x) <= (right - left) * 0.27
            && Math.abs(position.y - this.screenCenter.y) <= (bottom - top) * 0.21) return;
        }
        const origin = focus.initialView || this.getView();
        const panPixels = Math.hypot(origin.centerX - targetX, origin.centerY - targetY) * origin.scale;
        const fitPixels = Math.abs(Math.log(targetScale / origin.scale)) * 160;
        const pixels = Math.max(panPixels, fitPixels);
        const duration = pixels <= 0.5 ? 0 : Math.min(760, 260 + 165 * Math.log1p(pixels / 180));
        focus.pending = false;
        focus.initialView = null;
        focus.travel = { origin, elapsed: 0, duration };
        this.heldFitScale = undefined;
        this.offset = { x: 0, y: 0 };
      }

      const { origin, elapsed, duration } = focus.travel;
      const progress = reducedMotion || !duration ? 1 : Math.min(1, elapsed / duration);
      const eased = progress * progress * (3 - 2 * progress);
      this.scale = origin.scale + (targetScale - origin.scale) * eased;
      this.fitScale = this.scale / this.zoom;
      const x = origin.centerX + (targetX - origin.centerX) * eased - centerOffsetX / this.scale;
      const y = origin.centerY + (targetY - origin.centerY) * eased - centerOffsetY / this.scale;
      if (progress === 1) focus.travel = null;
      if (x !== this.center.x || y !== this.center.y) {
        this.center = { x, y };
        this.invalidateView();
      }
    }

    holdCameraFit() {
      if (this.flightFocus?.travel && this.fitScale !== this.layoutFitScale) this.heldFitScale = this.fitScale;
    }

    vectorOrigin(flight, margin = 12) {
      if (!this.usableArea || !this.scale) return null;
      const origin = this.project(flight);
      return contains(this.usableArea, origin, -margin) ? origin : null;
    }

    startVector(flight) {
      if (!canVector(flight) || this.vectorAim || this.cursor) return false;
      const waitingForCamera = !this.vectorOrigin(flight, 32);
      const focus = this.flightFocus?.id === flight.id ? this.flightFocus : null;
      if (waitingForCamera && !focus?.pending && !focus?.travel) {
        this.focusFlight(flight);
      } else if (!waitingForCamera && focus) {
        this.holdCameraFit();
        this.flightFocus = { id: flight.id, pending: false };
      }
      const viewport = waitingForCamera ? undefined : { width: this.width, height: this.height };
      this.vectorAim = { flight, target: null, waitingForCamera, viewport };
      this.updatePointerTarget(null);
      return true;
    }

    cancelVector() {
      if (!this.vectorAim) return false;
      this.vectorAim = null;
      if (this.cursor?.vector) {
        const { id } = this.cursor;
        this.cursor = null;
        if (this.canvas.hasPointerCapture(id)) this.canvas.releasePointerCapture(id);
      }
      this.updatePointerTarget(this.hoverPoint);
      this.onVectorCancel?.();
      return true;
    }

    zoomBy(factor, point = this.screenCenter || { x: 0, y: 0 }) {
      if (this.vectorAim || !Number.isFinite(factor) || factor <= 0) return;
      const next = clamp(this.zoom * factor, 0.2, 5);
      const ratio = next / this.zoom;
      if (ratio === 1) return;
      this.holdCameraFit();
      this.flightFocus = null;
      const { x: centerX, y: centerY } = this.screenCenter || { x: 0, y: 0 };
      this.offset.x = point.x - centerX - (point.x - centerX - this.offset.x) * ratio;
      this.offset.y = point.y - centerY - (point.y - centerY - this.offset.y) * ratio;
      this.zoom = next;
      this.clampOffset();
      this.invalidateView();
    }

    panBy(x, y) {
      if (this.vectorAim) return;
      this.holdCameraFit();
      this.flightFocus = null;
      const previousX = this.offset.x;
      const previousY = this.offset.y;
      this.offset.x += x;
      this.offset.y += y;
      this.clampOffset();
      if (this.offset.x !== previousX || this.offset.y !== previousY) this.invalidateView();
    }

    clampOffset() {
      const limit = this.fitScale * this.zoom * this.worldSpan * 12;
      if (!Number.isFinite(limit)) return;
      this.offset.x = clamp(this.offset.x, -limit, limit);
      this.offset.y = clamp(this.offset.y, -limit, limit);
    }

    invalidateView() {
      this.terrainKey = null;
      if (this.onViewChange) this.onViewChange({ zoom: this.zoom });
    }

    eventPosition(event) {
      const bounds = this.canvas.getBoundingClientRect();
      return { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
    }

    targetAt(point, padding = 0) {
      const label = this.targets.find(target => target.label && contains(target.label, point));
      if (label) return label;
      const destination = this.destinationTargets.find(target => contains(target, point));
      if (destination) return destination;
      let nearest;
      let best = 17;
      for (const target of this.targets) {
        const range = distance(point, target);
        if (range <= best) {
          nearest = target;
          best = range;
        }
      }
      return nearest || (padding ? this.destinationTargets.find(target => contains(target, point, padding)) : undefined);
    }

    updatePointerTarget(position) {
      this.hoverPoint = position;
      const target = !this.vectorAim && position && this.targetAt(position);
      const destination = target?.destination || null;
      const cursor = this.vectorAim ? (this.vectorAim.waitingForCamera ? 'progress' : 'crosshair') : target ? 'pointer' : 'grab';
      if (this.canvas.style.cursor !== cursor) this.canvas.style.cursor = cursor;
      if (sameDestination(destination, this.hoveredTaxiDestination)) return;
      this.hoveredTaxiDestination = destination;
      this.onTaxiDestinationHover?.(destination);
    }

    pointerDown(event) {
      if (event.button !== 0 || this.cursor) return;
      const position = this.eventPosition(event);
      if (this.vectorAim) {
        if (this.vectorAim.waitingForCamera || !this.vectorOrigin(this.vectorAim.flight)) return;
        this.vectorAim.target = position;
        this.cursor = { id: event.pointerId, vector: true };
        this.canvas.setPointerCapture(event.pointerId);
        return;
      }
      const target = this.targetAt(position, event.pointerType === 'touch' ? 5 : 0);
      this.cursor = { id: event.pointerId, start: position, last: position, dragged: false,
        destination: target?.destination, landingFlightId: target?.landingFlightId };
      this.canvas.setPointerCapture(event.pointerId);
    }

    pointerMove(event) {
      const position = this.eventPosition(event);
      if (this.vectorAim) {
        if (!this.vectorAim.waitingForCamera && (this.cursor ? this.cursor.id === event.pointerId : event.pointerType !== 'touch')) {
          this.vectorAim.target = position;
        }
        return;
      }
      if (!this.cursor) {
        this.updatePointerTarget(event.pointerType === 'touch' ? null : position);
        return;
      }
      if (this.cursor.id !== event.pointerId) return;
      if (!this.cursor.dragged && distance(position, this.cursor.start) < 5) return;
      if (!this.cursor.dragged) this.updatePointerTarget(null);
      this.cursor.dragged = true;
      this.panBy(position.x - this.cursor.last.x, position.y - this.cursor.last.y);
      this.cursor.last = position;
      this.canvas.style.cursor = 'grabbing';
    }

    pointerUp(event) {
      if (!this.cursor || this.cursor.id !== event.pointerId) return;
      const position = this.eventPosition(event);
      if (this.cursor.vector) {
        this.cursor = null;
        const flight = this.vectorAim.flight;
        this.vectorAim.target = position;
        const origin = this.vectorOrigin(flight);
        if (origin && distance(origin, position) >= vectorMinimumLength) {
          this.vectorAim = null;
          this.updatePointerTarget(event.pointerType === 'touch' ? null : position);
          this.onVector?.(flight.id, headingTo(origin, position));
        }
        return;
      }
      const target = !this.cursor.dragged && distance(position, this.cursor.start) < 5
        ? this.targetAt(position, event.pointerType === 'touch' ? 5 : 0) : null;
      const { destination: start, landingFlightId } = this.cursor;
      this.cursor = null;
      if (target?.destination) {
        if (sameDestination(start, target.destination) && landingFlightId === target.landingFlightId) {
          if (landingFlightId) this.onLandingClearance?.(landingFlightId, target.destination.id);
          else this.onTaxiDestination?.(target.destination);
        }
      } else if (target && !start) {
        this.onSelect?.(target.id);
      }
      this.updatePointerTarget(event.pointerType === 'touch' ? null : position);
    }

    cancelDrag() {
      if (this.cancelVector()) return;
      this.cursor = null;
      this.updatePointerTarget(null);
    }

    resize() {
      const bounds = this.canvas.getBoundingClientRect();
      const width = Math.round(bounds.width);
      const height = Math.round(bounds.height);
      if (!width || !height) return false;
      const pixelRatio = Math.min(global.devicePixelRatio || 1, 2.5);
      if (width === this.width && height === this.height && pixelRatio === this.pixelRatio) return true;
      this.width = width;
      this.height = height;
      this.pixelRatio = pixelRatio;
      this.canvas.width = Math.round(width * pixelRatio);
      this.canvas.height = Math.round(height * pixelRatio);
      this.terrain.width = this.canvas.width;
      this.terrain.height = this.canvas.height;
      this.terrainKey = null;
      return true;
    }

    updateUsableArea() {
      const aiming = this.vectorAim;
      if (aiming?.viewport?.width === this.width && aiming.viewport.height === this.height) return;
      const insets = this.getInsets?.(this.width, this.height) || {};
      const left = clamp(Number(insets.left) || 0, 0, this.width * 0.45);
      const top = clamp(Number(insets.top) || 0, 0, this.height * 0.45);
      const right = this.width - clamp(Number(insets.right) || 0, 0, this.width * 0.45);
      const minimumHeight = Math.min(110, this.height * 0.33);
      const bottom = this.height - clamp(Number(insets.bottom) || 0, 0, this.height - top - minimumHeight);
      if (aiming) aiming.viewport = { width: this.width, height: this.height };
      const previous = this.usableArea;
      if (previous && previous.left === left && previous.top === top && previous.right === right && previous.bottom === bottom) return;
      this.heldFitScale = undefined;
      this.usableArea = { left, top, right, bottom };
      this.screenCenter = { x: (left + right) / 2, y: (top + bottom) / 2 };
      this.terrainKey = null;
    }

    getView() {
      if (!this.screenCenter || !this.scale) return null;
      const { width, height, pixelRatio, scale } = this;
      return {
        width, height, pixelRatio, scale,
        centerX: this.center.x + (width / 2 - this.screenCenter.x - this.offset.x) / scale,
        centerY: this.center.y + (height / 2 - this.screenCenter.y - this.offset.y) / scale,
      };
    }

    getTaxiDestinations(options = this.taxiOptions) {
      if (!this.airport || !options) return [];
      const destinations = new Map();
      for (const { destination } of this.taxiwayDestinations.values()) {
        if (taxiDestinationEligible(destination, options)) destinations.set(destination.id, destination);
      }
      for (const { destination } of this.surfaceLabels) {
        if (destination?.kind === 'taxiway' && taxiDestinationEligible(destination, options)) {
          destinations.set(destination.id, destination);
        }
      }
      const runway = this.airport.runways.flatMap(item => item.ends).find(end => end.id === options.runway);
      return runway ? [...destinations.values(), { kind: 'runway', id: runway.id, x: runway.x, y: runway.y }]
        : [...destinations.values()];
    }

    render(state, selectedFlightId, {
      showLabels = true, showRoutes = true, basemap = 'diagram', snowCover = 0, theme = 'light', labelScales,
      taxiPreview, taxiDestinations, landingRunway, reducedMotion = false, frameTime = global.performance.now()
    } = {}) {
      if (!this.context || !state?.airport || !this.resize()) return;
      const delta = clamp(frameTime - (this.lastFrameTime ?? frameTime), 0, 50);
      this.lastFrameTime = frameTime;
      this.setAirport(state.airport);
      this.updateUsableArea();
      const { left, top, right, bottom } = this.usableArea;
      const horizontalRoom = (right - left) * (this.width > 620 ? 0.89 : 0.92);
      const verticalRoom = (bottom - top) * 0.88;
      const previousScale = this.scale;
      this.layoutFitScale = Math.min(horizontalRoom / Math.max(this.fit.width, 1),
        verticalRoom / Math.max(this.fit.height, 1));
      if (!this.flightFocus?.travel) this.fitScale = this.heldFitScale ?? this.layoutFitScale;
      this.scale = this.fitScale * this.zoom;
      this.clampOffset();
      const flights = state.flights.filter(flight => !completedStatuses.has(flight.status));
      const selected = flights.find(flight => flight.id === selectedFlightId);
      if (this.vectorAim) {
        if (canVector(selected) && selected.id === this.vectorAim.flight.id) this.vectorAim.flight = selected;
        else this.cancelVector();
      }
      this.updateFlightFocus(selected, delta, reducedMotion);
      if (this.scale !== previousScale) this.terrainKey = null;
      if (this.vectorAim?.waitingForCamera && !this.flightFocus?.travel && this.vectorOrigin(selected)) {
        this.vectorAim.waitingForCamera = false;
        this.updatePointerTarget(null);
      }
      this.basemap = basemap;
      this.colors = theme === 'dark' ? darkColors : lightColors;
      this.labelScales = {
        taxiway: labelScale(labelScales?.taxiway), runway: labelScale(labelScales?.runway),
        aircraft: labelScale(labelScales?.aircraft), gate: labelScale(labelScales?.gate), place: labelScale(labelScales?.place)
      };
      const { taxiway, runway, gate, place } = this.labelScales;
      const active = state.activeRunways || {};
      const snow = Math.round(clamp(snowCover, 0, 1) * 20) / 20;
      const terrainKey = `${basemap}/${theme}/${active.arrival || ''}/${active.departure || ''}/${snow}/${taxiway}/${runway}/${gate}/${basemap === 'diagram' ? place : ''}`;
      if (this.terrainKey !== terrainKey) {
        this.paintTerrain(active, snow);
        this.terrainKey = terrainKey;
      }
      this.taxiOptions = taxiDestinations;
      this.destinationTargets = taxiDestinations || landingRunway ? this.surfaceLabels.flatMap(label => {
        const destination = label.destination;
        if (selectedFlightId && destination?.kind === 'runway' && destination.id === landingRunway) {
          return [{ ...label, landingFlightId: selectedFlightId }];
        }
        return taxiDestinationEligible(destination, taxiDestinations) ? [label] : [];
      }) : [];
      const context = this.context;
      context.setTransform(this.pixelRatio, 0, 0, this.pixelRatio, 0, 0);
      if (basemap !== 'diagram') context.clearRect(0, 0, this.width, this.height);
      context.drawImage(this.terrain, 0, 0, this.width, this.height);
      const now = frameTime;
      const warnedFlights = new Set(state.collisionWarnings);
      const warningPulse = reducedMotion || now % 620 < 310 ? 1 : 0.4;
      this.updateTrails(flights);
      this.targets = [];
      if (this.vectorAim) {
        this.paintVectorPreview(context);
      } else if (selected && showRoutes) {
        this.paintRoute(context, selected);
        if (taxiPreview?.flightId === selected.id) this.paintTaxiPreview(context, selected, taxiPreview);
      }
      if (this.destinationTargets.length) this.paintDestinationLabels(context);
      const fadingHandoffs = this.paintHandoffMarkers(context, state.flights, now, reducedMotion);
      for (const flight of flights) {
        if (flight !== selected) {
          this.targets.push(this.paintFlight(context, flight, false, showRoutes, warnedFlights.has(flight.id) ? warningPulse : 0));
        }
      }
      const selectedTarget = selected && this.paintFlight(context, selected, true, showRoutes, warnedFlights.has(selected.id) ? warningPulse : 0);
      if (selectedTarget) this.targets.push(selectedTarget);
      this.paintCollisions(context, state, now, reducedMotion);

      if (selectedTarget) this.labelTarget(context, selectedTarget, true);
      const otherTargets = this.targets.filter(target => target !== selectedTarget);
      if (showLabels) {
        for (const target of otherTargets.filter(target => target.warning)) this.labelTarget(context, target);
      }
      for (const target of otherTargets.filter(target => target.emergency && !target.label)) this.labelTarget(context, target);
      for (const target of otherTargets.filter(target => target.disruption)) this.labelTarget(context, target);
      if (showLabels) {
        const routine = otherTargets.filter(target => !target.warning && !target.emergency && !target.disruption);
        for (const target of routine.filter(target => target.airborne)) this.labelTarget(context, target);
        for (const target of routine.filter(target => !target.airborne)) this.labelTarget(context, target);
        for (const { point, opacity } of fadingHandoffs) this.labelTarget(context, point, false, opacity);
      }
      if (!this.cursor && this.hoverPoint) this.updatePointerTarget(this.hoverPoint);
    }

    project(point) {
      return {
        x: this.screenCenter.x + this.offset.x + (point.x - this.center.x) * this.scale,
        y: this.screenCenter.y + this.offset.y + (point.y - this.center.y) * this.scale
      };
    }

    path(context, points, close = false) {
      context.beginPath();
      if (!points.length) return;
      const start = this.project(points[0]);
      context.moveTo(start.x, start.y);
      for (let index = 1; index < points.length; index++) {
        const point = this.project(points[index]);
        context.lineTo(point.x, point.y);
      }
      if (close) context.closePath();
    }

    paintTerrain(active, snow) {
      const context = this.terrain.getContext('2d');
      const { width, height, pixelRatio, airport } = this;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      if (this.basemap === 'diagram') this.paintDiagramBackground(context, airport, snow);
      else context.clearRect(0, 0, width, height);
      if (snow) this.paintGroundSnow(context, airport, snow);
      this.paintTaxiways(context, airport.taxiways || []);
      this.paintTerminals(context, airport.terminals || []);
      this.paintGates(context, airport.gates || []);
      const runwayEnds = airport.runways.flatMap(runway => this.paintRunway(context, runway, active));
      const labels = this.paintRunwayEnds(context, runwayEnds);
      this.paintTaxiwayLabels(context, labels);
      this.paintGateLabels(context, airport.gates || [], labels);
      this.surfaceLabels = labels;
    }

    paintDiagramBackground(context, airport, snow) {
      const { colors } = this;
      const hasCoastline = airport.coastline?.length >= 3;
      context.fillStyle = hasCoastline ? colors.water : colors.diagram;
      context.fillRect(0, 0, this.width, this.height);
      if (hasCoastline) {
        this.path(context, airport.coastline, true);
        context.fillStyle = colors.land;
        context.fill();
        if (snow) {
          context.fillStyle = `rgba(${colors.snowTint}, ${snow * 0.7})`;
          context.fill();
        }
        context.lineJoin = 'round';
        context.lineWidth = 1.25;
        context.strokeStyle = colors.shore;
        context.stroke();
      } else if (snow) {
        context.fillStyle = `rgba(${colors.snowTint}, ${snow * 0.7})`;
        context.fillRect(0, 0, this.width, this.height);
      }

      this.paintGrid(context);
      if (airport.icao === 'KSFO' && this.zoom < 2) this.paintBayLabel(context);
    }

    paintGroundSnow(context, airport, snow) {
      context.save();
      if (airport.coastline?.length >= 3) {
        this.path(context, airport.coastline, true);
        context.clip();
      }
      context.lineCap = 'round';
      context.lineJoin = 'round';

      const bank = clamp(this.worldSpan * 0.016 * this.scale, 4, 22) * (0.5 + 0.5 * snow);
      const taxiwayWidth = clamp(this.worldSpan * 0.0065 * this.scale, 3, 13);
      const runwayWidth = this.worldSpan * 0.009;
      const drawBank = (points, width) => {
        this.path(context, points);
        context.lineWidth = width + 3;
        context.strokeStyle = `rgba(185, 211, 229, ${snow * 0.44})`;
        context.stroke();
        context.lineWidth = width;
        context.strokeStyle = `rgba(250, 253, 255, ${0.27 + snow * 0.62})`;
        context.stroke();
      };
      // Keep online basemap snow within the airfield so roads and water remain visible.
      for (const taxiway of airport.taxiways || []) {
        if (taxiway.points?.length >= 2) drawBank(taxiway.points, taxiwayWidth + bank);
      }
      for (const runway of airport.runways) {
        if (runway.ends.length !== 2) continue;
        const width = clamp((runway.widthWorld || runwayWidth) * this.scale * 1.4, 6, 25);
        drawBank(runway.ends, width + bank);
      }
      context.restore();
    }

    paintGrid(context) {
      const gap = 27 * Math.max(0.85, Math.min(this.zoom, 1.4));
      const { x: startX, y: startY } = this.project(this.airportCenter);
      const columnStart = Math.floor(-startX / gap);
      const rowStart = Math.floor(-startY / gap);
      context.lineWidth = 1;
      for (let column = columnStart; startX + column * gap <= this.width; column++) {
        const x = Math.floor(startX + column * gap) + 0.5;
        context.strokeStyle = column % 5 === 0 ? this.colors.gridMajor : this.colors.gridMinor;
        context.beginPath();
        context.moveTo(x, 0);
        context.lineTo(x, this.height);
        context.stroke();
      }
      for (let row = rowStart; startY + row * gap <= this.height; row++) {
        const y = Math.floor(startY + row * gap) + 0.5;
        context.strokeStyle = row % 5 === 0 ? this.colors.gridMajor : this.colors.gridMinor;
        context.beginPath();
        context.moveTo(0, y);
        context.lineTo(this.width, y);
        context.stroke();
      }
    }

    paintBayLabel(context) {
      const bounds = this.airport.bounds;
      const world = this.airport.bayLabel || {
        x: bounds.minX + (bounds.maxX - bounds.minX) * 0.79,
        y: bounds.minY + (bounds.maxY - bounds.minY) * 0.23
      };
      const point = this.project(world);
      if (this.width < 500) return;
      context.save();
      context.fillStyle = this.colors.bayLabel;
      const size = 11 * this.labelScales.place;
      const name = 'San Francisco Bay';
      context.font = `500 ${size}px Roboto, system-ui, sans-serif`;
      const halfWidth = context.measureText(name).width / 2;
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      if (point.x >= halfWidth && point.x <= this.width - halfWidth && point.y >= size / 2 && point.y <= this.height - size / 2) {
        context.fillText(name, point.x, point.y);
      }
      context.restore();
    }

    paintTaxiways(context, taxiways) {
      const width = clamp(this.worldSpan * 0.0065 * this.scale, 3, 13);
      context.lineCap = 'round';
      context.lineJoin = 'round';
      const available = taxiways.filter(taxiway => taxiway.points?.length >= 2);
      const layers = [
        { size: width + 2, color: this.colors.taxiwayEdge },
        { size: width, color: this.colors.taxiway },
        { size: 0.65, color: this.colors.taxiwayLine }
      ];
      for (const layer of layers) {
        context.lineWidth = layer.size;
        context.strokeStyle = layer.color;
        for (const taxiway of available) {
          this.path(context, taxiway.points);
          context.stroke();
        }
      }
      context.lineCap = 'butt';
    }

    paintTaxiwayLabels(context, occupied) {
      if (this.zoom < 0.55) return;
      const taxiwayLabels = [];
      for (const taxiway of this.airport.taxiways || []) {
        if (!taxiway.id || !(taxiway.points?.length >= 2)) continue;
        const points = taxiway.points.map(point => this.project(point));
        const segments = points.slice(1).map((end, index) => ({
          start: points[index], end, length: distance(points[index], end),
          startWorld: taxiway.points[index], endWorld: taxiway.points[index + 1]
        }));
        const length = segments.reduce((total, segment) => total + segment.length, 0);
        if (length < (this.zoom >= 1.5 ? 32 : 55)) continue;
        taxiwayLabels.push({ id: String(taxiway.id), length, segments: segments.sort((a, b) => b.length - a.length) });
      }
      taxiwayLabels.sort((a, b) => b.length - a.length);

      const runways = this.airport.runways.filter(runway => runway.ends.length === 2).map(runway => {
        const [start, end] = runway.ends.map(point => this.project(point));
        return { start, end, width: this.runwayWidth(runway, distance(start, end)) };
      });
      const names = new Set();
      const { colors } = this;
      const scale = this.labelScales.taxiway;
      context.save();
      const font = `650 ${9 * scale}px ${MONO}`;
      context.font = font;
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.lineWidth = 1;

      const bounds = this.usableArea;
      const height = 13 * scale;
      for (const { id, segments } of taxiwayLabels) {
        if (names.has(id)) continue;
        const width = Math.max(15 * scale, context.measureText(id).width + 7 * scale);
        const label = this.placeTaxiwayLabel(segments, width, height, bounds, occupied, runways);
        if (!label) continue;
        context.beginPath();
        context.roundRect(label.left, label.top, width, height, 3 * scale);
        context.fillStyle = colors.taxiwayLabelFill;
        context.strokeStyle = colors.taxiwayLabelEdge;
        context.fill();
        context.stroke();
        context.fillStyle = colors.taxiwayLabel;
        context.fillText(id, label.x, label.y + 0.5 * scale);
        occupied.push({ ...label, font, radius: 3 * scale, textOffset: 0.5 * scale,
          destination: { kind: 'taxiway', id, ...label.anchor } });
        names.add(id);
      }
      context.restore();
    }

    placeTaxiwayLabel(segments, width, height, bounds, occupied, runways) {
      const radius = Math.hypot(width, height) / 2;
      // Try either side of longer taxiway legs to keep badges clear of runway markings.
      const offset = clamp(this.worldSpan * 0.0065 * this.scale, 3, 13) / 2 + height / 2 + 1.5;
      for (const { start, end, length, startWorld, endWorld } of segments) {
        if (length < 18) break;
        const dx = end.x - start.x;
        const dy = end.y - start.y;
        for (const progress of [0.5, 0.28, 0.72]) {
          for (const side of [offset, -offset]) {
            const x = start.x + dx * progress - dy * side / length;
            const y = start.y + dy * progress + dx * side / length;
            const label = { x, y, left: x - width / 2, right: x + width / 2, top: y - height / 2, bottom: y + height / 2 };
            if (label.left < bounds.left + 2 || label.right > bounds.right - 2 ||
                label.top < bounds.top + 2 || label.bottom > bounds.bottom - 2) continue;
            if (occupied.some(other => overlaps(label, other, 3))) continue;
            if (runways.some(runway => distanceToSegment(label, runway.start, runway.end) < radius + runway.width / 2 + 2)) continue;
            return { ...label, anchor: {
              x: startWorld.x + (endWorld.x - startWorld.x) * progress,
              y: startWorld.y + (endWorld.y - startWorld.y) * progress
            } };
          }
        }
      }
      return null;
    }

    paintTerminals(context, terminals) {
      for (const terminal of terminals) {
        if (terminal.points?.length < 3) continue;
        this.path(context, terminal.points, true);
        context.fillStyle = this.colors.terminal;
        context.fill();
        context.strokeStyle = this.colors.terminalEdge;
        context.lineWidth = 1;
        context.stroke();
        context.save();
        context.clip();
        context.strokeStyle = this.colors.terminalStripe;
        context.beginPath();
        const points = terminal.points.map(point => this.project(point));
        const left = Math.min(...points.map(point => point.x));
        const right = Math.max(...points.map(point => point.x));
        const top = Math.min(...points.map(point => point.y));
        const bottom = Math.max(...points.map(point => point.y));
        for (let x = left - (bottom - top); x < right; x += 7) {
          context.moveTo(x, top);
          context.lineTo(x + bottom - top, bottom);
        }
        context.stroke();
        context.restore();
      }
    }

    paintGates(context, gates) {
      for (const gate of gates) {
        const point = this.project(gate);
        const radius = gate.kind === 'ga' ? 2 : 2.5;
        context.strokeStyle = this.colors.gate;
        context.lineWidth = 1;
        context.strokeRect(point.x - radius, point.y - radius, radius * 2, radius * 2);
      }
    }

    paintGateLabels(context, gates, occupied) {
      if (!((this.zoom > 1.45 && this.width > 490) || this.zoom > 2)) return;
      const size = 9 * this.labelScales.gate;
      const { left, top, right, bottom } = this.usableArea;
      context.save();
      context.font = `${size}px ${MONO}`;
      context.textAlign = 'left';
      context.textBaseline = 'alphabetic';
      context.fillStyle = this.colors.ground;
      for (const gate of gates) {
        const point = this.project(gate);
        const x = point.x + 5;
        const y = point.y + size / 3;
        const label = { left: x, top: y - size, right: x + context.measureText(gate.id).width, bottom: y + size / 4 };
        if (label.left < left || label.top < top || label.right > right || label.bottom > bottom ||
          occupied.some(other => overlaps(label, other, 2))) continue;
        context.fillText(gate.id, x, y);
        occupied.push(label);
      }
      context.restore();
    }

    runwayWidth(runway, length) {
      const worldWidth = runway.widthWorld || this.worldSpan * 0.009;
      return Math.min(length * 0.2, clamp(worldWidth * this.scale * 1.4, 6, 25));
    }

    paintRunway(context, runway, active) {
      const { colors } = this;
      if (runway.ends.length !== 2) return [];
      const first = this.project(runway.ends[0]);
      const second = this.project(runway.ends[1]);
      const length = distance(first, second);
      if (length < 3) return [];
      const runwayRole = id => {
        if (active.arrival === id) return 'arrival';
        if (active.departure === id) return 'departure';
        return null;
      };
      const firstRole = runwayRole(runway.ends[0].id);
      const secondRole = runwayRole(runway.ends[1].id);
      const inUse = firstRole || secondRole;
      const width = this.runwayWidth(runway, length);
      const angle = Math.atan2(second.y - first.y, second.x - first.x);
      context.save();
      context.translate(first.x, first.y);
      context.rotate(angle);
      context.lineWidth = 1;
      context.lineJoin = 'miter';

      if (inUse) {
        context.fillStyle = `${colors[inUse]}28`;
        context.fillRect(-3, -width / 2 - 3, length + 6, width + 6);
      }
      context.fillStyle = inUse ? colors.runwayActive : colors.runway;
      context.fillRect(0, -width / 2, length, width);
      context.strokeStyle = inUse ? colors[inUse] : colors.runwayEdge;
      context.strokeRect(0, -width / 2, length, width);
      context.strokeStyle = colors.runwayLine;
      const thresholdLength = Math.min(length * 0.12, Math.max(8, width * 0.95));
      context.setLineDash([Math.max(4, width * 0.45), Math.max(4, width * 0.48)]);
      context.beginPath();
      context.moveTo(thresholdLength, 0);
      context.lineTo(length - thresholdLength, 0);
      context.stroke();
      context.setLineDash([]);

      context.lineWidth = 0.8;
      context.strokeStyle = colors.runwayLine;
      context.beginPath();
      for (const sign of [-1, 1]) {
        for (let stripe = 0.15; stripe <= 0.45; stripe += 0.12) {
          const y = stripe * width * sign;
          context.moveTo(2, y);
          context.lineTo(thresholdLength * 0.65, y);
          context.moveTo(length - 2, y);
          context.lineTo(length - thresholdLength * 0.65, y);
        }
      }
      context.stroke();

      const extensions = Math.min(length * 0.34, 84 * this.zoom);
      context.lineWidth = 1;
      context.strokeStyle = inUse ? `${colors[inUse]}90` : colors.runwayExtension;
      context.setLineDash([2, 5]);
      context.beginPath();
      context.moveTo(-extensions, 0);
      context.lineTo(-2, 0);
      context.moveTo(length + 2, 0);
      context.lineTo(length + extensions, 0);
      context.stroke();
      context.restore();

      if (length < 25) return [];
      return [
        { label: runway.ends[0].id, point: first, world: runway.ends[0], outward: angle + Math.PI, role: firstRole },
        { label: runway.ends[1].id, point: second, world: runway.ends[1], outward: angle, role: secondRole }
      ];
    }

    paintRunwayEnds(context, ends) {
      const { colors } = this;
      const placed = [];
      const scale = this.labelScales.runway;
      const height = 16 * scale;
      const offsets = [12, 29, 46, 63].map(offset => offset * scale);
      const priority = [...ends].sort((a, b) => Number(Boolean(b.role)) - Number(Boolean(a.role)));
      for (const end of priority) {
        const { label, point, outward, role } = end;
        const font = `600 ${(role ? 11 : 10) * scale}px ${MONO}`;
        context.font = font;
        const width = context.measureText(label).width + 9 * scale;
        const dx = Math.cos(outward);
        const dy = Math.sin(outward);
        const options = offsets.map(offset => {
          const x = point.x + dx * offset;
          const y = point.y + dy * offset;
          return { x, y, left: x - width / 2, top: y - height / 2, offset };
        });
        const position = options.find(({ left, top }) => {
          const right = left + width;
          const bottom = top + height;
          if (left < 2 || top < 2 || right > this.width - 2 || bottom > this.height - 2) return false;
          return !placed.some(badge => left - 2 < badge.left + badge.width && right + 2 > badge.left &&
            top - 2 < badge.top + height && bottom + 2 > badge.top);
        });
        if (position) placed.push({ ...end, ...position, font, width });
      }

      for (const badge of placed) {
        if (badge.offset === offsets[0]) continue;
        context.strokeStyle = badge.role ? `${colors[badge.role]}90` : colors.runwayExtension;
        context.lineWidth = 1;
        context.setLineDash([2, 4]);
        context.beginPath();
        context.moveTo(badge.point.x, badge.point.y);
        context.lineTo(badge.x, badge.y);
        context.stroke();
        context.setLineDash([]);
      }

      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.lineWidth = 1;
      for (const { label, role, font, width, x, y, left, top } of placed) {
        const color = colors[role] || colors.ground;
        context.font = font;
        context.fillStyle = colors.badge;
        context.strokeStyle = role ? color : colors.badgeEdge;
        context.beginPath();
        context.roundRect(left, top, width, height, 4 * scale);
        context.fill();
        context.stroke();
        context.fillStyle = color;
        context.fillText(label, x, y + 0.5 * scale);
      }
      return placed.map(({ left, top, width, x, y, font, label, world }) => ({
        left, top, right: left + width, bottom: top + height, x, y, font, radius: 4 * scale, textOffset: 0.5 * scale,
        destination: { kind: 'runway', id: label, x: world.x, y: world.y }
      }));
    }

    paintDestinationLabels(context) {
      const { colors } = this;
      context.save();
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.strokeStyle = colors.taxiChoice;
      for (const { destination, left, top, right, bottom, x, y, font, radius, textOffset } of this.destinationTargets) {
        const hovered = sameDestination(destination, this.hoveredTaxiDestination);
        context.lineWidth = hovered || destination.kind === 'runway' ? 1.7 : 1.2;
        context.fillStyle = hovered ? colors.taxiChoice : colors.selectedBadge;
        context.beginPath();
        context.roundRect(left, top, right - left, bottom - top, radius);
        context.fill();
        context.stroke();
        context.font = font;
        context.fillStyle = hovered ? colors.badge : colors.taxiChoice;
        context.fillText(destination.id, x, y + textOffset);
      }
      context.restore();
    }

    updateTrails(flights) {
      const active = new Set();
      for (const flight of flights) {
        if (!isAirborne(flight)) continue;
        active.add(flight.id);
        const trail = this.trails.get(flight.id) || [];
        if (!trail.length || distance(flight, trail[trail.length - 1]) > this.worldSpan * 0.012) {
          trail.push({ x: flight.x, y: flight.y });
          if (trail.length > 10) trail.shift();
          this.trails.set(flight.id, trail);
        }
      }
      for (const id of this.trails.keys()) {
        if (!active.has(id)) this.trails.delete(id);
      }
    }

    flightColor(flight) {
      const { colors } = this;
      if (waitingStatuses.has(flight.status)) return colors.waiting;
      if (groundStatuses.has(flight.status)) return colors.ground;
      return flight.direction === 'arrival' ? colors.arrival : colors.departure;
    }

    paintRoute(context, flight) {
      if (flight.approachMode === 'vector' && Number.isFinite(flight.heading)) {
        const origin = this.project(flight);
        const length = clamp((flight.speed || 125) * 1.25, 110, 220);
        this.paintHeadingLine(context, origin, extendHeading(origin, flight.heading, length), flight.heading, false);
        return;
      }
      if (!flight.route?.length) return;
      const points = [flight, ...flight.route];
      context.save();
      context.setLineDash([5, 5]);
      this.path(context, points);
      context.strokeStyle = flight.direction === 'arrival' ? this.colors.arrival : this.colors.departure;
      context.globalAlpha = 0.67;
      context.lineWidth = 1.25;
      context.stroke();
      context.setLineDash([]);
      for (const next of flight.route) {
        const point = this.project(next);
        context.strokeRect(point.x - 2, point.y - 2, 4, 4);
      }
      if (flight.direction === 'arrival' && flight.status === 'approaching') {
        this.paintRouteArrows(context, points);
        this.paintFinalContinuation(context, flight);
      }
      context.restore();
    }

    paintVectorPreview(context) {
      const { flight, target, waitingForCamera } = this.vectorAim;
      const origin = waitingForCamera ? null : this.vectorOrigin(flight);
      if (origin && target && distance(origin, target) >= vectorMinimumLength) {
        this.paintHeadingLine(context, origin, target, headingTo(origin, target), true);
      }
    }

    paintHeadingLine(context, origin, end, heading, preview) {
      const length = distance(origin, end);
      const dx = (end.x - origin.x) / length;
      const dy = (end.y - origin.y) / length;
      const { left, top, right, bottom } = this.usableArea;
      if ((origin.x < left && end.x < left) || (origin.x > right && end.x > right)
        || (origin.y < top && end.y < top) || (origin.y > bottom && end.y > bottom)) return;
      const { aircraftOutline, arrival, selectedBadge } = this.colors;
      context.save();
      context.beginPath();
      context.rect(left, top, right - left, bottom - top);
      context.clip();
      context.lineCap = 'round';
      context.lineJoin = 'round';
      context.beginPath();
      context.moveTo(origin.x, origin.y);
      context.lineTo(end.x, end.y);
      context.strokeStyle = aircraftOutline;
      context.lineWidth = 4;
      context.globalAlpha = 0.7;
      if (!preview) context.setLineDash([6, 5]);
      context.stroke();
      context.strokeStyle = arrival;
      context.lineWidth = 2;
      context.globalAlpha = 1;
      context.stroke();
      context.setLineDash([]);
      context.beginPath();
      context.moveTo(end.x - dx * 9 - dy * 5, end.y - dy * 9 + dx * 5);
      context.lineTo(end.x, end.y);
      context.lineTo(end.x - dx * 9 + dy * 5, end.y - dy * 9 - dx * 5);
      context.stroke();

      const text = `HDG ${String(Math.round(heading) || 360).padStart(3, '0')}°`;
      context.font = `600 12px ${MONO}`;
      const width = Math.ceil(context.measureText(text).width) + 12;
      const x = clamp(end.x + 9, left + 3, Math.max(left + 3, right - width - 3));
      const y = clamp(end.y - 27, top + 3, Math.max(top + 3, bottom - 23));
      context.beginPath();
      context.roundRect(x, y, width, 20, 4);
      context.fillStyle = selectedBadge;
      context.fill();
      context.lineWidth = 1;
      context.stroke();
      context.fillStyle = arrival;
      context.textAlign = 'left';
      context.textBaseline = 'middle';
      context.fillText(text, x + 6, y + 10);
      context.restore();
    }

    paintRouteArrows(context, points) {
      context.setLineDash([]);
      context.lineJoin = 'round';
      context.beginPath();
      let start = this.project(points[0]);
      for (let index = 1; index < points.length; index++) {
        const end = this.project(points[index]);
        const length = distance(start, end);
        if (length >= 28) {
          const tipX = (start.x + end.x) / 2;
          const tipY = (start.y + end.y) / 2;
          const dx = (end.x - start.x) * 5 / length;
          const dy = (end.y - start.y) * 5 / length;
          context.moveTo(tipX - dx - dy * 0.65, tipY - dy + dx * 0.65);
          context.lineTo(tipX, tipY);
          context.lineTo(tipX - dx + dy * 0.65, tipY - dy - dx * 0.65);
        }
        start = end;
      }
      context.stroke();
    }

    paintFinalContinuation(context, flight) {
      const join = flight.route.at(-1);
      if (flight.approachMode === 'holding' || !flight.approachFinal
        || distance(join, flight.approachFinal) > this.worldSpan * 1e-6) return;
      const threshold = this.airport.runways.flatMap(runway => runway.ends).find(end => end.id === flight.runway);
      if (!threshold) return;

      const final = [join, threshold];
      context.globalAlpha = flight.landingCleared ? 0.67 : 0.42;
      context.setLineDash(flight.landingCleared ? [5, 5] : [2, 5]);
      this.path(context, final);
      context.stroke();
      if (flight.landingCleared) this.paintRouteArrows(context, final);
    }

    paintTaxiPreview(context, flight, { points = [], choices = [], nextPoints = [] }) {
      context.save();
      const end = points.at(-1) || flight;
      context.strokeStyle = this.colors.taxiChoice;
      context.lineJoin = 'round';
      context.lineWidth = 1.5;
      context.globalAlpha = 0.43;
      context.setLineDash([4, 4]);
      for (const choice of choices) {
        this.path(context, [end, ...choice.points]);
        context.stroke();
      }
      if (nextPoints.length) {
        context.lineWidth = 3;
        context.globalAlpha = 1;
        context.setLineDash([]);
        this.path(context, [end, ...nextPoints]);
        context.stroke();
      }

      if (points.length) {
        context.globalAlpha = 1;
        context.strokeStyle = this.colors.taxiPreview;
        context.lineWidth = 2.5;
        context.setLineDash([8, 4]);
        this.path(context, [flight, ...points]);
        context.stroke();

        const checkpoint = this.project(end);
        context.setLineDash([]);
        context.beginPath();
        context.arc(checkpoint.x, checkpoint.y, 5, 0, 2 * Math.PI);
        context.stroke();
      }
      context.restore();
    }

    paintCollisions(context, state, now, reducedMotion) {
      if (this.collisionState !== state) {
        this.collisionState = state;
        this.latestCollisionId = 0;
        this.collisionEffects = [];
      }
      for (const collision of state.collisions || []) {
        if (collision.id <= this.latestCollisionId) continue;
        this.latestCollisionId = collision.id;
        this.collisionEffects.push({ collision, start: now });
      }
      this.collisionEffects = this.collisionEffects.filter(effect => now - effect.start < collisionEffectDuration);
      for (const { collision, start } of this.collisionEffects) {
        this.paintCollision(context, this.project(collision), (now - start) / collisionEffectDuration, reducedMotion);
      }
    }

    paintCollision(context, point, progress, reducedMotion) {
      const { x, y } = point;
      const radius = 12 + 30 * progress;
      if (x < -radius || x > this.width + radius || y < -radius || y > this.height + radius) return;

      context.save();
      context.translate(x, y);
      if (reducedMotion) {
        context.strokeStyle = this.colors.collisionWarning;
        context.lineWidth = 2;
        context.beginPath();
        context.arc(0, 0, 15, 0, Math.PI * 2);
        context.moveTo(-5, -5);
        context.lineTo(5, 5);
        context.moveTo(5, -5);
        context.lineTo(-5, 5);
        context.stroke();
        context.restore();
        return;
      }

      const fade = 1 - progress;
      const glow = context.createRadialGradient(0, 0, 0, 0, 0, radius);
      glow.addColorStop(0, '#fff8cf');
      glow.addColorStop(0.24, '#ffc05c');
      glow.addColorStop(0.58, '#ec5f33');
      glow.addColorStop(1, '#b22f3300');
      context.globalAlpha = fade * fade;
      context.fillStyle = glow;
      context.fillRect(-radius, -radius, radius * 2, radius * 2);

      context.strokeStyle = this.colors.collisionWarning;
      context.globalAlpha = 0.75 * fade;
      context.lineWidth = 1.5;
      context.beginPath();
      context.arc(0, 0, 4 + 34 * Math.sqrt(progress), 0, Math.PI * 2);
      context.stroke();

      context.strokeStyle = '#f58a3c';
      context.lineWidth = 2;
      context.lineCap = 'round';
      context.globalAlpha = fade;
      context.beginPath();
      for (let index = 0; index < 9; index++) {
        const angle = index * 2 * Math.PI / 9;
        const extent = 9 + progress * (20 + (index % 3) * 7);
        const trail = Math.min(extent, 6 * fade);
        const dx = Math.cos(angle);
        const dy = Math.sin(angle);
        context.moveTo(dx * (extent - trail), dy * (extent - trail));
        context.lineTo(dx * extent, dy * extent);
      }
      context.stroke();
      context.restore();
    }

    paintHandoffMarkers(context, flights, now, reducedMotion) {
      const fading = [];
      for (const flight of flights) {
        if (flight.status !== 'handed-off') continue;
        let started = this.handoffFadeStarts.get(flight);
        if (started === undefined || reducedMotion) {
          started = reducedMotion ? now - handoffFadeDuration : now;
          this.handoffFadeStarts.set(flight, started);
        }
        const opacity = 1 - (now - started) / handoffFadeDuration;
        if (opacity > 0) fading.push({ point: this.paintFlight(context, flight, false, false, 0, opacity), opacity });
      }
      return fading;
    }

    paintFlight(context, flight, selected, showRoutes, warning, opacity = 1) {
      const actual = this.project(flight);
      const { left, top, right, bottom } = this.usableArea;
      const padding = Math.min(this.width < 500 ? 27 : 41, (right - left) * 0.25, (bottom - top) * 0.25);
      const rightPadding = actual.y < 116 && right === this.width ? Math.max(padding, 53) : padding;
      const point = {
        x: clamp(actual.x, left + padding, Math.max(left + padding, right - rightPadding)),
        y: clamp(actual.y, top + padding + 11, Math.max(top + padding + 11, bottom - padding - 16))
      };
      const offscreen = distance(actual, point) > 9;
      const emergency = flight.emergency?.status === 'active';
      const disruption = warning || emergency ? null : flightDisruption(flight);
      const color = warning ? this.colors.collisionWarning : emergency ? this.colors.emergency
        : disruption ? this.colors[disruption.color] : this.flightColor(flight);
      const airborne = isAirborne(flight);
      const alpha = (warning ? 0.64 + warning * 0.36 : flight.status === 'at-gate' && !selected ? 0.85 : 1) * opacity;

      context.save();
      if (!offscreen && airborne && showRoutes) {
        const showHeading = !selected || (!this.vectorAim && flight.approachMode !== 'vector');
        this.paintVector(context, flight, actual, color, showHeading);
      }
      context.translate(offscreen ? point.x : actual.x, offscreen ? point.y : actual.y);
      if (warning) {
        context.strokeStyle = color;
        context.lineWidth = 2.5;
        context.globalAlpha = warning * opacity;
        context.beginPath();
        context.arc(0, 0, 16, 0, Math.PI * 2);
        context.stroke();
      } else if (selected) {
        context.strokeStyle = this.colors.arrival;
        context.lineWidth = 1;
        context.globalAlpha = 0.72 * opacity;
        context.setLineDash([3, 3]);
        context.beginPath();
        context.arc(0, 0, 16, 0, Math.PI * 2);
        context.stroke();
        context.setLineDash([]);
      }
      if (emergency) this.paintEmergencyMarker(context, opacity);
      if (disruption) this.paintDisruptionMarker(context, disruption, opacity);
      if (offscreen) {
        context.globalAlpha = 0.35 * opacity;
        context.fillStyle = color;
        context.beginPath();
        context.arc(0, 0, 8, 0, Math.PI * 2);
        context.fill();
        context.rotate(Math.atan2(actual.y - point.y, actual.x - point.x) + Math.PI / 2);
        context.globalAlpha = alpha;
        context.strokeStyle = color;
        context.lineWidth = 1.5;
        context.beginPath();
        context.moveTo(-3, 2);
        context.lineTo(0, -3);
        context.lineTo(3, 2);
        context.stroke();
      } else {
        context.globalAlpha = alpha;
        context.rotate((flight.heading || 0) * radians);
        const size = flight.kind === 'ga' ? 0.81 : 1;
        context.scale(size, size);
        this.paintAircraft(context, color);
      }
      context.restore();

      return { id: flight.id, flight, color, airborne, warning, emergency, disruption, ...(offscreen ? point : actual) };
    }

    paintEmergencyMarker(context, opacity) {
      const x = 13;
      const y = -13;
      context.save();
      context.globalAlpha = opacity;
      context.fillStyle = this.colors.emergency;
      context.strokeStyle = this.colors.aircraftOutline;
      context.lineWidth = 1.5;
      context.beginPath();
      context.moveTo(x, y - 7);
      context.lineTo(x + 7, y);
      context.lineTo(x, y + 7);
      context.lineTo(x - 7, y);
      context.closePath();
      context.fill();
      context.stroke();
      context.fillStyle = this.colors.emergencyBadge;
      context.fillRect(x - 0.9, y - 4, 1.8, 4.7);
      context.fillRect(x - 0.9, y + 2, 1.8, 1.8);
      context.restore();
    }

    paintDisruptionMarker(context, disruption, opacity) {
      const x = 13;
      const y = -13;
      context.save();
      context.globalAlpha = opacity;
      context.fillStyle = this.colors[disruption.color];
      context.strokeStyle = this.colors.aircraftOutline;
      context.lineWidth = 1.5;
      context.beginPath();
      context.roundRect(x - 7, y - 7, 14, 14, 3);
      context.fill();
      context.stroke();
      context.strokeStyle = this.colors[disruption.fill];
      context.lineCap = 'round';
      context.lineJoin = 'round';
      context.beginPath();
      if (disruption === disruptions.rejectedTakeoff) {
        context.moveTo(x - 3.7, y);
        context.lineTo(x + 3.7, y);
      } else {
        context.moveTo(x - 3.7, y + 3.3);
        context.lineTo(x + 3.5, y - 3.5);
        context.moveTo(x - 1.2, y - 3.5);
        context.lineTo(x + 3.5, y - 3.5);
        context.lineTo(x + 3.5, y + 1.2);
      }
      context.stroke();
      context.restore();
    }

    paintVector(context, flight, point, color, showHeading) {
      const trail = this.trails.get(flight.id) || [];
      context.save();
      context.fillStyle = color;
      for (const [index, previous] of trail.entries()) {
        const projected = this.project(previous);
        context.globalAlpha = (index + 1) / (trail.length + 1) * 0.35;
        context.fillRect(projected.x - 0.8, projected.y - 0.8, 1.6, 1.6);
      }
      if (showHeading) {
        const heading = flight.heading || 0;
        const start = extendHeading(point, heading, 13);
        const end = extendHeading(point, heading, clamp((flight.speed || 125) * 0.35, 29, 90));
        context.strokeStyle = color;
        context.globalAlpha = 0.52;
        context.lineWidth = 1;
        context.setLineDash([3, 4]);
        context.beginPath();
        context.moveTo(start.x, start.y);
        context.lineTo(end.x, end.y);
        context.stroke();
      }
      context.restore();
    }

    paintAircraft(context, color) {
      context.fillStyle = color;
      context.beginPath();
      context.moveTo(0, -10);
      context.quadraticCurveTo(1.6, -9, 1.7, -5.6);
      context.lineTo(1.9, -2.4);
      context.lineTo(8.4, 1.1);
      context.lineTo(8.4, 3.1);
      context.lineTo(1.9, 1.8);
      context.lineTo(1.7, 5.5);
      context.lineTo(4.5, 7.3);
      context.lineTo(4.5, 8.8);
      context.lineTo(0, 7.6);
      context.lineTo(-4.5, 8.8);
      context.lineTo(-4.5, 7.3);
      context.lineTo(-1.7, 5.5);
      context.lineTo(-1.9, 1.8);
      context.lineTo(-8.4, 3.1);
      context.lineTo(-8.4, 1.1);
      context.lineTo(-1.9, -2.4);
      context.lineTo(-1.7, -5.6);
      context.quadraticCurveTo(-1.6, -9, 0, -10);
      context.closePath();
      context.strokeStyle = this.colors.aircraftOutline;
      context.lineWidth = 1.5;
      context.lineJoin = 'round';
      context.stroke();
      context.fill();
    }

    labelTarget(context, point, selected = false, opacity = 1) {
      const { flight, color, airborne, warning, emergency, disruption } = point;
      const highlighted = warning || emergency || disruption;
      const hasDetail = airborne || selected || highlighted;
      const flightDetails = airborne ? `${Math.round(flight.altitude || 0).toLocaleString('en-US')} FT  ·  ${Math.round(flight.speed || 0)} KT` : flight.type;
      const details = warning ? 'COLLISION ALERT' : emergency ? 'EMERGENCY' : disruption?.label || flightDetails;
      const scale = this.labelScales.aircraft;
      const callFont = `600 ${11 * scale}px ${MONO}`;
      const detailFont = `500 ${10 * scale}px ${MONO}`;
      const padding = 13 * scale;
      const { left, top, right, bottom } = this.usableArea;
      const maxWidth = right - left - 6;
      const maxHeight = bottom - top - 6;
      if (maxWidth <= padding || maxHeight < 19 * scale) return;
      context.save();
      context.font = callFont;
      const callWidth = context.measureText(flight.callsign).width;
      context.font = detailFont;
      const detailWidth = hasDetail && details ? context.measureText(details).width : 0;
      const showDetail = detailWidth > 0 && detailWidth + padding <= maxWidth && 33 * scale <= maxHeight;
      const width = Math.min(Math.max(callWidth, showDetail ? detailWidth : 0) + padding, maxWidth);
      const height = (showDetail ? 33 : 19) * scale;
      const positions = [
        { x: point.x + 15, y: point.y - height - 5, above: true, right: true },
        { x: point.x - width - 15, y: point.y - height - 5, above: true, right: false },
        { x: point.x + 15, y: point.y + 6, above: false, right: true },
        { x: point.x - width - 15, y: point.y + 6, above: false, right: false },
        { x: point.x + 15, y: point.y - height * 2 - 9, above: true, right: true },
        { x: point.x - width - 15, y: point.y - height * 2 - 9, above: true, right: false },
        { x: point.x + 15, y: point.y + height + 10, above: false, right: true },
        { x: point.x - width - 15, y: point.y + height + 10, above: false, right: false }
      ];
      const within = positions.filter(position => position.x >= left + 3 && position.x + width <= right - 3 &&
        position.y >= top + 3 && position.y + height <= bottom - 3);
      const labels = this.targets.filter(target => target.label).map(target => target.label);
      let fallback;
      const available = within.find(position => {
        const { x, y } = position;
        const bounds = { left: x, top: y, right: x + width, bottom: y + height };
        if (labels.some(label => overlaps(bounds, label, 3))) return false;
        fallback ??= position;
        return !this.surfaceLabels.some(label => overlaps(bounds, label, 3));
      }) || fallback;
      if (!available && !selected) {
        context.restore();
        return;
      }
      const position = available || within[0] || positions[0];
      const x = clamp(position.x, left + 3, Math.max(left + 3, right - width - 3));
      const y = clamp(position.y, top + 3, Math.max(top + 3, bottom - height - 3));
      const leaderX = position.right ? x : x + width;
      const leaderY = position.above ? y + height - 3 : y + 3;
      context.strokeStyle = color;
      context.globalAlpha = (selected ? 0.68 : 0.34) * opacity;
      context.lineWidth = 1;
      context.beginPath();
      context.moveTo(point.x + (position.right ? 5 : -5), point.y + (position.above ? -5 : 5));
      context.lineTo(leaderX, leaderY);
      context.stroke();
      context.globalAlpha = opacity;
      context.fillStyle = warning ? this.colors.collisionBadge : emergency ? this.colors.emergencyBadge
        : disruption ? this.colors[disruption.fill] : selected ? this.colors.selectedBadge : this.colors.badge;
      context.strokeStyle = highlighted ? color : selected ? this.colors.arrival : this.colors.badgeEdge;
      context.beginPath();
      context.roundRect(x, y, width, height, 4 * scale);
      context.fill();
      context.stroke();
      context.fillStyle = color;
      context.font = callFont;
      context.textAlign = 'left';
      context.textBaseline = 'alphabetic';
      context.fillText(flight.callsign, x + 6 * scale, y + 13 * scale, width - padding);
      if (showDetail) {
        context.fillStyle = highlighted ? color : this.colors.ground;
        context.font = detailFont;
        context.fillText(details, x + 6 * scale, y + 26 * scale);
      }
      context.restore();
      point.label = { left: x, top: y, right: x + width, bottom: y + height };
    }
  }

  global.AirstryMap = AirstryMap;
  if (typeof module !== 'undefined') module.exports = AirstryMap;
})(typeof window === 'undefined' ? globalThis : window);
