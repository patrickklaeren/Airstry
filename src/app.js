(() => {
  "use strict";

  const airports = window.AirstryAirports;
  const labelTypes = ["taxiway", "runway", "aircraft", "gate", "place"];
  const byId = id => document.getElementById(id);
  const controls = Object.fromEntries([
    "main-menu", "menu-map", "menu-panel", "new-game", "resume-game", "resume-game-label", "transfer-game", "menu-base-airport",
    "career-save-feedback", "setup-save-feedback", "transfer-dialog", "transfer-confirm", "transfer-feedback",
    "transfer-origin-code", "transfer-origin-name", "transfer-destination-code", "transfer-destination-name",
    "transfer-old-balance", "transfer-new-balance", "transfer-old-reputation", "transfer-new-reputation",
    "menu-preview-title", "menu-preview-code", "menu-preview-previous", "menu-preview-next",
    "custom-airport-button", "custom-airport-label", "custom-airport-detail", "edit-custom-airport", "builder-reset-dialog", "builder-contract-dialog",
    "menu-button", "session-nav", "session-controls", "tower",
    "theme-toggle", "menu-theme-toggle", "menu-animations", "tower-animations", "settings-toggle", "tower-settings",
    "cheat-form", "cheat-code", "cheat-achievement-warning", "cheat-feedback", "achievements-cheats-note",
    "music-player", "music-audio", "music-tracks", "music-play", "music-random", "music-endless-random",
    "music-volume", "music-volume-value", "music-loop", "music-status", "cinematic-audio",
    "cinematic-aircraft-incidents", "setup-cinematic-aircraft-incidents",
    "advanced-gameplay", "advanced-gameplay-dialog", "schedule-priority",
    "airport-title", "menu-setup", "setup-content", "setup-cancel", "setup-title", "start-game",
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
    "openmap-background", "airport-terrain", "geography-layer", "map-status", "map-attribution", "fullscreen-toggle", "tower-sidebar", "tower-operations", "traffic-panel",
    "zoom-in", "zoom-out", "reset-map", "recenter-radar", "active-count", "tower-conditions", "radar-weather",
    "clearance-direction", "clearance-model", "show-clearance", "previous-flight", "next-flight",
    "flight-list", "clearance-panel", "clearance-close", "clearance-callsign", "clearance-description", "clearance-actions", "taxi-target-announcement",
    "clearance-main", "departure-entries-toggle", "departure-entries", "approach-more", "approach-tools", "approach-sliders", "approach-diversion",
    "arrival-readouts", "arrival-sequence", "arrival-fuel",
    "approach-options", "approach-choices", "approach-speed", "approach-speed-value", "resume-spacing",
    "approach-altitude", "approach-altitude-value", "approach-vector", "approach-vector-hint",
    "approach-runway", "approach-runway-row", "handled-count", "collision-count", "collision-mode", "collision-mode-note",
    "airport-stats-panel", "airport-stats-balance", "airport-stats-contracts", "airport-stats-stars", "airport-stats-reputation", "airport-stats-transactions", "airport-stats-empty",
    "airport-stats-cycle-interval", "airport-stats-income-label", "airport-stats-cycle-income", "airport-stats-cycle-expenses",
    "passenger-reviews-panel", "passenger-reviews-count", "passenger-reviews-empty", "passenger-reviews-feed",
    "airport-stats-capacity-row", "airport-stats-capacity", "airport-capacity-panel", "airport-capacity-rate",
    "airport-capacity-terminals", "airport-capacity-parking", "airport-capacity-rent", "airport-capacity-impact",
    "incursion-count", "incident-rate", "emergency-alert", "emergency-alert-text",
    "airport-incident-rate", "touch-and-go", "airport-incident-alert", "airport-incident-alert-text", "airport-incident-countdown", "airport-incident-announcement",
    "ambient-traffic", "military-exercise-alert", "military-exercise-text",
    "airport-incident-detail", "airport-incident-focus",
    "operations-tool", "operations-summary", "snow-plow-order", "snow-plow-status", "snow-plow-error", "runway-snow-list",
    "snow-runway-alert", "snow-runway-alert-text", "snow-runway-countdown", "snow-runway-announcement",
    "runway-debris-list", "runway-debris-empty", "debris-cleanup-error", "debris-runway-alert", "debris-runway-alert-text", "debris-runway-announcement",
    "runway-response-alert", "runway-response-alert-text", "clearance-runway-advisory",
    "flight-incident", "flight-incident-title", "flight-incident-note",
    "departure-alert", "departure-alert-text", "go-around-alert", "go-around-alert-text", "diversion-alert", "diversion-alert-text",
    "contract-alert", "contract-alert-open", "contract-alert-text", "contract-alert-dismiss", "contract-alert-status", "airport-contracts-title",
    "runway-maintenance-alert", "runway-maintenance-alert-text", "runway-maintenance-alert-status",
    "airport-runways-title", "runway-maintenance-feedback",
    "collision-alert", "collision-alert-text", "game-over-dialog", "game-over-message", "game-over-airport",
    "game-over-handled", "game-over-time", "game-over-incursions", "game-over-rating", "game-over-menu", "game-over-new", "game-over-replay",
    "collision-replay-tool", "collision-replay-dialog", "collision-replay-summary", "collision-replay-map",
    "collision-replay-prev", "collision-replay-next", "collision-replay-time", "collision-replay-flights", "collision-replay-radio", "collision-replay-log",
    "session-time", "weather-icon", "weather-condition", "weather-temperature", "weather-wind", "radar-flight-rules",
    "radar-flight-rules-announcement", "radar-readouts", "radar-weather-icon", "radar-weather-condition", "radar-weather-readings",
    "weather-visibility", "arrival-runway", "departure-runway", "runway-wind", "use-wind", "radio-log", "radio-preview",
    "runway-quick", "runway-quick-title", "runway-quick-arrival", "runway-quick-departure", "runway-quick-note",
    "runway-weather-condition", "runway-weather-wind", "runway-weather-visibility", "runway-visibility-note",
    "runway-wind-chart", "runway-wind-pavement", "runway-wind-arrow",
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
    "profile-overview-tab", "profile-achievement-count", "profile-achievements",
    "airport-finances-tab", "airport-management-tab", "airport-finances-panel", "airport-contracts-tab",
    "finance-balance", "finance-income", "finance-expenses", "finance-chart",
    "finance-chart-summary", "finance-transactions", "finance-empty",
    "airport-tool", "airport-management-dialog", "airport-heading", "airport-balance", "airport-runways", "airport-investments",
    "airport-contracts", "airport-offers", "airport-feedback", "airport-lease-capacity", "clearance-ground-timer", "runway-condition-note",
    "contract-manager-action", "contract-manager-cost", "contract-manager-note", "contract-manager-activity", "contract-manager-history",
    "airport-reputation", "airport-reputation-meter", "airport-bids-button", "airport-offers-title",
    "airport-campaign-start", "airport-campaign-availability", "airport-campaign-paper", "airport-campaign-headline",
    "airport-campaign-budget", "airport-campaign-budget-value", "airport-campaign-chance", "airport-campaign-spend",
    "airport-campaign-local", "airport-campaign-public", "airport-campaign-reputation", "airport-campaign-airlines",
    "airline-standing-capacity",
    "airline-relationship-dialog", "airline-relationship-name", "airline-relationship-score", "airline-relationship-history",
    "airline-relationship-empty",
    ...["airport-operating", "finance-forecast"].flatMap(prefix => ["net", "interval", "gates", "shops", "wages", "manager-wage", "note"]
      .map(metric => `${prefix}-${metric}`)),
    "negotiation-dialog", "negotiation-title", "negotiation-airport", "negotiation-airline", "negotiation-reputation", "negotiation-round",
    "negotiation-status", "negotiation-wait", "negotiation-history", "negotiation-terms", "negotiation-terms-title",
    "negotiation-payment-interval", "negotiation-rent", "negotiation-term", "negotiation-gross", "negotiation-fee", "negotiation-net",
    "negotiation-impact", "negotiation-risk",
    "negotiation-form", "negotiation-offer", "negotiation-offer-hint", "negotiation-send", "negotiation-accept", "negotiation-match-plus-ten",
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
    "lining-up": "Lining up",
    "lined-up": "Lined up",
    "returning-to-hold": "Returning to hold",
    "taking-off": "Taking off",
    "rejecting-takeoff": "Braking on runway",
    "takeoff-rejected": "Takeoff rejected",
    "vacating-runway": "Vacating runway",
    "runway-excursion": "Runway excursion",
    "stand-return-requested": "Stand requested",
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
  const recoveryLabels = { ...responseLabels, stopped: "Awaiting recovery", escorting: "Under tow" };
  const debrisPhaseLabels = {
    spotted: "Closed until debris is removed", waiting: "Cleanup crew waiting for the runway",
    driving: "Cleanup vehicle heading to debris", collecting: "Crew collecting debris", returning: "Cleanup vehicle leaving the runway"
  };
  const runwayMaintenancePhaseLabels = {
    driving: "Crew en route", waiting: "Crew waiting", repairing: "Closed for repairs", returning: "Crew exiting"
  };
  const approachLabels = { inbound: "Inbound", vector: "Flying heading", direct: "Direct", downwind: "Downwind", base: "Base", holding: "Holding pattern", circuit: "Traffic circuit" };
  const approachShortcuts = {
    "1": ["direct-land"], "2": ["approach", "base"], "3": ["approach", "downwind"],
    "4": ["approach", "holding"]
  };
  const nonButtonClearances = new Set(["approach", "approach-speed", "resume-spacing", "approach-altitude", "arrival-runway", "vector", "taxi"]);
  const nextClearances = {
    "at-gate": "pushback", "taxi-held": "resume-taxi", "taxiing-out": "takeoff", "holding-short": "takeoff",
    "lined-up": "takeoff",
    approaching: "land", "going-around": "land", "runway-exit": "taxi-in", climbing: "handoff", "handoff-ready": "handoff", diverting: "handoff",
    "takeoff-rejected": "vacate-runway", "stand-return-requested": "taxi-in"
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
  const transportSelections = new Map();
  const runwayTiles = new Map();
  const snowRunwayRows = new Map();
  const runwayMaintenanceRows = new Map();
  const flightEmpty = makeElement("p", "flight-empty", "Waiting for aircraft to call in.");
  const spaceKey = makeElement("kbd", "keycap", "Space");
  spaceKey.setAttribute("aria-hidden", "true");
  const overlayOptions = { basemap: "diagram", theme: "light", chartStyle: true, labelScales: {} };
  const themeStorageKey = "airstry-theme";
  const animationPreferenceStorageKey = "airstry-animations";
  const animationControls = ["menu-animations", "tower-animations"];
  const labelSizesStorageKey = "airstry-label-sizes";
  const collisionModeStorageKey = "airstry-collision-mode";
  const incidentRateStorageKey = "airstry-incident-rate";
  const cinematicIncidentsStorageKey = "airstry-cinematic-aircraft-incidents";
  const airportIncidentRateStorageKey = "airstry-airport-incident-rate";
  const ambientTrafficStorageKey = "airstry-ambient-traffic";
  const ambientTrafficLevels = new Set(["off", "low", "normal", "high"]);
  const touchAndGoStorageKey = "airstry-touch-and-go";
  const schedulePriorityStorageKey = "airstry-schedule-priority";
  const incidentRates = new Set(["off", "low", "medium", "high"]);
  const radioSpeechStorageKey = "airstry-radio-speech";
  const radioVoiceModeStorageKey = "airstry-radio-voice-mode";
  const radioEffectsStorageKey = "airstry-radio-effects";
  const radioVolumeStorageKey = "airstry-radio-volume";
  const runwayRoles = ["arrival", "departure"];
  const systemReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const compactTower = window.matchMedia(
    "(max-width: 760px), (max-width: 1060px) and (any-pointer: coarse), (max-width: 1060px) and (orientation: portrait), (max-height: 500px)"
  );
  const wideTower = window.matchMedia("(min-width: 1061px)");
  let animationPreference = "system";
  const localNumbers = new Intl.NumberFormat("en", { maximumFractionDigits: 1 });
  const callsignList = new Intl.ListFormat("en");
  const contractNoticeWindow = 120;
  const dismissedContractNotices = new Set();
  const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
  const signedMoney = amount => `${amount > 0 ? "+" : ""}${money.format(amount)}`;
  const towerDialogs = ["tower-settings", "profile-dialog", "delete-profile-dialog", "airport-management-dialog",
    "airline-relationship-dialog", "negotiation-dialog", "help-dialog", "weather-dialog", "advanced-gameplay-dialog", "collision-replay-dialog"];
  const builderDialogs = ["builder-reset-dialog", "builder-contract-dialog"];
  const profileStorageKey = "airstry-profile-v1";
  const customAirportStorageKey = "airstry-custom-airport-v1";
  const careerStorage = { real: { key: profileStorageKey }, custom: { key: customAirportStorageKey } };
  const careerWriterId = globalThis.crypto?.randomUUID?.() ?? `${Date.now()}/${Math.random()}`;
  const careerBusyMessage = "This career is open in another Airstry tab. Return that tab to the main menu or close it, then try again.";
  const tutorialStorageKey = "airstry-tutorial";
  let profileStorageUnavailable = false;
  let hasSavedProfile = false;
  let savedAirportCode;
  let profileDeletionSnapshot;
  let progression = new window.AirstryProgression(loadProfile(), saveProfile);
  const customSave = loadCustomAirport();
  const customAirport = new window.AirstryAirportBuilder(customSave?.design);
  let savedCustomMapSeed = customSave?.design?.mapSeed;
  let customProgression = createCustomProgression(customSave?.profile);
  const towerSessions = { real: {}, custom: { progression: customProgression, mapDisplay: "map" } };
  let towerMode = "real";
  let mountedSimulation;
  const pendingCareerSaves = new Map();
  let customStorageUnavailable = false;
  let constructionAirport;
  let simulation;
  let tutorial;
  let tutorialDismissed = false;
  let tutorialTarget;
  let tutorialStepId;
  let selectedFlightId;
  let quickRunwayLabel;
  let vectorFlightId;
  let lastApproachSpeed;
  let lastApproachAltitude;
  let prioritiseSchedule = savedSchedulePriority();
  let cinematicAircraftIncidents = savedCinematicAircraftIncidents();
  let cinematicFlight;
  let startingTime;
  let clockFormat;
  let slotClockFormat;
  let previewClock;
  let towerClock;
  let lastRadioMessage;
  let lastAirportIncident;
  let lastWeather;
  let lastRunways;
  let lastStatsAirport;
  let lastStatsTransaction;
  let lastPassengerReviews;
  let lastClearance = "";
  let lastDebrisOperations;
  let progressiveFlightId;
  let hoveredTaxiDestination;
  let gameOverRevealAt;
  let collisionReplay;
  let collisionReplayDraw;
  let pendingAirportCode;
  let setupMode;
  let setupOriginCode;
  let reviewedTransferProfile;
  let setupForecast;
  let setupDemo;
  let setupRunwayOverrides = {};
  let setupPreviewDirty = false;
  let lastPreviewFrame = 0;
  let nextPreviewFrame = 0;
  let weatherEdit;
  let animationFrame;
  let lastFrame = 0;
  let lastHud = 0;
  let lastRadarFrame = 0;
  let nextRadarFrame = 0;
  let radarDirty = true;
  let radarBounds;
  let radarInsets;
  let wasTowerSuspended;
  let preferredRadioVoiceMode = "device";
  let kokoroRemoved = false;
  let negotiationView;

  const map = new window.AirstryMap(controls["airport-map"], {
    onSelect: pickFlight, terrain: controls["airport-terrain"], getBounds: getRadarBounds,
    getInsets: (width, height) => radarInsets ??= mapInsets(width, height),
    getRunwayCondition: id => simulation?.runwayCondition(id),
    onBackgroundClick: clearFlightSelection, onRunwayLabel: openRunwayQuick, onViewChange: closeRunwayQuick,
    onRedraw: invalidateRadar,
    onLandingClearance: issueLandingClearance,
    onTaxiDestination: issueProgressiveTaxi, onTaxiDestinationHover: previewProgressiveTaxi,
    onVector: issueVector, onVectorCancel: finishVectorDrawing
  });
  controls["radar-readouts"].querySelector(".compass-needle").style.transform = `rotate(${map.projectedHeading(0)}rad)`;
  const collisionReplayMap = new window.AirstryMap(controls["collision-replay-map"], {
    getInsets: () => ({ top: 8, right: 8, bottom: 8, left: 8 }),
    onRedraw: scheduleCollisionReplayMap,
    onSelect(id) {
      if (!collisionReplay?.collision.flightIds.includes(id)) return;
      collisionReplay.selectedFlightId = id;
      scheduleCollisionReplayMap();
    }
  });
  const menuMap = new window.AirstryMap(controls["menu-map"], {
    getInsets: (width, height) => height < 340
      ? { top: 0, right: 8, bottom: 4, left: 8 }
      : { top: 18, right: 22, bottom: 54, left: Math.min(82, width * 0.08) }
  });
  let menuDemo = new window.AirstryMenuDemo(airports.defaultAirport);
  const basemap = new window.AirstryBasemap(controls["openmap-background"],
    (status, layer) => renderBasemapStatus(status, layer, "map-status", "map-attribution"), invalidateRadar);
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

  // The live chart and weather cover the same fixed surface. Reading the DOM
  // after every strip update forces a layout even if no panel changed size.
  function getRadarBounds() {
    return radarBounds ??= controls["airport-map"].getBoundingClientRect();
  }

  function invalidateRadarLayout() {
    radarBounds = radarInsets = undefined;
    invalidateRadar();
  }

  // Keep the controls and the radar on the same layout when a phone rotates or unfolds.
  function syncTowerWeather() {
    const weatherSlot = controls[wideTower.matches ? "tower-conditions" : "radar-readouts"];
    if (controls["radar-weather"].parentElement !== weatherSlot) weatherSlot.append(controls["radar-weather"]);
    invalidateRadarLayout();
  }

  function syncTowerLayout() {
    const compact = compactTower.matches;
    controls.tower.toggleAttribute("data-compact", compact);
    const airport = controls["airport-stats-panel"];
    const traffic = controls["traffic-panel"];
    if (compact) {
      if (airport.open && traffic.open) airport.open = traffic.open = false;
      for (const panel of [airport, traffic]) panel.setAttribute("name", "tower-overview");
    } else {
      for (const panel of [airport, traffic]) panel.removeAttribute("name");
      if (!airport.open && !traffic.open) airport.open = traffic.open = true;
    }
    invalidateRadarLayout();
  }

  function mapInsets(width, height) {
    if (isBuilding()) {
      const area = constructionViewport.getBoundingClientRect();
      return { top: area.top, left: area.left, right: width - area.right, bottom: height - area.bottom };
    }
    const sidebar = controls["tower-sidebar"];
    const tools = controls["tower-operations"].getBoundingClientRect();
    const headerBottom = masthead.getBoundingClientRect().bottom;
    const readouts = controls["radar-readouts"].getBoundingClientRect();
    const top = Math.ceil(Math.max(headerBottom + 18, readouts.bottom + 6));
    if (compactTower.matches) {
      const dock = sidebar.getBoundingClientRect();
      const overviewVisible = getComputedStyle(sidebar).visibility !== "hidden";
      const overview = controls["traffic-panel"].open ? controls["traffic-panel"] : controls["airport-stats-panel"];
      const overviewTop = (overviewVisible ? overview : controls["radio-log"]).getBoundingClientRect().top;
      const clearance = controls["clearance-panel"];
      const clearanceTop = overviewVisible && clearance.offsetHeight ? clearance.getBoundingClientRect().top : undefined;
      const panelTop = Math.min(overviewTop, clearanceTop ?? overviewTop);
      const { left, right } = tools;
      if (dock.width < tools.width - 1) {
        // Keep the airport framed beside the dock, but use the exposed chart
        // above the drawer and below the tutorial for aircraft too.
        const chartBottom = overviewVisible ? tools.top : overviewTop;
        const creditBottom = controls["map-attribution"].getBoundingClientRect().bottom;
        const flightAreas = [
          { left, top: readouts.bottom, right: dock.left, bottom: chartBottom },
          { left: readouts.right, top: Math.max(headerBottom, creditBottom), right: dock.left, bottom: chartBottom },
          { left, top: Math.max(readouts.bottom, dock.top), right, bottom: panelTop },
          { left: creditBottom > dock.top ? dock.left : readouts.right, top: dock.top, right, bottom: panelTop }
        ];
        return { top, right: width - dock.left + 8, bottom: height - tools.top + 8, left: left + 8, flightAreas };
      }
      const guide = controls["tutorial-guide"];
      const guideBottom = !guide.hidden && guide.parentElement === controls["tutorial-overlay"]
        ? Math.ceil(guide.getBoundingClientRect().bottom + 6) : 0;
      const incidentBottom = controls["airport-incident-detail"].hidden ? 0
        : Math.ceil(controls["tutorial-overlay"].getBoundingClientRect().bottom + 6);
      const chartTop = Math.max(guideBottom, incidentBottom, Math.min(top, height * 0.38));
      return {
        top: chartTop, right: width - right + 12, bottom: height - overviewTop + 8, left: left + 12,
        clearanceTop: clearanceTop == null ? undefined : clearanceTop - 8,
        flightAreas: [{ left, top: chartTop - 6, right, bottom: panelTop }]
      };
    }
    return { top, right: width - sidebar.getBoundingClientRect().left + 24, bottom: height - tools.top + 14, left: tools.left + 27 };
  }

  function changeMenuPreview(direction) {
    const featured = airports.featured;
    const current = featured.findIndex(airport => airport.icao === menuDemo.airport.icao);
    const next = featured[(current + direction + featured.length) % featured.length];
    const airport = airports.loadAirport(next.icao);
    menuDemo = new window.AirstryMenuDemo(airport);
    setText("menu-preview-code", airport.icao);
    setText("menu-preview-title", airport.name.replace(/ International Airport$/, " Intl.").replace(/ Airport$/, ""));
    renderMenuMap();
  }

  function renderMenuMap(delta = 0) {
    if (controls["main-menu"].hidden) return;
    if (!controls["menu-setup"].hidden) {
      renderSetupPreview(delta);
      return;
    }
    const state = menuDemo.step(delta);
    menuMap.render(state, undefined, {
      showRoutes: false, showLabels: controls["menu-map"].clientWidth >= 470 && controls["menu-map"].clientHeight >= 300,
      theme: overlayOptions.theme, chartStyle: true, labelScales: overlayOptions.labelScales,
      reducedMotion: animationsReduced(), nightLighting: previewNightLighting(state.airport)
    });
  }

  function animationsReduced() {
    return animationPreference === "reduced" || (animationPreference === "system" && systemReducedMotion.matches);
  }

  function savedAnimationPreference() {
    try {
      const saved = localStorage.getItem(animationPreferenceStorageKey);
      if (saved === "full" || saved === "reduced") return saved;
    } catch {
      // Follow the browser's setting when storage is unavailable.
    }
    return "system";
  }

  function applyAnimationPreference(preference) {
    animationPreference = preference;
    document.documentElement.dataset.animations = animationsReduced() ? "reduced" : "full";
    const systemLabel = systemReducedMotion.matches ? "System (reduced)" : "System (full)";
    for (const id of animationControls) {
      const select = controls[id];
      select.options[0].textContent = systemLabel;
      select.value = preference;
    }
    invalidateRadar();
    scheduleAnimation();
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
    invalidateRadar();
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
    invalidateRadar();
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
    const osm = attributionLink("© OpenStreetMap contributors", "https://www.openstreetmap.org/copyright");
    credits.replaceChildren(
      attributionLink("OpenFreeMap", "https://openfreemap.org/"), " · ",
      attributionLink("© OpenMapTiles", "https://openmaptiles.org/"), " · ", osm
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
    invalidateRadar();
  }

  function renderGameMap(state, { delta = 0, frozen = false, revealingCollision = false, construction = null } = {}) {
    updateCinematicIncident(construction ? null : state);
    overlayOptions.reducedMotion = animationsReduced();
    overlayOptions.freezeEffects = frozen && !revealingCollision;
    overlayOptions.snowCover = state.weather ? weatherEffects.render(state, delta, {
      reducedMotion: overlayOptions.reducedMotion, theme: overlayOptions.theme, suspended: frozen, bounds: getRadarBounds()
    }) : 0;
    const options = construction
      ? { ...overlayOptions, basemap: basemap.visible ? basemap.layer : "diagram", construction: { ...construction, airport: constructionAirport } }
      : overlayOptions;
    renderMapLayers(map, basemap, state, selectedFlightId, options);
  }

  function scheduleSetupPreview() {
    if (controls["main-menu"].hidden || controls["menu-setup"].hidden) return;
    setupPreviewDirty = true;
    scheduleAnimation();
  }

  function renderSetupPreview(delta = 0) {
    if (controls["main-menu"].hidden || controls["menu-setup"].hidden) return;
    setupPreviewDirty = false;
    const state = (setupDemo ?? menuDemo).step(delta);
    const theme = overlayOptions.theme;
    const reducedMotion = animationsReduced();
    const snowCover = setupWeatherEffects.render(state, delta, { theme, reducedMotion });
    renderMapLayers(setupMap, setupBasemap, state, undefined, {
      basemap: setupBasemap.visible ? setupBasemap.layer : "diagram", theme, snowCover, chartStyle: true,
      labelScales: overlayOptions.labelScales, showRoutes: false, reducedMotion, nightLighting: previewNightLighting(state.airport)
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

  function setAttributeIfChanged(target, name, value) {
    const text = String(value);
    if (target.getAttribute(name) !== text) target.setAttribute(name, text);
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

  function parseCareerSave(value) {
    try {
      return JSON.parse(value);
    } catch {
      return null;
    }
  }

  // Each write still verifies the stored snapshot and writer lease. Only the
  // achievement lock needs to survive separately from that serialized shift.
  function rememberCareerSave(career, snapshot, profile) {
    career.snapshot = snapshot;
    career.cheatLock = {};
    window.AirstryProgression.preserveSavedCheatLock(career.cheatLock, profile);
  }

  function loadCareerSave(mode) {
    const career = careerStorage[mode];
    try {
      const snapshot = localStorage.getItem(career.key);
      if (snapshot === career.snapshot) return undefined;
      const saved = parseCareerSave(snapshot);
      rememberCareerSave(career, snapshot, mode === "custom" ? saved?.profile : saved);
      return saved;
    } catch {
      return undefined;
    }
  }

  function showCareerFeedback(message = "") {
    for (const id of ["career-save-feedback", "setup-save-feedback", "transfer-feedback"]) {
      setText(id, message);
      controls[id].hidden = !message;
    }
    if (message && controls["transfer-dialog"].open) {
      controls["transfer-feedback"].scrollIntoView({ block: "nearest" });
    }
  }

  async function claimCareerWriter(career) {
    if (navigator.locks) {
      const available = await new Promise(resolve => {
        career.lockRequest = navigator.locks.request(career.key, { ifAvailable: true }, lock => {
          if (!lock) return resolve(false);
          return new Promise(release => {
            career.release = release;
            resolve(true);
          });
        }).catch(() => resolve(undefined));
      });
      if (available !== undefined) return available;
    }

    // Older browsers use a short renewable lease. Each write also checks the
    // saved snapshot so an expired lease cannot overwrite another tab's work.
    const leaseKey = `${career.key}-writer`;
    const readLease = () => parseCareerSave(localStorage.getItem(leaseKey));
    const ownsLease = () => readLease()?.id === careerWriterId;
    const renew = () => localStorage.setItem(leaseKey, JSON.stringify({ id: careerWriterId, expires: Date.now() + 45000 }));
    try {
      const held = readLease();
      if (held && held.id !== careerWriterId && held.expires > Date.now()) return false;
      renew();
      await new Promise(resolve => setTimeout(resolve, 40));
      if (!ownsLease()) return false;
      const heartbeat = setInterval(() => {
        try {
          if (ownsLease()) renew();
        } catch {
          // The next save reports unavailable storage.
        }
      }, 10000);
      career.ownsLease = ownsLease;
      career.release = () => {
        clearInterval(heartbeat);
        try {
          if (ownsLease()) localStorage.removeItem(leaseKey);
        } catch {
          // A stored lease expires after the final heartbeat.
        }
      };
    } catch {
      // A tab with disabled storage can still play for the current session.
      career.release = () => {};
    }
    return true;
  }

  function releaseCareerWriter(mode) {
    const career = careerStorage[mode];
    const release = career.release;
    career.release = undefined;
    career.ownsLease = undefined;
    release?.();
  }

  async function withCareerWriter(mode, action, blocked = showCareerFeedback) {
    const career = careerStorage[mode];
    if (career.release) return action();
    if (career.pending) return;
    career.pending = true;
    try {
      // A return to the menu can release the previous lock just before reopening.
      await career.lockRequest;
      if (!await claimCareerWriter(career)) {
        blocked(careerBusyMessage);
        return;
      }
      if (mode === "real") refreshInactiveProfile();
      else refreshInactiveCustomAirport();
      showCareerFeedback();
      return action();
    } finally {
      career.pending = false;
      if (controls.tower.hidden || towerMode !== mode) releaseCareerWriter(mode);
    }
  }

  function careerWriteBlocked(mode, snapshot) {
    const career = careerStorage[mode];
    if (!career.release) return true;
    if ((!career.ownsLease || career.ownsLease()) && career.snapshot === snapshot) return false;
    if (!career.stale) {
      career.stale = true;
      queueMicrotask(() => {
        if (mode === towerMode && !controls.tower.hidden) {
          for (const id of [...towerDialogs, ...builderDialogs, "game-over-dialog"]) controls[id].close();
          showMenu({ save: false });
        } else {
          releaseCareerWriter(mode);
        }
        career.snapshot = undefined;
        if (mode === "real") refreshInactiveProfile();
        else refreshInactiveCustomAirport();
        showCareerFeedback("This career was updated in another Airstry tab. Reopen it to continue from the saved progress.");
        career.stale = false;
      });
    }
    return true;
  }

  function rememberProfileAssignment(saved) {
    hasSavedProfile = Boolean(saved);
    savedAirportCode = saved?.airportCode;
  }

  function loadProfile() {
    const saved = loadCareerSave("real");
    if (saved !== undefined) rememberProfileAssignment(saved);
    return saved;
  }

  function saveProfile(profile, immediate = false) {
    const career = careerStorage.real;
    try {
      if (!immediate && deferCareerSave(profile, "real", saveProfile)) return true;
      if (careerWriteBlocked("real", localStorage.getItem(career.key))) return false;
      window.AirstryProgression.preserveSavedCheatLock(profile, career.cheatLock);
      const next = JSON.stringify(profileForStorage(profile, "real"));
      localStorage.setItem(career.key, next);
      rememberCareerSave(career, next, profile);
      rememberProfileAssignment(profile);
      profileStorageUnavailable = false;
      return true;
    } catch {
      profileStorageUnavailable = true;
      return false;
    }
  }

  function loadCustomAirport() {
    return loadCareerSave("custom");
  }

  function createCustomProgression(profile) {
    return new window.AirstryProgression({
      balance: window.AirstryAirportBuilder.startingBalance, ...profile
    }, saveCustomAirport);
  }

  function saveCustomAirport(profile = customProgression.profile, immediate = false) {
    const career = careerStorage.custom;
    try {
      if (!immediate && deferCareerSave(profile, "custom", saveCustomAirport)) return true;
      if (careerWriteBlocked("custom", localStorage.getItem(career.key))) return false;
      if (savedCustomMapSeed === customAirport.design.mapSeed) {
        window.AirstryProgression.preserveSavedCheatLock(profile, career.cheatLock);
      }
      const next = JSON.stringify({ design: customAirport.design, profile: profileForStorage(profile, "custom") });
      localStorage.setItem(career.key, next);
      rememberCareerSave(career, next, profile);
      savedCustomMapSeed = customAirport.design.mapSeed;
      customStorageUnavailable = false;
      return true;
    } catch {
      customStorageUnavailable = true;
      return false;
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
    const saved = loadProfile();
    if (saved === undefined) return;
    const refreshed = new window.AirstryProgression(saved, saveProfile);
    if (towerMode === "real") {
      progression = refreshed;
      simulation = undefined;
      tutorial = undefined;
      startingTime = undefined;
      renderProfileMenu();
    } else {
      towerSessions.real = { progression: refreshed, mapDisplay: towerSessions.real.mapDisplay };
    }
  }

  function refreshInactiveCustomAirport() {
    const saved = loadCustomAirport();
    if (saved === undefined) return;
    customAirport.design = new window.AirstryAirportBuilder(saved?.design).design;
    customProgression = createCustomProgression(saved?.profile);
    savedCustomMapSeed = saved?.design?.mapSeed;
    if (towerMode === "custom") {
      progression = customProgression;
      simulation = undefined;
      tutorial = undefined;
      startingTime = undefined;
    } else {
      towerSessions.custom = { progression: customProgression, mapDisplay: towerSessions.custom.mapDisplay };
      renderProfileMenu();
    }
  }

  function renderProfileMenu() {
    const { airportCode } = progression.profile;
    controls["new-game"].hidden = Boolean(airportCode);
    controls["resume-game"].hidden = !airportCode;
    controls["transfer-game"].hidden = !airportCode;
    const hasDesign = customAirport.design.items.length > 0;
    setText("custom-airport-label", hasDesign ? "Continue building" : "Build an airport");
    setText("custom-airport-detail", hasDesign ? "Return to your airfield" : "Design your own airfield");
    if (!airportCode) return;
    const name = progression.airportState(airportCode)?.name;
    setText("menu-base-airport", name && name !== airportCode ? name : "Resume your shift");
    setText("resume-game-label", `Continue at ${airportCode}`);
  }

  function deleteProfile() {
    if (towerMode === "custom") return;
    const expected = profileDeletionSnapshot;
    const error = message => {
      controls["delete-profile-feedback"].hidden = false;
      setText("delete-profile-feedback", message);
    };
    return withCareerWriter("real", () => {
      try {
        const saved = localStorage.getItem(profileStorageKey);
        if (saved !== expected || careerWriteBlocked("real", saved)) {
          error("The saved profile changed in another tab. Reopen Profile to review it.");
          return;
        }
        localStorage.removeItem(profileStorageKey);
      } catch {
        error("This browser could not delete your saved profile.");
        return;
      }
      rememberCareerSave(careerStorage.real, null, null);
      rememberProfileAssignment(null);
      profileStorageUnavailable = false;
      progression = new window.AirstryProgression(null, saveProfile);
      simulation = undefined;
      controls["delete-profile-dialog"].close();
      controls["profile-dialog"].close();
      showMenu({ save: false });
    }, error);
  }

  function handleCareerStorageChange(event) {
    for (const [mode, career] of Object.entries(careerStorage)) {
      const leaseChanged = career.ownsLease && event.key === `${career.key}-writer`;
      if (event.key !== career.key && event.key !== null && !leaseChanged) continue;
      if (career.release) {
        try {
          careerWriteBlocked(mode, localStorage.getItem(career.key));
        } catch {
          // A storage failure is surfaced by the next save.
        }
        continue;
      }
      if (mode === "custom") {
        refreshInactiveCustomAirport();
      } else {
        refreshInactiveProfile();
        if (towerMode === "real" && !controls["menu-setup"].hidden && progression.profile.airportCode !== setupOriginCode) {
          cancelNewGameSetup();
        }
      }
      if (mode === towerMode && controls["profile-dialog"].open) {
        if (document.activeElement !== controls["profile-name"]) controls["profile-name"].value = progression.profile.name;
        renderProfile();
        renderProfileAchievements();
      }
    }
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

  function nightLightingAtHour(hour) {
    return Number(hour) < 6 || Number(hour) >= 18;
  }

  function previewNightLighting(airport) {
    const timezone = airport.timezone || "UTC";
    const minute = Math.floor(Date.now() / 60000);
    if (previewClock?.timezone !== timezone || previewClock.minute !== minute) {
      const format = previewClock?.timezone === timezone ? previewClock.format : localClock(timezone);
      const hour = format.formatToParts(minute * 60000).find(part => part.type === "hour").value;
      previewClock = { timezone, minute, format, nightLighting: nightLightingAtHour(hour) };
    }
    return previewClock.nightLighting;
  }

  function localTimeParts(format, time) {
    return Object.fromEntries(format.formatToParts(time).map(part => [part.type, part.value]));
  }

  function setTowerHour(state, targetHour) {
    const elapsed = state.elapsed * 1000;
    let time = Math.floor((startingTime + elapsed) / 1000) * 1000;
    // Check the new wall time twice in case the first adjustment crossed a daylight-saving change.
    for (let attempt = 0; attempt < 2; attempt++) {
      const { hour, minute, second } = localTimeParts(slotClockFormat, time);
      time += (targetHour * 3600 - (Number(hour) * 3600 + Number(minute) * 60 + Number(second))) * 1000;
    }
    startingTime = time - elapsed;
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

  function deferCareerSave(profile, mode, save) {
    if (mode !== towerMode || controls.tower.hidden || simulation?.progression?.profile !== profile) return false;
    if (!pendingCareerSaves.has(mode)) queueMicrotask(() => flushDeferredCareerSave(mode));
    pendingCareerSaves.set(mode, { profile, save });
    return true;
  }

  function flushDeferredCareerSave(mode) {
    const write = pendingCareerSaves.get(mode);
    pendingCareerSaves.delete(mode);
    if (write) write.save(write.profile, true);
  }

  function profileForStorage(profile, mode) {
    if (mode !== towerMode || simulation?.progression?.profile !== profile
      || simulation.getState().airport.icao !== profile.airportCode || !Number.isFinite(startingTime)) return profile;
    return { ...profile, shift: {
      checkpoint: simulation.createCheckpoint(), startingTime, mapDisplay: controls["geography-layer"].value
    } };
  }

  function flushCareer() {
    // A paused clearance may have changed even when the progression clock did not move.
    if (simulation) progression.save();
    else progression.flush();
    flushDeferredCareerSave(towerMode);
  }

  function resumeSavedShift() {
    const { airportCode, shift } = progression.profile;
    if (!Number.isFinite(shift?.startingTime) || shift.checkpoint?.state?.gameOver) return false;
    const airport = window.AirstrySimulation.checkpointAirport(shift.checkpoint, airportCode);
    if (!airport || Boolean(airport.custom) !== (towerMode === "custom")) return false;
    simulation = new window.AirstrySimulation(airport, { progression, checkpoint: shift.checkpoint });
    startingTime = shift.startingTime;
    setMapDisplay(shift.mapDisplay === "diagram" ? "diagram" : "map");
    return true;
  }

  function startAirport(airport, options, mapDisplay) {
    const saveTransfer = options.transferProfile && hasSavedProfile;
    const nextProgression = saveTransfer ? new window.AirstryProgression(progression.profile, saveProfile) : progression;
    const nextSimulation = new window.AirstrySimulation(airport, {
      ambientTraffic: savedAmbientTraffic(), ...options, progression: nextProgression
    });
    if (saveTransfer && savedAirportCode !== airport.icao) {
      showCareerFeedback("The transfer could not be saved. Your current assignment is still active.");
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
    flushCareer();
  }

  function mountTower() {
    const state = simulation.getState();
    const { airport } = state;
    mountedSimulation = simulation;
    clockFormat = localClock(airport.timezone);
    slotClockFormat = localClock(airport.timezone, true);
    const narrow = compactTower.matches;
    selectedFlightId = narrow ? null : state.flights[0]?.id;
    lastClearance = "";
    lastWeather = undefined;
    lastRunways = undefined;
    lastRadioMessage = null;
    progressiveFlightId = undefined;
    hoveredTaxiDestination = undefined;
    map.clearTaxiTargetFocus();
    setText("taxi-target-announcement", "");
    controls["cheat-code"].value = "";
    controls["cheat-code"].removeAttribute("aria-invalid");
    controls["cheat-feedback"].hidden = true;
    gameOverRevealAt = undefined;
    flightStrips.clear();
    controls["flight-list"].replaceChildren();
    controls["traffic-panel"].open = !narrow;
    controls["airport-stats-panel"].open = !narrow;
    controls["passenger-reviews-panel"].open = false;
    mountAirportControls(airport);
    controls["operations-tool"].open = false;
    controls["runway-maintenance-feedback"].hidden = true;
    controls["snow-plow-error"].hidden = true;
    setText("snow-plow-error", "");
    controls["debris-cleanup-error"].hidden = true;
    setText("debris-cleanup-error", "");
    lastDebrisOperations = undefined;

    if (map.airport === airport) map.resetView();
    else map.setAirport(airport, { preserveView: map.airport?.custom && airport.custom });
  }

  function renderTowerHeading(name, code) {
    setText("airport-title", code);
    controls["airport-title"].setAttribute("aria-label", `${name} (${code})`);
  }

  function showTowerWindow() {
    controls["main-menu"].hidden = true;
    menuMap.releaseBuffers();
    controls.tower.hidden = false;
    controls["session-nav"].hidden = false;
    controls["session-controls"].hidden = false;
    invalidateRadarLayout();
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
    renderTowerHeading(state.airport.name, state.airport.icao);
    controls["edit-custom-airport"].hidden = !state.airport.custom;
    document.title = `Airstry · ${state.airport.icao} Tower`;
    if (!tutorial && !hasSeenTutorial()) tutorial = new window.AirstryTutorial();
    renderHud(state);
    controls["airport-title"].focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  function showMenu({ save = true } = {}) {
    const mode = towerMode;
    if (save) flushCareer();
    cameraKeys.clear();
    map.cancelVector();
    closeRunwayQuick();
    weatherEffects.silenceThunder();
    radioSpeech.reset(simulation?.getState().log ?? []);
    dismissTowerSettings();
    controls["music-player"].close();
    controls["collision-replay-dialog"].close();
    hideTutorialGuide();
    controls.tower.hidden = true;
    map.releaseBuffers();
    basemap.releaseBuffers();
    weatherEffects.releaseBuffers();
    updateCinematicIncident(null);
    syncMusicPause(false);
    controls["session-nav"].hidden = true;
    controls["session-controls"].hidden = true;
    setTowerBuilding(false);
    if (towerMode === "custom") {
      switchTowerMode("real");
      refreshInactiveProfile();
    }
    releaseCareerWriter(mode);
    controls["main-menu"].hidden = false;
    renderProfileMenu();
    document.title = "Airstry";
    renderMenuMap();
    scheduleAnimation();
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
      closeRunwayQuick();
      controls["passenger-reviews-panel"].open = false;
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
    invalidateRadarLayout();
  }

  function renderCustomTowerHeading() {
    renderTowerHeading(customAirport.design.name, window.AirstryAirportBuilder.airportCode);
  }

  function mountAirportControls(airport) {
    lastRunways = undefined;
    runwayTiles.clear();
    for (const role of runwayRoles) {
      const group = `${role}-runway`;
      renderRunwayTiles(airport, group);
      for (const tile of controls[group].children) {
        const id = tile.querySelector("input").value;
        const surface = simulation.runwaySurfaceKey(id) ?? id;
        if (!runwayTiles.has(surface)) runwayTiles.set(surface, []);
        runwayTiles.get(surface).push({ tile, detail: tile.querySelector(".setup-tile-detail") });
      }
    }
    mountSnowRunwayRows(airport);
    mountRunwayMaintenance(airport.icao);
  }

  function refreshConstructionAirport() {
    const draft = customAirport.toAirport({ allowIncomplete: true });
    const current = simulation?.getState().airport;
    constructionAirport = current && JSON.stringify(current) === JSON.stringify(draft) ? current : draft;
  }

  function openCustomBuilder() {
    return withCareerWriter("custom", enterCustomBuilder);
  }

  function enterCustomBuilder() {
    switchTowerMode("custom");
    if (!simulation) resumeSavedShift();
    flushCareer();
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
      customBuilderUI.setStatus("Tower operations are paused. Your flights resume when you finish building.");
    }
  }

  function startCustomTower(confirmContractImpact = false) {
    const airport = customAirport.toAirport();
    if (!airport) return;
    if (!confirmContractImpact) {
      const airlines = window.AirstrySimulation.eligibleAirlinesFor(airport);
      const impacts = progression.previewConstructionContracts(airport, airlines);
      if (impacts.length) {
        customBuilderUI.showContractImpact(impacts);
        return;
      }
    }
    const previous = simulation?.getState();
    if (previous && !previous.gameOver) {
      const { changed, issue } = simulation.applyAirportLayout(airport);
      if (issue) {
        customBuilderUI.setStatus(issue, true);
        return;
      }
      setTowerBuilding(false);
      if (changed) mountAirportControls(airport);
      showTower();
      flushCareer();
      return;
    }
    setTowerBuilding(false);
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
    const surface = guide.closest("dialog");
    tutorial = undefined;
    tutorialDismissed = true;
    hideTutorialGuide();
    if (restoreFocus) {
      const close = surface?.querySelector("[data-close]");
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
    const surface = [...document.querySelectorAll("dialog:modal:not(#music-player)")].at(-1);
    const selectedFlight = state.flights.find(flight => flight.id === selectedFlightId);
    const airportTab = surface === controls["airport-management-dialog"]
      ? surface.querySelector('[role="tab"][aria-selected="true"]')?.id : undefined;
    const operationsOpen = controls["operations-tool"].open;
    const view = tutorial.update({ state, selectedFlight, dialog: surface?.id ?? "", airportTab, operationsOpen,
      divertOnly: Boolean(controls["clearance-main"].querySelector('[data-command="divert"]:only-child')),
      paused: state.paused || Boolean(surface) });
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
    if (target && (surface || controls["traffic-panel"].contains(target) || controls["clearance-panel"].contains(target)
      || (operationsOpen && controls["operations-tool"].contains(target)))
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
    const minute = state ? Math.floor((startingTime + state.elapsed * 1000) / 60000) : null;
    if (towerClock?.format === format && towerClock.minute === minute) return;
    towerClock = { format, minute };
    const parts = state ? localTimeParts(format, minute * 60000) : {};
    overlayOptions.nightLighting = Boolean(state && nightLightingAtHour(parts.hour));
    setText("clock", state ? `${parts.hour}:${parts.minute}` : "--:--");
    setText("clock-zone", parts.timeZoneName || (state ? "LOCAL" : "UTC"));
  }

  function renderTransportSelection(id, option, selected) {
    if (transportSelections.get(id) === selected) return;
    transportSelections.set(id, selected);
    for (const button of controls[id].children) {
      setAttributeIfChanged(button, "aria-pressed", button.dataset[option] === selected);
    }
  }

  function renderTransport(state) {
    const pause = controls["pause-button"];
    pause.toggleAttribute("disabled", state.gameOver);
    pause.toggleAttribute("hidden", state.gameOver);
    controls["settings-toggle"].toggleAttribute("disabled", state.gameOver);
    setAttributeIfChanged(pause, "aria-pressed", state.paused);
    setAttributeIfChanged(pause, "aria-label", state.paused ? "Resume simulation" : "Pause simulation");
    setAttributeIfChanged(controls["pause-icon"], "href", state.paused ? "#i-play" : "#i-pause");
    controls["radar-paused"].toggleAttribute("hidden", state.gameOver || (!state.paused && !isTowerSuspended()));
    setText("pause-label", state.paused ? "Resume" : "Pause");

    renderTransportSelection("speed-buttons", "speed", String(state.speed));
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
    renderTransportSelection("collision-mode", "mode", state.collisionMode);
    setText("collision-mode-note", collisionModeDescription(state.collisionMode));
    renderTransportSelection("incident-rate", "incidentRate", state.incidentRate);
    renderTransportSelection("airport-incident-rate", "incidentRate", state.airportIncidentRate);
    renderTransportSelection("ambient-traffic", "ambientTraffic", state.ambientTraffic);
    renderTransportSelection("touch-and-go", "touchAndGo", state.touchAndGoEnabled ? "on" : "off");
    renderTransportSelection("schedule-priority", "schedulePriority", prioritiseSchedule ? "yes" : "no");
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
    let scenarioFlightId;
    const code = input.value.trim().toLowerCase();
    switch (code) {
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
      case "day":
      case "night": {
        const day = code === "day";
        setTowerHour(state, day ? 12 : 22);
        message = day ? "Tower clock set to 12:00 local time." : "Tower clock set to 22:00 local time.";
        break;
      }
      case "dev1":
      case "dev2":
      case "dev3":
      case "dev4": {
        const scenario = simulation.loadDevScenario(code);
        if (scenario.error) {
          showCheatFeedback(scenario.error, true);
          return;
        }
        message = scenario.message;
        scenarioFlightId = scenario.flightId;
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
    if (scenarioFlightId) selectFlight(scenarioFlightId);
    else renderHud(state);
  }

  function renderAirportStats(state) {
    const airport = state.airport.icao;
    const reputation = progression.airportState(airport).reputation;
    const contracts = progression.activeContractCount(airport);
    const { balance, transactions } = progression.profile;
    const { income, incomePaused, staffWage, managerWage = 0, paymentInterval } = simulation.operatingForecast();
    const expenses = staffWage + managerWage;
    setText("airport-stats-balance", money.format(balance));
    setText("airport-stats-contracts", `${contracts} ${contracts === 1 ? "contract" : "contracts"}`);
    setText("airport-stats-cycle-interval", `${paymentInterval / 60} simulated min`);
    setText("airport-stats-income-label", incomePaused ? "Income paused" : "Income");
    setText("airport-stats-cycle-income", money.format(income));
    setText("airport-stats-cycle-expenses", money.format(expenses));
    controls["airport-stats-cycle-income"].toggleAttribute("data-active", income > 0);
    controls["airport-stats-cycle-expenses"].toggleAttribute("data-active", expenses > 0);
    setText("airport-stats-reputation", `${reputation} / 100`);
    const capacity = state.airport.capacity;
    controls["airport-stats-capacity-row"].toggleAttribute("hidden", !capacity);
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

  const passengerReviewActions = {
    shops: { label: "View terminal shops", dialog: true, open: () => focusAirportInvestment("airport-terminal-shops") },
    crews: { label: "View maintenance crews", dialog: true, open: () => focusAirportInvestment("airport-maintenance-crews") },
    parking: { label: "Open parking tools", open: () => {
      openCustomBuilder();
      customBuilderUI.setCatalogOpen(true);
      byId("builder-catalog").querySelector('button[data-type="parking-small"]').focus();
    } },
    maintenance: { label: "Review runway maintenance", open: () => focusRunwayOperation("airport-runways-title") },
    runways: { label: "Check active runways", open: () => {
      const runways = byId("runway-title").closest("details");
      runways.open = true;
      runways.querySelector("summary").focus({ preventScroll: true });
    } },
    traffic: { label: "Check traffic deadlines", open: () => {
      const traffic = controls["traffic-panel"];
      traffic.open = true;
      renderFlights(simulation.getState());
      traffic.querySelector("summary").focus({ preventScroll: true });
    } }
  };

  function focusAirportInvestment(id) {
    showProgressionDialog("airport-management-dialog", "airport-management-tab");
    byId(id).focus();
  }

  function renderPassengerReviews(state) {
    const reviews = progression.airportState(state.airport.icao)?.passengerReviews;
    if (reviews === lastPassengerReviews) return;
    lastPassengerReviews = reviews;
    setText("passenger-reviews-count", reviews?.length ? `${reviews.length} recent` : "No reviews");
    const entries = (reviews ?? []).slice().reverse().map(review => {
      const row = makeElement("li", "passenger-review");
      const heading = makeElement("div", "passenger-review-heading");
      const name = makeElement("strong", "", review.name);
      const rating = makeElement("span", "passenger-review-rating");
      rating.setAttribute("role", "img");
      rating.setAttribute("aria-label", `${review.stars} out of 5 stars`);
      for (let index = 0; index < 5; index++) {
        const star = makeIcon("star");
        if (index < review.stars) star.classList.add("is-filled");
        rating.append(star);
      }
      heading.append(name, rating);
      const identity = makeElement("p", "passenger-review-meta", `${review.age} · ${review.profession}`);
      const destination = makeElement("p", "passenger-review-meta", `Flying to ${review.destination}`);
      const comment = makeElement("p", "passenger-review-text", review.text);
      row.append(heading, identity, destination, comment);
      const action = passengerReviewActions[review.topic];
      if (action && (review.topic !== "parking" || towerMode === "custom")) {
        const button = makeElement("button", "text-button passenger-review-action", action.label);
        button.type = "button";
        button.dataset.reviewAction = review.topic;
        if (action.dialog) button.setAttribute("aria-haspopup", "dialog");
        row.append(button);
      }
      return row;
    });
    controls["passenger-reviews-feed"].replaceChildren(...entries);
    controls["passenger-reviews-feed"].hidden = !entries.length;
    controls["passenger-reviews-empty"].hidden = entries.length > 0;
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

  function savedAmbientTraffic() {
    try {
      const level = localStorage.getItem(ambientTrafficStorageKey);
      if (ambientTrafficLevels.has(level)) return level;
    } catch {
      // The default applies when browser storage is unavailable.
    }
    return "normal";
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
    if (weather.mist || weather.visibility < 3) return "fog";
    return weather.condition === "Clear" ? "sun" : "cloud";
  }

  function headwindSummary(headwind) {
    return `${Math.abs(headwind)} kt ${headwind < 0 ? "tailwind" : "headwind"}`;
  }

  function windSummary(headwind, crosswind) {
    return `${headwindSummary(headwind)} · ${crosswind} kt crosswind`;
  }

  function renderRunwayWindChart(airport, weather, activeRunways) {
    const runways = airport.runways.filter(runway => runway.ends.length === 2);
    const ends = runways.flatMap(runway => runway.ends);
    const minX = Math.min(...ends.map(end => end.x));
    const maxX = Math.max(...ends.map(end => end.x));
    const minY = Math.min(...ends.map(end => end.y));
    const maxY = Math.max(...ends.map(end => end.y));
    const scale = Math.min(90 / Math.max(1, maxX - minX), 53 / Math.max(1, maxY - minY));
    const project = end => ({
      x: 66 + (end.x - (minX + maxX) / 2) * scale,
      y: 46 + (end.y - (minY + maxY) / 2) * scale
    });
    const pavement = [];
    const labels = [];
    for (const runway of runways) {
      const [first, last] = runway.ends.map(project);
      const dx = last.x - first.x;
      const dy = last.y - first.y;
      const length = Math.hypot(dx, dy);
      if (!length) continue;
      pavement.push(chartElement("line", { x1: first.x, y1: first.y, x2: last.x, y2: last.y }));
      for (const [index, end] of runway.ends.entries()) {
        const point = index ? last : first;
        const offset = index ? 14 : -14;
        const width = 6 * end.id.length + 4;
        const position = [0, 10, -10, 20, -20, 30, -30].map(shift => ({
          x: Math.min(130 - width / 2, Math.max(width / 2, point.x + (dx * offset - dy * shift) / length)),
          y: Math.min(85, Math.max(7, point.y + (dy * offset + dx * shift) / length))
        })).find(({ x, y }) => labels.every(label =>
          Math.abs(label.x - x) >= (label.width + width) / 2 || Math.abs(label.y - y) >= 11));
        if (!position) continue;
        const arriving = activeRunways.arrival.includes(end.id);
        const departing = activeRunways.departure.includes(end.id);
        labels.push({ ...position, point, width, id: end.id, role: arriving ? "arrival" : departing ? "departure" : "" });
      }
    }
    const leaders = labels.map(({ x, y, point }) => chartElement("line",
      { class: "runway-wind-leader", x1: point.x, y1: point.y, x2: x, y2: y }));
    const designators = labels.map(({ x, y, id, role }) => chartElement("text", {
      x, y, "text-anchor": "middle", "dominant-baseline": "central", "data-role": role
    }, id));
    controls["runway-wind-pavement"].replaceChildren(...pavement, ...leaders, ...designators);
    const calm = !weather.speed && !weather.gust;
    const wind = calm ? "Calm" : weatherWind(weather);
    controls["runway-wind-arrow"].toggleAttribute("hidden", calm);
    controls["runway-wind-arrow"].setAttribute("transform", `rotate(${weather.direction} 149 48)`);
    controls["runway-wind-chart"].setAttribute("aria-label",
      `North-up diagram. Runway ends ${ends.map(end => end.id).join(", ")}. ${calm ? "Calm wind" : `Wind from ${wind}`}.`);
    setText("runway-weather-condition", weather.condition);
    setText("runway-weather-wind", wind);
    setText("runway-weather-visibility", weatherVisibility(weather.visibility));
    const lowVisibility = weather.visibility < 3;
    controls["runway-visibility-note"].hidden = !lowVisibility;
    if (lowVisibility) {
      const { commercial, ga } = window.AirstrySimulation.visibilityMinimums;
      const minimums = ({ land, takeoff }) => `${weatherVisibility(land)} to land, ${weatherVisibility(takeoff)} to take off`;
      const restriction = weather.visibility < commercial.takeoff ? "Landings and takeoffs suspended. "
        : weather.visibility < commercial.land ? "Landings suspended. " : "";
      setText("runway-visibility-note", `${restriction}Minimum visibility · Commercial ${minimums(commercial)}. Instrument GA ${minimums(ga)}.`);
    }
  }

  function renderWeather(state) {
    const { weather, activeRunways } = state;
    if (weather === lastWeather && activeRunways === lastRunways) return;
    lastWeather = weather;
    lastRunways = activeRunways;
    const instrumentOnly = simulation.gaWeatherRestricted();
    controls["radar-flight-rules"].parentElement.classList.toggle("is-instrument-only", instrumentOnly);
    setText("radar-flight-rules", instrumentOnly ? "IFR" : "VFR");
    setText("radar-flight-rules-announcement", instrumentOnly
      ? "Instrument flight rules. VFR operations are suspended."
      : "Visual flight rules.");
    const wind = weather.speed || weather.gust ? weatherWind(weather) : "Calm";
    const visibility = weatherVisibility(weather.visibility);
    const icon = `#i-${weatherIcon(weather)}`;
    setText("radar-weather-condition", weather.condition);
    setText("radar-weather-readings", `${wind} · ${visibility}`);
    controls["radar-weather-icon"].setAttribute("href", icon);
    setText("weather-condition", weather.condition);
    setText("weather-panel-mode", weatherSource(state.weatherMode));
    setText("weather-temperature", `${weather.temperature} °C`);
    setText("weather-wind", weatherWind(weather));
    setText("weather-visibility", visibility);
    controls["weather-icon"].setAttribute("href", icon);
    renderRunwayWindChart(state.airport, weather, activeRunways);
    for (const role of runwayRoles) {
      const group = `${role}-runway`;
      selectRunwayTiles(group, activeRunways[role]);
      for (const input of controls[group].querySelectorAll("input")) {
        const { headwind, crosswind } = simulation.windFor(input.value);
        const reading = input.closest("label").querySelector(".runway-tile-wind");
        reading.firstElementChild.textContent = headwindSummary(headwind);
        reading.lastElementChild.textContent = `${crosswind} kt crosswind`;
        reading.classList.toggle("is-warning", headwind < 0 || crosswind > 19);
      }
    }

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
    if (flight.emergency || flight.response || runwayExcursion(flight)) return "emergency";
    if (minimumFuel(flight) || flight.sectorExitWarning) return "hold";
    if (flight.missedApproachReason) return "missed";
    if (hasRejectedTakeoff(flight) || flight.groundIncident) return "rejected";
    if (flight.wakeEncounter || flight.weatherDeferred) return "hold";
    if (flight.taxiFollowing || ["holding-short", "lined-up", "runway-exit", "taxi-held", "at-taxi-point"].includes(flight.status)) return "hold";
    if (flight.status === "approaching" && flight.approachMode === "holding") return "hold";
    if (approachStatuses.has(flight.status)) return "arrival";
    if (flight.takeoffCleared || departureStatuses.has(flight.status)) return "departure";
    return "ground";
  }

  function hasRejectedTakeoff(flight) {
    return Boolean(flight?.rejectedTakeoffReason && rejectedTakeoffStatuses.has(flight.taxiHeldFrom ?? flight.status));
  }

  function runwayExcursion(flight) {
    const incident = flight?.groundIncident;
    return incident && incident.kind !== "stand-return" ? incident : null;
  }

  function flightStatusText(flight) {
    if (flight.runwayHold?.waiting) return `Hold short ${flight.runwayHold.runway}`;
    if (flight.status === "at-gate" && flight.weatherDeferred) return "Weather deferred";
    if (flight.status === "diverting" && !flight.emergency) return flight.sectorExitWarning ? "Handoff due" : flightStatuses.diverting;
    if (flight.response) return (runwayExcursion(flight) ? recoveryLabels : responseLabels)[flight.response.phase];
    if (flight.status === "runway-excursion") return runwayExcursion(flight)?.title ?? flightStatuses[flight.status];
    if (flight.emergency?.status === "landed") return "Emergency rollout";
    if (flight.emergency?.status === "expired") return "Emergency overdue";
    if (flight.status === "diverting") return "Emergency diversion";
    if (flight.emergency) return "Emergency";
    if (minimumFuel(flight)) return "Minimum fuel";
    if (flight.sectorExitWarning) return "Leaving sector soon";
    if (flight.missedApproachReason) return "Missed approach";
    if (flight.wakeEncounter) return "Wake turbulence";
    if (flight.taxiFollowing) return flight.speed === 0 ? "Waiting for traffic" : "Taxi queue";
    if (flight.status === "holding-short" && flight.route.length) return "Departure queue";
    if (flight.touchAndGoActive) return "Touch-and-go";
    if (flight.sequenceHold) return "Spacing hold";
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
    if (flight.altitude > 0) {
      const altitude = `${localNumbers.format(Math.round(flight.altitude / 50) * 50)} ft`;
      return flight.arrivalSequence > 0 ? `No. ${flight.arrivalSequence} · ${altitude}` : altitude;
    }
    const atOrInboundToStand = ["at-gate", "pushing-back", "taxiing-in", "parked"].includes(flight.status)
      || flight.taxiHeldFrom === "taxiing-in";
    if (flight.gate && atOrInboundToStand) return `Stand ${flight.gate}`;
    if (flight.taxiway && (flight.status === "taxiing-to-point" || flight.status === "at-taxi-point"
      || flight.taxiHeldFrom === "taxiing-to-point")) return `Taxiway ${flight.taxiway}`;
    if (flight.runway) {
      const intersection = flight.departureEntry?.taxiway ?? flight.landingExit?.taxiway;
      return `RWY ${flight.runway}${intersection ? ` · ${intersection}` : ""}`;
    }
    return "Surface";
  }

  function makeFlightStrip(flight) {
    const button = makeElement("button", "flight-strip");
    button.type = "button";
    button.dataset.flightId = flight.id;
    button.setAttribute("aria-keyshortcuts", "ArrowUp ArrowDown");
    const spokenCallsign = radioCallsign(flight);
    if (spokenCallsign !== flight.callsign) button.title = spokenCallsign;

    const top = makeElement("span", "flight-strip-top");
    const identity = makeElement("span", "flight-identity");
    const direction = makeElement("span", "flight-direction");
    direction.setAttribute("role", "img");
    identity.append(direction, makeElement("strong", "flight-callsign", flight.callsign), makeElement("span", "flight-model", flight.type));
    const status = makeElement("span", "flight-status");
    top.append(identity, status);

    const bottom = makeElement("span", "flight-strip-bottom");
    const timing = makeElement("span", "flight-timing");
    const detail = makeElement("span", "flight-meta");
    const deadline = makeElement("span", "flight-emergency-time");
    const turnaround = makeElement("span", "flight-ground-timer");
    deadline.hidden = true;
    turnaround.hidden = true;
    timing.append(deadline, turnaround);
    bottom.append(timing, detail);
    button.append(top, bottom);
    button.addEventListener("click", () => pickFlight(flight.id));
    return { button, direction, status, detail, deadline, turnaround };
  }

  function renderFlightDirection(target, flight) {
    const isArrival = flight.direction === "arrival";
    const label = isArrival ? "Arrival" : "Departure";
    const rules = flight.kind === "ga" ? ` · ${flight.instrumentRated ? "IFR" : "VFR"}` : "";
    if (target.title === label + rules) return;
    target.dataset.direction = flight.direction;
    target.classList.toggle("arrival-text", isArrival);
    target.classList.toggle("departure-text", !isArrival);
    target.title = label + rules;
    target.setAttribute("aria-label", target.title);
    target.replaceChildren(makeIcon(isArrival ? "land" : "takeoff"));
  }

  function emergencyPriority(flight) {
    const emergency = flight.emergency;
    if (emergency?.status === "expired" && Number.isFinite(emergency.crashAt)) return 0;
    if (emergency?.status === "active" || emergency?.status === "expired") return 1;
    return emergency || flight.response || runwayExcursion(flight) ? 2 : 3;
  }

  function flightDeadline(flight) {
    if (flight?.status === "diverting") return flight.diversion?.exitAt;
    return flight?.handoffDeadline ?? flight?.groundDeadline;
  }

  function prioritizedTraffic(flights) {
    const emergencyDeadline = ({ emergency }) => (emergency?.status === "expired" ? emergency.crashAt : null)
      ?? emergency?.deadline ?? 0;
    return [...flights].sort((first, second) => emergencyPriority(first) - emergencyPriority(second)
      || emergencyDeadline(first) - emergencyDeadline(second)
      || (prioritiseSchedule ? (flightDeadline(first) ?? Infinity) - (flightDeadline(second) ?? Infinity) : 0));
  }

  function emergencyTime(flight, elapsed) {
    return formatElapsed(Math.ceil(flight.emergency.deadline - elapsed));
  }

  function emergencyCrashTime(flight, elapsed) {
    const emergency = flight.emergency;
    return emergency?.status === "expired" && Number.isFinite(emergency.crashAt)
      ? formatElapsed(Math.ceil(emergency.crashAt - elapsed)) : "";
  }

  function responseTime(response, elapsed) {
    return formatElapsed(Math.ceil(response.clearAt - elapsed));
  }

  function renderFlightDeadline(target, flight, elapsed) {
    const deadline = flightDeadline(flight);
    if (target.toggleAttribute("hidden", !Number.isFinite(deadline))) return;
    const remaining = deadline - elapsed;
    const time = formatElapsed(Math.ceil(Math.abs(remaining)));
    if (flight.status === "diverting") {
      setAttributeIfChanged(target, "data-overdue", Boolean(flight.sectorExitWarning));
      const text = `Sector exit in ${time}`;
      if (target.textContent !== text) target.textContent = text;
      return;
    }
    if (Number.isFinite(flight.handoffDeadline)) {
      setAttributeIfChanged(target, "data-overdue", Boolean(flight.handoffLate));
      const text = flight.handoffLate ? `Handoff ${time} overdue · penalty applied` : `Handoff in ${time}`;
      if (target.textContent !== text) target.textContent = text;
      return;
    }
    const overdue = remaining <= 0;
    setAttributeIfChanged(target, "data-overdue", overdue);
    const penalties = flight.groundPenalties || 0;
    const arrival = flight.direction === "arrival";
    const strip = target !== controls["clearance-ground-timer"];
    const summary = overdue ? `${time} overdue` : `${time} to ${arrival ? "stand" : "takeoff"}`;
    if (strip && target.textContent === summary) return;
    const timing = overdue ? `${time} overdue · ${penalties} ${penalties === 1 ? "penalty" : "penalties"}`
      : arrival ? `${time} left` : `${time} to get airborne`;
    const text = arrival ? `Stand by ${slotClockFormat.format(startingTime + flight.groundDeadline * 1000)} · ${timing}` : timing;
    if (strip) {
      target.textContent = summary;
      target.title = text;
    } else if (target.textContent !== text) target.textContent = text;
  }

  function renderFlights(state) {
    const list = controls["flight-list"];
    const focused = list.contains(document.activeElement) ? document.activeElement.closest(".flight-strip") : null;
    const flights = prioritizedTraffic(state.flights);
    const liveIds = new Set();
    let activeCount = 0;
    let firstActiveId;
    for (const flight of flights) {
      liveIds.add(flight.id);
      if (completeStatuses.has(flight.status)) continue;
      firstActiveId ??= flight.id;
      activeCount++;
    }
    // Keep the traffic selection usable without moving the radar camera.
    if (selectedFlightId !== null && !liveIds.has(selectedFlightId)) {
      selectedFlightId = firstActiveId;
    }
    setText("active-count", `${activeCount} active`);
    const disableCycling = activeCount < 2;
    if (controls["previous-flight"].disabled !== disableCycling) {
      controls["previous-flight"].disabled = controls["next-flight"].disabled = disableCycling;
    }

    for (const [id, strip] of flightStrips) {
      if (!liveIds.has(id)) {
        strip.button.remove();
        flightStrips.delete(id);
      }
    }

    if (!flights.length) {
      if (list.firstElementChild !== flightEmpty) list.replaceChildren(flightEmpty);
      if (focused) controls["traffic-panel"].querySelector("summary").focus({ preventScroll: true });
      return;
    }

    flightEmpty.remove();
    let current = list.firstElementChild;
    for (const flight of flights) {
      if (!flightStrips.has(flight.id)) flightStrips.set(flight.id, makeFlightStrip(flight));
      const { button, direction, status, detail, deadline, turnaround } = flightStrips.get(flight.id);
      renderFlightDirection(direction, flight);
      const atRisk = state.collisionWarnings.includes(flight.id);
      const statusText = atRisk ? "Collision risk" : flightStatusText(flight);
      const detailText = flightDetail(flight);
      if (status.textContent !== statusText) status.textContent = statusText;
      if (detail.textContent !== detailText) detail.textContent = detailText;
      const crash = emergencyCrashTime(flight, state.elapsed);
      const deadlineAction = flight.status === "diverting" ? "hand off" : "land";
      const countdown = flight.response?.phase === "stopped" ? `${responseTime(flight.response, state.elapsed)} until escort`
        : flight.emergency?.status === "active" ? `${emergencyTime(flight, state.elapsed)} to ${deadlineAction}`
          : crash ? `${crash} until crash` : "";
      deadline.toggleAttribute("hidden", !countdown);
      if (countdown && deadline.textContent !== countdown) deadline.textContent = countdown;
      renderFlightDeadline(turnaround, flight, state.elapsed);
      setAttributeIfChanged(button, "data-tone", atRisk ? "collision" : flightTone(flight));
      setAttributeIfChanged(button, "aria-pressed", flight.id === selectedFlightId);
      if (current !== button) list.insertBefore(button, current);
      current = button.nextElementSibling;
    }
    if (focused && document.activeElement !== focused) {
      const replacement = focused.isConnected ? focused : flightStrips.get(selectedFlightId ?? firstActiveId)?.button;
      (replacement ?? controls["traffic-panel"].querySelector("summary")).focus();
    }
  }

  function clearanceDescription(flight, state) {
    const runway = flight.runway;
    const entry = flight.departureEntry?.taxiway;
    const departure = entry ? `${runway} at ${entry}` : runway;
    const exit = flight.landingExit?.taxiway;
    if (flight.runwayHold?.waiting) {
      const { runway } = flight.runwayHold;
      const onward = flight.taxiHeldFrom === "emergency-escort" ? (flight.gate ? `stand ${flight.gate}` : "the apron")
        : flight.taxiHeldFrom === "landing" ? (exit ? `exit ${exit}` : "the runway exit")
        : flight.taxiHeldFrom === "taxiing-in" ? `stand ${flight.gate}`
        : flight.taxiHeldFrom === "taxiing-to-point" ? `taxiway ${flight.taxiway}` : `runway ${departure}`;
      return `Holding short of ${runway} en route to ${onward}. Check traffic before crossing.`
        + (flight.taxiHeldFrom === "lining-up" ? " Line up and wait after crossing."
          : flight.takeoffCleared || flight.taxiHeldFrom === "taking-off" ? " Takeoff clearance remains in effect." : "");
    }
    if (flight.status === "diverting") {
      const { name, icao, reason = "Third go-around.", penalized } = flight.diversion ?? {};
      const destination = name && icao && name !== icao ? `${name} (${icao})` : name || icao || "an alternate airfield";
      return `${reason} Diverting to ${destination}.${penalized ? " Diversion penalty applied." : ""} Hand off to Center before sector exit or lose 0.5 tower safety points.`;
    }
    if (flight.response) return runwayExcursion(flight) ? "Emergency services are recovering this aircraft."
      : "Emergency services are managing this aircraft.";
    if (flight.sectorExitWarning) {
      const instruction = simulation.visibilityRestriction(flight, "land")
        ? "Divert now with a weather waiver." : "Assign an approach or turn it back.";
      const penalty = simulation.vfrWeatherBlocked(flight) ? ""
        : ` An unhandled exit costs ${money.format(window.AirstryProgression.diversionPenalty.fee)}.`;
      return `Aircraft is nearing the sector boundary. ${instruction}${penalty}`;
    }
    if (flight.taxiFollowing) {
      const leader = state.flights.find(other => other.id === flight.taxiFollowing);
      const traffic = leader?.callsign ?? "traffic";
      const cleared = flight.takeoffCleared || flight.status === "taking-off";
      const description = flight.taxiWaitingFor === "crossing" ? `Yielding to ${traffic} at a taxiway junction.`
        : flight.taxiWaitingFor === "opposite" ? `Waiting for ${leader?.callsign ?? "oncoming traffic"} to clear the taxiway.`
        : flight.speed === 0 ? `Waiting for ${traffic} to clear the taxi route.`
        : `Taxiing in queue behind ${traffic}.`;
      return description + (entry ? ` Entry at ${entry}.` : "") + (cleared ? " Takeoff clearance remains in effect." : "");
    }
    if (flight.touchAndGoActive) return `Touch-and-go in progress on runway ${runway}.`;
    if (flight.status === "landing" && exit) {
      if (flight.leg < 2) return `Cleared to land on runway ${runway}. Planned exit ${exit}.`;
      if (flight.leg === 2) return `Rolling out on runway ${runway} for ${exit}.`;
      return `Vacating runway ${runway} via ${exit}.`;
    }
    if (flight.status === "approaching") {
      if (flight.sequenceHold) return `Holding for spacing on runway ${runway}. Approach resumes automatically once cleared and next in sequence.`;
      if (flight.touchAndGoesRemaining > 0) {
        const count = flight.touchAndGoesRemaining;
        const requested = `${count} touch-and-${count === 1 ? "go" : "goes"} remaining.`;
        if (flight.landingCleared) return `Cleared for a touch-and-go on runway ${runway}. ${requested}`;
        if (flight.approachMode === "circuit") return `Flying the circuit for runway ${runway}. ${requested} Clear each pass separately.`;
        return `${requested} Choose an approach for runway ${runway} and clear the next touch-and-go.`;
      }
      if (flight.approachMode === "holding") return "In the holding pattern. Clear to land to join final, or assign another approach.";
      if (flight.landingCleared) return `Cleared to land on runway ${runway}.`;
      if (flight.approachMode === "inbound") return `Inbound to ${runway}, maintaining heading.`;
      if (flight.approachMode === "vector") return `Awaiting approach clearance for runway ${runway}.`;
      return `Inbound for runway ${runway}. Click its radar label to clear landing.`;
    }
    const descriptions = {
      "at-gate": `At stand ${flight.gate}.${flight.weatherDeferred ? " Departure deferred until VFR conditions return." : ""}`,
      "pushing-back": `Pushing back from stand ${flight.gate}.`,
      "ready-to-taxi": overlayOptions.taxiDestinations?.entries.length
        ? "Choose a taxiway, waypoint, runway label or intersection diamond."
        : "Click a highlighted taxiway, waypoint or runway label on the radar.",
      "taxiing-to-point": `Taxi to ${flight.taxiway} and hold.`,
      "at-taxi-point": `Holding at ${flight.taxiway}. Click the next taxiway, waypoint or runway label.`,
      "taxiing-out": flight.takeoffCleared
        ? `Takeoff cleared for runway ${departure}. The aircraft will depart when it reaches the runway.`
        : `Taxiing to runway ${departure}.`,
      "taxi-held": flight.taxiHeldFrom === "vacating-runway" ? `Holding position while vacating runway ${runway}.` : flight.taxiHeldFrom === "taxiing-in"
        ? `Holding position on the way to stand ${flight.gate}.`
        : flight.taxiHeldFrom === "taxiing-to-point"
          ? `Holding position on the way to taxiway ${flight.taxiway}.`
          : `Holding position on the way to runway ${departure}.${flight.takeoffCleared ? " Takeoff clearance remains in effect." : ""}`,
      "holding-short": state.activeRunways.departure.includes(runway)
        ? flight.route.length
          ? `${flight.speed > 0 ? "Advancing in the queue" : "In the departure queue"} for runway ${departure}.${flight.takeoffCleared ? " Takeoff clearance remains in effect." : ""}`
          : `Holding short of runway ${departure}.`
        : `Runway ${runway} is inactive. Click an active departure runway or taxiway on the radar.`,
      "lining-up": `Lining up on runway ${departure}. The pilot will wait for takeoff clearance.`,
      "lined-up": flight.groundIncident ? `Waiting to vacate runway ${runway}.`
        : `Lined up on runway ${departure}. Awaiting takeoff clearance.`,
      "taking-off": `Cleared for takeoff on runway ${departure}.`,
      "rejecting-takeoff": `Stopping on runway ${runway}.`,
      "takeoff-rejected": `Stopped on runway ${runway}. Clear the aircraft to vacate.`,
      "vacating-runway": `Taxiing off runway ${runway}.`,
      "runway-excursion": `Runway ${runway} is closed. The aircraft is coming to a stop.`,
      "stand-return-requested": "The pilot requests a stand. Issue the taxi clearance when a stand is available.",
      "returning-to-hold": `Returning to the holding point for runway ${departure}.`,
      "climbing": "Airborne. Ready for handoff.",
      "handoff-ready": "Airborne and clear of the field.",
      "landing": `Cleared to land on runway ${runway}.`,
      "going-around": "Flying straight ahead.",
      "runway-exit": `Clear of runway ${runway}${exit ? ` at ${exit}` : ""}. Ready to taxi to a stand.`,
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
    const ground = flight?.groundIncident;
    const excursion = runwayExcursion(flight);
    const missed = flight?.missedApproachReason;
    const rejected = hasRejectedTakeoff(flight);
    const hidden = (!emergency && !response && !ground && !missed && !rejected) || (flight?.status === "diverting" && !emergency);
    if (incident.toggleAttribute("hidden", hidden)) return;

    setAttributeIfChanged(incident, "data-tone", emergency || response || excursion ? "emergency" : rejected || ground ? "rejected" : "missed");
    const missedMessage = missed ? `${missed} Assign a new heading or approach.` : "";
    const groundReason = ground?.reason ? `${ground.reason.replace(/\.$/, "")}. ` : "";
    if (response) {
      const title = excursion ? `${excursion.title} · RWY ${flight.runway}`
        : response.runwayOccupied ? `Runway ${flight.runway} occupied` : responseLabels[response.phase];
      setText("flight-incident-title", title);
      const stopped = excursion ? "Runway closed. Recovery" : "Fire and medical response in progress. Escort";
      const moving = excursion ? "The recovery crew is towing the aircraft" : "Emergency services are escorting the aircraft";
      const detail = response.phase === "stopped" ? `${stopped} begins in ${responseTime(response, elapsed)}.`
        : response.phase === "waiting-stand" ? "The aircraft is clear of the runway. Crews will continue when a stand opens."
          : flight.gate ? `${moving} to stand ${flight.gate}.` : `${moving} clear of the runway.`;
      setText("flight-incident-note", groundReason + detail);
    } else if (ground) {
      setText("flight-incident-title", ground.title);
      const status = flight.status;
      const detail = excursion ? `Runway ${flight.runway} is closed. Use another runway or hold traffic.`
        : status === "rejecting-takeoff" ? "Once stopped, clear the aircraft to vacate before sending it to a stand."
          : status === "takeoff-rejected" || status === "lined-up" ? "Clear the aircraft to vacate, then send it to a stand."
            : status === "vacating-runway" ? "Send the aircraft to a stand once clear of the runway."
              : status === "taxiing-in" ? `Taxi clearance issued to stand ${flight.gate}.` : "The pilot requests taxi to a stand.";
      setText("flight-incident-note", groundReason + detail);
    } else if (emergency?.status === "landed") {
      setText("flight-incident-title", "Emergency touchdown");
      setText("flight-incident-note", `Rolling to a stop on runway ${flight.runway}.`);
    } else if (emergency) {
      const overdue = emergency.status === "expired";
      const crash = emergencyCrashTime(flight, elapsed);
      const action = flight.status === "diverting" ? "Hand off the diversion." : "Prioritize landing this aircraft.";
      const deadlineAction = flight.status === "diverting" ? "hand off" : "land";
      const title = overdue ? (crash ? `Emergency overdue · ${crash} until crash` : "Emergency overdue")
        : `Emergency · ${emergencyTime(flight, elapsed)} to ${deadlineAction}`;
      const detail = overdue ? `Landing deadline missed. One incursion recorded. ${action}` : action;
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

  function showApproachAltitude() {
    const input = controls["approach-altitude"];
    const altitude = localNumbers.format(Number(input.value));
    setText("approach-altitude-value", `${altitude} ft`);
    input.setAttribute("aria-valuetext", `${altitude} feet`);
  }

  function renderVectorStatus(flight) {
    const drawing = Boolean(vectorFlightId && vectorFlightId === flight?.id);
    const button = controls["approach-vector"];
    setAttributeIfChanged(button, "aria-pressed", drawing);
    const message = button.hidden ? "" : drawing ? "Drag from the aircraft or click open radar. Esc cancels."
      : flight?.approachMode === "vector" ? `Heading ${windDirection(Math.round(flight.targetHeading ?? flight.heading) || 360)}.` : "";
    setText("approach-vector-hint", message);
    controls["approach-vector-hint"].toggleAttribute("hidden", !message);
  }

  function minimumFuel(flight) {
    return Boolean(flight?.fuelWarning && flight.altitude > 0);
  }

  function fuelEndurance(seconds) {
    const minutes = Math.floor(seconds / 60);
    return minutes > 0 ? `${minutes} min` : seconds > 0 ? "<1 min" : "0 min";
  }

  function renderArrivalReadouts(flight) {
    const readouts = controls["arrival-readouts"];
    const visible = flight?.direction === "arrival" && flight.altitude > 0;
    const sequenced = visible && flight.arrivalSequence > 0;
    const manualSpeed = visible && approachStatuses.has(flight.status) && Number.isFinite(flight.targetApproachSpeed);
    const showFuel = visible && Number.isFinite(flight.fuelSeconds);
    if (readouts.toggleAttribute("hidden", !sequenced && !manualSpeed && !showFuel)) return;

    const sequence = controls["arrival-sequence"];
    if (!sequence.toggleAttribute("hidden", !sequenced && !manualSpeed)) {
      const order = sequenced ? `No. ${flight.arrivalSequence} for ${flight.runway}` : "";
      const speedMode = manualSpeed ? "Manual speed" : Number.isFinite(flight.sequencingSpeed) ? "Auto speed" : "";
      setText("arrival-sequence", [order, speedMode].filter(Boolean).join(" · "));
    }

    const fuel = controls["arrival-fuel"];
    fuel.toggleAttribute("hidden", !showFuel);
    if (showFuel) {
      const warning = minimumFuel(flight);
      setAttributeIfChanged(fuel, "data-warning", warning);
      setAttributeIfChanged(fuel, "title", Number.isFinite(flight.fuelReserveSeconds)
        ? `Estimated fuel endurance. Reserve target ${fuelEndurance(flight.fuelReserveSeconds)}.` : "Estimated fuel endurance");
      setText("arrival-fuel", `${warning ? "Minimum fuel" : "Fuel"} ${fuelEndurance(flight.fuelSeconds)}`);
    }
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
    controls[`${id}-row`].toggleAttribute("hidden", runways.length < 2);
  }

  function showApproachTools(open) {
    controls["approach-tools"].hidden = !open;
    controls["approach-more"].setAttribute("aria-expanded", String(open));
  }

  function renderApproachOptions(flight, actions, state) {
    const enabled = actions.some(action => action.id === "approach" && action.enabled);
    const canVector = actions.some(action => action.id === "vector" && action.enabled);
    if (vectorFlightId && (!canVector || vectorFlightId !== flight?.id || isTowerSuspended())) map.cancelVector();
    controls["approach-options"].toggleAttribute("hidden", !enabled);
    controls["approach-sliders"].toggleAttribute("hidden", !enabled);
    controls["approach-vector"].toggleAttribute("hidden", !canVector);
    renderVectorStatus(flight);
    if (!enabled) {
      lastApproachSpeed = undefined;
      lastApproachAltitude = undefined;
      return;
    }
    const canAssignRunway = actions.some(action => action.id === "arrival-runway" && action.enabled);
    const runways = canAssignRunway ? state.activeRunways.arrival.filter(runway => runway === flight.runway
      || simulation.runwayAvailable(runway)) : [];
    renderRunwayPicker("approach-runway", runways, flight.runway);
    for (const button of controls["approach-choices"].children) {
      if (button.dataset.approach === "circuit") button.toggleAttribute("hidden", flight.touchAndGoesRemaining === undefined);
      setAttributeIfChanged(button, "aria-pressed", button.dataset.approach === flight.approachMode);
    }
    const speed = controls["approach-speed"];
    speed.toggleAttribute("disabled", !actions.some(action => action.id === "approach-speed" && action.enabled));
    controls["resume-spacing"].toggleAttribute("hidden", !actions.some(action => action.id === "resume-spacing" && action.enabled));
    const { min, max, step } = simulation.approachSpeedRange(flight);
    const target = flight.targetApproachSpeed ?? flight.sequencingSpeed ?? flight.speed;
    const speedState = `${flight.id}/${min}/${max}/${step}/${target}`;
    if (lastApproachSpeed !== speedState && (speed.dataset.flightId !== flight.id || !speed.matches(":active"))) {
      lastApproachSpeed = speedState;
      setAttributeIfChanged(speed, "data-flight-id", flight.id);
      setAttributeIfChanged(speed, "min", min);
      setAttributeIfChanged(speed, "max", max);
      setAttributeIfChanged(speed, "step", step);
      speed.value = target;
      showApproachSpeed();
    }
    const altitude = controls["approach-altitude"];
    altitude.toggleAttribute("disabled", !actions.some(action => action.id === "approach-altitude" && action.enabled));
    const range = simulation.approachAltitudeRange();
    const altitudeTarget = simulation.approachAltitudeTarget(flight);
    const altitudeState = `${flight.id}/${altitudeTarget}`;
    if (lastApproachAltitude !== altitudeState) {
      lastApproachAltitude = altitudeState;
      setAttributeIfChanged(altitude, "min", range.min);
      setAttributeIfChanged(altitude, "max", range.max);
      setAttributeIfChanged(altitude, "step", range.step);
      altitude.value = altitudeTarget;
      showApproachAltitude();
    }
  }

  function showDepartureEntries(open) {
    controls["departure-entries-toggle"].setAttribute("aria-expanded", String(open));
    controls["departure-entries"].hidden = !open;
    if (!open && hoveredTaxiDestination?.entryId) previewProgressiveTaxi(map.hoveredTaxiDestination);
  }

  function renderDepartureEntries(flightId, entries) {
    const toggle = controls["departure-entries-toggle"];
    const list = controls["departure-entries"];
    toggle.toggleAttribute("hidden", !entries.length);
    if (progressiveFlightId !== flightId || (toggle.hidden && !list.hidden)) showDepartureEntries(false);
    const key = entries.map(entry => `${entry.entryId}/${entry.taxiway}/${entry.remainingFeet}`).join(",");
    if (list.dataset.entries === key) return;
    list.dataset.entries = key;
    const ordered = [...entries].sort((a, b) => a.id.localeCompare(b.id) || b.remainingFeet - a.remainingFeet);
    list.replaceChildren(...ordered.map(entry => {
      const button = makeElement("button", "");
      button.type = "button";
      const length = localNumbers.format(entry.remainingFeet);
      button.setAttribute("aria-label", `Taxi to runway ${entry.id} at ${entry.taxiway}, ${length} feet remaining`);
      button.append("Taxi to ", makeElement("strong", "", entry.id), " at ", makeElement("strong", "", entry.taxiway),
        makeElement("span", "", ` ${length} ft left`));
      const preview = () => previewProgressiveTaxi(entry);
      const clear = () => {
        if (hoveredTaxiDestination === entry) previewProgressiveTaxi(null);
      };
      button.addEventListener("mouseenter", preview);
      button.addEventListener("mouseleave", clear);
      button.addEventListener("focus", preview);
      button.addEventListener("blur", clear);
      button.addEventListener("click", () => issueProgressiveTaxi(entry));
      return button;
    }));
  }

  function renderTaxiTargets(flight, runways) {
    const flightId = flight?.id;
    const destinations = flightId ? map.getTaxiDestinations({ runways },
      destination => simulation.canReachTaxi(flightId, destination)) : [];
    const entries = flight?.direction === "departure" ? simulation.departureEntries(flightId) : [];
    renderDepartureEntries(flightId, entries);
    if (progressiveFlightId !== flightId) {
      map.clearTaxiTargetFocus();
      hoveredTaxiDestination = map.hoveredTaxiDestination;
      setText("taxi-target-announcement", "");
    }
    progressiveFlightId = flightId;
    const waypoints = destinations.filter(destination => destination.kind === "taxiway");
    overlayOptions.taxiDestinations = destinations.length || entries.length ? {
      runways: destinations.filter(destination => destination.kind === "runway").map(destination => destination.id),
      taxiways: waypoints.map(destination => destination.id),
      waypoints, entries
    } : undefined;
    return destinations.length + entries.length;
  }

  function issueProgressiveTaxi(destination) {
    if (!destination || !selectedFlightId || selectedFlightId !== progressiveFlightId
      || controls.tower.hidden || isTowerSuspended()) return;
    if (!issueCommand(selectedFlightId, "progressive-taxi", destination)) return;
    renderHud(simulation.getState());
    controls["airport-map"].focus({ preventScroll: true });
  }

  function handleTaxiTargetShortcut(event) {
    if (event.defaultPrevented || event.isComposing || event.altKey || event.ctrlKey || event.metaKey
      || !progressiveFlightId || progressiveFlightId !== selectedFlightId || isTowerSuspended()) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      const destination = map.cycleTaxiTarget(event.key === "ArrowLeft" ? -1 : 1);
      if (!destination) return;
      event.preventDefault();
      setText("taxi-target-announcement", destination.entryId
        ? `Runway ${destination.id} at ${destination.taxiway}, ${destination.remainingFeet} feet remaining, hold short`
        : destination.kind === "runway" ? `Runway ${destination.id}, hold short` : `Taxiway ${destination.id}`);
    } else if (event.key === "Enter" && !event.repeat) {
      const destination = map.focusedTaxiDestination();
      if (!destination) return;
      event.preventDefault();
      issueProgressiveTaxi(destination);
    }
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
    if (command !== "approach-speed" && command !== "resume-spacing" && command !== "approach-altitude") map.cancelVector();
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
    showApproachTools(true);
    renderVectorStatus(flight);
    renderNextClearance(flight);
    invalidateRadar();
    controls["airport-map"].focus({ preventScroll: true });
    return true;
  }

  function previewProgressiveTaxi(destination) {
    hoveredTaxiDestination = destination;
    updateTaxiPreview();
    invalidateRadar();
  }

  function updateTaxiPreview() {
    const route = hoveredTaxiDestination && progressiveFlightId === selectedFlightId
      ? simulation?.getProgressiveTaxi(selectedFlightId, hoveredTaxiDestination) : undefined;
    overlayOptions.taxiPreview = route ? { flightId: selectedFlightId, points: route.points, entryId: hoveredTaxiDestination.entryId } : undefined;
  }

  function nextClearanceButton(flight) {
    if (!flight || vectorFlightId) return null;
    const command = flight.runwayHold?.waiting ? "cross-runway"
      : flight.status === "lined-up" && flight.groundIncident ? "vacate-runway" : nextClearances[flight.status];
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

  function renderClearance(state, occupied = occupiedRunways(state)) {
    const flight = state.flights.find(item => item.id === selectedFlightId);
    const focusedControl = controls["clearance-panel"].contains(document.activeElement) ? document.activeElement : null;
    controls["clearance-panel"].toggleAttribute("hidden", !flight);
    renderFlightIncident(flight, state.elapsed);
    renderFlightDeadline(controls["clearance-ground-timer"], flight, state.elapsed);
    renderArrivalReadouts(flight);
    const obstruction = flight?.direction === "arrival" && approachStatuses.has(flight.status)
      ? occupied.get(flight.runway) : null;
    const actions = flight ? simulation.getActions(flight.id) : [];
    const divertOnly = actions.find(action => action.id === "divert" && action.enabled
      && !actions.some(other => other !== action && other.enabled));
    const checkingWake = actions.some(action => ["takeoff", "cancel-takeoff"].includes(action.id)) || flight?.status === "taking-off";
    const wake = checkingWake ? simulation.departureWakeAdvisory(flight) : null;
    const encounter = flight?.wakeEncounter;
    const advisory = controls["clearance-runway-advisory"];
    advisory.toggleAttribute("hidden", !obstruction && !wake && !encounter);
    setAttributeIfChanged(advisory, "data-tone", obstruction && !obstruction.onDepartureRunway ? "collision" : "wake");
    setText("clearance-runway-advisory", obstruction
      ? runwayExcursion(obstruction) ? `Runway ${flight.runway} closed for aircraft recovery.`
        : obstruction.onDepartureRunway ? `Runway ${flight.runway} occupied by ${obstruction.callsign}.`
        : `Runway ${flight.runway} is occupied by ${obstruction.callsign}. Landing while occupied will cause a collision.`
      : encounter ? `Wake turbulence from ${encounter.callsign}. Climb rate reduced for ${Math.ceil(encounter.until - state.elapsed)} s.`
        : wake ? `Wake caution after ${wake.callsign} (${wake.aircraftClass}). Allow ${Math.ceil(wake.secondsLeft)} s before liftoff.` : "");
    renderApproachOptions(flight, actions, state);
    const canTaxi = actions.some(action => action.id === "taxi" && action.enabled);
    const hasTaxiTarget = renderTaxiTargets(canTaxi ? flight : undefined, state.activeRunways.departure) > 0;
    overlayOptions.landingRunways = flight?.direction === "arrival" && approachStatuses.has(flight.status)
      ? state.activeRunways.arrival.filter(runway => simulation.canClearLanding(flight.id, runway)) : undefined;
    updateTaxiPreview();
    const blocked = flight?.taxiFollowing ? undefined : actions.find(action => action.reason && !(canTaxi && action.id === "taxi-in"));
    const noTaxiRoute = canTaxi && !hasTaxiTarget && flight.status !== "holding-short" && !flight.runwayHold;
    const taxiOverride = flight?.status === "taxi-held" && hasTaxiTarget ? " Click a highlighted taxi target to replace the route." : "";
    const crossing = flight?.runwayHold && !flight.runwayHold.waiting ? ` Hold short of ${flight.runwayHold.runway}.` : "";
    const description = divertOnly?.weatherWaiver?.reason || blocked?.reason || (noTaxiRoute ? "No connected taxi route is available from this position." : flight
      ? clearanceDescription(flight, state) + crossing + taxiOverride
      : "Select an aircraft to issue a clearance.");
    const signature = JSON.stringify([flight?.id, description, actions]);
    if (signature === lastClearance) {
      renderNextClearance(flight);
      return;
    }
    lastClearance = signature;
    setText("clearance-callsign", flight?.callsign || "");
    setText("clearance-model", flight?.type || "");
    if (flight) renderFlightDirection(controls["clearance-direction"], flight);
    setText("clearance-description", description);
    const focused = focusedControl?.dataset.command;
    const buttonActions = divertOnly ? [divertOnly] : actions.filter(action => !nonButtonClearances.has(action.id));
    const buttons = buttonActions.map(action => {
      const primary = !["go-around", "hold-taxi", "line-up", "cancel-line-up", "cancel-takeoff", "cancel-land", "cancel-departure", "divert"].includes(action.id)
        && (action.id !== "vacate-runway" || flight.status !== "lined-up" || flight.groundIncident)
        && (action.id !== "takeoff" || flight.status !== "taxi-held")
        && (action.id !== "taxi-in" || (flight.direction === "arrival" && !flight.runwayHold?.waiting)
          || flight.status === "stand-return-requested");
      const button = makeElement("button", primary ? "primary-button" : "secondary-button", action.label);
      button.type = "button";
      button.dataset.command = action.id;
      if (action.id === "cancel-land") {
        button.textContent = "Cancel landing";
        button.setAttribute("aria-label", action.label);
      }
      if (action.id === "divert" || action.id === "cancel-departure") {
        const diversion = action.id === "divert";
        const { weatherWaiver } = action;
        const { diversionPenalty, departureCancellationPenalty } = window.AirstryProgression;
        const { fee, reputation } = diversion ? diversionPenalty : departureCancellationPenalty;
        const label = diversion ? "Divert" : action.label;
        const cost = ` · ${weatherWaiver ? "weather waiver" : money.format(fee)}`;
        if (divertOnly) {
          button.className = "primary-button";
          button.textContent = label + cost;
        } else if (diversion && flight.direction === "arrival") {
          button.className = "text-button";
          button.replaceChildren(label, makeElement("span", "approach-diversion-cost", cost));
        } else button.textContent = label + cost;
        button.title = weatherWaiver ? `${label}. ${weatherWaiver.reason} ${weatherWaiver.waiver} applies. No fee or reputation loss.`
          : `${label}. Costs ${money.format(fee)} and ${reputation} airport reputation points.`;
        button.setAttribute("aria-label", button.title);
      }
      if (action.id === "land" || action.id === "takeoff") button.setAttribute("aria-describedby", "clearance-runway-advisory");
      if (action.id === "go-around" || action.id === "hold-taxi") {
        button.setAttribute("aria-keyshortcuts", "F");
        const key = makeElement("kbd", "keycap", "F");
        key.setAttribute("aria-hidden", "true");
        button.append(key);
      }
      button.disabled = !action.enabled;
      if (action.reason) button.title = action.reason;
      button.addEventListener("click", event => {
        const issued = issueCommand(flight.id, action.id);
        if (issued && ["land", "go-around", "cancel-land", "divert"].includes(action.id)) map.cancelVector();
        renderHud(simulation.getState());
        if (issued && (event.detail > 0 || action.id === "cancel-departure")) controls["airport-map"].focus({ preventScroll: true });
      });
      return button;
    });
    const diversion = !divertOnly && flight?.direction === "arrival" && buttons.find(button => button.dataset.command === "divert");
    const mainButtons = buttons.filter(button => button !== diversion);
    const cancelLanding = mainButtons.findIndex(button => button.dataset.command === "cancel-land");
    if (cancelLanding > 0) mainButtons.unshift(...mainButtons.splice(cancelLanding, 1));
    controls["clearance-main"].replaceChildren(...mainButtons);
    controls["approach-diversion"].replaceChildren(...(diversion ? [diversion] : []));
    const more = controls["approach-more"];
    more.hidden = controls["approach-vector"].hidden && controls["approach-sliders"].hidden && !diversion;
    const toolsFlightId = more.hidden ? "" : flight.id;
    if (more.dataset.flightId !== toolsFlightId) showApproachTools(false);
    more.dataset.flightId = toolsFlightId;
    const clearanceToggle = { takeoff: "cancel-takeoff", "cancel-takeoff": "takeoff", land: "cancel-land", "cancel-land": "land" };
    const nextFocus = buttons.find(button => button.dataset.command === focused && !button.disabled)
      || buttons.find(button => button.dataset.command === clearanceToggle[focused] && !button.disabled);
    renderNextClearance(flight);
    if (focusedControl && (document.activeElement !== focusedControl || focusedControl.disabled || focusedControl.closest("[hidden]"))) {
      const visibleFocus = diversion && nextFocus === diversion && controls["approach-tools"].hidden ? more : nextFocus;
      const target = flight ? visibleFocus || mainButtons.find(button => !button.disabled) || controls["clearance-description"] : controls["airport-map"];
      target.focus();
    }
  }

  function radioCallsign({ callsign, telephony = window.AirstrySimulation.telephonyForCallsign(callsign) }) {
    return telephony ? `${telephony} ${callsign.slice(3)}` : callsign;
  }

  function radioLogRow(entry) {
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
  }

  function renderRadio(state) {
    if (isTowerSuspended()) radioSpeech.suspend(state.log);
    else if (state.paused && !state.gameOver) radioSpeech.suspend(state.log, true);
    else radioSpeech.sync(state.log);
    if (state.log[0] === lastRadioMessage) return;
    // The simulation prepends transmissions and trims the tail. Keep rows
    // already in view, even when several calls arrive in one HUD update.
    const list = controls["radio-log"];
    const count = Math.min(35, state.log.length);
    const previous = state.log.indexOf(lastRadioMessage);
    const added = previous < 0 ? count : Math.min(previous, count);
    while (list.childElementCount > count - added) list.lastElementChild.remove();
    list.prepend(...state.log.slice(0, added).map(radioLogRow));
    lastRadioMessage = state.log[0];
    const preview = list.firstElementChild?.lastElementChild;
    setText("radio-preview", preview ? `${preview.firstChild.textContent} · ${preview.lastChild.textContent}` : "");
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
    radioSpeech.unlockAudio({ forDownload: true });
    kokoroRemoved = false;
    try {
      await kokoro.download();
    } catch {
      radioSpeech.closeAudioContext();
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
    if (hadFocus && controls["tower-settings"].open
      && (document.activeElement === remove || document.activeElement === document.body)) {
      controls["radio-kokoro-download"].focus();
    }
  }

  function renderCollisionAlert(state) {
    const names = state.collisionWarnings.length
      ? state.flights.filter(flight => state.collisionWarnings.includes(flight.id)).map(flight => flight.callsign) : [];
    const latest = state.collisions.at(-1);
    const showImpact = latest && (state.gameOver || (!names.length && state.elapsed - latest.elapsed < 5));
    const message = showImpact
      ? `${latest.kind === "crash" ? "Aircraft crash" : "Collision"} · ${callsignList.format(latest.callsigns)} · Tower safety ${state.stats.rating}/5`
      : names.length ? `Collision risk · ${callsignList.format(names)}` : "";
    setText("collision-alert-text", message);
    controls["collision-alert"].toggleAttribute("hidden", !message);
    controls["collision-replay-tool"].toggleAttribute("hidden", !latest || state.gameOver);
  }

  function scheduleCollisionReplayMap() {
    if (!collisionReplay || collisionReplayDraw !== undefined) return;
    collisionReplayDraw = requestAnimationFrame(() => {
      collisionReplayDraw = undefined;
      const replay = collisionReplay;
      if (!replay || !controls["collision-replay-dialog"].open) return;
      const { airport, collision, frames, index, selectedFlightId, viewPoints, refit } = replay;
      collisionReplayMap.render({ ...frames[index], airport }, selectedFlightId, {
        theme: overlayOptions.theme, chartStyle: true, labelScales: overlayOptions.labelScales, reducedMotion: true,
        nightLighting: overlayOptions.nightLighting,
        replay: { flightIds: collision.flightIds, impact: index === frames.length - 1 ? collision : null,
          viewPoints: refit ? viewPoints : undefined }
      });
      replay.refit = false;
    });
  }

  function renderCollisionReplayStep() {
    const { collision, frames, index } = collisionReplay;
    const frame = frames[index];
    const previous = controls["collision-replay-prev"];
    const next = controls["collision-replay-next"];
    const focused = document.activeElement;
    previous.disabled = index === 0;
    next.disabled = index === frames.length - 1;
    const seconds = collision.elapsed - frame.elapsed;
    const time = seconds < 0.05 ? "<0.1" : localNumbers.format(seconds);
    setText("collision-replay-time", next.disabled ? `Impact · ${formatElapsed(collision.elapsed)}` : `${time} s before impact`);
    if (focused === previous && previous.disabled && !next.disabled) next.focus();
    if (focused === next && next.disabled && !previous.disabled) previous.focus();
    controls["collision-replay-flights"].replaceChildren(...collision.flightIds.map((id, index) => {
      const flight = frame.flights.find(candidate => candidate.id === id);
      const item = makeElement("li", "");
      const details = flight ? `${flightStatusText(flight)} · ${flightDetail(flight)} · ${localNumbers.format(Math.round(flight.speed))} kt`
        : "Not on radar yet";
      item.append(makeElement("strong", "", collision.callsigns[index]), makeElement("span", "", details));
      return item;
    }));
    const relevant = frame.log.filter(entry => collision.callsigns.includes(entry.callsign) || entry.kind === "collision");
    const entries = (relevant.length ? relevant : frame.log).slice(0, 6);
    controls["collision-replay-radio"].hidden = !entries.length;
    controls["collision-replay-log"].replaceChildren(...entries.map(radioLogRow));
    scheduleCollisionReplayMap();
  }

  function moveCollisionReplay(step) {
    if (!collisionReplay) return;
    const { index, frames } = collisionReplay;
    const next = Math.max(0, Math.min(frames.length - 1, index + step));
    if (next === index) return;
    collisionReplay.index = next;
    renderCollisionReplayStep();
  }

  function showCollisionReplay() {
    const dialog = controls["collision-replay-dialog"];
    if (dialog.open || controls.tower.hidden || isBuilding()) return;
    const replay = simulation?.getCollisionReplay();
    if (!replay?.frames.length) return;
    const state = simulation.getState();
    const { collision, frames } = replay;
    const viewPoints = [collision, ...frames.flatMap(frame => frame.flights.filter(flight => collision.flightIds.includes(flight.id)))];
    collisionReplay = { ...replay, airport: state.airport, viewPoints, index: frames.length - 1,
      selectedFlightId: collision.flightIds[0], refit: true };
    setText("collision-replay-summary", `${state.airport.icao} · ${callsignList.format(collision.callsigns)}`);
    controls["collision-replay-radio"].open = false;
    dialog.showModal();
    dialog.scrollTop = 0;
    syncMusicPause(true);
    radioSpeech.suspend(state.log);
    renderTransport(state);
    renderCollisionReplayStep();
  }

  function renderEmergencyAlert(state) {
    const emergencies = state.flights.filter(flight => flight.emergency && !flight.response);
    const first = prioritizedTraffic(emergencies)[0];
    const alert = controls["emergency-alert"];
    if (alert.toggleAttribute("hidden", !first)) return;
    setAttributeIfChanged(alert, "data-flight-id", first.id);
    const crash = emergencyCrashTime(first, state.elapsed);
    const time = first.emergency.status === "active" ? emergencyTime(first, state.elapsed)
      : first.emergency.status === "landed" ? `RWY ${first.runway} · Stopping`
        : crash ? `Overdue · ${crash} until crash` : "Overdue";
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
    invalidateRadar();
  }

  function renderRunwayAlerts(state) {
    const rejected = state.flights.find(flight => flight.status === "takeoff-rejected")
      || state.flights.find(flight => flight.status === "rejecting-takeoff");
    const request = state.flights.find(flight => flight.status === "stand-return-requested"
      || (flight.status === "runway-exit" && flight.groundIncident?.kind === "stand-return"));
    const surfaceFlight = rejected ?? request;
    const departureAlert = controls["departure-alert"];
    departureAlert.toggleAttribute("hidden", !surfaceFlight);
    if (surfaceFlight) {
      setAttributeIfChanged(departureAlert, "data-flight-id", surfaceFlight.id);
      setText("departure-alert-text", rejected ? `Rejected takeoff · ${rejected.callsign} · RWY ${rejected.runway}`
        : `Stand requested · ${request.callsign}`);
    }

    let latest;
    for (const flight of state.flights) {
      if (flight.status !== "going-around" || !flight.missedApproachReason) continue;
      if (state.elapsed - flight.goAroundAt > goAroundNoticeSeconds) continue;
      if (!latest || flight.goAroundAt > latest.goAroundAt) latest = flight;
    }
    controls["go-around-alert"].toggleAttribute("hidden", !latest);
    if (latest) setText("go-around-alert-text", `${latest.callsign} going around. ${latest.missedApproachReason}`);

    const diverting = state.flights.find(flight => flight.status === "diverting" && flight.sectorExitWarning)
      ?? state.flights.find(flight => flight.status === "diverting");
    const diversionAlert = controls["diversion-alert"];
    diversionAlert.toggleAttribute("hidden", !diverting);
    if (diverting) {
      setAttributeIfChanged(diversionAlert, "data-flight-id", diverting.id);
      const destination = diverting.sectorExitWarning ? "Leaving sector" : diverting.diversion?.icao || "Alternate airfield";
      setText("diversion-alert-text", `Diversion handoff · ${diverting.callsign} · ${destination}`);
    }

    const responding = state.flights.find(flight => flight.response?.runwayOccupied || flight.status === "runway-excursion")
      || state.flights.find(flight => flight.response);
    const responseAlert = controls["runway-response-alert"];
    responseAlert.toggleAttribute("hidden", !responding);
    if (responding) {
      const { phase, runwayOccupied } = responding.response ?? {};
      const excursion = runwayExcursion(responding);
      const location = excursion ? `${excursion.title} · RWY ${responding.runway}${!phase || runwayOccupied ? " closed" : ""}`
        : runwayOccupied ? `RWY ${responding.runway} occupied` : "Runway response";
      const detail = !phase ? "Aircraft stopping"
        : phase === "stopped" ? responseTime(responding.response, state.elapsed) : (excursion ? recoveryLabels : responseLabels)[phase];
      setAttributeIfChanged(responseAlert, "data-flight-id", responding.id);
      setText("runway-response-alert-text", `${location} · ${responding.callsign} · ${detail}`);
    }
  }

  function renderAirportIncident(state) {
    const incident = state.airportIncident;
    const vehicle = incident?.vehicle;
    const position = vehicle ?? incident;
    const hasPosition = Number.isFinite(position?.x) && Number.isFinite(position?.y);
    const label = incident?.locationLabel ?? vehicle?.location;
    const detail = [label, vehicle && "Recovery crew responding"].filter(Boolean).join(" · ");
    controls["airport-incident-alert"].toggleAttribute("hidden", !incident);
    controls["airport-incident-detail"].toggleAttribute("hidden", !detail);
    controls["airport-incident-focus"].toggleAttribute("hidden", !hasPosition);
    setText("airport-incident-alert-text", incident ? `Movement hold · ${incident.title}` : "");
    setText("airport-incident-detail", detail);
    setText("airport-incident-countdown", incident ? `${Math.max(0, Math.ceil(incident.endsAt - state.elapsed))}s` : "");
    const location = label ? ` ${label}.` : "";
    const recovery = vehicle ? " Recovery crew responding." : "";
    setText("airport-incident-announcement", incident
      ? `${incident.title}.${location}${recovery} Taxiing, takeoffs and landings are on hold.` : "");
    if (vehicle && incident !== lastAirportIncident && !state.gameOver && !cinematicFlight) focusAirportIncident(incident);
    lastAirportIncident = incident;
  }

  function renderMilitaryExercise(state) {
    const exercise = state.militaryExercise;
    controls["military-exercise-alert"].toggleAttribute("hidden", !exercise);
    if (!exercise) return;
    const seconds = Math.max(0, Math.ceil(exercise.endsAt - state.elapsed));
    setText("military-exercise-text", `Military exercise · ${exercise.sector} · ${seconds}s`);
  }

  function focusAirportIncident(incident) {
    if (compactTower.matches) {
      const overlayBottom = controls["tutorial-overlay"].getBoundingClientRect().bottom;
      const clearance = controls["clearance-panel"];
      const sidebarTop = (clearance.hidden ? controls["airport-stats-panel"] : clearance).getBoundingClientRect().top;
      if (sidebarTop - overlayBottom < 90) {
        controls["traffic-panel"].open = false;
        controls["airport-stats-panel"].open = false;
      }
    }
    map.focusIncident(incident);
    invalidateRadar();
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
      setAttributeIfChanged(row, "data-status", status);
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
    controls["snow-plow-order"].toggleAttribute("disabled", !quote.enabled);
    setText("snow-plow-status", plowStatus ? `${plowStatus}${countdown ? ` · ${countdown}` : ""}.`
      : quote.reason || "One runway closes at a time for up to 60 simulated seconds.");

    const notice = plowStatus || (closed > 1 ? `Snow closed ${closed} active runways`
      : closed ? `Runway ${worst.label} closed by snow`
        : worst?.amount >= warningThreshold ? `Snow buildup · Runway ${worst.label}` : "");
    const detail = countdown || (!plowStatus && !closed && notice ? `${Math.floor(worst.amount)}%` : "");
    controls["snow-runway-alert"].toggleAttribute("hidden", !notice);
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
    controls["debris-runway-alert"].toggleAttribute("hidden", !first);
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

    controls["contract-alert"].toggleAttribute("hidden", !visible.length);
    setText("contract-alert-text", messages.join(" · "));
    setText("contract-alert-status", visible.map(notice => `${notice.name} lease ${notice.remaining === undefined ? "expired." : "expires soon."}`).join(" "));
  }

  function renderRunwayMaintenanceAlert(state) {
    const { icao } = state.airport;
    const { runways } = progression.airportState(icao);
    const repairs = Object.values(runways).flatMap(runway => {
      const job = state.runwayMaintenance?.[runway.ends[0]];
      return job ? [{ runway, job }] : [];
    });
    const repairing = new Set(repairs.map(({ runway }) => runway.label));
    const notices = progression.runwaysNearClosure(icao).filter(notice => !repairing.has(notice.label));
    const repair = repairs.find(({ job }) => job.closed) ?? repairs[0];
    const [first] = notices;
    controls["runway-maintenance-alert"].toggleAttribute("hidden", !repair && !first);
    const message = ({ label, closed }) => `Runway ${label} ${closed ? "closed for maintenance" : "nearing closure"}`;
    const repairMessage = ({ runway, job }) => `Runway ${runway.label} · ${runwayMaintenancePhaseLabels[job.phase]}`;
    const count = repairs.length + notices.length;
    const extra = count > 1 ? ` (+${count - 1})` : "";
    if (repair) {
      const time = Number.isFinite(repair.job.endsAt) ? ` · ${formatElapsed(Math.ceil(repair.job.endsAt - state.elapsed))}` : "";
      setText("runway-maintenance-alert-text", `${repairMessage(repair)}${time}${extra}`);
    } else if (first) setText("runway-maintenance-alert-text", `${message(first)} · ${Math.floor(first.condition)}%${extra}`);
    setText("runway-maintenance-alert-status", [...repairs.map(repairMessage), ...notices.map(message)].map(notice => `${notice}.`).join(" "));
  }

  function occupiedRunways(state) {
    const occupied = new Map();
    for (const flight of state.flights) {
      if (!flight.onDepartureRunway && !flight.response?.runwayOccupied && flight.status !== "runway-excursion") continue;
      if (flight.onDepartureRunway && occupied.has(flight.runway)) continue;
      const runway = state.airport.runways.find(runway => runway.ends.some(end => end.id === flight.runway));
      for (const end of runway?.ends || []) occupied.set(end.id, flight);
    }
    return occupied;
  }

  function renderOperatingConditions(state, occupied) {
    const airport = state.airport.icao;
    const notices = [];
    for (const flight of new Set(occupied.values())) {
      notices.push(runwayExcursion(flight) ? `Runway ${flight.runway} closed for aircraft recovery.`
        : flight.onDepartureRunway ? `Runway ${flight.runway} occupied by ${flight.callsign}.`
        : `Runway ${flight.runway} occupied by ${flight.callsign}. Landing while occupied will cause a collision.`);
    }
    const active = new Set([...state.activeRunways.arrival, ...state.activeRunways.departure]);
    for (const runway of Object.values(progression.airportState(airport).runways)) {
      const end = runway.ends.find(id => active.has(id));
      if (!end) continue;
      const status = progression.runwayStatus(airport, end);
      if (state.runwayMaintenance?.[runway.ends[0]]?.closed) notices.push(`Runway ${runway.label} closed for repairs.`);
      else if (status !== "good") notices.push(`Runway ${end} ${status === "closed" ? "closed" : "needs maintenance"}.`);
    }
    // Both ends of a runway and both roles share the same physical pavement.
    for (const [surface, tiles] of runwayTiles) {
      const closed = progression.runwayStatus(airport, surface) === "closed";
      const debris = simulation.runwayDebrisClosureReason(surface);
      const repair = state.runwayMaintenance?.[surface];
      const obstruction = occupied.get(surface);
      const response = runwayExcursion(obstruction) ? "Closed for recovery" : obstruction ? "Occupied" : "";
      const note = repair?.closed ? "Repairs" : debris ? "Debris" : closed ? "Closed"
        : snowRunwayClosure(surface) || response;
      for (const { tile, detail } of tiles) {
        if (detail.textContent === note) continue;
        detail.textContent = note;
        detail.toggleAttribute("hidden", !note);
        tile.classList.toggle("is-warning", Boolean(note));
      }
    }
    if (simulation.gaWeatherRestricted()) notices.push("VFR traffic paused due to weather. IFR aircraft can still operate.");
    controls["runway-condition-note"].toggleAttribute("hidden", !notices.length);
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

  function renderIncomeChart(profile, interval) {
    const chart = controls["finance-chart"];
    const width = Math.max(180, chart.clientWidth || 480);
    const currentPeriod = Math.floor(profile.elapsed / interval);
    const firstPeriod = Math.max(0, currentPeriod - 5);
    const totals = Array.from({ length: currentPeriod - firstPeriod + 1 }, () => 0);
    for (const { time, amount } of profile.incomeHistory) {
      const index = Math.floor(time / interval) - firstPeriod;
      if (index >= 0 && index < totals.length) totals[index] += amount;
    }
    const ceiling = Math.max(1000, Math.ceil(Math.max(...totals) / 1000) * 1000);
    const left = 18 + money.format(ceiling).length * 8;
    const right = width - 16;
    const slot = (right - left) / totals.length;
    const timeLabelWidth = formatElapsed(currentPeriod * interval).length * 8 + 8;
    const labelStep = Math.max(1, Math.ceil(timeLabelWidth / slot));
    const x = index => left + slot * (index + 0.5);
    const y = amount => 125 - 104 * amount / ceiling;
    const children = [0, ceiling / 2, ceiling].flatMap(amount => [
      chartElement("line", { class: "finance-chart-grid", x1: left, x2: right, y1: y(amount), y2: y(amount) }),
      chartElement("text", { class: "finance-chart-label", x: left - 10, y: y(amount) + 4, "text-anchor": "end" }, money.format(amount))
    ]);
    children.push(chartElement("polyline", {
      class: "finance-chart-line", points: totals.map((amount, index) => `${x(index)},${y(amount)}`).join(" ")
    }));
    const last = totals.length - 1;
    totals.forEach((amount, index) => {
      const time = formatElapsed((firstPeriod + index) * interval);
      const point = chartElement("circle", { class: "finance-chart-point", cx: x(index), cy: y(amount), r: 4 });
      point.append(chartElement("title", {}, `${time} · ${money.format(amount)}`));
      children.push(point);
      if (index === last || (index % labelStep === 0 && last - index >= labelStep)) {
        children.push(chartElement("text", { class: "finance-chart-label", x: x(index), y: 150, "text-anchor": "middle" }, time));
      }
    });
    chart.setAttribute("viewBox", `0 0 ${width} 160`);
    chart.replaceChildren(...children);
    setText("finance-chart-summary", `Income per ${interval / 60} simulated minutes. ${money.format(totals.at(-1))} in the current interval.`);
  }

  function renderFinances() {
    const profile = progression.profile;
    const forecast = simulation.operatingForecast();
    setText("finance-balance", money.format(profile.balance));
    setText("finance-income", money.format(profile.income));
    setText("finance-expenses", money.format(profile.expenses));
    renderOperatingForecast("finance-forecast", forecast);
    renderIncomeChart(profile, forecast.paymentInterval);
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
    const status = badge && makeElement("span", "economy-badge", badge);
    if (status) {
      status.dataset.tone = tone;
      heading.append(status);
    }
    const actions = makeElement("div", "economy-item-actions");
    const details = makeElement("p", "economy-item-details", detail);
    item.append(heading, details, actions);
    return { item, actions, details, status };
  }

  function economyButton(label, action, key, disabled = false) {
    const button = makeElement("button", "secondary-button", label);
    button.type = "button";
    button.dataset.economyAction = action;
    button.dataset.key = key;
    button.disabled = disabled;
    return button;
  }

  function renderOperatingForecast(prefix, { income, incomePaused, reducedRents = {}, paymentInterval, gateRent, shopIncome, staffWage, managerWage = 0 }) {
    const net = income - staffWage - managerWage;
    setText(`${prefix}-net`, money.format(net));
    controls[`${prefix}-net`].dataset.tone = net < 0 ? "bad" : "good";
    setText(`${prefix}-interval`, `Every ${paymentInterval / 60} simulated min`);
    setText(`${prefix}-gates`, money.format(gateRent));
    setText(`${prefix}-shops`, money.format(shopIncome));
    setText(`${prefix}-wages`, money.format(staffWage ? -staffWage : 0));
    const manager = controls[`${prefix}-manager-wage`];
    manager.parentElement.hidden = !managerWage;
    if (managerWage) setText(`${prefix}-manager-wage`, money.format(-managerWage));
    const affected = Object.keys(reducedRents);
    const note = incomePaused
      ? "Gate rent and shop income pause when closures or movement holds stop arrivals or departures. Wages continue."
      : affected.length
        ? `Gate rent for ${affected.join(", ")} will fall to 50% unless their aircraft can land and depart before the next payment. Check active runways and weather.`
        : "";
    controls[`${prefix}-note`].hidden = !note;
    setText(`${prefix}-note`, note);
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

  function airlineRelationshipScore(reputation) {
    const mood = reputation >= 70 ? "happy" : reputation < 45 ? "unhappy" : "neutral";
    const score = makeElement("span", "airline-relationship-score");
    score.dataset.mood = mood;
    score.title = { happy: "Good relationship", neutral: "Neutral relationship", unhappy: "Strained relationship" }[mood];
    score.append(makeIcon(`relationship-${mood}`), makeElement("span", "", `${reputation} / 100`));
    return score;
  }

  function airlineRelationshipButton(airline, showLabel = false) {
    const score = airlineRelationshipScore(airline.reputation);
    const button = economyButton("", "relationship", airline.key);
    button.className = "text-button airline-relationship-button";
    if (showLabel) button.append(makeElement("span", "", "Relationship"));
    button.append(score);
    button.setAttribute("aria-label", `Relationship history for ${airline.name}. ${score.title}, ${airline.reputation} out of 100`);
    button.setAttribute("aria-haspopup", "dialog");
    button.setAttribute("aria-controls", "airline-relationship-dialog");
    return button;
  }

  function showAirlineRelationship(icao, key) {
    const airline = progression.snapshot(icao)?.airlines.find(item => item.key === key);
    if (!airline) return;
    setText("airline-relationship-name", `${airline.name} · ${airline.prefix}`);
    controls["airline-relationship-score"].replaceChildren(airlineRelationshipScore(airline.reputation));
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
    relationship.append(airlineRelationshipButton(airline));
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
    const forecast = simulation.operatingForecast();
    renderOperatingForecast("airport-operating", forecast);
    const shop = economyItem("Terminal shops", `${snapshot.shops} of ${snapshot.maxShops} open`);
    shop.item.id = "airport-terminal-shops";
    shop.item.tabIndex = -1;
    shop.actions.before(economyMetrics([[`Income / ${interval} min`, money.format(forecast.shopIncome)]]));
    shop.actions.append(economyButton(`Open shop · ${money.format(snapshot.shopPrice)}`, "shop", "",
      snapshot.shops >= snapshot.maxShops || balance < snapshot.shopPrice));
    const staff = economyItem("Maintenance crews", `${snapshot.staff} of ${snapshot.maxStaff} hired. Crews keep the terminal clean and slow runway wear.`);
    staff.item.id = "airport-maintenance-crews";
    staff.item.tabIndex = -1;
    staff.actions.before(economyMetrics([[`Wages / ${interval} min`, money.format(snapshot.staffWage)]]));
    staff.actions.append(economyButton(`Hire crew · ${money.format(snapshot.staffPrice)}`, "staff", "",
      snapshot.staff >= snapshot.maxStaff || balance < snapshot.staffPrice));
    controls["airport-investments"].replaceChildren(shop.item, staff.item);
    renderAirportMarketing(snapshot.marketing);
  }

  function renderMarketingBudget() {
    const input = controls["airport-campaign-budget"];
    const budget = input.valueAsNumber;
    const { reason, cooldownRemaining, positiveChance } = progression.quoteMarketingCampaign(simulation.getState().airport.icao, budget);
    const amount = money.format(budget);
    input.setAttribute("aria-valuetext", amount);
    setText("airport-campaign-budget-value", amount);
    const chance = Math.round(positiveChance * 100);
    setText("airport-campaign-chance", `${chance}% chance of a positive reception. A campaign can hurt reputation.`);
    controls["airport-campaign-start"].disabled = Boolean(reason);
    const availability = cooldownRemaining > 0
      ? `Next campaign in ${formatElapsed(Math.ceil(cooldownRemaining))} of live tower time.` : reason;
    controls["airport-campaign-availability"].hidden = !availability;
    setText("airport-campaign-availability", availability);
  }

  function renderAirportMarketing({ latest }) {
    renderMarketingBudget();
    controls["airport-campaign-paper"].hidden = !latest;
    if (!latest) return;

    const local = {
      positive: "Nearby businesses praised the airport’s plans for more travel and trade.",
      mixed: "Neighbours welcomed the news but want more details about future flights.",
      negative: "Residents criticised the campaign over noise and traffic near the airport."
    };
    const publicResponse = {
      positive: "Travellers welcomed the campaign and said they would recommend the airport.",
      mixed: "Travellers said they would wait to see how the airport performs on their next trip.",
      negative: "Travellers questioned whether the campaign reflected their experience at the airport."
    };
    const { airportChange, airlineChange, affectedAirlines } = latest;
    const positive = Number(latest.local === "positive") + Number(latest.publicResponse === "positive");
    const negative = Number(latest.local === "negative") + Number(latest.publicResponse === "negative");
    setText("airport-campaign-headline", positive > negative ? "Airport campaign lands well"
      : positive < negative ? "Airport campaign draws criticism" : "Airport campaign gets a mixed reception");
    setText("airport-campaign-local", local[latest.local]);
    setText("airport-campaign-public", publicResponse[latest.publicResponse]);
    setText("airport-campaign-spend", money.format(latest.budget));
    setText("airport-campaign-reputation", reputationImpact(airportChange));
    setText("airport-campaign-airlines", affectedAirlines > 1 ? `Up to ${reputationImpact(airlineChange)} · ${affectedAirlines} airlines`
      : reputationImpact(airlineChange));
    controls["airport-campaign-reputation"].dataset.tone = impactTone(airportChange);
    controls["airport-campaign-airlines"].dataset.tone = impactTone(airlineChange);
  }

  function startAirportMarketing() {
    const budget = controls["airport-campaign-budget"].valueAsNumber;
    const result = progression.startMarketingCampaign(simulation.getState().airport.icao, budget);
    if (!result.ok) {
      showEconomyFeedback("airport-feedback", result);
      return;
    }
    controls["airport-feedback"].hidden = true;
    renderAirportManagement();
    renderHud(simulation.getState());
    const paper = controls["airport-campaign-paper"];
    if (!animationsReduced()) paper.animate([
      { opacity: 0.4, transform: "translateY(8px) rotate(-1.5deg) scale(.98)" },
      { opacity: 1, transform: "none" }
    ], { duration: 420, easing: "ease-out" });
    controls["airport-campaign-headline"].focus();
  }

  function contractManagerReport(report, elapsed, paymentMinutes) {
    const { airline, outcome, rent, previousRent, fee, effectiveAt, time } = report;
    const renewal = outcome === "renewed";
    const declined = outcome === "declined";
    const hasPreviousRent = renewal && previousRent > 0;
    const change = hasPreviousRent ? rent - previousRent : 0;
    const summary = declined ? "No agreement" : renewal
      ? change > 0 ? "Renewed, higher rent" : change < 0 ? "Renewed, lower rent" : "Renewed"
      : "New lease signed";
    const row = makeElement("li", "");
    row.dataset.tone = declined || change < 0 ? "bad" : !renewal || change > 0 ? "good" : "neutral";
    const copy = makeElement("span", "finance-transaction-copy");
    const ago = Math.floor(elapsed - time);
    const details = [ago > 0 ? `${formatElapsed(ago)} ago` : "Just now"];
    if (effectiveAt > elapsed) details.push(`Starts in ${formatElapsed(Math.ceil(effectiveAt - elapsed))}`);
    if (hasPreviousRent) details.push(`Previous rent ${money.format(previousRent)}`);
    if (fee) details.push(`${money.format(fee)} fee`);
    copy.append(makeElement("span", "", `${airline} · ${summary}`), makeElement("small", "", details.join(" · ")));
    row.append(copy);
    if (Number.isFinite(rent)) row.append(makeElement("strong", "", `${money.format(rent)} / ${paymentMinutes} min`));
    return row;
  }

  function renderContractManager(snapshot, balance) {
    const { contractManager, paymentInterval, leaseCapacity, elapsed } = snapshot;
    const { hired, hireFee, wage, nextAttemptIn, history } = contractManager;
    const paymentMinutes = paymentInterval / 60;
    const action = controls["contract-manager-action"];
    action.disabled = !hired && (!leaseCapacity || balance < hireFee);
    setText("contract-manager-action", hired ? "Dismiss manager" : "Hire manager");
    const cost = hired && !leaseCapacity ? "Wages paused"
      : `Wages ${money.format(wage)} / ${paymentMinutes} simulated min`;
    setText("contract-manager-cost", hired ? cost : `${money.format(hireFee)} to hire · ${cost}`);
    const note = !leaseCapacity
      ? hired ? "Negotiations resume when commercial lease slots are available." : "Commercial lease slots are required."
      : hired ? `Next review in ${formatElapsed(Math.ceil(nextAttemptIn))}`
        : balance < hireFee ? "Insufficient balance to hire." : "";
    setText("contract-manager-note", note);
    controls["contract-manager-note"].hidden = !note;
    controls["contract-manager-activity"].hidden = !history.length;
    controls["contract-manager-history"].replaceChildren(...history.map(report => contractManagerReport(report, elapsed, paymentMinutes)));
  }

  function renderAirlineContracts() {
    const snapshot = progression.snapshot(simulation.getState().airport.icao);
    const { reducedRents = {}, incomePaused } = simulation.operatingForecast();
    const { balance } = progression.profile;
    const interval = snapshot.paymentInterval / 60;
    renderContractManager(snapshot, balance);
    controls["airline-standing-capacity"].hidden = !snapshot.capacity;
    setText("airport-lease-capacity", snapshot.leaseCapacity ? `${snapshot.activeContracts} of ${snapshot.leaseCapacity} airline leases active` : "");
    const contracts = [];
    const offers = [];
    for (const airline of snapshot.airlines) {
      if (!airline.contract) {
        offers.push(airlineMarketRow(snapshot, airline, balance));
        continue;
      }
      const title = `${airline.name} · ${airline.prefix}`;
      const continuing = airline.negotiation && airline.negotiation.status !== "walked";
      const { rent, remaining, nextPaymentIn, remainingRevenue, renewal } = airline.contract;
      const { item, actions, details } = economyItem(title, "", renewal ? "Renewal signed" : continuing ? "In talks" : "Active");
      details.classList.add("airline-lease-details");
      details.append(airlineRelationshipButton(airline, true), makeElement("span", "",
        `Next payment ${formatElapsed(Math.ceil(nextPaymentIn))} · Expires ${formatElapsed(Math.ceil(remaining))}`));
      const reduced = reducedRents[airline.prefix];
      const due = incomePaused ? 0 : reduced ?? rent;
      actions.before(economyMetrics([["Next rent", money.format(due)], ["Remaining at full rent", money.format(remainingRevenue)],
        ["Carrier standing", `${airline.standing} / 100`]]));
      if (incomePaused || reduced !== undefined) {
        const reason = incomePaused ? "Rent paused while the airport is closed."
          : "Half rent if no aircraft in this fleet can land and depart for the entire cycle.";
        actions.before(makeElement("p", "economy-item-details", `${reason} Full rent is ${money.format(rent)} every ${interval} min.`));
      }
      if (renewal) {
        actions.before(makeElement("p", "economy-item-details",
          `Next term pays ${money.format(renewal.rent)} every ${interval} min, starting when this term ends.`));
      } else if (airline.cooldownRemaining > 0) {
        actions.append(makeElement("small", "", `${airlineCooldownLabel(airline)} · Renewal talks reopen in ${formatElapsed(Math.ceil(airline.cooldownRemaining))}`));
        if (airline.negotiation?.status === "walked") actions.append(airlineAction(airline, "View talks", "renew"));
      } else {
        actions.append(airlineAction(airline, continuing ? "Continue talks" : "Negotiate renewal", "renew", !continuing && balance < airline.renewFee));
      }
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

  function mountRunwayMaintenance(icao) {
    const { runways, closedThreshold, poorThreshold } = progression.snapshot(icao);
    runwayMaintenanceRows.clear();
    for (const runway of runways) {
      const { item, actions, details, status } = economyItem(`Runway ${runway.label}`, "", "Open");
      const meter = makeElement("meter", "");
      meter.max = 100;
      meter.low = closedThreshold;
      meter.high = poorThreshold;
      meter.optimum = 100;
      meter.setAttribute("aria-label", `Runway ${runway.label} condition`);
      actions.before(meter);
      const repair = runwayRepairControls(runway, closedThreshold + 1);
      actions.append(repair.element);
      runwayMaintenanceRows.set(runway.key, { item, meter, details, status, repair });
    }
    controls["airport-runways"].replaceChildren(...Array.from(runwayMaintenanceRows.values(), ({ item }) => item));
  }

  function renderRunwayMaintenance(state) {
    if (!controls["operations-tool"].open) return;
    const { icao } = state.airport;
    const { runways } = progression.airportState(icao);
    for (const [key, { meter, details, status, repair }] of runwayMaintenanceRows) {
      const runway = runways[key];
      const runStatus = progression.runwayStatus(icao, runway.ends[0]);
      const job = state.runwayMaintenance?.[runway.ends[0]];
      const label = job ? runwayMaintenancePhaseLabels[job.phase] : { good: "Open", poor: "Worn", closed: "Closed" }[runStatus];
      const tone = job?.closed ? "bad" : job ? "warning" : { good: "good", poor: "warning", closed: "bad" }[runStatus];
      if (status.textContent !== label) {
        status.textContent = label;
        status.dataset.tone = tone;
      }
      const description = [`${Math.floor(runway.condition)}% condition`];
      if (job) description.push(`Target ${job.targetCondition}%`);
      if (Number.isFinite(job?.endsAt)) description.push(`${formatElapsed(Math.ceil(job.endsAt - state.elapsed))} until crew clears`);
      const copy = description.join(" · ");
      if (details.textContent !== copy) details.textContent = copy;
      if (meter.value !== runway.condition) meter.value = runway.condition;
      repair.update(runway.condition, runStatus, job);
    }
  }

  function focusRunwayOperation(title) {
    controls["operations-tool"].open = true;
    renderRunwayMaintenance(simulation.getState());
    const heading = byId(title);
    heading.scrollIntoView({ block: "nearest" });
    heading.focus({ preventScroll: true });
  }

  function runwayRepairControls(runway, reopeningCondition) {
    const repair = makeElement("div", "runway-repair");
    const label = makeElement("label", "runway-repair-target");
    const condition = makeElement("span", "runway-repair-value");
    condition.setAttribute("aria-hidden", "true");
    const target = makeElement("input", "");
    target.type = "range";
    target.max = 100;
    target.setAttribute("aria-label", `Repair target for runway ${runway.label}`);
    label.append(makeElement("span", "", "Target condition"), condition, target);

    const button = economyButton("Dispatch repair", "repair", runway.key);
    button.dataset.runwayEnd = runway.ends[0];
    const preview = makeElement("small", "runway-repair-preview");
    preview.id = `runway-repair-preview-${runway.ends[0]}`;
    button.setAttribute("aria-describedby", preview.id);
    repair.append(label, button, preview);
    let chosenTarget;

    function update(currentCondition, status, job) {
      repair.hidden = Boolean(job) || currentCondition >= 100;
      if (repair.hidden) return;
      const minimum = Math.floor(currentCondition) + 1;
      const suggested = status === "closed" ? reopeningCondition : Math.min(100, minimum + 9);
      const value = Math.max(minimum, chosenTarget ?? suggested);
      if (target.min !== String(minimum)) target.min = minimum;
      if (target.valueAsNumber !== value) target.value = value;
      const quote = simulation.runwayMaintenanceQuote(runway.ends[0], value);
      if (condition.textContent !== `${value}%`) {
        condition.textContent = `${value}%`;
        target.setAttribute("aria-valuetext", `${value} percent`);
      }
      button.disabled = !quote.enabled;
      button.dataset.targetCondition = value;
      const payment = quote.ok ? `Dispatch repair · ${money.format(quote.cost)}` : "Dispatch repair";
      if (button.textContent !== payment) button.textContent = payment;
      const outcome = quote.status === "closed" ? `Surface stays closed below ${reopeningCondition}%.`
        : status === "closed" ? "Restores a serviceable surface." : "";
      const estimate = Number.isFinite(quote.closureSeconds) ? `Est. closure ${formatElapsed(Math.ceil(quote.closureSeconds))}.` : "";
      const message = [estimate, outcome, quote.reason || quote.message].filter(Boolean).join(" ");
      if (preview.textContent !== message) preview.textContent = message;
      preview.hidden = !message;
    }

    target.addEventListener("input", () => {
      chosenTarget = target.valueAsNumber;
      renderRunwayMaintenance(simulation.getState());
    });
    return { element: repair, update, reset() { chosenTarget = undefined; } };
  }

  function selectProgressionTab(tab) {
    const dialog = tab.closest("dialog");
    for (const button of tab.parentElement.querySelectorAll('[role="tab"]')) {
      const selected = button === tab;
      button.setAttribute("aria-selected", String(selected));
      button.tabIndex = selected ? 0 : -1;
      byId(button.getAttribute("aria-controls")).hidden = !selected;
    }
    if (dialog === controls["airport-management-dialog"]) controls["airport-feedback"].hidden = true;
    if (tab === controls["airport-finances-tab"]) renderFinances();
    if (tab === controls["airport-management-tab"]) renderAirportManagement();
    if (tab === controls["airport-contracts-tab"]) renderAirlineContracts();
    dialog.scrollTop = 0;
    if (dialog.open && !controls.tower.hidden) renderTutorial(simulation.getState());
  }

  function bindProgressionTabs(dialog) {
    const tablist = dialog.querySelector('[role="tablist"]');
    const tabs = [...tablist.querySelectorAll('[role="tab"]')];
    tablist.addEventListener("click", event => {
      const tab = event.target.closest('[role="tab"]');
      if (tab?.getAttribute("aria-selected") === "false") selectProgressionTab(tab);
    });
    tablist.addEventListener("keydown", event => {
      const current = tabs.indexOf(event.target);
      if (current < 0 || event.altKey || event.ctrlKey || event.metaKey) return;
      let next;
      switch (event.key) {
        case "ArrowLeft": next = (current + tabs.length - 1) % tabs.length; break;
        case "ArrowRight": next = (current + 1) % tabs.length; break;
        case "Home": next = 0; break;
        case "End": next = tabs.length - 1; break;
        default: return;
      }
      event.preventDefault();
      if (next === current) return;
      selectProgressionTab(tabs[next]);
      tabs[next].focus({ preventScroll: true });
    });
  }

  function showProgressionDialog(id, tabId = id === "profile-dialog" ? "profile-overview-tab" : "airport-finances-tab") {
    dismissTowerSettings();
    if (id === "profile-dialog") {
      if (controls.tower.hidden) refreshInactiveProfile();
      controls["profile-name"].value = progression.profile.name;
      const unavailable = towerMode === "custom" ? customStorageUnavailable : profileStorageUnavailable;
      setText("profile-feedback", unavailable ? "Progress cannot be saved in this browser." : "");
      controls["profile-feedback"].hidden = !unavailable;
      renderProfile();
      renderProfileAchievements();
    } else {
      const { name, icao } = simulation.getState().airport;
      setText("airport-heading", `${name} · ${icao}`);
    }
    const dialog = controls[id];
    selectProgressionTab(controls[tabId]);
    dialog.showModal();
    dialog.scrollTop = 0;
    if (!controls.tower.hidden) {
      const state = simulation.getState();
      renderTransport(state);
      renderTutorial(state);
    }
  }

  function showAirportResult(result) {
    if (result.ok) {
      renderAirportManagement();
      renderHud(simulation.getState());
    }
    showEconomyFeedback("airport-feedback", result);
  }

  function showEconomyFeedback(id, result) {
    const feedback = controls[id];
    feedback.hidden = false;
    feedback.dataset.tone = result.ok ? "good" : "bad";
    setText(id, result.message);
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
    const shortcut = controls["negotiation-match-plus-ten"];
    shortcut.hidden = waiting || !canCounter || talk?.status !== "counter";
    if (!shortcut.hidden) {
      const requested = talk.airlinePercent + 10;
      const percent = Math.min(snapshot.bidMaxPercent, requested);
      shortcut.dataset.percent = percent;
      setText("negotiation-match-plus-ten", `Use ${percent}% (counteroffer +10 pts${percent < requested ? ", capped" : ""})`);
    }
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
    }, animationsReduced() ? 0 : reply.responseDelay);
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

  function restoreAirportContracts() {
    const view = negotiationView;
    if (!view) return;
    window.clearTimeout(view.responseTimer);
    negotiationView = undefined;
    if (controls.tower.hidden) return;
    showProgressionDialog("airport-management-dialog", "airport-contracts-tab");
    if (view.signed) {
      showEconomyFeedback("airport-feedback", { ok: true, message: view.message });
    } else if (view.walkedAway) {
      showEconomyFeedback("airport-feedback", view.walkedAway);
    } else {
      [...controls["airport-management-dialog"].querySelectorAll("button[data-key]")]
        .find(button => button.dataset.key === view.key && button.dataset.economyAction === view.kind)?.focus();
    }
  }

  function showGameOver(state) {
    const collision = state.collisions.at(-1);
    const outcome = collision.kind === "crash" ? "crashed" : "collided";
    setText("game-over-message", `${callsignList.format(collision.callsigns)} ${outcome}. Your tower session has ended.`);
    setText("game-over-airport", state.airport.icao);
    setText("game-over-handled", state.stats.handled);
    setText("game-over-time", formatElapsed(state.elapsed));
    setText("game-over-incursions", state.stats.incursions);
    setText("game-over-rating", `${state.stats.rating} / 5`);
    setText("game-over-new", `Continue at ${state.airport.icao}`);
    controls["game-over-dialog"].showModal();
  }

  function renderHud(state) {
    invalidateRadar();
    const occupied = occupiedRunways(state);
    renderTransport(state);
    renderAirportStats(state);
    renderPassengerReviews(state);
    renderWeather(state);
    renderOperatingConditions(state, occupied);
    renderFlights(state);
    renderRunwayQuick(state);
    renderClearance(state, occupied);
    renderRadio(state);
    renderCollisionAlert(state);
    renderAirportIncident(state);
    renderMilitaryExercise(state);
    renderSnowOperations(state);
    renderDebrisOperations(state);
    renderRunwayMaintenance(state);
    renderEmergencyAlert(state);
    renderRunwayAlerts(state);
    renderContractAlerts(state);
    renderRunwayMaintenanceAlert(state);
    renderTutorial(state);
  }

  function pickFlight(id) {
    // A direct pick finishes browsing. Arrow-key navigation keeps its list and focus.
    if (compactTower.matches) {
      controls["traffic-panel"].open = false;
      controls["airport-stats-panel"].open = false;
      controls["airport-map"].focus({ preventScroll: true });
    }
    selectFlight(id);
  }

  function selectFlight(id) {
    const state = simulation.getState();
    const flight = state.flights.find(item => String(item.id) === String(id));
    if (!flight) return;
    if (flight.id !== selectedFlightId) {
      controls["clearance-panel"].scrollTop = 0;
      map.cancelVector();
    }
    selectedFlightId = flight.id;
    tutorial?.select(flight);
    if (vectorFlightId !== flight.id) map.focusFlight(flight);
    renderHud(state);
    if (!controls["traffic-panel"].open) return;
    const strip = flightStrips.get(flight.id)?.button;
    const list = controls["flight-list"];
    if (strip?.offsetTop < list.scrollTop) list.scrollTop = strip.offsetTop;
    if (strip && strip.offsetTop + strip.offsetHeight > list.scrollTop + list.clientHeight) {
      list.scrollTop = strip.offsetTop + strip.offsetHeight - list.clientHeight + 8;
    }
  }

  function clearFlightSelection() {
    if (!simulation || controls.tower.hidden || isTowerSuspended()) return;
    const state = simulation.getState();
    if (state.gameOver) return;
    selectedFlightId = null;
    map.cancelVector();
    map.clearCameraFocus();
    renderHud(state);
    controls["airport-map"].focus({ preventScroll: true });
  }

  function closeRunwayQuick() {
    if (!quickRunwayLabel) return;
    quickRunwayLabel = undefined;
    controls["runway-quick"].hidden = true;
  }

  function renderRunwayQuick(state) {
    if (!quickRunwayLabel) return;
    if (selectedFlightId || state.gameOver || isTowerSuspended()) {
      closeRunwayQuick();
      return;
    }
    const { id } = quickRunwayLabel.destination;
    const { activeRunways, airport } = state;
    const connectedEnds = airport.customDepartureEnds;
    const disconnected = Boolean(connectedEnds?.length && !connectedEnds.includes(id));
    let lastActive = false;
    for (const role of runwayRoles) {
      const input = controls[`runway-quick-${role}`];
      input.checked = activeRunways[role].includes(id);
      const last = input.checked && activeRunways[role].length === 1;
      input.disabled = last || (role === "departure" && disconnected);
      lastActive ||= last;
    }
    const note = [lastActive ? "Keep one runway active per role." : "",
      disconnected ? "No taxiway connection for departures." : ""].filter(Boolean).join(" ");
    setText("runway-quick-note", note);
    controls["runway-quick-note"].hidden = !note;
  }

  function positionRunwayQuick() {
    const panel = controls["runway-quick"];
    const area = map.usableArea;
    const { left, top, bottom } = quickRunwayLabel;
    const below = bottom + 5;
    const maxTop = Math.max(area.top, map.runwayLabelBottom - panel.offsetHeight);
    panel.style.left = `${Math.max(area.left, Math.min(left, area.right - panel.offsetWidth))}px`;
    panel.style.top = `${Math.max(area.top, Math.min(below <= maxTop ? below : top - panel.offsetHeight - 5, maxTop))}px`;
  }

  function openRunwayQuick(label) {
    if (!simulation || selectedFlightId || controls.tower.hidden || isTowerSuspended()) return;
    const state = simulation.getState();
    if (state.gameOver) return;
    selectedFlightId = null;
    map.clearCameraFocus();
    quickRunwayLabel = label;
    setText("runway-quick-title", `Runway ${label.destination.id}`);
    const panel = controls["runway-quick"];
    panel.hidden = false;
    renderRunwayQuick(state);
    positionRunwayQuick();
    (panel.querySelector("input:enabled") ?? controls["runway-quick-title"]).focus({ preventScroll: true });
  }

  function changeRunwayQuick(event) {
    if (!quickRunwayLabel || event.target.disabled || isTowerSuspended()) return;
    const role = event.target.value;
    if (!runwayRoles.includes(role)) return;
    const state = simulation.getState();
    if (state.gameOver || selectedFlightId) return;
    const { id } = quickRunwayLabel.destination;
    const runways = { ...state.activeRunways };
    runways[role] = event.target.checked ? [...runways[role], id] : runways[role].filter(end => end !== id);
    simulation.setRunways(runways.arrival, runways.departure);
    renderHud(state);
    if (quickRunwayLabel) positionRunwayQuick();
  }

  function renderAirportResults() {
    const query = controls["airport-search"].value.trim();
    const matches = airports.search(query, 13);
    const airportResults = matches.filter(airport => airport.icao !== setupOriginCode).slice(0, 12);
    setText("airport-results-label", query ? "Search results" : "Featured airports");
    const rows = airportResults.map(airport => {
      const row = makeElement("button", "airport-result");
      row.type = "button";
      row.dataset.airport = airport.icao;
      const summary = makeElement("span", "airport-result-name");
      const location = airportLocation(airport) + (airport.curated ? " · Curated" : "");
      summary.append(makeElement("strong", "", airport.name), makeElement("small", "", location));
      const check = makeIcon("check");
      check.classList.add("airport-result-check");
      row.append(makeElement("span", "airport-result-code", airport.icao), summary, check);
      return row;
    });
    if (!rows.length) {
      const message = matches.length
        ? `You already manage ${setupOriginCode}. Choose another airport.`
        : "No matching airports. Try a nearby city or an airport code.";
      rows.push(makeElement("p", "airport-empty", message));
    }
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
    setText("setup-title", setupMode === "transfer" ? `Transfer from ${setupOriginCode}` : "Choose an airport");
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
    if (group === "arrival-runway" || group === "departure-runway") {
      const wind = makeElement("small", "runway-tile-wind");
      wind.append(makeElement("span", ""), makeElement("span", ""));
      body.append(wind);
    }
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
    setText("setup-title", setupMode === "transfer" ? `Configure ${pendingAirportCode}` : "Configure your tower");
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
    if (setupMode === "transfer" && !controls["transfer-dialog"].open) return;
    const forecast = setupForecast;
    return withCareerWriter("real", () => {
      if (forecast === setupForecast && !controls["setup-config"].hidden) startConfiguredAirport();
    });
  }

  function startConfiguredAirport() {
    const { airport, weather, weatherMode } = setupForecast.getState();
    const transferProfile = setupMode === "transfer";
    refreshInactiveProfile();
    const { airportCode } = progression.profile;
    const changingAirport = Boolean(airportCode && airport.icao !== airportCode);
    if (airportCode !== setupOriginCode || changingAirport !== transferProfile) {
      cancelNewGameSetup();
      return;
    }
    if (transferProfile) {
      // The review may have closed or the save may have changed while acquiring the career lock.
      if (!controls["transfer-dialog"].open) return;
      if (progression.profile !== reviewedTransferProfile) {
        reviewTransfer();
        showCareerFeedback("This career changed in another tab. Check the updated figures before transferring.");
        return;
      }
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
    return withCareerWriter("real", () => {
      if (!progression.profile.airportCode) return;
      if (!simulation || simulation.getState().gameOver) resumeSavedShift();
      if (simulation && !simulation.getState().gameOver) showTower();
      else openNewGameSetup("continue");
    });
  }

  function reviewTransfer() {
    if (setupMode !== "transfer" || !setupForecast || controls["setup-config"].hidden) return;
    refreshInactiveProfile();
    if (progression.profile.airportCode !== setupOriginCode) return cancelNewGameSetup();
    reviewedTransferProfile = progression.profile;
    const current = progression.airportState(setupOriginCode);
    const { airport } = setupForecast.getState();
    const { startingBalance, startingAirportReputation } = window.AirstryProgression;
    setText("transfer-origin-code", setupOriginCode);
    setText("transfer-origin-name", current?.name || "");
    setText("transfer-destination-code", airport.icao);
    setText("transfer-destination-name", airport.name);
    setText("transfer-old-balance", money.format(reviewedTransferProfile.balance));
    setText("transfer-new-balance", money.format(startingBalance));
    setText("transfer-old-reputation", `${current?.reputation ?? startingAirportReputation}/100`);
    setText("transfer-new-reputation", `${startingAirportReputation}/100`);
    setText("transfer-confirm", `Transfer to ${airport.icao}`);
    const dialog = controls["transfer-dialog"];
    if (!dialog.open) {
      // WebKit does not focus tapped buttons, so give the dialog a return target.
      controls["start-game"].focus({ preventScroll: true });
      dialog.showModal();
    } else {
      dialog.querySelector("[autofocus]").focus({ preventScroll: true });
    }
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
    controls["setup-transfer-note"].hidden = mode !== "transfer";
    if (mode === "transfer") {
      const { startingBalance, startingAirportReputation } = window.AirstryProgression;
      setText("setup-transfer-note", `Transferring resets your balance to ${money.format(startingBalance)} and reputation to ${startingAirportReputation}/100.`);
      controls["start-game"].setAttribute("aria-haspopup", "dialog");
      controls["start-game"].setAttribute("aria-controls", "transfer-dialog");
    } else {
      controls["start-game"].removeAttribute("aria-haspopup");
      controls["start-game"].removeAttribute("aria-controls");
    }
    controls["setup-back"].hidden = mode === "continue";
    setText("start-game", mode === "transfer" ? "Review transfer" : mode === "continue" ? `Start at ${airportCode}` : "Start game");
    controls["menu-setup"].hidden = false;
    controls["menu-panel"].hidden = true;
    controls["main-menu"].setAttribute("aria-labelledby", "setup-title");
    setupBasemap.setLayer(selectedTile("setup-map-display"));
    if (mode === "continue") {
      selectAirport(airportCode);
      if (!pendingAirportCode) {
        closeNewGameSetup();
        showCareerFeedback(`Your assigned airport (${airportCode}) could not be loaded. Choose Transfer airport to continue.`);
        controls["transfer-game"].focus({ preventScroll: true });
        return;
      }
      showTowerSetup();
    } else {
      showSetupPreviewAirport(menuDemo.airport);
      renderAirportResults();
      showAirportSelection();
    }
    scheduleSetupPreview();
  }

  function closeNewGameSetup() {
    setupPreviewDirty = false;
    controls["transfer-dialog"].close();
    reviewedTransferProfile = undefined;
    controls["menu-setup"].hidden = true;
    controls["menu-panel"].hidden = false;
    controls["main-menu"].setAttribute("aria-labelledby", "menu-title");
    setupMode = undefined;
    setupOriginCode = undefined;
    pendingAirportCode = undefined;
    setupForecast = undefined;
    setupDemo = undefined;
    setupWeatherEffects.reset();
    setupMap.releaseBuffers();
    setupBasemap.releaseBuffers();
    setupWeatherEffects.releaseBuffers();
  }

  function openAerodromeLink() {
    const requested = new URLSearchParams(location.search).get("airport")?.toUpperCase();
    if (!requested || !airports.search(requested, 1).some(site => site.curated && site.icao === requested)) return;
    const { airportCode, shift } = progression.profile;
    if (airportCode === requested) {
      if (shift && !shift.checkpoint?.state?.gameOver) {
        // A catalogue link must never replace a live shift, including a saved older layout.
        controls["resume-game"].focus({ preventScroll: true });
      } else openNewGameSetup("continue");
      return;
    }
    openNewGameSetup(airportCode ? "transfer" : "new");
    if (controls["menu-setup"].hidden) return;
    selectAirport(requested);
    showTowerSetup();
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
    if (!settings.open) return;
    settings.close();
    controls["settings-toggle"].focus({ preventScroll: true });
  }

  function isTowerSuspended() {
    return isBuilding() || towerDialogs.some(id => controls[id].open);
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
    const strip = target?.closest?.(".flight-strip");
    if (strip && strip.dataset.flightId !== String(selectedFlightId)) return;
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
      || event.target?.closest?.("input, select, textarea, [contenteditable], #music-player, [data-open-dialog=music-player]")) return;
    if (isBuilding() ? builderDialogs.some(id => controls[id].open)
      : isTowerSuspended() || vectorFlightId || simulation.getState().gameOver) return;
    event.preventDefault();
    if (event.repeat || cameraKeys.has(key)) return;
    cameraKeys.add(key);
    panCamera(1 / 60);
  }

  function handleAircraftShortcut(event) {
    const { key } = event;
    if ((key !== "ArrowUp" && key !== "ArrowDown" && key !== "Escape") || event.defaultPrevented || event.isComposing
      || event.altKey || event.ctrlKey || event.metaKey || controls.tower.hidden || isTowerSuspended()) return;
    if (key === "Escape" && controls["music-player"].open) return;

    if (key === "Escape" && quickRunwayLabel) {
      event.preventDefault();
      closeRunwayQuick();
      controls["airport-map"].focus({ preventScroll: true });
      return;
    }
    if (key === "Escape" && map.cancelVector()) {
      event.preventDefault();
      controls["approach-vector"].focus();
      return;
    }
    const inTraffic = controls["flight-list"].contains(event.target);
    if (!inTraffic && event.target !== controls["airport-map"]) return;

    const state = simulation.getState();
    if (state.gameOver) return;
    if (key === "Escape") {
      event.preventDefault();
      if (selectedFlightId) {
        clearFlightSelection();
        return;
      }
      controls["traffic-panel"].open = true;
      controls["traffic-panel"].querySelector("summary").focus();
      return;
    }

    event.preventDefault();
    const focusedId = event.target.closest(".flight-strip")?.dataset.flightId;
    const id = cycleFlight(key === "ArrowUp", focusedId);
    if (inTraffic) flightStrips.get(id)?.button.focus({ preventScroll: true });
  }

  function cycleFlight(previous, focusedId = selectedFlightId) {
    if (!simulation || isTowerSuspended()) return;
    const state = simulation.getState();
    const active = prioritizedTraffic(state.flights.filter(flight => !completeStatuses.has(flight.status)));
    if (state.gameOver || !active.length) return;
    const current = active.findIndex(flight => String(flight.id) === String(focusedId));
    const next = current < 0
      ? (previous ? active.length - 1 : 0)
      : (current + (previous ? -1 : 1) + active.length) % active.length;
    const id = active[next].id;
    selectFlight(id);
    return id;
  }

  function handleFlightCommandShortcut(event) {
    if (event.defaultPrevented || event.isComposing || event.repeat || event.altKey || event.ctrlKey || event.metaKey
      || isBuilding()
      || event.target?.closest?.("input:not([type=range]), select, textarea, [contenteditable], #music-player, [data-open-dialog=music-player]")) return;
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
    const reviews = controls["passenger-reviews-panel"];
    controls["passenger-reviews-feed"].addEventListener("click", event => {
      const topic = event.target.closest("button[data-review-action]")?.dataset.reviewAction;
      if (!Object.hasOwn(passengerReviewActions, topic)) return;
      reviews.querySelector("summary").focus({ preventScroll: true });
      reviews.open = false;
      passengerReviewActions[topic].open();
    });
    reviews.addEventListener("keydown", event => {
      if (event.key !== "Escape" || !reviews.open) return;
      event.preventDefault();
      reviews.open = false;
      reviews.querySelector("summary").focus({ preventScroll: true });
    });
    const entries = {
      "profile-button": "profile-dialog", "tower-profile-button": "profile-dialog",
      "airport-tool": "airport-management-dialog"
    };
    for (const [button, dialog] of Object.entries(entries)) {
      controls[button].addEventListener("click", () => showProgressionDialog(dialog));
    }
    bindProgressionTabs(controls["profile-dialog"]);
    bindProgressionTabs(controls["airport-management-dialog"]);
    controls["contract-manager-action"].addEventListener("click", () => {
      const state = simulation.getState();
      const { icao } = state.airport;
      const { hired } = progression.snapshot(icao).contractManager;
      const result = progression.setContractManager(icao, !hired);
      renderAirlineContracts();
      if (result.ok) renderHud(state);
      showEconomyFeedback("airport-feedback", result);
    });
    controls["airport-bids-button"].addEventListener("click", () => controls["airport-offers-title"].focus());
    controls["contract-alert-open"].addEventListener("click", () => {
      const icao = simulation.getState().airport.icao;
      const expiring = contractNotices(icao).some(notice => notice.remaining !== undefined && !dismissedContractNotices.has(notice.key));
      showProgressionDialog("airport-management-dialog", "airport-contracts-tab");
      controls[expiring ? "airport-contracts-title" : "airport-offers-title"].focus();
    });
    controls["contract-alert-dismiss"].addEventListener("click", () => {
      const state = simulation.getState();
      for (const { key } of contractNotices(state.airport.icao)) dismissedContractNotices.add(key);
      renderContractAlerts(state);
      controls["airport-stats-panel"].querySelector("summary").focus({ preventScroll: true });
    });
    controls["profile-form"].addEventListener("submit", event => {
      event.preventDefault();
      const name = controls["profile-name"].value.trim();
      const feedback = message => {
        controls["profile-feedback"].hidden = false;
        setText("profile-feedback", message);
      };
      if (!name) {
        feedback("Enter a display name.");
        return;
      }
      withCareerWriter(towerMode, () => {
        if (!controls["profile-dialog"].open) return;
        progression.setName(name);
        flushCareer();
        controls["profile-name"].value = progression.profile.name;
        renderProfile();
        const unavailable = towerMode === "custom" ? customStorageUnavailable : profileStorageUnavailable;
        feedback(unavailable ? "Progress cannot be saved in this browser." : "Profile saved.");
      }, feedback);
    });
    controls["delete-profile"].addEventListener("click", () => {
      profileDeletionSnapshot = careerStorage.real.snapshot;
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
        shop: () => progression.buyShop(airport),
        staff: () => progression.hireStaff(airport)
      };
      showAirportResult(actions[economyAction]());
    });
    controls["airport-campaign-budget"].addEventListener("input", renderMarketingBudget);
    controls["airport-campaign-start"].addEventListener("click", startAirportMarketing);
    const negotiationDialog = controls["negotiation-dialog"];
    negotiationDialog.addEventListener("close", restoreAirportContracts);
    controls["negotiation-close"].addEventListener("click", () => negotiationDialog.close());
    controls["negotiation-done"].addEventListener("click", () => negotiationDialog.close());
    controls["negotiation-accept"].addEventListener("click", signNegotiation);
    controls["negotiation-withdraw"].addEventListener("click", leaveNegotiation);
    controls["negotiation-form"].addEventListener("submit", event => {
      event.preventDefault();
      submitNegotiationOffer();
    });
    controls["negotiation-match-plus-ten"].addEventListener("click", () => {
      const shortcut = controls["negotiation-match-plus-ten"];
      if (shortcut.hidden) return;
      const offer = controls["negotiation-offer"];
      offer.value = shortcut.dataset.percent;
      const { snapshot, airline } = negotiationData();
      renderNegotiationQuote(snapshot, airline, airline.negotiation);
      offer.focus();
    });
    controls["negotiation-offer"].addEventListener("input", () => {
      const { snapshot, airline } = negotiationData();
      renderNegotiationQuote(snapshot, airline, airline.negotiation);
    });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) flushCareer();
    });
    window.addEventListener("pagehide", () => {
      flushCareer();
      for (const mode of Object.keys(careerStorage)) releaseCareerWriter(mode);
    });
    window.addEventListener("pageshow", event => {
      if (event.persisted && !controls.tower.hidden) showMenu({ save: false });
    });
    window.addEventListener("storage", handleCareerStorageChange);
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

  function bindDialogToggles() {
    let pressedToggle;
    const includesPointer = (element, event) => {
      const { left, right, top, bottom } = element.getBoundingClientRect();
      return event.clientX >= left && event.clientX < right && event.clientY >= top && event.clientY < bottom;
    };

    // A modal's backdrop receives clicks over its opener because the opener is inert.
    document.addEventListener("pointerdown", event => {
      pressedToggle = null;
      const dialog = event.target;
      if (!event.isPrimary || event.button !== 0 || !(dialog instanceof HTMLDialogElement)
        || !dialog.matches(":modal") || includesPointer(dialog, event)) return;

      if (dialog === controls["music-player"]) {
        pressedToggle = { dialog, x: event.clientX, y: event.clientY };
        return;
      }
      const buttons = document.querySelectorAll(`button[aria-haspopup="dialog"][aria-controls="${CSS.escape(dialog.id)}"]`);
      const button = Array.from(buttons).find(candidate => !candidate.disabled && includesPointer(candidate, event)
        && getComputedStyle(candidate).visibility === "visible");
      if (button) pressedToggle = { dialog, button };
    });

    document.addEventListener("click", event => {
      const toggle = pressedToggle;
      pressedToggle = null;
      if (!toggle) return;
      const { dialog, button } = toggle;
      if (event.target !== dialog || !dialog.matches(":modal") || includesPointer(dialog, event)) return;
      const clicked = button ? includesPointer(button, event) : Math.hypot(event.clientX - toggle.x, event.clientY - toggle.y) < 6;
      if (clicked) dialog.close();
    });
  }

  function bindControls() {
    syncTowerLayout();
    compactTower.addEventListener("change", syncTowerLayout);
    syncTowerWeather();
    wideTower.addEventListener("change", syncTowerWeather);
    controls["clearance-close"].addEventListener("click", clearFlightSelection);
    controls["show-clearance"].addEventListener("click", () => pickFlight(selectedFlightId));
    controls["previous-flight"].addEventListener("click", () => cycleFlight(true));
    controls["next-flight"].addEventListener("click", () => cycleFlight(false));
    bindDialogToggles();
    controls["cheat-form"].addEventListener("submit", applyCheat);
    controls["cheat-code"].addEventListener("input", event => {
      event.target.removeAttribute("aria-invalid");
      controls["cheat-feedback"].hidden = true;
    });
    controls["airport-incident-focus"].addEventListener("click", () => {
      const incident = simulation?.getState().airportIncident;
      if (incident) focusAirportIncident(incident);
    });
    const militaryPenalty = window.AirstryProgression.restrictedAirspacePenalty;
    controls["military-exercise-alert"].title = `Show the restricted area on radar. Entry costs ${money.format(militaryPenalty.fee)} and ${militaryPenalty.reputation} airport reputation points.`;
    controls["military-exercise-alert"].addEventListener("click", () => {
      const exercise = simulation?.getState().militaryExercise;
      if (exercise) {
        map.focusMilitaryExercise(exercise);
        invalidateRadar();
      }
    });
    bindProgressionControls();
    bindTutorialControls();
    const operations = controls["operations-tool"];
    operations.addEventListener("toggle", () => {
      if (!simulation || controls.tower.hidden || isBuilding()) return;
      const state = simulation.getState();
      renderRunwayMaintenance(state);
      renderTutorial(state);
    });
    for (const [id, title] of [["runway-maintenance-alert", "airport-runways-title"],
      ["snow-runway-alert", "snow-operations-title"], ["debris-runway-alert", "debris-operations-title"]]) {
      controls[id].addEventListener("click", () => focusRunwayOperation(title));
    }
    controls["airport-runways"].addEventListener("click", event => {
      const button = event.target.closest('button[data-economy-action="repair"]');
      if (!button || button.disabled) return;
      const state = simulation.getState();
      const { key, runwayEnd, targetCondition } = button.dataset;
      const result = simulation.orderRunwayMaintenance(runwayEnd, Number(targetCondition));
      if (result.ok) {
        runwayMaintenanceRows.get(key)?.repair.reset();
        renderHud(state);
      }
      showEconomyFeedback("runway-maintenance-feedback", result);
    });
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
    for (const id of animationControls) {
      controls[id].addEventListener("change", event => {
        const preference = event.target.value;
        applyAnimationPreference(preference);
        try {
          localStorage.setItem(animationPreferenceStorageKey, preference);
        } catch {
          // The selected setting still applies to this session.
        }
        renderMenuMap();
      });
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
        || controls["menu-setup"].hidden || controls["weather-dialog"].open || controls["music-player"].open
        || controls["transfer-dialog"].open) return;
      event.preventDefault();
      cancelNewGameSetup();
    });
    controls["menu-button"].addEventListener("click", showMenu);
    controls["menu-preview-previous"].addEventListener("click", () => changeMenuPreview(-1));
    controls["menu-preview-next"].addEventListener("click", () => changeMenuPreview(1));
    controls["resume-game"].addEventListener("click", continueAirport);
    controls["game-over-dialog"].addEventListener("cancel", event => event.preventDefault());
    controls["game-over-replay"].addEventListener("click", showCollisionReplay);
    controls["collision-replay-tool"].addEventListener("click", showCollisionReplay);
    controls["collision-replay-prev"].addEventListener("click", () => moveCollisionReplay(-1));
    controls["collision-replay-next"].addEventListener("click", () => moveCollisionReplay(1));
    const replayDialog = controls["collision-replay-dialog"];
    replayDialog.addEventListener("keydown", event => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.isComposing) return;
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      moveCollisionReplay(event.key === "ArrowLeft" ? -1 : 1);
    });
    replayDialog.addEventListener("close", () => {
      collisionReplay = undefined;
      collisionReplayMap.releaseBuffers();
      if (!simulation || controls.tower.hidden) return;
      const state = simulation.getState();
      syncMusicPause(state.paused);
      renderHud(state);
    });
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
    controls["start-game"].addEventListener("click", () => setupMode === "transfer" ? reviewTransfer() : beginNewGame());
    controls["transfer-confirm"].addEventListener("click", beginNewGame);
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
    for (const button of document.querySelectorAll("[data-open-dialog]")) {
      button.addEventListener("click", () => byId(button.dataset.openDialog).showModal());
    }
    for (const button of document.querySelectorAll("[data-close]")) {
      button.addEventListener("click", () => byId(button.dataset.close).close());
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
    controls["ambient-traffic"].addEventListener("click", event => {
      const level = event.target.closest("button")?.dataset.ambientTraffic;
      if (!simulation.setAmbientTraffic(level)) return;
      try {
        localStorage.setItem(ambientTrafficStorageKey, level);
      } catch {
        // The selected level still applies for the current game.
      }
      renderTransport(simulation.getState());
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
        pickFlight(controls[id].dataset.flightId);
        if (!compactTower.matches) controls["airport-map"].focus({ preventScroll: true });
      });
    }
    document.addEventListener("keydown", handleSpaceShortcut);
    document.addEventListener("keydown", handleAircraftShortcut);
    document.addEventListener("keydown", handleFlightCommandShortcut);
    controls["runway-quick"].addEventListener("change", changeRunwayQuick);
    document.addEventListener("pointerdown", event => {
      if (quickRunwayLabel && !controls["runway-quick"].contains(event.target)) closeRunwayQuick();
    });
    window.addEventListener("resize", closeRunwayQuick);
    document.addEventListener("keydown", handleCameraKeyDown);
    document.addEventListener("keyup", event => cameraKeys.delete(event.key.toLowerCase()));
    window.addEventListener("blur", () => cameraKeys.clear());
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        cameraKeys.clear();
        lastFrame = 0;
      }
      else {
        invalidateRadar();
        scheduleAnimation();
      }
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
    controls["resume-spacing"].addEventListener("click", () => {
      if (issueSelectedCommand("resume-spacing")) controls["approach-speed"].focus();
    });
    controls["approach-altitude"].addEventListener("input", showApproachAltitude);
    controls["approach-altitude"].addEventListener("change", event => {
      if (issueSelectedCommand("approach-altitude", Number(event.target.value))) return;
      lastApproachAltitude = undefined;
      if (simulation) renderClearance(simulation.getState());
    });
    controls["approach-more"].addEventListener("click", () => {
      const open = controls["approach-tools"].hidden;
      if (!open) map.cancelVector();
      showApproachTools(open);
    });
    controls["approach-vector"].addEventListener("click", toggleVectorDrawing);
    controls["departure-entries-toggle"].addEventListener("click", event => {
      const list = controls["departure-entries"];
      showDepartureEntries(list.hidden);
      if (!list.hidden) {
        list.scrollTop = 0;
        if (event.detail === 0) list.firstElementChild.focus();
        else list.scrollIntoView({ block: "nearest" });
      }
    });
    controls["departure-entries"].addEventListener("keydown", event => {
      if (event.key === "Escape") {
        event.preventDefault();
        showDepartureEntries(false);
        controls["departure-entries-toggle"].focus();
      } else if (event.key === "ArrowUp" || event.key === "ArrowDown") {
        event.preventDefault();
        const sibling = event.key === "ArrowUp" ? event.target.previousElementSibling : event.target.nextElementSibling;
        sibling?.focus();
      }
    });
    controls["airport-map"].addEventListener("keydown", handleTaxiTargetShortcut);
    controls["airport-map"].addEventListener("blur", () => {
      map.clearTaxiTargetFocus();
      setText("taxi-target-announcement", "");
    });
    controls["zoom-in"].addEventListener("click", () => map.zoomBy(1.25));
    controls["zoom-out"].addEventListener("click", () => map.zoomBy(1 / 1.25));
    controls["reset-map"].addEventListener("click", () => map.resetView());
    controls["recenter-radar"].addEventListener("click", () => {
      map.resetView();
      controls["airport-map"].focus({ preventScroll: true });
    });
    controls["geography-layer"].addEventListener("change", event => setMapDisplay(event.target.value));
    window.addEventListener("online", () => {
      basemap.retry();
      invalidateRadar();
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

  function scheduleAnimation() {
    if (animationFrame === undefined && !document.hidden) animationFrame = requestAnimationFrame(animate);
  }

  function invalidateRadar() {
    radarDirty = true;
    if (!controls.tower.hidden) scheduleAnimation();
  }

  // Keep the 60 Hz cadence through small timing variations. An early draw
  // for input must never push the next frame further into the future.
  function nextDrawTime(now, scheduled) {
    const interval = 1000 / 60;
    return scheduled > now + 0.5 || scheduled + interval <= now ? now + interval : scheduled + interval;
  }

  function animateTower(now, delta) {
    const suspended = isTowerSuspended();
    const state = simulation.getState();
    if (!suspended && !state.paused && !state.gameOver) simulation.step(delta);
    const running = !suspended && !state.paused && !state.gameOver;
    const newCollision = state.gameOver && gameOverRevealAt === undefined;
    if (newCollision) {
      gameOverRevealAt = now + (animationsReduced() ? 0 : 1250);
      weatherEffects.silenceThunder();
    }
    if (newCollision || suspended !== wasTowerSuspended || (running && now - lastHud >= 150)) {
      renderHud(state);
      lastHud = now;
    }
    wasTowerSuspended = suspended;

    const cameraEnabled = !suspended && !state.gameOver;
    if (!cameraEnabled || vectorFlightId) cameraKeys.clear();
    else if (cameraKeys.size && delta > 0) panCamera(delta);
    const revealingCollision = state.gameOver && now < gameOverRevealAt;
    const gameOverDue = state.gameOver && !revealingCollision && !controls["game-over-dialog"].open;
    const continuous = running || revealingCollision || (cameraEnabled && (cameraKeys.size || map.cameraInTransit));
    if (radarDirty || gameOverDue || (continuous && now + 0.5 >= nextRadarFrame)) {
      radarDirty = false;
      const radarDelta = delta && lastRadarFrame ? Math.min((now - lastRadarFrame) / 1000, 0.15) : delta;
      renderGameMap(state, { delta: running ? radarDelta : 0, frozen: !running, revealingCollision });
      nextRadarFrame = continuous ? nextDrawTime(now, nextRadarFrame) : 0;
      lastRadarFrame = now;
    }
    if (gameOverDue) showGameOver(state);
    return running || revealingCollision || (cameraEnabled && (cameraKeys.size || map.cameraInTransit));
  }

  function renderAnimationFrame(now, delta) {
    if (controls.tower.hidden) {
      if (controls["main-menu"].hidden) return false;
      const animatePreview = !animationsReduced();
      // Tile arrivals, setup changes and the demo share one draw per frame.
      if (setupPreviewDirty || (animatePreview && now + 0.5 >= nextPreviewFrame)) {
        const elapsed = delta && lastPreviewFrame ? Math.min((now - lastPreviewFrame) / 1000, 0.15) : delta;
        renderMenuMap(animatePreview ? elapsed : 0);
        nextPreviewFrame = nextDrawTime(now, nextPreviewFrame);
        lastPreviewFrame = now;
      }
      return animatePreview;
    }
    lastPreviewFrame = nextPreviewFrame = 0;
    if (!isBuilding()) return animateTower(now, delta);
    if (builderDialogs.some(id => controls[id].open)) cameraKeys.clear();
    else if (cameraKeys.size && delta > 0) panCamera(delta);
    if (radarDirty) {
      radarDirty = false;
      renderGameMap(simulation?.getState() ?? { airport: constructionAirport, flights: [] },
        { frozen: true, construction: customBuilderUI.radarOverlay });
    }
    return cameraKeys.size > 0;
  }

  function animate(now) {
    const delta = lastFrame ? Math.min((now - lastFrame) / 1000, 0.15) : 0;
    lastFrame = now;
    let continuous;
    try {
      continuous = renderAnimationFrame(now, delta);
    } finally {
      animationFrame = undefined;
    }
    if (continuous || (controls.tower.hidden ? setupPreviewDirty : radarDirty)) scheduleAnimation();
    else lastFrame = 0;
  }

  const customBuilderUI = new window.AirstryAirportBuilderUI({
    map,
    model: customAirport,
    getBalance: () => customProgression.profile.balance,
    layoutIssue: () => simulation && !simulation.getState().gameOver
      ? simulation.airportLayoutIssue(customAirport.toAirport({ allowIncomplete: true })) : "",
    onSpend({ cost, note }) {
      customProgression.post(window.AirstryAirportBuilder.airportCode, -cost,
        cost < 0 ? "construction-refund" : "construction", note);
    },
    onChange() {
      refreshConstructionAirport();
      saveCustomAirport();
      renderCustomTowerHeading();
      invalidateRadar();
    },
    onRedraw: invalidateRadar,
    onStart: startCustomTower,
    onReset: resetCustomAirport
  });

  const { setPaused: syncMusicPause, setCinematic: syncCinematicMusic } = bindMusicControls();
  bindControls();
  renderProfileMenu();
  applyTheme(savedTheme());
  applyAnimationPreference(savedAnimationPreference());
  restoreLabelSizes();
  restoreRadioSpeech();
  setMapDisplay(controls["geography-layer"].value);
  const radarResize = new ResizeObserver(invalidateRadarLayout);
  for (const element of [masthead, constructionViewport, ...["airport-map", "radar-readouts", "tutorial-overlay", "tutorial-guide",
    "airport-incident-detail", "tower-sidebar", "airport-stats-panel", "traffic-panel", "clearance-panel", "tower-operations",
    "radio-log", "map-attribution"].map(id => controls[id])]) {
    radarResize.observe(element);
  }
  // On compact layouts a disclosure can move or hide the dock without resizing it.
  controls.tower.addEventListener("toggle", invalidateRadarLayout, true);
  const dialogState = new MutationObserver(invalidateRadar);
  for (const id of [...towerDialogs, ...builderDialogs, "game-over-dialog"]) {
    dialogState.observe(controls[id], { attributes: true, attributeFilter: ["open"] });
  }
  new ResizeObserver(scheduleSetupPreview).observe(controls["setup-airport-preview"]);
  new ResizeObserver(([{ contentRect }]) => {
    if (!collisionReplay || !contentRect.width || !contentRect.height) return;
    collisionReplay.refit = true;
    scheduleCollisionReplayMap();
  }).observe(controls["collision-replay-map"]);
  new ResizeObserver(([{ contentRect }]) => {
    if (!controls["airport-management-dialog"].open || controls["airport-finances-panel"].hidden || !contentRect.width) return;
    const { paymentInterval } = simulation.operatingForecast();
    renderIncomeChart(progression.profile, paymentInterval);
  }).observe(controls["finance-chart"]);
  openAerodromeLink();
  renderMenuMap();
  document.fonts.ready.then(() => {
    menuMap.invalidateView();
    setupMap.invalidateView();
    map.invalidateView();
    renderMenuMap();
  });
  systemReducedMotion.addEventListener("change", () => {
    applyAnimationPreference(animationPreference);
    renderMenuMap();
  });
  window.addEventListener("resize", () => {
    renderMenuMap();
    invalidateRadarLayout();
  });
  scheduleAnimation();
})();
