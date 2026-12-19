(function (root) {
  "use strict";

  const STARTING_BALANCE = 25000;
  const PAYMENT_INTERVAL = 120;
  const CONTRACT_TERM = 1080;
  const CONSTRUCTION_REPUTATION_PENALTY = 30;
  const LEASE_CANCELLATION_REPUTATION = 25;
  const RENEWAL_FEE = 900;
  const MANAGER_HIRE_FEE = 3000;
  const MANAGER_WAGE = 425;
  const MANAGER_NEGOTIATION_INTERVAL = [90, 180];
  const MANAGER_RENEWAL_WINDOW = 360;
  const MANAGER_HISTORY_LIMIT = 8;
  const NEGOTIATION_COOLDOWNS = { cancelled: 300, withdrawn: 90, "airline-walked": 150 };
  const MARKETING_COOLDOWN = 300;
  const MARKETING_BUDGET = { min: 1000, max: 150000, step: 1000 };
  const MARKETING_SENTIMENT = { negative: -1, mixed: 0, positive: 1 };
  const POOR_CONDITION = 55;
  const CLOSED_CONDITION = 25;
  const RUNWAY_CLOSURE_WARNING = CLOSED_CONDITION + 10;
  const SHOP_INCOME = 740;
  const STAFF_WAGE = 340;
  const DELAY_FEE = 425;
  const INCURSION_FEE = 1800;
  const DEPARTURE_CANCELLATION_PENALTY = Object.freeze({ fee: 1500, reputation: 6 });
  const DIVERSION_PENALTY = Object.freeze({ fee: 3500, reputation: 12 });
  const UNHANDLED_ARRIVAL_RELATIONSHIP_PENALTY = 10;
  const RESTRICTED_AIRSPACE_PENALTY = Object.freeze({ fee: 5000, reputation: 18 });
  const EMERGENCY_RESPONSE_FEE = 2000;
  const RUNWAY_CLEANUP_FEE = 1250;
  const STARTING_AIRPORT_REPUTATION = 65;
  const BID_MINIMUM = 50;
  const BID_MAXIMUM = 100;
  const TRANSACTION_LIMIT = 240;
  const INCOME_BUCKET_LIMIT = 24;
  const RELATIONSHIP_HISTORY_LIMIT = 40;
  const PASSENGER_REVIEW_LIMIT = 12;
  const PASSENGER_REVIEW_FIRST_INTERVAL = [180, 360];
  const PASSENGER_REVIEW_INTERVAL = [240, 480];
  const PASSENGER_FIRST_NAMES = ["Amara", "Anika", "Clara", "Elias", "Hana", "Imani", "Jonas", "Leila", "Maya", "Mei", "Nadia", "Noah", "Ravi", "Sofia", "Theo", "Yusuf"];
  const PASSENGER_LAST_NAMES = ["Almeida", "Bennett", "Chen", "Cruz", "Das", "Diallo", "Haddad", "Ito", "Kaur", "Kim", "Mendes", "Nguyen", "Okafor", "Patel", "Reed", "Sato"];
  const PASSENGER_PROFESSIONS = ["Architect", "Baker", "Designer", "Electrician", "Engineer", "Florist", "Librarian", "Mechanic", "Nurse", "Photographer", "Teacher", "Translator"];
  const PASSENGER_FALLBACK_DESTINATIONS = ["Harbor Point", "Lakeside", "Ridgehaven", "Westhaven"];
  const STARTER_PASSENGER_CAPACITY = 500;
  const MAX_CAPACITY_RELATIONSHIP_BONUS = 25;
  const DELAY_RELATIONSHIP_REASONS = {
    "arrival delay": "Scheduled stand time missed",
    "ground delay": "Departure ground deadline missed",
    "handoff delay": "Departure handoff overdue"
  };
  const RANKS = [
    { name: "Tower trainee", target: 0 },
    { name: "Tower controller", target: 10 },
    { name: "Senior controller", target: 30 },
    { name: "Tower supervisor", target: 75 }
  ];
  const TAKEOFF_MILESTONES = [25, 100, 500];
  const EARNINGS_MILESTONES = [50000, 250000, 1000000];
  const LEASE_HISTORY_STATUSES = new Set(["active", "expired", "cancelled"]);
  const MOVEMENT_FEES = {
    commercial: { landing: 360, takeoff: 180 },
    ga: { landing: 120, takeoff: 80 }
  };
  const HOME_AIRLINES = [
    { region: "EGKK", prefixes: ["EZY", "BAW"] },
    { region: "EGSS", prefixes: ["RYR", "EZY"] },
    { region: "EGGW", prefixes: ["EZY", "WZZ"] },
    { region: "EG", prefixes: ["BAW", "DLH"] },
    { region: "ED", prefixes: ["DLH", "BAW"] },
    { region: "EI", prefixes: ["EIN", "RYR"] },
    { region: "EH", prefixes: ["KLM", "BAW"] },
    { region: "LF", prefixes: ["AFR", "EZY"] },
    { region: "LE", prefixes: ["IBE", "RYR"] },
    { region: "LS", prefixes: ["SWR", "EZY"] },
    { region: "LH", prefixes: ["WZZ", "RYR"] },
    { region: "RJ", prefixes: ["JAL", "UAL"] },
    { region: "OM", prefixes: ["UAE", "BAW"] },
    { region: "Y", prefixes: ["QFA", "RXA"] },
    { region: "C", prefixes: ["ACA", "UAL"] }
  ];
  // Game balance values for the contract market, independent of the airport's relationship with the airline.
  const AIRLINE_STANDINGS = {
    UAL: 64, DAL: 88, AAL: 62, ASA: 80, SKW: 57, SWA: 61, JBU: 71,
    ACA: 79, BAW: 87, DLH: 86, UAE: 90, QFA: 83, JAL: 89, RXA: 56,
    EZY: 70, RYR: 64, AFR: 84, KLM: 86, IBE: 78, SWR: 86, WZZ: 64, EIN: 79
  };

  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const number = (value, fallback = 0) => Number.isFinite(value) ? value : fallback;
  const nonnegative = (value, fallback = 0) => Math.max(0, number(value, fallback));
  const count = (value, fallback = 0) => Math.floor(nonnegative(value, fallback));
  const record = value => value && typeof value === "object" && !Array.isArray(value) ? value : {};
  const normalizeName = name => typeof name === "string" ? name.trim().slice(0, 32) || "Controller" : "Controller";
  const normalizeAirportCode = code => typeof code === "string" ? code.trim().toUpperCase() : "";
  const failure = message => ({ ok: false, message });
  const success = message => ({ ok: true, message });
  const conditionStatus = condition => condition <= CLOSED_CONDITION ? "closed" : condition <= POOR_CONDITION ? "poor" : "good";
  const runwayInMaintenance = (runway, maintenance) => Boolean(maintenance?.[runway.ends[0]]?.closed);
  const RUNWAY_ROLES = ["arrival", "departure"];
  const selectedEnds = selection => Array.isArray(selection) ? selection : [selection];
  const selectedRunwayRoles = activeRunways => RUNWAY_ROLES.filter(role => activeRunways?.[role] !== undefined)
    .map(role => selectedEnds(activeRunways[role]));
  const activeContractCount = airport => {
    let count = 0;
    for (const airline of airportIndex(airport).airlines) if (airline.contract) count++;
    return count;
  };
  const commercialStandCount = airport => airport.gates?.filter(gate => gate.kind === "commercial").length ?? 0;
  const leaseCapacityFor = (airlines, stands) => airlines.length ? Math.min(airlines.length, clamp(stands, 2, 6)) : 0;
  const operatingRates = airport => ({
    paymentInterval: PAYMENT_INTERVAL,
    gateRent: airportIndex(airport).airlines.reduce((sum, { contract }) => sum + (contract?.rent ?? 0), 0),
    shopIncome: airport.shops * SHOP_INCOME,
    staffWage: airport.staff * STAFF_WAGE,
    managerWage: airport.leaseCapacity && airport.contractManager?.hired ? MANAGER_WAGE : 0
  });
  const shopPrice = airport => 6000 + airport.shops * 1600;
  const staffPrice = airport => 3250 + airport.staff * 950;
  const cancellationFee = contract => Math.round((contract?.rent || 0) * 1.5);
  const validOffer = percent => Number.isInteger(percent) && percent >= BID_MINIMUM && percent <= BID_MAXIMUM;
  const rentFor = (baseRent, percent) => Math.round(baseRent * percent / 100);
  const gateRentDue = (contract, hasAccessNow = false) => contract.hadRunwayAccess || hasAccessNow
    ? contract.rent : rentFor(contract.rent, 50);
  const airlineAt = (airport, key) => airport && Object.hasOwn(airport.airlines, key) ? airport.airlines[key] : null;
  const baseRelationship = airline => airline.baseReputation ?? airline.reputation;
  const latestOffer = airline => airline.negotiation?.history.at(-1);
  const carrierStanding = prefix => Object.hasOwn(AIRLINE_STANDINGS, prefix) ? AIRLINE_STANDINGS[prefix] : 72;

  // Opening or rebuilding an airport replaces its records. Keep live references
  // to their mutable conditions and contracts, outside the saved profile.
  const airportIndexes = new WeakMap();
  function airportIndex(airport) {
    let index = airportIndexes.get(airport);
    if (!index) {
      const byEnd = new Map();
      for (const runway of Object.values(airport.runways ?? {})) {
        for (const end of runway.ends) {
          if (!byEnd.has(end)) byEnd.set(end, runway);
        }
      }
      index = { byEnd, airlines: Object.values(airport.airlines ?? {}) };
      airportIndexes.set(airport, index);
    }
    return index;
  }

  function validMarketingBudget(budget) {
    const { min, max, step } = MARKETING_BUDGET;
    return Number.isSafeInteger(budget) && budget >= min && budget <= max && (budget - min) % step === 0;
  }

  function savedMarketingCampaign(value, elapsed) {
    const { time, budget, local, publicResponse, airportChange, airlineChange, affectedAirlines } = record(value);
    if (!Number.isFinite(time) || time < 0 || time > elapsed
      || !Object.hasOwn(MARKETING_SENTIMENT, local) || !Object.hasOwn(MARKETING_SENTIMENT, publicResponse)) return null;
    return { time, budget: validMarketingBudget(budget) ? budget : 0, local, publicResponse,
      airportChange: clamp(number(airportChange), -6, 6),
      airlineChange: clamp(number(airlineChange), -4, 4), affectedAirlines: count(affectedAirlines) };
  }

  function savedContractReports(entries, elapsed) {
    if (!Array.isArray(entries)) return [];
    return entries.filter(entry => Number.isFinite(entry?.time) && entry.time >= 0 && entry.time <= elapsed
      && typeof entry.airline === "string" && entry.airline.trim()
      && ["signed", "renewed", "declined"].includes(entry.outcome))
      .slice(-MANAGER_HISTORY_LIMIT)
      .map(({ time, airline, outcome, rent, previousRent, fee, effectiveAt }) => ({
        time, airline: airline.trim().slice(0, 80), outcome,
        ...(outcome === "declined" ? {} : { rent: count(rent), previousRent: count(previousRent),
          fee: count(fee), effectiveAt: Math.max(time, number(effectiveAt, time)) })
      }));
  }

  function marketingCooldown(airport) {
    return airport.marketingCampaign ? Math.max(0, airport.marketingCampaign.time + MARKETING_COOLDOWN - airport.elapsed) : 0;
  }

  function savedCarrierCodes(values) {
    return Array.isArray(values) ? [...new Set(values.filter(code => typeof code === "string" && code))] : [];
  }

  function recordCareerAirport(career, icao, airport) {
    if (!airport) return;
    career.bestReputation = Math.max(career.bestReputation, clamp(count(airport.reputation), 0, 100));
    const airlines = Object.entries(record(airport.airlines));
    if (!airlines.length) return;

    const signed = new Set(career.contractMarkets[icao]?.signed);
    const offered = airlines.map(([code, airline]) => {
      if (airline?.contract || LEASE_HISTORY_STATUSES.has(airline?.status)) signed.add(code);
      return code;
    });
    career.contractMarkets[icao] = { offered, signed: [...signed] };
    if (offered.every(code => signed.has(code))) career.allAirlineContracts = true;
  }

  function achievementProgress({ departures, career }) {
    let bestMarket;
    for (const [airport, { offered, signed }] of Object.entries(career.contractMarkets)) {
      const target = offered.length;
      const current = offered.filter(code => signed.includes(code)).length;
      if (!bestMarket || current / target > bestMarket.current / bestMarket.target) {
        bestMarket = { airport, current, target };
      }
    }
    return { departures, earnings: career.earnings, bestReputation: career.bestReputation,
      allAirlineContracts: career.allAirlineContracts, bestMarket };
  }

  function savedAchievementProgress(value) {
    const progress = record(value);
    const market = record(progress.bestMarket);
    const airport = normalizeAirportCode(market.airport);
    const target = count(market.target);
    return {
      departures: count(progress.departures),
      earnings: count(progress.earnings),
      bestReputation: clamp(count(progress.bestReputation), 0, 100),
      allAirlineContracts: progress.allAirlineContracts === true,
      bestMarket: airport && target ? { airport, target, current: clamp(count(market.current), 0, target) } : undefined
    };
  }

  function leaseReputationImpact(airport, airline) {
    const standingImpact = clamp(Math.round((carrierStanding(airline.prefix) - 72) / 5), -3, 3);
    return clamp(airport.reputation + standingImpact, 0, 100) - airport.reputation;
  }

  function startCooldown(airport, airline, reason) {
    airline.cooldownUntil = airport.elapsed + NEGOTIATION_COOLDOWNS[reason];
    airline.cooldownReason = reason;
  }

  function leaseQuote(airline, percent, kind) {
    const negotiation = airline.negotiation;
    const activeTalk = negotiation?.kind === kind && latestOffer(airline)?.status !== "walked";
    const baseRent = activeTalk ? negotiation.baseRent : airline.baseRent;
    const rent = rentFor(baseRent, percent);
    const fee = kind === "renew" ? RENEWAL_FEE : airline.signingFee;
    const gross = rent * Math.floor(CONTRACT_TERM / PAYMENT_INTERVAL);
    return { rent, fee, gross, net: gross - fee };
  }

  function marketTerms(airport, airline) {
    const trust = airport.reputation * 0.65 + airline.reputation * 0.35;
    const maxOfferPercent = clamp(Math.floor(48 + trust * 0.52), BID_MINIMUM, BID_MAXIMUM);
    const initialOfferPercent = Math.max(BID_MINIMUM, maxOfferPercent - Math.round(16 - trust * 0.075));
    const maxRounds = Math.min(5, 2 + Math.floor(airport.reputation / 25));
    return {
      initialOfferPercent, maxOfferPercent, maxRounds,
      responseDelay: Math.round(900 + (100 - airport.reputation) * 8)
    };
  }

  function negotiationOffer(negotiation, playerPercent, round) {
    const { initialOfferPercent, maxOfferPercent, maxRounds } = negotiation;
    const concession = Math.round((maxOfferPercent - initialOfferPercent) * (round - 1) / (maxRounds - 1));
    const airlinePercent = Math.min(playerPercent, initialOfferPercent + concession);
    const status = airlinePercent === playerPercent ? "agreement" : round === maxRounds ? "final" : "counter";
    return { round, playerPercent, airlinePercent, status };
  }

  function walkAwayRisk(airport, negotiation, offer) {
    if (offer.status === "agreement") return 0;

    let stalledRounds = 0;
    let ask = offer.playerPercent;
    for (let index = negotiation.history.length - 1; index >= 0; index--) {
      const previous = negotiation.history[index];
      const concession = Math.min(3, previous.playerPercent - previous.airlinePercent);
      if (previous.playerPercent - ask >= concession) break;
      stalledRounds++;
      ask = previous.playerPercent;
    }
    const baseRisk = (offer.round - 1) * (0.55 - airport.reputation * 0.004) * 0.36;
    const gap = offer.playerPercent - offer.airlinePercent;
    const pressure = stalledRounds * (0.12 + gap * 0.006) * (1 - airport.reputation / 400);
    return Math.min(0.95, baseRisk + pressure);
  }

  function walkedOffer(offer) {
    return { ...offer, airlinePercent: null, status: "walked" };
  }

  function savedNegotiation(value, baseRent) {
    const negotiation = record(value);
    const { kind, initialOfferPercent, maxOfferPercent, maxRounds, responseDelay, history } = negotiation;
    if ((kind !== "bid" && kind !== "renew") || !validOffer(initialOfferPercent) || !validOffer(maxOfferPercent)
      || initialOfferPercent > maxOfferPercent || !Number.isInteger(maxRounds) || maxRounds < 2 || maxRounds > 5
      || !Array.isArray(history) || !history.length || history.length > maxRounds) return null;

    const terms = { kind, initialOfferPercent, maxOfferPercent, maxRounds, baseRent: count(negotiation.baseRent) || baseRent,
      responseDelay: clamp(number(responseDelay, 1200), 900, 1700) };
    const offers = [];
    for (const entry of history) {
      if (!validOffer(entry?.playerPercent)) return null;
      const offer = negotiationOffer(terms, entry.playerPercent, offers.length + 1);
      if (entry.status === "walked" && offer.round > 1 && offer.status !== "agreement") {
        offers.push(walkedOffer(offer));
        break;
      }
      offers.push(offer);
      if (offer.status !== "counter") break;
    }
    return { ...terms, history: offers };
  }

  function negotiationSnapshot(airport, airline) {
    const negotiation = airline.negotiation;
    if (!negotiation) return null;
    const { kind, maxRounds, baseRent, responseDelay, history } = negotiation;
    const offer = history.at(-1);
    const quote = offer.status === "walked" ? {} : leaseQuote(airline, offer.airlinePercent, kind);
    return { kind, maxRounds, baseRent, responseDelay, ...offer, ...quote,
      nextWalkRisk: offer.status === "counter"
        ? walkAwayRisk(airport, negotiation, negotiationOffer(negotiation, offer.playerPercent, offer.round + 1)) : 0,
      history: history.map(entry => ({ ...entry })) };
  }

  function leaseProblem(airport, airline, kind, balance) {
    if (airline.cooldownUntil > airport.elapsed) {
      return airline.cooldownReason === "cancelled" ? "This airline is still reviewing its cancelled contract."
        : "Negotiations with this airline are on cooldown.";
    }
    if (kind === "bid") {
      if (airline.contract) return "This airline already has a contract.";
    } else {
      if (airline.status !== "active" && airline.status !== "expired") return "Contract cannot be renewed.";
      if (airline.contract?.renewal) return "This airline already has a signed renewal.";
      if (airline.reputation < 36) return `${airline.name} requires at least 36 reputation to renew.`;
    }
    const activeContracts = activeContractCount(airport);
    if (!airline.contract && activeContracts >= airport.leaseCapacity) return "All airline lease slots are occupied.";
    const fee = kind === "renew" ? RENEWAL_FEE : airline.signingFee;
    if (activeContracts && balance < fee) return "Insufficient balance for the lease fee.";
    return "";
  }

  function maintenancePrice(airport, runway, targetCondition = 100) {
    const perPoint = airport.leaseCapacity ? 48 : 22;
    const work = (airport.leaseCapacity ? 1250 : 600) + (targetCondition - runway.condition) * perPoint;
    return Math.ceil(work * (1 - 0.08 * airport.staff));
  }

  function savedContract(value, elapsed) {
    const contract = record(value);
    const rent = count(contract.rent);
    if (!Number.isFinite(contract.expiresAt) || contract.expiresAt <= elapsed || !rent) return null;
    const renewal = record(contract.renewal);
    const renewalRent = count(renewal.rent);
    const nextRentAt = Math.max(elapsed, nonnegative(contract.nextRentAt, elapsed + PAYMENT_INTERVAL));
    return {
      rent,
      expiresAt: contract.expiresAt,
      nextRentAt,
      // Older saves have no access history. Give any part-completed cycle the full rate.
      hadRunwayAccess: contract.hadRunwayAccess === true
        || (contract.hadRunwayAccess === undefined && nextRentAt < elapsed + PAYMENT_INTERVAL),
      renewal: renewalRent && Number.isFinite(renewal.expiresAt) && renewal.expiresAt > contract.expiresAt
        ? { rent: renewalRent, expiresAt: renewal.expiresAt }
        : null
    };
  }

  function newContract(rent, elapsed, term = CONTRACT_TERM) {
    return { rent, expiresAt: elapsed + term, nextRentAt: elapsed + PAYMENT_INTERVAL, hadRunwayAccess: false, renewal: null };
  }

  function contractSnapshot(contract, elapsed) {
    const { rent, expiresAt, nextRentAt, renewal } = contract;
    const remainingPayments = Math.max(0, Math.floor((expiresAt - nextRentAt) / PAYMENT_INTERVAL) + 1);
    return {
      rent, expiresAt,
      remaining: Math.max(0, expiresAt - elapsed),
      nextPaymentIn: Math.max(0, nextRentAt - elapsed),
      remainingRevenue: remainingPayments * rent,
      renewal: renewal ? {
        rent: renewal.rent,
        startsAt: expiresAt,
        expiresAt: renewal.expiresAt,
        remainingRevenue: Math.floor((renewal.expiresAt - expiresAt) / PAYMENT_INTERVAL) * renewal.rent
      } : null
    };
  }

  function savedRelationshipHistory(entries, elapsed) {
    if (!Array.isArray(entries)) return [];
    return entries.filter(entry => Number.isFinite(entry?.time) && entry.time >= 0 && entry.time <= elapsed
      && Number.isInteger(entry.before) && entry.before >= 0 && entry.before <= 100
      && Number.isInteger(entry.after) && entry.after >= 0 && entry.after <= 100 && entry.before !== entry.after
      && typeof entry.reason === "string" && entry.reason.trim()).slice(-RELATIONSHIP_HISTORY_LIMIT)
      .map(({ time, before, after, reason }) => ({ time, before, after, reason: reason.trim().slice(0, 160) }));
  }

  const passengerFeedback = {
    straightforward: { stars: 3, text: "It was a straightforward trip through the terminal." },
    boarding: { stars: 4, text: "I had no trouble finding my gate and boarding was straightforward." },
    family: { stars: 5, text: "I had a great time travelling with my family. We would fly from here again." },
    shopOpen: { stars: 4, text: "The terminal shops made the wait before boarding much nicer." },
    noShop: { topic: "shops", stars: 2, text: "It would be good to have a shop for snacks or something to read before boarding." },
    noCrew: { topic: "crews", stars: 1, text: "The toilets were dirty. I wish the terminal got a bit more attention." },
    parking: { stars: 5, text: "Finding parking and getting to the terminal was easy." },
    noParking: { topic: "parking", stars: 2, text: "Some parking near the terminal would make the airport easier to get to." },
    wornRunway: { topic: "maintenance", stars: 2, text: "The runway was bumpy. A smoother surface would make a difference." },
    closedRunway: { topic: "runways", stars: 0, text: "The runway closure held up our trip and I missed my connection." },
    lateFlight: { topic: "traffic", stars: 1, text: "We waited far too long on the ground. I wish the turnaround had been quicker." }
  };
  const actionableFeedback = Object.values(passengerFeedback).filter(item => item.topic);

  function savedPassengerReviews(entries, elapsed) {
    if (!Array.isArray(entries)) return [];
    return entries.filter(entry => Number.isFinite(entry?.time) && entry.time >= 0 && entry.time <= elapsed
      && Number.isInteger(entry.age) && entry.age >= 18 && entry.age <= 90
      && Number.isInteger(entry.stars) && entry.stars >= 0 && entry.stars <= 5
      && [entry.name, entry.profession, entry.destination, entry.text].every(value => typeof value === "string" && value.trim()))
      .slice(-PASSENGER_REVIEW_LIMIT)
      .map(({ time, name, age, profession, destination, stars, text, topic }) => ({
        time, name: name.trim().slice(0, 64), age, profession: profession.trim().slice(0, 48),
        destination: destination.trim().slice(0, 100), stars, text: text.trim().slice(0, 220),
        topic: actionableFeedback.some(item => item.topic === topic) ? topic
          : actionableFeedback.find(item => item.text === text.trim())?.topic
      }));
  }

  const pickReviewItem = items => items[Math.floor(Math.random() * items.length)];

  function nextPassengerReview(elapsed, [minimum, maximum]) {
    return elapsed + minimum + Math.random() * (maximum - minimum);
  }

  function makePassengerReview(airport, profile, runwayRoles, operational) {
    const feedback = [passengerFeedback.straightforward, passengerFeedback.boarding, passengerFeedback.family,
      airport.shops ? passengerFeedback.shopOpen : passengerFeedback.noShop];
    if (!airport.staff) feedback.push(passengerFeedback.noCrew);
    if (airport.capacity) feedback.push(airport.capacity.parkingSpaces ? passengerFeedback.parking : passengerFeedback.noParking);
    if (runwayRoles.some(runways => runways.length && runways.every(runway => runway.condition <= POOR_CONDITION))) {
      feedback.push(passengerFeedback.wornRunway);
    }
    if (runwayRoles.length && !operational) {
      feedback.push(passengerFeedback.closedRunway);
    }
    const recentDelay = profile.transactions.findLast(entry => entry.kind === "delay" && entry.airport === airport.icao
      && entry.time > profile.elapsed - PASSENGER_REVIEW_FIRST_INTERVAL[1]);
    if (recentDelay) feedback.push(passengerFeedback.lateFlight);

    const recentComments = new Set(airport.passengerReviews.slice(-3).map(review => review.text));
    const different = feedback.filter(({ text }) => !recentComments.has(text));
    const { stars, text, topic } = pickReviewItem(different.length ? different : feedback);
    const age = 18 + Math.floor(Math.random() * 63);
    const jobs = age < 26 ? [...PASSENGER_PROFESSIONS, "Student", "Apprentice"]
      : age >= 65 ? [...PASSENGER_PROFESSIONS, "Retired"] : PASSENGER_PROFESSIONS;
    const destinations = (root.AirstryAirports?.featured ?? []).filter(target => target.icao !== airport.icao && target.city);
    const target = pickReviewItem(destinations);
    return {
      time: airport.elapsed, stars, text, topic, age,
      name: `${pickReviewItem(PASSENGER_FIRST_NAMES)} ${pickReviewItem(PASSENGER_LAST_NAMES)}`,
      profession: pickReviewItem(jobs),
      destination: target ? `${target.city} (${target.iata || target.icao})` : pickReviewItem(PASSENGER_FALLBACK_DESTINATIONS)
    };
  }

  function passengerCapacity(airport) {
    if (!airport.custom) return null;
    const { terminals, parkingSpaces, passengersPerHour } = record(airport.capacity);
    const capacity = count(passengersPerHour);
    const extra = Math.max(0, capacity - STARTER_PASSENGER_CAPACITY);
    return {
      terminals: count(terminals), parkingSpaces: count(parkingSpaces), passengersPerHour: capacity,
      relationshipBonus: Math.min(MAX_CAPACITY_RELATIONSHIP_BONUS, Math.round(extra / 80)),
      rentPremiumPercent: Math.min(75, Math.round(extra / 40))
    };
  }

  function constructionContractImpacts(previous, airlines, capacity, commercialStands) {
    const elapsed = nonnegative(previous.elapsed);
    const eligible = new Map(airlines.map(airline => [airline.prefix, airline]));
    const leaseCapacity = leaseCapacityFor(airlines, commercialStands);
    const leases = Object.values(record(previous.airlines)).filter(airline => airline?.contract?.expiresAt > elapsed)
      .sort((a, b) => b.reputation - a.reputation || b.contract.rent - a.contract.rent || a.prefix.localeCompare(b.prefix));
    const slots = new Set(leases.filter(airline => eligible.has(airline.prefix)).slice(0, leaseCapacity).map(airline => airline.prefix));
    return leases.flatMap(airline => {
      const { prefix, name, reputation: before, contract } = airline;
      const carrier = eligible.get(prefix);
      const reasons = [];
      if (!carrier) reasons.push("No runway suitable for this airline");
      else if (!slots.has(prefix)) reasons.push("No commercial lease slot remains");
      else if (airline.aircraftTypes?.some(type => !carrier.types.includes(type))) reasons.push("Fewer aircraft can use the new layout");
      if (commercialStands < (previous.commercialStands ?? previous.leaseCapacity)) reasons.push("Fewer commercial stands");
      if (capacity.passengersPerHour < (previous.capacity?.passengersPerHour ?? 0)) reasons.push("Lower passenger capacity");
      if (!reasons.length) return [];

      const bonus = capacity.relationshipBonus;
      const after = Math.max(0, Math.min(before, baseRelationship(airline) + bonus) - CONSTRUCTION_REPUTATION_PENALTY);
      const base = after - bonus;
      const ended = !slots.has(prefix) || after <= LEASE_CANCELLATION_REPUTATION;
      return [{ prefix, name, before, after, base, reasons, ended,
        rentLost: ended ? contract.rent : 0, fee: ended ? cancellationFee(contract) : 0 }];
    });
  }

  function setAirlineReputation(airport, airline, base, reason) {
    base = clamp(base, airport.capacity ? -MAX_CAPACITY_RELATIONSHIP_BONUS : 0, 100);
    if (airport.capacity) airline.baseReputation = base;
    const reputation = clamp(base + (airport.capacity?.relationshipBonus ?? 0), 0, 100);
    const before = airline.reputation;
    if (before === reputation) return;
    airline.reputation = reputation;
    const history = airline.relationshipHistory ??= [];
    history.push({ time: airport.elapsed, before, after: reputation, reason });
    if (history.length > RELATIONSHIP_HISTORY_LIMIT) history.shift();
  }

  function createAirline(airline, saved, elapsed, capacity) {
    const previous = record(saved);
    const hasWidebody = airline.types?.some(type => ["B77W", "B789", "A388"].includes(type));
    const standardRent = 2500 + ((airline.types?.length || 1) - 1) * 650 + (hasWidebody ? 800 : 0);
    const baseRent = rentFor(standardRent, 100 + (capacity?.rentPremiumPercent ?? 0));
    const reputation = clamp(count(previous.reputation, 66), 0, 100);
    const contract = savedContract(previous.contract, elapsed);
    const cooldownUntil = previous.cooldownUntil > elapsed ? nonnegative(previous.cooldownUntil) : 0;
    const cooldownReason = cooldownUntil ? (Object.hasOwn(NEGOTIATION_COOLDOWNS, previous.cooldownReason)
      ? previous.cooldownReason : "cancelled") : null;
    const negotiation = savedNegotiation(previous.negotiation, count(previous.baseRent) || baseRent);
    let status = "available";
    if (contract) status = "active";
    else if (previous.status === "cancelled") status = "cancelled";
    else if (previous.status === "expired" || previous.contract) status = "expired";
    const eligible = negotiation?.kind === "renew"
      ? (status === "active" || status === "expired") && !contract?.renewal : !contract;
    const walked = negotiation?.history.at(-1).status === "walked";
    const resumable = eligible && (walked ? cooldownReason === "airline-walked" : !cooldownUntil);
    return {
      key: airline.prefix,
      prefix: airline.prefix,
      name: airline.name,
      baseRent,
      signingFee: Math.round(standardRent * 0.9),
      reputation,
      ...(capacity ? {
        baseReputation: clamp(number(previous.baseReputation, reputation), -MAX_CAPACITY_RELATIONSHIP_BONUS, 100),
        aircraftTypes: airline.types
      } : {}),
      relationshipHistory: savedRelationshipHistory(previous.relationshipHistory, elapsed),
      status,
      cooldownUntil,
      cooldownReason,
      contract,
      negotiation: resumable ? negotiation : null
    };
  }

  class AirstryProgression {
    static get startingBalance() { return STARTING_BALANCE; }

    static get startingAirportReputation() { return STARTING_AIRPORT_REPUTATION; }

    static get departureCancellationPenalty() { return DEPARTURE_CANCELLATION_PENALTY; }

    static get diversionPenalty() { return DIVERSION_PENALTY; }

    static get restrictedAirspacePenalty() { return RESTRICTED_AIRSPACE_PENALTY; }

    static preserveSavedCheatLock(profile, saved) {
      if (saved?.cheatsUsed !== true) return;
      profile.cheatsUsed = true;
      profile.achievementProgressBeforeCheats = savedAchievementProgress(saved.achievementProgressBeforeCheats);
    }

    constructor(savedProfile, onSave = () => {}, random = Math.random) {
      const saved = record(savedProfile);
      const elapsed = nonnegative(saved.elapsed);
      const transactions = Array.isArray(saved.transactions) ? saved.transactions.filter(entry =>
        Number.isFinite(entry?.time) && Number.isFinite(entry.amount) && Number.isFinite(entry.balance)
      ).slice(-TRANSACTION_LIMIT) : [];
      const airports = Object.fromEntries(Object.entries(record(saved.airports))
        .map(([code, data]) => [normalizeAirportCode(code), data])
        .filter(([code, data]) => code && Object.keys(record(data)).length));
      const latestAirport = transactions.findLast(entry => Object.hasOwn(airports, normalizeAirportCode(entry.airport)));
      const airportCode = normalizeAirportCode(saved.airportCode)
        || normalizeAirportCode(latestAirport?.airport) || Object.keys(airports).at(-1) || "";
      const savedHistory = Array.isArray(saved.managedAirports) ? saved.managedAirports.map(normalizeAirportCode) : [];
      const savedCareer = record(saved.career);
      const career = {
        earnings: Math.max(count(savedCareer.earnings), count(saved.income)),
        bestReputation: clamp(count(savedCareer.bestReputation), 0, 100),
        allAirlineContracts: savedCareer.allAirlineContracts === true,
        contractMarkets: Object.fromEntries(Object.entries(record(savedCareer.contractMarkets)).map(([code, market]) => [
          normalizeAirportCode(code), { offered: savedCarrierCodes(market?.offered), signed: savedCarrierCodes(market?.signed) }
        ]).filter(([code, market]) => code && market.offered.length))
      };
      for (const [code, airport] of Object.entries(airports)) recordCareerAirport(career, code, airport);
      this.profile = {
        name: normalizeName(saved.name),
        airportCode,
        managedAirports: [...new Set([...savedHistory, ...Object.keys(airports), airportCode].filter(Boolean))],
        balance: Math.round(number(saved.balance, STARTING_BALANCE)),
        elapsed,
        income: count(saved.income),
        expenses: count(saved.expenses),
        landings: count(saved.landings),
        departures: count(saved.departures),
        incursions: count(saved.incursions),
        cheatsUsed: saved.cheatsUsed === true,
        achievementProgressBeforeCheats: saved.cheatsUsed === true ? savedAchievementProgress(saved.achievementProgressBeforeCheats) : null,
        transactions,
        incomeHistory: Array.isArray(saved.incomeHistory) ? saved.incomeHistory.filter(entry =>
          Number.isFinite(entry?.time) && entry.amount > 0 && Number.isFinite(entry.amount)
        ).slice(-INCOME_BUCKET_LIMIT) : [],
        airports, career, shift: saved.shift
      };
      this.onSave = onSave;
      this.random = random;
      this.lastSavedAt = elapsed;
    }

    save() {
      const { airportCode, career } = this.profile;
      recordCareerAirport(career, airportCode, this.airportState(airportCode));
      this.lastSavedAt = this.profile.elapsed;
      if (typeof this.onSave === "function") this.onSave(this.profile);
    }

    flush() {
      if (this.profile.elapsed > this.lastSavedAt) this.save();
    }

    setName(name) {
      this.profile.name = normalizeName(name);
      this.save();
    }

    profileProgress() {
      const completed = this.profile.landings + this.profile.departures;
      const nextIndex = RANKS.findIndex(level => completed < level.target);
      const next = RANKS[nextIndex];
      const rank = next ? RANKS[nextIndex - 1] : RANKS.at(-1);
      return { rank: rank.name, nextRank: next?.name ?? null, completed, target: next?.target ?? null };
    }

    profileAchievements() {
      const progress = this.profile.cheatsUsed ? this.profile.achievementProgressBeforeCheats : achievementProgress(this.profile);
      const { departures, earnings, bestReputation, allAirlineContracts, bestMarket } = progress;
      const milestone = (category, current, target) => ({ category, current, target, earned: current >= target });
      return [
        ...TAKEOFF_MILESTONES.map(target => milestone("takeoffs", departures, target)),
        ...EARNINGS_MILESTONES.map(target => milestone("earnings", earnings, target)),
        { category: "contracts", ...bestMarket, earned: allAirlineContracts },
        milestone("reputation", bestReputation, 100)
      ];
    }

    recordCheat(icao, amount = 0) {
      const firstCheat = !this.profile.cheatsUsed;
      if (firstCheat) {
        this.profile.achievementProgressBeforeCheats = achievementProgress(this.profile);
        this.profile.cheatsUsed = true;
      }
      const bonus = count(amount);
      if (bonus) this.post(icao, bonus, "cheat", "Cheat bonus");
      if (firstCheat || bonus) this.save();
    }

    airportState(icao) {
      const code = icao === this.profile.airportCode ? icao : normalizeAirportCode(icao);
      return code === this.profile.airportCode ? this.profile.airports[code] ?? null : null;
    }

    openAirport(airport, airlines = []) {
      const icao = normalizeAirportCode(airport?.icao);
      if (!icao) throw new Error("An airport is required.");
      if (this.profile.airportCode && this.profile.airportCode !== icao) {
        throw new Error("Transfer the profile before opening another airport.");
      }
      const previous = this.airportState(icao);
      const impacts = this.previewConstructionContracts(airport, airlines);
      const data = this.#createAirportState(airport, icao, airlines, previous);
      return this.#assignAirport(data, impacts);
    }

    previewConstructionContracts(airport, airlines) {
      const previous = this.airportState(airport.icao);
      return airport.custom && previous
        ? constructionContractImpacts(previous, airlines, passengerCapacity(airport), commercialStandCount(airport)) : [];
    }

    transferTo(airport, airlines = []) {
      const icao = normalizeAirportCode(airport?.icao);
      if (!this.profile.airportCode || !icao || this.profile.airportCode === icao) {
        throw new Error("A transfer requires a new airport.");
      }
      const data = this.#createAirportState(airport, icao, airlines);
      Object.assign(this.profile, {
        balance: STARTING_BALANCE, elapsed: 0, income: 0, expenses: 0,
        transactions: [], incomeHistory: [], airports: {}, shift: undefined
      });
      return this.#assignAirport(data);
    }

    #createAirportState(airport, icao, airlines, saved) {
      const { name } = airport;
      const capacity = passengerCapacity(airport);
      const elapsed = nonnegative(saved?.elapsed);
      const commercialStands = commercialStandCount(airport);
      const leaseCapacity = leaseCapacityFor(airlines, commercialStands);
      const maxShops = clamp(Math.floor((airport.gates?.length ?? 0) / 4), 1, 5);
      const maxStaff = leaseCapacity ? 3 : 1;
      const runways = Object.fromEntries(airport.runways.filter(runway => runway.ends.length === 2).map(runway => {
        const ends = runway.ends.map(end => end.id);
        const key = [...ends].sort().join("/");
        const layout = airport.custom ? runway.ends.map(({ x, y }) => `${x},${y}`).sort().join("/") : undefined;
        const pieceId = runway.pieceId;
        const previous = pieceId
          ? Object.values(saved?.runways ?? {}).find(runway => runway.pieceId === pieceId) ?? saved?.runways?.[key] : saved?.runways?.[key];
        const sameLayout = !previous?.layout || previous.layout === layout;
        const samePiece = previous?.pieceId ? previous.pieceId === pieceId : sameLayout;
        const condition = clamp(number(samePiece ? previous?.condition : undefined, 100), 0, 100);
        const data = { key, label: ends.join(" / "), ends, condition, ...(layout && { layout, pieceId }) };
        const target = previous?.maintenanceTarget;
        const cost = previous?.maintenanceCost;
        if (samePiece && sameLayout && Number.isInteger(target) && target > condition && target <= 100 && Number.isSafeInteger(cost) && cost > 0) {
          data.maintenanceTarget = target;
          data.maintenanceCost = cost;
        }
        return [key, data];
      }));
      const passengerReviews = savedPassengerReviews(saved?.passengerReviews, elapsed);
      const savedManager = record(saved?.contractManager);
      const hired = savedManager.hired === true;
      const nextAttemptAt = hired && leaseCapacity
        ? Number.isFinite(savedManager.nextAttemptAt)
          ? clamp(savedManager.nextAttemptAt, elapsed, elapsed + MANAGER_NEGOTIATION_INTERVAL[1])
          : this.#nextManagedNegotiation(elapsed)
        : null;
      const previousAirlines = { ...saved?.unavailableAirlines, ...saved?.airlines };
      const data = {
        icao, name, elapsed, leaseCapacity, maxShops, maxStaff, runways, capacity,
        passengerReviews,
        contractManager: { hired, nextAttemptAt, history: savedContractReports(savedManager.history, elapsed) },
        marketingCampaign: savedMarketingCampaign(saved?.marketingCampaign, elapsed),
        nextPassengerReviewAt: Number.isFinite(saved?.nextPassengerReviewAt) && saved.nextPassengerReviewAt >= elapsed
          ? saved.nextPassengerReviewAt
          : nextPassengerReview(elapsed, passengerReviews.length ? PASSENGER_REVIEW_INTERVAL : PASSENGER_REVIEW_FIRST_INTERVAL),
        reputation: clamp(count(saved?.reputation, STARTING_AIRPORT_REPUTATION), 0, 100),
        shops: clamp(count(saved?.shops), 0, maxShops),
        staff: clamp(count(saved?.staff), 0, maxStaff),
        nextOperatingPayment: Math.max(elapsed, nonnegative(saved?.nextOperatingPayment, elapsed + PAYMENT_INTERVAL)),
        airlines: Object.fromEntries(airlines.map(airline => [airline.prefix,
          createAirline(airline, previousAirlines[airline.prefix], elapsed, capacity)]))
      };
      if (airport.custom) {
        data.commercialStands = commercialStands;
        data.unavailableAirlines = Object.fromEntries(Object.entries(previousAirlines)
          .filter(([prefix]) => !Object.hasOwn(data.airlines, prefix))
          .map(([prefix, airline]) => [prefix, { ...airline, negotiation: null,
            relationshipHistory: savedRelationshipHistory(airline.relationshipHistory, elapsed) }]));
      }
      if (capacity) {
        const change = capacity.relationshipBonus < count(saved?.capacity?.relationshipBonus) ? "reduced" : "improved";
        const reason = `Passenger capacity ${change} · ${capacity.passengersPerHour} passengers per hour`;
        for (const airline of Object.values(data.airlines)) setAirlineReputation(data, airline, baseRelationship(airline), reason);
      }
      if (!saved && leaseCapacity) {
        const preferred = HOME_AIRLINES.find(region => icao.startsWith(region.region))?.prefixes ?? ["UAL", "DAL"];
        const starters = [...new Set([...preferred, ...Object.keys(data.airlines)])]
          .filter(prefix => Object.hasOwn(data.airlines, prefix)).slice(0, Math.min(2, leaseCapacity));
        starters.forEach((prefix, index) => {
          const airline = data.airlines[prefix];
          setAirlineReputation(data, airline, 72, "Starting gate lease established");
          airline.contract = newContract(airline.baseRent, elapsed, 720 + index * 240);
          airline.status = "active";
        });
      }
      return data;
    }

    #assignAirport(data, constructionImpacts = []) {
      const { icao } = data;
      const previous = this.airportState(icao);
      const previousBonus = previous?.capacity?.relationshipBonus ?? 0;
      for (const [key, runway] of Object.entries(previous?.runways ?? {})) {
        if (!runway.maintenanceTarget || data.runways[key]?.maintenanceTarget) continue;
        const cost = runway.maintenanceCost;
        if (Number.isSafeInteger(cost) && cost > 0) {
          this.post(icao, cost, "maintenance-refund", `Runway ${runway.label} maintenance refund`);
        }
      }
      this.profile.airportCode = icao;
      this.profile.airports[icao] = data;
      if (!this.profile.managedAirports.includes(icao)) this.profile.managedAirports.push(icao);
      for (const { prefix, base, reasons, ended } of constructionImpacts) {
        const airline = data.airlines[prefix] ?? data.unavailableAirlines[prefix];
        setAirlineReputation(data, airline, base, `Construction reduced service · ${reasons.join(", ")}`);
        if (ended) this.#cancelLease(data, airline);
      }
      if (data.capacity && data.capacity.relationshipBonus < previousBonus) {
        for (const airline of Object.values(data.airlines)) this.#cancelUnhappyLease(data, airline);
      }
      this.save();
      return data;
    }

    runwayAt(airport, end) {
      return airport && airportIndex(airport).byEnd.get(end);
    }

    runwayCondition(icao, runwayEnd) {
      return this.runwayAt(this.airportState(icao), runwayEnd)?.condition ?? 100;
    }

    runwayStatus(icao, runwayEnd) {
      return conditionStatus(this.runwayCondition(icao, runwayEnd));
    }

    activeRunwayRecords(airport, activeRunways) {
      return selectedRunwayRoles(activeRunways)
        .map(selection => selection.map(end => this.runwayAt(airport, end)).filter(Boolean));
    }

    runwayOperationsAvailable(icao, activeRunways, maintenance, isRunwayOpen) {
      const roles = selectedRunwayRoles(activeRunways);
      const airport = this.airportState(icao);
      const isOpen = isRunwayOpen ?? (end => {
        const runway = this.runwayAt(airport, end);
        return runway && runway.condition > CLOSED_CONDITION && !runwayInMaintenance(runway, maintenance);
      });
      return roles.length > 0 && roles.every(runways => runways.some(isOpen));
    }

    operatingForecast(icao, activeRunways, maintenance, isRunwayOpen, canServeAirline) {
      const airport = this.airportState(icao);
      if (!airport) return null;
      const rates = operatingRates(airport);
      const incomePaused = !this.runwayOperationsAvailable(icao, activeRunways, maintenance, isRunwayOpen);
      if (incomePaused) return { ...rates, incomePaused, gateRent: 0, shopIncome: 0, income: 0 };
      const reducedRents = {};
      for (const { prefix, contract } of airportIndex(airport).airlines) {
        if (!contract || contract.hadRunwayAccess) continue;
        const due = gateRentDue(contract, canServeAirline?.(prefix) ?? true);
        if (due === contract.rent) continue;
        reducedRents[prefix] = due;
        rates.gateRent -= contract.rent - due;
      }
      return { ...rates, incomePaused, reducedRents, income: rates.gateRent + rates.shopIncome };
    }

    runwaysNearClosure(icao) {
      const airport = this.airportState(icao);
      if (!airport) return [];
      return Object.values(airport.runways)
        .filter(runway => runway.condition <= RUNWAY_CLOSURE_WARNING)
        .sort((a, b) => a.condition - b.condition)
        .map(({ label, condition }) => ({ label, condition, closed: condition <= CLOSED_CONDITION }));
    }

    activeContractCount(icao) {
      const airport = this.airportState(icao);
      return airport ? activeContractCount(airport) : 0;
    }

    snapshot(icao) {
      const airport = this.airportState(icao);
      if (!airport) return null;
      const { name, elapsed, reputation, shops, staff, leaseCapacity, maxShops, maxStaff } = airport;
      const { airlines } = airportIndex(airport);
      const manager = airport.contractManager;
      return {
        icao, name, elapsed, reputation, shops, staff, leaseCapacity, maxShops, maxStaff,
        contractManager: {
          hired: manager?.hired === true, hireFee: MANAGER_HIRE_FEE, wage: MANAGER_WAGE,
          nextAttemptIn: Number.isFinite(manager?.nextAttemptAt) ? Math.max(0, manager.nextAttemptAt - elapsed) : null,
          history: (manager?.history ?? []).map(report => ({ ...report })).reverse()
        },
        capacity: airport.capacity ? { ...airport.capacity } : null,
        marketing: { latest: airport.marketingCampaign ? { ...airport.marketingCampaign } : null,
          cooldownRemaining: marketingCooldown(airport) },
        ...operatingRates(airport),
        contractTerm: CONTRACT_TERM,
        bidMinPercent: BID_MINIMUM,
        bidMaxPercent: BID_MAXIMUM,
        poorThreshold: POOR_CONDITION,
        closedThreshold: CLOSED_CONDITION,
        shopPrice: shopPrice(airport),
        staffPrice: staffPrice(airport),
        activeContracts: activeContractCount(airport),
        runways: Object.values(airport.runways).map(runway => ({
          ...runway,
          status: conditionStatus(runway.condition),
          maintenancePrice: maintenancePrice(airport, runway)
        })),
        airlines: airlines.map(airline => ({
          ...airline,
          ...marketTerms(airport, airline),
          standing: carrierStanding(airline.prefix),
          airportImpact: leaseReputationImpact(airport, airline),
          renewFee: RENEWAL_FEE,
          cancellationFee: cancellationFee(airline.contract),
          cooldownRemaining: Math.max(0, airline.cooldownUntil - elapsed),
          contract: airline.contract ? contractSnapshot(airline.contract, elapsed) : null,
          negotiation: negotiationSnapshot(airport, airline)
        }))
      };
    }

    activeAirlines(icao) {
      const airport = this.airportState(icao);
      return airport ? airportIndex(airport).airlines.filter(airline => airline.contract).map(airline => airline.prefix) : [];
    }

    post(icao, amount, kind, note) {
      const { profile } = this;
      profile.balance += amount;
      if (kind === "construction-refund" || kind === "maintenance-refund") {
        profile.expenses = Math.max(0, profile.expenses - amount);
      } else if (amount > 0 && kind !== "cheat") {
        profile.income += amount;
        profile.career.earnings += amount;
        const time = Math.floor(profile.elapsed / PAYMENT_INTERVAL) * PAYMENT_INTERVAL;
        const latest = profile.incomeHistory.at(-1);
        if (latest?.time === time) latest.amount += amount;
        else {
          profile.incomeHistory.push({ time, amount });
          if (profile.incomeHistory.length > INCOME_BUCKET_LIMIT) profile.incomeHistory.shift();
        }
      } else if (amount < 0) {
        profile.expenses -= amount;
      }
      profile.transactions.push({ time: profile.elapsed, amount, kind, note, balance: profile.balance, airport: icao });
      if (profile.transactions.length > TRANSACTION_LIMIT) profile.transactions.shift();
    }

    advance(icao, dt, activeRunways, maintenance, isRunwayOpen, canServeAirline) {
      const airport = this.airportState(icao);
      if (!airport || !Number.isFinite(dt) || dt <= 0) return;
      const { byEnd, airlines } = airportIndex(airport);
      // Apply wear once per physical strip, even when both roles use it.
      const runways = [];
      for (const role of RUNWAY_ROLES) {
        const selection = activeRunways?.[role];
        if (selection === undefined) continue;
        for (const end of selectedEnds(selection)) {
          const runway = byEnd.get(end);
          if (runway && !runways.includes(runway) && !runwayInMaintenance(runway, maintenance)) runways.push(runway);
        }
      }
      const until = airport.elapsed + dt;
      let changed = false;
      while (airport.elapsed < until) {
        let nextPayment = airport.nextOperatingPayment;
        for (const { contract, prefix } of airlines) {
          if (!contract) continue;
          // Only a full lease cycle without usable aircraft reduces rent. Brief closures get grace.
          contract.hadRunwayAccess ||= canServeAirline?.(prefix) ?? true;
          nextPayment = Math.min(nextPayment, contract.nextRentAt, contract.expiresAt);
        }
        const nextNegotiation = airport.contractManager?.nextAttemptAt ?? Infinity;
        const next = Math.min(until, nextPayment, airport.nextPassengerReviewAt, nextNegotiation);
        const interval = Math.max(0, next - airport.elapsed);
        airport.elapsed = next;
        this.profile.elapsed += interval;
        for (const runway of runways) {
          runway.condition = Math.max(0, runway.condition - 0.033 * interval * (1 - 0.17 * airport.staff));
        }
        const reviewDue = next === airport.nextPassengerReviewAt;
        if (next === nextPayment || reviewDue) {
          const operational = this.runwayOperationsAvailable(icao, activeRunways, maintenance, isRunwayOpen);
          if (next === nextPayment && this.settleAirport(airport, operational, airlines)) changed = true;
          if (reviewDue) {
            const review = makePassengerReview(airport, this.profile, this.activeRunwayRecords(airport, activeRunways), operational);
            airport.passengerReviews = [...airport.passengerReviews, review].slice(-PASSENGER_REVIEW_LIMIT);
            airport.nextPassengerReviewAt = nextPassengerReview(airport.elapsed, PASSENGER_REVIEW_INTERVAL);
            changed = true;
          }
        }
        if (next === nextNegotiation) {
          airport.contractManager.nextAttemptAt = this.#nextManagedNegotiation(next);
          this.#expireNegotiationCooldowns(airport, airlines);
          this.#negotiateManagedLease(airport, airlines);
          changed = true;
        }
      }
      if (this.#expireNegotiationCooldowns(airport, airlines) || changed || this.profile.elapsed - this.lastSavedAt >= 15) this.save();
    }

    #expireNegotiationCooldowns(airport, airlines) {
      let changed = false;
      for (const airline of airlines) {
        if (!airline.cooldownUntil || airline.cooldownUntil > airport.elapsed) continue;
        airline.cooldownUntil = 0;
        airline.cooldownReason = null;
        if (latestOffer(airline)?.status === "walked") airline.negotiation = null;
        changed = true;
      }
      return changed;
    }

    settleAirport(airport, operational, airlines) {
      let changed = false;
      if (airport.nextOperatingPayment <= airport.elapsed) {
        airport.nextOperatingPayment += PAYMENT_INTERVAL;
        changed = true;
        if (airport.shops && operational) {
          this.post(airport.icao, airport.shops * SHOP_INCOME, "shops", "Terminal shop income");
        }
        if (airport.staff) {
          this.post(airport.icao, -airport.staff * STAFF_WAGE, "wages", "Maintenance crew wages");
        }
        if (airport.leaseCapacity && airport.contractManager?.hired) {
          this.post(airport.icao, -MANAGER_WAGE, "contract-manager-wages", "Contracts manager wages");
        }
      }
      for (const airline of airlines) {
        const { contract } = airline;
        if (!contract) continue;
        if (contract.nextRentAt <= airport.elapsed) {
          const rent = gateRentDue(contract);
          contract.hadRunwayAccess = false;
          contract.nextRentAt += PAYMENT_INTERVAL;
          changed = true;
          if (operational) {
            const note = rent === contract.rent ? "" : " · 50% payable without a suitable runway";
            this.post(airport.icao, rent, "gate-rent", `${airline.name} gate rent${note}`);
          }
        }
        if (contract.expiresAt <= airport.elapsed) {
          if (contract.renewal) {
            const { rent, expiresAt } = contract.renewal;
            airline.contract = newContract(rent, airport.elapsed, expiresAt - airport.elapsed);
          } else {
            airline.contract = null;
            airline.status = "expired";
          }
          changed = true;
        }
      }
      return changed;
    }

    changeReputation(airport, airlineCode, points, reason = "Relationship adjustment") {
      const airline = airlineAt(airport, airlineCode);
      if (!airline?.contract) return;
      setAirlineReputation(airport, airline, baseRelationship(airline) + points, reason);
      this.#cancelUnhappyLease(airport, airline);
    }

    #cancelUnhappyLease(airport, airline) {
      if (!airline.contract || airline.reputation > LEASE_CANCELLATION_REPUTATION) return;
      this.#cancelLease(airport, airline);
    }

    #cancelLease(airport, airline) {
      this.post(airport.icao, -cancellationFee(airline.contract), "termination", `${airline.name} early termination`);
      startCooldown(airport, airline, "cancelled");
      airline.contract = null;
      airline.negotiation = null;
      airline.status = "cancelled";
    }

    recordMovement(icao, flight, movement) {
      const airport = this.airportState(icao);
      const runway = this.runwayAt(airport, flight?.runway);
      if (!runway || (movement !== "landing" && movement !== "takeoff")) return;
      const commercial = flight.kind === "commercial";
      const label = movement === "landing" ? "Landing" : "Takeoff";
      if (runway.condition > CLOSED_CONDITION) {
        const amount = MOVEMENT_FEES[commercial ? "commercial" : "ga"][movement];
        this.post(icao, amount, movement, `${label} fee · ${flight.callsign || runway.label}`);
        airport.reputation = Math.min(100, airport.reputation + 1);
      }
      const wear = commercial ? 3.2 : 1.1;
      runway.condition = Math.max(0, runway.condition - wear * (1 - 0.17 * airport.staff));
      if (movement === "landing") this.profile.landings++;
      else this.profile.departures++;
      if (commercial) this.changeReputation(airport, flight.airlineCode, 2, `${label} completed · ${flight.callsign || runway.label}`);
      this.save();
    }

    recordIncursion(icao, flights = [], reason = "Runway incursion") {
      const airport = this.airportState(icao);
      if (!airport) return;
      this.profile.incursions++;
      airport.reputation = Math.max(0, airport.reputation - 8);
      this.post(icao, -INCURSION_FEE, "incursion", "Runway incursion penalty");
      const affected = new Set();
      for (const flight of flights) {
        if (flight?.kind === "commercial" && flight.airlineCode) affected.add(flight.airlineCode);
      }
      for (const prefix of affected) this.changeReputation(airport, prefix, -20, reason);
      this.save();
    }

    recordDepartureCancellation(icao, flight) {
      this.#recordTowerPenalty(icao, flight, DEPARTURE_CANCELLATION_PENALTY, "departure-cancellation", "Departure cancellation");
    }

    recordDiversion(icao, flight) {
      this.#recordTowerPenalty(icao, flight, DIVERSION_PENALTY, "diversion", "Diversion penalty");
    }

    recordUnhandledArrival(icao, flight) {
      this.#recordTowerPenalty(icao, flight, DIVERSION_PENALTY, "unhandled-arrival", "Arrival lost from sector",
        UNHANDLED_ARRIVAL_RELATIONSHIP_PENALTY);
    }

    recordRestrictedAirspace(icao, flight) {
      this.#recordTowerPenalty(icao, flight, RESTRICTED_AIRSPACE_PENALTY, "restricted-airspace", "Military airspace violation");
    }

    #recordTowerPenalty(icao, flight, { fee, reputation }, kind, label, airlinePenalty = 0) {
      const airport = this.airportState(icao);
      if (!airport || !flight) return;
      airport.reputation = Math.max(0, airport.reputation - reputation);
      const note = `${label} · ${flight.callsign || "Flight"}`;
      this.post(airport.icao, -fee, kind, note);
      if (airlinePenalty && flight.kind === "commercial") {
        this.changeReputation(airport, flight.airlineCode, -airlinePenalty, note);
      }
      this.save();
    }

    recordEmergencyResponse(icao, flight) {
      const airport = this.airportState(icao);
      if (!airport) return;
      const callsign = flight?.callsign || "Emergency aircraft";
      this.post(icao, -EMERGENCY_RESPONSE_FEE, "emergency-response", `Emergency services · ${callsign}`);
      this.post(icao, -RUNWAY_CLEANUP_FEE, "runway-cleanup", `Runway cleanup · ${callsign}`);
      this.save();
    }

    recordDelay(icao, flight, reason = flight?.direction === "arrival" ? "arrival delay" : "ground delay") {
      const airport = this.airportState(icao);
      if (!airport || !flight) return;
      airport.reputation = Math.max(0, airport.reputation - 2);
      this.post(icao, -DELAY_FEE, "delay", `${flight.callsign || "Flight"} ${reason}`);
      if (flight.kind === "commercial") {
        const detail = Object.hasOwn(DELAY_RELATIONSHIP_REASONS, reason) ? DELAY_RELATIONSHIP_REASONS[reason] : reason;
        this.changeReputation(airport, flight.airlineCode, -10, `${detail} · ${flight.callsign || "Flight"}`);
      }
      this.save();
    }

    runwayRepairQuote(icao, key, targetCondition = 100) {
      const airport = this.airportState(icao);
      const runway = airport && Object.hasOwn(airport.runways, key) ? airport.runways[key] : null;
      if (!runway) return failure("Runway unavailable.");
      if (runway.maintenanceTarget) return failure("Maintenance has already been ordered for this runway.");
      if (runway.condition >= 100) return failure("This runway is already at full condition.");
      if (!Number.isInteger(targetCondition) || targetCondition < 1 || targetCondition > 100) {
        return failure("Choose a whole percentage between 1% and 100%.");
      }
      if (targetCondition <= runway.condition) return failure("Choose a condition higher than the current condition.");
      const cost = maintenancePrice(airport, runway, targetCondition);
      return {
        ok: true, condition: runway.condition, targetCondition, cost,
        status: conditionStatus(targetCondition), affordable: this.profile.balance >= cost
      };
    }

    orderRunwayMaintenance(icao, key, targetCondition = 100) {
      const quote = this.runwayRepairQuote(icao, key, targetCondition);
      if (!quote.ok) return quote;
      if (!quote.affordable) return failure("Insufficient balance for this repair.");
      const runway = this.airportState(icao).runways[key];
      this.post(icao, -quote.cost, "maintenance", `Runway ${runway.label} maintenance to ${quote.targetCondition}%`);
      runway.maintenanceTarget = quote.targetCondition;
      runway.maintenanceCost = quote.cost;
      this.save();
      return success(`Maintenance ordered for runway ${runway.label}.`);
    }

    completeRunwayMaintenance(icao, key) {
      const runway = this.airportState(icao)?.runways?.[key];
      if (!runway?.maintenanceTarget) return failure("No maintenance order for this runway.");
      runway.condition = Math.max(runway.condition, runway.maintenanceTarget);
      delete runway.maintenanceTarget;
      delete runway.maintenanceCost;
      this.save();
      return success(`Runway ${runway.label} restored to ${Math.floor(runway.condition)}% condition.`);
    }

    payForSnowPlowing(icao, cost) {
      const airport = this.airportState(icao);
      if (!airport) return failure("Airport unavailable.");
      if (!Number.isSafeInteger(cost) || cost <= 0) return failure("Snow plowing quote unavailable.");
      if (this.profile.balance < cost) return failure("Insufficient balance for snow plowing.");
      this.post(airport.icao, -cost, "snow-plowing", "Runway snow plowing");
      this.save();
      return success("Snow plowing paid.");
    }

    payForDebrisCleanup(icao, cost) {
      const airport = this.airportState(icao);
      if (!airport) return failure("Airport unavailable.");
      if (!Number.isSafeInteger(cost) || cost <= 0) return failure("Debris cleanup quote unavailable.");
      if (this.profile.balance < cost) return failure("Insufficient balance for debris cleanup.");
      this.post(airport.icao, -cost, "debris-cleanup", "Runway debris cleanup");
      this.save();
      return success("Debris cleanup paid.");
    }

    buyShop(icao) {
      const airport = this.airportState(icao);
      if (!airport) return failure("Airport unavailable.");
      if (airport.shops >= airport.maxShops) return failure("All terminal shop spaces are occupied.");
      const cost = shopPrice(airport);
      if (this.profile.balance < cost) return failure("Insufficient balance for a shop.");
      this.post(icao, -cost, "shop-investment", "Terminal shop investment");
      airport.shops++;
      this.save();
      return success("Terminal shop opened.");
    }

    hireStaff(icao) {
      const airport = this.airportState(icao);
      if (!airport) return failure("Airport unavailable.");
      if (airport.staff >= airport.maxStaff) return failure("Maintenance crews are fully staffed.");
      const cost = staffPrice(airport);
      if (this.profile.balance < cost) return failure("Insufficient balance to hire a crew.");
      this.post(icao, -cost, "staff-hire", "Maintenance crew hiring cost");
      airport.staff++;
      this.save();
      return success("Maintenance crew hired.");
    }

    setContractManager(icao, hired) {
      const airport = this.airportState(icao);
      if (!airport || typeof hired !== "boolean") return failure("Contracts manager unavailable.");
      const manager = airport.contractManager ??= { hired: false, nextAttemptAt: null, history: [] };
      if (manager.hired === hired) return failure(hired ? "A contracts manager is already hired." : "No contracts manager is hired.");
      if (hired) {
        if (!airport.leaseCapacity) return failure("There are no commercial lease slots at this airport.");
        if (this.profile.balance < MANAGER_HIRE_FEE) return failure("Insufficient balance to hire a contracts manager.");
        this.post(airport.icao, -MANAGER_HIRE_FEE, "contract-manager-hire", "Contracts manager hiring cost");
      }
      manager.hired = hired;
      manager.nextAttemptAt = hired ? this.#nextManagedNegotiation(airport.elapsed) : null;
      this.save();
      return success(hired ? "Contracts manager hired." : "Contracts manager dismissed.");
    }

    #nextManagedNegotiation(elapsed) {
      const [minimum, maximum] = MANAGER_NEGOTIATION_INTERVAL;
      return elapsed + Math.round(minimum + this.random() * (maximum - minimum));
    }

    #negotiateManagedLease(airport, airlines) {
      const renewals = [];
      const openings = [];
      const balance = this.profile.balance;
      for (const airline of airlines) {
        if (airline.negotiation || (airline.contract && airline.contract.expiresAt - airport.elapsed > MANAGER_RENEWAL_WINDOW)) continue;
        const canNegotiate = kind => balance >= (kind === "renew" ? RENEWAL_FEE : airline.signingFee)
          && !leaseProblem(airport, airline, kind, balance);
        if (airline.contract) {
          if (canNegotiate("renew")) renewals.push({ airline, kind: "renew" });
        } else if (airline.status === "expired") {
          if (canNegotiate("renew")) openings.push({ airline, kind: "renew" });
        } else if (canNegotiate("bid")) openings.push({ airline, kind: "bid" });
      }
      renewals.sort((a, b) => a.airline.contract.expiresAt - b.airline.contract.expiresAt);
      const target = renewals[0] ?? (openings.length ? openings[Math.min(openings.length - 1, Math.floor(this.random() * openings.length))] : null);
      if (!target) return;

      const { airline, kind } = target;
      const percent = this.#managedRentOffer(airport, airline);
      const report = { time: airport.elapsed, airline: airline.name, outcome: "declined" };
      if (percent === null) {
        startCooldown(airport, airline, "airline-walked");
      } else {
        const terms = leaseQuote(airline, percent, kind);
        Object.assign(report, { outcome: kind === "renew" ? "renewed" : "signed", rent: terms.rent,
          previousRent: airline.contract?.rent ?? 0, fee: terms.fee,
          effectiveAt: airline.contract?.expiresAt ?? airport.elapsed });
        this.#signLease(airport, airline, kind, terms, true);
        recordCareerAirport(this.profile.career, airport.icao, airport);
      }
      const { history } = airport.contractManager;
      history.push(report);
      if (history.length > MANAGER_HISTORY_LIMIT) history.shift();
    }

    #managedRentOffer(airport, airline) {
      const negotiation = { ...marketTerms(airport, airline), history: [] };
      const { initialOfferPercent, maxOfferPercent, maxRounds } = negotiation;
      const ambition = initialOfferPercent + Math.round(this.random() * (maxOfferPercent - initialOfferPercent + 12));
      for (let round = 1; round <= maxRounds; round++) {
        const ask = clamp(ambition - (round - 1) * 2, BID_MINIMUM, BID_MAXIMUM);
        const offer = negotiationOffer(negotiation, ask, round);
        if (round > 1 && offer.status !== "agreement" && this.random() < walkAwayRisk(airport, negotiation, offer)) return null;
        if (offer.status !== "counter" || this.random() < 0.33) return offer.airlinePercent;
        negotiation.history.push(offer);
      }
      return null;
    }

    quoteMarketingCampaign(icao, budget) {
      const airport = this.airportState(icao);
      const cooldownRemaining = airport ? marketingCooldown(airport) : 0;
      const valid = validMarketingBudget(budget);
      let reason = "";
      if (!airport) reason = "Airport unavailable.";
      else if (!valid) reason = "Choose a campaign budget from $1,000 to $150,000.";
      else if (cooldownRemaining > 0) reason = "Wait for the marketing campaign cooldown to end.";
      else if (this.profile.balance < budget) reason = "Insufficient balance for this campaign budget.";
      if (!valid) return { reason, cooldownRemaining };

      const { min, max } = MARKETING_BUDGET;
      const weight = (budget - min) / (max - min);
      const negative = (1 - weight) / 3 + weight * 0.15;
      const positive = (1 - weight) / 3 + weight * 0.60;
      const mixed = 1 - negative - positive;
      const positiveChance = positive ** 2 + 2 * positive * mixed;
      return { reason, cooldownRemaining, negative, positive, positiveChance };
    }

    startMarketingCampaign(icao, budget) {
      const { reason, negative, positive } = this.quoteMarketingCampaign(icao, budget);
      if (reason) return failure(reason);
      const airport = this.airportState(icao);

      const sample = () => {
        const roll = this.random();
        return roll < negative ? "negative" : roll >= 1 - positive ? "positive" : "mixed";
      };
      const local = sample();
      const publicResponse = sample();
      const sentiment = MARKETING_SENTIMENT[local] + MARKETING_SENTIMENT[publicResponse];
      this.post(icao, -budget, "marketing", "Airport marketing campaign");
      const before = airport.reputation;
      airport.reputation = clamp(before + sentiment * 3, 0, 100);
      const campaign = { time: airport.elapsed, budget, local, publicResponse, airportChange: airport.reputation - before,
        airlineChange: 0, affectedAirlines: 0 };
      if (sentiment) {
        const reason = `Marketing campaign · Local response ${local}, public response ${publicResponse}`;
        for (const airline of Object.values(airport.airlines)) {
          const original = airline.reputation;
          setAirlineReputation(airport, airline, baseRelationship(airline) + sentiment * 2, reason);
          const change = airline.reputation - original;
          if (change) campaign.affectedAirlines++;
          if (Math.abs(change) > Math.abs(campaign.airlineChange)) campaign.airlineChange = change;
          this.#cancelUnhappyLease(airport, airline);
        }
      }
      airport.marketingCampaign = campaign;
      this.save();
      return success("Marketing campaign published.");
    }

    bid(icao, key, offerPercent) {
      return this.startNegotiation(icao, key, "bid", offerPercent);
    }

    quoteLease(icao, key, percent, kind) {
      const airline = airlineAt(this.airportState(icao), key);
      return airline && validOffer(percent) ? leaseQuote(airline, percent, kind) : null;
    }

    quoteWalkAwayRisk(icao, key, percent) {
      const airport = this.airportState(icao);
      const airline = airlineAt(airport, key);
      const negotiation = airline?.negotiation;
      if (!validOffer(percent) || negotiation?.history.at(-1).status !== "counter") return null;
      const offer = negotiationOffer(negotiation, percent, negotiation.history.length + 1);
      return walkAwayRisk(airport, negotiation, offer);
    }

    renew(icao, key, offerPercent) {
      return this.startNegotiation(icao, key, "renew", offerPercent);
    }

    startNegotiation(icao, key, kind, offerPercent) {
      const airport = this.airportState(icao);
      const airline = airlineAt(airport, key);
      if (!airline) return failure("Airline unavailable.");
      const problem = leaseProblem(airport, airline, kind, this.profile.balance);
      if (problem) return failure(problem);
      if (airline.negotiation) return failure("Negotiations with this airline are already in progress.");

      const terms = { kind, ...marketTerms(airport, airline) };
      const currentRate = airline.contract
        ? clamp(Math.round(airline.contract.rent / airline.baseRent * 100), BID_MINIMUM, BID_MAXIMUM)
        : terms.maxOfferPercent;
      const ask = kind === "renew" && offerPercent === undefined ? currentRate : offerPercent;
      if (!validOffer(ask)) return failure("Choose a gate rent offer between 50% and 100%.");
      airline.negotiation = { ...terms, baseRent: airline.baseRent, history: [negotiationOffer(terms, ask, 1)] };
      this.save();
      return success(`${airline.name} responded to your offer.`);
    }

    counterOffer(icao, key, offerPercent) {
      const airport = this.airportState(icao);
      const airline = airlineAt(airport, key);
      const negotiation = airline?.negotiation;
      if (!negotiation) return failure("There is no negotiation in progress.");
      const { status } = latestOffer(airline);
      if (status === "walked") return failure(`${airline.name} ended these talks.`);
      if (status !== "counter") return failure("Sign the terms on offer or end the negotiation.");
      if (!validOffer(offerPercent)) return failure("Choose a gate rent offer between 50% and 100%.");
      const offer = negotiationOffer(negotiation, offerPercent, negotiation.history.length + 1);
      const walked = offer.status !== "agreement" && this.random() < walkAwayRisk(airport, negotiation, offer);
      if (walked) {
        negotiation.history.push(walkedOffer(offer));
        startCooldown(airport, airline, "airline-walked");
      } else {
        negotiation.history.push(offer);
      }
      this.save();
      return success(walked ? `${airline.name} walked away from negotiations.` : `${airline.name} responded to your counteroffer.`);
    }

    acceptOffer(icao, key) {
      const airport = this.airportState(icao);
      const airline = airlineAt(airport, key);
      if (!airline?.negotiation) return failure("There are no terms to sign.");
      if (latestOffer(airline).status === "walked") return failure(`${airline.name} ended these talks.`);
      const { kind, fee, rent } = negotiationSnapshot(airport, airline);
      const problem = leaseProblem(airport, airline, kind, this.profile.balance);
      if (problem) return failure(problem);

      const airportImpact = this.#signLease(airport, airline, kind, { rent, fee });
      this.save();
      return { ...success(kind === "renew" ? `Renewal signed with ${airline.name}.` : `Lease signed with ${airline.name}.`), airportImpact };
    }

    #signLease(airport, airline, kind, { rent, fee }, delegated = false) {
      const renewal = kind === "renew";
      const note = `${airline.name} contract ${renewal ? "renewal" : "signing"}`;
      this.post(airport.icao, -fee, renewal ? "contract-renewal" : "contract-signing",
        delegated ? `${note} · Contracts manager` : note);
      if (airline.contract) {
        airline.contract.renewal = { rent, expiresAt: airline.contract.expiresAt + CONTRACT_TERM };
      } else {
        airline.contract = newContract(rent, airport.elapsed);
      }
      if (!renewal) setAirlineReputation(airport, airline, Math.max(baseRelationship(airline), 45), "New gate lease signed");
      airline.cooldownUntil = 0;
      airline.cooldownReason = null;
      airline.status = "active";
      airline.negotiation = null;
      const airportImpact = leaseReputationImpact(airport, airline);
      airport.reputation += airportImpact;
      return airportImpact;
    }

    withdrawBid(icao, key) {
      const airport = this.airportState(icao);
      const airline = airlineAt(airport, key);
      if (!airline?.negotiation) return failure("There is no negotiation in progress.");
      if (latestOffer(airline).status === "walked") return failure(`${airline.name} ended these talks.`);
      airline.negotiation = null;
      startCooldown(airport, airline, "withdrawn");
      this.save();
      return success(`Negotiations with ${airline.name} ended.`);
    }
  }

  root.AirstryProgression = AirstryProgression;
  if (typeof module !== "undefined") module.exports = AirstryProgression;
})(globalThis);
