(() => {
  "use strict";

  const airports = window.AirstryAirports;
  const labelTypes = ["taxiway", "runway", "aircraft", "gate", "place"];
  const byId = id => document.getElementById(id);
  const controls = Object.fromEntries([
    "main-menu", "menu-map", "menu-panel", "new-game", "resume-game", "resume-game-label", "transfer-game", "menu-base-airport",
    "custom-airport-button", "custom-airport-label", "edit-custom-airport", "builder-reset-dialog",
    "menu-button", "session-nav", "session-controls", "tower",
    "theme-toggle", "menu-theme-toggle", "airport-info", "settings-toggle", "tower-settings",
    "cheat-form", "cheat-code", "cheat-achievement-warning", "cheat-feedback", "achievements-cheats-note",
    "music-player", "music-audio", "music-tracks", "music-play", "music-random", "music-endless-random",
    "music-volume", "music-volume-value", "music-loop", "music-status", "cinematic-audio",
    "cinematic-aircraft-incidents", "setup-cinematic-aircraft-incidents",
    "advanced-gameplay", "advanced-gameplay-dialog", "schedule-priority",
    "airport-code", "airport-title", "airport-location", "menu-setup", "setup-content", "setup-cancel", "setup-title", "start-game",
    "airport-search", "airport-results", "airport-results-label", "airport-change-note", "help-button", "tower-help-button",
    "about-button", "about-dialog", "setup-airports", "setup-config", "setup-next", "setup-back", "setup-airport-name", "setup-transfer-note",
    "setup-weather-condition", "setup-weather-wind", "setup-weather-visibility", "setup-weather-temperature",
    "setup-arrival-runway", "setup-departure-runway", "setup-arrival-active", "setup-departure-active",
    "setup-runway-advanced", "setup-runway-wind", "setup-use-wind", "setup-difficulty",
    "setup-collision-mode", "setup-collision-mode-note", "setup-incident-rate",
    "setup-airport-incident-rate", "setup-touch-and-go",
    "setup-airport-preview", "setup-street-preview", "setup-preview-status", "setup-preview-attribution", "setup-map-display",
    "setup-preview-title", "setup-preview-code", "setup-weather-preview",
    "help-dialog", "pause-button", "pause-label", "pause-icon", "speed-buttons", "clock",
    "tutorial-overlay", "tutorial-guide", "tutorial-progress", "tutorial-title", "tutorial-detail",
    "tutorial-next", "tutorial-skip", "tutorial-restart",
    "clock-zone", "difficulty-slider", "difficulty-value", "airport-map", "radar-paused",
    "openmap-background", "geography-layer", "map-status", "map-attribution", "fullscreen-toggle", "tower-sidebar", "tower-operations", "traffic-panel",
    "zoom-in", "zoom-out", "reset-map", "active-count", "traffic-filters",
    "flight-list", "clearance-callsign", "clearance-description", "clearance-actions", "taxi-route-picker", "taxi-route-title",
    "approach-options", "approach-choices", "approach-speed", "approach-speed-value", "approach-vector", "approach-vector-hint",
    "approach-runway", "approach-runway-row", "taxi-route-runway", "taxi-route-runway-row",
    "progressive-taxi", "taxi-destination", "progressive-taxi-clear", "taxi-route-builder", "taxi-route-actions",
    "taxi-route-summary", "taxi-routes", "taxi-undo", "handled-count", "collision-count", "collision-mode", "collision-mode-note",
    "airport-stats-panel", "airport-stats-balance", "airport-stats-contracts", "airport-stats-stars", "airport-stats-reputation", "airport-stats-transactions", "airport-stats-empty",
    "airport-stats-capacity-row", "airport-stats-capacity", "airport-capacity-panel", "airport-capacity-rate",
    "airport-capacity-terminals", "airport-capacity-parking", "airport-capacity-rent", "airport-capacity-impact",
    "incursion-count", "incident-rate", "emergency-alert", "emergency-alert-text",
    "airport-incident-rate", "touch-and-go", "airport-incident-alert", "airport-incident-alert-text", "airport-incident-countdown", "airport-incident-announcement",
    "airport-incident-detail", "airport-incident-focus",
    "operations-tool", "operations-summary", "snow-plow-order", "snow-plow-status", "snow-plow-error", "runway-snow-list",
    "snow-runway-alert", "snow-runway-alert-text", "snow-runway-countdown", "snow-runway-announcement",
    "runway-debris-list", "runway-debris-empty", "debris-cleanup-error", "debris-runway-alert", "debris-runway-alert-text", "debris-runway-announcement",
    "runway-response-alert", "runway-response-alert-text", "clearance-runway-advisory",
    "flight-incident", "flight-incident-title", "flight-incident-note",
    "departure-alert", "departure-alert-text", "go-around-alert", "go-around-alert-text", "diversion-alert", "diversion-alert-text",
    "contract-alert", "contract-alert-open", "contract-alert-text", "contract-alert-dismiss", "contract-alert-status", "airport-contracts-title",
    "runway-maintenance-alert", "runway-maintenance-alert-text", "runway-maintenance-alert-status", "airport-runways-title",
    "collision-alert", "collision-alert-text", "game-over-dialog", "game-over-message", "game-over-airport",
    "game-over-handled", "game-over-time", "game-over-incursions", "game-over-rating", "game-over-menu", "game-over-new",
    "session-time", "weather-icon", "weather-condition", "weather-temperature", "weather-wind",
    "weather-visibility", "arrival-runway", "departure-runway", "runway-wind", "use-wind", "radio-log",
    "radio-speech", "radio-speech-note", "radio-voice-mode", "radio-voice-mode-note",
    "radio-effects", "radio-volume", "radio-volume-value",
    "radio-kokoro-download", "radio-kokoro-remove", "radio-kokoro-status", "radio-kokoro-progress",
    "weather-settings", "setup-weather-settings", "weather-dialog", "weather-page-source", "weather-page-condition",
    "weather-wind-rose", "weather-apply", "weather-randomize", "weather-effects", "weather-panel-mode", "setup-weather-mode",
    "edit-wind-direction", "edit-wind-speed", "edit-rain-strength", "edit-snow-strength", "edit-visibility", "edit-temperature",
    "edit-wind-direction-value", "edit-wind-speed-value", "edit-rain-strength-value", "edit-snow-strength-value",
    "edit-visibility-value", "edit-temperature-value", "edit-rain", "edit-snow", "edit-mist",
    "profile-button", "tower-profile-button", "profile-dialog", "profile-form", "profile-name", "profile-rank",
    "delete-profile", "delete-profile-dialog", "delete-profile-confirm", "delete-profile-feedback",
    "profile-balance", "profile-landings", "profile-departures", "profile-incursions", "profile-airports", "profile-feedback", "profile-progress-note",
    "tower-achievements-button", "profile-achievements-button", "achievements-dialog", "profile-achievement-count", "profile-achievements",
    "finances-tool", "finances-dialog", "finance-balance", "finance-income", "finance-expenses", "finance-chart",
    "finance-chart-summary", "finance-transactions", "finance-empty",
    "airport-tool", "airport-management-dialog", "airport-heading", "airport-balance", "airport-runways", "airport-investments",
    "airport-contracts", "airport-offers", "airport-feedback", "airport-lease-capacity", "clearance-ground-timer", "runway-condition-note",
    "airport-reputation", "airport-reputation-meter", "airport-finances-button", "airport-bids-button", "airport-offers-title",
    "airline-relationship-dialog", "airline-relationship-name", "airline-relationship-score", "airline-relationship-history",
    "airline-relationship-empty",
    "finance-airport-button", "finance-forecast-airport",
    ...["airport-operating", "finance-forecast"].flatMap(prefix => ["net", "interval", "gates", "shops", "wages", "note"]
      .map(metric => `${prefix}-${metric}`)),
    "negotiation-dialog", "negotiation-title", "negotiation-airport", "negotiation-airline", "negotiation-reputation", "negotiation-round",
    "negotiation-status", "negotiation-wait", "negotiation-history", "negotiation-terms", "negotiation-terms-title",
    "negotiation-payment-interval", "negotiation-rent", "negotiation-term", "negotiation-gross", "negotiation-fee", "negotiation-net",
    "negotiation-impact", "negotiation-risk",
    "negotiation-form", "negotiation-offer", "negotiation-offer-hint", "negotiation-send", "negotiation-accept",
    "negotiation-withdraw", "negotiation-close", "negotiation-result", "negotiation-result-title", "negotiation-result-detail", "negotiation-done",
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
    "diverting": "Diverting",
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
  const responseLabels = { stopped: "Stopped on runway", escorting: "Under escort", "waiting-stand": "Awaiting stand" };
  const debrisPhaseLabels = {
    spotted: "Closed until debris is removed", waiting: "Cleanup crew waiting for the runway",
    driving: "Cleanup vehicle heading to debris", collecting: "Crew collecting debris", returning: "Cleanup vehicle leaving the runway"
  };
  const approachLabels = { inbound: "Inbound", vector: "Flying heading", direct: "Direct", downwind: "Downwind", base: "Base", holding: "Holding pattern", circuit: "Traffic circuit" };
  const assignedApproaches = new Set(["direct", "base", "downwind", "circuit"]);
  const approachShortcuts = {
    "1": ["direct-land"], "2": ["approach", "base"], "3": ["approach", "downwind"],
    "4": ["approach", "holding"]
  };
  const approachControlActions = new Set(["approach", "approach-speed", "arrival-runway", "vector"]);
  const nextClearances = {
    "at-gate": "pushback", "taxi-held": "resume-taxi", "taxiing-out": "takeoff", "holding-short": "takeoff",
    approaching: "land", "going-around": "land", "runway-exit": "taxi-in", climbing: "handoff", "handoff-ready": "handoff", diverting: "handoff",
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
  const snowRunwayRows = new Map();
  const flightEmpty = makeElement("p", "flight-empty");
  const spaceKey = makeElement("kbd", "keycap", "Space");
  spaceKey.setAttribute("aria-hidden", "true");
  const overlayOptions = { basemap: "diagram", theme: "light", labelScales: {} };
  const themeStorageKey = "airstry-theme";
  const labelSizesStorageKey = "airstry-label-sizes";
  const collisionModeStorageKey = "airstry-collision-mode";
  const incidentRateStorageKey = "airstry-incident-rate";
  const cinematicIncidentsStorageKey = "airstry-cinematic-aircraft-incidents";
  const airportIncidentRateStorageKey = "airstry-airport-incident-rate";
  const touchAndGoStorageKey = "airstry-touch-and-go";
  const schedulePriorityStorageKey = "airstry-schedule-priority";
  const incidentRates = new Set(["off", "low", "medium", "high"]);
  const radioSpeechStorageKey = "airstry-radio-speech";
  const radioVoiceModeStorageKey = "airstry-radio-voice-mode";
  const radioEffectsStorageKey = "airstry-radio-effects";
  const radioVolumeStorageKey = "airstry-radio-volume";
  const runwayRoles = ["arrival", "departure"];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const localNumbers = new Intl.NumberFormat("en", { maximumFractionDigits: 1 });
  const callsignList = new Intl.ListFormat("en");
  const contractNoticeWindow = 120;
  const dismissedContractNotices = new Set();
  const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
  const signedMoney = amount => `${amount > 0 ? "+" : ""}${money.format(amount)}`;
  const towerDialogs = ["profile-dialog", "achievements-dialog", "delete-profile-dialog", "finances-dialog", "airport-management-dialog",
    "airline-relationship-dialog", "negotiation-dialog", "help-dialog", "weather-dialog", "advanced-gameplay-dialog"];
  const profileStorageKey = "airstry-profile-v1";
  const customAirportStorageKey = "airstry-custom-airport-v1";
  const tutorialStorageKey = "airstry-tutorial";
  let profileStorageUnavailable = false;
  let hasSavedProfile = false;
  let savedAirportCode;
  let progression = new window.AirstryProgression(loadProfile(), saveProfile);
  const customSave = loadCustomAirport();
  const customAirport = new window.AirstryAirportBuilder(customSave?.design);
  let savedCustomMapSeed = customSave?.design?.mapSeed;
  let customProgression = createCustomProgression(customSave?.profile);
  const towerSessions = { real: {}, custom: { progression: customProgression, mapDisplay: "map" } };
  let towerMode = "real";
  let mountedSimulation;
  let customStorageUnavailable = false;
  let constructionAirport;
  let simulation;
  let tutorial;
  let tutorialDismissed = false;
  let tutorialTarget;
  let tutorialStepId;
  let selectedFlightId;
  let vectorFlightId;
  let lastApproachSpeed;
  let filter = "all";
  let prioritiseSchedule = savedSchedulePriority();
  let cinematicAircraftIncidents = savedCinematicAircraftIncidents();
  let cinematicFlight;
  let startingTime;
  let clockFormat;
  let slotClockFormat;
  let lastRadioMessage;
  let lastAirportIncident;
  let lastWeather;
  let lastRunways;
  let lastStatsAirport;
  let lastStatsTransaction;
  let lastClearance = "";
  let lastDebrisOperations;
  let lastTaxiRoute = "";
  let taxiPlan;
  let highlightedTaxiChoice;
  let progressiveDestinations = new Map();
  let progressiveFlightId;
  let lastProgressiveOptions = "";
  let hoveredTaxiDestination;
  let gameOverRevealAt;
  let pendingAirportCode;
  let setupMode;
  let setupOriginCode;
  let setupForecast;
  let setupDemo;
  let setupRunwayOverrides = {};
  let setupPreviewFrame;
  let weatherEdit;
  let lastFrame = 0;
  let lastHud = 0;
  let preferredRadioVoiceMode = "device";
  let kokoroRemoved = false;
  let negotiationView;

  const map = new window.AirstryMap(controls["airport-map"], {
    onSelect: id => selectFlight(id, true), getInsets: mapInsets,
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
  const constructionViewport = document.querySelector(".builder-map-viewport");

  function mapInsets(width, height) {
    if (isBuilding()) {
      const area = constructionViewport.getBoundingClientRect();
      return { top: area.top, left: area.left, right: width - area.right, bottom: height - area.bottom };
    }
    const sidebar = controls["tower-sidebar"];
    const top = Math.ceil(masthead.getBoundingClientRect().bottom + 26);
    if (width <= 760) {
      const guide = controls["tutorial-guide"];
      const guideBottom = !guide.hidden && guide.parentElement === controls["tutorial-overlay"]
        ? Math.ceil(guide.getBoundingClientRect().bottom + 6) : 0;
      const incidentBottom = controls["airport-incident-detail"].hidden ? 0
        : Math.ceil(controls["tutorial-overlay"].getBoundingClientRect().bottom + 6);
      const lowerOverlay = getComputedStyle(sidebar).visibility === "hidden" ? controls["tower-operations"] : sidebar;
      const sidebarRoom = height - lowerOverlay.offsetTop + 8;
      return { top: Math.max(guideBottom, incidentBottom, Math.min(top, height * 0.38)), right: 12, bottom: sidebarRoom, left: 12 };
    }
    return { top, right: sidebar.offsetWidth + 30, bottom: 62, left: 50 };
  }

  function menuInsets(width) {
    const panel = controls["menu-panel"];
    if (width <= 760) {
      return { top: 36, right: 12, bottom: 18, left: 12 };
    }
    return { top: 34, right: 26, bottom: 65, left: panel.getBoundingClientRect().right + 24 };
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
    credits.hidden = layer !== "map" || (status !== "ready" && status !== "partial");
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
    const airport = options.construction?.airport ?? state.airport;
    const layer = background.render(airport, renderer.getView(), options) ? background.layer : "diagram";
    if (layer !== options.basemap) {
      options.basemap = layer;
      renderer.render(state, selection, options);
    }
  }

  function setMapDisplay(layer) {
    const select = controls["geography-layer"];
    const custom = towerMode === "custom";
    select.querySelector('[value="map"]').textContent = custom ? "Generated street map" : "Street map";
    select.value = layer;
    basemap.setLayer(custom && layer === "map" ? "generated" : layer);
  }

  function renderGameMap(state, delta = 0, suspended = false, construction = null) {
    updateCinematicIncident(construction ? null : state);
    overlayOptions.reducedMotion = reducedMotion.matches;
    overlayOptions.snowCover = state.weather ? weatherEffects.render(state, delta, {
      reducedMotion: overlayOptions.reducedMotion, theme: overlayOptions.theme, suspended
    }) : 0;
    const options = construction
      ? { ...overlayOptions, basemap: basemap.visible ? basemap.layer : "diagram", construction: { ...construction, airport: constructionAirport } }
      : overlayOptions;
    renderMapLayers(map, basemap, state, selectedFlightId, options);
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

  function readProfile() {
    const value = localStorage.getItem(profileStorageKey);
    try {
      return JSON.parse(value);
    } catch {
      return null;
    }
  }

  function rememberProfileAssignment(saved) {
    hasSavedProfile = Boolean(saved);
    savedAirportCode = saved?.airportCode;
  }

  function matchesProfileAssignment(saved) {
    return Boolean(saved) === hasSavedProfile && saved?.airportCode === savedAirportCode;
  }

  function loadProfile() {
    try {
      const saved = readProfile();
      rememberProfileAssignment(saved);
      return saved;
    } catch {
      return undefined;
    }
  }

  function saveProfile(profile) {
    try {
      const saved = readProfile();
      if (!matchesProfileAssignment(saved)) return;
      window.AirstryProgression.preserveSavedCheatLock(profile, saved);
      localStorage.setItem(profileStorageKey, JSON.stringify(profile));
      rememberProfileAssignment(profile);
      profileStorageUnavailable = false;
    } catch {
      profileStorageUnavailable = true;
    }
  }

  function loadCustomAirport() {
    try {
      return JSON.parse(localStorage.getItem(customAirportStorageKey));
    } catch {
      return undefined;
    }
  }

  function createCustomProgression(profile) {
    return new window.AirstryProgression({
      balance: window.AirstryAirportBuilder.startingBalance, ...profile
    }, saveCustomAirport);
  }

  function saveCustomAirport(profile = customProgression.profile) {
    try {
      const saved = loadCustomAirport();
      if (saved?.design?.mapSeed === customAirport.design.mapSeed) {
        window.AirstryProgression.preserveSavedCheatLock(profile, saved.profile);
      }
      localStorage.setItem(customAirportStorageKey, JSON.stringify({ design: customAirport.design, profile }));
      savedCustomMapSeed = customAirport.design.mapSeed;
      customStorageUnavailable = false;
    } catch {
      customStorageUnavailable = true;
    }
  }

  function switchTowerMode(mode) {
    if (towerMode === mode) return;
    towerSessions[towerMode] = { progression, simulation, tutorial, startingTime, mapDisplay: controls["geography-layer"].value };
    towerMode = mode;
    const session = towerSessions[mode];
    ({ progression, simulation, tutorial, startingTime } = session);
    setMapDisplay(session.mapDisplay);
  }

  function refreshInactiveProfile() {
    const wasSaved = hasSavedProfile;
    const saved = loadProfile();
    if (saved === undefined || (!saved && !wasSaved)) return;
    const refreshed = new window.AirstryProgression(saved, saveProfile);
    const airport = simulation?.getState().airport.icao;
    if (airport && (refreshed.profile.airportCode !== airport || !refreshed.airportState(airport))) simulation = undefined;
    progression = refreshed;
    if (simulation) simulation.progression = progression;
    renderProfileMenu();
  }

  function renderProfileMenu() {
    const { airportCode } = progression.profile;
    controls["new-game"].hidden = Boolean(airportCode);
    controls["resume-game"].hidden = !airportCode;
    controls["transfer-game"].hidden = !airportCode;
    controls["menu-base-airport"].hidden = !airportCode;
    setText("custom-airport-label", customAirport.design.items.length ? "Continue building" : "Build an airport");
    if (!airportCode) return;
    const name = progression.airportState(airportCode)?.name;
    const airport = name && name !== airportCode ? `${name} · ${airportCode}` : airportCode;
    setText("menu-base-airport", `Assigned airport: ${airport}`);
    setText("resume-game-label", `Continue at ${airportCode}`);
  }

  function deleteProfile() {
    if (towerMode === "custom") return;
    try {
      if (!matchesProfileAssignment(readProfile())) {
        controls["delete-profile-feedback"].hidden = false;
        setText("delete-profile-feedback", "The saved profile changed in another tab. Reopen Profile to review it.");
        return;
      }
      localStorage.removeItem(profileStorageKey);
    } catch {
      controls["delete-profile-feedback"].hidden = false;
      setText("delete-profile-feedback", "This browser could not delete your saved profile.");
      return;
    }
    rememberProfileAssignment(null);
    profileStorageUnavailable = false;
    progression = new window.AirstryProgression(null, saveProfile);
    simulation = undefined;
    controls["delete-profile-dialog"].close();
    controls["profile-dialog"].close();
    showMenu();
  }

  function handleProfileAssignmentChange(event) {
    if (towerMode === "custom") {
      if (event.key !== customAirportStorageKey) return;
      const saved = loadCustomAirport();
      if (saved?.design?.mapSeed === customAirport.design.mapSeed) reflectSavedCheatLock(saved.profile);
      return;
    }
    if (event.key !== profileStorageKey && event.key !== null) return;
    try {
      const saved = readProfile();
      if (matchesProfileAssignment(saved)) {
        reflectSavedCheatLock(saved);
        return;
      }
    } catch {
      return;
    }
    refreshInactiveProfile();
    if (!controls.tower.hidden && !simulation) {
      for (const id of [...towerDialogs, "game-over-dialog"]) controls[id].close();
      showMenu();
    } else if (!controls["menu-setup"].hidden && progression.profile.airportCode !== setupOriginCode) {
      cancelNewGameSetup();
    } else if (controls["profile-dialog"].open) {
      controls["delete-profile-dialog"].close();
      controls["profile-name"].value = progression.profile.name;
      controls["profile-feedback"].hidden = true;
      renderProfile();
      if (controls["achievements-dialog"].open) renderProfileAchievements();
    }
  }

  function reflectSavedCheatLock(saved) {
    if (saved?.cheatsUsed !== true) return;
    window.AirstryProgression.preserveSavedCheatLock(progression.profile, saved);
    if (controls["achievements-dialog"].open) renderProfileAchievements();
  }

  function localClock(timezone, showSeconds = false) {
    const options = { hour: "2-digit", minute: "2-digit", hourCycle: "h23" };
    if (showSeconds) options.second = "2-digit";
    else options.timeZoneName = "short";
    try {
      return new Intl.DateTimeFormat("en-US", { ...options, timeZone: timezone || "UTC" });
    } catch (error) {
      if (!(error instanceof RangeError)) throw error;
      return new Intl.DateTimeFormat("en-US", { ...options, timeZone: "UTC" });
    }
  }

  function renderRunwayTiles(airport, group, forecast) {
    const connectedEnds = group === "departure-runway" ? airport.customDepartureEnds : undefined;
    controls[group].replaceChildren(...airport.runways.flatMap(runway =>
      runway.ends.filter(end => !connectedEnds || connectedEnds.includes(end.id))
        .map(end => makeRunwayTile(group, runway, end, forecast))));
  }

  function checkedRunways(group) {
    return Array.from(controls[group].querySelectorAll("input:checked"), input => input.value);
  }

  function selectRunwayTiles(group, selected) {
    for (const input of controls[group].querySelectorAll("input")) {
      input.checked = selected.includes(input.value);
      input.disabled = selected.length === 1 && input.checked;
    }
  }

  function startAirport(airport, options, mapDisplay) {
    const saveTransfer = options.transferProfile && hasSavedProfile;
    const nextProgression = saveTransfer ? new window.AirstryProgression(progression.profile, saveProfile) : progression;
    const nextSimulation = new window.AirstrySimulation(airport, { ...options, progression: nextProgression });
    if (saveTransfer && savedAirportCode !== airport.icao) {
      renderTransferNote("The transfer could not be saved. Your current assignment is still active.");
      return;
    }
    progression = nextProgression;
    simulation = nextSimulation;
    closeNewGameSetup();
    const state = nextSimulation.getState();
    saveCollisionMode(state.collisionMode);
    saveIncidentRate(state.incidentRate);
    if (typeof options.cinematicAircraftIncidents === "boolean") setCinematicAircraftIncidents(options.cinematicAircraftIncidents);
    saveIncidentRate(state.airportIncidentRate, airportIncidentRateStorageKey);
    saveTouchAndGoEnabled(state.touchAndGoEnabled);
    setMapDisplay(mapDisplay);
    startingTime = Date.now();
    showTower();
  }

  function mountTower() {
    const state = simulation.getState();
    const { airport } = state;
    mountedSimulation = simulation;
    clockFormat = localClock(airport.timezone);
    slotClockFormat = localClock(airport.timezone, true);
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
    controls["cheat-code"].value = "";
    controls["cheat-code"].removeAttribute("aria-invalid");
    controls["cheat-feedback"].hidden = true;
    gameOverRevealAt = undefined;
    flightStrips.clear();
    taxiDrafts.clear();
    controls["flight-list"].replaceChildren();
    controls["traffic-panel"].open = window.innerWidth > 760;
    controls["airport-stats-panel"].open = window.innerWidth > 760 || window.innerHeight > 460;
    for (const role of runwayRoles) renderRunwayTiles(airport, `${role}-runway`);
    mountSnowRunwayRows(airport);
    controls["operations-tool"].open = false;
    controls["snow-plow-error"].hidden = true;
    setText("snow-plow-error", "");
    controls["debris-cleanup-error"].hidden = true;
    setText("debris-cleanup-error", "");
    lastDebrisOperations = undefined;

    if (map.airport === airport) map.resetView();
    else map.setAirport(airport, { preserveView: map.airport?.custom && airport.custom });
  }

  function renderTowerHeading(name, code, location) {
    setText("airport-title", name);
    controls["airport-title"].title = name;
    setText("airport-code", code);
    setText("airport-location", location);
    controls["airport-location"].title = location;
  }

  function showTowerWindow() {
    controls["main-menu"].hidden = true;
    controls.tower.hidden = false;
    controls["session-nav"].hidden = false;
    controls["session-controls"].hidden = false;
    controls["airport-info"].hidden = false;
  }

  function showTower() {
    if (mountedSimulation !== simulation) {
      updateCinematicIncident(null);
      mountTower();
    }
    const state = simulation.getState();
    syncMusicPause(state.paused);
    radioSpeech.reset(state.log);
    radioSpeech.unlockAudio();
    if (state.weather.preset === "chaos") weatherEffects.unlockAudio();
    showTowerWindow();
    renderTowerHeading(state.airport.name, state.airport.icao, airportLocation(state.airport));
    controls["edit-custom-airport"].hidden = !state.airport.custom;
    document.title = `Airstry · ${state.airport.icao} Tower`;
    if (!tutorial && !hasSeenTutorial()) tutorial = new window.AirstryTutorial();
    renderHud(state);
    renderGameMap(state);
    controls["airport-title"].focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  function showMenu() {
    progression.flush();
    cameraKeys.clear();
    map.cancelVector();
    weatherEffects.silenceThunder();
    radioSpeech.reset(simulation?.getState().log ?? []);
    dismissTowerSettings();
    hideTutorialGuide();
    controls.tower.hidden = true;
    updateCinematicIncident(null);
    syncMusicPause(false);
    controls["session-nav"].hidden = true;
    controls["session-controls"].hidden = true;
    controls["airport-info"].hidden = true;
    setTowerBuilding(false);
    if (towerMode === "custom") {
      switchTowerMode("real");
      refreshInactiveProfile();
    }
    controls["main-menu"].hidden = false;
    renderProfileMenu();
    document.title = "Airstry";
    renderMenuMap();
    controls[controls["resume-game"].hidden ? "new-game" : "resume-game"].focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  function isBuilding() {
    return controls.tower.hasAttribute("data-building");
  }

  function setTowerBuilding(enabled) {
    if (isBuilding() === enabled) return;
    controls.tower.toggleAttribute("data-building", enabled);
    for (const id of ["tower-sidebar", "tutorial-overlay", "tower-operations"]) {
      controls[id].hidden = enabled;
    }
    for (const id of ["pause-button", "settings-toggle"]) {
      controls[id].disabled = enabled;
    }
    if (enabled) {
      updateCinematicIncident(null);
      map.setConstruction({
        onPoint: point => customBuilderUI.pointAt(point),
        onHover: point => customBuilderUI.hoverAt(point)
      });
      customBuilderUI.show();
    } else {
      customBuilderUI.hide();
      map.setConstruction(null);
      constructionAirport = undefined;
    }
  }

  function renderCustomTowerHeading() {
    renderTowerHeading(customAirport.design.name, window.AirstryAirportBuilder.airportCode, "Custom airport");
  }

  function refreshConstructionAirport() {
    const draft = customAirport.toAirport({ allowIncomplete: true });
    const current = simulation?.getState().airport;
    constructionAirport = current && JSON.stringify(current) === JSON.stringify(draft) ? current : draft;
  }

  function openCustomBuilder() {
    switchTowerMode("custom");
    progression.flush();
    if (savedCustomMapSeed !== customAirport.design.mapSeed) saveCustomAirport();
    cameraKeys.clear();
    map.cancelVector();
    dismissTowerSettings();
    hideTutorialGuide();
    weatherEffects.silenceThunder();
    const current = simulation?.getState();
    if (!current) weatherEffects.reset();
    refreshConstructionAirport();
    radioSpeech.suspend(current?.log ?? []);
    showTowerWindow();
    renderCustomTowerHeading();
    controls["edit-custom-airport"].hidden = true;
    controls["pause-button"].hidden = false;
    controls["pause-button"].setAttribute("aria-pressed", "true");
    controls["pause-button"].setAttribute("aria-label", "Simulation paused during construction");
    controls["pause-icon"].setAttribute("href", "#i-pause");
    setText("pause-label", "Paused");
    renderTowerClock(current, localClock("UTC"));
    setTowerBuilding(true);
    document.title = "Airstry · Construction";
    if (customStorageUnavailable) {
      customBuilderUI.setStatus("This browser could not save your airport.", true);
    } else if (current && !current.gameOver) {
      customBuilderUI.setStatus("Applying a changed layout starts a fresh traffic session. Your finances carry over.");
    }
  }

  function startCustomTower() {
    const airport = customAirport.toAirport();
    if (!airport) return;
    setTowerBuilding(false);
    const previous = simulation?.getState();
    if (previous && !previous.gameOver && JSON.stringify(previous.airport) === JSON.stringify(airport)) {
      showTower();
      return;
    }
    startAirport(airport, {
      weather: previous?.weather,
      weatherMode: previous?.weatherMode,
      difficulty: previous?.difficulty ?? 35,
      collisionMode: previous?.collisionMode ?? savedCollisionMode(),
      incidentRate: previous?.incidentRate ?? savedIncidentRate(),
      airportIncidentRate: previous?.airportIncidentRate ?? savedIncidentRate(airportIncidentRateStorageKey),
      touchAndGoEnabled: previous?.touchAndGoEnabled ?? savedTouchAndGoEnabled()
    }, controls["geography-layer"].value);
  }

  function resetCustomAirport() {
    customAirport.design = new window.AirstryAirportBuilder().design;
    customProgression = createCustomProgression();
    progression = customProgression;
    simulation = undefined;
    tutorial = undefined;
    startingTime = undefined;
    weatherEffects.reset();
    refreshConstructionAirport();
    map.setAirport(constructionAirport);
    saveCustomAirport();
    renderCustomTowerHeading();
    renderTowerClock(undefined, localClock("UTC"));
    customBuilderUI.reset();
    if (customStorageUnavailable) customBuilderUI.setStatus("This browser could not save your airport.", true);
  }

  function hasSeenTutorial() {
    if (tutorialDismissed) return true;
    try {
      const saved = JSON.parse(localStorage.getItem(tutorialStorageKey));
      return saved?.version === window.AirstryTutorial.version && ["completed", "skipped"].includes(saved.status);
    } catch {
      return false;
    }
  }

  function finishTutorial(status) {
    const guide = controls["tutorial-guide"];
    const restoreFocus = guide.contains(document.activeElement);
    const surface = guide.closest("dialog, #tower-settings");
    tutorial = undefined;
    tutorialDismissed = true;
    hideTutorialGuide();
    if (restoreFocus) {
      const close = surface?.querySelector("[data-close], [popovertargetaction=hide]");
      (close ?? controls["airport-title"]).focus({ preventScroll: true });
    }
    try {
      localStorage.setItem(tutorialStorageKey, JSON.stringify({ version: window.AirstryTutorial.version, status }));
    } catch {
      // Keep the player's choice for the rest of this page visit.
    }
  }

  function highlightTutorialTarget(target) {
    if (tutorialTarget === target) return;
    tutorialTarget?.classList.remove("tutorial-highlight");
    tutorialTarget = target;
    tutorialTarget?.classList.add("tutorial-highlight");
  }

  function hideTutorialGuide() {
    const guide = controls["tutorial-guide"];
    if (!guide.hidden) guide.hidden = true;
    highlightTutorialTarget(undefined);
    tutorialStepId = undefined;
  }

  function moveTutorialGuide(surface) {
    const guide = controls["tutorial-guide"];
    const weatherContent = surface?.querySelector(".weather-page-content");
    const host = weatherContent ?? surface ?? controls["tutorial-overlay"];
    if (guide.parentElement === host) return false;
    guide.classList.toggle("is-docked", Boolean(surface));
    const heading = host.querySelector(":scope > .dialog-heading, :scope > .settings-heading, :scope > header");
    if (heading) heading.after(guide);
    else if (surface) host.prepend(guide);
    else host.append(guide);
    return true;
  }

  function renderTutorial(state) {
    if (!tutorial || state.gameOver || controls.tower.hidden) {
      hideTutorialGuide();
      return;
    }
    const settings = controls["tower-settings"];
    const surface = [...document.querySelectorAll("dialog:modal")].at(-1)
      ?? (settings.matches(":popover-open") ? settings : null);
    const selectedFlight = state.flights.find(flight => flight.id === selectedFlightId);
    const view = tutorial.update({ state, selectedFlight, dialog: surface?.id ?? "", paused: state.paused || Boolean(surface) });
    if (!view) {
      finishTutorial("completed");
      return;
    }

    const scope = surface ?? document;
    const target = [view.target, view.fallbackTarget].filter(Boolean)
      .flatMap(selector => [...scope.querySelectorAll(selector)])
      .find(element => element.checkVisibility({ contentVisibilityAuto: true, visibilityProperty: true }));
    if (surface && !target && !view.nextLabel) {
      hideTutorialGuide();
      return;
    }

    const moved = moveTutorialGuide(surface);
    const guide = controls["tutorial-guide"];
    if (guide.hidden) guide.hidden = false;
    setText("tutorial-progress", `Tutorial · ${tutorial.index + 1} of ${tutorial.count}`);
    setText("tutorial-title", view.title);
    setText("tutorial-detail", view.detail);
    setText("tutorial-next", view.nextLabel ?? "Skip step");
    const targetChanged = target !== tutorialTarget;
    highlightTutorialTarget(target);
    if (target && (surface || controls["traffic-panel"].contains(target))
      && (moved || targetChanged || view.id !== tutorialStepId)) {
      target.scrollIntoView({ block: "nearest" });
    }
    tutorialStepId = view.id;
  }

  function issueCommand(flightId, command, details) {
    const flight = tutorial && simulation.getState().flights.find(item => item.id === flightId);
    const issued = simulation.command(flightId, command, details);
    if (issued && flight) tutorial.record(command, flight, details);
    return issued;
  }

  function showHelp() {
    dismissTowerSettings();
    controls["tutorial-restart"].hidden = controls.tower.hidden || simulation.getState().gameOver;
    controls["help-dialog"].showModal();
  }

  function bindTutorialControls() {
    controls["tutorial-next"].addEventListener("click", () => {
      if (!tutorial || controls["tutorial-guide"].hidden) return;
      tutorial.next();
      renderTutorial(simulation.getState());
    });
    controls["tutorial-skip"].addEventListener("click", () => finishTutorial("skipped"));
    controls["tutorial-restart"].addEventListener("click", () => {
      if (controls.tower.hidden || simulation.getState().gameOver) return;
      controls["help-dialog"].close();
      tutorial = new window.AirstryTutorial();
      renderTutorial(simulation.getState());
      controls["airport-title"].focus({ preventScroll: true });
    });
  }

  function renderTowerClock(state, format = clockFormat) {
    const parts = state ? Object.fromEntries(format.formatToParts(startingTime + state.elapsed * 1000)
      .map(part => [part.type, part.value])) : {};
    setText("clock", state ? `${parts.hour}:${parts.minute}` : "--:--");
    setText("clock-zone", parts.timeZoneName || (state ? "LOCAL" : "UTC"));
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

    renderTowerClock(state);
    setText("session-time", formatElapsed(state.elapsed));
    setText("handled-count", state.stats.handled);
    setText("collision-count", state.stats.collisions);
    setText("incursion-count", state.stats.incursions);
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
    for (const button of controls["airport-incident-rate"].children) {
      button.setAttribute("aria-pressed", button.dataset.incidentRate === state.airportIncidentRate);
    }
    for (const button of controls["touch-and-go"].children) {
      button.setAttribute("aria-pressed", button.dataset.touchAndGo === (state.touchAndGoEnabled ? "on" : "off"));
    }
    for (const button of controls["schedule-priority"].children) {
      button.setAttribute("aria-pressed", (button.dataset.schedulePriority === "yes") === prioritiseSchedule);
    }
    setText("cheat-achievement-warning", progression.profile.cheatsUsed ? "New achievements are disabled for this save."
      : "Using a cheat permanently disables new achievements for this save.");
  }

  function showCheatFeedback(message, error = false) {
    const feedback = controls["cheat-feedback"];
    feedback.dataset.error = String(error);
    feedback.hidden = false;
    setText("cheat-feedback", message);
  }

  function applyCheat(event) {
    event.preventDefault();
    if (!simulation || controls.tower.hidden || isBuilding()) return;
    const state = simulation.getState();
    if (state.gameOver) return;
    const input = controls["cheat-code"];
    input.removeAttribute("aria-invalid");
    let amount = 0;
    let message;
    switch (input.value.trim().toLowerCase()) {
      case "motherlode":
        amount = 50000;
        message = `Added ${money.format(amount)}. Balance ${money.format(progression.profile.balance + amount)}.`;
        break;
      case "7700": {
        const flight = simulation.spawnEmergencyIncident();
        if (flight) message = `${flight.callsign} requested a priority landing.`;
        break;
      }
      case "standstill": {
        const incident = simulation.spawnAirportIncident();
        if (incident) message = `Airport incident · ${incident.title}`;
        break;
      }
      default:
        input.setAttribute("aria-invalid", "true");
        showCheatFeedback("Unknown cheat code.", true);
        return;
    }
    if (!message) {
      showCheatFeedback("No incident could be started at this airport.", true);
      return;
    }
    progression.recordCheat(state.airport.icao, amount);
    showCheatFeedback(message);
    input.focus({ preventScroll: true });
    input.select();
    renderHud(state);
  }

  function renderAirportStats(state) {
    const airport = state.airport.icao;
    const reputation = progression.airportState(airport).reputation;
    const contracts = progression.activeContractCount(airport);
    const { balance, transactions } = progression.profile;
    setText("airport-stats-balance", money.format(balance));
    setText("airport-stats-contracts", `${contracts} ${contracts === 1 ? "contract" : "contracts"}`);
    setText("airport-stats-reputation", `${reputation} / 100`);
    const capacity = state.airport.capacity;
    controls["airport-stats-capacity-row"].hidden = !capacity;
    if (capacity) setText("airport-stats-capacity", `${localNumbers.format(capacity.passengersPerHour)} passengers/hr`);
    const stars = controls["airport-stats-stars"];
    const rating = String(reputation / 20);
    if (stars.style.getPropertyValue("--rating") !== rating) {
      stars.style.setProperty("--rating", rating);
      stars.setAttribute("aria-label", `Airport reputation ${reputation} out of 100`);
    }

    const latest = transactions.at(-1);
    if (lastStatsAirport === airport && lastStatsTransaction === latest) return;
    lastStatsAirport = airport;
    lastStatsTransaction = latest;
    const rows = transactions.slice(-3).reverse().map(({ amount, note, airport: source }) => {
      const row = makeElement("li", "");
      const label = makeElement("span", "", source && source !== airport ? `${source} · ${note}` : note);
      label.title = label.textContent;
      row.dataset.tone = amount < 0 ? "bad" : "good";
      row.append(label, makeElement("strong", "", signedMoney(amount)));
      return row;
    });
    controls["airport-stats-transactions"].replaceChildren(...rows);
    controls["airport-stats-empty"].hidden = rows.length > 0;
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

  function savedIncidentRate(storageKey = incidentRateStorageKey) {
    try {
      const rate = localStorage.getItem(storageKey);
      if (incidentRates.has(rate)) return rate;
    } catch {
      // The default applies when browser storage is unavailable.
    }
    return "low";
  }

  function savedCinematicAircraftIncidents() {
    try {
      return localStorage.getItem(cinematicIncidentsStorageKey) === "true";
    } catch {
      return false;
    }
  }

  function setCinematicAircraftIncidents(enabled) {
    cinematicAircraftIncidents = enabled;
    controls["cinematic-aircraft-incidents"].checked = enabled;
    try {
      localStorage.setItem(cinematicIncidentsStorageKey, String(enabled));
    } catch {
      // The preference still applies for the current session.
    }
  }

  function saveIncidentRate(rate, storageKey = incidentRateStorageKey) {
    try {
      localStorage.setItem(storageKey, rate);
    } catch {
      // The selected rate still applies for the current session.
    }
  }

  function savedTouchAndGoEnabled() {
    try {
      return localStorage.getItem(touchAndGoStorageKey) !== "off";
    } catch {
      return true;
    }
  }

  function saveTouchAndGoEnabled(enabled) {
    try {
      localStorage.setItem(touchAndGoStorageKey, enabled ? "on" : "off");
    } catch {
      // The selected setting still applies for the current session.
    }
  }

  function savedSchedulePriority() {
    try {
      return localStorage.getItem(schedulePriorityStorageKey) !== "no";
    } catch {
      return true;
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
    for (const role of runwayRoles) selectRunwayTiles(`${role}-runway`, activeRunways[role]);

    const winds = [...new Set([...activeRunways.arrival, ...activeRunways.departure])].map(id => simulation.windFor(id));
    const recommended = simulation.suggestedRunways();
    const headwind = Math.min(...winds.map(wind => wind.headwind));
    const crosswind = Math.max(...winds.map(wind => wind.crosswind));
    const warning = headwind < 0 || crosswind > 19;
    const matchesRecommendation = runwayRoles.every(role => activeRunways[role].includes(recommended[role]));
    const summary = windSummary(headwind, crosswind);
    const suggested = `Wind favors ${recommended.arrival} arrivals · ${recommended.departure} departures`;
    setText("runway-wind", warning || matchesRecommendation ? summary : `${summary} · ${suggested}`);
    controls["runway-wind"].title = `Highest crosswind and lowest headwind across active runways. ${summary}.`;
    controls["runway-wind"].classList.toggle("is-warning", warning);
  }

  function flightTone(flight) {
    if (flight.status === "diverting") return "diversion";
    if (flight.emergency || flight.response) return "emergency";
    if (flight.missedApproachReason) return "missed";
    if (hasRejectedTakeoff(flight)) return "rejected";
    if (flight.taxiFollowing || ["holding-short", "runway-exit", "taxi-held", "at-taxi-point"].includes(flight.status)) return "hold";
    if (flight.status === "approaching" && flight.approachMode === "holding") return "hold";
    if (approachStatuses.has(flight.status)) return "arrival";
    if (flight.takeoffCleared || departureStatuses.has(flight.status)) return "departure";
    return "ground";
  }

  function hasRejectedTakeoff(flight) {
    return rejectedTakeoffStatuses.has(flight?.status) || flight?.taxiHeldFrom === "vacating-runway";
  }

  function flightStatusText(flight) {
    if (flight.status === "diverting") return flightStatuses.diverting;
    if (flight.response) return responseLabels[flight.response.phase];
    if (flight.emergency?.status === "landed") return "Emergency rollout";
    if (flight.emergency?.status === "expired") return "Emergency overdue";
    if (flight.emergency) return "Emergency";
    if (flight.missedApproachReason) return "Missed approach";
    if (flight.taxiFollowing) return flight.speed === 0 ? "Waiting for traffic" : "Taxi queue";
    if (flight.status === "holding-short" && flight.route.length) return "Departure queue";
    if (flight.touchAndGoActive) return "Touch-and-go";
    if (flight.status === "approaching") {
      if (flight.touchAndGoesRemaining > 0) return flight.landingCleared ? "Touch-and-go cleared" : `Training · ${flight.touchAndGoesRemaining} to go`;
      return flight.landingCleared ? "Cleared to land" : approachLabels[flight.approachMode] || flightStatuses.approaching;
    }
    if (flight.status === "taxiing-out" && flight.takeoffCleared) return "Takeoff cleared";
    return flightStatuses[flight.status] || flight.status;
  }

  function flightDetail(flight) {
    if (flight.diversion) return flight.diversion.icao ? `To ${flight.diversion.icao}` : "Alternate airfield";
    if (flight.response && !flight.response.runwayOccupied) return flight.gate ? `Stand ${flight.gate}` : "Off runway";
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
    const category = flight.kind === "ga" ? (flight.instrumentRated ? "GA · IFR" : "GA · VFR") : "Commercial";
    direction.append(makeIcon(isArrival ? "land" : "takeoff"), `${isArrival ? "Arrival" : "Departure"} · ${category}`);
    const detail = makeElement("span", "flight-meta");
    const deadline = makeElement("span", "flight-emergency-time");
    const turnaround = makeElement("span", "flight-ground-timer");
    deadline.hidden = true;
    turnaround.hidden = true;
    bottom.append(direction, detail);
    button.append(top, bottom, deadline, turnaround);
    button.addEventListener("click", event => selectFlight(flight.id, event.detail > 0));
    return { button, status, detail, deadline, turnaround };
  }

  function emergencyPriority(flight) {
    if (flight.emergency?.status === "active") return 0;
    return flight.emergency || flight.response ? 1 : 2;
  }

  function flightDeadline(flight) {
    return flight?.handoffDeadline ?? flight?.groundDeadline;
  }

  function prioritizedTraffic(flights) {
    return [...flights].sort((first, second) => emergencyPriority(first) - emergencyPriority(second)
      || (first.emergency?.deadline ?? 0) - (second.emergency?.deadline ?? 0)
      || (prioritiseSchedule ? (flightDeadline(first) ?? Infinity) - (flightDeadline(second) ?? Infinity) : 0));
  }

  function emergencyTime(flight, elapsed) {
    return formatElapsed(Math.ceil(flight.emergency.deadline - elapsed));
  }

  function responseTime(response, elapsed) {
    return formatElapsed(Math.ceil(response.clearAt - elapsed));
  }

  function renderFlightDeadline(target, flight, elapsed) {
    const deadline = flightDeadline(flight);
    target.hidden = !Number.isFinite(deadline);
    if (target.hidden) return;
    const remaining = deadline - elapsed;
    const time = formatElapsed(Math.ceil(Math.abs(remaining)));
    if (Number.isFinite(flight.handoffDeadline)) {
      target.dataset.overdue = Boolean(flight.handoffLate);
      const text = flight.handoffLate ? `Handoff ${time} overdue · penalty applied` : `Handoff in ${time}`;
      if (target.textContent !== text) target.textContent = text;
      return;
    }
    const overdue = remaining <= 0;
    target.dataset.overdue = overdue;
    const penalties = flight.groundPenalties || 0;
    const arrival = flight.direction === "arrival";
    const timing = overdue ? `${time} overdue · ${penalties} ${penalties === 1 ? "penalty" : "penalties"}`
      : arrival ? `${time} left` : `${time} to get airborne`;
    const text = arrival ? `Stand by ${slotClockFormat.format(startingTime + flight.groundDeadline * 1000)} · ${timing}` : timing;
    if (target.textContent !== text) target.textContent = text;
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
      const { button, status, detail, deadline, turnaround } = flightStrips.get(flight.id);
      const atRisk = state.collisionWarnings.includes(flight.id);
      const statusText = atRisk ? "Collision risk" : flightStatusText(flight);
      const detailText = flightDetail(flight);
      if (status.textContent !== statusText) status.textContent = statusText;
      if (detail.textContent !== detailText) detail.textContent = detailText;
      const countdown = flight.response?.phase === "stopped" ? `${responseTime(flight.response, state.elapsed)} until escort`
        : flight.status !== "diverting" && flight.emergency?.status === "active" ? `${emergencyTime(flight, state.elapsed)} to land` : "";
      deadline.hidden = !countdown;
      if (countdown && deadline.textContent !== countdown) deadline.textContent = countdown;
      renderFlightDeadline(turnaround, flight, state.elapsed);
      button.dataset.tone = atRisk ? "collision" : flightTone(flight);
      button.setAttribute("aria-pressed", flight.id === selectedFlightId);
      if (current !== button) list.insertBefore(button, current);
      current = button.nextElementSibling;
    }
  }

  function clearanceDescription(flight, state) {
    if (flight.status === "diverting") {
      const { name, icao } = flight.diversion ?? {};
      const destination = name && icao && name !== icao ? `${name} (${icao})` : name || icao || "an alternate airfield";
      return `Third go-around. Diverting to ${destination}. Hand off to the next controller.`;
    }
    if (flight.response) return "Emergency services are managing this aircraft.";
    if (flight.taxiFollowing) {
      const leader = state.flights.find(other => other.id === flight.taxiFollowing);
      const traffic = leader?.callsign ?? "traffic";
      const cleared = flight.takeoffCleared || flight.status === "taking-off";
      const description = flight.taxiWaitingFor === "crossing" ? `Yielding to ${traffic} at a taxiway junction.`
        : flight.taxiWaitingFor === "opposite" ? `Waiting for ${leader?.callsign ?? "oncoming traffic"} to clear the taxiway.`
        : flight.speed === 0 ? `Waiting for ${traffic} to clear the taxi route.`
        : `Taxiing in queue behind ${traffic}.`;
      return cleared ? `${description} Takeoff clearance remains in effect.` : description;
    }
    const runway = flight.runway;
    if (flight.touchAndGoActive) return `Touch-and-go in progress on runway ${runway}.`;
    if (flight.status === "approaching") {
      if (flight.touchAndGoesRemaining > 0) {
        const count = flight.touchAndGoesRemaining;
        const requested = `${count} touch-and-${count === 1 ? "go" : "goes"} remaining.`;
        if (flight.landingCleared) return `Cleared for a touch-and-go on runway ${runway}. ${requested}`;
        if (flight.approachMode === "circuit") return `Flying the circuit for runway ${runway}. ${requested} Clear each pass separately.`;
        return `${requested} Choose an approach for runway ${runway} and clear the next touch-and-go.`;
      }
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
      "taxi-held": flight.taxiHeldFrom === "vacating-runway" ? `Holding position while vacating runway ${runway}.` : flight.taxiHeldFrom === "taxiing-in"
        ? `Holding position on the way to stand ${flight.gate}.`
        : flight.taxiHeldFrom === "taxiing-to-point"
          ? `Holding position on the way to taxiway ${flight.taxiway}.`
          : `Holding position on the way to runway ${runway}.${flight.takeoffCleared ? " Takeoff clearance remains in effect." : ""}`,
      "holding-short": state.activeRunways.departure.includes(runway)
        ? flight.route.length
          ? `${flight.speed > 0 ? "Advancing in the queue" : "In the departure queue"} for runway ${runway}.${flight.takeoffCleared ? " Takeoff clearance remains in effect." : ""}`
          : `Holding short of runway ${runway}. Ready for takeoff clearance.`
        : `Runway ${runway} is inactive for departures. Choose a taxiway or an active departure runway.`,
      "taking-off": `Cleared for takeoff on runway ${runway}.`,
      "rejecting-takeoff": `Stopping on runway ${runway}.`,
      "takeoff-rejected": `Stopped on runway ${runway}. Clear the aircraft to vacate.`,
      "vacating-runway": `Taxiing off runway ${runway}.`,
      "returning-to-hold": `Takeoff clearance cancelled. Returning to the holding point for runway ${runway}.`,
      "climbing": "Airborne. Ready for departure control.",
      "handoff-ready": "Airborne and clear of the field. Ready for departure control.",
      "landing": `Cleared to land on runway ${runway}.`,
      "going-around": "Flying straight ahead.",
      "runway-exit": `Clear of runway ${runway}. Ready to taxi to a stand.`,
      "taxiing-in": `${flight.direction === "departure" ? "Returning" : "Taxiing"} to stand ${flight.gate}.`,
      "parked": `Arrived at stand ${flight.gate}.`,
      "handed-off": flight.diversion ? "Diversion transferred to the next controller." : "Transferred to departure control."
    };
    return descriptions[flight.status] || "Waiting for the next radio call.";
  }

  function renderFlightIncident(flight, elapsed) {
    const incident = controls["flight-incident"];
    const emergency = flight?.emergency;
    const response = flight?.response;
    const missed = flight?.missedApproachReason;
    const rejected = hasRejectedTakeoff(flight);
    incident.hidden = flight?.status === "diverting" || (!emergency && !response && !missed && !rejected);
    if (incident.hidden) return;

    incident.dataset.tone = emergency || response ? "emergency" : rejected ? "rejected" : "missed";
    const missedMessage = missed ? `${missed} Assign a new heading or approach.` : "";
    if (response) {
      setText("flight-incident-title", response.runwayOccupied ? `Runway ${flight.runway} occupied` : responseLabels[response.phase]);
      const detail = response.phase === "stopped" ? `Fire and medical response in progress. Escort begins in ${responseTime(response, elapsed)}.`
        : response.phase === "waiting-stand" ? "The aircraft is clear of the runway. Crews will continue when a stand opens."
          : flight.gate ? `Emergency services are escorting the aircraft to stand ${flight.gate}.`
            : "Emergency services are escorting the aircraft off the runway.";
      setText("flight-incident-note", detail);
    } else if (emergency?.status === "landed") {
      setText("flight-incident-title", "Emergency touchdown");
      setText("flight-incident-note", `Rolling to a stop on runway ${flight.runway}.`);
    } else if (emergency) {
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
    const message = drawing ? "Drag from the aircraft or click open radar. Esc cancels."
      : flight?.approachMode === "vector" ? `Heading ${windDirection(Math.round(flight.targetHeading ?? flight.heading) || 360)}.` : "";
    setText("approach-vector-hint", message);
    controls["approach-vector-hint"].hidden = !message;
  }

  function renderRunwayPicker(id, runways, selected) {
    const select = controls[id];
    const key = runways.join(",");
    if (select.dataset.runways !== key) {
      select.dataset.runways = key;
      select.replaceChildren(...runways.map(runway => {
        const option = makeElement("option", "", runway);
        option.value = runway;
        return option;
      }));
    }
    if (select.value !== selected) select.value = selected;
    controls[`${id}-row`].hidden = runways.length < 2;
  }

  function renderApproachOptions(flight, actions, state) {
    const enabled = actions.some(action => action.id === "approach" && action.enabled);
    const canVector = actions.some(action => action.id === "vector" && action.enabled);
    if (vectorFlightId && (!canVector || vectorFlightId !== flight?.id || isTowerSuspended())) map.cancelVector();
    controls["approach-options"].hidden = !enabled;
    if (!enabled) {
      lastApproachSpeed = undefined;
      return;
    }
    const canAssignRunway = actions.some(action => action.id === "arrival-runway" && action.enabled);
    const runways = canAssignRunway ? state.activeRunways.arrival.filter(runway => runway === flight.runway
      || simulation.runwayAvailable(runway)) : [];
    renderRunwayPicker("approach-runway", runways, flight.runway);
    for (const button of controls["approach-choices"].children) {
      if (button.dataset.approach === "circuit") button.hidden = flight.touchAndGoesRemaining === undefined;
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

  function renderTaxiRouteBuilder(flight, plan, runways) {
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

    renderRunwayPicker("taxi-route-runway", runways, plan.runway);
    setText("taxi-route-title", `Build route to runway ${plan.runway}`);
    controls["taxi-undo"].disabled = !plan.steps.length;
    const routeNames = plan.steps.map(step => step.taxiway || (step.kind === "runway" ? `Hold short ${plan.runway}` : step.label));
    const route = routeNames.filter((name, index) => name !== routeNames[index - 1]).join(" → ");
    const distance = plan.distanceMeters > 0 ? ` · ${localNumbers.format(plan.distanceMeters)} m` : "";
    setText("taxi-route-summary", route ? `${route}${distance}` : "Choose the first taxiway or holding point.");
  }

  function renderProgressiveTaxi(flightId, runways) {
    const select = controls["taxi-destination"];
    const destinations = flightId ? map.getTaxiDestinations({ runways })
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
    const reachableRunways = destinations.filter(destination => destination.kind === "runway").map(destination => destination.id);
    overlayOptions.taxiDestinations = flightId ? {
      runways: reachableRunways,
      taxiways: destinations.filter(destination => destination.kind === "taxiway").map(destination => destination.id)
    } : undefined;
    return reachableRunways;
  }

  function issueProgressiveTaxi(destination, focusAfterClearance = false) {
    if (!destination || !selectedFlightId || controls.tower.hidden || isTowerSuspended()) return;
    if (!issueCommand(selectedFlightId, "progressive-taxi", destination)) return;
    taxiDrafts.delete(selectedFlightId);
    renderHud(simulation.getState());
    if (focusAfterClearance) flightStrips.get(selectedFlightId)?.button.focus();
    else controls["airport-map"].focus({ preventScroll: true });
  }

  function issueLandingClearance(flightId, runway) {
    if (flightId !== selectedFlightId || controls.tower.hidden || isTowerSuspended()) return;
    const state = simulation.getState();
    if (!issueCommand(flightId, "land", runway)) return;
    map.cancelVector();
    renderHud(state);
    controls["airport-map"].focus({ preventScroll: true });
  }

  function issueSelectedCommand(command, details) {
    if (!selectedFlightId || controls.tower.hidden || isTowerSuspended()) return false;
    if (!issueCommand(selectedFlightId, command, details)) return false;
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
    if (flightId === selectedFlightId) issueSelectedCommand("vector", heading);
  }

  function toggleVectorDrawing() {
    if (map.cancelVector()) return true;
    const flight = simulation?.getState().flights.find(item => item.id === selectedFlightId);
    return startVectorDrawing(flight);
  }

  function startVectorDrawing(flight) {
    if (controls.tower.hidden || isTowerSuspended()) return false;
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
      ? simulation?.getProgressiveTaxi(selectedFlightId, destination) : undefined;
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
    taxiDrafts.set(selectedFlightId, { key: taxiPlan.key, runway: taxiPlan.runway, stepIds });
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

  function renderClearance(state, occupied = occupiedResponseRunways(state)) {
    const flight = state.flights.find(item => item.id === selectedFlightId);
    renderFlightIncident(flight, state.elapsed);
    renderFlightDeadline(controls["clearance-ground-timer"], flight, state.elapsed);
    const obstruction = flight?.direction === "arrival" && approachStatuses.has(flight.status)
      ? occupied.get(flight.runway) : null;
    controls["clearance-runway-advisory"].hidden = !obstruction;
    setText("clearance-runway-advisory", obstruction
      ? `Runway ${flight.runway} is occupied by ${obstruction.callsign}. Landing while occupied will cause a collision.` : "");
    const actions = flight ? simulation.getActions(flight.id) : [];
    renderApproachOptions(flight, actions, state);
    const canTaxi = actions.some(action => action.id === "taxi" && action.enabled);
    const taxiRunways = renderProgressiveTaxi(canTaxi ? flight.id : undefined, state.activeRunways.departure);
    const draft = taxiDrafts.get(flight?.id);
    const draftRunway = taxiRunways.includes(draft?.runway) ? draft.runway : undefined;
    taxiPlan = canTaxi ? simulation.getTaxiPlan(flight.id, draft?.stepIds, draftRunway) : null;
    if (!state.airportIncident && draft && draft.key !== taxiPlan?.key) {
      taxiDrafts.delete(flight.id);
      if (taxiPlan) {
        taxiPlan = simulation.getTaxiPlan(flight.id, [], draftRunway);
        if (taxiPlan && draftRunway) taxiDrafts.set(flight.id, { key: taxiPlan.key, runway: draftRunway, stepIds: [] });
      }
    }
    renderTaxiRouteBuilder(flight, taxiPlan, taxiRunways);
    overlayOptions.landingRunways = flight?.direction === "arrival" && approachStatuses.has(flight.status)
      ? state.activeRunways.arrival.filter(runway => simulation.canClearLanding(flight.id, runway)) : undefined;
    updateTaxiPreview();
    const blocked = flight?.taxiFollowing ? undefined : actions.find(action => action.reason);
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
      const primary = !["go-around", "hold-taxi", "cancel-takeoff"].includes(action.id)
        && (action.id !== "taxi-in" || flight.direction === "arrival");
      const button = makeElement("button", primary ? "primary-button" : "secondary-button", action.label);
      button.type = "button";
      button.dataset.command = action.id;
      if (action.id === "land") button.setAttribute("aria-describedby", "clearance-runway-advisory");
      if (action.id === "go-around" || action.id === "hold-taxi") {
        button.setAttribute("aria-keyshortcuts", "F");
        const key = makeElement("kbd", "keycap", "F");
        key.setAttribute("aria-hidden", "true");
        button.append(key);
      }
      const routeRequired = action.id === "taxi" && !taxiPlan?.complete;
      button.disabled = !action.enabled || routeRequired;
      if (action.reason || routeRequired) button.title = action.reason || "Build a route to the holding point first.";
      button.addEventListener("click", event => {
        const route = action.id === "taxi" && taxiPlan
          ? { runway: taxiPlan.runway, steps: taxiPlan.steps.map(step => step.id) } : undefined;
        const issued = issueCommand(flight.id, action.id, route);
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
      const highlighted = ["warning", "collision", "incursion", "emergency", "missed", "rejected", "diversion"].includes(entry.kind);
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
      const volume = localStorage.getItem(radioVolumeStorageKey);
      if (volume !== null && Number.isFinite(Number(volume))) controls["radio-volume"].value = volume;
    } catch {
      // Use the defaults when preferences are unavailable.
    }
    radioSpeech.setRadioEffects(controls["radio-effects"].checked);
    updateRadioVolume();
    renderKokoroDownload();
  }

  function saveRadioSpeech() {
    try {
      localStorage.setItem(radioSpeechStorageKey, controls["radio-speech"].checked ? "on" : "off");
      localStorage.setItem(radioVoiceModeStorageKey, preferredRadioVoiceMode);
      localStorage.setItem(radioEffectsStorageKey, controls["radio-effects"].checked ? "on" : "off");
      localStorage.setItem(radioVolumeStorageKey, controls["radio-volume"].value);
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

  function updateRadioVolume() {
    const volume = controls["radio-volume"];
    radioSpeech.setVolume(volume.valueAsNumber / 100);
    setText("radio-volume-value", `${volume.value}%`);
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
    const emergencies = state.flights.filter(flight => flight.emergency && !flight.response && flight.status !== "diverting");
    const first = prioritizedTraffic(emergencies)[0];
    const alert = controls["emergency-alert"];
    alert.hidden = !first;
    if (!first) return;
    alert.dataset.flightId = first.id;
    const time = first.emergency.status === "active" ? emergencyTime(first, state.elapsed)
      : first.emergency.status === "landed" ? `RWY ${first.runway} · Stopping` : "Overdue";
    setText("emergency-alert-text", `Emergency · ${first.callsign} · ${time}`);
  }

  function updateCinematicIncident(state) {
    let flight;
    if (cinematicAircraftIncidents && state && !state.gameOver) {
      const incidents = state.flights.filter(flight => flight.direction === "arrival" && flight.altitude > 0
        && flight.status !== "diverting" && (flight.emergency?.status === "active" || flight.emergency?.status === "expired"));
      flight = incidents.includes(cinematicFlight) ? cinematicFlight
        : incidents.find(flight => flight.emergency.status === "active") ?? incidents[0];
    }
    if (flight === cinematicFlight) return;
    cinematicFlight = flight;
    if (flight) map.focusCinematicFlight(flight);
    else map.clearCinematicFocus();
    syncCinematicMusic(Boolean(flight));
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

    const diverting = state.flights.find(flight => flight.status === "diverting");
    const diversionAlert = controls["diversion-alert"];
    diversionAlert.hidden = !diverting;
    if (diverting) {
      diversionAlert.dataset.flightId = diverting.id;
      setText("diversion-alert-text", `Diversion handoff · ${diverting.callsign} · ${diverting.diversion?.icao || "Alternate airfield"}`);
    }

    const responding = state.flights.find(flight => flight.response?.runwayOccupied)
      || state.flights.find(flight => flight.response);
    const responseAlert = controls["runway-response-alert"];
    responseAlert.hidden = !responding;
    if (responding) {
      const { phase, runwayOccupied } = responding.response;
      const location = runwayOccupied ? `RWY ${responding.runway} occupied` : "Runway response";
      const detail = phase === "stopped" ? responseTime(responding.response, state.elapsed) : responseLabels[phase];
      responseAlert.dataset.flightId = responding.id;
      setText("runway-response-alert-text", `${location} · ${responding.callsign} · ${detail}`);
    }
  }

  function renderAirportIncident(state) {
    const incident = state.airportIncident;
    const vehicle = incident?.vehicle;
    controls["airport-incident-alert"].hidden = !incident;
    controls["airport-incident-detail"].hidden = !vehicle;
    controls["airport-incident-focus"].hidden = !vehicle;
    setText("airport-incident-alert-text", incident ? `Movement hold · ${incident.title}` : "");
    setText("airport-incident-detail", vehicle ? `${vehicle.location} · Recovery crew responding` : "");
    setText("airport-incident-countdown", incident ? `${Math.max(0, Math.ceil(incident.endsAt - state.elapsed))}s` : "");
    const location = vehicle ? ` ${vehicle.location}. Recovery crew responding.` : "";
    setText("airport-incident-announcement", incident
      ? `${incident.title}.${location} Taxiing, takeoffs and landings are on hold.` : "");
    if (vehicle && incident !== lastAirportIncident && !state.gameOver && !cinematicFlight) focusAirportIncident(incident);
    lastAirportIncident = incident;
  }

  function focusAirportIncident(incident) {
    if (window.innerWidth <= 760) {
      const overlayBottom = controls["tutorial-overlay"].getBoundingClientRect().bottom;
      const sidebarTop = controls["tower-sidebar"].getBoundingClientRect().top;
      if (sidebarTop - overlayBottom < 90) {
        controls["traffic-panel"].open = false;
        controls["airport-stats-panel"].open = false;
      }
    }
    map.focusIncident(incident);
  }

  function mountSnowRunwayRows(airport) {
    snowRunwayRows.clear();
    for (const runway of airport.runways) {
      if (runway.ends.length !== 2) continue;
      const key = runway.ends[0].id;
      const label = runway.ends.map(end => end.id).join(" / ");
      const row = makeElement("li", "runway-snow-item");
      row.dataset.runway = key;
      const heading = makeElement("div", "runway-snow-heading");
      const value = makeElement("span", "runway-snow-value");
      heading.append(makeElement("strong", "", label), value);
      const meter = makeElement("progress", "");
      meter.max = 100;
      meter.value = 0;
      meter.setAttribute("aria-label", `Snow buildup on runway ${label}`);
      row.append(heading, meter);
      snowRunwayRows.set(key, { row, label, value, meter, ends: runway.ends });
    }
    controls["runway-snow-list"].replaceChildren(...Array.from(snowRunwayRows.values(), entry => entry.row));
  }

  function snowRunwayClosure(runway) {
    const { status } = simulation.runwaySnowStatus(runway);
    return status === "plowing" ? "Plowing" : status === "closed" ? "Snow closed" : "";
  }

  function renderSnowOperations(state) {
    const { snowPlow, elapsed, activeRunways } = state;
    const active = new Set([...activeRunways.arrival, ...activeRunways.departure]);
    const queued = new Set(snowPlow?.queue);
    const warningThreshold = window.AirstrySimulation.snowClosureThreshold - 15;
    let worst;
    let closed = 0;
    for (const [key, { row, label, value, meter, ends }] of snowRunwayRows) {
      const { amount, status } = simulation.runwaySnowStatus(key);
      const percent = Math.floor(amount);
      const note = status === "plowing" ? "Plowing" : status === "closed" ? "Closed by snow"
        : queued.has(key) ? "Queued" : "";
      const text = `${percent}% snow${note ? ` · ${note}` : ""}`;
      if (value.textContent !== text) value.textContent = text;
      if (meter.value !== percent) meter.value = percent;
      row.dataset.status = status;
      if (ends.some(end => active.has(end.id))) {
        if (status === "closed") closed++;
        if (!worst || amount > worst.amount) worst = { label, amount, status };
      }
    }

    const plowRunway = snowRunwayRows.get(snowPlow?.runway ?? snowPlow?.queue[0])?.label;
    const seconds = snowPlow?.runway ? Math.max(0, Math.ceil(snowPlow.endsAt - elapsed)) : null;
    const plowStatus = snowPlow?.runway ? `Plowing runway ${plowRunway}`
      : snowPlow ? `Plow waiting for runway ${plowRunway}` : "";
    const countdown = seconds === null ? "" : `${seconds}s`;
    const quote = simulation.snowPlowQuote();
    setText("snow-plow-order", `Plow runways · ${money.format(quote.cost)}`);
    controls["snow-plow-order"].disabled = !quote.enabled;
    setText("snow-plow-status", plowStatus ? `${plowStatus}${countdown ? ` · ${countdown}` : ""}.`
      : quote.reason || "One runway closes at a time for up to 60 simulated seconds.");

    const notice = plowStatus || (closed > 1 ? `Snow closed ${closed} active runways`
      : closed ? `Runway ${worst.label} closed by snow`
        : worst?.amount >= warningThreshold ? `Snow buildup · Runway ${worst.label}` : "");
    const detail = countdown || (!plowStatus && !closed && notice ? `${Math.floor(worst.amount)}%` : "");
    controls["snow-runway-alert"].hidden = !notice;
    setText("snow-runway-alert-text", notice);
    setText("snow-runway-countdown", detail);
    setText("snow-runway-announcement", notice);
  }

  function renderDebrisOperations(state) {
    const reports = Object.entries(state.runwayDebris).map(([key, { phase }]) => ({
      key, phase, label: snowRunwayRows.get(key)?.label ?? key,
      quote: phase === "spotted" ? simulation.debrisCleanupQuote(key) : null
    }));
    const signature = JSON.stringify(reports);
    if (signature !== lastDebrisOperations) {
      lastDebrisOperations = signature;
      const items = reports.map(({ key, phase, label, quote }) => {
        const item = makeElement("li", "runway-debris-item");
        item.dataset.phase = phase;
        item.append(makeElement("strong", "runway-snow-heading", `Runway ${label}`),
          makeElement("span", "runway-debris-status", debrisPhaseLabels[phase]));
        if (quote) {
          const cost = money.format(quote.cost);
          const button = makeElement("button", "primary-button", `Dispatch cleanup · ${cost}`);
          button.type = "button";
          button.dataset.debrisRunway = key;
          button.disabled = !quote.enabled;
          button.setAttribute("aria-label", `Dispatch cleanup for runway ${label}. Cost ${cost}.`);
          item.append(button);
          if (quote.reason) item.append(makeElement("p", "panel-note", quote.reason));
        }
        return item;
      });
      controls["runway-debris-list"].replaceChildren(...items);
      controls["runway-debris-list"].hidden = !items.length;
      controls["runway-debris-empty"].hidden = Boolean(items.length);
    }
    const [first] = reports;
    const other = reports.length > 1 ? ` (+${reports.length - 1})` : "";
    const notice = first ? `${first.phase === "spotted" ? "Debris on runway" : "Debris cleanup · Runway"} ${first.label}${other}` : "";
    controls["debris-runway-alert"].hidden = !first;
    setText("debris-runway-alert-text", notice);
    setText("debris-runway-announcement", notice);
  }

  function contractNotices(icao) {
    const airport = progression.airportState(icao);
    if (!airport) return [];
    return Object.values(airport.airlines).flatMap(({ key, name, status, contract }) => {
      if (status === "expired") return [{ key: `${icao}/${key}/expired`, name }];
      if (!contract || contract.renewal) return [];
      const remaining = contract.expiresAt - airport.elapsed;
      return remaining <= contractNoticeWindow ? [{ key: `${icao}/${key}/${contract.expiresAt}`, name, remaining }] : [];
    });
  }

  function renderContractAlerts(state) {
    const notices = contractNotices(state.airport.icao);
    for (const key of dismissedContractNotices) {
      if (!notices.some(notice => notice.key === key)) dismissedContractNotices.delete(key);
    }

    const visible = notices.filter(notice => !dismissedContractNotices.has(notice.key));
    const expiring = visible.filter(notice => notice.remaining !== undefined).sort((a, b) => a.remaining - b.remaining);
    const expired = visible.filter(notice => notice.remaining === undefined);
    const messages = [];
    if (expiring.length) {
      const [next] = expiring;
      const extra = expiring.length > 1 ? ` (+${expiring.length - 1})` : "";
      messages.push(`${next.name} lease expires in ${formatElapsed(Math.ceil(next.remaining))}${extra}`);
    }
    if (expired.length) {
      const extra = expired.length > 1 ? ` (+${expired.length - 1})` : "";
      messages.push(`${expired[0].name} lease expired${extra}`);
    }

    controls["contract-alert"].hidden = !visible.length;
    setText("contract-alert-text", messages.join(" · "));
    setText("contract-alert-status", visible.map(notice => `${notice.name} lease ${notice.remaining === undefined ? "expired." : "expires soon."}`).join(" "));
  }

  function renderRunwayMaintenanceAlert(state) {
    const notices = progression.runwaysNearClosure(state.airport.icao);
    const [first] = notices;
    controls["runway-maintenance-alert"].hidden = !first;
    const message = ({ label, closed }) => `Runway ${label} ${closed ? "closed for maintenance" : "nearing closure"}`;
    if (first) {
      const extra = notices.length > 1 ? ` (+${notices.length - 1})` : "";
      setText("runway-maintenance-alert-text", `${message(first)} · ${Math.floor(first.condition)}%${extra}`);
    }
    setText("runway-maintenance-alert-status", notices.map(notice => `${message(notice)}.`).join(" "));
  }

  function occupiedResponseRunways(state) {
    const occupied = new Map();
    for (const flight of state.flights) {
      if (!flight.response?.runwayOccupied) continue;
      const runway = state.airport.runways.find(runway => runway.ends.some(end => end.id === flight.runway));
      for (const end of runway?.ends || []) occupied.set(end.id, flight);
    }
    return occupied;
  }

  function renderOperatingConditions(state, occupied) {
    const airport = state.airport.icao;
    const notices = [];
    for (const flight of new Set(occupied.values())) notices.push(`Runway ${flight.runway} occupied by ${flight.callsign}. Landing while occupied will cause a collision.`);
    for (const runway of new Set([...state.activeRunways.arrival, ...state.activeRunways.departure])) {
      const status = progression.runwayStatus(airport, runway);
      if (status !== "good") notices.push(`Runway ${runway} ${status === "closed" ? "closed" : "needs maintenance"}.`);
    }
    for (const role of runwayRoles) {
      for (const input of controls[`${role}-runway`].querySelectorAll("input")) {
        const closed = progression.runwayStatus(airport, input.value) === "closed";
        const debris = simulation.runwayDebrisClosureReason(input.value);
        const note = debris ? "Debris" : closed ? "Closed" : snowRunwayClosure(input.value) || (occupied.has(input.value) ? "Occupied" : "");
        const tile = input.closest("label");
        const detail = tile.querySelector(".setup-tile-detail");
        if (detail.textContent !== note) detail.textContent = note;
        detail.hidden = !note;
        tile.classList.toggle("is-warning", Boolean(note));
      }
    }
    if (simulation.gaWeatherRestricted()) notices.push("VFR traffic paused due to weather. IFR aircraft can still operate.");
    controls["runway-condition-note"].hidden = !notices.length;
    setText("runway-condition-note", notices.join(" "));
  }

  function renderProfile() {
    const profile = progression.profile;
    const { rank, nextRank, completed, target } = progression.profileProgress();
    setText("profile-rank", rank);
    setText("profile-progress-note", nextRank ? `${target - completed} more movements to ${nextRank}.` : `${completed} successful movements.`);
    setText("profile-balance", money.format(profile.balance));
    setText("profile-landings", profile.landings);
    setText("profile-departures", profile.departures);
    setText("profile-incursions", profile.incursions);
    setText("profile-airports", profile.managedAirports.length);
    controls["delete-profile"].hidden = towerMode === "custom" || !hasSavedProfile;
  }

  function renderProfileAchievements() {
    const achievements = progression.profileAchievements();
    controls["achievements-cheats-note"].hidden = !progression.profile.cheatsUsed;
    setText("profile-achievement-count", `${achievements.filter(achievement => achievement.earned).length} of ${achievements.length} earned`);
    const rows = achievements.map(({ category, current, target, airport, earned }) => {
      const row = makeElement("li", "profile-achievement");
      row.dataset.earned = earned;
      let title;
      let detail;
      if (category === "takeoffs") {
        title = `${localNumbers.format(target)} takeoffs`;
        detail = `${localNumbers.format(Math.min(current, target))} / ${localNumbers.format(target)}`;
      } else if (category === "earnings") {
        title = `${money.format(target)} earned`;
        detail = `${money.format(Math.min(current, target))} / ${money.format(target)}`;
      } else if (category === "contracts") {
        title = "All airline contracts";
        detail = airport ? `${current} / ${target} airlines at ${airport}` : "Manage an airport with airline leases.";
      } else {
        title = "Perfect reputation";
        detail = `Best airport reputation · ${current} / ${target}`;
      }
      const content = makeElement("div", "profile-achievement-content");
      const heading = makeElement("div", "profile-achievement-heading");
      heading.append(makeElement("strong", "", title));
      if (earned) heading.append(makeElement("span", "profile-achievement-earned", "Earned"));
      content.append(heading, makeElement("span", "profile-achievement-progress", detail));
      if (category === "contracts") {
        content.append(makeElement("span", "profile-achievement-progress", "Lease to every airline at one airport over time."));
      }
      row.append(makeIcon(earned ? "check" : "star"), content);
      return row;
    });
    controls["profile-achievements"].replaceChildren(...rows);
  }

  function chartElement(tag, attributes, text) {
    const element = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function renderIncomeChart(profile) {
    const interval = 120;
    const currentPeriod = Math.floor(profile.elapsed / interval);
    const firstPeriod = Math.max(0, currentPeriod - 5);
    const totals = Array.from({ length: currentPeriod - firstPeriod + 1 }, () => 0);
    for (const { time, amount } of profile.incomeHistory) {
      const index = Math.floor(time / interval) - firstPeriod;
      if (index >= 0 && index < totals.length) totals[index] += amount;
    }
    const ceiling = Math.max(1000, Math.ceil(Math.max(...totals) / 1000) * 1000);
    const x = index => 72 + 390 * (index + 0.5) / totals.length;
    const y = amount => 125 - 104 * amount / ceiling;
    const children = [0, ceiling / 2, ceiling].flatMap(amount => [
      chartElement("line", { class: "finance-chart-grid", x1: 72, x2: 462, y1: y(amount), y2: y(amount) }),
      chartElement("text", { class: "finance-chart-label", x: 62, y: y(amount) + 4, "text-anchor": "end" }, money.format(amount))
    ]);
    children.push(chartElement("polyline", {
      class: "finance-chart-line", points: totals.map((amount, index) => `${x(index)},${y(amount)}`).join(" ")
    }));
    totals.forEach((amount, index) => {
      const point = chartElement("circle", { class: "finance-chart-point", cx: x(index), cy: y(amount), r: 4 });
      point.append(chartElement("title", {}, `${formatElapsed((firstPeriod + index) * interval)} · ${money.format(amount)}`));
      children.push(point, chartElement("text", { class: "finance-chart-label", x: x(index), y: 150, "text-anchor": "middle" },
        formatElapsed((firstPeriod + index) * interval)));
    });
    controls["finance-chart"].replaceChildren(...children);
    setText("finance-chart-summary", `Income per two simulated minutes. ${money.format(totals.at(-1))} in the current interval.`);
  }

  function renderFinances() {
    const profile = progression.profile;
    const state = simulation.getState();
    const snapshot = progression.snapshot(state.airport.icao);
    setText("finance-balance", money.format(profile.balance));
    setText("finance-income", money.format(profile.income));
    setText("finance-expenses", money.format(profile.expenses));
    setText("finance-forecast-airport", `${snapshot.name} · ${snapshot.icao}`);
    renderOperatingForecast("finance-forecast", snapshot, state.activeRunways);
    renderIncomeChart(profile);
    const transactions = [...profile.transactions].reverse().slice(0, 20);
    controls["finance-empty"].hidden = Boolean(transactions.length);
    const rows = transactions.map(({ time, note, amount, airport }) => {
      const row = makeElement("li", "finance-transaction");
      const copy = makeElement("span", "finance-transaction-copy");
      copy.append(makeElement("span", "", note), makeElement("small", "", `${airport} · ${formatElapsed(time)}`));
      row.dataset.tone = amount >= 0 ? "good" : "bad";
      row.append(copy, makeElement("strong", "", signedMoney(amount)));
      return row;
    });
    controls["finance-transactions"].replaceChildren(...rows);
  }

  function economyItem(title, detail, badge, tone = "good") {
    const item = makeElement("li", "economy-item");
    const heading = makeElement("div", "economy-item-heading");
    heading.append(makeElement("strong", "", title));
    if (badge) {
      const status = makeElement("span", "economy-badge", badge);
      status.dataset.tone = tone;
      heading.append(status);
    }
    const actions = makeElement("div", "economy-item-actions");
    item.append(heading, makeElement("p", "economy-item-details", detail), actions);
    return { item, actions };
  }

  function economyButton(label, action, key, disabled = false) {
    const button = makeElement("button", "secondary-button", label);
    button.type = "button";
    button.dataset.economyAction = action;
    button.dataset.key = key;
    button.disabled = disabled;
    return button;
  }

  function renderOperatingForecast(prefix, snapshot, activeRunways) {
    const closed = !progression.runwayOperationsAvailable(snapshot.icao, activeRunways);
    const net = (closed ? 0 : snapshot.gateRent + snapshot.shopIncome) - snapshot.staffWage;
    setText(`${prefix}-net`, money.format(net));
    controls[`${prefix}-net`].dataset.tone = net < 0 ? "bad" : "good";
    setText(`${prefix}-interval`, `Every ${snapshot.paymentInterval / 60} simulated min`);
    setText(`${prefix}-gates`, money.format(snapshot.gateRent));
    setText(`${prefix}-shops`, money.format(snapshot.shopIncome));
    setText(`${prefix}-wages`, money.format(snapshot.staffWage ? -snapshot.staffWage : 0));
    controls[`${prefix}-note`].hidden = !closed;
    setText(`${prefix}-note`, "Gate rent and shop income pause if arrivals or departures have no open runway. Crew wages continue.");
  }

  function economyMetrics(entries) {
    const metrics = makeElement("dl", "economy-card-metrics");
    for (const [label, value] of entries) {
      const entry = makeElement("div", "");
      entry.append(makeElement("dt", "", label), makeElement("dd", "", value));
      metrics.append(entry);
    }
    return metrics;
  }

  function reputationImpact(points) {
    return points ? `${points > 0 ? "+" : ""}${points} pts` : "No change";
  }

  function impactTone(points) {
    return points > 0 ? "good" : points < 0 ? "bad" : "";
  }

  function airlineAction(airline, label, action, disabled = false) {
    const button = economyButton(label, action, airline.key, disabled);
    button.setAttribute("aria-label", `${label} with ${airline.name}`);
    return button;
  }

  function airlineRelationshipButton(airline, label) {
    const button = economyButton(label, "relationship", airline.key);
    button.setAttribute("aria-label", `Relationship history for ${airline.name}, ${airline.reputation} out of 100`);
    button.setAttribute("aria-haspopup", "dialog");
    button.setAttribute("aria-controls", "airline-relationship-dialog");
    return button;
  }

  function showAirlineRelationship(icao, key) {
    const airline = progression.snapshot(icao)?.airlines.find(item => item.key === key);
    if (!airline) return;
    setText("airline-relationship-name", `${airline.name} · ${airline.prefix}`);
    setText("airline-relationship-score", `${airline.reputation} / 100`);
    const changes = [...(airline.relationshipHistory ?? [])].reverse();
    controls["airline-relationship-empty"].hidden = Boolean(changes.length);
    controls["airline-relationship-history"].replaceChildren(...changes.map(({ time, before, after, reason }) => {
      const points = after - before;
      const row = makeElement("li", "");
      const copy = makeElement("span", "finance-transaction-copy");
      copy.append(makeElement("span", "", reason), makeElement("small", "", `${formatElapsed(time)} airport time · ${before} → ${after}`));
      row.dataset.tone = impactTone(points);
      row.append(copy, makeElement("strong", "", `${points > 0 ? "+" : "−"}${Math.abs(points)} pts`));
      return row;
    }));
    const dialog = controls["airline-relationship-dialog"];
    dialog.showModal();
    dialog.scrollTop = 0;
  }

  function airlineCooldownLabel(airline) {
    return { withdrawn: "You walked away", "airline-walked": "Airline walked away", cancelled: "Contract cancelled" }[airline.cooldownReason] || "Cooldown";
  }

  function airlineMarketRow(snapshot, airline, balance) {
    const row = makeElement("tr", "");
    const carrier = makeElement("th", "airline-market-carrier");
    carrier.scope = "row";
    carrier.append(makeElement("span", "airline-market-ticker", airline.prefix), makeElement("strong", "", airline.name));
    const metric = (label, text, tone = "") => {
      const cell = makeElement("td", "", text);
      cell.dataset.label = label;
      if (tone) cell.dataset.tone = tone;
      return cell;
    };
    const quote = progression.quoteLease(snapshot.icao, airline.key, snapshot.bidMaxPercent, "bid");
    const actions = makeElement("td", "airline-market-actions");
    const coolingDown = airline.cooldownRemaining > 0;
    const continuing = airline.negotiation && airline.negotiation.status !== "walked";
    const bidStatus = airline.status === "expired" ? "Expired" : "Open to bids";
    const status = coolingDown ? airlineCooldownLabel(airline) : continuing ? "In talks" : bidStatus;
    const badge = makeElement("span", "economy-badge", status);
    badge.dataset.tone = coolingDown ? "warning" : continuing ? "" : "good";
    actions.append(badge);
    if (coolingDown) {
      actions.append(makeElement("small", "", `Reopens in ${formatElapsed(Math.ceil(airline.cooldownRemaining))}`));
      if (airline.negotiation?.status === "walked") actions.append(airlineAction(airline, "View talks", airline.negotiation.kind));
    } else if (continuing) {
      actions.append(airlineAction(airline, "Continue talks", airline.negotiation.kind));
    } else {
      const leasesFull = snapshot.activeContracts >= snapshot.leaseCapacity;
      const cannotAffordLease = fee => snapshot.activeContracts > 0 && balance < fee;
      actions.append(airlineAction(airline, "Open talks", "bid", leasesFull || cannotAffordLease(airline.signingFee)));
      if (airline.status === "expired") {
        actions.append(airlineAction(airline, "Negotiate renewal", "renew", leasesFull || cannotAffordLease(airline.renewFee)));
      }
    }
    const relationship = metric("Relationship", "");
    const relationshipButton = airlineRelationshipButton(airline, `${airline.reputation} / 100`);
    relationshipButton.className = "text-button airline-market-relationship";
    relationship.append(relationshipButton);
    row.append(carrier, metric("Standing", `${airline.standing} / 100`), relationship,
      metric("Airport impact", reputationImpact(airline.airportImpact), impactTone(airline.airportImpact)),
      metric(`Rent / ${snapshot.paymentInterval / 60} min`, money.format(quote.rent)), metric("Net per term", money.format(quote.net)), actions);
    return row;
  }

  function renderAirportManagement() {
    const state = simulation.getState();
    const snapshot = progression.snapshot(state.airport.icao);
    const { balance } = progression.profile;
    const interval = snapshot.paymentInterval / 60;
    setText("airport-heading", `${snapshot.name} · ${snapshot.icao}`);
    setText("airport-balance", money.format(balance));
    setText("airport-reputation", `${snapshot.reputation} / 100`);
    controls["airport-reputation-meter"].value = snapshot.reputation;
    const { capacity } = snapshot;
    controls["airport-capacity-panel"].hidden = !capacity;
    if (capacity) {
      setText("airport-capacity-rate", localNumbers.format(capacity.passengersPerHour));
      setText("airport-capacity-terminals", localNumbers.format(capacity.terminals));
      setText("airport-capacity-parking", localNumbers.format(capacity.parkingSpaces));
      setText("airport-capacity-rent", `+${capacity.rentPremiumPercent}%`);
      const points = capacity.relationshipBonus === 1 ? "point" : "points";
      setText("airport-capacity-impact", `Capacity adds ${capacity.relationshipBonus} ${points} to airline relationships. The rent premium applies to new and renewed leases.`);
    }
    renderOperatingForecast("airport-operating", snapshot, state.activeRunways);
    setText("airport-lease-capacity", snapshot.leaseCapacity ? `${snapshot.activeContracts} of ${snapshot.leaseCapacity} airline leases active` : "");
    controls["airport-runways"].replaceChildren(...snapshot.runways.map(runway => {
      const status = { good: "Open", poor: "Worn", closed: "Closed" }[runway.status];
      const tone = { good: "good", poor: "warning", closed: "bad" }[runway.status];
      const { item, actions } = economyItem(`Runway ${runway.label}`, `${Math.floor(runway.condition)}% condition`, status, tone);
      const meter = makeElement("meter", "");
      meter.max = 100;
      meter.low = snapshot.closedThreshold;
      meter.high = snapshot.poorThreshold;
      meter.optimum = 100;
      meter.value = runway.condition;
      meter.setAttribute("aria-label", `Runway ${runway.label} condition`);
      actions.before(meter);
      if (runway.condition < 100) actions.append(runwayRepairControls(snapshot, runway));
      return item;
    }));
    const shop = economyItem("Terminal shops", `${snapshot.shops} of ${snapshot.maxShops} open`);
    shop.actions.before(economyMetrics([[`Income / ${interval} min`, money.format(snapshot.shopIncome)]]));
    shop.actions.append(economyButton(`Open shop · ${money.format(snapshot.shopPrice)}`, "shop", "",
      snapshot.shops >= snapshot.maxShops || balance < snapshot.shopPrice));
    const staff = economyItem("Maintenance crews", `${snapshot.staff} of ${snapshot.maxStaff} hired. Crews slow runway wear.`);
    staff.actions.before(economyMetrics([[`Wages / ${interval} min`, money.format(snapshot.staffWage)]]));
    staff.actions.append(economyButton(`Hire crew · ${money.format(snapshot.staffPrice)}`, "staff", "",
      snapshot.staff >= snapshot.maxStaff || balance < snapshot.staffPrice));
    controls["airport-investments"].replaceChildren(shop.item, staff.item);

    const contracts = [];
    const offers = [];
    for (const airline of snapshot.airlines) {
      if (!airline.contract) {
        offers.push(airlineMarketRow(snapshot, airline, balance));
        continue;
      }
      const reputation = `Relationship ${airline.reputation} / 100`;
      const title = `${airline.name} · ${airline.prefix}`;
      const continuing = airline.negotiation && airline.negotiation.status !== "walked";
      const { rent, remaining, nextPaymentIn, remainingRevenue, renewal } = airline.contract;
      const { item, actions } = economyItem(title,
        `${reputation} · Next payment ${formatElapsed(Math.ceil(nextPaymentIn))} · Expires ${formatElapsed(Math.ceil(remaining))}`,
        renewal ? "Renewal signed" : continuing ? "In talks" : "Active");
      actions.before(economyMetrics([[`Rent / ${interval} min`, money.format(rent)], ["Remaining gate rent", money.format(remainingRevenue)],
        ["Carrier standing", `${airline.standing} / 100`]]));
      if (renewal) {
        actions.before(makeElement("p", "economy-item-details",
          `Next term pays ${money.format(renewal.rent)} every ${interval} min, starting when this term ends.`));
      } else if (airline.cooldownRemaining > 0) {
        actions.append(makeElement("small", "", `${airlineCooldownLabel(airline)} · Renewal talks reopen in ${formatElapsed(Math.ceil(airline.cooldownRemaining))}`));
        if (airline.negotiation?.status === "walked") actions.append(airlineAction(airline, "View talks", "renew"));
      } else {
        actions.append(airlineAction(airline, continuing ? "Continue talks" : "Negotiate renewal", "renew", !continuing && balance < airline.renewFee));
      }
      actions.append(airlineRelationshipButton(airline, "Relationship history"));
      contracts.push(item);
    }
    controls["airport-contracts"].replaceChildren(...(contracts.length ? contracts : [makeElement("li", "economy-empty", "No active gate leases.")]));
    controls["airport-bids-button"].hidden = !offers.length;
    if (!offers.length) {
      const emptyRow = makeElement("tr", "airline-market-empty");
      const empty = makeElement("td", "economy-empty", "No airline offers at this airport.");
      empty.colSpan = 7;
      emptyRow.append(empty);
      offers.push(emptyRow);
    }
    controls["airport-offers"].replaceChildren(...offers);
  }

  function runwayRepairControls(snapshot, runway) {
    const repair = makeElement("div", "runway-repair");
    const label = makeElement("label", "runway-repair-target");
    const condition = makeElement("span", "runway-repair-value");
    condition.setAttribute("aria-hidden", "true");
    const target = makeElement("input", "");
    target.type = "range";
    target.min = Math.floor(runway.condition) + 1;
    target.max = 100;
    const reopeningCondition = snapshot.closedThreshold + 1;
    target.value = runway.status === "closed" ? reopeningCondition : Math.min(100, Math.floor(runway.condition) + 10);
    target.setAttribute("aria-label", `Repair target for runway ${runway.label}`);
    label.append(makeElement("span", "", "Target condition"), condition, target);

    const button = economyButton("Repair", "repair", runway.key);
    const preview = makeElement("small", "runway-repair-preview");
    repair.append(label, button, preview);

    function updateQuote() {
      const quote = progression.runwayRepairQuote(snapshot.icao, runway.key, target.valueAsNumber);
      condition.textContent = `${target.value}%`;
      target.setAttribute("aria-valuetext", `${target.value} percent`);
      button.disabled = !quote.ok || !quote.affordable;
      if (!quote.ok) {
        button.textContent = "Repair";
        preview.textContent = quote.message;
        preview.hidden = false;
        return;
      }
      button.dataset.targetCondition = quote.targetCondition;
      button.textContent = `Repair · ${money.format(quote.cost)}`;
      const outcome = quote.status === "closed" ? `Reopens at ${reopeningCondition}%.`
        : runway.status === "closed" ? "Reopens the runway." : "";
      preview.textContent = [outcome, quote.affordable ? "" : "Insufficient funds."].filter(Boolean).join(" ");
      preview.hidden = !preview.textContent;
    }

    updateQuote();
    target.addEventListener("input", updateQuote);
    return repair;
  }

  function showProgressionDialog(id) {
    dismissTowerSettings();
    if (id === "profile-dialog") {
      if (controls.tower.hidden) refreshInactiveProfile();
      controls["profile-name"].value = progression.profile.name;
      const unavailable = towerMode === "custom" ? customStorageUnavailable : profileStorageUnavailable;
      setText("profile-feedback", unavailable ? "Progress cannot be saved in this browser." : "");
      controls["profile-feedback"].hidden = !unavailable;
      renderProfile();
    } else if (id === "achievements-dialog") {
      renderProfileAchievements();
    } else if (id === "finances-dialog") {
      renderFinances();
    } else {
      controls["airport-feedback"].hidden = true;
      renderAirportManagement();
    }
    controls[id].showModal();
    if (!controls.tower.hidden) renderTransport(simulation.getState());
  }

  function showAirportResult(result) {
    if (result.ok) {
      renderAirportManagement();
      renderHud(simulation.getState());
    }
    showAirportFeedback(result);
  }

  function showAirportFeedback(result) {
    const feedback = controls["airport-feedback"];
    feedback.hidden = false;
    feedback.dataset.tone = result.ok ? "good" : "bad";
    setText("airport-feedback", result.message);
    feedback.focus();
  }

  function negotiationData() {
    const { icao, key } = negotiationView;
    const snapshot = progression.snapshot(icao);
    return { snapshot, airline: snapshot.airlines.find(item => item.key === key) };
  }

  function openNegotiation(key, kind) {
    const icao = simulation.getState().airport.icao;
    negotiationView = { icao, key, kind };
    const { snapshot, airline } = negotiationData();
    const existing = airline.negotiation;
    if (existing) negotiationView.kind = existing.kind;
    const offer = controls["negotiation-offer"];
    offer.min = snapshot.bidMinPercent;
    offer.max = snapshot.bidMaxPercent;
    const currentRent = kind === "renew" ? airline.contract?.rent : null;
    const openingOffer = currentRent ? Math.round(100 * currentRent / airline.baseRent) : snapshot.bidMaxPercent;
    offer.value = existing?.playerPercent ?? Math.min(snapshot.bidMaxPercent, Math.max(snapshot.bidMinPercent, openingOffer));
    controls["airport-management-dialog"].close();
    renderNegotiation();
    const dialog = controls["negotiation-dialog"];
    dialog.showModal();
    dialog.scrollTop = 0;
    const history = controls["negotiation-history"];
    history.scrollTop = history.scrollHeight;
  }

  function renderNegotiationHistory(airline, talk, readingPosition) {
    const row = (side, author, text) => {
      const item = makeElement("li", "");
      item.dataset.side = side;
      const avatar = makeElement("span", "negotiation-avatar");
      avatar.append(makeIcon(side === "player" ? "headset" : "takeoff"));
      const message = makeElement("div", "negotiation-message");
      message.append(makeElement("strong", "", author), makeElement("p", "", text));
      item.append(avatar, message);
      return item;
    };
    const history = talk?.history ?? [];
    const entries = history.flatMap((exchange, index) => {
      const rent = percent => money.format(Math.round((talk.baseRent ?? airline.baseRent) * percent / 100));
      const yourOffer = row("player", "You", `Proposed ${rent(exchange.playerPercent)} per payment.`);
      if (negotiationView.waiting && index === history.length - 1) return [yourOffer];
      if (exchange.status === "walked") return [yourOffer, row("airline", airline.name, "We’re ending negotiations for now.")];
      const proposal = `${rent(exchange.airlinePercent)} per payment.`;
      const response = exchange.status === "agreement" ? `Ready to sign at ${proposal}`
        : exchange.status === "final" ? `Our final offer is ${proposal}` : `We can offer ${proposal}`;
      return [yourOffer, row("airline", airline.name, response)];
    });
    const list = controls["negotiation-history"];
    list.parentElement.hidden = !entries.length;
    list.replaceChildren(...entries);
    list.scrollTop = readingPosition ?? list.scrollHeight;
  }

  function renderNegotiationQuote(snapshot, airline, talk) {
    const period = snapshot.paymentInterval / 60;
    const offer = controls["negotiation-offer"].valueAsNumber;
    const yourQuote = progression.quoteLease(snapshot.icao, airline.key, offer, negotiationView.kind);
    const walkRisk = negotiationView.waiting ? null : progression.quoteWalkAwayRisk(snapshot.icao, airline.key, offer);
    controls["negotiation-risk"].hidden = walkRisk === null;
    if (walkRisk !== null) setText("negotiation-risk", `${Math.round(walkRisk * 100)}% walk-away risk for this offer`);
    const terms = negotiationView.waiting || !talk ? yourQuote : talk.status === "walked" ? null : talk;
    controls["negotiation-terms"].hidden = !terms;
    if (terms) {
      const heading = negotiationView.signed ? "Signed terms" : talk && !negotiationView.waiting ? "Airline terms" : "Your proposed terms";
      setText("negotiation-terms-title", heading);
      setText("negotiation-payment-interval", `Every ${period} simulated min`);
      setText("negotiation-rent", money.format(terms.rent));
      setText("negotiation-term", `${snapshot.contractTerm / 60} simulated min`);
      setText("negotiation-gross", money.format(terms.gross));
      setText("negotiation-fee", money.format(terms.fee));
      setText("negotiation-net", money.format(terms.net));
      const impact = negotiationView.signedImpact ?? airline.airportImpact;
      setText("negotiation-impact", reputationImpact(impact));
      controls["negotiation-impact"].dataset.tone = impactTone(impact);
    }
    setText("negotiation-offer-hint", yourQuote ? `${money.format(yourQuote.rent)} / ${period} min · ${money.format(yourQuote.net)} net per lease`
      : `Enter a whole percentage from ${snapshot.bidMinPercent} to ${snapshot.bidMaxPercent}.`);
  }

  function renderNegotiation() {
    const { snapshot, airline } = negotiationData();
    const { waiting, signed, message, error } = negotiationView;
    const talk = signed ?? airline.negotiation;
    const ended = talk?.status === "walked";
    const canCounter = !signed && (!talk || talk.status === "counter");
    const history = controls["negotiation-history"];
    const atLatestMessage = history.scrollTop + history.clientHeight >= history.scrollHeight - 8;
    const readingPosition = atLatestMessage ? null : history.scrollTop;
    setText("negotiation-title", airline.name);
    setText("negotiation-airport", `${snapshot.name} · ${snapshot.icao}`);
    setText("negotiation-airline", `${airline.prefix} · Standing ${airline.standing} / 100`);
    setText("negotiation-reputation", `Airport reputation ${snapshot.reputation} / 100 · Relationship ${airline.reputation} / 100`);
    setText("negotiation-round", talk ? `Round ${talk.round} of ${talk.maxRounds}` : `Up to ${airline.maxRounds} rounds`);
    const status = message || ({
      counter: "The airline has countered.",
      agreement: "The airline is ready to sign.",
      final: "The airline has made its final offer.",
      walked: `The airline walked away. Talks reopen in ${formatElapsed(Math.ceil(airline.cooldownRemaining))} of tower time.`
    }[talk?.status] || "Send an opening offer to start talks.");
    setText("negotiation-status", status);
    controls["negotiation-status"].hidden = !!waiting;
    controls["negotiation-status"].dataset.tone = error || ended ? "bad" : "";
    controls["negotiation-wait"].hidden = !waiting;
    controls["negotiation-form"].hidden = !canCounter && !waiting;
    controls["negotiation-offer"].disabled = waiting || !canCounter;
    controls["negotiation-send"].disabled = waiting || !canCounter;
    setText("negotiation-send", waiting ? "Waiting for reply…" : talk ? "Send counteroffer" : "Send opening offer");
    controls["negotiation-accept"].hidden = !talk || !!signed || ended;
    controls["negotiation-accept"].disabled = waiting;
    controls["negotiation-withdraw"].hidden = !!signed;
    controls["negotiation-withdraw"].disabled = waiting;
    setText("negotiation-withdraw", !talk || ended ? "Back to airport" : "Walk away");
    controls["negotiation-result"].hidden = !signed;
    controls["negotiation-done"].hidden = !signed;
    renderNegotiationQuote(snapshot, airline, talk);
    renderNegotiationHistory(airline, talk, readingPosition);
  }

  function submitNegotiationOffer() {
    const view = negotiationView;
    if (!view || view.waiting || view.signed) return;
    const { airline } = negotiationData();
    const offer = controls["negotiation-offer"].valueAsNumber;
    const { icao, key, kind } = view;
    const result = airline.negotiation ? progression.counterOffer(icao, key, offer)
      : kind === "renew" ? progression.renew(icao, key, offer) : progression.bid(icao, key, offer);
    view.error = !result.ok;
    view.message = result.ok ? "" : result.message;
    if (!result.ok) {
      renderNegotiation();
      return;
    }
    const reply = negotiationData().airline.negotiation;
    view.waiting = true;
    renderNegotiation();
    view.responseTimer = window.setTimeout(() => {
      if (negotiationView !== view || !controls["negotiation-dialog"].open) return;
      view.waiting = false;
      renderNegotiation();
      controls["negotiation-status"].focus({ preventScroll: true });
    }, reducedMotion.matches ? 0 : reply.responseDelay);
  }

  function signNegotiation() {
    const view = negotiationView;
    if (!view || view.waiting || view.signed) return;
    const { airline, snapshot } = negotiationData();
    const result = progression.acceptOffer(view.icao, view.key);
    view.message = result.message;
    view.error = !result.ok;
    if (result.ok) {
      view.signed = airline.negotiation;
      view.signedImpact = result.airportImpact;
      const period = snapshot.paymentInterval / 60;
      const starts = airline.contract ? "starting when the current term ends" : "during the lease";
      const impact = result.airportImpact ? ` Airport reputation ${reputationImpact(result.airportImpact)}.` : "";
      view.message += impact;
      setText("negotiation-result-title", view.kind === "renew" ? "Renewal signed" : "Lease signed");
      setText("negotiation-result-detail", `${airline.name} will pay ${money.format(view.signed.rent)} every ${period} simulated min ${starts}.${impact}`);
    }
    renderNegotiation();
    if (result.ok) controls["negotiation-done"].focus();
  }

  function leaveNegotiation() {
    const view = negotiationView;
    if (!view || view.waiting || view.signed) return;
    const { airline } = negotiationData();
    if (airline.negotiation && airline.negotiation.status !== "walked") {
      const result = progression.withdrawBid(view.icao, view.key);
      if (!result.ok) {
        view.error = true;
        view.message = result.message;
        renderNegotiation();
        return;
      }
      const { cooldownRemaining } = negotiationData().airline;
      view.walkedAway = { ...result, message: `You walked away from ${airline.name}. Talks reopen in ${formatElapsed(Math.ceil(cooldownRemaining))} of tower time.` };
    }
    controls["negotiation-dialog"].close();
  }

  function restoreAirportManagement() {
    const view = negotiationView;
    if (!view) return;
    window.clearTimeout(view.responseTimer);
    negotiationView = undefined;
    if (controls.tower.hidden) return;
    showProgressionDialog("airport-management-dialog");
    if (view.signed) {
      showAirportFeedback({ ok: true, message: view.message });
    } else if (view.walkedAway) {
      showAirportFeedback(view.walkedAway);
    } else {
      [...controls["airport-management-dialog"].querySelectorAll("button[data-key]")]
        .find(button => button.dataset.key === view.key)?.focus();
    }
  }

  function showGameOver(state) {
    const collision = state.collisions.at(-1);
    setText("game-over-message", `${callsignList.format(collision.callsigns)} collided. Your tower session has ended.`);
    setText("game-over-airport", state.airport.icao);
    setText("game-over-handled", state.stats.handled);
    setText("game-over-time", formatElapsed(state.elapsed));
    setText("game-over-incursions", state.stats.incursions);
    setText("game-over-rating", `${state.stats.rating} / 5`);
    setText("game-over-new", `Continue at ${state.airport.icao}`);
    controls["game-over-dialog"].showModal();
  }

  function renderHud(state) {
    const occupied = occupiedResponseRunways(state);
    renderTransport(state);
    renderAirportStats(state);
    renderWeather(state);
    renderOperatingConditions(state, occupied);
    renderFlights(state);
    renderClearance(state, occupied);
    renderRadio(state);
    renderCollisionAlert(state);
    renderAirportIncident(state);
    renderSnowOperations(state);
    renderDebrisOperations(state);
    renderEmergencyAlert(state);
    renderRunwayAlerts(state);
    renderContractAlerts(state);
    renderRunwayMaintenanceAlert(state);
    renderTutorial(state);
  }

  function selectFlight(id, aimHeading = false) {
    const state = simulation.getState();
    const flight = state.flights.find(item => String(item.id) === String(id));
    if (!flight) return;
    if (flight.id !== selectedFlightId) map.cancelVector();
    selectedFlightId = flight.id;
    tutorial?.select(flight);
    controls["traffic-panel"].open = true;
    if (vectorFlightId !== flight.id) map.focusFlight(flight);
    if (filter !== "all" && filter !== flight.direction) filter = "all";
    renderHud(state);
    if (aimHeading && vectorFlightId !== flight.id && !assignedApproaches.has(flight.approachMode)) startVectorDrawing(flight);
    const strip = flightStrips.get(flight.id)?.button;
    const list = controls["flight-list"];
    if (strip?.offsetTop < list.scrollTop) list.scrollTop = strip.offsetTop;
    if (strip && strip.offsetTop + strip.offsetHeight > list.scrollTop + list.clientHeight) {
      list.scrollTop = strip.offsetTop + strip.offsetHeight - list.clientHeight + 8;
    }
  }

  function renderAirportResults() {
    const query = controls["airport-search"].value.trim();
    const airportResults = airports.search(query, 13).filter(airport => airport.icao !== setupOriginCode).slice(0, 12);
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
    setText("setup-title", setupMode === "transfer" ? "Choose a new airport" : "Choose an airport");
    controls["setup-transfer-note"].hidden = true;
    controls["setup-config"].hidden = true;
    controls["setup-airports"].hidden = false;
    controls["setup-content"].scrollTop = 0;
    controls["airport-search"].focus({ preventScroll: true });
  }

  function makeRunwayTile(group, runway, end, forecast) {
    const label = makeElement("label", "setup-tile");
    const input = makeElement("input", "");
    input.type = "checkbox";
    input.name = group;
    input.value = end.id;
    const length = `${localNumbers.format(runway.length)} ft`;
    label.title = length;
    const body = makeElement("span", "setup-tile-body");
    const detail = makeElement("small", "setup-tile-detail");
    detail.hidden = !forecast;
    if (forecast) {
      const { headwind, crosswind } = forecast.windFor(end.id);
      const closed = progression.runwayStatus(forecast.getState().airport.icao, end.id) === "closed";
      label.classList.toggle("is-warning", closed || headwind < 0 || crosswind > 19);
      label.title = closed ? "Closed for maintenance" : `${windSummary(headwind, crosswind)} · ${length}`;
      detail.textContent = closed ? "Closed for maintenance" : headwindSummary(headwind);
    }
    body.append(makeElement("strong", "setup-tile-name", end.id), detail);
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
    setText("setup-title", setupMode === "transfer" ? "Configure your transfer" : "Configure your tower");
    controls["setup-transfer-note"].hidden = setupMode !== "transfer";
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
    for (const role of runwayRoles) renderRunwayTiles(airport, `setup-${role}-runway`, setupForecast);
    updateTowerSetup();
  }

  function selectedSetupRunways() {
    return {
      arrival: checkedRunways("setup-arrival-runway"),
      departure: checkedRunways("setup-departure-runway")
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
    const { airport, weather } = setupForecast.getState();
    const open = id => progression.runwayStatus(airport.icao, id) !== "closed";
    const recommended = setupForecast.suggestedRunways(open);
    const active = {
      arrival: setupRunwayOverrides.arrival ?? [recommended.arrival],
      departure: setupRunwayOverrides.departure ?? [recommended.departure]
    };
    for (const role of runwayRoles) {
      selectRunwayTiles(`setup-${role}-runway`, active[role]);
      setText(`setup-${role}-active`, active[role].join(", "));
    }
    const { arrival, departure } = selectedSetupRunways();
    const collisionMode = selectedTile("setup-collision-mode");
    const incidentRate = selectedTile("setup-incident-rate");
    controls["start-game"].disabled = !arrival.length || !departure.length || !collisionMode || !incidentRate
      || !selectedTile("setup-airport-incident-rate") || selectedTile("setup-difficulty") === "";
    setText("setup-collision-mode-note", collisionModeDescription(collisionMode));
    const selected = [...new Set([...arrival, ...departure])];
    const winds = selected.map(id => ({ id, ...setupForecast.windFor(id) }));
    const recommendation = `Wind favors ${recommended.arrival} for arrivals and ${recommended.departure} for departures.`;
    const windReports = winds.map(({ id, headwind, crosswind }) => `${id} · ${open(id) ? windSummary(headwind, crosswind) : "Closed for maintenance"}`);
    setText("setup-runway-wind", windReports.length ? windReports.join(" / ") : recommendation);
    controls["setup-runway-wind"].classList.toggle("is-warning", winds.some(wind => !open(wind.id) || wind.headwind < 0 || wind.crosswind > 19));
    controls["setup-use-wind"].title = recommendation;
    const options = { weather, activeRunways: active, difficulty: Number(selectedTile("setup-difficulty")) };
    if (setupDemo?.airport === airport) setupDemo.configure(options);
    else setupDemo = new window.AirstryMenuDemo(airport, options);
    scheduleSetupPreview();
  }

  function beginNewGame() {
    if (controls["setup-config"].hidden || controls["start-game"].disabled || !setupForecast) return;
    const { airport, weather, weatherMode } = setupForecast.getState();
    const transferProfile = setupMode === "transfer";
    refreshInactiveProfile();
    const { airportCode } = progression.profile;
    const changingAirport = Boolean(airportCode && airport.icao !== airportCode);
    if (airportCode !== setupOriginCode || changingAirport !== transferProfile) {
      cancelNewGameSetup();
      return;
    }
    const difficulty = Number(selectedTile("setup-difficulty"));
    const activeRunways = selectedSetupRunways();
    const collisionMode = selectedTile("setup-collision-mode");
    const incidentRate = selectedTile("setup-incident-rate");
    const airportIncidentRate = selectedTile("setup-airport-incident-rate");
    const touchAndGoEnabled = selectedTile("setup-touch-and-go") === "on";
    const cinematicAircraftIncidents = controls["setup-cinematic-aircraft-incidents"].checked;
    const mapDisplay = selectedTile("setup-map-display");
    startAirport(airport, {
      weather, weatherMode, difficulty, activeRunways, collisionMode, incidentRate, airportIncidentRate, touchAndGoEnabled,
      cinematicAircraftIncidents, transferProfile
    }, mapDisplay);
  }

  function continueAirport() {
    refreshInactiveProfile();
    if (!progression.profile.airportCode) return;
    if (simulation && !simulation.getState().gameOver) showTower();
    else openNewGameSetup("continue");
  }

  function renderTransferNote(error) {
    const { startingBalance, startingAirportReputation } = window.AirstryProgression;
    const reset = `Transfer resets your balance to ${money.format(startingBalance)} and airport reputation to ${startingAirportReputation}/100. It clears your ledger, facilities, and contracts. Your career record carries over.`;
    setText("setup-transfer-note", error ? `${error} ${reset}` : reset);
  }

  function openNewGameSetup(mode) {
    refreshInactiveProfile();
    const { airportCode } = progression.profile;
    if (mode === "new" ? airportCode : !airportCode) return;
    setupMode = mode;
    setupOriginCode = airportCode;
    pendingAirportCode = undefined;
    controls["setup-difficulty"].querySelector("input[checked]").checked = true;
    selectTile("setup-collision-mode", simulation?.getState().collisionMode ?? savedCollisionMode());
    selectTile("setup-incident-rate", simulation?.getState().incidentRate ?? savedIncidentRate());
    controls["setup-cinematic-aircraft-incidents"].checked = cinematicAircraftIncidents;
    selectTile("setup-airport-incident-rate", simulation?.getState().airportIncidentRate ?? savedIncidentRate(airportIncidentRateStorageKey));
    const touchAndGoEnabled = simulation?.getState().touchAndGoEnabled ?? savedTouchAndGoEnabled();
    selectTile("setup-touch-and-go", touchAndGoEnabled ? "on" : "off");
    selectTile("setup-map-display", controls["geography-layer"].value);
    controls["start-game"].disabled = true;
    controls["airport-search"].value = "";
    controls["airport-change-note"].classList.remove("is-warning");
    controls["airport-change-note"].hidden = true;
    if (mode === "transfer") renderTransferNote();
    controls["setup-back"].hidden = mode === "continue";
    setText("start-game", mode === "transfer" ? "Confirm transfer" : mode === "continue" ? `Start at ${airportCode}` : "Start game");
    controls["menu-setup"].hidden = false;
    controls["menu-panel"].hidden = true;
    controls["main-menu"].setAttribute("aria-labelledby", "setup-title");
    setupBasemap.setLayer(selectedTile("setup-map-display"));
    if (mode === "continue") {
      selectAirport(airportCode);
      if (!pendingAirportCode) {
        closeNewGameSetup();
        setText("menu-base-airport", `Your assigned airport (${airportCode}) could not be loaded. Choose Transfer airport to continue.`);
        controls["transfer-game"].focus({ preventScroll: true });
        return;
      }
      showTowerSetup();
    } else {
      showSetupPreviewAirport(airports.defaultAirport);
      renderAirportResults();
      showAirportSelection();
    }
    scheduleSetupPreview();
  }

  function closeNewGameSetup() {
    controls["menu-setup"].hidden = true;
    controls["menu-panel"].hidden = false;
    controls["main-menu"].setAttribute("aria-labelledby", "menu-title");
    setupMode = undefined;
    setupOriginCode = undefined;
    pendingAirportCode = undefined;
    setupForecast = undefined;
    setupDemo = undefined;
    setupWeatherEffects.reset();
  }

  function cancelNewGameSetup() {
    const wasTransfer = setupMode === "transfer";
    closeNewGameSetup();
    renderMenuMap();
    const assigned = progression.profile.airportCode;
    controls[assigned ? (wasTransfer ? "transfer-game" : "resume-game") : "new-game"].focus({ preventScroll: true });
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
    syncMusicPause(state.paused);
    renderHud(state);
  }

  function dismissTowerSettings() {
    const settings = controls["tower-settings"];
    if (!settings.matches(":popover-open")) return;
    settings.hidePopover();
    controls["settings-toggle"].focus({ preventScroll: true });
  }

  function isTowerSuspended() {
    return isBuilding() || controls["tower-settings"].matches(":popover-open") || towerDialogs.some(id => controls[id].open);
  }

  function handleSpaceShortcut(event) {
    if ((event.code !== "Space" && event.key !== " ") || event.defaultPrevented || event.isComposing
      || event.altKey || event.ctrlKey || event.metaKey
      || controls.tower.hidden || isTowerSuspended() || simulation.getState().gameOver) return;
    const target = event.target;
    if (target?.closest?.("input, select, textarea, [contenteditable], .radio-log, #music-player")) return;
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
      || controls.tower.hidden
      || event.target?.closest?.("input, select, textarea, [contenteditable], #music-player, [popovertarget=music-player]")) return;
    if (isBuilding() ? controls["builder-reset-dialog"].open
      : isTowerSuspended() || vectorFlightId || simulation.getState().gameOver) return;
    event.preventDefault();
    if (event.repeat || cameraKeys.has(key)) return;
    cameraKeys.add(key);
    panCamera(1 / 60);
  }

  function handleAircraftShortcut(event) {
    if ((event.key !== "Tab" && event.key !== "Escape") || event.defaultPrevented || event.isComposing
      || event.altKey || event.ctrlKey || event.metaKey || controls.tower.hidden || isTowerSuspended()) return;
    if (event.key === "Escape" && controls["music-player"].matches(":popover-open")) return;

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

  function handleFlightCommandShortcut(event) {
    if (event.defaultPrevented || event.isComposing || event.repeat || event.altKey || event.ctrlKey || event.metaKey
      || isBuilding()
      || event.target?.closest?.("input:not([type=range]), select, textarea, [contenteditable], #music-player, [popovertarget=music-player]")) return;
    const key = event.key.toLowerCase();
    // The number row can produce symbols depending on the keyboard layout or Shift state.
    const numberRow = /^Digit([1-4])$/.exec(event.code)?.[1];
    const shortcut = Object.hasOwn(approachShortcuts, key) ? approachShortcuts[key] : approachShortcuts[numberRow];
    const handled = key === "g" ? toggleVectorDrawing()
      : key === "f" ? issueSelectedCommand("hold-taxi") || issueSelectedCommand("go-around")
        : shortcut && issueSelectedCommand(...shortcut);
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

  function bindProgressionControls() {
    const entries = {
      "profile-button": "profile-dialog", "tower-profile-button": "profile-dialog",
      "tower-achievements-button": "achievements-dialog", "profile-achievements-button": "achievements-dialog",
      "finances-tool": "finances-dialog", "airport-tool": "airport-management-dialog"
    };
    for (const [button, dialog] of Object.entries(entries)) {
      controls[button].addEventListener("click", () => showProgressionDialog(dialog));
    }
    controls["airport-finances-button"].addEventListener("click", () => {
      controls["airport-management-dialog"].close();
      showProgressionDialog("finances-dialog");
    });
    controls["airport-bids-button"].addEventListener("click", () => controls["airport-offers-title"].focus());
    controls["runway-maintenance-alert"].addEventListener("click", () => {
      showProgressionDialog("airport-management-dialog");
      controls["airport-runways-title"].focus();
    });
    controls["contract-alert-open"].addEventListener("click", () => {
      const icao = simulation.getState().airport.icao;
      const expiring = contractNotices(icao).some(notice => notice.remaining !== undefined && !dismissedContractNotices.has(notice.key));
      showProgressionDialog("airport-management-dialog");
      controls[expiring ? "airport-contracts-title" : "airport-offers-title"].focus();
    });
    controls["contract-alert-dismiss"].addEventListener("click", () => {
      const state = simulation.getState();
      for (const { key } of contractNotices(state.airport.icao)) dismissedContractNotices.add(key);
      renderContractAlerts(state);
      controls["airport-stats-panel"].querySelector("summary").focus({ preventScroll: true });
    });
    controls["finance-airport-button"].addEventListener("click", () => {
      controls["finances-dialog"].close();
      showProgressionDialog("airport-management-dialog");
    });
    controls["profile-form"].addEventListener("submit", event => {
      event.preventDefault();
      const name = controls["profile-name"].value.trim();
      if (controls.tower.hidden) refreshInactiveProfile();
      if (name) progression.setName(name);
      controls["profile-name"].value = progression.profile.name;
      renderProfile();
      controls["profile-feedback"].hidden = false;
      const unavailable = towerMode === "custom" ? customStorageUnavailable : profileStorageUnavailable;
      setText("profile-feedback", name ? (unavailable ? "Progress cannot be saved in this browser." : "Profile saved.")
        : "Enter a display name.");
    });
    controls["delete-profile"].addEventListener("click", () => {
      controls["delete-profile-feedback"].hidden = true;
      controls["delete-profile-dialog"].showModal();
    });
    controls["delete-profile-confirm"].addEventListener("click", deleteProfile);
    controls["airport-management-dialog"].addEventListener("click", event => {
      const button = event.target.closest("[data-economy-action]");
      if (!button) return;
      const airport = simulation.getState().airport.icao;
      const { economyAction, key } = button.dataset;
      if (economyAction === "relationship") {
        showAirlineRelationship(airport, key);
        return;
      }
      if (economyAction === "bid" || economyAction === "renew") {
        openNegotiation(key, economyAction);
        return;
      }
      const actions = {
        repair: () => progression.maintainRunway(airport, key, Number(button.dataset.targetCondition)),
        shop: () => progression.buyShop(airport),
        staff: () => progression.hireStaff(airport)
      };
      showAirportResult(actions[economyAction]());
    });
    const negotiationDialog = controls["negotiation-dialog"];
    negotiationDialog.addEventListener("close", restoreAirportManagement);
    controls["negotiation-close"].addEventListener("click", () => negotiationDialog.close());
    controls["negotiation-done"].addEventListener("click", () => negotiationDialog.close());
    controls["negotiation-accept"].addEventListener("click", signNegotiation);
    controls["negotiation-withdraw"].addEventListener("click", leaveNegotiation);
    controls["negotiation-form"].addEventListener("submit", event => {
      event.preventDefault();
      submitNegotiationOffer();
    });
    controls["negotiation-offer"].addEventListener("input", () => {
      const { snapshot, airline } = negotiationData();
      renderNegotiationQuote(snapshot, airline, airline.negotiation);
    });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) progression.flush();
    });
    window.addEventListener("pagehide", () => progression.flush());
    window.addEventListener("storage", handleProfileAssignmentChange);
  }

  function bindMusicControls() {
    const audio = controls["music-audio"];
    const soundtrack = controls["cinematic-audio"];
    const tracks = controls["music-tracks"];
    const trackChoices = [...tracks.querySelectorAll('input[name="music-track"]')].map(track => track.value);
    const volume = controls["music-volume"];
    const loop = controls["music-loop"];
    const endless = controls["music-endless-random"];
    const storageKey = "airstry-music";
    const trackError = "This track could not be played. Try another track.";
    const pendingMessage = "Music resumes when the game resumes.";
    let playAttempt = 0;
    let wantsPlayback = false;
    let gamePaused = false;
    let endlessRandom = false;
    let cinematic = false;
    let wantsSoundtrack = false;
    let soundtrackAttempt = 0;

    try {
      const saved = JSON.parse(localStorage.getItem(storageKey));
      selectTile("music-tracks", saved?.track);
      if (Number.isFinite(saved?.volume) && saved.volume >= 0 && saved.volume <= 100) volume.value = saved.volume;
      if (typeof saved?.loop === "boolean") loop.checked = saved.loop;
      endlessRandom = saved?.endlessRandom === true;
    } catch {
      // Music controls still work when browser storage is unavailable.
    }

    function savePreferences() {
      try {
        localStorage.setItem(storageKey, JSON.stringify({ track: selectedTile("music-tracks"),
          volume: volume.valueAsNumber, loop: loop.checked, endlessRandom }));
      } catch {
        // The current preferences still apply for this session.
      }
    }

    function updateVolume() {
      audio.volume = volume.valueAsNumber / 100;
      soundtrack.volume = audio.volume;
      setText("music-volume-value", `${volume.value}%`);
    }

    function showStatus(message) {
      setText("music-status", message);
      controls["music-status"].hidden = !message;
    }

    function updatePlayButton() {
      setText("music-play", (cinematic ? wantsSoundtrack : wantsPlayback) ? "Pause" : "Play");
    }

    function updatePlaybackMode() {
      if (endlessRandom) loop.checked = false;
      audio.loop = loop.checked;
      endless.setAttribute("aria-pressed", String(endlessRandom));
    }

    function pausePlayback() {
      playAttempt++;
      audio.pause();
    }

    async function playSelectedTrack() {
      const attempt = ++playAttempt;
      const source = `assets/music/${selectedTile("music-tracks")}.mp3`;
      showStatus("");
      try {
        if (audio.getAttribute("src") !== source) audio.src = source;
        else if (audio.error) audio.load();
        const playback = audio.play();
        updatePlayButton();
        await playback;
      } catch (error) {
        if (attempt === playAttempt && error?.name !== "AbortError") {
          wantsPlayback = false;
          showStatus(error?.name === "NotAllowedError" ? "Select Play to allow music playback." : trackError);
        }
      } finally {
        if (attempt === playAttempt) updatePlayButton();
      }
    }

    async function updateSoundtrack() {
      const attempt = ++soundtrackAttempt;
      updatePlayButton();
      if (gamePaused || !wantsSoundtrack) {
        soundtrack.pause();
        showStatus(wantsSoundtrack ? pendingMessage : "Emergency soundtrack paused.");
        return;
      }
      showStatus("Emergency soundtrack active.");
      try {
        if (soundtrack.error) soundtrack.load();
        await soundtrack.play();
      } catch (error) {
        if (attempt !== soundtrackAttempt || error?.name === "AbortError") return;
        wantsSoundtrack = false;
        showStatus(error?.name === "NotAllowedError" ? "Select Play to hear the emergency soundtrack." : "The emergency soundtrack could not be played.");
        updatePlayButton();
      }
    }

    function setCinematic(active) {
      if (active === cinematic) return;
      cinematic = active;
      if (cinematic) {
        wantsSoundtrack = true;
        pausePlayback();
        updateSoundtrack();
        return;
      }
      soundtrackAttempt++;
      soundtrack.pause();
      soundtrack.currentTime = 0;
      if (wantsPlayback && !gamePaused) {
        if (audio.ended && endlessRandom) playRandomTrack();
        else playSelectedTrack();
      } else {
        showStatus(wantsPlayback ? pendingMessage : "");
        updatePlayButton();
      }
    }

    function changeTrack() {
      savePreferences();
      if (cinematic) return;
      if (wantsPlayback && !gamePaused) {
        playSelectedTrack();
        return;
      }
      playAttempt++;
      showStatus(wantsPlayback ? pendingMessage : "");
      if (audio.hasAttribute("src")) {
        audio.removeAttribute("src");
        audio.load();
      }
      updatePlayButton();
    }

    function playRandomTrack() {
      const selected = selectedTile("music-tracks");
      const choices = trackChoices.filter(track => track !== selected);
      if (choices.length) selectTile("music-tracks", choices[Math.floor(Math.random() * choices.length)]);
      wantsPlayback = true;
      changeTrack();
    }

    updateVolume();
    updatePlayButton();
    updatePlaybackMode();
    audio.addEventListener("ended", () => {
      if (cinematic || !audio.ended || !wantsPlayback) return;
      if (endlessRandom) {
        playRandomTrack();
        return;
      }
      wantsPlayback = false;
      updatePlayButton();
    });
    audio.addEventListener("error", () => {
      if (audio.error && audio.hasAttribute("src")) {
        wantsPlayback = false;
        if (!cinematic) {
          showStatus(trackError);
          updatePlayButton();
        }
      }
    });
    controls["music-play"].addEventListener("click", () => {
      if (cinematic) {
        wantsSoundtrack = !wantsSoundtrack;
        updateSoundtrack();
        return;
      }
      wantsPlayback = !wantsPlayback;
      if (wantsPlayback && !gamePaused) playSelectedTrack();
      else {
        pausePlayback();
        showStatus(wantsPlayback ? pendingMessage : "");
      }
      updatePlayButton();
    });
    tracks.addEventListener("change", changeTrack);
    controls["music-random"].addEventListener("click", playRandomTrack);
    endless.addEventListener("click", () => {
      endlessRandom = !endlessRandom;
      updatePlaybackMode();
      if (endlessRandom) playRandomTrack();
      else savePreferences();
    });
    volume.addEventListener("input", updateVolume);
    volume.addEventListener("change", savePreferences);
    loop.addEventListener("change", () => {
      if (loop.checked) endlessRandom = false;
      updatePlaybackMode();
      savePreferences();
    });

    function setPaused(paused) {
      if (paused === gamePaused) return;
      gamePaused = paused;
      if (cinematic) {
        updateSoundtrack();
        return;
      }
      if (!wantsPlayback) return;
      if (paused) {
        pausePlayback();
        showStatus(pendingMessage);
      } else {
        playSelectedTrack();
      }
    }
    return { setPaused, setCinematic };
  }

  function bindControls() {
    controls["cheat-form"].addEventListener("submit", applyCheat);
    controls["cheat-code"].addEventListener("input", event => {
      event.target.removeAttribute("aria-invalid");
      controls["cheat-feedback"].hidden = true;
    });
    controls["airport-incident-focus"].addEventListener("click", () => {
      const incident = simulation?.getState().airportIncident;
      if (incident?.vehicle) focusAirportIncident(incident);
    });
    bindProgressionControls();
    bindTutorialControls();
    for (const [id, title] of [["snow-runway-alert", "snow-operations-title"], ["debris-runway-alert", "debris-operations-title"]]) {
      controls[id].addEventListener("click", () => {
        controls["operations-tool"].open = true;
        const heading = byId(title);
        heading.scrollIntoView({ block: "nearest" });
        heading.focus({ preventScroll: true });
      });
    }
    controls["runway-debris-list"].addEventListener("click", event => {
      const button = event.target.closest("button[data-debris-runway]");
      if (!button || button.disabled) return;
      const result = simulation.orderDebrisCleanup(button.dataset.debrisRunway);
      controls["debris-cleanup-error"].hidden = result.ok;
      setText("debris-cleanup-error", result.ok ? "" : result.message);
      renderHud(simulation.getState());
      if (result.ok) controls["operations-summary"].focus({ preventScroll: true });
    });
    controls["snow-plow-order"].addEventListener("click", () => {
      const result = simulation.orderSnowPlowing();
      controls["snow-plow-error"].hidden = result.ok;
      setText("snow-plow-error", result.ok ? "" : result.message);
      renderHud(simulation.getState());
    });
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
      if (controls.tower.hidden || isBuilding()) return;
      const state = simulation.getState();
      renderTransport(state);
      renderRadio(state);
    });
    controls["advanced-gameplay"].addEventListener("click", () => {
      dismissTowerSettings();
      controls["advanced-gameplay-dialog"].showModal();
      renderHud(simulation.getState());
    });
    controls["advanced-gameplay-dialog"].addEventListener("close", () => {
      if (simulation && !controls.tower.hidden && !isBuilding()) renderHud(simulation.getState());
    });
    const cinematicSetting = controls["cinematic-aircraft-incidents"];
    cinematicSetting.checked = cinematicAircraftIncidents;
    cinematicSetting.addEventListener("change", () => {
      setCinematicAircraftIncidents(cinematicSetting.checked);
      updateCinematicIncident(simulation?.getState());
    });
    controls["schedule-priority"].addEventListener("click", event => {
      const priority = event.target.closest("button")?.dataset.schedulePriority;
      if (!priority) return;
      prioritiseSchedule = priority === "yes";
      try {
        localStorage.setItem(schedulePriorityStorageKey, priority);
      } catch {
        // The selected priority still applies for the current session.
      }
      renderHud(simulation.getState());
    });
    controls["radio-speech"].addEventListener("change", changeRadioSpeech);
    controls["radio-voice-mode"].addEventListener("change", changeRadioSpeech);
    controls["radio-effects"].addEventListener("change", changeRadioEffects);
    controls["radio-volume"].addEventListener("input", updateRadioVolume);
    controls["radio-volume"].addEventListener("change", saveRadioSpeech);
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

    controls["new-game"].addEventListener("click", () => openNewGameSetup("new"));
    controls["custom-airport-button"].addEventListener("click", openCustomBuilder);
    controls["edit-custom-airport"].addEventListener("click", openCustomBuilder);
    controls["transfer-game"].addEventListener("click", () => openNewGameSetup("transfer"));
    controls["setup-cancel"].addEventListener("click", cancelNewGameSetup);
    document.addEventListener("keydown", event => {
      if (event.key !== "Escape" || event.defaultPrevented || event.isComposing
        || controls["menu-setup"].hidden || controls["weather-dialog"].open || controls["music-player"].matches(":popover-open")) return;
      event.preventDefault();
      cancelNewGameSetup();
    });
    controls["menu-button"].addEventListener("click", showMenu);
    controls["resume-game"].addEventListener("click", continueAirport);
    controls["game-over-dialog"].addEventListener("cancel", event => event.preventDefault());
    for (const id of ["game-over-menu", "game-over-new"]) {
      controls[id].addEventListener("click", () => {
        const custom = towerMode === "custom";
        controls["game-over-dialog"].close();
        showMenu();
        if (id === "game-over-new") {
          if (custom) openCustomBuilder();
          else continueAirport();
        }
      });
    }
    controls["setup-next"].addEventListener("click", showTowerSetup);
    controls["setup-back"].addEventListener("click", showAirportSelection);
    for (const role of runwayRoles) {
      const id = `setup-${role}-runway`;
      controls[id].addEventListener("change", () => {
        const selected = checkedRunways(id);
        if (selected.length) setupRunwayOverrides[role] = selected;
        updateTowerSetup();
      });
    }
    for (const id of ["setup-difficulty", "setup-collision-mode", "setup-incident-rate", "setup-airport-incident-rate"]) {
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
    controls["help-button"].addEventListener("click", showHelp);
    controls["tower-help-button"].addEventListener("click", showHelp);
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
    controls["airport-incident-rate"].addEventListener("click", event => {
      const rate = event.target.closest("button")?.dataset.incidentRate;
      if (!incidentRates.has(rate)) return;
      simulation.setAirportIncidentRate(rate);
      saveIncidentRate(rate, airportIncidentRateStorageKey);
      renderHud(simulation.getState());
    });
    controls["touch-and-go"].addEventListener("click", event => {
      const setting = event.target.closest("button")?.dataset.touchAndGo;
      if (!setting) return;
      const enabled = setting === "on";
      simulation.setTouchAndGoEnabled(enabled);
      saveTouchAndGoEnabled(enabled);
      renderTransport(simulation.getState());
    });
    for (const id of ["emergency-alert", "runway-response-alert", "departure-alert", "diversion-alert"]) {
      controls[id].addEventListener("click", () => {
        selectFlight(controls[id].dataset.flightId);
        controls["airport-map"].focus({ preventScroll: true });
      });
    }
    document.addEventListener("keydown", handleSpaceShortcut);
    document.addEventListener("keydown", handleAircraftShortcut);
    document.addEventListener("keydown", handleFlightCommandShortcut);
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
      if (mode && issueSelectedCommand("approach", mode) && event.detail > 0) controls["airport-map"].focus({ preventScroll: true });
    });
    controls["approach-runway"].addEventListener("change", event => {
      if (!issueSelectedCommand("arrival-runway", event.target.value)) renderClearance(simulation.getState());
    });
    controls["approach-speed"].addEventListener("input", showApproachSpeed);
    controls["approach-speed"].addEventListener("change", event => {
      if (issueSelectedCommand("approach-speed", Number(event.target.value))) return;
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
    controls["taxi-route-runway"].addEventListener("change", event => {
      const plan = simulation.getTaxiPlan(selectedFlightId, [], event.target.value);
      if (plan) taxiDrafts.set(selectedFlightId, { key: plan.key, runway: plan.runway, stepIds: [] });
      renderClearance(simulation.getState());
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
        if (!simulation.setRunways(checkedRunways("arrival-runway"), checkedRunways("departure-runway"))) {
          const { activeRunways } = simulation.getState();
          for (const role of runwayRoles) selectRunwayTiles(`${role}-runway`, activeRunways[role]);
        }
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
      if (!controls["main-menu"].hidden && !reducedMotion.matches) renderMenuMap(delta);
    } else if (isBuilding()) {
      if (controls["builder-reset-dialog"].open) cameraKeys.clear();
      else if (cameraKeys.size && delta > 0) panCamera(delta);
      renderGameMap(simulation?.getState() ?? { airport: constructionAirport, flights: [] }, 0, true, customBuilderUI.radarOverlay);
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

  const customBuilderUI = new window.AirstryAirportBuilderUI({
    map,
    model: customAirport,
    getBalance: () => customProgression.profile.balance,
    onSpend({ cost, note }) {
      customProgression.post(window.AirstryAirportBuilder.airportCode, -cost,
        cost < 0 ? "construction-refund" : "construction", note);
    },
    onChange() {
      refreshConstructionAirport();
      saveCustomAirport();
      renderCustomTowerHeading();
    },
    onStart: startCustomTower,
    onReset: resetCustomAirport
  });

  const { setPaused: syncMusicPause, setCinematic: syncCinematicMusic } = bindMusicControls();
  bindControls();
  renderProfileMenu();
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
