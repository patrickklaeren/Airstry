(function (root) {
  "use strict";

  const clearanceDelays = {
    "at-gate": 4,
    "ready-to-taxi": 2,
    "holding-short": 2,
    "approaching": 6,
    "runway-exit": 2,
    "handoff-ready": 4,
    diverting: 4
  };

  function sameRunways(actual, requested) {
    const selected = new Set([requested].flat());
    const ends = [actual].flat();
    return selected.size === ends.length && ends.every(id => selected.has(id));
  }

  class AirstryMenuDemo {
    constructor(airport, { weather, activeRunways, difficulty = 60 } = {}) {
      this.airport = airport;
      this.configuration = { weather, activeRunways, difficulty };
      this.startScene();
    }

    startScene() {
      const { weather, activeRunways, difficulty } = this.configuration;
      this.simulation = new root.AirstrySimulation(this.airport, {
        weather, weatherMode: weather ? "manual" : "random", activeRunways, difficulty,
        speed: 2, initialArrivals: true, collisionMode: "passive"
      });
      const state = this.simulation.getState();
      if (weather) this.configuration.weather = { ...state.weather };
      if (activeRunways) {
        this.configuration.activeRunways = sameRunways(state.activeRunways.arrival, activeRunways.arrival)
          && sameRunways(state.activeRunways.departure, activeRunways.departure) ? { ...state.activeRunways } : undefined;
      }
      this.configuration.difficulty = state.difficulty;
      this.weather = state.weather;
      this.nextClearance = 1;
      this.lastHandled = 0;
      this.lastProgressAt = 0;

      for (const actionId of ["pushback", "land"]) {
        const flight = state.flights.find(candidate => this.simulation.getActions(candidate.id)
          .some(action => action.id === actionId && action.enabled));
        if (flight) this.simulation.command(flight.id, actionId);
      }
      return state;
    }

    configure({ weather, activeRunways, difficulty } = {}) {
      const simulation = this.simulation;
      const state = simulation.getState();
      if (weather) {
        const normalized = simulation.normalizeWeather(weather);
        if (state.weatherMode !== "manual" || Object.keys(normalized).some(key => normalized[key] !== state.weather[key])) {
          simulation.setWeather(normalized);
        }
        this.configuration.weather = { ...state.weather };
      }
      if (activeRunways && simulation.setRunways(activeRunways.arrival, activeRunways.departure)) {
        this.configuration.activeRunways = { ...state.activeRunways };
      } else if (state.weather !== this.weather && !this.configuration.activeRunways) {
        this.useRecommendedRunways();
      }
      this.weather = state.weather;
      if (difficulty !== undefined) {
        simulation.setDifficulty(difficulty);
        this.configuration.difficulty = state.difficulty;
      }
      return state;
    }

    useRecommendedRunways() {
      const { arrival, departure } = this.simulation.suggestedRunways();
      this.simulation.setRunways(arrival, departure);
    }

    step(deltaSeconds) {
      const state = this.simulation.step(deltaSeconds);
      if (state.elapsed < this.nextClearance) return state;
      this.nextClearance = state.elapsed + 1;

      if (state.weather !== this.weather) {
        this.weather = state.weather;
        if (!this.configuration.activeRunways) this.useRecommendedRunways();
      }
      if (state.stats.handled !== this.lastHandled) {
        this.lastHandled = state.stats.handled;
        this.lastProgressAt = state.elapsed;
      }
      if (state.elapsed - this.lastProgressAt > 180) return this.startScene();

      if (!state.flights.length) this.simulation.spawn("arrival", "commercial");
      const preview = Boolean(this.configuration.weather || this.configuration.activeRunways);
      const waiting = state.flights.filter(flight => (preview && flight.status === "going-around")
        || flight.wait >= (clearanceDelays[flight.status] ?? Infinity));
      waiting.sort((first, second) => second.wait - first.wait);
      for (const flight of waiting) {
        if (preview && (flight.status === "approaching" || flight.status === "going-around")) {
          if (flight.landingCleared) continue;
          if (this.simulation.command(flight.id, "direct-land")
            || (flight.approachMode !== "holding" && this.simulation.command(flight.id, "approach", "holding"))) break;
          continue;
        }
        const clearance = this.simulation.getActions(flight.id)
          .find(action => action.enabled && !["approach", "go-around"].includes(action.id));
        if (!clearance) continue;
        const steps = clearance.id === "taxi" ? this.simulation.automaticTaxiSteps(flight.id) : undefined;
        if (this.simulation.command(flight.id, clearance.id, steps)) break;
      }
      return state;
    }
  }

  root.AirstryMenuDemo = AirstryMenuDemo;
  if (typeof module !== "undefined") module.exports = AirstryMenuDemo;
})(globalThis);
