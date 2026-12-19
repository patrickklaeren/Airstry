(() => {
  "use strict";

  const traffic = "#traffic-panel > summary";
  const commandTarget = command => `#clearance-actions [data-command="${command}"]`;
  const closeTarget = id => `[data-close="${id}"]`;
  const isDeparture = flight => flight?.direction === "departure";
  const isArrival = flight => flight?.direction === "arrival";
  const atStand = flight => isDeparture(flight) && flight.status === "at-gate";
  const canLand = flight => isArrival(flight) && !flight.landingCleared
    && (flight.status === "approaching" || flight.status === "going-around");
  const activeDepartures = state => [].concat(state?.activeRunways?.departure ?? []);

  function findFlight({ state, selectedFlight }, matches) {
    return matches(selectedFlight) ? selectedFlight : state?.flights?.find(matches);
  }

  function flightGuide(detail, flight, target) {
    return {
      detail,
      target: target ?? (flight ? `#flight-list [data-flight-id="${flight.id}"]` : traffic),
      fallbackTarget: traffic
    };
  }

  const lessons = [
    {
      id: "select-departure",
      title: "Select a departure",
      select: atStand,
      describe(context) {
        const flight = findFlight(context, atStand);
        return flightGuide(flight
          ? `Select ${flight.callsign} in Traffic or click its aircraft on the radar. Selecting a flight shows the clearances you can issue.`
          : "When a departure appears at its stand, select it in Traffic or on the radar.", flight);
      }
    },
    {
      id: "pushback",
      title: "Clear pushback",
      accept: (command, flight) => command === "pushback" && isDeparture(flight),
      describe(context) {
        const flight = findFlight(context, atStand);
        if (!flight) return flightGuide("Wait for a departure at a stand, then select it.");
        return flight === context.selectedFlight
          ? flightGuide("Choose Clear pushback to let the pilot leave the stand. Wait for Ready to taxi before assigning a route.", flight, commandTarget("pushback"))
          : flightGuide(`Select ${flight.callsign} and choose Clear pushback to let the pilot leave the stand.`, flight);
      }
    },
    {
      id: "taxi",
      title: "Taxi to the runway",
      accept: (command, flight, destination) => isDeparture(flight)
        && command === "progressive-taxi" && destination?.kind === "runway",
      describe(context) {
        const { state, selectedFlight } = context;
        const departures = activeDepartures(state);
        const runway = departures.length === 1 ? `runway ${departures[0]}` : "an active departure runway";
        const ready = flight => isDeparture(flight) && (flight.status === "ready-to-taxi"
          || flight.status === "at-taxi-point" || (flight.status === "holding-short" && !departures.includes(flight.runway)));
        const selectedDeparture = isDeparture(selectedFlight) ? selectedFlight : null;
        if (selectedDeparture?.status === "pushing-back") return flightGuide("Wait for pushback to finish. Then you can send the aircraft to a taxiway or the runway holding point.", selectedDeparture);
        if (selectedDeparture?.status === "taxiing-to-point") return flightGuide(`The aircraft will hold at the taxiway point. Once it stops, send it to ${runway}.`, selectedDeparture);
        if (selectedDeparture?.status === "taxi-held") return flightGuide("Choose Resume taxi to continue, or click a highlighted taxi target on the radar to replace the route.", selectedDeparture, commandTarget("resume-taxi"));
        const flight = findFlight(context, ready);
        if (!flight) return flightGuide("Choose a departure that reads Ready to taxi. Clear pushback first if it is still at its stand.");
        if (flight !== selectedFlight) return flightGuide(`Select ${flight.callsign} in Traffic to issue taxi clearance.`, flight);
        return flightGuide(`Click the highlighted label for ${runway} to taxi there and hold short. For a shorter leg, click a taxiway label or waypoint first.`, flight, "#airport-map");
      }
    },
    {
      id: "takeoff",
      title: "Clear a takeoff",
      accept: (command, flight) => command === "takeoff" && isDeparture(flight),
      describe(context) {
        const { state, selectedFlight } = context;
        const departures = activeDepartures(state);
        if (isDeparture(selectedFlight) && selectedFlight.runwayHold?.waiting) {
          const runway = selectedFlight.runwayHold.runway;
          return flightGuide(`Check runway ${runway} for traffic, then choose Cross ${runway} to continue to the departure runway.`, selectedFlight, commandTarget("cross-runway"));
        }
        const ready = flight => isDeparture(flight) && departures.includes(flight.runway)
          && (["holding-short", "lining-up", "lined-up"].includes(flight.status) || (flight.status === "taxiing-out" && !flight.takeoffCleared));
        const flight = findFlight(context, ready);
        if (!flight) return flightGuide("Taxi a departure to an active departure runway. It will hold short until you clear it for takeoff.");
        if (flight !== selectedFlight) return flightGuide(`Select ${flight.callsign} to give takeoff clearance when the runway is clear.`, flight);
        if (flight.status === "lining-up") return flightGuide("Watch the aircraft enter and turn onto the runway. Wait for the pilot to report lined up.", flight, "#airport-map");
        if (flight.status === "lined-up") return flightGuide("The pilot is waiting on the runway. Check the departure path, then choose Clear takeoff. Choose Vacate runway if your plan changes.", flight, commandTarget("takeoff"));
        if (flight.status === "holding-short" && !flight.route.length) return flightGuide("Check the runway and final approach. Choose Clear takeoff to depart, or Line up and wait to hold on the runway until you give takeoff clearance.", flight, commandTarget("takeoff"));
        return flightGuide("Check that the runway and departure path are clear. Choose Clear takeoff at the holding point, or issue it while the aircraft is taxiing to that point. If wind or runway condition blocks clearance, read the reason in Clearance.", flight, commandTarget("takeoff"));
      }
    },
    {
      id: "handoff",
      title: "Hand off to departure",
      accept: (command, flight) => command === "handoff" && isDeparture(flight),
      describe(context) {
        const { selectedFlight } = context;
        const ready = findFlight(context, flight => isDeparture(flight) && ["climbing", "handoff-ready"].includes(flight.status));
        if (ready && ready === selectedFlight) return flightGuide("Choose Hand off to departure within 30 simulated seconds of takeoff to avoid a delay fee. The flight fades from the radar after handoff.", ready, commandTarget("handoff"));
        if (ready) return flightGuide(`Select ${ready.callsign} in Traffic. It is ready to hand off to departure.`, ready);
        if (isDeparture(selectedFlight) && selectedFlight.status === "takeoff-rejected") {
          return flightGuide("The aircraft rejected its takeoff. Clear it to vacate the runway, then assign another taxi route. You can also hand off a different departure.", selectedFlight, commandTarget("vacate-runway"));
        }
        if (isDeparture(selectedFlight) && (["holding-short", "lined-up"].includes(selectedFlight.status)
          || (selectedFlight.status === "taxiing-out" && !selectedFlight.takeoffCleared))) {
          return flightGuide("The departure needs takeoff clearance before it can climb and hand off.", selectedFlight, commandTarget("takeoff"));
        }
        return flightGuide("Once the departure is airborne, select it and hand it off to departure control.", isDeparture(selectedFlight) ? selectedFlight : null);
      }
    },
    {
      id: "select-arrival",
      title: "Find an arrival",
      select: canLand,
      describe(context) {
        const flight = findFlight(context, canLand);
        return flightGuide(flight
          ? `Select ${flight.callsign} in Traffic or on the radar. New arrivals fly straight until you give them instructions.`
          : "First arrivals can appear after 30–60 simulated seconds. Weather or a closed runway can delay traffic. Work other flights while you wait, then select an inbound aircraft.", flight);
      }
    },
    {
      id: "land",
      title: "Clear an aircraft to land",
      accept: (command, flight) => isArrival(flight) && (command === "land" || command === "direct-land"),
      describe(context) {
        const flight = findFlight(context, canLand);
        if (!flight) return flightGuide("Wait for an inbound aircraft to approach, then select it.");
        if (flight !== context.selectedFlight) return flightGuide(`Select ${flight.callsign} to assign its approach and clear it to land.`, flight);
        if (flight.approachMode === "holding") return flightGuide("Choose Direct, Base or Downwind to leave the holding pattern. Check runway separation before you clear the aircraft to land.", flight, "#approach-choices");
        return flightGuide(`Check that the runway is clear. Choose Clear to land for ${flight.runway ? `runway ${flight.runway}` : "the assigned runway"}, or click a highlighted arrival runway. The pilot may go around if wind, visibility or another hazard prevents landing.`, flight, commandTarget("land"));
      }
    },
    {
      id: "taxi-in",
      title: "Taxi the arrival to stand",
      accept: (command, flight) => command === "taxi-in" && isArrival(flight),
      describe(context) {
        const { selectedFlight } = context;
        const flight = findFlight(context, flight => isArrival(flight) && flight.status === "runway-exit");
        if (flight && flight === selectedFlight) return flightGuide("Once the aircraft has exited the runway, choose Taxi to stand to complete the arrival.", flight, commandTarget("taxi-in"));
        if (flight) return flightGuide(`Select ${flight.callsign} at the runway exit and choose Taxi to stand.`, flight);
        if (canLand(selectedFlight)) {
          const detail = selectedFlight.missedApproachReason
            ? "The pilot went around. Check the report and clear the arrival again once the runway and conditions are suitable."
            : "Clear an arrival to land. After it exits the runway, you can send it to a stand.";
          return flightGuide(detail, selectedFlight, commandTarget("land"));
        }
        return flightGuide("Wait for a cleared arrival to land and taxi off the runway. Its status will change to Runway exit.", isArrival(selectedFlight) ? selectedFlight : null);
      }
    },
    {
      id: "finances",
      title: "Review your finances",
      describe({ dialog, airportTab }) {
        if (airportTab === "airport-finances-tab") {
          return {
            detail: "You earn fees for takeoffs and landings. Incursions and missed commercial ground deadlines cost money. Check the ledger for actual transactions and the operating forecast for regular income and wages.",
            target: ".finance-stats",
            fallbackTarget: "#finance-forecast-title",
            nextLabel: "Next lesson"
          };
        }
        if (dialog === "airport-management-dialog") return { detail: "Choose the Finances tab to see your balance and recent transactions.", target: "#airport-finances-tab" };
        return { detail: "Choose Airport in the footer to see how each movement affects your balance. The simulation pauses while you review it.", target: "#airport-tool" };
      }
    },
    {
      id: "contracts",
      title: "Review airline contracts",
      describe({ dialog, airportTab }) {
        if (airportTab === "airport-contracts-tab") {
          return {
            detail: "Airlines pay recurring rent for gate leases at commercial airports. Check expiry dates for renewals and use Browse bids to compare new deals. Negotiate rent and review fees, expected income and reputation impact before signing.",
            target: "#airport-contracts-title",
            fallbackTarget: "#airport-bids-button",
            nextLabel: "Next lesson"
          };
        }
        if (dialog === "airport-management-dialog") return { detail: "Choose Airline contracts to review gate leases and bids.", target: "#airport-contracts-tab" };
        return { detail: "Open Airport in the footer, then choose Airline contracts.", target: "#airport-tool" };
      }
    },
    {
      id: "maintenance",
      title: "Check runway maintenance",
      describe({ dialog, operationsOpen }) {
        if (dialog) return { detail: "Close this dialog, then open Operations in the footer.", target: closeTarget(dialog) };
        if (operationsOpen) {
          return {
            detail: "Traffic and time wear down runways. Worn pavement can cause missed approaches and a closed runway stops movements. Repair restores condition for a fee. Maintenance crews slow wear and earn recurring wages.",
            target: "#airport-runways-title",
            fallbackTarget: "#airport-runways",
            nextLabel: "Next lesson"
          };
        }
        return { detail: "Open Operations in the footer to check runway condition and repair costs.", target: "#operations-summary" };
      }
    },
    {
      id: "settings",
      title: "Adjust your settings",
      describe({ dialog }) {
        if (dialog === "airport-management-dialog") {
          return { detail: "Close this panel, then open Settings in the top bar.", target: closeTarget(dialog) };
        }
        if (dialog === "tower-settings") {
          return {
            detail: "Simulation rate changes how fast time moves. Open Advanced gameplay to adjust traffic difficulty, schedule priority, incidents and collisions. Weather settings control wind and visibility.",
            target: "#speed-buttons",
            fallbackTarget: "#advanced-gameplay",
            nextLabel: "Finish tutorial"
          };
        }
        if (dialog === "advanced-gameplay-dialog") {
          return {
            detail: "Prioritise to schedule puts flights with the earliest deadlines first, after emergencies. Watch arrival stand slots and commercial departure times to avoid late fees.",
            target: "#schedule-priority",
            nextLabel: "Finish tutorial"
          };
        }
        if (dialog === "weather-dialog") {
          return {
            detail: "Choose a weather preset or set the wind and visibility yourself. Check the active runways when the wind changes. You can close this panel to keep the current weather.",
            target: ".weather-preset-grid",
            fallbackTarget: closeTarget(dialog),
            nextLabel: "Finish tutorial"
          };
        }
        return { detail: "Open Settings from the top bar. The simulation pauses while Settings is open. The Pause button gives you a break at any time.", target: "#settings-toggle" };
      }
    }
  ];

  class AirstryTutorial {
    static version = 1;
    #index = 0;

    get index() { return this.#index; }
    get count() { return lessons.length; }

    next() {
      if (this.#index < this.count) this.#index++;
    }

    select(flight) {
      if (lessons[this.#index]?.select?.(flight)) this.next();
    }

    record(command, flight, details) {
      // A command can complete both lessons when a flight was already selected.
      const following = lessons[this.#index + 1];
      if (lessons[this.#index]?.select && following?.accept?.(command, flight, details)) this.next();
      if (lessons[this.#index]?.accept?.(command, flight, details)) this.next();
    }

    update(context = {}) {
      const lesson = lessons[this.#index];
      if (!lesson) return null;
      const step = { id: lesson.id, title: lesson.title, ...lesson.describe(context) };
      const hold = context.selectedFlight?.runwayHold;
      if (hold?.waiting && !context.dialog) {
        step.title = `Cross runway ${hold.runway}`;
        step.detail = `Check for arriving and departing traffic. When it’s clear, choose Cross ${hold.runway} to continue the taxi route. A takeoff clearance does not authorise a crossing.`;
        step.target = commandTarget("cross-runway");
        step.fallbackTarget = traffic;
      }
      if (lesson.id === "land" || lesson.id === "taxi-in") {
        if (context.divertOnly) {
          step.title = "Divert the arrival";
          step.detail = "Weather prevents this aircraft from landing. Choose Divert, then hand it off. The weather waiver protects your balance and reputation.";
          step.target = commandTarget("divert");
        } else if (context.selectedFlight?.status === "diverting") {
          step.title = "Hand off the diversion";
          step.detail = "Choose Hand off diversion, then select another arrival to continue the lesson.";
          step.target = commandTarget("handoff");
        }
      }
      if (context.paused && !context.dialog && step.fallbackTarget === traffic) {
        step.detail += " Use Pause to resume the simulation when you’re ready.";
      }
      return step;
    }
  }

  window.AirstryTutorial = AirstryTutorial;
})();
