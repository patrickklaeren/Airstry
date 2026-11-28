(() => {
  "use strict";

  const airports = window.AirstryAirports;
  const labelTypes = ["taxiway", "runway", "aircraft", "gate", "place"];
  const byId = id => document.getElementById(id);
  const controls = Object.fromEntries([
    "main-menu", "menu-map", "menu-panel", "new-game", "resume-game", "menu-button", "session-nav", "session-controls", "tower",
    "theme-toggle", "menu-theme-toggle", "airport-info", "settings-toggle", "tower-settings",
    "airport-code", "airport-title", "airport-location", "menu-setup", "setup-content", "setup-cancel", "setup-title", "start-game",
    "airport-search", "airport-results", "airport-results-label", "airport-change-note", "help-button", "tower-help-button",
    "about-button", "about-dialog", "setup-airports", "setup-config", "setup-next", "setup-back", "setup-airport-name",
    "setup-weather-condition", "setup-weather-wind", "setup-weather-visibility", "setup-weather-temperature",
    "setup-arrival-runway", "setup-departure-runway", "setup-arrival-active", "setup-departure-active",
    "setup-runway-advanced", "setup-runway-wind", "setup-use-wind", "setup-difficulty",
    "setup-collision-mode", "setup-collision-mode-note", "setup-incident-rate", "setup-radio-speech", "setup-radio-speech-note",
    "setup-airport-preview", "setup-street-preview", "setup-preview-status", "setup-preview-attribution", "setup-map-display",
    "setup-preview-title", "setup-preview-code", "setup-weather-preview",
    "help-dialog", "pause-button", "pause-label", "pause-icon", "speed-buttons", "clock",
    "clock-zone", "difficulty-slider", "difficulty-value", "airport-map", "radar-paused",
    "openmap-background", "geography-layer", "map-status", "map-attribution", "fullscreen-toggle", "traffic-panel",
    "zoom-in", "zoom-out", "reset-map", "active-count", "traffic-filters",
    "flight-list", "clearance-callsign", "clearance-description", "clearance-actions", "taxi-route-picker", "taxi-route-title",
    "approach-options", "approach-choices", "approach-speed", "approach-speed-value", "approach-vector", "approach-vector-hint",
    "progressive-taxi", "taxi-destination", "progressive-taxi-clear", "taxi-route-builder", "taxi-route-actions",
    "taxi-route-summary", "taxi-routes", "taxi-undo", "handled-count", "collision-count", "collision-mode", "collision-mode-note",
    "tower-rating", "rating-value", "incursion-count", "incident-rate", "emergency-alert", "emergency-alert-text",
    "flight-incident", "flight-incident-title", "flight-incident-note",
    "departure-alert", "departure-alert-text", "go-around-alert", "go-around-alert-text",
    "collision-alert", "collision-alert-text", "game-over-dialog", "game-over-message", "game-over-airport",
    "game-over-handled", "game-over-time", "game-over-incursions", "game-over-rating", "game-over-menu", "game-over-new",
    "session-time", "weather-icon", "weather-condition", "weather-temperature", "weather-wind",
    "weather-visibility", "arrival-runway", "departure-runway", "runway-wind", "use-wind", "radio-log",
    "radio-speech", "radio-speech-note", "radio-voice-mode", "radio-voice-mode-note",
    "radio-effects",
    "radio-kokoro-download", "radio-kokoro-remove", "radio-kokoro-status", "radio-kokoro-progress",
    "weather-settings", "setup-weather-settings", "weather-dialog", "weather-page-source", "weather-page-condition",
    "weather-wind-rose", "weather-apply", "weather-randomize", "weather-effects", "weather-panel-mode", "setup-weather-mode",
    "edit-wind-direction", "edit-wind-speed", "edit-rain-strength", "edit-snow-strength", "edit-visibility", "edit-temperature",
    "edit-wind-direction-value", "edit-wind-speed-value", "edit-rain-strength-value", "edit-snow-strength-value",
    "edit-visibility-value", "edit-temperature-value", "edit-rain", "edit-snow", "edit-mist",
    ...labelTypes.flatMap(type => [`label-size-${type}`, `label-size-${type}-value`])
  ].map(id => [id, byId(id)]));

  const flightStatuses = {
    "at-gate": "At stand",
    "pushing-back": "Pushing back",
    "ready-to-taxi": "Ready to taxi",
    "taxiing-to-point": "Taxiing",
    "at-taxi-point": "At taxi point",
    "taxiing-out": "Taxiing out",
    "taxi-held": "Taxi held",
    "holding-short": "Holding short",
    "returning-to-hold": "Returning to hold",
    "taking-off": "Taking off",
    "rejecting-takeoff": "Braking on runway",
    "takeoff-rejected": "Takeoff rejected",
    "vacating-runway": "Vacating runway",
    "climbing": "Climbing",
    "handoff-ready": "Handoff ready",
    "approaching": "Approach",
    "landing": "Landing",
    "going-around": "Going around",
    "runway-exit": "Runway vacated",
    "taxiing-in": "Taxiing in",
    "parked": "Parked",
    "handed-off": "Handed off"
  };
  const completeStatuses = new Set(["parked", "handed-off"]);
  const departureStatuses = new Set(["taking-off", "climbing", "handoff-ready", "handed-off"]);
  const approachStatuses = new Set(["approaching", "landing", "going-around"]);
  const rejectedTakeoffStatuses = new Set(["rejecting-takeoff", "takeoff-rejected", "vacating-runway"]);
  const goAroundNoticeSeconds = 28;
  const approachLabels = { inbound: "Inbound", vector: "Flying heading", direct: "Direct", downwind: "Downwind", base: "Base", holding: "Holding pattern" };
  const approachShortcuts = {
    "1": ["direct-land"], "2": ["approach", "base"], "3": ["approach", "downwind"],
    "4": ["approach", "holding"], f: ["go-around"]
  };
  const approachControlActions = new Set(["approach", "approach-speed", "vector"]);
  const nextClearances = {
    "at-gate": "pushback", "taxi-held": "resume-taxi", "holding-short": "takeoff",
    approaching: "land", "going-around": "land", "runway-exit": "taxi-in", "handoff-ready": "handoff",
    "takeoff-rejected": "vacate-runway"
  };
  const cameraDirections = new Set(["w", "a", "s", "d"]);
  const cameraKeys = new Set();
  const cameraSpeed = 420;
  const weatherFields = {
    "edit-wind-direction": "direction",
    "edit-wind-speed": "speed",
    "edit-visibility": "visibility",
    "edit-temperature": "temperature"
  };
  const precipitationDefaults = { rain: 35, snow: 30 };
  const flightStrips = new Map();
  const taxiDrafts = new Map();
  const flightEmpty = makeElement("p", "flight-empty");
  const spaceKey = makeElement("kbd", "keycap", "Space");
  spaceKey.setAttribute("aria-hidden", "true");
  const overlayOptions = { basemap: "diagram", theme: "light", labelScales: {} };
  const themeStorageKey = "airstry-theme";
  const labelSizesStorageKey = "airstry-label-sizes";
  const collisionModeStorageKey = "airstry-collision-mode";
  const incidentRateStorageKey = "airstry-incident-rate";
  const incidentRates = new Set(["low", "medium", "high"]);
  const radioSpeechStorageKey = "airstry-radio-speech";
  const radioVoiceModeStorageKey = "airstry-radio-voice-mode";
  const radioEffectsStorageKey = "airstry-radio-effects";
  const runwayRoles = ["arrival", "departure"];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const localNumbers = new Intl.NumberFormat("en", { maximumFractionDigits: 1 });
  const callsignList = new Intl.ListFormat("en");
  let simulation;
  let selectedFlightId;
  let vectorFlightId;
  let lastApproachSpeed;
  let filter = "all";
  let startingTime;
  let clockFormat;
  let lastRadioMessage;
  let lastWeather;
  let lastRunways;
  let lastClearance = "";
  let lastTaxiRoute = "";
  let taxiPlan;
  let highlightedTaxiChoice;
  let progressiveDestinations = new Map();
  let progressiveFlightId;
  let lastProgressiveOptions = "";
  let hoveredTaxiDestination;
  let gameOverRevealAt;
  let pendingAirportCode;
  let setupForecast;
  let setupDemo;
  let setupRunwayOverrides = {};
  let setupPreviewFrame;
  let weatherEdit;
  let lastFrame = 0;
  let lastHud = 0;
  let preferredRadioVoiceMode = "device";
  let kokoroRemoved = false;

  const map = new window.AirstryMap(controls["airport-map"], {
    onSelect: selectFlight, getInsets: mapInsets,
    onLandingClearance: issueLandingClearance,
    onTaxiDestination: issueProgressiveTaxi, onTaxiDestinationHover: previewProgressiveTaxi,
    onVector: issueVector, onVectorCancel: finishVectorDrawing
  });
  const menuMap = new window.AirstryMap(controls["menu-map"], { getInsets: menuInsets });
  const menuDemo = new window.AirstryMenuDemo(airports.defaultAirport);
  const basemap = new window.AirstryBasemap(controls["openmap-background"],
    (status, layer) => renderBasemapStatus(status, layer, "map-status", "map-attribution"));
  const setupMap = new window.AirstryMap(controls["setup-airport-preview"]);
  const setupBasemap = new window.AirstryBasemap(controls["setup-street-preview"],
    (status, layer) => renderBasemapStatus(status, layer, "setup-preview-status", "setup-preview-attribution"),
    scheduleSetupPreview);
  const setupWeatherEffects = new window.AirstryWeatherEffects(controls["setup-weather-preview"]);
  const weatherEffects = new window.AirstryWeatherEffects(controls["weather-effects"]);
  const kokoro = new window.AirstryKokoro({ onChange: () => queueMicrotask(renderKokoroDownload) });
  const radioSpeech = new window.AirstryRadioSpeech(kokoro);
  const masthead = document.querySelector(".masthead");

  function mapInsets(width, height) {
    const traffic = controls["traffic-panel"];
    const top = Math.ceil(masthead.getBoundingClientRect().bottom + 26);
    if (width <= 760) {
      const trafficRoom = height - traffic.offsetTop + 8;
      return { top: Math.min(top, height * 0.38), right: 12, bottom: trafficRoom, left: 12 };
    }
    return { top, right: traffic.offsetWidth + 30, bottom: 62, left: 50 };
  }

  function menuInsets(width, height) {
    const panel = controls["menu-panel"];
    if (width <= 760) {
      return { top: 20, right: 12, bottom: Math.min(panel.offsetHeight + 40, height * 0.54), left: 12 };
    }
    return { top: 40, right: 26, bottom: 34, left: panel.getBoundingClientRect().right + 24 };
  }

  function renderMenuMap(delta = 0) {
    if (controls["main-menu"].hidden) return;
    if (!controls["menu-setup"].hidden) {
      renderSetupPreview(delta);
      return;
    }
    menuMap.render(menuDemo.step(delta), undefined, {
      showRoutes: false, theme: overlayOptions.theme, labelScales: overlayOptions.labelScales,
      reducedMotion: reducedMotion.matches
    });
  }

  function savedTheme() {
    try {
      return localStorage.getItem(themeStorageKey) === "dark" ? "dark" : "light";
    } catch {
      return "light";
    }
  }

  function applyTheme(theme) {
    overlayOptions.theme = theme;
    document.documentElement.dataset.theme = theme;
    const nextMode = theme === "dark" ? "Light mode" : "Dark mode";
    const action = `Switch to ${nextMode.toLowerCase()}`;
    for (const id of ["theme-toggle", "menu-theme-toggle"]) {
      const button = controls[id];
      button.querySelector("span").textContent = nextMode;
      button.querySelector("use").setAttribute("href", theme === "dark" ? "#i-sun" : "#i-moon");
      button.title = action;
      button.setAttribute("aria-label", action);
    }
  }

  function toggleTheme() {
    const theme = overlayOptions.theme === "dark" ? "light" : "dark";
    applyTheme(theme);
    try {
      localStorage.setItem(themeStorageKey, theme);
    } catch {
      // The theme still applies when the browser disables storage.
    }
    renderMenuMap();
  }

  function setLabelSize(type, size) {
    const id = `label-size-${type}`;
    const slider = controls[id];
    slider.value = Number.isFinite(size) ? size : slider.defaultValue;
    const percent = Number(slider.value);
    overlayOptions.labelScales[type] = percent / 100;
    slider.setAttribute("aria-valuetext", `${percent} percent`);
    setText(`${id}-value`, `${percent}%`);
  }

  function restoreLabelSizes() {
    let saved;
    try {
      saved = JSON.parse(localStorage.getItem(labelSizesStorageKey));
    } catch {
      // The sliders have defaults when storage is unavailable or unreadable.
    }
    for (const type of labelTypes) setLabelSize(type, saved?.[type]);
  }

  function saveLabelSizes() {
    const sizes = Object.fromEntries(labelTypes.map(type => [type, Number(controls[`label-size-${type}`].value)]));
    try {
      localStorage.setItem(labelSizesStorageKey, JSON.stringify(sizes));
    } catch {
      // The selected sizes still apply for the current session.
    }
  }

  function makeElement(tag, className, value = "") {
    const element = document.createElement(tag);
    if (className) element.className = className;
    element.textContent = value;
    return element;
  }

  function attributionLink(text, href) {
    const link = makeElement("a", "", text);
    link.href = href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    return link;
  }

  function renderBasemapStatus(status, layer, statusId, attributionId) {
    const statusText = status === "loading" ? "Loading street map…"
      : status === "unavailable" ? "Street map unavailable. Showing the airport diagram." : "";
    setText(statusId, statusText);
    controls[statusId].hidden = !statusText;

    const credits = controls[attributionId];
    credits.hidden = status !== "ready" && status !== "partial";
    if (credits.hidden || credits.dataset.layer === layer) return;
    credits.dataset.layer = layer;
    const osm = attributionLink("OpenStreetMap contributors", "https://www.openstreetmap.org/copyright");
    credits.replaceChildren(
      attributionLink("OpenFreeMap", "https://openfreemap.org/"), " · ",
      attributionLink("© OpenMapTiles", "https://openmaptiles.org/"), " · Data from ", osm
    );
  }

  function renderMapLayers(renderer, background, state, selection, options) {
    options.frameTime = performance.now();
    renderer.render(state, selection, options);
    const layer = background.render(state.airport, renderer.getView(), options) ? background.layer : "diagram";
    if (layer !== options.basemap) {
      options.basemap = layer;
      renderer.render(state, selection, options);
    }
  }

  function setMapDisplay(layer) {
    controls["geography-layer"].value = layer;
    basemap.setLayer(layer);
  }

  function renderGameMap(state, delta = 0, suspended = false) {
    overlayOptions.reducedMotion = reducedMotion.matches;
    overlayOptions.snowCover = weatherEffects.render(state, delta, {
      reducedMotion: overlayOptions.reducedMotion, theme: overlayOptions.theme, suspended
    });
    renderMapLayers(map, basemap, state, selectedFlightId, overlayOptions);
  }

  function scheduleSetupPreview() {
    if (setupPreviewFrame !== undefined) return;
    setupPreviewFrame = requestAnimationFrame(() => {
      setupPreviewFrame = undefined;
      renderSetupPreview();
    });
  }

  function renderSetupPreview(delta = 0) {
    if (controls["main-menu"].hidden || controls["menu-setup"].hidden) return;
    const state = (setupDemo ?? menuDemo).step(delta);
    const theme = overlayOptions.theme;
    const snowCover = setupWeatherEffects.render(state, delta, { theme, reducedMotion: reducedMotion.matches });
    renderMapLayers(setupMap, setupBasemap, state, undefined, {
      basemap: setupBasemap.visible ? setupBasemap.layer : "diagram", theme, snowCover,
      labelScales: overlayOptions.labelScales, showRoutes: false, reducedMotion: reducedMotion.matches
    });
  }

  function makeIcon(name) {
    const svgNamespace = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNamespace, "svg");
    const use = document.createElementNS(svgNamespace, "use");
    svg.setAttribute("class", "icon");
    svg.setAttribute("aria-hidden", "true");
    use.setAttribute("href", `#i-${name}`);
    svg.append(use);
    return svg;
  }

  function setText(id, value) {
    const target = controls[id];
    const text = String(value);
    if (target.textContent !== text) target.textContent = text;
  }

  function airportLocation(airport) {
    return [airport.city, airport.country].filter(Boolean).join(", ");
  }

  function twoDigits(value) {
    return String(value).padStart(2, "0");
  }

  function formatElapsed(seconds) {
    const whole = Math.max(0, Math.floor(seconds));
    return `${twoDigits(Math.floor(whole / 60))}:${twoDigits(whole % 60)}`;
  }

  function localClock(timezone) {
    const options = { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZoneName: "short" };
    try {
      return new Intl.DateTimeFormat("en-US", { ...options, timeZone: timezone || "UTC" });
    } catch (error) {
      if (!(error instanceof RangeError)) throw error;
      return new Intl.DateTimeFormat("en-US", { ...options, timeZone: "UTC" });
    }
  }

  function runwayOptions(airport) {
    return airport.runways.flatMap(runway => runway.ends.map(end => {
      const option = makeElement("option", "", end.id);
      option.value = end.id;
      option.title = `${end.id} · ${localNumbers.format(runway.length)} ft`;
      return option;
    }));
  }

  function startAirport(airport, options, { spokenRadio, mapDisplay }) {
    simulation = new window.AirstrySimulation(airport, options);
    const state = simulation.getState();
    saveCollisionMode(state.collisionMode);
    saveIncidentRate(state.incidentRate);
    controls["radio-speech"].checked = spokenRadio;
    renderKokoroDownload();
    saveRadioSpeech();
    setMapDisplay(mapDisplay);
    startingTime = Date.now();
    clockFormat = localClock(airport.timezone);
    filter = "all";
    selectedFlightId = state.flights[0]?.id;
    lastClearance = "";
    lastWeather = undefined;
    lastRunways = undefined;
    lastRadioMessage = undefined;
    lastTaxiRoute = "";
    taxiPlan = undefined;
    highlightedTaxiChoice = undefined;
    progressiveFlightId = undefined;
    hoveredTaxiDestination = undefined;
    controls["taxi-route-builder"].open = false;
    gameOverRevealAt = undefined;
    flightStrips.clear();
    taxiDrafts.clear();
    controls["flight-list"].replaceChildren();
    controls["traffic-panel"].open = window.innerWidth > 760;
    setText("airport-title", airport.name);
    controls["airport-title"].title = airport.name;
    const location = airportLocation(airport);
    setText("airport-location", location);
    controls["airport-location"].title = location;
    setText("airport-code", airport.icao);

    for (const id of ["arrival-runway", "departure-runway"]) {
      controls[id].replaceChildren(...runwayOptions(airport));
    }

    map.setAirport(airport);
    map.resetView();
    showTower();
  }

  function showTower() {
    const state = simulation.getState();
    radioSpeech.reset(state.log);
    radioSpeech.unlockAudio();
    if (state.weather.preset === "chaos") weatherEffects.unlockAudio();
    controls["main-menu"].hidden = true;
    controls.tower.hidden = false;
    controls["session-nav"].hidden = false;
    controls["session-controls"].hidden = false;
    controls["airport-info"].hidden = false;
    document.title = `Airstry · ${state.airport.icao} Tower`;
    renderHud(state);
    renderGameMap(state);
    controls["airport-title"].focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  function showMenu() {
    cameraKeys.clear();
    map.cancelVector();
    weatherEffects.silenceThunder();
    const state = simulation.getState();
    radioSpeech.reset(state.log);
    dismissTowerSettings();
    controls.tower.hidden = true;
    controls["session-nav"].hidden = true;
    controls["session-controls"].hidden = true;
    controls["airport-info"].hidden = true;
    controls["main-menu"].hidden = false;
    controls["resume-game"].hidden = state.gameOver;
    document.title = "Airstry";
    renderMenuMap();
    controls[controls["resume-game"].hidden ? "new-game" : "resume-game"].focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  function renderTransport(state) {
    controls["pause-button"].disabled = state.gameOver;
    controls["pause-button"].hidden = state.gameOver;
    controls["settings-toggle"].disabled = state.gameOver;
    controls["pause-button"].setAttribute("aria-pressed", state.paused);
    controls["pause-button"].setAttribute("aria-label", state.paused ? "Resume simulation" : "Pause simulation");
    controls["pause-icon"].setAttribute("href", state.paused ? "#i-play" : "#i-pause");
    controls["radar-paused"].hidden = state.gameOver || (!state.paused && !isTowerSuspended());
    setText("pause-label", state.paused ? "Resume" : "Pause");

    for (const button of controls["speed-buttons"].children) {
      button.setAttribute("aria-pressed", Number(button.dataset.speed) === state.speed);
    }

    const parts = Object.fromEntries(clockFormat.formatToParts(startingTime + state.elapsed * 1000)
      .map(part => [part.type, part.value]));
    setText("clock", `${parts.hour}:${parts.minute}`);
    setText("clock-zone", parts.timeZoneName || "LOCAL");
    setText("session-time", formatElapsed(state.elapsed));
    setText("handled-count", state.stats.handled);
    setText("collision-count", state.stats.collisions);
    setText("incursion-count", state.stats.incursions);
    setText("rating-value", state.stats.rating);
    const rating = String(state.stats.rating);
    const stars = controls["tower-rating"];
    if (stars.style.getPropertyValue("--rating") !== rating) {
      stars.style.setProperty("--rating", rating);
      stars.setAttribute("aria-label", `Tower rating ${rating} out of 5 stars`);
    }
    const difficulty = `${state.difficulty}%`;
    const slider = controls["difficulty-slider"];
    if (Number(slider.value) !== state.difficulty) slider.value = state.difficulty;
    const difficultyLabel = state.difficulty === 0 ? "Calm" : state.difficulty === 100 ? "Chaos" : difficulty;
    if (slider.getAttribute("aria-valuetext") !== difficultyLabel) slider.setAttribute("aria-valuetext", difficultyLabel);
    setText("difficulty-value", difficulty);
    for (const button of controls["collision-mode"].children) {
      button.setAttribute("aria-pressed", button.dataset.mode === state.collisionMode);
    }
    setText("collision-mode-note", collisionModeDescription(state.collisionMode));
    for (const button of controls["incident-rate"].children) {
      button.setAttribute("aria-pressed", button.dataset.incidentRate === state.incidentRate);
    }
  }

  function collisionModeDescription(mode) {
    return mode === "passive" ? "Keep playing after every collision." : "A collision ends the session.";
  }

  function savedCollisionMode() {
    try {
      return localStorage.getItem(collisionModeStorageKey) === "passive" ? "passive" : "realistic";
    } catch {
      return "realistic";
    }
  }

  function saveCollisionMode(mode) {
    try {
      localStorage.setItem(collisionModeStorageKey, mode);
    } catch {
      // The selected mode still applies for the current session.
    }
  }

  function setCollisionMode(mode) {
    simulation.setCollisionMode(mode);
    saveCollisionMode(mode);
    renderTransport(simulation.getState());
  }

  function savedIncidentRate() {
    try {
      const rate = localStorage.getItem(incidentRateStorageKey);
      if (incidentRates.has(rate)) return rate;
    } catch {
      // The default applies when browser storage is unavailable.
    }
    return "low";
  }

  function saveIncidentRate(rate) {
    try {
      localStorage.setItem(incidentRateStorageKey, rate);
    } catch {
      // The selected rate still applies for the current session.
    }
  }

  function weatherWind(weather) {
    return `${windDirection(weather.direction)} ${weather.speed}${weather.gust ? `G${weather.gust}` : ""} kt`;
  }

  function windDirection(direction) {
    return `${String(direction).padStart(3, "0")}°`;
  }

  function weatherVisibility(visibility) {
    return `${localNumbers.format(visibility)} mi`;
  }

  function weatherSource(mode) {
    return mode === "manual" ? "Manual" : "Random";
  }

  function weatherIcon(weather) {
    if (weather.snow) return "snow";
    if (weather.rain) return "rain";
    if (weather.mist) return "fog";
    return weather.condition === "Clear" ? "sun" : "cloud";
  }

  function headwindSummary(headwind) {
    return `${Math.abs(headwind)} kt ${headwind < 0 ? "tailwind" : "headwind"}`;
  }

  function windSummary(headwind, crosswind) {
    return `${headwindSummary(headwind)} · ${crosswind} kt crosswind`;
  }

  function renderWeather(state) {
    const { weather, activeRunways } = state;
    if (weather === lastWeather && activeRunways === lastRunways) return;
    lastWeather = weather;
    lastRunways = activeRunways;
    setText("weather-condition", weather.condition);
    setText("weather-panel-mode", weatherSource(state.weatherMode));
    setText("weather-temperature", `${weather.temperature} °C`);
    setText("weather-wind", weatherWind(weather));
    setText("weather-visibility", weatherVisibility(weather.visibility));
    controls["weather-icon"].setAttribute("href", `#i-${weatherIcon(weather)}`);
    controls["arrival-runway"].value = activeRunways.arrival;
    controls["departure-runway"].value = activeRunways.departure;

    const winds = [...new Set([activeRunways.arrival, activeRunways.departure])].map(id => simulation.windFor(id));
    const recommended = simulation.suggestedRunways();
    const headwind = Math.min(...winds.map(wind => wind.headwind));
    const crosswind = Math.max(...winds.map(wind => wind.crosswind));
    const warning = headwind < 0 || crosswind > 19;
    const matchesRecommendation = activeRunways.arrival === recommended.arrival && activeRunways.departure === recommended.departure;
    const summary = windSummary(headwind, crosswind);
    setText("runway-wind", warning || matchesRecommendation
      ? summary
      : `Wind favors ${recommended.arrival} arrivals · ${recommended.departure} departures`);
    controls["runway-wind"].title = `Highest crosswind and lowest headwind across active runways. ${summary}.`;
    controls["runway-wind"].classList.toggle("is-warning", warning);
  }

  function flightTone(flight) {
    if (flight.emergency) return "emergency";
    if (flight.missedApproachReason) return "missed";
    if (hasRejectedTakeoff(flight)) return "rejected";
    if (["holding-short", "runway-exit", "taxi-held", "at-taxi-point"].includes(flight.status)) return "hold";
    if (flight.status === "approaching" && flight.approachMode === "holding") return "hold";
    if (approachStatuses.has(flight.status)) return "arrival";
    if (flight.takeoffCleared || departureStatuses.has(flight.status)) return "departure";
    return "ground";
  }

  function hasRejectedTakeoff(flight) {
    return rejectedTakeoffStatuses.has(flight?.status) || flight?.taxiHeldFrom === "vacating-runway";
  }

  function flightStatusText(flight) {
    if (flight.emergency?.status === "expired") return "Emergency overdue";
    if (flight.emergency) return "Emergency";
    if (flight.missedApproachReason) return "Missed approach";
    if (flight.status === "approaching") {
      return flight.landingCleared ? "Cleared to land" : approachLabels[flight.approachMode] || flightStatuses.approaching;
    }
    if (flight.status === "taxiing-out" && flight.takeoffCleared) return "Takeoff cleared";
    return flightStatuses[flight.status] || flight.status;
  }

  function flightDetail(flight) {
    if (flight.altitude > 0) return `${localNumbers.format(Math.round(flight.altitude / 50) * 50)} ft`;
    const atOrInboundToStand = ["at-gate", "pushing-back", "taxiing-in", "parked"].includes(flight.status)
      || flight.taxiHeldFrom === "taxiing-in";
    if (flight.gate && atOrInboundToStand) return `Stand ${flight.gate}`;
    if (flight.taxiway && (flight.status === "taxiing-to-point" || flight.status === "at-taxi-point"
      || flight.taxiHeldFrom === "taxiing-to-point")) return `Taxiway ${flight.taxiway}`;
    if (flight.runway) return `RWY ${flight.runway}`;
    return "Surface";
  }

  function makeFlightStrip(flight) {
    const button = makeElement("button", "flight-strip");
    button.type = "button";
    button.dataset.flightId = flight.id;
    const spokenCallsign = radioCallsign(flight);
    if (spokenCallsign !== flight.callsign) button.title = spokenCallsign;

    const top = makeElement("span", "flight-strip-top");
    const identity = makeElement("span", "flight-identity");
    identity.append(makeElement("strong", "flight-callsign", flight.callsign), makeElement("span", "flight-model", flight.type));
    const status = makeElement("span", "flight-status");
    top.append(identity, status);

    const bottom = makeElement("span", "flight-strip-bottom");
    const direction = makeElement("span", "flight-direction");
    const isArrival = flight.direction === "arrival";
    const category = flight.kind === "ga" ? "GA" : "Commercial";
    direction.append(makeIcon(isArrival ? "land" : "takeoff"), `${isArrival ? "Arrival" : "Departure"} · ${category}`);
    const detail = makeElement("span", "flight-meta");
    const deadline = makeElement("span", "flight-emergency-time");
    deadline.hidden = true;
    bottom.append(direction, detail);
    button.append(top, bottom, deadline);
    button.addEventListener("click", () => selectFlight(flight.id));
    return { button, status, detail, deadline };
  }

  function emergencyPriority(flight) {
    if (flight.emergency?.status === "active") return 0;
    return flight.emergency ? 1 : 2;
  }

  function prioritizedTraffic(flights) {
    return [...flights].sort((first, second) => emergencyPriority(first) - emergencyPriority(second)
      || (first.emergency?.deadline ?? 0) - (second.emergency?.deadline ?? 0));
  }

  function emergencyTime(flight, elapsed) {
    return formatElapsed(Math.ceil(flight.emergency.deadline - elapsed));
  }

  function renderFlights(state) {
    const active = state.flights.filter(flight => !completeStatuses.has(flight.status));
    const filtered = prioritizedTraffic(state.flights.filter(flight => filter === "all" || flight.direction === filter));
    if (!filtered.some(flight => flight.id === selectedFlightId)) {
      const next = filtered.find(flight => !completeStatuses.has(flight.status));
      selectedFlightId = next?.id;
      if (next) map.focusFlight(next);
    }
    setText("active-count", `${active.length} active`);
    for (const button of controls["traffic-filters"].children) {
      button.setAttribute("aria-pressed", button.dataset.filter === filter);
    }

    const liveIds = new Set(state.flights.map(flight => flight.id));
    for (const [id, strip] of flightStrips) {
      if (!liveIds.has(id)) {
        strip.button.remove();
        flightStrips.delete(id);
        taxiDrafts.delete(id);
      }
    }

    const list = controls["flight-list"];
    if (!filtered.length) {
      const message = filter === "all" ? "Waiting for aircraft to call in." : `No active ${filter}s.`;
      if (flightEmpty.textContent !== message) flightEmpty.textContent = message;
      if (list.firstElementChild !== flightEmpty) list.replaceChildren(flightEmpty);
      return;
    }

    const visibleIds = new Set(filtered.map(flight => String(flight.id)));
    for (const card of [...list.children]) {
      if (!visibleIds.has(card.dataset.flightId)) card.remove();
    }

    let current = list.firstElementChild;
    for (const flight of filtered) {
      if (!flightStrips.has(flight.id)) flightStrips.set(flight.id, makeFlightStrip(flight));
      const { button, status, detail, deadline } = flightStrips.get(flight.id);
      const atRisk = state.collisionWarnings.includes(flight.id);
      const statusText = atRisk ? "Collision risk" : flightStatusText(flight);
      const detailText = flightDetail(flight);
      if (status.textContent !== statusText) status.textContent = statusText;
      if (detail.textContent !== detailText) detail.textContent = detailText;
      deadline.hidden = flight.emergency?.status !== "active";
      if (!deadline.hidden) {
        const remaining = `${emergencyTime(flight, state.elapsed)} to land`;
        if (deadline.textContent !== remaining) deadline.textContent = remaining;
      }
      button.dataset.tone = atRisk ? "collision" : flightTone(flight);
      button.setAttribute("aria-pressed", flight.id === selectedFlightId);
      if (current !== button) list.insertBefore(button, current);
      current = button.nextElementSibling;
    }
  }

  function clearanceDescription(flight, state) {
    const runway = flight.runway || state.activeRunways.departure;
    const airportRunway = state.activeRunways.departure;
    if (flight.status === "approaching") {
      if (flight.approachMode === "holding") return "Holding pattern assigned. Choose another approach to leave the pattern.";
      if (flight.landingCleared) return `Cleared to land on runway ${runway}. The aircraft will follow its assigned approach.`;
      if (flight.approachMode === "inbound") return `Inbound for runway ${runway}. Maintaining heading until instructed.`;
      if (flight.approachMode === "vector") return `Awaiting approach clearance for runway ${runway}.`;
      return `Inbound for runway ${runway}. Click its radar label to clear the aircraft to land.`;
    }
    const descriptions = {
      "at-gate": `At stand ${flight.gate}. Ready for pushback clearance.`,
      "pushing-back": `Pushing back from stand ${flight.gate}.`,
      "ready-to-taxi": flight.rejectedTakeoffReason
        ? "Clear of the runway. Choose a taxi route or return the aircraft to a stand."
        : "Click a highlighted taxiway or runway label to issue taxi clearance.",
      "taxiing-to-point": `Taxiing to taxiway ${flight.taxiway}. The aircraft will hold there.`,
      "at-taxi-point": `Holding at taxiway ${flight.taxiway}. Choose the next taxiway or runway.`,
      "taxiing-out": flight.takeoffCleared
        ? `Takeoff cleared for runway ${runway}. The aircraft will depart when it reaches the runway.`
        : `Taxiing to runway ${runway}.`,
      "taxi-held": flight.taxiHeldFrom === "vacating-runway" ? `Holding position while vacating runway ${runway}.` : flight.direction === "arrival"
        ? `Holding position on the way to stand ${flight.gate}.`
        : flight.taxiHeldFrom === "taxiing-to-point"
          ? `Holding position on the way to taxiway ${flight.taxiway}.`
          : `Holding position on the way to runway ${runway}.${flight.takeoffCleared ? " Takeoff clearance remains in effect." : ""}`,
      "holding-short": runway === airportRunway
        ? `Holding short of runway ${runway}. Ready for takeoff clearance.`
        : `Departure runway changed to ${airportRunway}. Choose a taxiway or the new runway to continue.`,
      "taking-off": `Cleared for takeoff on runway ${runway}.`,
      "rejecting-takeoff": `Stopping on runway ${runway}.`,
      "takeoff-rejected": `Stopped on runway ${runway}. Clear the aircraft to vacate.`,
      "vacating-runway": `Taxiing off runway ${runway}.`,
      "returning-to-hold": `Takeoff clearance cancelled. Returning to the holding point for runway ${runway}.`,
      "climbing": "Airborne. Wait until the aircraft clears the field.",
      "handoff-ready": "Airborne and clear of the field. Ready for departure control.",
      "landing": `Cleared to land on runway ${runway}.`,
      "going-around": "Flying straight ahead.",
      "runway-exit": `Clear of runway ${runway}. Ready to taxi to a stand.`,
      "taxiing-in": `Taxiing to stand ${flight.gate}.`,
      "parked": `Arrived at stand ${flight.gate}.`,
      "handed-off": "Transferred to departure control."
    };
    return descriptions[flight.status] || "Waiting for the next radio call.";
  }

  function renderFlightIncident(flight, elapsed) {
    const incident = controls["flight-incident"];
    const emergency = flight?.emergency;
    const missed = flight?.missedApproachReason;
    const rejected = hasRejectedTakeoff(flight);
    incident.hidden = !emergency && !missed && !rejected;
    if (incident.hidden) return;

    incident.dataset.tone = emergency ? "emergency" : rejected ? "rejected" : "missed";
    const missedMessage = missed ? `${missed} Assign a new heading or approach.` : "";
    if (emergency) {
      const overdue = emergency.status === "expired";
      const title = overdue ? "Emergency overdue" : `Emergency · ${emergencyTime(flight, elapsed)} to land`;
      const detail = overdue ? "Landing deadline missed. One incursion recorded." : "Prioritize landing this aircraft.";
      setText("flight-incident-title", title);
      setText("flight-incident-note", [`${emergency.reason}.`, detail, missed && `Missed approach. ${missedMessage}`].filter(Boolean).join(" "));
    } else if (rejected) {
      setText("flight-incident-title", "Rejected takeoff");
      setText("flight-incident-note", flight.rejectedTakeoffReason);
    } else {
      setText("flight-incident-title", "Missed approach");
      setText("flight-incident-note", missedMessage);
    }
  }

  function showApproachSpeed() {
    const speed = controls["approach-speed"];
    setText("approach-speed-value", `${speed.value} kt`);
    speed.setAttribute("aria-valuetext", `${speed.value} knots`);
  }

  function renderVectorStatus(flight) {
    const drawing = Boolean(vectorFlightId && vectorFlightId === flight?.id);
    const button = controls["approach-vector"];
    if (button.getAttribute("aria-pressed") !== String(drawing)) button.setAttribute("aria-pressed", String(drawing));
    const message = drawing ? "Drag from the aircraft or click the radar. Esc cancels."
      : flight?.approachMode === "vector" ? `Heading ${windDirection(Math.round(flight.heading) || 360)}.` : "";
    setText("approach-vector-hint", message);
    controls["approach-vector-hint"].hidden = !message;
  }

  function renderApproachOptions(flight, actions) {
    const enabled = actions.some(action => action.id === "approach" && action.enabled);
    const canVector = actions.some(action => action.id === "vector" && action.enabled);
    if (vectorFlightId && (!canVector || vectorFlightId !== flight?.id || isTowerSuspended())) map.cancelVector();
    controls["approach-options"].hidden = !enabled;
    if (!enabled) {
      lastApproachSpeed = undefined;
      return;
    }
    for (const button of controls["approach-choices"].children) {
      const pressed = String(button.dataset.approach === flight.approachMode);
      if (button.getAttribute("aria-pressed") !== pressed) button.setAttribute("aria-pressed", pressed);
    }
    controls["approach-vector"].disabled = !canVector;
    const speed = controls["approach-speed"];
    speed.disabled = !actions.some(action => action.id === "approach-speed" && action.enabled);
    const { min, max, step } = simulation.approachSpeedRange(flight);
    const target = flight.targetApproachSpeed ?? flight.speed;
    const speedState = `${flight.id}/${min}/${max}/${step}/${target}`;
    if (lastApproachSpeed !== speedState) {
      lastApproachSpeed = speedState;
      speed.min = min;
      speed.max = max;
      speed.step = step;
      speed.value = target;
      showApproachSpeed();
    }
    renderVectorStatus(flight);
  }

  function renderTaxiRouteBuilder(flight, plan) {
    const builder = controls["taxi-route-builder"];
    builder.hidden = !plan;
    if (!plan) builder.open = false;
    controls["taxi-route-picker"].hidden = !plan;
    const signature = plan ? JSON.stringify([flight.id, plan.key,
      plan.choices.map(({ id, label, destination }) => [id, label, destination])]) : "";
    if (signature !== lastTaxiRoute) {
      lastTaxiRoute = signature;
      highlightedTaxiChoice = undefined;
      const choices = plan?.choices.map(choice => {
        const button = makeElement("button", "taxi-route-choice");
        button.type = "button";
        button.dataset.taxiChoice = choice.id;
        const content = makeElement("span", "");
        content.append(makeElement("strong", "", choice.label));
        if (choice.destination) content.append(makeElement("small", "", choice.destination));
        button.append(content, makeIcon("plus"));
        return button;
      }) || [];
      controls["taxi-routes"].replaceChildren(...choices);
      controls["taxi-routes"].scrollTop = 0;
    }
    if (!plan) return;

    setText("taxi-route-title", `Build route to runway ${plan.runway}`);
    controls["taxi-undo"].disabled = !plan.steps.length;
    const routeNames = plan.steps.map(step => step.taxiway || (step.kind === "runway" ? `Hold short ${plan.runway}` : step.label));
    const route = routeNames.filter((name, index) => name !== routeNames[index - 1]).join(" → ");
    const distance = plan.distanceMeters > 0 ? ` · ${localNumbers.format(plan.distanceMeters)} m` : "";
    setText("taxi-route-summary", route ? `${route}${distance}` : "Choose the first taxiway or holding point.");
  }

  function renderProgressiveTaxi(flightId, runway) {
    const select = controls["taxi-destination"];
    const destinations = flightId ? map.getTaxiDestinations({ runway })
      .filter(destination => simulation.getProgressiveTaxi(flightId, destination)) : [];
    progressiveDestinations = new Map(destinations.map(destination => [`${destination.kind}:${destination.id}`, destination]));
    if (progressiveFlightId !== flightId) hoveredTaxiDestination = undefined;
    const signature = JSON.stringify([flightId, [...progressiveDestinations.keys()]]);
    if (signature !== lastProgressiveOptions) {
      lastProgressiveOptions = signature;
      const selected = progressiveFlightId === flightId ? select.value : "";
      const placeholder = makeElement("option", "", "Choose destination");
      placeholder.value = "";
      const options = [...progressiveDestinations].map(([key, { kind, id }]) => {
        const option = makeElement("option", "", kind === "runway" ? `Runway ${id} (hold short)` : `Taxiway ${id}`);
        option.value = key;
        return option;
      });
      select.replaceChildren(placeholder, ...options);
      select.value = progressiveDestinations.has(selected) ? selected : "";
    }
    progressiveFlightId = flightId;
    controls["progressive-taxi"].hidden = !destinations.length;
    controls["progressive-taxi-clear"].disabled = !select.value;
    overlayOptions.taxiDestinations = flightId ? {
      runway: destinations.find(destination => destination.kind === "runway")?.id,
      taxiways: destinations.filter(destination => destination.kind === "taxiway").map(destination => destination.id)
    } : undefined;
  }

  function issueProgressiveTaxi(destination, focusAfterClearance = false) {
    if (!destination || !selectedFlightId || controls.tower.hidden || isTowerSuspended()) return;
    if (!simulation.command(selectedFlightId, "progressive-taxi", destination)) return;
    taxiDrafts.delete(selectedFlightId);
    renderHud(simulation.getState());
    if (focusAfterClearance) flightStrips.get(selectedFlightId)?.button.focus();
    else controls["airport-map"].focus({ preventScroll: true });
  }

  function issueLandingClearance(flightId, runway) {
    if (flightId !== selectedFlightId || controls.tower.hidden || isTowerSuspended()) return;
    const state = simulation.getState();
    const flight = state.flights.find(item => item.id === flightId);
    if (flight?.runway !== runway || !simulation.command(flightId, "land")) return;
    map.cancelVector();
    renderHud(state);
    controls["airport-map"].focus({ preventScroll: true });
  }

  function issueSelectedApproach(command, details) {
    if (!selectedFlightId || controls.tower.hidden || isTowerSuspended()) return false;
    if (!simulation.command(selectedFlightId, command, details)) return false;
    if (command !== "approach-speed") map.cancelVector();
    renderHud(simulation.getState());
    return true;
  }

  function finishVectorDrawing() {
    vectorFlightId = undefined;
    const flight = simulation?.getState().flights.find(item => item.id === selectedFlightId);
    renderVectorStatus(flight);
    renderNextClearance(flight);
  }

  function issueVector(flightId, heading) {
    finishVectorDrawing();
    if (flightId === selectedFlightId) issueSelectedApproach("vector", heading);
  }

  function toggleVectorDrawing() {
    if (map.cancelVector()) return true;
    if (controls.tower.hidden || isTowerSuspended()) return false;
    const flight = simulation.getState().flights.find(item => item.id === selectedFlightId);
    if (!flight || !simulation.getActions(flight.id).some(action => action.id === "vector" && action.enabled)) return false;
    if (!map.startVector(flight)) return false;
    vectorFlightId = flight.id;
    renderVectorStatus(flight);
    renderNextClearance(flight);
    controls["airport-map"].focus({ preventScroll: true });
    return true;
  }

  function previewProgressiveTaxi(destination) {
    hoveredTaxiDestination = destination;
    updateTaxiPreview();
  }

  function updateTaxiPreview() {
    const builderOpen = controls["taxi-route-builder"].open;
    const destination = hoveredTaxiDestination || (!builderOpen && progressiveDestinations.get(controls["taxi-destination"].value));
    const route = destination && progressiveFlightId === selectedFlightId
      ? simulation.getProgressiveTaxi(selectedFlightId, destination) : undefined;
    overlayOptions.taxiPreview = route ? { flightId: selectedFlightId, nextPoints: route.points } : taxiPlan && builderOpen ? {
      flightId: selectedFlightId,
      points: taxiPlan.points,
      choices: taxiPlan.choices,
      nextPoints: taxiPlan.choices.find(choice => choice.id === highlightedTaxiChoice)?.points
    } : undefined;
  }

  function editTaxiDraft(choiceId, keyboard) {
    if (!taxiPlan || !selectedFlightId) return;
    const stepIds = taxiPlan.steps.map(step => step.id);
    if (choiceId) {
      if (!taxiPlan.choices.some(choice => choice.id === choiceId)) return;
      stepIds.push(choiceId);
    } else {
      stepIds.pop();
    }
    taxiDrafts.set(selectedFlightId, { key: taxiPlan.key, stepIds });
    renderClearance(simulation.getState());
    if (keyboard) {
      const next = taxiPlan?.complete
        ? controls["taxi-route-actions"].querySelector('[data-command="taxi"]')
        : controls["taxi-routes"].firstElementChild;
      next?.focus();
    }
  }

  function nextClearanceButton(flight) {
    if (!flight || vectorFlightId) return null;
    if (controls["taxi-route-builder"].open) {
      return controls["taxi-route-actions"].querySelector("button:enabled");
    }
    const progressive = controls["progressive-taxi-clear"];
    if (!controls["progressive-taxi"].hidden && !progressive.disabled) return progressive;
    const command = nextClearances[flight.status];
    return command ? controls["clearance-actions"].querySelector(`[data-command="${command}"]:enabled`) : null;
  }

  function renderNextClearance(flight) {
    const next = nextClearanceButton(flight);
    const previous = spaceKey.parentElement;
    if (next === previous) return;
    previous?.removeAttribute("aria-keyshortcuts");
    spaceKey.remove();
    if (next) {
      next.setAttribute("aria-keyshortcuts", "Space");
      next.append(spaceKey);
    }
  }

  function renderClearance(state) {
    const flight = state.flights.find(item => item.id === selectedFlightId);
    renderFlightIncident(flight, state.elapsed);
    const actions = flight ? simulation.getActions(flight.id) : [];
    renderApproachOptions(flight, actions);
    const canTaxi = actions.some(action => action.id === "taxi" && action.enabled);
    const draft = taxiDrafts.get(flight?.id);
    taxiPlan = canTaxi ? simulation.getTaxiPlan(flight.id, draft?.stepIds) : null;
    if (draft && draft.key !== taxiPlan?.key) {
      taxiDrafts.delete(flight.id);
      if (taxiPlan) taxiPlan = simulation.getTaxiPlan(flight.id);
    }
    renderTaxiRouteBuilder(flight, taxiPlan);
    renderProgressiveTaxi(canTaxi ? flight.id : undefined, state.activeRunways.departure);
    overlayOptions.landingRunway = actions.some(action => action.id === "land" && action.enabled) ? flight.runway : undefined;
    updateTaxiPreview();
    const blocked = actions.find(action => action.reason);
    const noTaxiRoute = canTaxi && !taxiPlan && !progressiveDestinations.size;
    const description = blocked?.reason || (noTaxiRoute ? "No connected taxi route is available from this position." : flight
      ? clearanceDescription(flight, state)
      : "Select an aircraft to issue a clearance.");
    const signature = JSON.stringify([flight?.id, description, actions, taxiPlan?.key, taxiPlan?.complete]);
    if (signature === lastClearance) {
      renderNextClearance(flight);
      return;
    }
    lastClearance = signature;
    setText("clearance-callsign", flight?.callsign || "");
    setText("clearance-description", description);
    const focused = document.activeElement?.closest(".clearance-actions")
      ? document.activeElement.dataset.command : null;
    const buttons = actions.filter(action => !approachControlActions.has(action.id)).map(action => {
      const primary = !["go-around", "hold-taxi", "cancel-takeoff"].includes(action.id);
      const button = makeElement("button", primary ? "primary-button" : "secondary-button", action.label);
      button.type = "button";
      button.dataset.command = action.id;
      if (action.id === "go-around") {
        button.setAttribute("aria-keyshortcuts", "F");
        const key = makeElement("kbd", "keycap", "F");
        key.setAttribute("aria-hidden", "true");
        button.append(key);
      }
      const routeRequired = action.id === "taxi" && !taxiPlan?.complete;
      button.disabled = !action.enabled || routeRequired;
      if (action.reason || routeRequired) button.title = action.reason || "Build a route to the holding point first.";
      button.addEventListener("click", event => {
        const steps = action.id === "taxi" ? taxiPlan?.steps.map(step => step.id) : undefined;
        const issued = simulation.command(flight.id, action.id, steps);
        if (issued && action.id === "taxi") taxiDrafts.delete(flight.id);
        if (issued && (action.id === "land" || action.id === "go-around")) map.cancelVector();
        renderHud(simulation.getState());
        if (issued && event.detail > 0) controls["airport-map"].focus({ preventScroll: true });
      });
      return button;
    });
    controls["clearance-actions"].replaceChildren(...buttons.filter(button => button.dataset.command !== "taxi"));
    controls["taxi-route-actions"].replaceChildren(...buttons.filter(button => button.dataset.command === "taxi"));
    const takeoffToggle = { takeoff: "cancel-takeoff", "cancel-takeoff": "takeoff" };
    const nextFocus = buttons.find(button => button.dataset.command === focused && !button.disabled)
      || buttons.find(button => button.dataset.command === takeoffToggle[focused] && !button.disabled);
    renderNextClearance(flight);
    nextFocus?.focus();
  }

  function radioCallsign({ callsign, telephony = window.AirstrySimulation.telephonyForCallsign(callsign) }) {
    return telephony ? `${telephony} ${callsign.slice(3)}` : callsign;
  }

  function renderRadio(state) {
    if (isTowerSuspended()) radioSpeech.suspend(state.log);
    else if (state.paused && !state.gameOver) radioSpeech.suspend(state.log, true);
    else radioSpeech.sync(state.log);
    if (state.log[0] === lastRadioMessage) return;
    lastRadioMessage = state.log[0];
    const messages = state.log.slice(0, 35).map(entry => {
      const highlighted = ["warning", "collision", "incursion", "emergency", "missed", "rejected"].includes(entry.kind);
      const item = makeElement("li", highlighted ? `radio-${entry.kind}` : "");
      const time = makeElement("time", "", formatElapsed(entry.time));
      const transmission = makeElement("div", "");
      const identifier = makeElement("strong", "", radioCallsign(entry));
      if (identifier.textContent !== entry.callsign) identifier.title = entry.callsign;
      const message = entry.message.replace(/\b[A-Z]{3}\d+[A-Z]*\b/g, callsign => radioCallsign({ callsign }));
      transmission.append(identifier, message);
      item.append(time, transmission);
      return item;
    });
    controls["radio-log"].replaceChildren(...messages);
  }

  function restoreRadioSpeech() {
    try {
      controls["radio-speech"].checked = localStorage.getItem(radioSpeechStorageKey) === "on";
      const savedMode = localStorage.getItem(radioVoiceModeStorageKey);
      if (savedMode === "natural" || savedMode === "kokoro") preferredRadioVoiceMode = savedMode;
      controls["radio-effects"].checked = localStorage.getItem(radioEffectsStorageKey) !== "off";
    } catch {
      // Use the defaults when preferences are unavailable.
    }
    radioSpeech.setRadioEffects(controls["radio-effects"].checked);
    renderKokoroDownload();
  }

  function saveRadioSpeech() {
    try {
      localStorage.setItem(radioSpeechStorageKey, controls["radio-speech"].checked ? "on" : "off");
      localStorage.setItem(radioVoiceModeStorageKey, preferredRadioVoiceMode);
      localStorage.setItem(radioEffectsStorageKey, controls["radio-effects"].checked ? "on" : "off");
    } catch {
      // The preference still applies for this page.
    }
  }

  function changeRadioSpeech(event) {
    if (event.target === controls["radio-voice-mode"]) preferredRadioVoiceMode = event.target.value;
    radioSpeech.reset(simulation?.getState().log);
    renderKokoroDownload();
    radioSpeech.unlockAudio();
    saveRadioSpeech();
  }

  function changeRadioEffects() {
    radioSpeech.setRadioEffects(controls["radio-effects"].checked);
    radioSpeech.unlockAudio();
    saveRadioSpeech();
  }

  function renderKokoroDownload() {
    const status = radioSpeech.kokoroSupported ? kokoro.status : "unsupported";
    const downloading = status === "downloading";
    const removing = status === "removing";
    const installed = status === "ready" || removing;
    const browserVoices = radioSpeech.browserSupported;
    const voiceMode = controls["radio-voice-mode"];
    const speechOption = controls["radio-speech"];
    const download = controls["radio-kokoro-download"];
    const remove = controls["radio-kokoro-remove"];
    const progress = controls["radio-kokoro-progress"];
    const statusMessages = {
      checking: "Checking for a saved Kokoro download…",
      missing: kokoroRemoved ? "Kokoro download removed." : "Uses about 120 MB of browser storage. Runs locally after download.",
      downloading: "Downloading Kokoro for offline use…",
      ready: kokoro.error ? "Kokoro is still installed. Try removing the download again." : "Kokoro is saved in this browser and works offline.",
      removing: "Removing the Kokoro download…",
      error: "Kokoro couldn’t be set up. Check your connection and available browser storage, then retry.",
      unsupported: "Kokoro downloads are unavailable in this browser."
    };
    for (const option of voiceMode.options) {
      option.disabled = option.value === "kokoro" ? !installed : !browserVoices;
    }
    voiceMode.disabled = !browserVoices && !installed;
    speechOption.disabled = voiceMode.disabled;
    controls["setup-radio-speech"].disabled = speechOption.disabled;

    let mode = preferredRadioVoiceMode;
    if (installed && !browserVoices) mode = "kokoro";
    if (!installed && mode === "kokoro") mode = "device";
    voiceMode.value = mode;
    radioSpeech.setVoiceMode(mode);
    radioSpeech.setEnabled(speechOption.checked && !speechOption.disabled);
    const speechNote = speechOption.disabled
      ? status === "unsupported" ? "Spoken radio is unavailable in this browser." : "Download Kokoro to enable spoken radio."
      : "Hear tower and pilot calls aloud.";
    setText("radio-speech-note", speechNote);
    setText("setup-radio-speech-note", speechOption.disabled ? speechNote : `${speechNote} Change the voice in Settings.`);
    setText("radio-voice-mode-note", mode === "kokoro"
      ? "Kokoro generates tower and pilot voices on this device."
      : "Natural voices can use online speech. Airstry falls back to device voices when needed.");

    remove.hidden = !installed;
    remove.disabled = removing;
    download.hidden = installed;
    download.disabled = !["missing", "error"].includes(status);
    setText("radio-kokoro-download", status === "error" ? "Retry download" : "Download Kokoro");
    setText("radio-kokoro-status", statusMessages[status]);
    progress.hidden = !downloading;
    if (downloading && Number.isFinite(kokoro.progress)) progress.value = kokoro.progress;
    else progress.removeAttribute("value");
  }

  async function downloadKokoro() {
    radioSpeech.unlockAudio();
    kokoroRemoved = false;
    try {
      await kokoro.download();
    } catch {
      // The download status provides the error and retry control.
    }
    if (kokoro.status === "ready") {
      preferredRadioVoiceMode = "kokoro";
      saveRadioSpeech();
    }
    renderKokoroDownload();
  }

  async function removeKokoro() {
    if (kokoro.status !== "ready") return;
    const remove = controls["radio-kokoro-remove"];
    const hadFocus = document.activeElement === remove;
    try {
      await kokoro.remove();
    } catch {
      return;
    }
    kokoroRemoved = true;
    if (preferredRadioVoiceMode === "kokoro") {
      preferredRadioVoiceMode = "device";
      radioSpeech.reset(simulation?.getState().log);
      saveRadioSpeech();
    }
    renderKokoroDownload();
    if (hadFocus && controls["tower-settings"].matches(":popover-open")
      && (document.activeElement === remove || document.activeElement === document.body)) {
      controls["radio-kokoro-download"].focus();
    }
  }

  function renderCollisionAlert(state) {
    const names = state.flights.filter(flight => state.collisionWarnings.includes(flight.id)).map(flight => flight.callsign);
    const latest = state.collisions.at(-1);
    const message = state.gameOver ? `Collision involving ${callsignList.format(latest.callsigns)}`
      : names.length ? `Collision risk · ${callsignList.format(names)}` : "";
    setText("collision-alert-text", message);
    controls["collision-alert"].hidden = !message;
  }

  function renderEmergencyAlert(state) {
    const emergencies = state.flights.filter(flight => flight.emergency);
    const first = prioritizedTraffic(emergencies)[0];
    const alert = controls["emergency-alert"];
    alert.hidden = !first;
    if (!first) return;
    alert.dataset.flightId = first.id;
    const time = first.emergency.status === "active" ? emergencyTime(first, state.elapsed) : "Overdue";
    setText("emergency-alert-text", `Emergency · ${first.callsign} · ${time}`);
  }

  function renderRunwayAlerts(state) {
    const rejected = state.flights.find(flight => flight.status === "takeoff-rejected")
      || state.flights.find(flight => flight.status === "rejecting-takeoff");
    const departureAlert = controls["departure-alert"];
    departureAlert.hidden = !rejected;
    if (rejected) {
      departureAlert.dataset.flightId = rejected.id;
      setText("departure-alert-text", `Rejected takeoff · ${rejected.callsign} · RWY ${rejected.runway}`);
    }

    let latest;
    for (const flight of state.flights) {
      if (flight.status !== "going-around" || !flight.missedApproachReason) continue;
      if (state.elapsed - flight.goAroundAt > goAroundNoticeSeconds) continue;
      if (!latest || flight.goAroundAt > latest.goAroundAt) latest = flight;
    }
    controls["go-around-alert"].hidden = !latest;
    if (latest) setText("go-around-alert-text", `${latest.callsign} going around. ${latest.missedApproachReason}`);
  }

  function showGameOver(state) {
    const collision = state.collisions.at(-1);
    setText("game-over-message", `${callsignList.format(collision.callsigns)} collided. Your tower session has ended.`);
    setText("game-over-airport", state.airport.icao);
    setText("game-over-handled", state.stats.handled);
    setText("game-over-time", formatElapsed(state.elapsed));
    setText("game-over-incursions", state.stats.incursions);
    setText("game-over-rating", `${state.stats.rating} / 5`);
    controls["game-over-dialog"].showModal();
  }

  function renderHud(state) {
    renderTransport(state);
    renderWeather(state);
    renderFlights(state);
    renderClearance(state);
    renderRadio(state);
    renderCollisionAlert(state);
    renderEmergencyAlert(state);
    renderRunwayAlerts(state);
  }

  function selectFlight(id) {
    const state = simulation.getState();
    const flight = state.flights.find(item => String(item.id) === String(id));
    if (!flight) return;
    if (flight.id !== selectedFlightId) map.cancelVector();
    selectedFlightId = flight.id;
    controls["traffic-panel"].open = true;
    map.focusFlight(flight);
    if (filter !== "all" && filter !== flight.direction) filter = "all";
    renderHud(state);
    const strip = flightStrips.get(flight.id)?.button;
    const list = controls["flight-list"];
    if (strip?.offsetTop < list.scrollTop) list.scrollTop = strip.offsetTop;
    if (strip && strip.offsetTop + strip.offsetHeight > list.scrollTop + list.clientHeight) {
      list.scrollTop = strip.offsetTop + strip.offsetHeight - list.clientHeight + 8;
    }
  }

  function renderAirportResults() {
    const query = controls["airport-search"].value.trim();
    const airportResults = airports.search(query, 12);
    setText("airport-results-label", query ? "Search results" : "Featured airports");
    const rows = airportResults.map(airport => {
      const row = makeElement("button", "airport-result");
      row.type = "button";
      row.dataset.airport = airport.icao;
      const summary = makeElement("span", "airport-result-name");
      summary.append(makeElement("strong", "", airport.name), makeElement("small", "", airportLocation(airport)));
      const check = makeIcon("check");
      check.classList.add("airport-result-check");
      row.append(makeElement("span", "airport-result-code", airport.icao), summary, check);
      return row;
    });
    if (!rows.length) rows.push(makeElement("p", "airport-empty", "No matching airports. Try a nearby city or an airport code."));
    controls["airport-results"].replaceChildren(...rows);
    selectAirport(airportResults.some(airport => airport.icao === pendingAirportCode) ? pendingAirportCode : undefined);
  }

  function selectAirport(code) {
    pendingAirportCode = code && prepareSetupAirport(code) ? code : undefined;
    controls["setup-next"].disabled = !pendingAirportCode;
    for (const row of controls["airport-results"].querySelectorAll("button")) {
      row.setAttribute("aria-pressed", row.dataset.airport === pendingAirportCode);
    }
  }

  function showAirportSelection() {
    setText("setup-title", "Choose an airport");
    controls["setup-config"].hidden = true;
    controls["setup-airports"].hidden = false;
    controls["setup-content"].scrollTop = 0;
    controls["airport-search"].focus({ preventScroll: true });
  }

  function makeRunwayTile(group, runway, end) {
    const { headwind, crosswind } = setupForecast.windFor(end.id);
    const label = makeElement("label", "setup-tile");
    label.classList.toggle("is-warning", headwind < 0 || crosswind > 19);
    label.title = `${windSummary(headwind, crosswind)} · ${localNumbers.format(runway.length)} ft`;

    const input = makeElement("input", "");
    input.type = "radio";
    input.name = group;
    input.value = end.id;
    input.required = true;

    const body = makeElement("span", "setup-tile-body");
    body.append(makeElement("strong", "setup-tile-name", end.id),
      makeElement("small", "setup-tile-detail", headwindSummary(headwind)));
    label.append(input, body);
    return label;
  }

  function showSetupPreviewAirport(airport) {
    setText("setup-preview-title", airport.name);
    setText("setup-preview-code", airport.icao);
    controls["setup-airport-preview"].setAttribute("aria-label", `Live map preview of ${airport.name}`);
  }

  function prepareSetupAirport(code) {
    if (setupForecast?.getState().airport.icao === code) return true;
    const airport = airports.loadAirport(code);
    if (!airport) {
      controls["airport-change-note"].hidden = false;
      setText("airport-change-note", "This airport could not be loaded. Choose another airport.");
      controls["airport-change-note"].classList.add("is-warning");
      return false;
    }
    setupForecast = new window.AirstrySimulation(airport, { seedTraffic: false });
    setupRunwayOverrides = {};
    controls["setup-runway-advanced"].open = false;
    setupBasemap.setLayer(selectedTile("setup-map-display"));
    showSetupPreviewAirport(airport);
    setText("setup-airport-name", `${airport.name} · ${airport.icao}`);
    renderSetupWeather();
    return true;
  }

  function showTowerSetup() {
    if (!pendingAirportCode || !setupForecast) return;
    setText("setup-title", "Configure your tower");
    controls["setup-airports"].hidden = true;
    controls["setup-config"].hidden = false;
    controls["setup-content"].scrollTop = 0;
    controls["setup-title"].focus({ preventScroll: true });
  }

  function renderSetupWeather() {
    const { airport, weather, weatherMode } = setupForecast.getState();
    setText("setup-weather-condition", weather.condition);
    setText("setup-weather-temperature", `${weather.temperature} °C`);
    setText("setup-weather-wind", weatherWind(weather));
    setText("setup-weather-visibility", weatherVisibility(weather.visibility));
    setText("setup-weather-mode", weatherSource(weatherMode));
    for (const role of runwayRoles) {
      const id = `setup-${role}-runway`;
      const tiles = airport.runways.flatMap(runway => runway.ends.map(end => makeRunwayTile(id, runway, end)));
      controls[id].replaceChildren(...tiles);
    }
    updateTowerSetup();
  }

  function selectedSetupRunways() {
    return {
      arrival: selectedTile("setup-arrival-runway"),
      departure: selectedTile("setup-departure-runway")
    };
  }

  function selectedTile(group) {
    return controls[group].querySelector("input:checked")?.value ?? "";
  }

  function selectTile(group, value) {
    const tile = Array.from(controls[group].querySelectorAll("input")).find(input => input.value === value);
    if (tile) tile.checked = true;
  }

  function updateTowerSetup() {
    if (!setupForecast) return;
    const recommended = setupForecast.suggestedRunways();
    const active = { ...recommended, ...setupRunwayOverrides };
    for (const role of runwayRoles) {
      selectTile(`setup-${role}-runway`, active[role]);
      setText(`setup-${role}-active`, active[role]);
    }
    const { arrival, departure } = selectedSetupRunways();
    const collisionMode = selectedTile("setup-collision-mode");
    const incidentRate = selectedTile("setup-incident-rate");
    controls["start-game"].disabled = !arrival || !departure || !collisionMode || !incidentRate || selectedTile("setup-difficulty") === "";
    setText("setup-collision-mode-note", collisionModeDescription(collisionMode));
    const selected = [...new Set([arrival, departure].filter(Boolean))];
    const winds = selected.map(id => ({ id, ...setupForecast.windFor(id) }));
    const recommendation = `Wind favors ${recommended.arrival} for arrivals and ${recommended.departure} for departures.`;
    const windReports = winds.map(({ id, headwind, crosswind }) => `${id} · ${windSummary(headwind, crosswind)}`);
    setText("setup-runway-wind", windReports.length ? windReports.join(" / ") : recommendation);
    controls["setup-runway-wind"].classList.toggle("is-warning", winds.some(wind => wind.headwind < 0 || wind.crosswind > 19));
    controls["setup-use-wind"].title = recommendation;
    const { airport, weather } = setupForecast.getState();
    const options = { weather, activeRunways: active, difficulty: Number(selectedTile("setup-difficulty")) };
    if (setupDemo?.airport === airport) setupDemo.configure(options);
    else setupDemo = new window.AirstryMenuDemo(airport, options);
    scheduleSetupPreview();
  }

  function beginNewGame() {
    if (controls["setup-config"].hidden || controls["start-game"].disabled || !setupForecast) return;
    const { airport, weather, weatherMode } = setupForecast.getState();
    const difficulty = Number(selectedTile("setup-difficulty"));
    const activeRunways = selectedSetupRunways();
    const collisionMode = selectedTile("setup-collision-mode");
    const incidentRate = selectedTile("setup-incident-rate");
    const spokenRadio = controls["setup-radio-speech"].checked;
    const mapDisplay = selectedTile("setup-map-display");
    closeNewGameSetup();
    startAirport(airport, { weather, weatherMode, difficulty, activeRunways, collisionMode, incidentRate }, { spokenRadio, mapDisplay });
  }

  function openNewGameSetup() {
    pendingAirportCode = undefined;
    controls["setup-difficulty"].querySelector("input[checked]").checked = true;
    selectTile("setup-collision-mode", simulation?.getState().collisionMode ?? savedCollisionMode());
    selectTile("setup-incident-rate", simulation?.getState().incidentRate ?? savedIncidentRate());
    selectTile("setup-map-display", controls["geography-layer"].value);
    controls["setup-radio-speech"].checked = controls["radio-speech"].checked;
    controls["start-game"].disabled = true;
    controls["airport-search"].value = "";
    controls["airport-change-note"].classList.remove("is-warning");
    controls["airport-change-note"].hidden = !simulation || simulation.getState().gameOver;
    setText("airport-change-note", "Starting a new game ends your current session.");
    controls["menu-setup"].hidden = false;
    controls["menu-panel"].hidden = true;
    controls["main-menu"].setAttribute("aria-labelledby", "setup-title");
    setupBasemap.setLayer(selectedTile("setup-map-display"));
    showSetupPreviewAirport(airports.defaultAirport);
    renderAirportResults();
    showAirportSelection();
    scheduleSetupPreview();
  }

  function closeNewGameSetup() {
    controls["menu-setup"].hidden = true;
    controls["menu-panel"].hidden = false;
    controls["main-menu"].setAttribute("aria-labelledby", "menu-title");
    setupForecast = undefined;
    setupDemo = undefined;
    setupWeatherEffects.reset();
  }

  function cancelNewGameSetup() {
    closeNewGameSetup();
    renderMenuMap();
    controls["new-game"].focus({ preventScroll: true });
  }

  function openWeatherSettings(target) {
    if (!target) return;
    const { weather, weatherMode } = target.getState();
    weatherEdit = { target, weather: { ...weather }, mode: weatherMode };
    fillWeatherSettings();
    controls["weather-dialog"].showModal();
  }

  function fillWeatherSettings() {
    const { weather } = weatherEdit;
    for (const [id, property] of Object.entries(weatherFields)) controls[id].value = weather[property];
    for (const [type, defaultStrength] of Object.entries(precipitationDefaults)) {
      controls[`edit-${type}`].checked = weather[type] > 0;
      controls[`edit-${type}-strength`].value = weather[type] || defaultStrength;
    }
    controls["edit-mist"].checked = weather.mist;
    renderWeatherSettings();
  }

  function renderWeatherSettings() {
    const { weather, mode } = weatherEdit;
    setText("weather-page-source", `${weatherSource(mode)} weather`);
    setText("weather-page-condition", weather.condition);
    setText("edit-wind-direction-value", windDirection(weather.direction));
    const gust = weather.gust ? ` · gusts ${weather.gust} kt` : "";
    setText("edit-wind-speed-value", `${weather.speed} kt${gust}`);
    setText("edit-visibility-value", weatherVisibility(weather.visibility));
    setText("edit-temperature-value", `${weather.temperature} °C`);
    controls["weather-wind-rose"].style.setProperty("--wind-bearing", `${weather.direction}deg`);
    for (const type of Object.keys(precipitationDefaults)) {
      controls[`edit-${type}-strength`].disabled = !controls[`edit-${type}`].checked;
      setText(`edit-${type}-strength-value`, weather[type] ? `${weather[type]}%` : "Off");
    }
    for (const tile of controls["weather-dialog"].querySelectorAll("[data-weather-preset]")) {
      tile.setAttribute("aria-pressed", mode === "manual" && tile.dataset.weatherPreset === weather.preset);
    }
  }

  function editWeatherFields() {
    if (!weatherEdit) return;
    const { target, weather } = weatherEdit;
    const change = { ...weather, preset: undefined };
    for (const [id, property] of Object.entries(weatherFields)) change[property] = Number(controls[id].value);
    if (change.speed !== weather.speed) change.gust = 0;
    for (const type of Object.keys(precipitationDefaults)) {
      change[type] = controls[`edit-${type}`].checked ? Number(controls[`edit-${type}-strength`].value) : 0;
    }
    change.mist = controls["edit-mist"].checked;
    weatherEdit.weather = target.normalizeWeather(change);
    weatherEdit.mode = "manual";
    renderWeatherSettings();
  }

  function applyWeatherSettings() {
    if (!weatherEdit) return;
    const { target, weather, mode } = weatherEdit;
    target.setWeather(weather, { mode });
    controls["weather-dialog"].close();
    if (target === setupForecast) renderSetupWeather();
    else {
      const state = target.getState();
      if (state.weather.preset === "chaos") weatherEffects.unlockAudio();
      renderHud(state);
    }
  }

  function togglePause() {
    const state = simulation.getState();
    if (state.gameOver) return;
    simulation.setPaused(!state.paused);
    renderHud(state);
  }

  function dismissTowerSettings() {
    const settings = controls["tower-settings"];
    if (!settings.matches(":popover-open")) return;
    settings.hidePopover();
    controls["settings-toggle"].focus({ preventScroll: true });
  }

  function isTowerSuspended() {
    return controls["tower-settings"].matches(":popover-open") || controls["help-dialog"].open || controls["weather-dialog"].open;
  }

  function handleSpaceShortcut(event) {
    if ((event.code !== "Space" && event.key !== " ") || event.defaultPrevented || event.isComposing
      || event.altKey || event.ctrlKey || event.metaKey
      || controls.tower.hidden || isTowerSuspended() || simulation.getState().gameOver) return;
    const target = event.target;
    if (target?.closest?.("input, select, textarea, [contenteditable], .radio-log")) return;
    if (event.shiftKey) {
      event.preventDefault();
      if (!event.repeat) togglePause();
      return;
    }
    if (target?.closest?.("button:not(.flight-strip), summary, a")) return;
    const flight = simulation.getState().flights.find(item => item.id === selectedFlightId);
    const next = nextClearanceButton(flight);
    if (next) {
      event.preventDefault();
      if (!event.repeat) next.click();
    }
  }

  function panCamera(delta) {
    const x = Number(cameraKeys.has("a")) - Number(cameraKeys.has("d"));
    const y = Number(cameraKeys.has("w")) - Number(cameraKeys.has("s"));
    if (!x && !y) return;
    const distance = cameraSpeed * delta / Math.hypot(x, y);
    map.panBy(x * distance, y * distance);
  }

  function handleCameraKeyDown(event) {
    const key = event.key.toLowerCase();
    if (!cameraDirections.has(key) || event.defaultPrevented || event.isComposing || event.altKey || event.ctrlKey || event.metaKey
      || controls.tower.hidden || isTowerSuspended() || vectorFlightId || simulation.getState().gameOver
      || event.target?.closest?.("input, select, textarea, [contenteditable]")) return;
    event.preventDefault();
    if (event.repeat || cameraKeys.has(key)) return;
    cameraKeys.add(key);
    panCamera(1 / 60);
  }

  function handleAircraftShortcut(event) {
    if ((event.key !== "Tab" && event.key !== "Escape") || event.defaultPrevented || event.isComposing
      || event.altKey || event.ctrlKey || event.metaKey || controls.tower.hidden || isTowerSuspended()) return;

    if (event.key === "Escape" && map.cancelVector()) {
      event.preventDefault();
      controls["approach-vector"].focus();
      return;
    }
    const target = event.target;
    const flightFocus = controls["flight-list"].contains(target) || target === controls["airport-map"];
    if (!flightFocus && target !== document.body && target !== controls["airport-title"]) return;

    const state = simulation.getState();
    if (state.gameOver) return;
    if (event.key === "Escape") {
      if (!flightFocus) return;
      event.preventDefault();
      controls["traffic-panel"].open = true;
      controls["clearance-description"].focus();
      return;
    }

    const active = prioritizedTraffic(state.flights.filter(flight => !completeStatuses.has(flight.status)));
    if (!active.length) return;
    event.preventDefault();
    const current = active.findIndex(flight => flight.id === selectedFlightId);
    const next = current < 0
      ? (event.shiftKey ? active.length - 1 : 0)
      : (current + (event.shiftKey ? -1 : 1) + active.length) % active.length;
    const id = active[next].id;
    selectFlight(id);
    flightStrips.get(id)?.button.focus();
  }

  function handleApproachShortcut(event) {
    if (event.defaultPrevented || event.isComposing || event.repeat || event.altKey || event.ctrlKey || event.metaKey
      || event.target?.closest?.("input:not([type=range]), select, textarea, [contenteditable]")) return;
    const key = event.key.toLowerCase();
    const handled = key === "g" ? toggleVectorDrawing()
      : Object.hasOwn(approachShortcuts, key) && issueSelectedApproach(...approachShortcuts[key]);
    if (handled) event.preventDefault();
  }

  function updateFullscreenButton() {
    const button = controls["fullscreen-toggle"];
    const active = Boolean(document.fullscreenElement);
    const label = active ? "Exit fullscreen" : "Enter fullscreen";
    button.hidden = !document.fullscreenEnabled;
    button.setAttribute("aria-pressed", active);
    button.setAttribute("aria-label", label);
    button.title = label;
  }

  function bindControls() {
    for (const id of ["theme-toggle", "menu-theme-toggle"]) {
      controls[id].addEventListener("click", toggleTheme);
    }
    for (const type of labelTypes) {
      controls[`label-size-${type}`].addEventListener("input", event => {
        setLabelSize(type, Number(event.target.value));
        saveLabelSizes();
      });
    }
    controls["tower-settings"].addEventListener("toggle", () => {
      if (controls.tower.hidden) return;
      const state = simulation.getState();
      renderTransport(state);
      renderRadio(state);
    });
    controls["radio-speech"].addEventListener("change", changeRadioSpeech);
    controls["radio-voice-mode"].addEventListener("change", changeRadioSpeech);
    controls["radio-effects"].addEventListener("change", changeRadioEffects);
    controls["radio-kokoro-download"].addEventListener("click", downloadKokoro);
    controls["radio-kokoro-remove"].addEventListener("click", removeKokoro);
    controls["weather-settings"].addEventListener("click", () => {
      dismissTowerSettings();
      openWeatherSettings(simulation);
    });
    controls["setup-weather-settings"].addEventListener("click", () => openWeatherSettings(setupForecast));
    controls["weather-apply"].addEventListener("click", applyWeatherSettings);
    controls["weather-randomize"].addEventListener("click", () => {
      if (!weatherEdit) return;
      weatherEdit.weather = weatherEdit.target.makeWeather();
      weatherEdit.mode = "random";
      fillWeatherSettings();
    });
    controls["weather-dialog"].addEventListener("click", event => {
      const tile = event.target.closest("[data-weather-preset]");
      if (!tile || !weatherEdit) return;
      const preset = weatherEdit.target.weatherForPreset(tile.dataset.weatherPreset);
      if (!preset) return;
      weatherEdit.weather = preset;
      weatherEdit.mode = "manual";
      fillWeatherSettings();
    });
    controls["weather-dialog"].addEventListener("close", () => {
      if (!controls["weather-dialog"].open) weatherEdit = undefined;
    });
    const weatherInputs = [...Object.keys(weatherFields), "edit-mist",
      ...Object.keys(precipitationDefaults).flatMap(type => [`edit-${type}`, `edit-${type}-strength`])];
    for (const id of weatherInputs) controls[id].addEventListener("input", editWeatherFields);

    controls["new-game"].addEventListener("click", openNewGameSetup);
    controls["setup-cancel"].addEventListener("click", cancelNewGameSetup);
    document.addEventListener("keydown", event => {
      if (event.key !== "Escape" || event.defaultPrevented || event.isComposing
        || controls["menu-setup"].hidden || controls["weather-dialog"].open) return;
      event.preventDefault();
      cancelNewGameSetup();
    });
    controls["menu-button"].addEventListener("click", showMenu);
    controls["resume-game"].addEventListener("click", showTower);
    controls["game-over-dialog"].addEventListener("cancel", event => event.preventDefault());
    for (const id of ["game-over-menu", "game-over-new"]) {
      controls[id].addEventListener("click", () => {
        controls["game-over-dialog"].close();
        showMenu();
        if (id === "game-over-new") openNewGameSetup();
      });
    }
    controls["setup-next"].addEventListener("click", showTowerSetup);
    controls["setup-back"].addEventListener("click", showAirportSelection);
    for (const role of runwayRoles) {
      const id = `setup-${role}-runway`;
      const pinRunway = event => {
        const tile = event.target;
        if (!tile.matches("input:checked") || setupRunwayOverrides[role] === tile.value) return;
        setupRunwayOverrides[role] = tile.value;
        updateTowerSetup();
      };
      controls[id].addEventListener("click", pinRunway);
      controls[id].addEventListener("change", pinRunway);
    }
    for (const id of ["setup-difficulty", "setup-collision-mode", "setup-incident-rate"]) {
      controls[id].addEventListener("change", updateTowerSetup);
    }
    controls["setup-use-wind"].addEventListener("click", () => {
      setupRunwayOverrides = {};
      updateTowerSetup();
    });
    controls["setup-map-display"].addEventListener("change", () => {
      setupBasemap.setLayer(selectedTile("setup-map-display"));
      scheduleSetupPreview();
    });
    controls["start-game"].addEventListener("click", beginNewGame);
    controls["airport-search"].addEventListener("input", renderAirportResults);
    controls["airport-search"].addEventListener("keydown", event => {
      const firstResult = controls["airport-results"].querySelector("button");
      if (event.key === "ArrowDown") {
        event.preventDefault();
        firstResult?.focus();
      }
      if (event.key === "Enter" && controls["airport-search"].value.trim() && firstResult) {
        event.preventDefault();
        selectAirport(firstResult.dataset.airport);
        controls["setup-next"].focus();
      }
    });
    controls["airport-results"].addEventListener("keydown", event => {
      const row = event.target.closest("[data-airport]");
      if (!row || !["ArrowUp", "ArrowDown"].includes(event.key)) return;
      event.preventDefault();
      const target = event.key === "ArrowDown" ? row.nextElementSibling
        : row.previousElementSibling || controls["airport-search"];
      target?.focus();
    });
    controls["airport-results"].addEventListener("click", event => {
      const row = event.target.closest("[data-airport]");
      if (row) selectAirport(row.dataset.airport);
    });
    controls["help-button"].addEventListener("click", () => controls["help-dialog"].showModal());
    controls["tower-help-button"].addEventListener("click", () => {
      dismissTowerSettings();
      controls["help-dialog"].showModal();
    });
    controls["about-button"].addEventListener("click", () => controls["about-dialog"].showModal());
    for (const button of document.querySelectorAll("[data-close]")) {
      button.addEventListener("click", () => byId(button.dataset.close).close());
    }
    for (const dialog of document.querySelectorAll("dialog:not(#game-over-dialog)")) {
      dialog.addEventListener("click", event => {
        if (event.target !== dialog) return;
        const bounds = dialog.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right
          || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
      });
    }

    controls["pause-button"].addEventListener("click", togglePause);
    controls["speed-buttons"].addEventListener("click", event => {
      if (!event.target.dataset.speed) return;
      simulation.setSpeed(Number(event.target.dataset.speed));
      renderHud(simulation.getState());
    });
    controls["difficulty-slider"].addEventListener("input", event => {
      simulation.setDifficulty(Number(event.target.value));
      renderTransport(simulation.getState());
    });
    controls["collision-mode"].addEventListener("click", event => {
      const mode = event.target.closest("button")?.dataset.mode;
      if (mode) setCollisionMode(mode);
    });
    controls["incident-rate"].addEventListener("click", event => {
      const rate = event.target.closest("button")?.dataset.incidentRate;
      if (!incidentRates.has(rate)) return;
      simulation.setIncidentRate(rate);
      saveIncidentRate(rate);
      renderTransport(simulation.getState());
    });
    for (const id of ["emergency-alert", "departure-alert"]) {
      controls[id].addEventListener("click", () => {
        selectFlight(controls[id].dataset.flightId);
        controls["airport-map"].focus({ preventScroll: true });
      });
    }
    document.addEventListener("keydown", handleSpaceShortcut);
    document.addEventListener("keydown", handleAircraftShortcut);
    document.addEventListener("keydown", handleApproachShortcut);
    document.addEventListener("keydown", handleCameraKeyDown);
    document.addEventListener("keyup", event => cameraKeys.delete(event.key.toLowerCase()));
    window.addEventListener("blur", () => cameraKeys.clear());
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) cameraKeys.clear();
    });

    controls["traffic-filters"].addEventListener("click", event => {
      if (!event.target.dataset.filter) return;
      filter = event.target.dataset.filter;
      controls["flight-list"].scrollTop = 0;
      renderHud(simulation.getState());
    });
    controls["approach-choices"].addEventListener("click", event => {
      const mode = event.target.closest("[data-approach]")?.dataset.approach;
      if (mode && issueSelectedApproach("approach", mode) && event.detail > 0) controls["airport-map"].focus({ preventScroll: true });
    });
    controls["approach-speed"].addEventListener("input", showApproachSpeed);
    controls["approach-speed"].addEventListener("change", event => {
      if (issueSelectedApproach("approach-speed", Number(event.target.value))) return;
      lastApproachSpeed = undefined;
      if (simulation) renderClearance(simulation.getState());
    });
    controls["approach-vector"].addEventListener("click", toggleVectorDrawing);
    const choiceList = controls["taxi-routes"];
    controls["taxi-destination"].addEventListener("change", () => {
      renderClearance(simulation.getState());
    });
    controls["progressive-taxi-clear"].addEventListener("click", event => {
      issueProgressiveTaxi(progressiveDestinations.get(controls["taxi-destination"].value), event.detail === 0);
    });
    controls["taxi-route-builder"].addEventListener("toggle", () => {
      if (simulation) renderClearance(simulation.getState());
    });
    choiceList.addEventListener("click", event => {
      const choiceId = event.target.closest("[data-taxi-choice]")?.dataset.taxiChoice;
      if (choiceId) editTaxiDraft(choiceId, event.detail === 0);
    });
    controls["taxi-undo"].addEventListener("click", event => editTaxiDraft(undefined, event.detail === 0));
    for (const eventType of ["pointerover", "pointerout", "focusin", "focusout"]) {
      choiceList.addEventListener(eventType, event => {
        const target = eventType === "pointerout" || eventType === "focusout" ? event.relatedTarget : event.target;
        highlightedTaxiChoice = choiceList.contains(target) ? target.closest("[data-taxi-choice]")?.dataset.taxiChoice : undefined;
        updateTaxiPreview();
      });
    }
    controls["zoom-in"].addEventListener("click", () => map.zoomBy(1.25));
    controls["zoom-out"].addEventListener("click", () => map.zoomBy(1 / 1.25));
    controls["reset-map"].addEventListener("click", () => map.resetView());
    controls["geography-layer"].addEventListener("change", event => setMapDisplay(event.target.value));
    window.addEventListener("online", () => {
      basemap.retry();
      setupBasemap.retry();
      scheduleSetupPreview();
    });
    controls["fullscreen-toggle"].addEventListener("click", async () => {
      try {
        if (document.fullscreenElement) await document.exitFullscreen();
        else await document.documentElement.requestFullscreen();
      } catch {
        updateFullscreenButton();
        setText("map-status", "Browser fullscreen is unavailable.");
        controls["map-status"].hidden = false;
      }
    });
    document.addEventListener("fullscreenchange", updateFullscreenButton);
    updateFullscreenButton();

    for (const id of ["arrival-runway", "departure-runway"]) {
      controls[id].addEventListener("change", () => {
        simulation.setRunways(controls["arrival-runway"].value, controls["departure-runway"].value);
        renderHud(simulation.getState());
      });
    }
    controls["use-wind"].addEventListener("click", () => {
      const { arrival, departure } = simulation.suggestedRunways();
      simulation.setRunways(arrival, departure);
      renderHud(simulation.getState());
    });
  }

  function animate(now) {
    const delta = lastFrame ? Math.min((now - lastFrame) / 1000, 0.15) : 0;
    lastFrame = now;
    if (controls.tower.hidden) {
      if (!reducedMotion.matches) renderMenuMap(delta);
    } else {
      const suspended = isTowerSuspended();
      const state = suspended ? simulation.getState() : simulation.step(delta);
      if (state.gameOver && gameOverRevealAt === undefined) {
        gameOverRevealAt = now + (reducedMotion.matches ? 0 : 1250);
        weatherEffects.silenceThunder();
        renderHud(state);
      }
      if (now - lastHud >= 150) {
        renderHud(state);
        lastHud = now;
      }
      const frozen = suspended || state.gameOver;
      if (frozen || vectorFlightId) cameraKeys.clear();
      else if (cameraKeys.size && delta > 0) panCamera(delta);
      renderGameMap(state, frozen ? 0 : delta, frozen);
      if (state.gameOver && now >= gameOverRevealAt && !controls["game-over-dialog"].open) showGameOver(state);
    }
    requestAnimationFrame(animate);
  }

  bindControls();
  applyTheme(savedTheme());
  restoreLabelSizes();
  restoreRadioSpeech();
  setMapDisplay(controls["geography-layer"].value);
  new ResizeObserver(scheduleSetupPreview).observe(controls["setup-airport-preview"]);
  renderMenuMap();
  document.fonts.ready.then(() => {
    menuMap.invalidateView();
    setupMap.invalidateView();
    renderMenuMap();
  });
  reducedMotion.addEventListener("change", () => renderMenuMap());
  window.addEventListener("resize", () => renderMenuMap());
  requestAnimationFrame(animate);
})();
