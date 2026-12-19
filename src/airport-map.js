(function (global) {
  'use strict';

  const lightColors = {
    departure: '#1a7f37',
    arrival: '#0969da',
    sharedRunway: '#126e73',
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
    grass: '#b3c39d',
    verge: '#809875',
    trees: ['#466b5b', '#6f9669', '#92af77'],
    serviceRoad: '#a1a79c',
    slab: '#b9bdbb',
    slabJoint: '#4f626b40',
    standSafety: '#b25235',
    taxiwayEdge: '#aab8c1',
    taxiway: '#d7dfe4',
    pavementDepth: '#8e9ba4',
    taxiwayLine: '#956c20',
    taxiwayLabel: '#71572f',
    taxiwayLabelFill: '#fff8eb',
    taxiwayLabelEdge: '#c8af85',
    taxiChoice: '#0969a9',
    terminalRoofLight: '#dce5ec',
    terminalRoofShade: '#bdccd8',
    terminalWall: '#a2b3c1',
    terminalWallShade: '#8d9fb0',
    terminalEdge: '#889bab',
    terminalShadow: '#526b7c1c',
    towerGlass: '#547f98',
    towerGlassShade: '#35586e',
    towerMullion: '#b0c8d4',
    towerBeacon: '#b46b51',
    terminalGlass: '#587786',
    terminalGlassLight: '#a6cedb',
    gate: '#677888',
    runwayActive: '#53677f',
    runway: '#778698',
    runwayEdge: '#66788a',
    runwayShoulder: '#8c9baa',
    runwayLine: '#f6f8fa',
    runwayExtension: '#7e91a273',
    runwayRubber: '22, 28, 33',
    runwayAggregate: '187, 195, 193',
    runwaySnow: '248, 252, 255',
    plowClosure: '#8a5400',
    debrisClosure: '#932369',
    maintenanceClosure: '#a64e16',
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
    sharedRunway: '#81ded3',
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
    grass: '#24332e',
    verge: '#354c3c',
    trees: ['#102020', '#2f4842', '#3e594b'],
    serviceRoad: '#3e484a',
    slab: '#525e68',
    slabJoint: '#18263670',
    standSafety: '#ec8969',
    taxiwayEdge: '#688192',
    taxiway: '#354c5c',
    pavementDepth: '#192730',
    taxiwayLine: '#dfb454',
    taxiwayLabel: '#f2d199',
    taxiwayLabelFill: '#2e2a22',
    taxiwayLabelEdge: '#8e7854',
    taxiChoice: '#7bd5ff',
    terminalRoofLight: '#4a6072',
    terminalRoofShade: '#384c5d',
    terminalWall: '#2d3e4c',
    terminalWallShade: '#253440',
    terminalEdge: '#6b8296',
    terminalShadow: '#080f1840',
    towerGlass: '#6a9cb1',
    towerGlassShade: '#41677e',
    towerMullion: '#a1beca',
    towerBeacon: '#d2a38a',
    terminalGlass: '#345666',
    terminalGlassLight: '#78a7ba',
    gate: '#9aafbf',
    runwayActive: '#334b62',
    runway: '#46596b',
    runwayEdge: '#7b92a8',
    runwayShoulder: '#526575',
    runwayLine: '#e8eef3',
    runwayExtension: '#95acbf82',
    runwayRubber: '10, 14, 18',
    runwayAggregate: '147, 159, 170',
    runwaySnow: '173, 202, 223',
    plowClosure: '#ffd17f',
    debrisClosure: '#f7a8d2',
    maintenanceClosure: '#ffb975',
    badge: '#202d3c',
    selectedBadge: '#19354d',
    badgeEdge: '#70869d',
    aircraftOutline: '#122333',
    emergency: '#ffc27d',
    emergencyBadge: '#432c19',
    collisionWarning: '#ff858b',
    collisionBadge: '#4d2029'
  };
  const chartLightColors = {
    ...lightColors,
    departure: '#28614d',
    arrival: '#1c59a7',
    sharedRunway: '#23676b',
    ground: '#424846',
    water: '#b8d9e0',
    diagram: '#e8ecdf',
    land: '#e8ecdf',
    shore: '#749a99',
    gridMajor: '#53636820',
    gridMinor: '#53636813',
    bayLabel: '#3e656e',
    taxiwayEdge: '#626e71',
    taxiway: '#788487',
    pavementDepth: '#545d60',
    taxiwayLine: '#ffdb73',
    taxiwayLabel: '#ffe183',
    taxiwayLabelFill: '#263034',
    taxiwayLabelEdge: '#ffdb73',
    taxiChoice: '#1c59a7',
    terminalRoofLight: '#eef3f5',
    terminalRoofShade: '#a4b6c2',
    terminalEdge: '#677f8e',
    gate: '#f9f5e8',
    runwayActive: '#39454e',
    runway: '#545f64',
    runwayEdge: '#3e484e',
    runwayShoulder: '#727c7d',
    runwayLine: '#f5f5ed',
    runwayExtension: '#66757173',
    badge: '#faf9f3',
    selectedBadge: '#edf3fa',
    badgeEdge: '#aaafaa',
    aircraftOutline: '#faf9f3'
  };
  const chartDarkColors = {
    ...darkColors,
    departure: '#90c7a9',
    arrival: '#8ab8f4',
    sharedRunway: '#92c6c5',
    ground: '#c4cad1',
    water: '#101a23',
    diagram: '#17191c',
    land: '#17191c',
    shore: '#3c4b59',
    gridMajor: '#c7cdd32c',
    gridMinor: '#c7cdd317',
    bayLabel: '#98aab7',
    taxiwayEdge: '#596571',
    taxiway: '#444e5b',
    pavementDepth: '#20262e',
    taxiwayLine: '#f7c768',
    taxiwayLabel: '#ffdb78',
    taxiwayLabelFill: '#191f26',
    taxiwayLabelEdge: '#bda05f',
    taxiChoice: '#8ab8f4',
    terminalRoofLight: '#778997',
    terminalRoofShade: '#435362',
    terminalEdge: '#8fa5b4',
    gate: '#d5dce0',
    runwayActive: '#343e4a',
    runway: '#404954',
    runwayEdge: '#747f8a',
    runwayShoulder: '#565e67',
    runwayLine: '#eff2f5',
    runwayExtension: '#a6b1bc73',
    badge: '#24282e',
    selectedBadge: '#263441',
    badgeEdge: '#626f7c',
    aircraftOutline: '#20252a'
  };
  const MONO = '"SFMono-Regular", Consolas, "Liberation Mono", monospace';
  const altitudeFeet = new Intl.NumberFormat('en-US');
  const runwayFeet = new Intl.NumberFormat();
  // Outline points trace the right side of the aircraft, from nose to tail.
  // Nacelles are paired across the fuselage. Propellers specify [x, y, radius, blade count].
  const aircraftModels = {
    highWingPiston: {
      types: ['C172'], size: 0.82, highWing: true, piston: true,
      outline: [[0, -9.5], [1.5, -8.2], [1.7, -4], [8.1, -4], [8.5, -3.4], [8.3, -1.4],
        [1.5, -1.1], [1.2, 5.6], [3.8, 6.5], [3.8, 8.1], [0, 7.5]],
      propellers: [[0, -9.9, 3.2, 2]]
    },
    lowWingPiston: {
      types: ['PA28', 'SR22', 'BE36', 'DA40'], size: 0.82, piston: true,
      outline: [[0, -9.5], [1.5, -8.3], [1.8, -3.3], [8.5, -2], [8.8, -1], [8.4, 0.7],
        [1.7, 0.6], [1.1, 5.5], [3.8, 6.7], [3.8, 8.2], [0, 7.4]],
      propellers: [[0, -9.9, 3.2, 3]]
    },
    singleTurboprop: {
      types: ['C208'], size: 0.95, highWing: true,
      outline: [[0, -10.1], [1.7, -9], [2.2, -4.1], [9.1, -4], [9.5, -3.2], [9.1, -0.4],
        [2.1, 0.2], [1.4, 5.4], [4.7, 6.2], [4.6, 8.3], [0, 7.5]],
      propellers: [[0, -10.5, 3.7, 3]]
    },
    twinPiston: {
      types: ['BE58'], size: 0.87, piston: true,
      outline: [[0, -9.5], [1.6, -8.4], [1.8, -2.8], [8.9, -2.3], [9.3, -1.2], [8.9, 0.6],
        [1.7, 0.4], [1.1, 5.6], [4, 6.8], [3.9, 8.3], [0, 7.5]],
      nacelles: [[3.8, -5.5, 2.4, 7]],
      propellers: [[3.8, -5.9, 2.4, 3]]
    },
    longWingTwinPiston: {
      types: ['DA42'], size: 0.87, piston: true,
      outline: [[0, -9.6], [1.45, -8.2], [1.65, -3.5], [10.5, -2.8], [10.8, -1.9], [10.5, -0.45],
        [1.5, 0], [1.1, 6.4], [3.2, 7.1], [3.2, 8.6], [0, 8.25]],
      nacelles: [[4, -5.6, 2.2, 7.6]],
      propellers: [[4, -6, 2.5, 3]]
    },
    regionalTurboprop: {
      types: ['SF34'], size: 0.94,
      outline: [[0, -10.6], [1.8, -9.4], [2.1, -3.2], [10.6, -2.8], [11, -1.8], [10.6, 0.4],
        [2, 1.2], [1.5, 6.3], [4.6, 7.5], [4.5, 9.6], [0, 8.7]],
      nacelles: [[4.9, -6.2, 3, 8.4]],
      propellers: [[4.9, -6.6, 3.1, 4]]
    },
    highWingTurboprop: {
      types: ['DH8D'], size: 1, highWing: true, highTail: true,
      outline: [[0, -11.9], [1.7, -10.8], [2, -4], [11.2, -4.1], [11.5, -3.2], [11.2, -1.3],
        [1.9, -0.3], [1.3, 7.8], [4.3, 9.2], [4.3, 10.8], [0, 10.2]],
      nacelles: [[5, -7, 2.9, 8.5]],
      propellers: [[5, -7.4, 3.1, 6]]
    },
    regionalJet: {
      types: ['E175', 'A220'], size: 0.93, winglet: 1.05,
      outline: [[0, -11], [1.7, -9.8], [2, -3.5], [8.7, 0.6], [8.9, 2.6], [1.9, 1.3],
        [1.6, 6.3], [4.6, 8], [4.5, 9.6], [0, 8.7]],
      nacelles: [[4, -3.5, 2.5, 5.7]]
    },
    rearEngineJet: {
      types: ['CRJ7'], size: 0.94, highTail: true, winglet: 1.15,
      outline: [[0, -11.3], [1.55, -10], [1.75, -2.65], [8.6, 0.65], [8.7, 2.7], [1.75, 1.65],
        [1.55, 7.1], [4.1, 8.1], [4.1, 10], [0, 9.4]],
      nacelles: [[2.65, 3.5, 2.3, 4.8]]
    },
    narrowbody: {
      types: ['A320'], size: 1, winglet: 0.75,
      outline: [[0, -10.8], [1.8, -9.5], [2.2, -3.1], [9.1, 0.8], [9.1, 2.8], [2.1, 1.6],
        [1.8, 6.1], [4.8, 8.1], [4.6, 9.6], [0, 8.5]],
      nacelles: [[4.4, -4.5, 2.8, 6]]
    },
    nextGeneration737: {
      types: ['B738'], size: 1, winglet: 1.4,
      outline: [[0, -11.1], [1.6, -9.8], [2.05, -3.4], [8.6, 0.3], [9.2, 1.15], [9, 2.25],
        [1.95, 1.3], [1.6, 6.25], [4.65, 8.4], [4.5, 9.55], [0, 8.75]],
      nacelles: [[4.0, -4.65, 2.6, 5.6]]
    },
    widebody: {
      types: ['B77W', 'B789'], size: 1.07,
      outline: [[0, -11.6], [2.05, -10], [2.5, -3.8], [10.1, 0.65], [11, 2.9], [2.35, 1.55],
        [2.05, 6.5], [5.3, 8.5], [5.1, 10.1], [0, 8.95]],
      nacelles: [[5.1, -4.9, 3.15, 6.8]]
    },
    fourEngineJet: {
      types: ['A388'], size: 1.1,
      outline: [[0, -11.75], [2.4, -10.55], [2.9, -3.9], [10.8, 0.2], [11.5, 2.5], [2.7, 1.5],
        [2.45, 6.6], [5.8, 8.5], [5.5, 10.3], [0, 9.2]],
      nacelles: [[4.55, -4.6, 2.5, 6.4], [8.1, -2.9, 2.45, 5.9]]
    }
  };
  const aircraftModelByType = new Map(Object.values(aircraftModels)
    .flatMap(model => model.types.map(type => [type, model])));
  for (const [type, base, length, winglet = 0] of [
    ['A319', 'narrowbody', 0.9], ['A20N', 'narrowbody', 1, 1.45],
    ['A321', 'narrowbody', 1.15], ['A21N', 'narrowbody', 1.15, 1.45],
    ['B737', 'nextGeneration737', 0.88], ['B739', 'nextGeneration737', 1.1],
    ['B38M', 'nextGeneration737', 1, 1.9]
  ]) {
    const model = aircraftModels[base];
    aircraftModelByType.set(type, {
      ...model, winglet: winglet || model.winglet,
      outline: model.outline.map(([x, y]) => [x, y * length])
    });
  }

  const aircraftModel = flight => aircraftModelByType.get(flight.type)
    ?? (flight.kind === 'ga' ? aircraftModels.highWingPiston : aircraftModels.narrowbody);

  const commercialAirframePaint = {
    EZY: { title: ['easyJet', '#da520d'], rear: '#f46b17', tail: '#f46b17', tailBand: '#fff7ef', engine: '#f46b17', stripe: '#f46b17' },
    RYR: { title: ['RYANAIR', '#172752'], belly: '#172752', stripe: '#f4c321', tail: '#182654', tailBand: '#f4c321', engine: '#1d2c56' },
    AFR: { title: ['AIRFRANCE', '#172e61'], tail: '#172e61', tailBand: '#f5f6f4', tailTop: '#d72836', stripe: '#284375' },
    KLM: { title: ['KLM', '#f5faff'], hull: '#249fda', belly: '#f2f3ee', stripe: '#14558a', tail: '#1e94cc', tailBand: '#f6f8f9', engine: '#edf0f0' },
    IBE: { title: ['IBERIA', '#c81e35'], tail: '#c81e35', tailBand: '#f8bf2c', tailTop: '#e63a38', stripe: '#cf263c' },
    SWR: { title: ['SWISS', '#d51430'], tail: '#d51430', tailBand: '#fff5f2', winglet: '#d82038' },
    WZZ: { title: ['W!ZZ', '#bd0f72'], rear: '#54308f', stripe: '#e91d89', tail: '#db107c', tailBand: '#662691', engine: '#633491', winglet: '#ee2697' },
    EIN: { title: ['Aer Lingus', '#086a68'], belly: '#167a77', tail: '#00767a', tailBand: '#93cd47', engine: '#007779', winglet: '#007779' },
    BAW: { title: ['BRITISH AIRWAYS', '#182d61'], belly: '#182d61', tail: '#1c3165', tailBand: '#eeeef3', tailTop: '#ce3045', engine: '#263f74' },
    DLH: { title: ['Lufthansa', '#142545'], tail: '#142545', tailBand: '#f2f4f4', rear: '#222f50', engine: '#e6e9ed' },
    UAE: { title: ['Emirates', '#bc242e'], tail: '#04734e', tailBand: '#eceeed', tailTop: '#de283b', stripe: '#b29148' },
    QFA: { title: ['QANTAS', '#b92439'], tail: '#d8293b', tailBand: '#f7f4ef', rear: '#d8293b', engine: '#e1e5e5' },
    JAL: { title: ['JAPAN AIRLINES', '#25212a'], tail: '#f2f3f0', tailBand: '#c02037', stripe: '#352b36' },
    RXA: { title: ['Rex', '#244777'], belly: '#244777', tail: '#2f679d', tailBand: '#e4a431', engine: '#3d668e' },
    UAL: { title: ['UNITED', '#174f8f'], stripe: '#175ea9', tail: '#145da0', tailBand: '#8ac9e8', engine: '#1c59aa' },
    DAL: { title: ['DELTA', '#192c52'], belly: '#192c52', tail: '#a91934', tailTop: '#263964', tailBand: '#e03549', engine: '#23416e' },
    AAL: { title: ['American', '#24406b'], hull: '#cdd2d6', tail: '#24406b', tailBand: '#f4f5f1', tailTop: '#c93243' },
    ASA: { title: ['Alaska', '#12324a'], tail: '#12324a', tailBand: '#3cbaba', tailTop: '#143650', engine: '#234762' },
    SKW: { title: ['SkyWest', '#233c65'], tail: '#233c65', tailBand: '#85b1d5', stripe: '#344d71' },
    SWA: { title: ['Southwest', '#fff4de'], hull: '#244ab4', belly: '#203e9c', tail: '#cf263a', tailBand: '#f6bd38', tailTop: '#2855bb', engine: '#2950ac' },
    JBU: { title: ['jetBlue', '#1d3360'], belly: '#1d3360', tail: '#18456e', tailBand: '#49aecb', tailTop: '#20679a', engine: '#254777' },
    ACA: { title: ['AIR CANADA', '#252b32'], belly: '#1c232b', tail: '#202731', tailBand: '#e32b41', engine: '#202731' }
  };
  const orangePridePaint = { ...commercialAirframePaint.KLM, nose: '#e96d22', stripe: '#e9853b' };
  const generalAviationPaint = [
    { hull: '#f5eddb', stripe: '#bd3430', tail: '#ad2a32', wing: '#e9e0d0' },
    { hull: '#e9eff2', stripe: '#27658a', tail: '#234c74', engine: '#296b8d' },
    { hull: '#f9d66a', stripe: '#262c38', tail: '#c88f32', wing: '#e6ad45' },
    { hull: '#dae6e0', stripe: '#307760', tail: '#2c6457', tailBand: '#b9cb91', wing: '#c2d7ce' },
    { hull: '#bdc8d4', stripe: '#833c72', tail: '#632f61', wing: '#bcc8d4' },
    { hull: '#e19d67', stripe: '#fff4db', tail: '#a94638', wing: '#ca6f55' }
  ];
  const aircraftMeshes = new WeakMap();
  const escortPaths = new WeakMap();
  const aircraftPaintColors = new Map();
  const aircraftPaintByFlight = new WeakMap();
  const aircraftPaintPalettes = new WeakMap();
  const airStatuses = new Set(['approaching', 'climbing', 'handoff-ready', 'going-around', 'diverting']);
  const groundStatuses = new Set(['at-gate', 'pushing-back', 'ready-to-taxi', 'taxiing-in', 'taxiing-out', 'taxiing-to-point', 'returning-to-hold']);
  const taxiRouteStatuses = new Set([
    'taxiing-in', 'taxiing-out', 'taxiing-to-point', 'holding-short', 'lining-up', 'returning-to-hold', 'vacating-runway', 'emergency-escort'
  ]);
  const waitingStatuses = new Set(['holding-short', 'lined-up', 'runway-exit', 'taxi-held', 'at-taxi-point']);
  const completedStatuses = new Set(['parked', 'handed-off']);
  const rejectedTakeoffStatuses = new Set(['rejecting-takeoff', 'takeoff-rejected', 'vacating-runway']);
  const disruptions = {
    goAround: { label: 'GO-AROUND', color: 'goAround', fill: 'goAroundBadge' },
    diversion: { label: 'DIVERTING', color: 'goAround', fill: 'goAroundBadge' },
    minimumFuel: { label: 'MINIMUM FUEL', color: 'waiting', fill: 'waitingBadge' },
    missedApproach: { label: 'MISSED APPROACH', color: 'waiting', fill: 'waitingBadge' },
    rejectedTakeoff: { label: 'TAKEOFF REJECTED', color: 'waiting', fill: 'waitingBadge' },
    standReturn: { label: 'RETURN TO STAND', color: 'waiting', fill: 'waitingBadge' },
    runwayExcursion: { label: 'RUNWAY EXCURSION', color: 'collisionWarning', fill: 'collisionBadge' },
    wake: { label: 'WAKE TURBULENCE', color: 'waiting', fill: 'waitingBadge' }
  };
  const collisionEffectDuration = 1250;
  const cameraEdgeMargin = 48;
  const taxiLabelBandHeight = 32;
  const cinematicZoom = 1.4;
  const incidentZoom = 2.3;
  const vectorMinimumLength = 12;
  const buildingLean = 0.12;
  const modelScale = 1.5;
  const aircraftRingRadius = 19;
  const aircraftSpriteExtent = 40;
  const gestureScaleTolerance = 0.12;
  const maintenanceVehicleScale = 1.8;
  const airfieldLights = {
    runway: '#fff6df',
    threshold: '#74ef9e',
    runwayEnd: '#ff7169',
    taxiway: '#68b4ff',
    apron: '#ffda9a'
  };
  const airfieldLampGlows = new Map();
  const signalGlows = new Map();
  let noseGearBeam;

  function signalGlow(color) {
    if (signalGlows.has(color)) return signalGlows.get(color);
    // An emissive point with a bright centre, without the rim of a ground fixture.
    const sprite = document.createElement('canvas');
    sprite.width = sprite.height = 64;
    const paint = sprite.getContext('2d');
    const light = paint.createRadialGradient(32, 32, 0, 32, 32, 32);
    light.addColorStop(0, '#ffffff');
    light.addColorStop(0.11, color);
    light.addColorStop(0.2, `${color}c0`);
    light.addColorStop(0.4, `${color}50`);
    light.addColorStop(0.7, `${color}14`);
    light.addColorStop(1, `${color}00`);
    paint.fillStyle = light;
    paint.fillRect(0, 0, 64, 64);
    signalGlows.set(color, sprite);
    return sprite;
  }

  function taxiLightBeam() {
    if (noseGearBeam) return noseGearBeam;
    // Build the soft falloff across and along the beam once for all aircraft.
    const sprite = document.createElement('canvas');
    sprite.width = 128;
    sprite.height = 256;
    const paint = sprite.getContext('2d');
    const light = paint.createLinearGradient(-1, 0, 1, 0);
    light.addColorStop(0, '#ffe8b800');
    light.addColorStop(0.22, '#ffe8b840');
    light.addColorStop(0.5, '#fff9df');
    light.addColorStop(0.78, '#ffe8b840');
    light.addColorStop(1, '#ffe8b800');
    paint.fillStyle = light;
    for (let row = 0; row < sprite.height; row++) {
      const t = 1 - row / sprite.height;
      const width = sprite.width / 2 * (0.09 + t * 0.91);
      paint.setTransform(width, 0, 0, 1, sprite.width / 2, row);
      paint.globalAlpha = Math.min(1, t * 6) * (1 - t) ** 1.6;
      paint.fillRect(-1, 0, 2, 1);
    }
    noseGearBeam = sprite;
    return sprite;
  }

  const radians = Math.PI / 180;
  const viewRotation = -15 * radians;
  const groundDepth = 0.76;
  const heightDepth = Math.sqrt(1 - groundDepth * groundDepth);
  const groundProjection = Object.freeze({
    a: Math.cos(viewRotation), b: Math.sin(viewRotation) * groundDepth,
    c: -Math.sin(viewRotation), d: Math.cos(viewRotation) * groundDepth
  });
  const projectDirection = (x, y) => ({ x: groundProjection.a * x + groundProjection.c * y,
    y: groundProjection.b * x + groundProjection.d * y });
  const unprojectDirection = (x, y) => ({ x: (groundProjection.d * x - groundProjection.c * y) / groundDepth,
    y: (groundProjection.a * y - groundProjection.b * x) / groundDepth });
  const clamp = (value, minimum, maximum) => Math.min(Math.max(value, minimum), maximum);
  const labelScale = value => Number.isFinite(value) ? clamp(value, 0.75, 2) : 1;
  const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const polygonWinding = points => Math.sign(points.reduce((area, start, index) => {
    const end = points[(index + 1) % points.length];
    return area + start.x * end.y - start.y * end.x;
  }, 0));
  const overlaps = (a, b, gap) => a.left - gap < b.right && a.right + gap > b.left &&
    a.top - gap < b.bottom && a.bottom + gap > b.top;
  const contains = (bounds, point, padding = 0) => point.x >= bounds.left - padding && point.x <= bounds.right + padding &&
    point.y >= bounds.top - padding && point.y <= bounds.bottom + padding;
  const sameDestination = (a, b) => a === b || Boolean(a && b &&
    a.kind === b.kind && a.id === b.id && a.entryId === b.entryId && a.x === b.x && a.y === b.y);
  const taxiTargetKey = ({ kind, id, entryId }) => `${kind}:${entryId ?? id}`;
  const runwayIds = value => Array.isArray(value) ? value : value ? [value] : [];
  const taxiDestinationEligible = (destination, options) => Boolean(destination && options &&
    (destination.kind === 'runway'
      ? runwayIds(options.runways ?? options.runway).includes(destination.id)
      : !options.taxiways || options.taxiways.includes(destination.id)));

  function aircraftMesh(model) {
    const cached = aircraftMeshes.get(model);
    if (cached) return cached;

    const { outline, nacelles = [], propellers = [] } = model;
    const points = [];
    const faces = [];
    const addFace = (indices, material) => {
      const [a, b, c] = indices.map(index => points[index]);
      const [ux, uy, uz] = b.map((value, axis) => value - a[axis]);
      const [vx, vy, vz] = c.map((value, axis) => value - a[axis]);
      const normal = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx];
      const length = Math.hypot(...normal);
      if (length) faces.push({ indices, normal: normal.map(value => value / length), material });
    };
    // Section loops face the start of the part, in the same order along the loft.
    const loft = (sections, sideMaterial, frontMaterial, backMaterial) => {
      const start = points.length;
      const count = sections[0].length;
      points.push(...sections.flat());
      const cap = sections[0].map((_, index) => start + index);
      addFace(cap, frontMaterial);
      for (let section = 0; section < sections.length - 1; section++) {
        const front = start + section * count;
        for (let edge = 0; edge < count; edge++) {
          const next = (edge + 1) % count;
          addFace([front + edge, front + edge + count, front + next + count, front + next], sideMaterial?.(section, edge));
        }
      }
      addFace(cap.map(index => index + (sections.length - 1) * count).reverse(), backMaterial);
    };
    const roundAngles = Array.from({ length: 8 }, (_, index) => index * Math.PI / 4);
    const cabinAngles = [0, 14, 36, 66, 90, 114, 144, 166, 180, 225, 270, 315].map(angle => angle * radians);
    const ring = (x, y, z, width, height, angles = roundAngles) => angles.map(angle =>
      [x + width * Math.cos(angle), y, z + height * Math.sin(angle)]);

    const nose = outline[0][1];
    const tail = outline.at(-1)[1];
    const radius = outline[2][0] * 0.92;
    const wingRootIndex = outline.findIndex(([x], index) => index > 3 && x <= radius * 1.65);
    const wingRoot = outline[wingRootIndex];
    const tailRoot = outline[wingRootIndex + 1];
    const cabinHeight = radius * 0.98;
    const cabinCenter = cabinHeight + 0.75;
    const fuselage = (y, width, height, rise = 0) =>
      ring(0, y, cabinCenter + rise, width * radius, height * cabinHeight, cabinAngles);
    const windshieldEnd = outline[1][1] + 1.75;
    // A narrower radome and a raised cockpit distinguish the nose from the tail cone.
    loft([
      fuselage(nose, 0.18, 0.16, -0.35),
      fuselage(nose + 0.65, 0.61, 0.51, -0.31),
      fuselage(windshieldEnd - (model.piston ? 1.5 : 1.05), 0.85, 0.73, -0.23),
      fuselage(windshieldEnd, 0.97, 0.97),
      fuselage((windshieldEnd + wingRoot[1]) / 2, 1, 1),
      fuselage(wingRoot[1] + 0.65, 1, 1),
      fuselage(tailRoot[1], 0.65, 0.66, 0.26),
      fuselage(tail, 0.13, 0.14, 0.7)
    ], (section, edge) => {
      if (section === 2 && edge >= 1 && edge <= 6) return edge === 1 || edge === 6 ? 'glassSide' : 'glass';
      if (model.piston && section === 3 && (edge === 1 || edge === 6)) return 'glassSide';
      if (edge >= 8) return 'belly';
      if (edge === 0 || edge === 7) return 'stripe';
      return section < 4 ? 'nose' : section >= 5 ? 'rear' : 'hull';
    }, 'nose', 'rear');

    const wingHeight = model.highWing ? cabinCenter + cabinHeight - 0.27 : cabinHeight * 0.68 + 0.62;
    const finHeight = cabinCenter + cabinHeight + (model.piston ? 2 : 3.1);
    const tailHeight = model.highTail ? finHeight - 0.25 : cabinHeight * 1.05;
    const wingtip = outline.reduce((furthest, point) => point[0] > furthest[0] ? point : furthest);
    // Separate leading edge, upper skin and control surface. Keep the root inside
    // the fuselage so the far wing never stretches across the cabin at a bank.
    const wing = (plan, height, rise, thickness, material) => {
      for (const sign of [-1, 1]) {
        const deck = plan.map(([x, y]) => [x * sign, y, height + x * rise]);
        const first = points.length;
        const skin = deck.map(([x, y, z]) => [x, y, z + thickness]);
        points.push(...deck, ...skin);
        const side = (indices, finish) => addFace(sign > 0 ? indices : indices.reverse(), finish);
        const base = deck.map((_, i) => first + i);
        const top = base.map(i => i + deck.length);
        side([...base].reverse(), material);
        for (let i = 0; i < base.length; i++) {
          const next = (i + 1) % base.length;
          side([base[i], base[next], top[next], top[i]], material);
        }
        const chord = (leading, trailing, fraction) => points.push(skin[leading].map((value, i) =>
          value + (skin[trailing][i] - value) * fraction)) - 1;
        const tip = skin.length - 2;
        const slatRoot = chord(0, tip + 1, 0.15);
        const slatTip = chord(1, tip, 0.15);
        const flapRoot = chord(0, tip + 1, 0.72);
        const flapTip = chord(1, tip, 0.72);
        side([top[0], top[1], slatTip, slatRoot], 'slat');
        side([slatRoot, slatTip, ...top.slice(2, tip), flapTip, flapRoot], material);
        side([flapRoot, flapTip, top[tip], top[tip + 1]], 'flap');
      }
    };
    const root = model.highWing ? 0 : radius * 0.8;
    wing([[root, outline[2][1]], ...outline.slice(3, wingRootIndex), [root, wingRoot[1] + 0.55]], wingHeight, 0.11, 0.36, 'wing');
    wing([[0, tailRoot[1]], ...outline.slice(wingRootIndex + 2, -1), [0, tail + 0.42]], tailHeight, 0.08, 0.28, 'stabilizer');
    const paintFin = (deck, width, material) => {
      loft([deck, deck.map(([x, y, z]) => [x + width, y, z])], () => material, material, material);
    };
    const finEdge = (fromY, toY, toZ, height) =>
      [-0.24, fromY + (toY - fromY) * height, cabinCenter + (toZ - cabinCenter) * height];
    const leading = height => finEdge(tailRoot[1] - 2.5, tail - 1.6, finHeight, height);
    const trailing = height => finEdge(tail + 0.55, tail + 0.65, finHeight - 0.35, height);
    for (const [low, high, material] of [[0, 0.44, 'tail'], [0.44, 0.65, 'tailBand'], [0.65, 1, 'tailTop']]) {
      paintFin([leading(low), leading(high), trailing(high), trailing(low)], 0.48, material);
    }
    const tipHeight = wingHeight + wingtip[0] * 0.11 + 0.36;
    if (model.winglet) {
      for (const side of [-1, 1]) {
        const x = wingtip[0] * side - 0.14;
        const y = (outline[3][1] + outline[wingRootIndex - 1][1]) / 2;
        paintFin([[x, y - 0.8, tipHeight - 0.22], [x, y + 0.15, tipHeight + model.winglet],
          [x, y + 0.72, tipHeight + model.winglet], [x, y + 0.65, tipHeight - 0.22]], 0.28, 'winglet');
      }
    }

    const engineHeight = model.highWing ? wingHeight - 0.36 : model.highTail ? cabinCenter : Math.max(1.18, wingHeight - 0.56);
    for (const [x, y, width, length] of nacelles) {
      for (const side of [-x, x]) {
        const pod = (offset, radius) => ring(side, y + offset, engineHeight, width * radius, width * radius * 0.91);
        loft([
          pod(0, 0.44), pod(0.32, 0.5), pod(length * 0.59, 0.46), pod(length, 0.23)
        ], section => section === 0 ? 'rim' : section === 2 && !propellers.length ? 'exhaust' : 'engine', 'intake', 'exhaust');
      }
    }
    const rotors = propellers.flatMap(([x, y, radius, count]) => (x ? [-x, x] : [0]).map(center =>
      ({ x: center, y, z: x ? engineHeight : cabinCenter - 0.35, radius, count })));
    const lights = {
      wingtip: [...wingtip, tipHeight],
      tail, tailHeight: finHeight - 0.35, beaconHeight: cabinHeight + cabinCenter
    };
    const titleDeck = { start: windshieldEnd + 0.46, end: model.highWing ? outline[2][1] - 0.15 : Math.min(wingRoot[1], windshieldEnd + 8.5),
      ridge: cabinCenter + cabinHeight, flank: cabinCenter + cabinHeight * 0.59, width: radius * 0.81 };
    const track = model.highWing && nacelles.length ? nacelles[0][0] : radius + 0.53;
    const gear = [[0, windshieldEnd + 0.7, 0.92], [-track, wingRoot[1] - 0.46, wingHeight], [track, wingRoot[1] - 0.46, wingHeight]];
    const mesh = { points, faces, rotors, lights, titleDeck, gear };
    aircraftMeshes.set(model, mesh);
    return mesh;
  }

  function aircraftShades(color) {
    if (!aircraftPaintColors.has(color)) {
      const rgb = Number.parseInt(color.slice(1), 16);
      const channels = [rgb >> 16, (rgb >> 8) & 255, rgb & 255];
      // Cool skylight on the shaded side, with a small sunlit highlight along the crown.
      aircraftPaintColors.set(color, [-0.61, -0.52, -0.43, -0.36, -0.26, -0.16, -0.07, 0.02, 0.19].map(tone => {
        const target = tone < 0 ? [17, 39, 61] : [255, 255, 255];
        return `rgb(${channels.map((channel, i) => Math.round(channel + (target[i] - channel) * Math.abs(tone))).join(',')})`;
      }));
    }
    return aircraftPaintColors.get(color);
  }

  const metalShades = {
    slat: aircraftShades('#e1e9ee'),
    rim: aircraftShades('#becbd7'),
    exhaust: aircraftShades('#66778a'),
    intake: aircraftShades('#192b3c'),
    glass: aircraftShades('#27465d'),
    glassSide: aircraftShades('#486d81')
  };

  function aircraftLivery(flight) {
    if (aircraftPaintByFlight.has(flight)) return aircraftPaintByFlight.get(flight);

    const code = flight.airlineCode ?? flight.callsign?.slice(0, 3);
    let paint = commercialAirframePaint[code];
    if (flight.kind === 'ga' || (code === 'KLM' && flight.type === 'B77W')) {
      // A registration or callsign keeps its paint through handoff and collision replay.
      let hash = 2166136261;
      for (const character of flight.callsign || flight.id || flight.type || '') {
        hash = Math.imul(hash ^ character.charCodeAt(0), 16777619);
      }
      const index = hash >>> 0;
      if (flight.kind === 'ga') paint = generalAviationPaint[index % generalAviationPaint.length];
      else if (index % 8 === 0) paint = orangePridePaint;
    }
    if (!paint) {
      aircraftPaintByFlight.set(flight, undefined);
      return undefined;
    }

    if (!aircraftPaintPalettes.has(paint)) {
      const { title, ...colors } = paint;
      const { hull = '#f6f7f5', wing = '#b6c2cb', tail = hull } = colors;
      const regions = {
        hull, wing, tail, belly: hull, stripe: hull, nose: hull, rear: hull,
        engine: hull, stabilizer: wing, flap: wing, winglet: paint.tailTop ?? tail,
        tailBand: tail, tailTop: tail, ...colors
      };
      aircraftPaintPalettes.set(paint, { title, shades: Object.fromEntries(Object.entries(regions)
        .map(([material, color]) => [material, aircraftShades(color)])) });
    }
    const palette = aircraftPaintPalettes.get(paint);
    aircraftPaintByFlight.set(flight, palette);
    return palette;
  }

  function aircraftFrame(frames, flight, model, bank) {
    const roll = clamp(bank, -45, 45) * radians;
    const heading = (flight.heading || 0) * radians + viewRotation;
    const lift = isAirborne(flight) ? 1.5 : 0;
    const cached = frames.get(flight);
    // Recomputing a bearing along a straight taxi segment can change its last
    // few decimals. Keep the projected mesh through that floating-point noise.
    if (cached?.model === model && cached.lift === lift &&
        Math.abs(cached.heading - heading) < 1e-9 && Math.abs(cached.roll - roll) < 1e-9) return cached;

    const mesh = aircraftMesh(model);
    const sunX = -0.43;
    const sunY = -0.32;
    const sunZ = 0.84;
    const cosRoll = Math.cos(roll);
    const sinRoll = Math.sin(roll);
    const cosHeading = Math.cos(heading);
    const sinHeading = Math.sin(heading);
    const project = ([x, y, z]) => {
      const across = x * cosRoll + z * sinRoll;
      const up = z * cosRoll - x * sinRoll;
      const away = across * sinHeading + y * cosHeading;
      const horizontal = across * cosHeading - y * sinHeading;
      // Project the airframe onto the ground along the sun rays, including the
      // raised tail and banked wings. Allow more ground clearance in flight.
      const height = up + lift * 3;
      return {
        x: horizontal,
        y: away * groundDepth - (up + lift) * heightDepth,
        depth: away * heightDepth + up * groundDepth,
        shadowX: horizontal - height * sunX / sunZ,
        shadowY: (away - height * sunY / sunZ) * groundDepth + lift * heightDepth * 2
      };
    };
    // Transform the sun direction into model space once for all face shading.
    const lightAcross = sunX * cosHeading + sunY * sinHeading;
    const lightX = lightAcross * cosRoll - sunZ * sinRoll;
    const lightY = sunY * cosHeading - sunX * sinHeading;
    const lightZ = lightAcross * sinRoll + sunZ * cosRoll;
    const projected = mesh.points.map(project);
    const silhouette = new Path2D();
    const shadow = new Path2D();
    const visible = [];
    for (const { indices, normal, material } of mesh.faces) {
      const first = projected[indices[0]];
      const diffuse = normal[0] * lightX + normal[1] * lightY + normal[2] * lightZ;
      if (diffuse > 0) {
        shadow.moveTo(first.shadowX, first.shadowY);
        for (let i = 1; i < indices.length; i++) shadow.lineTo(projected[indices[i]].shadowX, projected[indices[i]].shadowY);
        shadow.closePath();
      }
      const eye = (normal[0] * cosRoll + normal[2] * sinRoll) * sinHeading + normal[1] * cosHeading;
      if (eye * heightDepth + (normal[2] * cosRoll - normal[0] * sinRoll) * groundDepth <= 0) continue;
      const face = new Path2D();
      face.moveTo(first.x, first.y);
      let depth = first.depth;
      for (let index = 1; index < indices.length; index++) {
        const point = projected[indices[index]];
        face.lineTo(point.x, point.y);
        depth += point.depth;
      }
      face.closePath();
      silhouette.addPath(face);
      // A pod can straddle several wing panels. Keep its aft section underneath
      // even when a long face's centre sorts closer to the camera than a flap.
      const bias = material === 'exhaust' ? 2 : material === 'engine' ? 0.75 : 0;
      const shade = Math.round((diffuse + 0.6) * 5) - (material === 'flap' ? 2 : 0);
      visible.push({ face, depth: depth / indices.length - bias, material, shade: clamp(shade, 0, 8) });
    }
    visible.sort((a, b) => a.depth - b.depth);
    const frame = { heading, roll, lift, model, mesh, project, silhouette, shadow, visible,
      sprite: cached?.sprite, spin: cached?.spin };
    frames.set(flight, frame);
    return frame;
  }
  const isAirborne = flight => airStatuses.has(flight.status) || flight.altitude > 10;
  const usesRunwayLights = flight => flight.status === 'taking-off' || flight.status === 'landing';
  const groundBeamReach = flight => usesRunwayLights(flight) ? 33 : flight.speed > 0 && flight.status !== 'pushing-back' ? 23 : 0;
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
    if (flight.groundIncident) return flight.groundIncident.kind === 'stand-return' ? disruptions.standReturn : disruptions.runwayExcursion;
    if (flight.diversion) return disruptions.diversion;
    if (flight.fuelWarning && flight.altitude > 0) return disruptions.minimumFuel;
    if (flight.wakeEncounter) return disruptions.wake;
    if (flight.status !== 'going-around') return null;
    if (flight.missedApproachReason) return disruptions.missedApproach;
    return Number.isFinite(flight.goAroundAt) ? disruptions.goAround : null;
  }

  function flightAlertLabel({ flight, warning, emergency, disruption }) {
    if (warning) return 'COLLISION ALERT';
    if (disruption === disruptions.diversion) {
      return flight.diversion?.icao ? `DIVERT ${flight.diversion.icao}` : disruptions.diversion.label;
    }
    if (flight.groundIncident?.title && flight.groundIncident.kind !== 'stand-return') {
      return flight.groundIncident.title.toUpperCase();
    }
    if (flight.response) {
      if (flight.response.phase === 'stopped') return 'EMERGENCY STOP';
      return flight.response.phase === 'escorting' ? 'UNDER ESCORT' : 'WAITING FOR STAND';
    }
    if (emergency) {
      if (flight.emergency?.status === 'expired') return 'EMERGENCY OVERDUE';
      return flight.diversion ? 'EMERGENCY DIVERSION' : 'EMERGENCY';
    }
    return disruption?.label;
  }

  function segmentProgress(point, start, end) {
    const dx = end.x - start.x;
    const dy = end.y - start.y;
    const lengthSquared = dx * dx + dy * dy;
    return lengthSquared ? clamp(((point.x - start.x) * dx + (point.y - start.y) * dy) / lengthSquared, 0, 1) : 0;
  }

  function distanceToSegment(point, start, end) {
    const progress = segmentProgress(point, start, end);
    return Math.hypot(point.x - start.x - (end.x - start.x) * progress, point.y - start.y - (end.y - start.y) * progress);
  }

  // Compare the stand or taxi position with its nearest wall. A single depth
  // for the whole building would put opposite sides of a long pier in one layer.
  function behindBuilding(point, footprint) {
    let nearest = Infinity;
    let behind = false;
    for (let i = 0; i < footprint.length; i++) {
      const a = footprint[i], b = footprint[(i + 1) % footprint.length];
      const t = segmentProgress(point, a, b);
      const dx = point.x - (a.x + (b.x - a.x) * t);
      const dy = point.y - (a.y + (b.y - a.y) * t);
      const squared = dx * dx + dy * dy;
      if (squared >= nearest) continue;
      nearest = squared;
      behind = dy < dx * buildingLean;
    }
    return behind;
  }

  function footprintBounds(points) {
    let left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity;
    for (const { x, y } of points) {
      left = Math.min(left, x);
      top = Math.min(top, y);
      right = Math.max(right, x);
      bottom = Math.max(bottom, y);
    }
    return { left, top, right, bottom };
  }

  const buildingFootprint = ({ x, y }, width, depth) => [
    { x: x - width / 2, y: y - depth / 2 }, { x: x + width / 2, y: y - depth / 2 },
    { x: x + width / 2, y: y + depth / 2 }, { x: x - width / 2, y: y + depth / 2 }
  ];

  const raisedPoint = ({ x, y }, rise) => ({ x: x + rise * buildingLean, y: y - rise });

  function insidePolygon(point, points) {
    let inside = false;
    for (let index = 0; index < points.length; index++) {
      const a = points[index];
      const b = points[(index + 1) % points.length];
      if ((a.y > point.y) === (b.y > point.y)) continue;
      const crossing = a.x + (b.x - a.x) * (point.y - a.y) / (b.y - a.y);
      if (point.x < crossing) inside = !inside;
    }
    return inside;
  }

  function placeWindsocks(airport, span) {
    const { bounds, coastline } = airport;
    const field = { left: bounds.minX, right: bounds.maxX, top: bounds.minY, bottom: bounds.maxY };
    const margin = span * 0.014;
    const strips = airport.runways.filter(({ ends }) => ends.length === 2 && distance(...ends) > 0);
    const paving = strips.map(runway => ({
      start: runway.ends[0], end: runway.ends[1], clearance: (runway.widthWorld || span * 0.009) * 0.7
    }));
    for (const { points = [] } of airport.taxiways ?? []) {
      for (let index = 1; index < points.length; index++) {
        paving.push({ start: points[index - 1], end: points[index], clearance: span * 0.004 });
      }
    }
    for (const { start, end, width } of airport.links ?? []) paving.push({ start, end, clearance: width / 2 });
    const buildings = (airport.terminals ?? []).filter(({ points }) => points?.length).map(({ points }) => footprintBounds(points));
    const sites = [];
    const clear = point => contains(field, point, -margin)
      && (!coastline || coastline.length < 3 || insidePolygon(point, coastline))
      && paving.every(({ start, end, clearance }) => distanceToSegment(point, start, end) > clearance + margin)
      && buildings.every(bounds => !contains(bounds, point, margin))
      && (airport.gates ?? []).every(gate => distance(gate, point) > margin)
      && sites.every(site => distance(site, point) > span * 0.024);

    for (const { ends, widthWorld = span * 0.009 } of strips) {
      const length = distance(...ends);
      for (const [index, threshold] of ends.entries()) {
        const heading = headingTo(threshold, ends[1 - index]);
        const candidates = [0.15, 0.22, 0.30, 0.09, 0.36].flatMap(fraction => {
          const shoulder = extendHeading(threshold, heading, length * fraction);
          return [0.028, 0.036, 0.046, 0.056, 0.068].flatMap(gap => {
            const offset = widthWorld / 2 + span * gap;
            return [extendHeading(shoulder, heading + 90, offset), extendHeading(shoulder, heading - 90, offset)];
          });
        });
        const site = candidates.find(clear);
        if (site) sites.push(site);
      }
    }
    return sites;
  }

  // Enclose the built footprint, keeping a chamfered margin around exposed corners.
  function pavedBoundary(points, margin) {
    const corners = [[-1, -0.5], [-0.5, -1], [0.5, -1], [1, -0.5], [1, 0.5], [0.5, 1], [-0.5, 1], [-1, 0.5]];
    return convexHull(points.flatMap(point => corners.map(([dx, dy]) => ({
      x: point.x + dx * margin, y: point.y + dy * margin
    }))));
  }

  function convexHull(points) {
    const sorted = points.sort((a, b) => a.x - b.x || a.y - b.y);
    const half = sequence => {
      const chain = [];
      for (const point of sequence) {
        while (chain.length > 1) {
          const a = chain.at(-2);
          const b = chain.at(-1);
          if ((b.x - a.x) * (point.y - a.y) > (b.y - a.y) * (point.x - a.x)) break;
          chain.pop();
        }
        chain.push(point);
      }
      chain.pop();
      return chain;
    };
    return half(sorted).concat(half(sorted.reverse()));
  }

  function perimeterTrees(perimeter, runways, span) {
    const trees = [];
    const unit = span / 1000;
    // Small groups beyond the fence, leaving the extended runway axes open.
    for (const [index, a] of perimeter.entries()) {
      const b = perimeter[(index + 1) % perimeter.length];
      const length = distance(a, b) / unit;
      for (let along = 35 + (index * 29) % 83; along < length - 18; along += 96 + (along * 7) % 107) {
        const x = a.x + (b.x - a.x) * along / length;
        const y = a.y + (b.y - a.y) * along / length;
        if (runways.some(({ ends: [p, q] }) => p && q &&
          Math.abs((x - p.x) * (q.y - p.y) - (y - p.y) * (q.x - p.x)) < 39 * unit * distance(p, q))) continue;
        const count = 5 + (along + index) % 7;
        const dx = (b.x - a.x) / length, dy = (b.y - a.y) / length;
        for (let i = 0; i < count; i++) {
          const depth = 15 + 7 * Math.sin(i * 4 + index);
          const shift = (i - count / 2) * 4;
          trees.push({ x: x + dy * depth + dx * shift, y: y - dx * depth + dy * shift,
            radius: (3.6 + 1.6 * Math.sin(along + i * 2)) * unit });
        }
      }
    }
    return trees.sort((a, b) => projectDirection(a.x, a.y).y - projectDirection(b.x, b.y).y);
  }

  function standHeading(gate) {
    // Open the painted bay toward the connector, even when pushback is angled.
    return gate.taxiwayEntry && distance(gate.taxiwayEntry, gate) > 0.01
      ? headingTo(gate.taxiwayEntry, gate) : gate.heading || 0;
  }

  // Panning doesn't change the order of taxiways or their longest segments.
  // Store projected lengths at unit scale and only position visible candidates.
  function taxiwayLabelSites(taxiways) {
    const sites = [];
    for (const { id, points } of taxiways) {
      if (!id || points.length < 2) continue;
      const segments = [];
      let length = 0;
      for (let i = 1; i < points.length; i++) {
        const start = points[i - 1], end = points[i];
        const delta = projectDirection(end.x - start.x, end.y - start.y);
        const span = Math.hypot(delta.x, delta.y);
        length += span;
        segments.push({ start, end, delta, length: span });
      }
      sites.push({ id: String(id), length, segments: segments.sort((a, b) => b.length - a.length) });
    }
    return sites.sort((a, b) => b.length - a.length);
  }

  function airfieldGeometry(airport, span) {
    const { gates = [], terminals = [], taxiways = [], runways } = airport;
    const primary = runways.reduce((best, strip) => strip.ends.length === 2 &&
      (!best || distance(...strip.ends) > distance(...best.ends)) ? strip : best, null);
    const [start, end] = primary?.ends ?? [];
    const angle = primary ? Math.atan2(end.y - start.y, end.x - start.x) : 0;
    const sites = [...runways.flatMap(strip => strip.ends), ...taxiways.flatMap(taxi => taxi.points),
      ...terminals.flatMap(building => building.points), ...gates];
    const perimeter = primary ? pavedBoundary(sites, span * 0.043) : [];

    // Group gates by their nearest concourse. A remote stand still gets its own pad.
    const aprons = terminals.filter(({ points, type }) => points?.length && (!type || type === 'terminal'))
      .map(({ points }) => ({ points, stands: [] }));
    const pads = [];
    for (const gate of gates) {
      let nearest;
      let gap = span * 0.075;
      for (const apron of aprons) {
        const { points } = apron;
        for (const [index, point] of points.entries()) {
          const d = distanceToSegment(gate, point, points[(index + 1) % points.length]);
          if (d < gap) {
            gap = d;
            nearest = apron;
          }
        }
      }
      const pad = gate.taxiwayEntry ? [gate, gate.taxiwayEntry] : [gate];
      if (nearest) nearest.stands.push(...pad);
      else pads.push(pavedBoundary(pad, span * 0.012));
    }
    for (const { points, stands } of aprons) {
      // Include only the passenger side of long terminals in the apron expansion.
      const corners = stands.flatMap(stand => buildingFootprint(stand, span * 0.017, span * 0.017));
      pads.push(pavedBoundary([...points, ...corners], span * 0.003));
    }
    // Keep floodlight masts clear of service lanes as well as taxiways.
    const apronLights = gates.map(gate => extendHeading(gate, standHeading(gate) + 70, span * 0.0104))
      .filter(site => !taxiways.some(({ stand, points }) => !stand && points.some((p, i) =>
        i && distanceToSegment(site, points[i - 1], p) < span * 0.006)));
    return { angle, perimeter, pads, apronLights, trees: perimeterTrees(perimeter, runways, span),
      labelSites: taxiwayLabelSites(taxiways),
      junctions: global.AirstrySimulation.buildTaxiGraph(taxiways, span / 1000) };
  }

  // The runway ends and their overlays follow the projected cross-runway axis.
  function orientRunway(context, angle) {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const skew = cos * sin * (groundDepth ** 2 - 1) / (sin ** 2 + (cos * groundDepth) ** 2);
    context.rotate(angle);
    context.transform(1, 0, skew, 1, 0, 0);
    return { cos, sin, skew };
  }

  const isElevatedLink = type => type === 'jet-bridge' || type === 'walkway-suspended';

  class AirstryMap {
    constructor(canvas, options = {}) {
      this.canvas = canvas;
      this.context = canvas.getContext('2d');
      // The tower can composite its static chart below the traffic. Previews
      // and replays still render into a single canvas.
      this.layered = Boolean(options.terrain);
      this.terrain = options.terrain ?? document.createElement('canvas');
      this.buildingMasks = [];
      this.onSelect = options.onSelect;
      this.onBackgroundClick = options.onBackgroundClick;
      this.onViewChange = options.onViewChange;
      this.onRedraw = options.onRedraw;
      this.onTaxiDestination = options.onTaxiDestination;
      this.onTaxiDestinationHover = options.onTaxiDestinationHover;
      this.onLandingClearance = options.onLandingClearance;
      this.onRunwayLabel = options.onRunwayLabel;
      this.onVector = options.onVector;
      this.onVectorCancel = options.onVectorCancel;
      this.getInsets = options.getInsets;
      this.getBounds = options.getBounds ?? (() => this.canvas.getBoundingClientRect());
      this.getRunwayCondition = options.getRunwayCondition;
      this.zoom = 1;
      this.offset = { x: 0, y: 0 };
      this.targets = [];
      this.destinationTargets = [];
      this.trails = new Map();
      this.aircraftFrames = new WeakMap();
      this.aircraftLabelMeasurements = new WeakMap();
      this.cursor = null;
      this.touches = new Map();
      this.pinch = null;
      this.hoveredTaxiDestination = null;
      this.constructionInput = null;
      this.constructionViewPending = false;
      this.canvas.addEventListener('pointerdown', event => this.pointerDown(event));
      this.canvas.addEventListener('pointermove', event => this.pointerMove(event));
      this.canvas.addEventListener('pointerup', event => this.pointerUp(event));
      // Radar taps are handled on pointerup. WebKit can send a second click
      // to a clearance button that just opened under the same finger.
      this.canvas.addEventListener('touchend', event => {
        if (event.cancelable) event.preventDefault();
      }, { passive: false });
      const cancelPointer = event => {
        if (!this.endTouch(event.pointerId) && this.cursor?.id === event.pointerId) this.cancelDrag();
      };
      this.canvas.addEventListener('pointercancel', cancelPointer);
      this.canvas.addEventListener('lostpointercapture', cancelPointer);
      this.canvas.addEventListener('pointerleave', () => {
        if (!this.cursor) {
          this.updatePointerTarget(null);
        }
      });
      this.canvas.addEventListener('wheel', event => {
        event.preventDefault();
        const position = this.eventPosition(event);
        this.zoomBy(Math.exp(-clamp(event.deltaY, -180, 180) * 0.002), position);
        if (this.constructionInput) this.constructionZoomPosition = position;
      }, { passive: false });
    }

    setAirport(airport, { preserveView = false } = {}) {
      if (this.airport === airport) return;
      this.releaseCameraLayer();
      const keepView = preserveView && this.airport;
      this.airport = airport;
      this.clearTaxiTargetFocus();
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
      this.windsockSites = placeWindsocks(airport, this.worldSpan);
      this.airfield = airfieldGeometry(airport, this.worldSpan);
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
      if (keepView) {
        this.heldFitScale ??= this.fitScale;
        this.terrainKey = null;
        return;
      }
      this.gridCenter = this.airportCenter;
      this.usableArea = null;
      this.trails.clear();
      this.resetView();
    }

    resetView() {
      this.releaseCameraLayer();
      this.cancelVector();
      this.clearCameraFocus();
      this.center = this.airportCenter;
      this.zoom = 1;
      this.heldFitScale = undefined;
      this.offset = { x: 0, y: 0 };
      this.invalidateView();
    }

    focusFlight(flight) {
      if (!hasPosition(flight)) return;
      this.clearCameraFocus();
      this.flightFocus = { id: flight.id };
    }

    focusCinematicFlight(flight) {
      if (!hasPosition(flight)) return;
      if (this.vectorAim?.flight.id !== flight.id) this.cancelVector();
      this.clearCameraFocus();
      this.flightFocus = { id: flight.id, cinematic: true, zoom: Math.max(this.zoom, cinematicZoom) };
    }

    clearCinematicFocus() {
      if (this.flightFocus?.cinematic) this.clearCameraFocus();
    }

    focusIncident(incident) {
      if (!hasPosition(incident) && !hasPosition(incident?.vehicle)) return;
      this.cancelVector();
      this.clearCameraFocus();
      this.incidentFocus = { incident, zoom: Math.max(this.zoom, incidentZoom) };
    }

    focusMilitaryExercise(exercise) {
      if (!hasPosition(exercise) || !this.usableArea) return;
      this.cancelVector();
      this.clearCameraFocus();
      const { left, right, top, bottom } = this.usableArea;
      const extent = Math.min(right - left, bottom - top);
      const fit = 0.38 * extent / (exercise.radius * this.layoutFitScale);
      this.exerciseFocus = { exercise, zoom: clamp(fit, 0.2, Math.max(1, this.zoom)) };
    }

    updateFlightFocus(flight, delta, reducedMotion) {
      const focus = this.flightFocus;
      if (!focus) return;
      if (!hasPosition(flight) || flight.id !== focus.id) {
        if (focus.cinematic) this.clearCinematicFocus();
        else this.flightFocus = null;
        return;
      }
      if (this.cursor || (this.vectorAim && !this.vectorAim.waitingForCamera)) return;
      const needsCentering = focus.cinematic && !focus.centered;
      const needsTravel = needsCentering || focus.travel || !this.visibleFlightPosition(flight, cameraEdgeMargin);
      if (needsTravel && !this.advanceCamera(focus, flight, focus.zoom ?? this.zoom, delta, reducedMotion)) return;
      if (needsCentering) focus.centered = true;
      if (!focus.cinematic && !this.vectorAim) this.flightFocus = null;
    }

    updateIncidentFocus(incident, delta, reducedMotion) {
      const focus = this.incidentFocus;
      if (!focus) return;
      if (focus.incident !== incident) {
        this.clearCameraFocus();
        return;
      }
      const point = hasPosition(incident) ? incident : incident.vehicle;
      if (!this.cursor && this.advanceCamera(focus, point, focus.zoom, delta, reducedMotion)) {
        this.incidentFocus = null;
      }
    }

    updateExerciseFocus(exercise, delta, reducedMotion) {
      const focus = this.exerciseFocus;
      if (!focus) return;
      if (focus.exercise !== exercise || this.advanceCamera(focus, exercise, focus.zoom, delta, reducedMotion)) {
        this.exerciseFocus = null;
      }
    }

    advanceCamera(focus, point, zoom, delta, reducedMotion) {
      const { x: centerOffsetX, y: centerOffsetY } = unprojectDirection(
        this.width / 2 - this.screenCenter.x, this.height / 2 - this.screenCenter.y);
      const { left, top, right, bottom } = this.usableArea;
      const focusOffset = unprojectDirection((this.width - left - right) / 2, (this.height - top - bottom) / 2);
      const targetScale = this.layoutFitScale * zoom;
      const targetX = point.x + focusOffset.x / targetScale;
      const targetY = point.y + focusOffset.y / targetScale;
      if (focus.travel) {
        focus.travel.elapsed += delta;
      } else {
        const origin = this.getView();
        const panPixels = Math.hypot(origin.centerX - targetX, origin.centerY - targetY) * origin.scale;
        const fitPixels = Math.abs(Math.log(targetScale / origin.scale)) * 160;
        const pixels = Math.max(panPixels, fitPixels);
        const duration = pixels <= 0.5 ? 0 : Math.min(760, 260 + 165 * Math.log1p(pixels / 180));
        focus.travel = { origin, startZoom: this.zoom, elapsed: 0, duration };
        this.heldFitScale = undefined;
        this.offset = { x: 0, y: 0 };
      }

      const { origin, startZoom, elapsed, duration } = focus.travel;
      const progress = reducedMotion || !duration ? 1 : Math.min(1, elapsed / duration);
      const eased = progress * progress * (3 - 2 * progress);
      this.zoom = startZoom + (zoom - startZoom) * eased;
      this.scale = origin.scale + (targetScale - origin.scale) * eased;
      this.fitScale = this.scale / this.zoom;
      const x = origin.centerX + (targetX - origin.centerX) * eased - centerOffsetX / this.scale;
      const y = origin.centerY + (targetY - origin.centerY) * eased - centerOffsetY / this.scale;
      if (progress === 1) focus.travel = null;
      if (x !== this.center.x || y !== this.center.y) {
        this.center = { x, y };
        this.cameraMoved();
      }
      return progress === 1;
    }

    get cameraInTransit() {
      return Boolean(this.flightFocus?.travel || this.incidentFocus?.travel || this.exerciseFocus?.travel);
    }

    clearCameraFocus() {
      if (this.cameraInTransit && this.fitScale !== this.layoutFitScale) this.heldFitScale = this.fitScale;
      this.flightFocus = null;
      this.incidentFocus = null;
      this.exerciseFocus = null;
    }

    flightAreaAt(point) {
      if (!this.flightAreas) return this.usableArea;
      // Overlapping rectangles let labels span the seam between the main
      // chart and the open part of the dock. Prefer the most room on all sides.
      let best, score = -Infinity;
      for (const area of this.flightAreas) {
        const dx = Math.min(point.x - area.left, area.right - point.x);
        const dy = Math.min(point.y - area.top, area.bottom - point.y);
        const room = dx < 0 && dy < 0 ? -Math.hypot(dx, dy) : Math.min(dx, dy);
        if (room > score) {
          best = area;
          score = room;
        }
      }
      return best;
    }

    visibleFlightPosition(flight, margin) {
      if (!hasPosition(flight) || !this.usableArea || !this.scale) return null;
      const point = this.project(flight);
      const area = this.flightAreaAt(point);
      const { left, top, right, bottom } = area;
      const padding = Math.min(margin, (right - left) / 4, (bottom - top) / 4);
      return contains(area, point, -padding) ? point : null;
    }

    vectorOrigin(flight) {
      return this.visibleFlightPosition(flight, vectorMinimumLength);
    }

    startVector(flight) {
      if (!canVector(flight) || this.vectorAim || this.cursor) return false;
      const waitingForCamera = !this.visibleFlightPosition(flight, cameraEdgeMargin);
      const focus = this.flightFocus?.id === flight.id ? this.flightFocus : null;
      if (!focus || (!waitingForCamera && focus.travel)) this.focusFlight(flight);
      this.vectorAim = { flight, target: null, waitingForCamera };
      this.updatePointerTarget(null);
      return true;
    }

    cancelVector() {
      if (!this.vectorAim) return false;
      if (this.flightFocus?.id === this.vectorAim.flight.id && !this.flightFocus.cinematic) this.clearCameraFocus();
      this.vectorAim = null;
      if (this.cursor?.vector) {
        const { id } = this.cursor;
        this.cursor = null;
        if (this.canvas.hasPointerCapture(id)) this.canvas.releasePointerCapture(id);
      }
      this.updatePointerTarget(this.hoverPoint);
      this.onVectorCancel?.();
      this.onRedraw?.();
      return true;
    }

    zoomBy(factor, point = this.screenCenter || { x: 0, y: 0 }, destination = point) {
      if (this.vectorAim || !Number.isFinite(factor) || factor <= 0) return;
      const next = clamp(this.zoom * factor, 0.2, 5);
      const ratio = next / this.zoom;
      if (ratio === 1 && destination.x === point.x && destination.y === point.y) return;
      this.clearCameraFocus();
      const { x: centerX, y: centerY } = this.screenCenter || { x: 0, y: 0 };
      this.offset.x = destination.x - centerX - (point.x - centerX - this.offset.x) * ratio;
      this.offset.y = destination.y - centerY - (point.y - centerY - this.offset.y) * ratio;
      this.zoom = next;
      this.clampOffset();
      this.cameraMoved();
    }

    panBy(x, y) {
      if (this.vectorAim) return;
      this.clearCameraFocus();
      const previousX = this.offset.x;
      const previousY = this.offset.y;
      this.offset.x += x;
      this.offset.y += y;
      this.clampOffset();
      if (this.offset.x !== previousX || this.offset.y !== previousY) this.cameraMoved();
    }

    cameraMoved() {
      // Only keep the extra canvas for the duration of a gesture. Request a
      // final native-resolution frame even when the tower is paused.
      if (!this.constructionInput) {
        clearTimeout(this.cameraTimer);
        this.cameraTimer = setTimeout(() => {
          this.releaseCameraLayer();
          this.terrainKey = null;
          this.onRedraw?.();
        }, 140);
      }
      this.invalidateView();
    }

    releaseCameraLayer() {
      clearTimeout(this.cameraTimer);
      this.cameraTimer = undefined;
      if (!this.cameraLayer) return;
      this.cameraLayer.canvas.width = this.cameraLayer.canvas.height = 0;
      this.cameraLayer = null;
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
      this.onRedraw?.();
    }

    setConstruction(input) {
      if (this.constructionInput === input) return;
      this.releaseCameraLayer();
      this.cancelVector();
      this.clearCameraFocus();
      this.heldFitScale = this.fitScale;
      this.constructionViewPending = true;
      this.constructionInput = input;
      this.terrainKey = null;
      this.constructionZoomPosition = null;
      this.cancelDrag();
    }

    constructionItemAt(point, items, dimensions) {
      const tolerance = 8 / this.scale;
      return items.findLast(item => {
        const { width, height } = dimensions(item.type, item.rotation);
        if (item.end) {
          const radius = Math.max(width * (isElevatedLink(item.type) ? 0.58 : 0.5), tolerance);
          const [start, end] = this.airportLinkRoof(item);
          return distanceToSegment(point, start, end) <= radius || distanceToSegment(point, item.start, item.end) <= radius;
        }
        if (item.type === 'tower') {
          const rise = this.controlTowerRise(width, height);
          const cab = raisedPoint(item.start, rise * 0.92);
          if (Math.abs(point.x - cab.x) <= Math.max(width * 0.56, tolerance)
            && Math.abs(point.y - cab.y) <= Math.max(height * 0.56, tolerance)) return true;
          if (distanceToSegment(point, item.start, cab) <= Math.max(width / 5, tolerance / 2)) return true;
        }
        if (Math.abs(point.x - item.start.x) <= Math.max(width / 2, tolerance)
          && Math.abs(point.y - item.start.y) <= Math.max(height / 2, tolerance)) return true;
        if (item.type === 'tower' || item.type === 'gate' || item.type.startsWith('parking-')) return false;
        const footprint = buildingFootprint(item.start, width, height);
        const bounds = footprintBounds(footprint);
        const lift = this.terminalLift(bounds, item.type === 'terminal');
        const roof = footprint.map(vertex => raisedPoint(vertex, -lift.y));
        if (insidePolygon(point, roof)) return true;
        return footprint.some((vertex, index) => {
          const next = (index + 1) % footprint.length;
          return insidePolygon(point, [vertex, footprint[next], roof[next], roof[index]]);
        });
      });
    }

    revealConstructionPoint(point) {
      if (!this.usableArea || !this.scale) return;
      const { x, y } = this.project(point);
      const { left, top, right, bottom } = this.usableArea;
      const padding = Math.min(16, (right - left) / 4, (bottom - top) / 4);
      const dx = clamp(x, left + padding, right - padding) - x;
      const dy = clamp(y, top + padding, bottom - padding) - y;
      if (dx || dy) this.panBy(dx, dy);
    }

    eventPosition(event) {
      const bounds = this.getBounds();
      return { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
    }

    targetAt(point, padding = 0) {
      const label = this.targets.find(target => target.label && contains(target.label, point));
      if (label) return label;
      const destination = this.destinationTargets.find(target => !target.waypoint && contains(target, point));
      if (destination) return destination;
      let waypoint;
      for (const target of this.destinationTargets) {
        if (target.waypoint && contains(target, point) && (!waypoint || distance(point, target) < distance(point, waypoint))) {
          waypoint = target;
        }
      }
      if (waypoint) return waypoint;
      // A direct hit on a runway label takes priority over a nearby aircraft symbol.
      const runwayLabel = this.runwayEditing && this.runwayLabelAt(point, 0);
      if (runwayLabel) return runwayLabel;
      let nearest;
      let best = Infinity;
      for (const target of this.targets) {
        const range = distance(point, target);
        if (range <= best && (range <= aircraftRingRadius || this.hitsAircraftModel(point, target, range))) {
          nearest = target;
          best = range;
        }
      }
      const hit = nearest || (padding ? this.destinationTargets.find(target => contains(target, point, padding)) : undefined);
      if (hit || (!this.vectorAim && !this.runwayEditing)) return hit;
      // Clicking a runway label should never issue a heading when landing is unavailable.
      return this.runwayLabelAt(point, padding);
    }

    hitsAircraftModel(point, target, range) {
      const model = target.aircraftShape;
      if (!model || range > aircraftRingRadius * this.zoom) return false;
      // Keep the normal tap radius even when a roof covers the centre of a
      // small aircraft. Beyond it only visible parts of the model count.
      if (model.maskedBy?.some(part => insidePolygon(point, part.points))) return false;
      const { context } = this;
      context.save();
      context.resetTransform();
      const hit = context.isPointInPath(model.silhouette, (point.x - target.x) / model.size, (point.y - target.y) / model.size);
      context.restore();
      return hit;
    }

    runwayLabelAt(point, padding) {
      return this.surfaceLabels?.find(label => label.destination?.kind === 'runway' && contains(label, point, padding));
    }

    updatePointerTarget(position) {
      this.hoverPoint = position;
      if (this.constructionInput) {
        this.canvas.style.cursor = 'crosshair';
        this.constructionInput.onHover?.(position ? this.unproject(position) : null);
        return;
      }
      const target = position && this.targetAt(position);
      const aiming = this.vectorAim;
      const destination = aiming || this.runwayEditing ? null : target?.destination || null;
      let cursor = target ? 'pointer' : 'grab';
      if (aiming) {
        this.setVectorTarget(aiming.waitingForCamera || target ? null : position);
        if (!target) cursor = aiming.waitingForCamera ? 'progress' : 'crosshair';
        else if (target.destination && !target.landingFlightId) cursor = 'default';
      }
      if (this.canvas.style.cursor !== cursor) this.canvas.style.cursor = cursor;
      if (position || !this.focusedTaxiTargetKey) this.setHoveredTaxiDestination(destination);
    }

    setVectorTarget(point) {
      const previous = this.vectorAim.target;
      if (point?.x === previous?.x && point?.y === previous?.y) return;
      this.vectorAim.target = point;
      this.onRedraw?.();
    }

    setHoveredTaxiDestination(destination) {
      if (sameDestination(destination, this.hoveredTaxiDestination)) return;
      this.hoveredTaxiDestination = destination;
      this.onTaxiDestinationHover?.(destination);
    }

    focusedTaxiDestination() {
      if (!this.focusedTaxiTargetKey) return null;
      return this.destinationTargets.find(target => !target.landingFlightId
        && taxiTargetKey(target.destination) === this.focusedTaxiTargetKey)?.destination ?? null;
    }

    cycleTaxiTarget(step) {
      const visible = new Map();
      for (const target of this.destinationTargets) {
        const key = taxiTargetKey(target.destination);
        if (!target.landingFlightId && !visible.has(key)) visible.set(key, target);
      }
      const targets = [...visible.values()].sort((a, b) => a.x - b.x || a.y - b.y);
      if (!targets.length) return null;
      const current = targets.findIndex(target => taxiTargetKey(target.destination) === this.focusedTaxiTargetKey);
      const index = current < 0 ? (step < 0 ? targets.length - 1 : 0) : (current + step + targets.length) % targets.length;
      const { destination } = targets[index];
      this.hoverPoint = null;
      this.focusedTaxiTargetKey = taxiTargetKey(destination);
      this.setHoveredTaxiDestination(destination);
      return destination;
    }

    clearTaxiTargetFocus() {
      if (!this.focusedTaxiTargetKey) return;
      this.focusedTaxiTargetKey = undefined;
      this.setHoveredTaxiDestination(null);
    }

    samplePinch() {
      const points = this.touches.values();
      const first = points.next().value;
      const second = points.next().value;
      return {
        center: { x: (first.x + second.x) / 2, y: (first.y + second.y) / 2 },
        span: Math.max(1, distance(first, second))
      };
    }

    endTouch(id) {
      if (!this.touches.delete(id) || !this.pinch) return false;
      if (this.touches.size >= 2) this.pinch = this.samplePinch();
      else if (!this.touches.size) this.pinch = null;
      // Lifting a finger after a pinch must not send a tap to the radar.
      return true;
    }

    pointerDown(event) {
      if (event.button !== 0) return;
      const position = this.eventPosition(event);
      if (event.pointerType === 'touch') {
        this.touches.set(event.pointerId, position);
        if (this.touches.size >= 2) {
          this.cursor = null;
          this.cancelVector();
          this.clearTaxiTargetFocus();
          this.clearCameraFocus();
          this.pinch = this.samplePinch();
          this.updatePointerTarget(null);
          this.canvas.setPointerCapture(event.pointerId);
          return;
        }
      }
      if (this.cursor) return;
      this.clearTaxiTargetFocus();
      const target = this.constructionInput ? null : this.targetAt(position, event.pointerType === 'touch' ? 5 : 0);
      const vector = this.vectorAim && !this.vectorAim.waitingForCamera && this.vectorOrigin(this.vectorAim.flight);
      this.cursor = { id: event.pointerId, start: position, last: position, dragged: false, target, vector: Boolean(vector) };
      this.updatePointerTarget(position);
      this.canvas.setPointerCapture(event.pointerId);
    }

    pointerMove(event) {
      this.clearTaxiTargetFocus();
      const position = this.eventPosition(event);
      if (this.touches.has(event.pointerId)) {
        this.touches.set(event.pointerId, position);
        if (this.pinch) {
          if (this.touches.size >= 2) {
            const next = this.samplePinch();
            this.zoomBy(next.span / this.pinch.span, this.pinch.center, next.center);
            this.pinch = next;
          }
          return;
        }
      }
      const cursor = this.cursor;
      if (!cursor) {
        this.updatePointerTarget(event.pointerType === 'touch' ? null : position);
        return;
      }
      if (cursor.id !== event.pointerId || (!cursor.dragged && distance(position, cursor.start) < 5)) return;
      if (cursor.vector) {
        cursor.dragged = true;
        this.setVectorTarget(position);
        this.canvas.style.cursor = 'crosshair';
        return;
      }
      if (!cursor.dragged) this.updatePointerTarget(null);
      cursor.dragged = true;
      this.panBy(position.x - cursor.last.x, position.y - cursor.last.y);
      cursor.last = position;
      this.canvas.style.cursor = 'grabbing';
    }

    pointerUp(event) {
      if (this.endTouch(event.pointerId)) return;
      const cursor = this.cursor;
      if (cursor?.id !== event.pointerId) return;
      const position = this.eventPosition(event);
      const clicked = !cursor.dragged && distance(position, cursor.start) < 5;
      if (this.constructionInput) {
        this.cursor = null;
        const point = clicked && this.unproject(position);
        if (point) this.constructionInput.onPoint?.(point);
        this.updatePointerTarget(event.pointerType === 'touch' ? null : position);
        return;
      }
      const padding = event.pointerType === 'touch' ? 5 : 0;
      const target = clicked ? this.targetAt(position, padding) : null;
      const { destination: start, landingFlightId } = cursor.target || {};
      this.cursor = null;
      if (target?.destination) {
        if (sameDestination(start, target.destination) && landingFlightId === target.landingFlightId) {
          if (landingFlightId) this.onLandingClearance?.(landingFlightId, target.destination.id);
          else if (this.runwayEditing && target.destination.kind === 'runway') this.onRunwayLabel(target);
          else if (!this.vectorAim) this.onTaxiDestination?.(target.destination);
        }
      } else if (target && !start && (!cursor.vector || cursor.target?.id === target.id)) {
        this.onSelect?.(target.id);
      } else if (cursor.vector && (!clicked || (!cursor.target && !target))) {
        const flight = this.vectorAim.flight;
        const origin = this.vectorOrigin(flight);
        if (origin && distance(origin, position) >= vectorMinimumLength) {
          this.vectorAim = null;
          this.onVector?.(flight.id, headingTo(flight, this.unproject(position)));
        }
      } else if (this.onBackgroundClick && clicked && !cursor.target && !target && !this.vectorAim
        && !this.runwayLabelAt(position, padding)) {
        this.onBackgroundClick();
      }
      this.updatePointerTarget(event.pointerType === 'touch' ? null : position);
    }

    cancelDrag() {
      this.touches.clear();
      this.pinch = null;
      if (this.cancelVector()) return;
      this.cursor = null;
      this.updatePointerTarget(null);
    }

    resize() {
      const bounds = this.getBounds();
      const width = Math.round(bounds.width);
      const height = Math.round(bounds.height);
      if (!width || !height) return false;
      const pixelRatio = Math.min(global.devicePixelRatio || 1, 2.5);
      if (width === this.width && height === this.height && pixelRatio === this.pixelRatio) return true;
      this.releaseCameraLayer();
      if ((this.constructionInput || this.constructionViewPending) && this.usableArea) {
        // Keep the same point centered when resizing the radar.
        this.offset.x += (width - this.width) / 2;
        this.offset.y += (height - this.height) / 2;
      }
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

    releaseBuffers() {
      this.releaseCameraLayer();
      this.canvas.width = this.canvas.height = 0;
      this.terrain.width = this.terrain.height = 0;
      this.buildingMasks = [];
      this.surfaceForeground = null;
      this.stopBarSprites = null;
      // The suspended tower retains its flights. Release their high-DPI
      // images here, even if those flight objects stay alive on the menu.
      for (const { flight } of this.targets) {
        const sprite = this.aircraftFrames.get(flight)?.sprite;
        if (sprite) sprite.width = sprite.height = 0;
      }
      this.targets = [];
      this.aircraftFrames = new WeakMap();
      this.pixelRatio = undefined;
      this.terrainKey = null;
    }

    updateUsableArea() {
      const aiming = this.vectorAim;
      if (aiming?.viewport?.width === this.width && aiming.viewport.height === this.height) return;
      const insets = this.getInsets?.(this.width, this.height) || {};
      const areas = insets.flightAreas?.filter(area => area.right - area.left >= 20 && area.bottom - area.top >= 20);
      this.flightAreas = areas?.length ? areas : null;
      const left = clamp(Number(insets.left) || 0, 0, this.width * 0.45);
      const top = clamp(Number(insets.top) || 0, 0, this.height * 0.45);
      const right = this.width - clamp(Number(insets.right) || 0, 0, this.width * 0.45);
      const minimumHeight = Math.min(110, this.height * 0.33);
      const dockTop = this.height - clamp(Number(insets.bottom) || 0, 0, this.height);
      const layoutBottom = Math.max(dockTop, top + minimumHeight);
      // Clearance changes where targets can be drawn while the map keeps its framing.
      const labelBottom = Math.min(dockTop, insets.clearanceTop ?? dockTop);
      const bottom = insets.clearanceTop == null ? layoutBottom : Math.max(labelBottom, top + 1);
      const previous = this.usableArea;
      const sameEdges = previous?.left === left && previous.top === top && previous.right === right;
      if (!sameEdges || previous.bottom !== bottom) {
        this.usableArea = { left, top, right, bottom };
        this.terrainKey = null;
      }
      if (this.runwayLabelBottom !== labelBottom) {
        this.runwayLabelBottom = labelBottom;
        this.terrainKey = null;
      }
      const firstAimFrame = aiming && !aiming.viewport;
      if (aiming) aiming.viewport = { width: this.width, height: this.height };
      const keepConstructionView = this.constructionInput || this.constructionViewPending;
      this.constructionViewPending = false;
      if (sameEdges && this.layoutBottom === layoutBottom) return;
      this.layoutBottom = layoutBottom;
      const center = { x: (left + right) / 2, y: (top + layoutBottom) / 2 };
      if ((keepConstructionView || firstAimFrame) && previous && this.fitScale && !this.cameraInTransit) {
        // Changing the panels can change the usable area while the map stays in place.
        this.heldFitScale = this.fitScale;
        this.offset.x += this.screenCenter.x - center.x;
        this.offset.y += this.screenCenter.y - center.y;
      } else {
        this.heldFitScale = undefined;
      }
      this.usableArea = { left, top, right, bottom };
      this.screenCenter = center;
      this.terrainKey = null;
    }

    getView() {
      if (!this.screenCenter || !this.scale) return null;
      const { width, height, pixelRatio, scale } = this;
      const center = this.unproject({ x: width / 2, y: height / 2 });
      return {
        width, height, pixelRatio, scale, projection: groundProjection,
        centerX: center.x, centerY: center.y, moving: this.cameraTimer !== undefined
      };
    }

    frameCollisionReplay(points) {
      const { left, right, top, bottom } = footprintBounds(points.map(point => projectDirection(point.x, point.y)));
      const area = this.usableArea;
      const horizontal = (area.right - area.left) * 0.68 / Math.max(right - left, 1);
      const vertical = (area.bottom - area.top) * 0.55 / Math.max(bottom - top, 1);
      this.zoom = clamp(Math.min(horizontal, vertical) / this.fitScale, 0.2, 5);
      this.scale = this.fitScale * this.zoom;
      this.center = unprojectDirection((left + right) / 2, (top + bottom) / 2);
      this.offset = { x: 0, y: 0 };
      this.terrainKey = null;
    }

    getTaxiDestinations(options = this.taxiOptions, canReach = () => true) {
      if (!this.airport || !options) return [];
      const destinations = new Map();
      for (const { destination } of this.surfaceLabels) {
        if (destination?.kind === 'taxiway' && taxiDestinationEligible(destination, options) && canReach(destination)) {
          destinations.set(destination.id, destination);
        }
      }
      for (const { destination } of this.taxiwayDestinations.values()) {
        if (!destinations.has(destination.id) && taxiDestinationEligible(destination, options) && canReach(destination)) {
          destinations.set(destination.id, destination);
        }
      }
      const activeRunways = runwayIds(options.runways ?? options.runway);
      const runwayDestinations = this.airport.runways.flatMap(item => item.ends)
        .filter(end => activeRunways.includes(end.id))
        .map(({ id, x, y }) => ({ kind: 'runway', id, x, y }))
        .filter(canReach);
      return [...destinations.values(), ...runwayDestinations];
    }

    taxiWaypointTargets(waypoints = []) {
      const targets = [];
      for (const destination of waypoints) {
        let { x, y } = this.project(destination);
        // When both directions are active one bar may serve two departures.
        // Separate the diamonds along their respective takeoff directions.
        if (destination.entryId && waypoints.some(other => other !== destination &&
            other.x === destination.x && other.y === destination.y)) {
          const { ends } = this.airport.runways.find(runway => runway.ends.some(end => end.id === destination.id));
          const from = this.project(ends.find(end => end.id === destination.id));
          const to = this.project(ends.find(end => end.id !== destination.id));
          const length = distance(from, to);
          x += (to.x - from.x) * 8 / length;
          y += (to.y - from.y) * 8 / length;
        }
        const area = this.usableArea;
        const radius = destination.entryId ? 9 : 7;
        if (x < area.left + radius || x > area.right - radius || y < area.top + radius || y > area.bottom - radius) continue;
        targets.push({ waypoint: true, destination, x, y, left: x - radius, right: x + radius, top: y - radius, bottom: y + radius });
      }
      return targets;
    }

    updateDestinationTargets(selectedFlightId, taxiDestinations, landing) {
      // The HUD replaces the clearance options when refreshed. The chart
      // replaces surfaceLabels whenever its camera or usable area changes.
      const previous = this.destinationLayout;
      if (previous && previous.labels === this.surfaceLabels && previous.flightId === selectedFlightId &&
          this.taxiOptions === taxiDestinations && previous.landing === landing) return;
      this.destinationLayout = { labels: this.surfaceLabels, flightId: selectedFlightId, landing };
      this.taxiOptions = taxiDestinations;
      const targets = this.destinationTargets = [];
      const landingDestinations = runwayIds(landing);
      if (this.constructionInput || (!taxiDestinations && !landingDestinations.length)) return;
      const waypoints = taxiDestinations?.waypoints;
      const waypointByName = new Map();
      if (waypoints) {
        for (const waypoint of waypoints) waypointByName.set(waypoint.id, waypoint);
      }
      for (const label of this.surfaceLabels) {
        const { destination } = label;
        if (selectedFlightId && destination?.kind === 'runway' && landingDestinations.includes(destination.id)) {
          targets.push({ ...label, landingFlightId: selectedFlightId });
        } else if (taxiDestinationEligible(destination, taxiDestinations)) {
          const waypoint = destination.kind === 'taxiway' && waypointByName.get(destination.id);
          targets.push(waypoint ? { ...label, destination: waypoint } : label);
        }
      }
      if (!taxiDestinations) return;
      const entries = this.taxiWaypointTargets(taxiDestinations.entries);
      // At overview scale a spur's ordinary taxi dot can sit inside its
      // departure diamond. Keep the label, and restore the dot as we zoom in.
      for (const dot of this.taxiWaypointTargets(waypoints)) {
        if (!entries.some(entry => (entry.x - dot.x) ** 2 + (entry.y - dot.y) ** 2 < 11 ** 2)) targets.push(dot);
      }
      targets.push(...entries);
    }

    render(state, selectedFlightId, {
      showLabels = true, showRoutes = true, basemap = 'diagram', snowCover = 0, theme = 'light', labelScales,
      taxiPreview, taxiDestinations, landingRunways, landingRunway, construction, replay, chartStyle = false,
      nightLighting = false, reducedMotion = false, freezeEffects = false, frameTime = global.performance.now()
    } = {}) {
      const airport = construction?.airport ?? state?.airport;
      if (!this.context || !state || !airport || !this.resize()) return;
      const delta = clamp(frameTime - (this.lastFrameTime ?? frameTime), 0, 50);
      this.lastFrameTime = frameTime;
      this.setAirport(airport, { preserveView: this.airport?.custom && airport.custom });
      this.updateUsableArea();
      const { left, top, right } = this.usableArea;
      const horizontalRoom = (right - left) * (this.width > 620 ? 0.89 : 0.92);
      const verticalRoom = (this.layoutBottom - top) * 0.88;
      const previousScale = this.scale;
      this.layoutFitScale = modelScale * Math.min(horizontalRoom / Math.max(this.fit.width, 1),
        verticalRoom / Math.max(this.fit.height, 1));
      if (!this.cameraInTransit) this.fitScale = this.heldFitScale ?? this.layoutFitScale;
      this.scale = this.fitScale * this.zoom;
      if (replay?.viewPoints) this.frameCollisionReplay(replay.viewPoints);
      this.clampOffset();
      const flights = state.flights.filter(flight => !completedStatuses.has(flight.status) && (!replay
        || replay.flightIds.includes(flight.id) || contains(this.usableArea, this.project(flight), -12)));
      const selected = flights.find(flight => flight.id === selectedFlightId);
      this.runwayEditing = Boolean(this.onRunwayLabel && !selectedFlightId && !this.constructionInput && !state.gameOver);
      if (this.vectorAim) {
        if (canVector(selected) && selected.id === this.vectorAim.flight.id) {
          this.vectorAim.flight = selected;
          if (!this.cursor && !this.visibleFlightPosition(selected, cameraEdgeMargin)) this.vectorAim.waitingForCamera = true;
        } else this.cancelVector();
      }
      if (!this.constructionInput) {
        const focused = this.flightFocus?.cinematic ? flights.find(flight => flight.id === this.flightFocus.id) : selected;
        this.updateFlightFocus(focused, delta, reducedMotion);
        this.updateIncidentFocus(state.airportIncident, delta, reducedMotion);
        this.updateExerciseFocus(state.militaryExercise, delta, reducedMotion);
      }
      if (this.scale !== previousScale) this.terrainKey = null;
      if (this.vectorAim?.waitingForCamera && !this.flightFocus?.travel
        && this.visibleFlightPosition(selected, cameraEdgeMargin)) {
        this.vectorAim.waitingForCamera = false;
        this.updatePointerTarget(null);
      }
      this.basemap = basemap;
      this.chartStyle = chartStyle;
      this.nightLighting = nightLighting && !construction;
      this.colors = theme === 'dark'
        ? (chartStyle ? chartDarkColors : darkColors)
        : (chartStyle ? chartLightColors : lightColors);
      this.labelScales = {
        taxiway: labelScale(labelScales?.taxiway), runway: labelScale(labelScales?.runway),
        aircraft: labelScale(labelScales?.aircraft), gate: labelScale(labelScales?.gate), place: labelScale(labelScales?.place)
      };
      const { taxiway, runway, gate, place } = this.labelScales;
      const active = state.activeRunways || {};
      const snow = Math.round(clamp(snowCover, 0, 1) * 20) / 20;
      const plow = state.snowPlow;
      const runwayDebris = state.runwayDebris ?? {};
      const maintenance = construction ? {} : state.runwayMaintenance ?? {};
      const closureThreshold = global.AirstrySimulation?.snowClosureThreshold ?? Infinity;
      const runwaySurfaces = this.airport.runways.map(({ ends }) => {
        const id = ends[0]?.id;
        const amount = state.runwaySnow?.[id] ?? 0;
        const condition = construction || !id ? 100 : state.runwayConditions?.[id] ?? this.getRunwayCondition?.(id) ?? 100;
        const plowing = Boolean(id && plow?.runway === id);
        const excursion = !construction && state.flights.some(flight => flight.groundIncident
          && flight.groundIncident.kind !== 'stand-return' && (flight.status === 'runway-excursion' || flight.response?.runwayOccupied)
          && ends.some(end => end.id === flight.runway));
        const closure = excursion ? this.colors.collisionWarning : maintenance[id]?.closed ? this.colors.maintenanceClosure
          : runwayDebris[id] ? this.colors.debrisClosure : plowing ? this.colors.plowClosure
            : amount >= closureThreshold ? this.colors.collisionWarning : '';
        return {
          cover: Math.floor(clamp(amount, 0, 100) / 5) / 20,
          wear: Math.floor(clamp(100 - condition, 0, 100) / 5) / 20,
          closure,
          cleared: plowing ? Math.floor(clamp(plow.progress ?? 0, 0, 1) * 25) / 25 : 0
        };
      });
      const runwaySurfaceKey = runwaySurfaces.map(({ cover, wear, closure, cleared }) => `${cover}:${wear}:${closure}:${cleared}`).join(';');
      const terrainKey = `${basemap}/${theme}/${chartStyle}/${this.nightLighting}/${active.arrival || ''}/${active.departure || ''}/${snow}/${runwaySurfaceKey}/${taxiway}/${runway}/${gate}/${basemap === 'diagram' ? place : ''}`;
      if (this.terrainKey !== terrainKey) {
        this.paintTerrain(active, snow, runwaySurfaces, state.runwayStopBars, terrainKey);
        this.terrainKey = terrainKey;
      }
      this.updateDestinationTargets(selectedFlightId, taxiDestinations, landingRunways ?? landingRunway);
      if (this.focusedTaxiTargetKey) {
        const destination = this.focusedTaxiDestination();
        if (destination) this.setHoveredTaxiDestination(destination);
        else this.clearTaxiTargetFocus();
      }
      const context = this.context;
      context.setTransform(this.pixelRatio, 0, 0, this.pixelRatio, 0, 0);
      if (this.layered || basemap !== 'diagram') context.clearRect(0, 0, this.width, this.height);
      if (!this.layered) context.drawImage(this.terrain, 0, 0, this.width, this.height);
      const routed = [];
      if (showRoutes && !this.vectorAim?.target) {
        if (replay) routed.push(...flights.filter(flight => replay.flightIds.includes(flight.id)));
        else if (selected) routed.push(selected);
        if (routed.some(flight => !isAirborne(flight))) this.paintSurfaceRoutes(context, routed, taxiPreview, replay);
      }
      if (this.nightLighting && this.airportBeacon) {
        this.paintAirportBeacon(context, reducedMotion || replay ? null : state.elapsed ?? 0);
      }
      if (!construction && state.militaryExercise) this.paintMilitaryExercise(context, state.militaryExercise);
      if (!construction && state.weather) this.paintWindsocks(context, state.weather, state.elapsed ?? 0, reducedMotion);
      this.aircraftAnimationTime = reducedMotion || replay ? null : state.elapsed ?? 0;
      const passingTraffic = this.paintPassingTraffic(context, state.passingTraffic ?? [], reducedMotion);
      const now = freezeEffects ? this.lastEffectTime ?? frameTime : frameTime;
      this.lastEffectTime = now;
      if (!construction && !replay) this.paintApronTraffic(context, flights, state.elapsed ?? 0, reducedMotion);
      const incidentMarker = !construction && state.airportIncident
        ? this.paintAirportIncident(context, state.airportIncident, reducedMotion || replay ? 0 : state.elapsed ?? 0)
        : null;
      if (plow?.vehicle) this.paintSnowPlow(context, plow.vehicle);
      for (const debris of Object.values(runwayDebris)) {
        if (!debris) continue;
        if (debris.phase !== 'returning') this.paintDebrisMarker(context, debris);
        if (debris.vehicle) this.paintDebrisCleanupVehicle(context, debris.vehicle);
      }
      for (const { vehicle } of Object.values(maintenance)) {
        if (vehicle) this.paintRunwayMaintenanceVehicle(context, vehicle);
      }
      const warnedFlights = new Set(state.collisionWarnings);
      const warningPulse = reducedMotion || now % 620 < 310 ? 1 : 0.4;
      if (!replay) this.updateTrails(flights);
      this.targets = [];
      if (this.vectorAim?.target) {
        this.paintVectorPreview(context);
      } else {
        for (const flight of routed) {
          if (isAirborne(flight)) this.paintRoute(context, flight, !replay);
        }
      }
      if (!construction && state.runwayStopBars?.length) {
        this.paintRunwayStopBars(context, state.runwayStopBars, state.elapsed, reducedMotion);
      }
      this.paintRunwayOccupancy(context, flights);
      this.paintEmergencyResponse(context, flights, now, reducedMotion);
      if (this.destinationTargets.length) this.paintDestinationLabels(context, taxiPreview?.entryId);
      for (const flight of flights) {
        if (flight !== selected) {
          this.targets.push(this.paintFlight(context, flight, false, showRoutes, warnedFlights.has(flight.id) ? warningPulse : 0));
        }
      }
      const selectedTarget = selected && this.paintFlight(context, selected, true, showRoutes, warnedFlights.has(selected.id) ? warningPulse : 0);
      if (selectedTarget) this.targets.push(selectedTarget);
      if (replay?.impact) this.paintCollision(context, this.project(replay.impact), 0, true);
      else if (!replay) this.paintCollisions(context, state, now, reducedMotion);

      const labels = [];
      if (selectedTarget) this.labelTarget(context, selectedTarget, labels, true);
      const otherTargets = this.targets.filter(target => target !== selectedTarget);
      if (showLabels) {
        for (const target of otherTargets.filter(target => target.warning)) this.labelTarget(context, target, labels);
      }
      for (const target of otherTargets.filter(target => target.emergency && !target.label)) this.labelTarget(context, target, labels);
      for (const target of otherTargets.filter(target => target.disruption)) this.labelTarget(context, target, labels);
      if (incidentMarker) this.labelAirportIncident(context, incidentMarker, labels);
      if (showLabels) {
        const routine = otherTargets.filter(target => !target.warning && !target.emergency && !target.disruption);
        for (const target of routine.filter(target => target.airborne)) this.labelTarget(context, target, labels);
        for (const target of routine.filter(target => !target.airborne)) this.labelTarget(context, target, labels);
        for (const { point, opacity } of passingTraffic) this.labelTarget(context, point, labels, false, opacity);
      }
      if (construction) this.paintConstruction(context, construction);
      if (!this.cursor) {
        if (this.constructionZoomPosition) {
          this.updatePointerTarget(this.constructionZoomPosition);
          this.constructionZoomPosition = null;
        } else if (!this.constructionInput && this.hoverPoint) {
          this.updatePointerTarget(this.hoverPoint);
        }
      }
    }

    paintConstruction(context, { anchor, cursor, preview, selected, structures = [] }) {
      const { arrival, badge, collisionWarning, ground } = this.colors;
      if (selected) this.paintConstructionShape(context, selected, arrival);
      if (preview) this.paintConstructionShape(context, preview, preview.valid ? arrival : collisionWarning, true);
      context.save();
      context.fillStyle = ground;
      context.strokeStyle = badge;
      context.lineWidth = 3;
      context.lineJoin = 'round';
      context.font = `600 10px ${MONO}`;
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      for (const { point, label, depth } of structures) {
        const { x, y } = this.project(point);
        const labelY = depth * this.scale >= 18 ? y + depth * this.scale / 2 + 6 : y;
        context.strokeText(label, x, labelY);
        context.fillText(label, x, labelY);
      }
      context.fillStyle = arrival;
      for (const [point, radius] of [[anchor, 4], [cursor, 2]]) {
        if (!point) continue;
        const { x, y } = this.project(point);
        context.beginPath();
        context.arc(x, y, radius, 0, Math.PI * 2);
        context.fill();
      }
      context.restore();
    }

    paintConstructionShape(context, piece, color, preview = false) {
      const { type, start, end, width, height } = piece;
      context.save();
      context.strokeStyle = color;
      context.lineWidth = preview ? 1.5 : 2;
      if (preview) context.setLineDash([5, 3]);
      if (!end) {
        const margin = 4 / this.scale;
        this.path(context, buildingFootprint(start, width + margin, height + margin), true);
        if (preview) {
          context.fillStyle = `${color}22`;
          context.fill();
        }
        context.stroke();
        context.restore();
        return;
      }
      const elevated = isElevatedLink(type) ? this.elevatedLinkGeometry(piece) : null;
      const [roofStart, roofEnd] = elevated?.deck ?? [start, end];
      const point = this.project(roofStart);
      if (elevated) this.clipLinkToTerminalRoofs(context, elevated.ends);
      context.translate(point.x, point.y);
      const target = this.project(roofEnd);
      const length = distance(point, target);
      const thickness = type === 'runway' ? this.runwayWidth({ widthWorld: width, ends: [start, end] }, length)
        : type === 'taxiway' ? this.taxiwayWidth()
          : elevated?.size ?? Math.max(3 * modelScale, 1.16 * width * this.scale);
      const angle = Math.atan2(target.y - point.y, target.x - point.x);
      if (type === 'runway') orientRunway(context, angle);
      else context.rotate(angle);
      if (preview) {
        context.fillStyle = `${color}22`;
        context.fillRect(-2, -thickness / 2 - 2, length + 4, thickness + 4);
      }
      context.strokeRect(-2, -thickness / 2 - 2, length + 4, thickness + 4);
      context.restore();
    }

    project(point) {
      const delta = projectDirection(point.x - this.center.x, point.y - this.center.y);
      return {
        x: this.screenCenter.x + this.offset.x + delta.x * this.scale,
        y: this.screenCenter.y + this.offset.y + delta.y * this.scale
      };
    }

    unproject(point) {
      if (!this.screenCenter || !this.scale) return null;
      const delta = unprojectDirection(point.x - this.screenCenter.x - this.offset.x, point.y - this.screenCenter.y - this.offset.y);
      return {
        x: this.center.x + delta.x / this.scale,
        y: this.center.y + delta.y / this.scale
      };
    }

    projectedHeading(heading) {
      const angle = (heading || 0) * radians;
      const axis = projectDirection(Math.sin(angle), -Math.cos(angle));
      return Math.atan2(axis.x, -axis.y);
    }

    orientGroundModel(context, heading, size) {
      const { a, b, c, d } = groundProjection;
      context.transform(a, b, c, d, 0, 0);
      context.rotate((heading || 0) * radians);
      context.scale(size * this.zoom, size * this.zoom);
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

    paintTerrain(active, snow, runwaySurfaces = [], stopBars = [], terrainKey) {
      const context = this.terrain.getContext('2d');
      const { pixelRatio, airport } = this;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      const { runwayEnds, towerBounds } = this.cameraTimer !== undefined
        ? this.paintMovingAirfield(context, active, runwaySurfaces, snow, terrainKey)
        : this.paintScenery(context, active, runwaySurfaces, snow);

      // Reposition labels and their click targets at the current camera scale.
      // Some runway entries curve around the pavement end, directly under
      // the default runway number. Keep the lights clear of the label.
      const { taxiway, runway, gate } = this.labelScales;
      const labelKey = `${taxiway}/${runway}/${gate}`;
      if (this.airfield.labelKey !== labelKey) {
        this.airfield.labelKey = labelKey;
        this.airfield.labelWidths = new Map();
      }
      const margin = this.taxiwayWidth() / 2 + 2;
      const obstacles = towerBounds.concat(stopBars.map(bar => {
        const { x, y } = this.project(bar);
        return { left: x - margin, top: y - margin, right: x + margin, bottom: y + margin };
      }));
      const labels = this.paintRunwayEnds(context, runwayEnds, obstacles);
      this.paintTerminalSigns(context, airport.terminals || [], labels);
      this.paintTaxiwayLabels(context, labels, obstacles);
      for (const { left, top, right, bottom, radius } of labels) {
        this.surfaceForeground.roundRect(left, top, right - left, bottom - top, radius);
      }
      this.paintGateLabels(context, airport.gates || [], labels);
      this.apronForeground.push(...towerBounds, ...labels);
      this.surfaceLabels = labels;
    }

    // Chart IDs use the system monospace stack. Their widths depend only on
    // the font, and the cache covers one airport and one set of label sizes.
    chartTextWidth(context, font, text) {
      let widths = this.airfield.labelWidths.get(font);
      if (!widths) {
        widths = new Map();
        this.airfield.labelWidths.set(font, widths);
      }
      let width = widths.get(text);
      if (width === undefined) {
        context.font = font;
        width = context.measureText(text).width;
        widths.set(text, width);
      }
      return width;
    }

    paintScenery(context, active, runwaySurfaces, snow) {
      // The grass, trees, grid and snow banks move with the pavement. Include
      // the overscan in the same bitmap so a drag needs just one image copy.
      const { airport } = this;
      const { padX = 0, padY = 0 } = this.cameraLayer ?? {};
      if (this.basemap === 'diagram') this.paintDiagramBackground(context, airport, snow, padX, padY);
      else context.clearRect(-padX, -padY, this.width + 2 * padX, this.height + 2 * padY);
      this.paintInfield(context, snow, padX, padY);
      if (this.basemap === 'diagram') {
        this.paintGrid(context, padX, padY);
        if (!this.cameraLayer && airport.icao === 'KSFO' && this.zoom < 2) this.paintBayLabel(context);
      } else if (this.constructionInput && airport.custom) {
        const { minX, minY, maxX, maxY } = airport.bounds;
        context.save();
        this.path(context, [{ x: minX, y: minY }, { x: maxX, y: minY }, { x: maxX, y: maxY }, { x: minX, y: maxY }], true);
        context.clip();
        this.paintGrid(context);
        context.restore();
      }
      if (snow) this.paintGroundSnow(context, airport, snow);
      return this.paintAirfield(context, active, runwaySurfaces);
    }

    paintAirfield(context, active, runwaySurfaces) {
      const { airport } = this;
      const terminals = airport.terminals || [];
      this.airportBeacon = null;
      this.paintAprons(context);
      this.paintGates(context, airport.gates || []);
      this.paintTaxiways(context, airport.taxiways || []);
      // Lay shoulders underneath all runway faces so intersecting pavement reads as one level.
      for (const runway of airport.runways) this.paintRunway(context, runway, active, { pavingOnly: true });
      const runwayEnds = airport.runways.flatMap((runway, index) => this.paintRunway(context, runway, active, runwaySurfaces[index]));
      if (airport.links?.length) this.paintAirportLinks(context, airport.links);
      this.apronForeground = [];
      this.buildingMasks = [];
      this.surfaceForeground = new Path2D();
      this.paintApronLights(context);
      for (const { left, top, right, bottom } of this.apronForeground) {
        this.surfaceForeground.rect(left, top, right - left, bottom - top);
      }
      const rooftop = !airport.custom && !terminals.some(terminal => terminal.type === 'tower')
        ? this.terminalTowerSite(terminals) : null;
      this.paintTerminals(context, terminals, rooftop);
      if (airport.links?.length) this.paintElevatedAirportLinks(context, airport.links);
      const towerBounds = [];
      // The elevated cab can project across pavement even when its foundation is clear.
      for (const { points, type } of terminals) {
        if (type !== 'tower' || !points || points.length < 3) continue;
        const bounds = this.paintControlTower(context, points);
        if (bounds) towerBounds.push(bounds);
      }
      if (rooftop) {
        const bounds = this.paintTerminalTower(context, rooftop);
        if (bounds) towerBounds.push(bounds);
      }
      return { runwayEnds, towerBounds };
    }

    paintMovingAirfield(context, active, runwaySurfaces, snow, key) {
      // The isometric projection is fixed. Pan and zoom are a translation and
      // uniform scale of the original frame, never a resample of the last one.
      const { width, height, scale } = this;
      const anchor = this.project(this.airportCenter);
      if (!this.cameraLayer) {
        const w = width + 2 * Math.ceil(width * 0.22);
        const h = height + 2 * Math.ceil(height * 0.22);
        // Bound scratch space on high-DPI displays to about 16 MiB.
        const density = Math.min(this.pixelRatio, Math.sqrt(4_000_000 / (w * h)));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.floor(w * density));
        canvas.height = Math.max(1, Math.floor(h * density));
        this.cameraLayer = { canvas, density, anchor, scale };
      }
      const layer = this.cameraLayer;
      const { canvas, density } = layer;
      let { ratio, padX, padY } = layer;
      let r = scale / layer.scale;
      let dx = anchor.x - layer.anchor.x * r;
      let dy = anchor.y - layer.anchor.y * r;
      if (!layer.runwayEnds || key !== layer.key || r * density > 1.5 * ratio || dx > padX * r || dy > padY * r ||
          dx + (width + padX) * r < width || dy + (height + padY) * r < height) {
        // Spend more of the same pixel budget on detail when zooming in,
        // or on coverage when zooming out. Keep the same 1.5x sampling limit.
        ratio = density * (r > 1.3 ? 1.15 : r < 0.9 ? 1 / 1.15 : 1);
        padX = (canvas.width / ratio - width) / 2;
        padY = (canvas.height / ratio - height) / 2;
        Object.assign(layer, { ratio, padX, padY });
        const paint = canvas.getContext('2d');
        paint.setTransform(ratio, 0, 0, ratio, padX * ratio, padY * ratio);
        const { runwayEnds, towerBounds } = this.paintScenery(paint, active, runwaySurfaces, snow);
        Object.assign(layer, { key, anchor, scale, runwayEnds, towerBounds,
          masks: this.buildingMasks, foreground: this.surfaceForeground,
          apron: this.apronForeground, beacon: this.airportBeacon });
        r = 1;
        dx = dy = 0;
      }
      if (this.basemap !== 'diagram') context.clearRect(0, 0, width, height);
      context.drawImage(canvas, (padX - dx / r) * ratio, (padY - dy / r) * ratio,
        width * ratio / r, height * ratio / r, 0, 0, width, height);
      if (this.basemap === 'diagram' && this.airport.icao === 'KSFO' && this.zoom < 2) this.paintBayLabel(context);

      // Move the silhouettes too, so aircraft, vehicles and highlighted taxi
      // routes remain behind the same walls and the hit tests match the image.
      const transform = { a: r, d: r, e: dx, f: dy };
      const point = p => ({ x: dx + p.x * r, y: dy + p.y * r });
      const bounds = b => ({ left: dx + b.left * r, top: dy + b.top * r,
        right: dx + b.right * r, bottom: dy + b.bottom * r });
      this.surfaceForeground = new Path2D();
      this.surfaceForeground.addPath(layer.foreground, transform);
      this.apronForeground = layer.apron.map(bounds);
      this.airportBeacon = layer.beacon && point(layer.beacon);
      this.buildingMasks = layer.masks.map(building => ({
        footprint: building.footprint, bounds: bounds(building.bounds),
        parts: building.parts.map(part => ({
          bounds: bounds(part.bounds), points: part.points.map(point), original: part.path, transform
        }))
      }));
      return {
        runwayEnds: layer.runwayEnds.map(end => ({ ...end, point: this.project(end.world) })),
        towerBounds: layer.towerBounds.map(bounds)
      };
    }

    paintDiagramBackground(context, airport, snow, padX, padY) {
      const { colors } = this;
      const hasCoastline = airport.coastline?.length >= 3;
      context.fillStyle = hasCoastline ? colors.water : colors.diagram;
      context.fillRect(-padX, -padY, this.width + 2 * padX, this.height + 2 * padY);
      if (hasCoastline) {
        this.path(context, airport.coastline, true);
        context.save();
        context.lineJoin = 'round';
        for (const width of [38, 17, 6]) {
          context.lineWidth = width * this.scale;
          context.strokeStyle = '#83c5be35';
          context.stroke();
        }
        context.lineWidth = 2.5 * this.scale;
        context.strokeStyle = '#f6fffa65';
        context.stroke();
        context.restore();
        context.fillStyle = colors.land;
        context.fill();
        if (snow) {
          context.fillStyle = `rgba(${colors.snowTint}, ${snow * 0.7})`;
          context.fill();
        }
        context.lineJoin = 'round';
        context.lineWidth = this.chartStyle ? 0.85 : 1.25;
        context.strokeStyle = colors.shore;
        context.stroke();
      } else if (snow) {
        context.fillStyle = `rgba(${colors.snowTint}, ${snow * 0.7})`;
        context.fillRect(-padX, -padY, this.width + 2 * padX, this.height + 2 * padY);
      }
    }

    // Keep grass cuts and concrete joints anchored to the site as the camera moves.
    orientField(context, anchor, angle) {
      const { x, y } = this.project(anchor);
      const { a, b, c, d } = groundProjection;
      context.transform(a * this.scale, b * this.scale, c * this.scale, d * this.scale, x, y);
      context.rotate(angle);
    }

    paintInfield(context, snow, padX, padY) {
      const { perimeter, angle } = this.airfield;
      if (!perimeter.length) return;
      const { colors, airport, worldSpan: span } = this;
      context.save();
      if (airport.coastline?.length >= 3) {
        this.path(context, airport.coastline, true);
        context.clip();
      }
      if (this.basemap === 'diagram' && !this.constructionInput) this.paintPerimeterTrees(context, snow);
      this.path(context, perimeter, true);
      context.fillStyle = colors.grass;
      context.globalAlpha = this.basemap === 'diagram' ? 1 : 0.82;
      context.fill();
      context.clip();
      context.globalAlpha = 1;
      context.lineJoin = 'round';
      const unit = span * this.scale / 1000;
      // A service track and fence follow the outside of the operational area.
      for (const [width, color] of [[13, colors.serviceRoad], [6, colors.verge], [2, colors.slabJoint]]) {
        context.lineWidth = width * unit;
        context.strokeStyle = color;
        context.stroke();
      }
      if (unit > 1.3) {
        context.lineWidth = 1.2 * unit;
        context.setLineDash([0.8 * unit, 5 * unit]);
        context.strokeStyle = '#16252780';
        context.stroke();
        context.setLineDash([]);
      }
      context.save();
      this.orientField(context, this.airportCenter, angle);
      const swath = span * 0.012;
      context.fillStyle = '#f6ffcb0a';
      context.beginPath();
      for (let x = -span; x < span; x += 2 * swath) context.rect(x, -span, swath, 2 * span);
      context.fill();
      context.restore();
      context.lineCap = 'square';
      context.strokeStyle = colors.verge;
      context.globalAlpha = 0.24;
      for (const { ends, widthWorld } of airport.runways) {
        if (ends.length !== 2) continue;
        this.path(context, ends);
        context.lineWidth = (widthWorld || span * 0.009) * this.scale * 1.7 + unit * 18;
        context.stroke();
      }
      if (snow) {
        context.fillStyle = `rgb(${colors.snowTint})`;
        context.globalAlpha = snow * 0.92;
        context.fillRect(-padX, -padY, this.width + 2 * padX, this.height + 2 * padY);
      }
      context.restore();
    }

    paintPerimeterTrees(context, snow) {
      const [shade, leaf, light] = this.colors.trees;
      for (const tree of this.airfield.trees) {
        const { x, y } = this.project(tree);
        const r = this.scale * tree.radius;
        if (r < 1.15 || !this.inAirfieldView(x, y, 2 * r)) continue;
        const crown = (dx, dy, size, color) => {
          context.fillStyle = color;
          context.beginPath();
          context.arc(x + r * dx, y + r * dy, size * r, 0, 2 * Math.PI);
          context.fill();
        };
        crown(0.65, 0.29, 1.04, '#182e3b23');
        crown(0, -0.4, 1, shade);
        crown(-0.08, -0.63, 0.88, leaf);
        crown(-0.33, -0.91, 0.52, light);
        if (r > 4) {
          crown(0.48, -0.35, 0.48, leaf);
          crown(-0.7, -0.54, 0.4, leaf);
          crown(0.15, -1.22, 0.36, light);
        }
        if (snow) crown(-0.19, -0.93, 0.65, `rgba(${this.colors.snowTint}, ${snow})`);
      }
    }

    paintAprons(context) {
      const { colors, scale, worldSpan } = this;
      const { pads, angle } = this.airfield;
      if (!pads.length) return;
      context.save();
      context.beginPath();
      for (const pad of pads) {
        for (const [index, vertex] of pad.entries()) {
          const { x, y } = this.project(vertex);
          if (!index) context.moveTo(x, y);
          else context.lineTo(x, y);
        }
        context.closePath();
      }
      context.lineWidth = clamp(1.5 * scale, 1, 5);
      context.strokeStyle = colors.serviceRoad;
      context.stroke();
      context.fillStyle = colors.slab;
      context.fill();
      context.clip();
      const pitch = worldSpan * 0.009;
      if (pitch * scale > 6) {
        const { left, right, top, bottom } = footprintBounds(pads.flat());
        const anchor = { x: (left + right) / 2, y: (top + bottom) / 2 };
        const radius = Math.hypot(right - left, bottom - top) / 2;
        this.orientField(context, anchor, angle);
        context.strokeStyle = colors.slabJoint;
        context.lineWidth = clamp(0.18 * scale, 0.5, 1.2) / scale;
        context.beginPath();
        for (let offset = -radius; offset < radius; offset += pitch) {
          context.moveTo(offset, -radius);
          context.lineTo(offset, radius);
          context.moveTo(-radius, offset);
          context.lineTo(radius, offset);
        }
        context.stroke();
      }
      context.restore();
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
      const taxiwayWidth = this.taxiwayWidth();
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
        const [start, end] = runway.ends.map(point => this.project(point));
        const width = this.runwayWidth(runway, distance(start, end));
        drawBank(runway.ends, width + bank);
      }
      context.restore();
    }

    paintGrid(context, padX = 0, padY = 0) {
      const gap = (this.chartStyle ? 92 : 27) * clamp(this.zoom, 0.85, 1.4) / this.scale;
      const corners = [{ x: -padX, y: -padY }, { x: this.width + padX, y: -padY },
        { x: this.width + padX, y: this.height + padY }, { x: -padX, y: this.height + padY }];
      const { left, right, top, bottom } = footprintBounds(corners.map(point => this.unproject(point)));
      const { x: startX, y: startY } = this.gridCenter;
      const columnStart = Math.floor((left - startX) / gap);
      const rowStart = Math.floor((top - startY) / gap);
      context.lineWidth = 1;
      for (let column = columnStart; startX + column * gap <= right; column++) {
        const x = startX + column * gap;
        context.strokeStyle = column % 5 === 0 ? this.colors.gridMajor : this.colors.gridMinor;
        this.path(context, [{ x, y: top }, { x, y: bottom }]);
        context.stroke();
      }
      for (let row = rowStart; startY + row * gap <= bottom; row++) {
        const y = startY + row * gap;
        context.strokeStyle = row % 5 === 0 ? this.colors.gridMajor : this.colors.gridMinor;
        this.path(context, [{ x: left, y }, { x: right, y }]);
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
      context.font = this.chartStyle
        ? `italic ${size + 1}px Georgia, serif`
        : `500 ${size}px Roboto, system-ui, sans-serif`;
      const halfWidth = context.measureText(name).width / 2;
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      if (point.x >= halfWidth && point.x <= this.width - halfWidth && point.y >= size / 2 && point.y <= this.height - size / 2) {
        context.fillText(name, point.x, point.y);
      }
      context.restore();
    }

    taxiwayPaths(width) {
      // A turn's trim depends on the pavement width in world units. Store the
      // paths at unit scale so a pan or zoom needs only an affine transform.
      const { junctions } = this.airfield;
      const points = junctions.map(node => projectDirection(node.x - this.airportCenter.x, node.y - this.airportCenter.y));
      const asphalt = new Path2D();
      const leadIns = new Path2D();
      for (const node of junctions) {
        const { x, y } = points[node.id];
        const arms = [];
        for (const [next, { stand }] of node.links) {
          const end = points[next.id];
          const dx = end.x - x, dy = end.y - y;
          const length = Math.hypot(dx, dy);
          if (!length) continue;
          // Each junction owns half a leg, so even back-to-back bends meet at a tangent.
          const trim = Math.min(width * 1.12, length / 2) / length;
          const arm = { x: x + dx * trim, y: y + dy * trim, ux: dx / length, uy: dy / length, stand };
          const path = stand ? leadIns : asphalt;
          path.moveTo(x + dx / 2, y + dy / 2);
          path.lineTo(arm.x, arm.y);
          for (const other of arms) {
            if (arm.ux * other.ux + arm.uy * other.uy > 0.55) continue;
            const turn = stand || other.stand ? leadIns : asphalt;
            turn.moveTo(other.x, other.y);
            turn.quadraticCurveTo(x, y, arm.x, arm.y);
            if (stand === other.stand) other.joined = arm.joined = true;
            else (stand ? arm : other).joined = true;
          }
          arms.push(arm);
        }
        for (const arm of arms) {
          if (arm.joined) continue;
          const path = arm.stand ? leadIns : asphalt;
          path.moveTo(arm.x, arm.y);
          path.lineTo(x, y);
        }
      }
      const lines = new Path2D(asphalt);
      lines.addPath(leadIns);
      return { asphalt, lines, width };
    }

    paintTaxiways(context, taxiways) {
      const width = this.taxiwayWidth();
      const { colors, airfield, scale } = this;
      if (!airfield.paths || Math.abs(airfield.paths.width - width / scale) > 1e-8) {
        airfield.paths = this.taxiwayPaths(width / scale);
      }
      const anchor = this.project(this.airportCenter);
      const transform = { a: scale, d: scale, e: anchor.x, f: anchor.y };
      const asphalt = new Path2D();
      asphalt.addPath(airfield.paths.asphalt, transform);
      this.taxiwayCenterlines = asphalt;
      const stroke = (path, size, color) => {
        context.lineWidth = size;
        context.strokeStyle = color;
        context.stroke(path);
      };
      context.save();
      context.lineCap = 'round';
      context.lineJoin = 'round';
      // Paint complete networks in layers so edge stripes never cross the centre of a junction.
      stroke(asphalt, width * 1.19, colors.taxiwayEdge);
      stroke(asphalt, width, colors.taxiway);
      if (width > 14) {
        stroke(asphalt, width * 0.9, `${colors.taxiwayLine}a8`);
        stroke(asphalt, width * 0.855, colors.taxiway);
        if (width > 24) {
          stroke(asphalt, width * 0.79, `${colors.taxiwayLine}a8`);
          stroke(asphalt, width * 0.75, colors.taxiway);
        }
        stroke(asphalt, width * 0.53, '#19253113');
        stroke(asphalt, width * 0.32, colors.taxiway);
      }
      const lines = new Path2D();
      lines.addPath(airfield.paths.lines, transform);
      this.paintTaxiwayLine(context, lines, width);
      context.restore();
      if (this.nightLighting) this.paintTaxiwayLights(context, taxiways, width);
    }

    taxiwayWidth() {
      const width = clamp(this.worldSpan * 0.0086 * this.scale, 4 * modelScale * this.zoom, 17 * modelScale * this.zoom);
      return this.chartStyle ? width * 0.75 : width;
    }

    paintAirfieldLamp(context, x, y, radius, color, glow = radius * 3.4) {
      // Reuse the glow when panning or zooming across hundreds of fixtures.
      let sprite = airfieldLampGlows.get(color);
      if (!sprite) {
        sprite = document.createElement('canvas');
        sprite.width = 40;
        sprite.height = 40;
        const paint = sprite.getContext('2d');
        const halo = paint.createRadialGradient(20, 20, 0, 20, 20, 20);
        halo.addColorStop(0, `${color}a8`);
        halo.addColorStop(0.35, `${color}56`);
        halo.addColorStop(0.72, `${color}1b`);
        halo.addColorStop(1, `${color}00`);
        paint.fillStyle = halo;
        paint.fillRect(0, 0, 40, 40);
        airfieldLampGlows.set(color, sprite);
      }
      context.drawImage(sprite, x - glow, y - glow, glow * 2, glow * 2);
      context.beginPath();
      context.arc(x, y, radius, 0, Math.PI * 2);
      context.fillStyle = color;
      context.fill();
      context.strokeStyle = '#2830428c';
      context.lineWidth = 0.7;
      context.stroke();
    }

    paintAirportBeacon(context, elapsed) {
      const { x, y } = this.airportBeacon;
      if (x < -16 || x > this.width + 16 || y < -16 || y > this.height + 16) return;
      const interval = 2.4;
      const flash = elapsed === null ? 0.45 : Math.sin((elapsed % interval) / interval * Math.PI) ** 5;
      const green = elapsed === null || Math.floor(elapsed / interval) % 2 === 1;
      context.save();
      context.globalAlpha *= 0.58 + flash * 0.42;
      this.paintAirfieldLamp(context, x, y, 1.7 + flash * 0.65, green ? airfieldLights.threshold : '#ffffff', 6 + flash * 10);
      context.restore();
    }

    inAirfieldView(x, y, radius) {
      const marginX = (this.cameraLayer?.padX ?? 0) + radius;
      const marginY = (this.cameraLayer?.padY ?? 0) + radius;
      return x >= -marginX && y >= -marginY && x <= this.width + marginX && y <= this.height + marginY;
    }

    paintTaxiwayLights(context, taxiways, width) {
      const spacing = Math.max(15, this.worldSpan * this.scale * 0.028);
      const edge = width / 2 + 0.85;
      const lamp = clamp(width * 0.095, 0.85, 1.25);
      context.save();
      for (const { points, stand } of taxiways) {
        if (stand) continue;
        let remaining = spacing / 2;
        let start = this.project(points[0]);
        for (let index = 1; index < points.length; index++) {
          const end = this.project(points[index]);
          const length = distance(start, end);
          if (!length) continue;
          const dx = (end.x - start.x) / length;
          const dy = (end.y - start.y) / length;
          for (; remaining < length; remaining += spacing) {
            const x = start.x + dx * remaining;
            const y = start.y + dy * remaining;
            if (!this.inAirfieldView(x, y, edge + 5)) continue;
            this.paintAirfieldLamp(context, x - dy * edge, y + dx * edge, lamp, airfieldLights.taxiway);
            this.paintAirfieldLamp(context, x + dy * edge, y - dx * edge, lamp, airfieldLights.taxiway);
          }
          remaining -= length;
          start = end;
        }
      }
      context.restore();
    }

    paintApronLights(context) {
      const unit = this.worldSpan * this.scale / 1000;
      if (unit < 1.5 && !this.nightLighting) return;
      const spacing = Math.max(23, 36 * unit);
      const lamps = [];
      context.save();
      for (const site of this.airfield.apronLights) {
        const point = this.project(site);
        if (lamps.some(lamp => distance(lamp, point) < spacing)) continue;
        lamps.push(point);
        const { x, y } = point;
        const mast = 4.2 * unit;
        if (!this.inAirfieldView(x, y, spacing)) continue;
        if (unit >= 1.5) {
          this.apronForeground.push(
            { left: x - unit, right: x + unit, top: y - mast - unit * 0.6, bottom: y - mast + unit * 0.4 },
            { left: x - unit * 0.17, right: x + unit * 0.17, top: y - mast, bottom: y }
          );
          context.fillStyle = '#304659';
          context.fillRect(x - unit * 0.17, y - mast, unit * 0.34, mast);
          context.fillRect(x - unit, y - mast - unit * 0.6, unit * 2, unit);
          context.fillStyle = this.colors.gate;
          context.fillRect(x - unit * 0.8, y - mast - unit * 0.45, unit * 1.6, unit * 0.4);
        }
        if (this.nightLighting) {
          this.paintAirfieldLamp(context, x, y - mast, clamp(unit * 0.55, 1, 2.3), airfieldLights.apron, Math.max(9, unit * 12));
        }
      }
      context.restore();
    }

    paintWindsocks(context, weather, elapsed, reducedMotion) {
      const size = clamp(this.worldSpan * this.fitScale * 0.012, 9, 22) * this.zoom;
      const mastHeight = size * 0.58;
      for (const [index, site] of this.windsockSites.entries()) {
        const { x, y } = this.project(site);
        if (x < -size || x > this.width + size || y < -size || y > this.height + size * 2) continue;
        const phase = elapsed * 3.7 + index * 1.9;
        const wave = reducedMotion ? 0 : Math.sin(phase);
        const gust = reducedMotion || !weather.gust ? 0 : (weather.gust - weather.speed) * (1 + wave) / 2;
        const wind = weather.speed + gust;
        const stretch = clamp(wind / 20, 0, 1);
        const heading = wind ? weather.direction + 180 + wave * (1 - stretch * 0.6) * 8 : 180;
        const length = size * (0.42 + 0.58 * stretch);
        const opening = size * 0.21;
        const tip = size * 0.077;
        const bend = wind ? size * wave * 0.085 : 0;

        context.save();
        context.translate(x, y);
        context.fillStyle = '#172f4424';
        context.beginPath();
        context.ellipse(size * 0.25, size * 0.15, size * 0.4, size * 0.09, 0.51, 0, Math.PI * 2);
        context.fill();
        context.fillStyle = this.colors.terminalEdge;
        context.beginPath();
        context.ellipse(0, 0, size * 0.15, size * 0.085, 0, 0, Math.PI * 2);
        context.fill();
        context.strokeStyle = this.colors.ground;
        context.lineWidth = clamp(size * 0.035, 1, 3.5);
        context.beginPath();
        context.moveTo(0, 0);
        context.lineTo(0, -mastHeight);
        context.stroke();

        context.translate(0, -mastHeight);
        context.rotate(this.projectedHeading(heading) - Math.PI / 2);
        context.beginPath();
        context.moveTo(0, -opening);
        context.quadraticCurveTo(length * 0.6, -opening * 0.8, length, bend - tip);
        context.lineTo(length, bend + tip);
        context.quadraticCurveTo(length * 0.6, opening * 0.8, 0, opening);
        context.closePath();
        context.fillStyle = '#df6b42';
        context.fill();
        context.save();
        context.clip();
        context.fillStyle = '#fff2df';
        for (const stripe of [0.22, 0.6]) context.fillRect(length * stripe, -size, length * 0.18, size * 2);
        context.fillStyle = '#5a282842';
        context.fillRect(0, 0, length, opening + Math.abs(bend));
        context.restore();
        context.lineWidth = 0.75;
        context.strokeStyle = '#793b2b';
        context.stroke();
        context.restore();
      }
    }

    paintRunwayStopBars(context, bars, elapsed, reducedMotion) {
      const taxiwayWidth = this.taxiwayWidth();
      const taxiwayHalfWidth = taxiwayWidth / 2 + 1;
      const edgeMargin = Math.max(15, (taxiwayHalfWidth + 4) / groundDepth);
      const brightSide = reducedMotion ? 'both' : Math.floor(elapsed / 0.625) % 2;
      let open, closed;
      context.save();
      for (const bar of bars) {
        const point = this.project(bar);
        if (point.x < -edgeMargin || point.x > this.width + edgeMargin ||
          point.y < -edgeMargin || point.y > this.height + edgeMargin) continue;
        const sprite = bar.open ? open ??= this.stopBarSprite(true, taxiwayWidth, brightSide)
          : closed ??= this.stopBarSprite(false, taxiwayWidth, brightSide);
        const angle = bar.heading * radians;
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        const across = projectDirection(cos, sin);
        const along = projectDirection(-sin, cos);
        const alongLength = Math.hypot(along.x, along.y);
        // Project the actual crossbar direction, then match the taxiway's screen-space stroke width.
        const stretch = taxiwayWidth >= 7 ? taxiwayWidth / sprite.taxiwayWidth : (taxiwayWidth + 2) / (sprite.taxiwayWidth + 2);
        const acrossScale = alongLength * stretch * this.pixelRatio / groundDepth;
        const alongScale = this.pixelRatio / alongLength;
        context.setTransform(across.x * acrossScale, across.y * acrossScale,
          along.x * alongScale, along.y * alongScale, point.x * this.pixelRatio, point.y * this.pixelRatio);
        context.drawImage(sprite.canvas, -sprite.left, -sprite.top, sprite.width, sprite.height);
      }
      context.restore();
    }

    stopBarSprite(open, taxiwayWidth, brightSide) {
      // All bars share the same flash phase. Keep only one local-space image
      // for each clearance state, regardless of how often the camera zooms.
      this.stopBarSprites ??= [];
      const sprite = this.stopBarSprites[Number(open)] ??= { canvas: document.createElement('canvas') };
      const density = Math.ceil(this.pixelRatio * 2);
      // During a gesture scale the crossbar to the pavement, but switch from
      // a single line to hold markings exactly at the normal detail threshold.
      const reuseWidth = sprite.taxiwayWidth === taxiwayWidth || (this.cameraTimer !== undefined &&
        (sprite.taxiwayWidth >= 7) === (taxiwayWidth >= 7) &&
        Math.abs(sprite.taxiwayWidth - taxiwayWidth) < taxiwayWidth * gestureScaleTolerance);
      if (reuseWidth && sprite.brightSide === brightSide && sprite.colors === this.colors &&
          sprite.night === this.nightLighting && sprite.density === density) return sprite;

      const halfWidth = taxiwayWidth / 2 + 1;
      const lampRadius = Math.min(clamp(taxiwayWidth * 0.065, 1.35, 2.5), halfWidth / 3);
      const r = Math.max(1.55, lampRadius);
      const spacing = Math.max(4, lampRadius * 3);
      const left = Math.ceil(halfWidth + 2.5 + r * 3.5 + 1);
      const bottom = Math.ceil(r * 4 + 1);
      const top = open ? bottom + Math.ceil(spacing * 3) : bottom;
      const width = left * 2, height = top + bottom;
      const { canvas } = sprite;
      if (canvas.width !== width * density) canvas.width = width * density;
      if (canvas.height !== height * density) canvas.height = height * density;
      const context = canvas.getContext('2d');
      context.setTransform(density, 0, 0, density, left * density, top * density);
      context.clearRect(-left, -top, width, height);
      context.fillStyle = this.colors.taxiwayLine;
      if (taxiwayWidth >= 7) {
        for (const offset of [1, 2.35]) {
          context.fillRect(-taxiwayWidth / 2, offset, taxiwayWidth, 0.75);
          for (let dash = 0; dash < 3; dash++) {
            const start = taxiwayWidth * (dash / 3 - 0.5);
            context.fillRect(start, -offset - 0.75, taxiwayWidth / 4, 0.75);
          }
        }
      } else {
        context.fillRect(-halfWidth, -0.5, halfWidth * 2, 1);
      }
      const lampColor = open ? this.colors.departure : this.colors.collisionWarning;
      for (let lamp = 0; lamp < 3; lamp++) {
        const x = open ? 0 : (lamp - 1) * halfWidth * 0.78;
        const y = open ? -spacing * (lamp + 1) : 0;
        this.paintAirfieldLamp(context, x, y, lampRadius, lampColor, lampRadius * (this.nightLighting ? 4 : 2));
      }
      for (const side of [0, 1]) {
        const x = (side ? 1 : -1) * (halfWidth + 2.5);
        const lit = brightSide === 'both' || side === brightSide;
        context.fillStyle = '#27303b';
        context.fillRect(x - r, -r, 2 * r, 2 * r);
        this.paintAirfieldLamp(context, x, 0, r, lit ? '#f8b437' : '#85602a', r * (lit ? 3.5 : 1.25));
      }
      Object.assign(sprite, { left, top, width, height, taxiwayWidth, brightSide, colors: this.colors,
        night: this.nightLighting, density });
      return sprite;
    }

    airportLinkRoof(link) {
      const { type, start, end } = link;
      return isElevatedLink(type) ? this.elevatedLinkEnds(link).map(({ roof }) => roof) : [start, end];
    }

    elevatedLinkEnds({ type, start, end, attachments = [] }) {
      return [start, end].map((point, index) => {
        if (type === 'jet-bridge' && index === 1) {
          return { roof: raisedPoint(point, Math.min(7, 5 * modelScale / this.scale)) };
        }
        const terminal = this.airport.terminals?.find(({ id }) => id === `B${attachments[index]}`);
        const footprint = terminal?.points;
        const lift = this.terminalLift(footprint?.length ? footprintBounds(footprint) : null);
        return { footprint, lift, roof: raisedPoint(point, -lift.y) };
      });
    }

    paintAirportLinks(context, links) {
      context.save();
      context.lineJoin = 'round';
      for (const link of links) {
        const { type, start, end, width } = link;
        const size = Math.max(3 * modelScale, 1.16 * width * this.scale);
        this.path(context, [start, end]);
        if (type === 'walkway-ground') {
          context.strokeStyle = this.colors.terminalEdge;
          context.lineWidth = size + 1;
          context.stroke();
          context.strokeStyle = this.colors.terminalRoofShade;
          context.lineWidth = size;
          context.stroke();
          if (size >= 4) {
            context.setLineDash([3, 3]);
            context.strokeStyle = this.colors.terminalEdge;
            context.lineWidth = 0.75;
            context.stroke();
            context.setLineDash([]);
          }
          continue;
        }
        context.strokeStyle = this.colors.terminalShadow;
        context.lineWidth = size + 3;
        context.stroke();
      }
      context.restore();
    }

    paintElevatedAirportLinks(context, links) {
      for (const link of links) {
        if (!isElevatedLink(link.type)) continue;
        const { ends, deck, size } = this.elevatedLinkGeometry(link);

        context.save();
        this.clipLinkToTerminalRoofs(context, ends);
        this.paintElevatedLinkDeck(context, deck, link.type, size);
        context.restore();
      }
    }

    elevatedLinkGeometry(link) {
      const ends = this.elevatedLinkEnds(link);
      const [{ roof: first }, { roof: last }] = ends;
      const size = Math.max(3 * modelScale, 1.16 * link.width * this.scale);
      const length = distance(first, last);
      const overlap = length ? Math.min((size + 1.5) / this.scale, link.width * 2) / length : 0;
      const dx = (last.x - first.x) * overlap;
      const dy = (last.y - first.y) * overlap;
      const deck = [{ x: first.x - dx, y: first.y - dy },
        link.type === 'jet-bridge' ? last : { x: last.x + dx, y: last.y + dy }];
      return { ends, deck, size };
    }

    airfieldClipRect(path) {
      const { padX = 0, padY = 0 } = this.cameraLayer ?? {};
      path.rect(-padX, -padY, this.width + 2 * padX, this.height + 2 * padY);
    }

    clipLinkToTerminalRoofs(context, ends) {
      // Cover the facade at the joint and stop flush with the roof.
      for (const { footprint, lift } of ends) {
        if (!footprint?.length) continue;
        context.beginPath();
        this.airfieldClipRect(context);
        const [first, ...corners] = footprint.map(point => this.project(raisedPoint(point, -lift.y)));
        context.moveTo(first.x, first.y);
        for (const corner of corners) context.lineTo(corner.x, corner.y);
        context.closePath();
        context.clip('evenodd');
      }
    }

    paintElevatedLinkDeck(context, roof, type, size) {
      const colors = this.colors;
      let [start, end] = roof.map(point => this.project(point));
      // Keep the visible side facing down and right in either placement order.
      const down = projectDirection(-buildingLean, 1);
      const cross = (end.x - start.x) * down.y - (end.y - start.y) * down.x;
      const reverse = cross < 0 || (cross === 0 && end.y < start.y);
      if (reverse) [start, end] = [end, start];
      const length = distance(start, end);
      if (!length) return;
      const half = size / 2;
      const drop = size * 0.48 * Math.abs(cross) / length;
      const deck = new Path2D();
      deck.rect(0, -half, length, size + drop);
      const dx = (end.x - start.x) / length, dy = (end.y - start.y) / length;
      this.surfaceForeground.addPath(deck, { a: dx, b: dy, c: -dy, d: dx, e: start.x, f: start.y });
      context.save();
      context.translate(start.x, start.y);
      context.rotate(Math.atan2(end.y - start.y, end.x - start.x));
      context.fillStyle = colors.terminalGlass;
      context.fillRect(0, half, length, drop);
      if (size >= 5 && drop >= 2) {
        const windows = clamp(Math.ceil(length / (size * 0.48)), 1, 64);
        const pitch = length / windows;
        context.fillStyle = this.nightLighting ? '#ffcd88cc' : colors.terminalGlassLight;
        for (let index = 0; index < windows; index++) {
          context.fillRect((index + 0.08) * pitch, half + drop * 0.18, pitch * 0.84, drop * 0.56);
        }
      }
      const metal = context.createLinearGradient(0, -half, 0, half);
      metal.addColorStop(0, colors.terminalRoofLight);
      metal.addColorStop(1, colors.terminalRoofShade);
      context.fillStyle = metal;
      context.fillRect(0, -half, length, size);
      context.strokeStyle = colors.terminalEdge;
      context.lineWidth = 0.8;
      context.strokeRect(0, -half, length, size);
      if (size >= 4 && length >= 8) {
        if (type === 'jet-bridge') {
          if (reverse) {
            context.translate(length, 0);
            context.scale(-1, 1);
          }
          const joint = Math.min(length * 0.24, size * 0.56);
          context.fillStyle = '#273d50';
          context.fillRect(length - joint, -half, joint, size);
          context.fillStyle = colors.terminalEdge;
          for (let rib = 1; rib < 4; rib++) {
            context.fillRect(length - rib * joint / 4, -half, joint * 0.11, size);
          }
          context.fillRect(length - joint * 1.8, -half, joint * 0.14, size);
          context.fillStyle = colors.terminalRoofLight;
          context.fillRect(length - joint * 1.97, -half, joint * 0.17, size);
        } else {
          this.paintGlazedCrown(context, 0, -size * 0.25, length, size * 0.5,
            clamp(Math.round(length / (size * 0.52)), 1, 48));
        }
      }
      context.restore();
    }

    paintParkingLot(context, points) {
      const [origin, east, , south] = points.map(point => this.project(point));
      const width = distance(origin, east);
      const depth = distance(origin, south);
      const [along, across] = width >= depth ? [east, south] : [south, east];
      const length = Math.max(width, depth);
      const rowDepth = Math.min(width, depth);
      context.save();
      this.path(context, points, true);
      context.fillStyle = this.colors.taxiway;
      context.strokeStyle = this.colors.terminalEdge;
      context.lineWidth = clamp(this.scale * 0.75, 0.8, 3);
      context.fill();
      context.stroke();
      if (rowDepth >= 11) {
        context.transform((along.x - origin.x) / length, (along.y - origin.y) / length,
          (across.x - origin.x) / rowDepth, (across.y - origin.y) / rowDepth, origin.x, origin.y);
        const lotWidth = distance(points[0], points[1]);
        const lotDepth = distance(points[0], points[3]);
        const lanes = Math.min(lotWidth, lotDepth) > 49 ? 2 : 1;
        const slots = clamp(Math.floor(Math.max(lotWidth, lotDepth) / 5.7), 3, 18);
        const pitch = length / (slots + 1.5);
        const band = rowDepth / lanes;
        const bay = Math.min(band * 0.31, pitch * 1.68);
        const paint = ['#dce4e9', '#24475c', '#9cacb9', '#273648', '#c35a49', '#c4cad1', '#337482'];
        const line = clamp(pitch * 0.055, 0.5, 1.7);
        for (let lane = 0; lane < lanes; lane++) {
          const center = band * (lane + 0.5);
          context.fillStyle = '#22394c36';
          context.fillRect(0, center - band * 0.14, length, band * 0.28);
          for (const side of [-1, 1]) {
            const y = center + side * (band * 0.15 + bay / 2) - bay / 2;
            for (let index = 0; index <= slots; index++) {
              const x = (index + 0.75) * pitch;
              context.fillStyle = '#f9f9e6bb';
              context.fillRect(x, y, line, bay);
              if (index === slots || pitch < 3) continue;
              // Deterministic occupancy keeps every car in its bay as the camera moves.
              const key = index * 29 + lane * 11 + side * 3 + slots;
              if (key % 13 < 5) continue;
              context.fillStyle = '#16253166';
              context.fillRect(x + pitch * 0.28, y + bay * 0.2, pitch * 0.67, bay * 0.8);
              context.fillStyle = paint[key % paint.length];
              context.fillRect(x + pitch * 0.18, y + bay * 0.1, pitch * 0.67, bay * 0.8);
              context.fillStyle = '#102938';
              context.fillRect(x + pitch * 0.23, y + bay * 0.26, pitch * 0.57, bay * 0.48);
              context.fillStyle = paint[key % paint.length];
              context.fillRect(x + pitch * 0.24, y + bay * 0.38, pitch * 0.55, bay * 0.24);
              context.fillStyle = '#ffffff55';
              context.fillRect(x + pitch * 0.24, y + bay * 0.38, pitch * 0.55, bay * 0.24);
            }
          }
        }
      }
      context.restore();
    }

    paintTaxiwayLabels(context, occupied, obstructions) {
      if (this.zoom < 0.55) return;
      const minimumLength = (this.zoom >= 1.5 ? 32 : 55) / this.scale;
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
      const radius = (this.chartStyle ? 1 : 3) * scale;
      // Index each obstruction by the rows where a badge centre could hit it.
      // At large airports most stop bars are nowhere near a given candidate.
      const rows = [];
      const addObstacle = box => {
        const pad = height / 2 + 3;
        const top = Math.floor(Math.max(0, box.top - pad) / taxiLabelBandHeight);
        const bottom = Math.floor(Math.min(this.height, box.bottom + pad) / taxiLabelBandHeight);
        for (let row = top; row <= bottom; row++) (rows[row] ??= []).push(box);
      };
      for (const box of occupied) addObstacle(box);
      for (const box of obstructions) addObstacle(box);
      const first = occupied.length;
      context.beginPath();
      for (const { id, segments, length } of this.airfield.labelSites) {
        if (length < minimumLength) break;
        if (names.has(id) || !segments.length || segments[0].length * this.scale < 18) continue;
        const width = Math.max(15 * scale, this.chartTextWidth(context, font, id) + 7 * scale);
        const label = this.placeTaxiwayLabel(segments, width, height, bounds, rows, runways);
        if (!label) continue;
        context.roundRect(label.left, label.top, width, height, radius);
        occupied.push({ ...label, font, radius, textOffset: 0.5 * scale,
          destination: { kind: 'taxiway', id, ...label.anchor } });
        addObstacle(label);
        names.add(id);
      }
      // Accepted badges never overlap. Paint their backgrounds in a single pass.
      context.fillStyle = colors.taxiwayLabelFill;
      context.strokeStyle = colors.taxiwayLabelEdge;
      context.fill();
      context.stroke();
      context.fillStyle = colors.taxiwayLabel;
      for (let i = first; i < occupied.length; i++) {
        const { destination, x, y, textOffset } = occupied[i];
        context.fillText(destination.id, x, y + textOffset);
      }
      context.restore();
    }

    placeTaxiwayLabel(segments, width, height, bounds, rows, runways) {
      const radius = Math.hypot(width, height) / 2;
      // Try either side of longer taxiway legs to keep badges clear of runway markings.
      const offset = this.taxiwayWidth() / 2 + height / 2 + 1.5;
      for (const { start: startWorld, end: endWorld, delta, length: span } of segments) {
        const length = span * this.scale;
        if (length < 18) break;
        const start = this.project(startWorld);
        const dx = delta.x * this.scale;
        const dy = delta.y * this.scale;
        if (start.x + Math.max(0, dx) + offset < bounds.left || start.x + Math.min(0, dx) - offset > bounds.right ||
            start.y + Math.max(0, dy) + offset < bounds.top || start.y + Math.min(0, dy) - offset > bounds.bottom) continue;
        const shiftX = dy * offset / length;
        const shiftY = dx * offset / length;
        for (const progress of [0.5, 0.28, 0.72]) {
          for (const side of [1, -1]) {
            const x = start.x + dx * progress - shiftX * side;
            const y = start.y + dy * progress + shiftY * side;
            if (x - width / 2 < bounds.left + 2 || x + width / 2 > bounds.right - 2 ||
                y - height / 2 < bounds.top + 2 || y + height / 2 > bounds.bottom - 2) continue;
            const label = { x, y, left: x - width / 2, right: x + width / 2, top: y - height / 2, bottom: y + height / 2 };
            const occupied = rows[Math.floor(y / taxiLabelBandHeight)];
            if (occupied?.some(other => overlaps(label, other, 3))) continue;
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

    controlTowerRise(width, depth) {
      return Math.min(Math.min(width, depth) * 2.15, 170 * modelScale / this.scale);
    }

    paintTowerShadow(context, { left, right, top, bottom }) {
      const foot = this.project({ x: (left + right) / 2, y: (top + bottom) / 2 });
      const diameter = Math.min(right - left, bottom - top) * this.scale;
      const reach = this.controlTowerRise(right - left, bottom - top) * this.scale * 0.62;
      context.save();
      context.translate(foot.x, foot.y);
      context.rotate(0.65);
      context.fillStyle = this.colors.terminalShadow;
      context.beginPath();
      context.moveTo(0, -diameter * 0.19);
      context.lineTo(reach * 0.7, -diameter * 0.19);
      context.arc(reach, 0, diameter * 0.47, -2.23, 2.23);
      context.lineTo(0, diameter * 0.19);
      context.closePath();
      context.fill();
      context.restore();
    }

    paintControlTower(context, footprint, rooftop) {
      const { left, right, top, bottom } = footprintBounds(footprint);
      const width = right - left;
      const depth = bottom - top;
      const rise = this.controlTowerRise(width, depth);
      if (rise <= 0) return;

      const corners = [[-0.53, -1], [0.53, -1], [1, -0.53], [1, 0.53],
        [0.53, 1], [-0.53, 1], [-1, 0.53], [-1, -0.53]];
      const center = { x: (left + right) / 2, y: (top + bottom) / 2 };
      const level = (size, elevation) => corners.map(([x, y]) => raisedPoint({
        x: center.x + x * width * size / 2,
        y: center.y + y * depth * size / 2
      }, elevation * rise));
      const { terminalWall, terminalWallShade, terminalEdge, terminalRoofLight,
        terminalRoofShade, towerGlass, towerGlassShade } = this.colors;
      const diameter = Math.min(width, depth) * this.scale;
      const steel = '#233d50';
      const base = rooftop ? rooftop.base : level(0.91, 0);
      const cap = level(1.12, 1);
      const sections = [];
      const section = (bottom, top, ...colors) => {
        this.paintTowerSection(context, bottom, top, ...colors);
        // Each tier is convex. Keep them separate so the sky below the
        // overhanging cab remains open on either side of the narrow shaft.
        sections.push(convexHull([...bottom, ...top]));
      };
      context.save();
      if (rooftop) {
        sections.push(...this.paintTowerFloor(context, rooftop, rise * 0.1));
      } else {
        section(base, level(0.88, 0.1), terminalWall, terminalWallShade, terminalRoofShade);
      }
      section(level(0.59, 0.1), level(0.47, 0.17), terminalWall, terminalWallShade, terminalRoofLight);
      section(level(0.45, 0.17), level(0.34, 0.66), terminalRoofLight, terminalWall, terminalRoofShade);
      // A recessed vertical service spine leads up to the observation deck.
      if (diameter >= 10) {
        this.path(context, [level(0.18, 0.17)[4], level(0.18, 0.17)[5],
          level(0.15, 0.65)[5], level(0.15, 0.65)[4]], true);
        context.fillStyle = towerGlassShade;
        context.fill();
      }
      const gallery = level(0.88, 0.77);
      section(level(0.34, 0.6), level(0.86, 0.714), terminalWallShade, steel, terminalWall);
      section(level(0.99, 0.714), level(0.99, 0.755), terminalRoofLight, terminalWall, terminalRoofLight);
      section(level(0.88, 0.755), gallery, steel, steel, steel);
      section(gallery, level(1.07, 0.957), towerGlass, towerGlassShade, steel, true);
      section(level(1.12, 0.947), cap, terminalRoofLight, terminalWall, terminalRoofLight);
      context.strokeStyle = terminalEdge;
      context.lineWidth = 0.8;
      context.stroke();

      const roof = this.project(raisedPoint(center, rise));
      if (diameter >= 13) {
        this.path(context, level(0.92, 1), true);
        context.fillStyle = terminalRoofShade;
        context.fill();
        section(level(0.62, 1), level(0.57, 1.035), terminalWallShade, steel, terminalRoofLight);
        // The little radar dome and lightning conductors sit behind the main mast.
        const radius = diameter * 0.087;
        const x = roof.x - diameter * 0.18;
        const y = roof.y - diameter * 0.09;
        context.beginPath();
        context.arc(x, y, radius, 0, Math.PI * 2);
        const dome = context.createRadialGradient(x - radius * 0.4, y - radius * 0.4, 0, x, y, radius);
        dome.addColorStop(0, '#ffffff');
        dome.addColorStop(1, terminalWall);
        context.fillStyle = dome;
        context.fill();
        context.beginPath();
        for (const index of [1, 2, 6]) {
          const foot = this.project(level(0.8, 1)[index]);
          context.moveTo(foot.x, foot.y);
          context.lineTo(foot.x, foot.y - diameter * 0.17);
        }
        context.lineWidth = clamp(diameter * 0.016, 0.65, 1.5);
        context.strokeStyle = terminalWallShade;
        context.stroke();
      }

      const screenBounds = footprintBounds([...base, ...cap].map(point => this.project(point)));
      this.cacheBuildingMask(rooftop?.ground ?? footprint, sections);
      const hasAirfieldBeacon = this.nightLighting && !this.airportBeacon;
      if (hasAirfieldBeacon || rise * this.scale >= 14) {
        const beacon = this.paintBeaconFixture(context, roof, clamp(diameter * 0.71, 5, 100));
        screenBounds.top = Math.min(screenBounds.top, beacon.y - 2);
        if (hasAirfieldBeacon) this.airportBeacon = beacon;
        else if (this.nightLighting) this.paintAirfieldLamp(context, beacon.x, beacon.y, 1.25, airfieldLights.runwayEnd);
      }
      context.restore();
      return screenBounds;
    }

    paintBeaconFixture(context, roof, mastHeight) {
      const beacon = { x: roof.x, y: roof.y - mastHeight };
      context.save();
      const width = clamp(mastHeight * 0.06, 1, 3.4);
      const radius = Math.max(1.25, width);
      this.surfaceForeground.rect(roof.x - width * 0.65, beacon.y, width * 1.3, mastHeight);
      this.surfaceForeground.moveTo(beacon.x + radius, beacon.y);
      this.surfaceForeground.arc(beacon.x, beacon.y, radius, 0, Math.PI * 2);
      context.fillStyle = this.colors.terminalWallShade;
      context.fillRect(roof.x - width * 0.65, beacon.y, width * 1.3, mastHeight);
      if (mastHeight >= 12) {
        for (let i = 0; i < 6; i++) {
          context.fillStyle = i % 2 ? '#ebeff1' : '#b94d3e';
          context.fillRect(roof.x - width / 2, beacon.y + i * mastHeight / 6, width, mastHeight / 6);
        }
        context.fillStyle = this.colors.towerGlassShade;
        context.fillRect(roof.x - width * 2, roof.y - mastHeight * 0.08, width * 4, mastHeight * 0.1);
        context.fillRect(roof.x - width * 1.6, roof.y - mastHeight * 0.42, width * 3.2, 1.2);
      }
      context.beginPath();
      context.arc(beacon.x, beacon.y, radius, 0, Math.PI * 2);
      context.fillStyle = this.colors.towerBeacon;
      context.fill();
      context.restore();
      return beacon;
    }

    // The roof glazing and tower use the same axis and opening, including on
    // rotated terminals and the irregular central concourse at San Francisco.
    terminalTowerSite(terminals) {
      for (const { points, type, roofSections } of terminals) {
        if ((type && type !== 'terminal') || !points || points.length < 3) continue;
        const section = roofSections?.[0] || points;
        const { left, right, top, bottom } = footprintBounds(section);
        const center = { x: (left + right) / 2, y: (top + bottom) / 2 };
        if (!insidePolygon(center, points)) continue;
        const lift = this.terminalLift(footprintBounds(points), true, roofSections);
        const clearance = Math.min(...points.map((a, i) => distanceToSegment(center, a, points[(i + 1) % points.length])));
        const width = Math.min(clearance * 1.38, this.worldSpan * 0.016);
        const axis = this.roofAxis(section);
        if (!axis || !width) continue;
        const halfSpan = width * (roofSections ? 0.56 : 0.84);
        const ground = buildingFootprint({ x: 0, y: 0 }, halfSpan * 2, width * 0.74).map(({ x, y }) => ({
          x: center.x + axis.x * x - axis.y * y, y: center.y + axis.y * x + axis.x * y
        }));
        const toRoof = point => ({ x: point.x + lift.x, y: point.y + lift.y });
        return { section, axis, width, halfSpan, ground, base: ground.map(toRoof),
          center: toRoof(center), roof: points.map(toRoof) };
      }
    }

    paintTerminalTower(context, rooftop) {
      const { center, width, roof } = rooftop;
      if (width * this.scale < 5) {
        if (this.nightLighting) this.airportBeacon = this.paintBeaconFixture(context, this.project(center), 5);
        return;
      }
      const footprint = buildingFootprint(center, width, width);
      context.save();
      this.path(context, roof, true);
      context.clip();
      this.paintBuildingShadow(context, rooftop.base, this.controlTowerRise(width, width) * 0.1);
      this.paintTowerShadow(context, footprintBounds(footprint));
      context.restore();
      return this.paintControlTower(context, footprint, rooftop);
    }

    // Continue the terminal glazing up to a low operations floor, with a
    // shorter bank of roof lights on each side of the tower shaft.
    paintTowerFloor(context, { base, axis, halfSpan, width, center }, height) {
      const lift = raisedPoint({ x: 0, y: 0 }, height);
      const roof = base.map(point => raisedPoint(point, height));
      const walls = this.paintTerminalWalls(context, base, roof, lift, 'terminal');
      const start = this.project(roof[0]), end = this.project(roof[2]);
      const metal = context.createLinearGradient(start.x, start.y, end.x, end.y);
      metal.addColorStop(0, this.colors.terminalRoofLight);
      metal.addColorStop(1, this.colors.terminalRoofShade);
      this.path(context, roof, true);
      context.fillStyle = metal;
      context.fill();
      context.strokeStyle = this.colors.terminalRoofLight;
      context.lineWidth = clamp(width * this.scale * 0.024, 0.6, 2.8);
      context.stroke();
      context.save();
      context.clip();
      const span = halfSpan - width * 0.45;
      if (span * this.scale >= 5) {
        context.save();
        this.orientRoof(context, start, axis);
        for (const x of [width * 0.08, halfSpan + width * 0.37]) {
          this.paintGlazedCrown(context, x, width * 0.2, span, width * 0.34, span < width * 0.2 ? 1 : 2);
        }
        context.restore();
      }
      this.paintTowerShadow(context, footprintBounds(buildingFootprint(raisedPoint(center, height), width, width)));
      context.restore();
      return [roof, ...walls];
    }

    paintTowerSection(context, base, roof, front, side, top, glazed = false) {
      for (const [index, start] of base.entries()) {
        const next = (index + 1) % base.length;
        const end = base[next];
        const dx = end.x - start.x;
        const dy = end.y - start.y;
        if (dx + buildingLean * dy >= 0) continue;
        this.path(context, [start, end, roof[next], roof[index]], true);
        context.fillStyle = index < 4 ? side : front;
        context.fill();
        if (index === 3 || index === 5) {
          context.fillStyle = index === 3 ? '#10223333' : '#ffffff29';
          context.fill();
        }

        if (!glazed) continue;
        const panes = Math.min(5, Math.floor(distance(roof[index], roof[next]) * this.scale / 3));
        if (panes < 2) continue;
        const paneEdge = (i, t) => ({ x: base[i].x + (roof[i].x - base[i].x) * t,
          y: base[i].y + (roof[i].y - base[i].y) * t });
        this.path(context, [paneEdge(index, 0.55), paneEdge(next, 0.55), roof[next], roof[index]], true);
        context.fillStyle = this.nightLighting ? '#ffe0a3cc' : '#84d3e7a8';
        context.fill();
        context.beginPath();
        for (let pane = 0; pane < panes; pane++) {
          const progress = pane / panes;
          const foot = this.project({ x: start.x + dx * progress, y: start.y + dy * progress });
          const rim = this.project({
            x: roof[index].x + (roof[next].x - roof[index].x) * progress,
            y: roof[index].y + (roof[next].y - roof[index].y) * progress
          });
          context.moveTo(foot.x, foot.y);
          context.lineTo(rim.x, rim.y);
        }
        context.strokeStyle = this.nightLighting ? '#18374c' : this.colors.towerMullion;
        context.lineWidth = clamp(0.32 * this.scale, 0.7, 1.8);
        context.stroke();
      }
      this.path(context, roof, true);
      context.fillStyle = top;
      context.fill();
    }

    terminalLift(bounds, passengerTerminal = true, roofSections, scale = this.scale) {
      const width = bounds ? bounds.right - bounds.left : Infinity;
      const depth = bounds ? bounds.bottom - bounds.top : Infinity;
      // Low concourse roofs leave room for aircraft on either side of a pier.
      const rise = passengerTerminal
        ? Math.min(this.worldSpan * (roofSections ? 0.009 : 0.016), width * 0.51, depth * 0.51, 42 * modelScale / scale)
        : Math.min(this.worldSpan * 0.012, width * 0.36, depth * 0.36, 36 * modelScale / scale);
      return rise * scale >= 1 ? raisedPoint({ x: 0, y: 0 }, rise) : { x: 0, y: 0 };
    }

    paintBuildingShadow(context, footprint, rise) {
      context.save();
      context.fillStyle = this.colors.terminalShadow;
      const length = rise * this.scale;
      // Keep the contact shadow tight. A second, longer silhouette falls away from the sun.
      context.translate(length * 0.43, length * 0.33);
      this.path(context, footprint, true);
      context.fill();
      context.translate(-length * 0.32, -length * 0.23);
      this.path(context, footprint, true);
      context.fill();
      context.restore();
    }

    cacheBuildingMask(footprint, faces) {
      const parts = faces.map(face => {
        const points = face.map(point => this.project(point));
        // A common winding keeps overlapping roofs, walls and tower tiers solid
        // when the ground route passes under several of them at once.
        if (polygonWinding(points) < 0) points.reverse();
        const path = new Path2D();
        path.moveTo(points[0].x, points[0].y);
        for (let i = 1; i < points.length; i++) path.lineTo(points[i].x, points[i].y);
        path.closePath();
        this.surfaceForeground.addPath(path);
        this.airfieldClipRect(path);
        return { path, points, bounds: footprintBounds(points) };
      });
      this.buildingMasks.push({ footprint, parts, bounds: footprintBounds(parts.flatMap(part => part.points)) });
    }

    paintTerminals(context, terminals, rooftop) {
      const colors = this.colors;
      const buildings = [];
      for (const terminal of terminals) {
        const { points, type, parkingSpaces } = terminal;
        if (!points || points.length < 3) continue;
        if (parkingSpaces) {
          this.paintParkingLot(context, points);
          continue;
        }
        const bounds = footprintBounds(points);
        const lift = this.terminalLift(bounds, !type || type === 'terminal', terminal.roofSections);
        if (type !== 'tower') {
          // Include the entire roof, walls and cast shadow at the edge of the view.
          const { left, top, right, bottom } = bounds;
          const center = this.project({ x: (left + right) / 2, y: (top + bottom) / 2 });
          const radius = Math.hypot(right - left, bottom - top) / 2 + Math.hypot(lift.x, lift.y);
          if (!this.inAirfieldView(center.x, center.y, radius * this.scale + 3)) continue;
        }
        buildings.push({ ...terminal, lift, bounds });
      }
      // All cast shadows belong on the ground, including on closely spaced custom sites.
      for (const { points, type, bounds, lift } of buildings) {
        if (type === 'tower') this.paintTowerShadow(context, bounds);
        else if (lift.y) this.paintBuildingShadow(context, points, -lift.y);
      }
      buildings.sort((a, b) => a.bounds.bottom - b.bounds.bottom);
      for (const { points, type, roofSections, lift, bounds } of buildings) {
        if (type === 'tower') continue;
        const toRoof = point => ({ x: point.x + lift.x, y: point.y + lift.y });
        const roof = points.map(toRoof);
        const walls = lift.y ? this.paintTerminalWalls(context, points, roof, lift, type) : [];
        this.cacheBuildingMask(points, [roof, ...walls]);
        const start = this.project(toRoof({ x: bounds.left, y: bounds.top }));
        const end = this.project(toRoof({ x: bounds.right, y: bounds.bottom }));
        const roofLight = context.createLinearGradient(start.x, start.y, end.x, end.y);
        roofLight.addColorStop(0, colors.terminalRoofLight);
        roofLight.addColorStop(1, colors.terminalRoofShade);
        this.path(context, roof, true);
        context.fillStyle = roofLight;
        context.fill();
        context.save();
        context.clip();
        for (const section of roofSections ?? [points]) {
          this.paintTerminalRoofDetails(context, section === points ? roof : section.map(toRoof), type,
            section === rooftop?.section ? rooftop : null);
        }
        // One raised parapet on the shared outer wall, never between adjoining concourses.
        this.path(context, roof, true);
        const rim = clamp(0.55 * this.scale, 0.55, 3.6);
        context.lineWidth = rim * 3.5;
        context.strokeStyle = '#2036463d';
        context.stroke();
        context.lineWidth = rim * 2.4;
        context.strokeStyle = colors.terminalRoofLight;
        context.stroke();
        context.restore();
        context.strokeStyle = colors.terminalEdge;
        context.lineWidth = clamp(this.scale * 0.23, 0.6, 1.4);
        context.stroke();
      }
    }

    paintTerminalWalls(context, footprint, roof, lift, type) {
      const winding = polygonWinding(footprint);
      const walls = [];
      for (const [index, start] of footprint.entries()) {
        const next = (index + 1) % footprint.length;
        const end = footprint[next];
        const dx = end.x - start.x;
        const dy = end.y - start.y;
        // The visible walls face away from the roof offset, in either polygon winding.
        if (winding * (dx * lift.y - dy * lift.x) <= 0) continue;
        const wall = [start, end, roof[next], roof[index]];
        walls.push(wall);
        this.path(context, wall, true);
        context.fillStyle = Math.abs(dx) >= Math.abs(dy) ? this.colors.terminalWall : this.colors.terminalWallShade;
        context.fill();
        this.paintTerminalFacade(context, start, end, roof[index], type);
      }
      return walls;
    }

    serviceColor(type) {
      if (type === 'fire') return '#c1493b';
      if (type === 'police') return '#3371aa';
      if (type === 'operations') return '#d28c2a';
      return this.colors.terminalEdge;
    }

    paintTerminalFacade(context, start, end, raised, type) {
      const base = this.project(start);
      const corner = this.project(end);
      const roof = this.project(raised);
      const span = distance(base, corner);
      if (span < 6) return;
      const edge = { x: (corner.x - base.x) / span, y: (corner.y - base.y) / span };
      const rise = { x: roof.x - base.x, y: roof.y - base.y };
      const height = Math.abs(edge.x * rise.y - edge.y * rise.x);
      if (height < 1.8) return;
      // A long concourse can cross the viewport with most of its glass bays outside.
      const radius = Math.max(Math.abs(corner.x - base.x) + Math.abs(rise.x),
        Math.abs(corner.y - base.y) + Math.abs(rise.y)) / 2;
      if (!this.inAirfieldView((corner.x + roof.x) / 2, (corner.y + roof.y) / 2, radius + 2)) return;

      const { terminalRoofLight, terminalGlassLight, terminalWallShade } = this.colors;
      const inset = Math.min(1.15 * this.scale, span * 0.07);
      context.save();
      context.transform(edge.x, edge.y, rise.x, rise.y, base.x, base.y);
      context.fillStyle = '#192f40';
      context.fillRect(0, 0, span, 0.12);
      if (!type || type === 'terminal' || type === 'police') {
        const glass = context.createLinearGradient(0, 0.14, 0, 0.84);
        glass.addColorStop(0, '#17364a');
        glass.addColorStop(0.65, this.nightLighting ? '#214357' : '#3a7287');
        glass.addColorStop(0.67, this.nightLighting ? '#476373' : terminalGlassLight);
        glass.addColorStop(1, '#2a5b73');
        context.fillStyle = glass;
        context.fillRect(0, 0.09, span, 0.82);
        const bays = clamp(Math.round(span / Math.max(4, 5 * this.scale)), 1, 88);
        const spacing = span / bays;
        const frame = clamp(spacing * 0.1, 0.65, 2.8);
        for (let i = 0; i < bays; i++) {
          const x = i * spacing;
          const lit = this.nightLighting && (i * 7 + bays) % 11 >= 3;
          context.fillStyle = lit ? ((i + bays) % 3 ? '#ffd592bb' : '#ffddaed9') : '#ffffff1f';
          context.fillRect(x + frame, 0.31, spacing - frame * 1.4, 0.44);
          context.fillStyle = i % 3 ? terminalWallShade : terminalRoofLight;
          context.fillRect(x, 0.08, frame, 0.85);
          if (spacing > 9) {
            context.fillStyle = '#15384a';
            context.fillRect(x + spacing * 0.52, 0.08, frame * 0.43, 0.83);
          }
        }
        context.fillStyle = '#172d408f';
        context.fillRect(0, 0.24, span, 0.05);
        context.fillStyle = type === 'police' ? this.serviceColor(type) : terminalRoofLight;
        context.fillRect(0, 0.87, span, 0.13);
      } else {
        const hangar = type === 'hangar';
        const count = hangar ? 1 : 3;
        const spacing = (span - 2 * inset) / count;
        context.fillStyle = this.serviceColor(type);
        context.fillRect(0, 0.03, span, 0.92);
        for (let i = 0; i < count; i++) {
          const x = inset + i * spacing + spacing * 0.06;
          const w = 0.88 * spacing;
          context.fillStyle = '#263a4a';
          context.fillRect(x, 0.02, w, 0.77);
          context.fillStyle = terminalRoofLight;
          context.fillRect(x + w * 0.035, 0.04, w * 0.93, 0.65);
          context.fillStyle = terminalWallShade;
          for (let j = 1; j < 5; j++) {
            if (hangar) context.fillRect(x + j * w / 5, 0.04, w * 0.014, 0.65);
            else context.fillRect(x, j * 0.125, w, 0.02);
          }
          context.fillStyle = this.nightLighting ? '#ffda95' : '#284c5d';
          const windows = hangar ? 10 : 3;
          for (let j = 0; j < windows; j++) {
            context.fillRect(x + (0.23 + j) * w / windows, 0.42, w / windows * 0.65, 0.14);
          }
        }
      }
      context.fillStyle = '#15293766';
      context.fillRect(0, 0.92, span, 0.08);
      context.restore();
    }

    roofAxis(roof) {
      // Align the seams with the building in world space. Screen-space right angles
      // would skew the roof panels away from the facade on diagonal taxi aprons.
      let longest = 0;
      let axis;
      for (const [index, start] of roof.entries()) {
        const end = roof[(index + 1) % roof.length];
        const length = distance(start, end);
        if (length <= longest) continue;
        axis = { x: (end.x - start.x) / length, y: (end.y - start.y) / length };
        longest = length;
      }
      if (!axis) return;
      return projectDirection(axis.x, axis.y).x < 0 ? { x: -axis.x, y: -axis.y } : axis;
    }

    orientRoof(context, origin, axis) {
      const along = projectDirection(axis.x, axis.y);
      const across = projectDirection(-axis.y, axis.x);
      context.transform(along.x, along.y, across.x, across.y, origin.x, origin.y);
      context.scale(this.scale, this.scale);
    }

    paintTerminalRoofDetails(context, roof, type, rooftop) {
      const axis = rooftop?.axis ?? this.roofAxis(roof);
      if (!axis) return;
      const outline = roof.map(({ x, y }) => ({
        x: x * axis.x + y * axis.y, y: -x * axis.y + y * axis.x
      }));
      const { left, right, top, bottom } = footprintBounds(outline);
      const width = right - left;
      const depth = bottom - top;
      if (width * this.scale < 10 || depth * this.scale < 4) return;

      const origin = this.project({ x: left * axis.x - top * axis.y, y: left * axis.y + top * axis.x });
      context.save();
      this.path(context, roof, true);
      context.clip();
      this.orientRoof(context, origin, axis);
      const bays = clamp(Math.round(width / 6), 2, 52);
      const pitch = width / bays;
      const seam = clamp(0.6 / this.scale, 0.17, 0.42);
      if (pitch * this.scale >= 3.4) {
        for (let i = 1; i < bays; i++) {
          context.fillStyle = '#22405837';
          context.fillRect(pitch * i, 0, seam, depth);
          context.fillStyle = '#ffffff47';
          context.fillRect(pitch * i - seam, 0, seam, depth);
        }
      }
      if (!type || type === 'terminal') {
        let opening;
        if (rooftop && rooftop.width * this.scale >= 5) {
          const x = rooftop.center.x * axis.x + rooftop.center.y * axis.y - left;
          opening = { left: x - rooftop.halfSpan, right: x + rooftop.halfSpan };
        }
        if (roof.length > 4) {
          const local = outline.map(point => ({ x: point.x - left, y: point.y - top }));
          this.paintConcourseGlass(context, local, depth, opening);
        } else {
          const skylight = depth * 0.31;
          const margin = Math.min(width * 0.15, depth * 0.95);
          this.paintSkylights(context, margin, depth * 0.32, width - 2 * margin, skylight, opening);
          const unit = Math.min(depth * 0.21, margin * 0.58);
          this.paintRoofPlant(context, (margin - unit) / 2, depth * 0.5 - unit, unit);
          this.paintRoofPlant(context, width - (margin + unit) / 2, depth * 0.5 - unit, unit);
          if (depth * this.scale >= 16) {
            // Louvered overhangs along the two long passenger halls.
            for (const edge of [0.1, 0.85]) {
              context.fillStyle = this.colors.terminalWallShade;
              context.fillRect(1, edge * depth, width - 2, depth * 0.05);
              context.fillStyle = '#f2fafbb3';
              context.fillRect(1, edge * depth, width - 2, depth * 0.016);
            }
          }
        }
      } else {
        this.paintServiceRoof(context, type, width, depth);
      }
      context.restore();
    }

    paintConcourseGlass(context, outline, depth, opening) {
      // Find a clear inset span across the bent roof, so each bank of glass
      // finishes inside its own concourse instead of being sliced off at the eaves.
      const height = Math.min(7, depth * 0.26);
      const intervals = y => {
        const hits = [];
        for (let i = 0; i < outline.length; i++) {
          const a = outline[i], b = outline[(i + 1) % outline.length];
          if ((a.y > y) !== (b.y > y)) hits.push(a.x + (b.x - a.x) * (y - a.y) / (b.y - a.y));
        }
        return hits.sort((a, b) => a - b);
      };
      let span = 0, x, y;
      for (let row = 1; row < 10; row++) {
        const mid = row * depth / 10;
        const upper = intervals(mid - height * 0.7);
        const lower = intervals(mid + height * 0.7);
        for (let i = 0; i < upper.length; i += 2) {
          for (let j = 0; j < lower.length; j += 2) {
            const start = Math.max(upper[i], lower[j]);
            const width = Math.min(upper[i + 1], lower[j + 1]) - start;
            if (width <= span) continue;
            span = width;
            x = start;
            y = mid - height / 2;
          }
        }
      }
      if (span <= 8) return;
      this.paintSkylights(context, x + span * 0.14, y, span * 0.72, height, opening);
      if (span > 33) {
        const unit = Math.min(height * 0.42, span * 0.075);
        this.paintRoofPlant(context, x + span * 0.087 - unit / 2, y + height / 2 - unit, unit);
      }
    }

    paintSkylights(context, x, y, width, depth, opening) {
      const bank = (left, span) => {
        if (span < 4) return;
        this.paintGlazedCrown(context, left, y, span, depth, clamp(Math.round(span / 5), 2, 22));
      };
      if (opening && opening.left < x + width && opening.right > x) {
        bank(x, opening.left - x);
        bank(opening.right, x + width - opening.right);
      } else {
        bank(x, width);
      }
    }

    paintServiceRoof(context, type, width, depth) {
      const trim = depth * 0.115;
      if (type === 'hangar') {
        const arch = context.createLinearGradient(0, 0, 0, depth);
        arch.addColorStop(0, '#28557438');
        arch.addColorStop(0.33, '#ffffff78');
        arch.addColorStop(0.6, '#ffffff12');
        arch.addColorStop(1, '#152f4b68');
        context.fillStyle = arch;
        context.fillRect(0, 0, width, depth);
        for (let i = 0; i < 3; i++) {
          this.paintGlazedCrown(context, width * (0.08 + i * 0.3), depth * 0.38, width * 0.24, trim, 3);
        }
        return;
      }
      context.fillStyle = this.serviceColor(type);
      context.fillRect(0, 0, width, trim);
      context.fillRect(0, depth - trim, width, trim);
      if (type === 'police') {
        context.fillStyle = '#e5f1f8';
        for (let i = 1; i < 10; i += 2) context.fillRect(i * width / 10, depth - trim, width / 10, trim);
      }
      this.paintRoofPlant(context, width * 0.14, depth * 0.28, depth * 0.21);
      this.paintGlazedCrown(context, width * 0.44, depth * 0.32, width * 0.43, depth * 0.21, 4);
      context.fillStyle = this.colors.terminalWallShade;
      context.fillRect(width * 0.44, depth * 0.62, width * 0.43, depth * 0.08);
    }

    paintRoofPlant(context, x, y, size) {
      if (size * this.scale < 3) return;
      context.save();
      context.translate(x, y);
      context.scale(size, size);
      context.fillStyle = '#1932484d';
      context.fillRect(0.14, 0.15, 1, 2);
      context.fillStyle = this.colors.terminalWallShade;
      context.fillRect(0, 0, 1, 2.04);
      context.fillStyle = this.colors.terminalRoofLight;
      context.fillRect(0, 0, 0.96, 1.93);
      for (const center of [0.49, 1.45]) {
        context.beginPath();
        context.arc(0.48, center, 0.35, 0, Math.PI * 2);
        context.fillStyle = '#253e53';
        context.fill();
        context.fillStyle = this.colors.terminalEdge;
        for (let i = -2; i <= 2; i++) context.fillRect(0.19, center + i * 0.125, 0.58, 0.065);
      }
      context.restore();
    }

    paintGlazedCrown(context, x, y, width, depth, sections) {
      const { terminalRoofLight } = this.colors;
      const pitch = width / sections;
      const frame = Math.min(pitch * 0.13, depth * 0.09);
      context.fillStyle = '#1c344655';
      context.fillRect(x + frame, y + frame * 2.1, width, depth);
      const glass = context.createLinearGradient(0, y, 0, y + depth);
      glass.addColorStop(0, '#264e60');
      glass.addColorStop(0.21, this.nightLighting ? '#578da2' : '#63adbd');
      glass.addColorStop(0.36, this.nightLighting ? '#b5d8d7' : '#c7eced');
      glass.addColorStop(0.48, '#5195ac');
      glass.addColorStop(0.5, '#2d657e');
      glass.addColorStop(1, '#16364c');
      context.fillStyle = glass;
      context.fillRect(x, y, width, depth);
      context.fillStyle = '#e0f6f7ae';
      context.fillRect(x, y - frame * 0.6, width, frame * 0.78);
      context.fillRect(x, y + depth * 0.48, width, frame * 0.5);
      for (let i = 0; i <= sections; i++) {
        const rib = x + clamp(i * pitch - frame / 2, 0, width - frame);
        context.fillStyle = '#14324488';
        context.fillRect(rib + frame * 0.7, y, frame, depth);
        context.fillStyle = terminalRoofLight;
        context.fillRect(rib, y, frame, depth + frame * 0.7);
      }
    }

    paintGates(context, gates) {
      const { colors } = this;
      for (const [index, gate] of gates.entries()) {
        // A stand directly on a taxi lane has no space for a separate parking box.
        if (gate.taxiwayEntry && distance(gate, gate.taxiwayEntry) < this.worldSpan * 0.006) continue;
        const point = this.project(gate);
        const size = this.worldSpan * this.fitScale / 1000 * (gate.kind === 'ga' ? 0.78 : 1);
        const detail = size * this.zoom;
        if (!this.inAirfieldView(point.x, point.y, 16 * detail + 1)) continue;
        context.save();
        context.translate(point.x, point.y);
        this.orientGroundModel(context, standHeading(gate), size);
        // Clipped corners leave the access lane clear on both sides of a parked aircraft.
        context.lineJoin = 'round';
        context.beginPath();
        context.moveTo(-8.3, 9);
        context.lineTo(-8.3, -3.8);
        context.lineTo(-4.3, -8);
        context.lineTo(4.3, -8);
        context.lineTo(8.3, -3.8);
        context.lineTo(8.3, 9);
        context.strokeStyle = colors.gate;
        context.lineWidth = Math.max(0.64, 0.85 / detail);
        context.stroke();
        if (detail > 1.6) {
          context.strokeStyle = colors.standSafety;
          context.lineWidth = 0.32;
          context.stroke();
          context.fillStyle = colors.gate;
          for (let x = -8; x <= 8; x += 1.6) {
            if (Math.abs(x) > 1) context.fillRect(x, 9, 0.9, 0.32);
          }
        }
        context.fillStyle = '#3d484c';
        context.fillRect(-3, -0.45, 6, 0.9);
        context.fillStyle = colors.taxiwayLine;
        context.fillRect(-2.75, -0.25, 5.5, 0.5);
        if (detail > 2) {
          for (const y of [1, 2.1]) {
            context.fillStyle = '#3d484cb3';
            context.fillRect(-1.6, y - 0.1, 3.2, 0.52);
            context.fillStyle = colors.taxiwayLine;
            context.fillRect(-1.5, y, 3, 0.32);
          }
          if (gate.kind !== 'ga') this.paintRampEquipment(context, index);
        }
        context.restore();
      }
    }

    paintRampEquipment(context, index) {
      // The striped equipment box and baggage carts sit outside the wing clearance line.
      context.save();
      if (index % 2) context.scale(-1, 1);
      context.translate(-7.9, -8.6);
      context.strokeStyle = this.colors.standSafety;
      context.lineWidth = 0.28;
      context.beginPath();
      for (let i = 0; i < 5; i++) {
        context.moveTo(0, 0.8 + i * 0.7);
        context.lineTo(0.8 + i * 0.7, 0);
      }
      context.stroke();
      if (index % 3 === 1) {
        context.translate(14.5, 1.05);
        for (let i = 0; i < 2; i++) {
          context.fillStyle = '#22334270';
          context.fillRect(0.2, 0.42, 2.45, 1.42);
          context.fillStyle = '#2f4756';
          context.fillRect(0, 0, 2.35, 1.38);
          context.fillStyle = i ? '#d8e4e8' : '#eeb75e';
          context.fillRect(0.05, 0, 2.25, 1.04);
          context.fillStyle = '#ffffffb8';
          context.fillRect(0.05, 0, 2.25, 0.24);
          context.translate(1.15, 2);
        }
      }
      context.restore();
    }

    apronServiceRoutes() {
      // Find short service runs on the concrete apron. They never enter the
      // simulation's taxi graph, even where a stand lead-in crosses the apron.
      const { gates = [], runways, taxiways = [], terminals = [], links = [] } = this.airport;
      const { pads, apronLights } = this.airfield;
      const unit = this.worldSpan / 1000;
      const obstacles = terminals.flatMap(({ points, type, roofSections }) => {
        const lift = this.terminalLift(footprintBounds(points), !type || type === 'terminal', roofSections, 1);
        return [points, points.map(p => ({ x: p.x + lift.x, y: p.y + lift.y }))];
      });
      const lanes = [];
      for (const { ends, widthWorld } of runways) {
        if (ends.length === 2) lanes.push([ends[0], ends[1], (widthWorld || 9 * unit) + 3 * unit]);
      }
      for (const { points, stand } of taxiways) {
        if (stand) continue;
        for (let i = 1; i < points.length; i++) lanes.push([points[i - 1], points[i], 6 * unit]);
      }
      for (const { start, end, width } of links) lanes.push([start, end, width / 2 + 2 * unit]);
      const clearOfEdge = (p, polygon) => polygon.every((a, i) =>
        distanceToSegment(p, a, polygon[(i + 1) % polygon.length]) > 1.4 * unit);
      const clear = p => pads.some(pad => insidePolygon(p, pad) && clearOfEdge(p, pad))
        && gates.every(gate => distance(p, gate) > 8.5 * unit)
        && apronLights.every(light => distance(p, light) > 1.8 * unit)
        && lanes.every(([a, b, gap]) => distanceToSegment(p, a, b) > gap)
        && obstacles.every(shape => !insidePolygon(p, shape) && clearOfEdge(p, shape));

      const routes = [];
      const count = Math.min(gates.length, clamp(Math.ceil(gates.length / 4), 2, 4));
      for (let i = 0; i < count; i++) {
        const gate = gates[Math.floor((i + 0.5) * gates.length / count)];
        const forward = standHeading(gate);
        const heading = forward + 90;
        let best;
        // Try the terminal frontage first, then the service strip behind the bays.
        for (const offset of [16, 9.5, -12, 23]) {
          const middle = extendHeading(gate, forward, offset * unit);
          let start;
          for (let step = -34; step <= 34; step += 2) {
            const p = extendHeading(middle, heading, step * unit);
            if (!clear(p)) {
              start = null;
              continue;
            }
            start ??= p;
            const length = distance(start, p) / unit;
            if (length >= 18 && length > (best?.length ?? 0) + 0.1) best = { start, end: p, length, heading };
          }
          if (best?.length >= 52) break;
        }
        if (!best) continue;
        routes.push(best);
        lanes.push([best.start, best.end, 10 * unit]);
      }
      return routes;
    }

    paintApronTraffic(context, flights, elapsed, reducedMotion) {
      const unit = this.worldSpan / 1000;
      const size = Math.min(unit * this.fitScale, 1.45);
      const detail = size * this.zoom;
      if (detail < 0.55) return;
      const routes = this.airfield.apronRoutes ??= this.apronServiceRoutes();
      for (const [i, route] of routes.entries()) {
        const kind = ['baggage', 'catering', 'van'][i % 3];
        const duration = (route.length - 9) / (2.3 + i * 0.32);
        const cycle = duration + 12;
        const time = (reducedMotion ? 0 : elapsed) + cycle * (0.21 + i * 0.34);
        const phase = time % cycle;
        const reverse = (Math.floor(time / cycle) + i) % 2;
        // Pull away gently, stop for loading, then leave a gap before the return run.
        let opacity = clamp(Math.min(phase, duration + 8 - phase) / 1.6, 0, 1);
        if (!opacity) continue;
        const t = clamp((phase - 2) / duration, 0, 1);
        const along = 4.5 + (route.length - 9) * t * t * (3 - 2 * t);
        const heading = route.heading + (reverse ? 180 : 0);
        const center = extendHeading(reverse ? route.end : route.start, heading, along * unit);
        const p = this.project(center);
        const margin = 5 * detail;
        if (p.x < -margin || p.x > this.width + margin || p.y < -margin || p.y > this.height + margin) continue;
        // Fade out beside an aircraft before it reaches the crossing. A service
        // vehicle has no selectable target, occupancy, collision or radio state.
        for (const flight of flights) {
          if (isAirborne(flight)) continue;
          const gap = distance(flight, center) * this.fitScale;
          opacity *= clamp((gap - 10 * aircraftModel(flight).size) / 4, 0, 1);
          if (!opacity) break;
        }
        if (!opacity) continue;
        context.save();
        // Masts, towers and signs are already painted into the cached terrain.
        // Leave them in front when a vehicle passes behind them.
        for (const box of this.apronForeground) {
          if (!contains(box, p, margin)) continue;
          context.beginPath();
          context.rect(0, 0, this.width, this.height);
          context.rect(box.left, box.top, box.right - box.left, box.bottom - box.top);
          context.clip('evenodd');
        }
        context.translate(p.x, p.y);
        context.globalAlpha *= opacity * 0.92;
        this.orientGroundModel(context, heading, size);
        this.paintApronVehicle(context, kind);
        context.restore();
      }
    }

    paintApronVehicle(context, kind) {
      const baggage = kind === 'baggage';
      const catering = kind === 'catering';
      const panel = (x, y, w, h, color) => {
        context.fillStyle = color;
        context.fillRect(x, y, w, h);
      };
      const ink = '#263744';
      const cab = baggage ? '#edb54b' : '#e1e9ed';
      if (baggage) {
        // A low tug with two coupled luggage dollies.
        context.translate(0, -2.65);
        panel(-0.09, 0.8, 0.18, 4, ink);
        for (const y of [1.55, 3.85]) {
          panel(-0.55, y + 0.24, 1.62, 2.06, '#13223852');
          panel(-0.8, y, 1.6, 1.92, ink);
          panel(-0.68, y + 0.1, 1.36, 1.57, '#9aaeba');
          panel(-0.55, y + 0.15, 1.1, 0.7, '#e0e7e9');
          panel(-0.55, y + 1, 1.1, 0.54, y < 3 ? '#c78a49' : '#577b98');
        }
      }
      const length = baggage ? 2.45 : catering ? 4.5 : 3.45;
      const nose = -length / 2;
      panel(-0.55, nose + 0.4, 1.86, length, '#13223852');
      for (const axle of [nose + 0.38, -nose - 0.95]) panel(-0.95, axle, 1.9, 0.6, '#1b2935');
      panel(-0.86, nose, 1.72, length, ink);
      panel(-0.75, nose + 0.08, 1.5, length - 0.34, cab);
      panel(-0.64, nose + 0.34, 1.28, 0.49, '#344e5e');
      panel(-0.56, nose + 0.37, 1.12, 0.12, '#91b8ca');
      if (catering) {
        panel(-0.97, nose + 1.45, 1.94, 3.04, '#52778a');
        panel(-0.92, nose + 1.18, 1.84, 2.98, '#f1f2e9');
        panel(-0.91, nose + 3.5, 1.82, 0.32, '#358ca1');
        panel(-0.47, nose + 1.43, 0.94, 0.6, '#afbec2');
      } else {
        panel(-0.56, -nose - 0.79, 1.12, 0.44, baggage ? '#5c6670' : '#446479');
        if (!baggage) panel(-0.72, nose + 1.33, 1.44, 0.31, '#dfa53e');
      }
      if (this.nightLighting) {
        for (const x of [-0.6, 0.35]) {
          panel(x, nose - 0.04, 0.25, 0.22, '#fff6bf');
          panel(x, -nose - 0.18, 0.25, 0.14, '#e7775d');
        }
      }
    }

    paintTerminalSigns(context, terminals, occupied) {
      const size = 10 * this.labelScales.gate;
      const area = this.usableArea;
      context.save();
      context.font = `700 ${size}px Roboto, sans-serif`;
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      for (const { id, points, sign, type, roofSections } of terminals) {
        if (!sign) continue;
        const bounds = footprintBounds(points);
        const span = Math.min(bounds.right - bounds.left, bounds.bottom - bounds.top);
        if (span * this.scale < size * 0.82) continue;
        const lift = this.terminalLift(bounds, type === 'terminal', roofSections);
        const { x, y } = this.project({ x: sign.x + lift.x, y: sign.y + lift.y });
        const half = context.measureText(id).width / 2 + 3;
        const label = { left: x - half, top: y - size * 0.68, right: x + half, bottom: y + size * 0.68, radius: 0 };
        if (label.left < area.left || label.top < area.top || label.right > area.right || label.bottom > area.bottom ||
          occupied.some(other => overlaps(label, other, 3))) continue;
        context.fillStyle = '#233f52';
        context.fillRect(label.left, label.top, half * 2, size * 1.36);
        context.fillStyle = '#fff';
        context.fillText(id, x, y + 0.5);
        occupied.push(label);
      }
      context.restore();
    }

    paintGateLabels(context, gates, occupied) {
      if (!((this.zoom > 1.45 && this.width > 490) || this.zoom > 2)) return;
      const size = 10 * this.labelScales.gate;
      const { left, top, right, bottom } = this.usableArea;
      const roofs = (this.airport.terminals ?? []).map(({ points, type, roofSections }) => {
        const lift = this.terminalLift(footprintBounds(points), !type || type === 'terminal', roofSections);
        const roof = points.map(p => this.project({ x: p.x + lift.x, y: p.y + lift.y }));
        return { roof, bounds: footprintBounds(roof) };
      });
      const taxiwayIds = new Set();
      for (const { destination } of occupied) {
        if (destination?.kind === 'taxiway') taxiwayIds.add(destination.id);
      }
      context.save();
      const font = `600 ${size}px ${MONO}`;
      context.font = font;
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.lineJoin = 'round';
      context.lineWidth = 2.5;
      context.strokeStyle = this.colors.slab;
      context.fillStyle = this.colors.ground;
      const sites = this.airfield.gateSites ??= gates.map(gate => {
        const gap = (gate.kind === 'ga' ? 8.5 : 10.5) * this.worldSpan / 1000;
        const heading = standHeading(gate);
        return { id: gate.id, points: [110, -110, 145, -145].map(offset => extendHeading(gate, heading + offset, gap)) };
      });
      for (const { id, points } of sites) {
        // A custom stand can already have a clickable sign with the very same ID.
        if (taxiwayIds.has(id)) continue;
        const half = this.chartTextWidth(context, font, id) / 2;
        for (const point of points) {
          const center = this.project(point);
          const { x, y } = center;
          const label = { left: x - half, top: y - size / 2, right: x + half, bottom: y + size / 2 };
          if (label.left < left || label.top < top || label.right > right || label.bottom > bottom ||
            occupied.some(other => overlaps(label, other, 2)) ||
            roofs.some(({ bounds, roof }) => contains(bounds, center) && insidePolygon(center, roof))) continue;
          context.strokeText(id, x, y);
          context.fillText(id, x, y);
          occupied.push(label);
          break;
        }
      }
      context.restore();
    }

    runwayWidth(runway, length) {
      const worldWidth = runway.widthWorld || this.worldSpan * 0.009;
      const worldLength = runway.ends?.length === 2 ? distance(...runway.ends) : 0;
      const acrossScale = worldLength && length ? groundDepth * this.scale ** 2 * worldLength / length : this.scale;
      // Stop bars are seven simulation units beyond the runway edge. Leave a small gap on either side.
      const clearanceWidth = (worldWidth + this.worldSpan * 0.013) * acrossScale;
      return Math.min(length * 0.2, clearanceWidth,
        clamp(worldWidth * this.scale * 1.9, 8 * modelScale * this.zoom, 33 * modelScale * this.zoom));
    }

    paintRunwayOccupancy(context, flights) {
      if (!flights.some(flight => flight.onDepartureRunway || flight.response?.runwayOccupied)) return;
      for (const runway of this.airport.runways) {
        if (runway.ends.length !== 2) continue;
        const onStrip = flight => runway.ends.some(end => end.id === flight.runway);
        const emergency = flights.some(flight => flight.response?.runwayOccupied && onStrip(flight));
        if (!emergency && !flights.some(flight => flight.onDepartureRunway && onStrip(flight))) continue;
        const [start, end] = runway.ends.map(point => this.project(point));
        const length = distance(start, end);
        const width = this.runwayWidth(runway, length) + 5;
        context.save();
        context.translate(start.x, start.y);
        orientRunway(context, Math.atan2(end.y - start.y, end.x - start.x));
        context.strokeStyle = emergency ? this.colors.emergency : this.colors.waiting;
        context.lineWidth = 1.5;
        context.setLineDash([5, 4]);
        context.strokeRect(0, -width / 2, length, width);
        context.restore();
      }
    }

    paintEmergencyResponse(context, flights, now, reducedMotion) {
      const redActive = Math.floor(now / 240) % 2 === 0;
      for (const flight of flights) {
        if (!flight.response) continue;
        // The aircraft's drawn length can exceed the simulated escort spacing on
        // small maps. Leave room for each truck beyond the nose and tail.
        const model = aircraftModel(flight);
        const halfLength = Math.max(-model.outline[0][1], model.outline.at(-1)[1] + 2) * model.size;
        const spacing = (halfLength + 7) / this.fitScale;
        for (const vehicle of flight.response.vehicles) {
          const position = this.responseVehiclePosition(flight, vehicle, spacing);
          this.paintServiceVehicle(context, position, vehicle.kind === 'fire' ? 'fire' : 'ambulance',
            reducedMotion ? 'steady' : redActive ? 'red' : 'blue');
        }
      }
    }

    responseVehiclePosition(flight, vehicle, spacing) {
      if (flight.response.phase === 'escorting' && flight.route?.length) {
        // The simulator removes each reached waypoint. Keep the original path
        // so the ambulance follows the same corners as the lead engine.
        let path = escortPaths.get(flight.route);
        if (!path) {
          path = [{ x: flight.x, y: flight.y }, ...flight.route];
          escortPaths.set(flight.route, path);
        }
        const lead = vehicle.kind === 'fire';
        // Measure the gap along the taxiway, including through a tight turn.
        let remaining = Math.max(spacing, Math.abs(vehicle.escortOffset || 0));
        let from = flight;
        let i = path.length - flight.route.length - (lead ? 0 : 1);
        for (; i >= 0 && i < path.length; i += lead ? 1 : -1) {
          const to = path[i];
          const length = distance(from, to);
          if (!length) continue;
          if (length >= remaining || i === 0 || i === path.length - 1) {
            const fraction = (lead ? Math.min(remaining, length) : remaining) / length;
            return {
              x: from.x + (to.x - from.x) * fraction,
              y: from.y + (to.y - from.y) * fraction,
              heading: lead ? headingTo(from, to) : headingTo(to, from)
            };
          }
          remaining -= length;
          from = to;
        }
      }
      // Ease into formation as the vehicles reach the stopped aircraft.
      const target = vehicle.route?.at(-1) ?? vehicle;
      const gap = distance(flight, target);
      if (!gap || gap >= spacing) return vehicle;
      let remaining = 0;
      for (const [i, point] of (vehicle.route ?? []).entries()) {
        remaining += distance(i ? vehicle.route[i - 1] : vehicle, point);
        if (remaining >= 2 * spacing) return vehicle;
      }
      const approach = 1 - remaining / (2 * spacing);
      const shift = (spacing / gap - 1) * approach;
      return {
        x: vehicle.x + (target.x - flight.x) * shift,
        y: vehicle.y + (target.y - flight.y) * shift,
        heading: vehicle.heading
      };
    }

    paintServiceVehicle(context, vehicle, kind, lights) {
      const { x, y } = this.project(vehicle);
      const angle = (vehicle.heading || 0) * radians + viewRotation;
      // Vertical offsets in the local frame keep the cab upright through turns.
      const riseX = -Math.sin(angle) * heightDepth / groundDepth;
      const riseY = -Math.cos(angle) * heightDepth / groundDepth;
      const body = kind === 'ambulance' ? '#f0f4f6' : kind === 'fire' ? '#db3844'
        : kind === 'roller' ? '#eb7732' : '#f6ba42';
      const front = kind === 'roller' ? -3.3 : -6.1;
      const ink = '#1f3344';
      context.save();
      context.translate(x, y);
      if (kind === 'fire' || kind === 'ambulance') {
        // Size the 8.3-unit wheel track against the lane before applying camera zoom.
        const width = clamp(this.taxiwayWidth() / this.zoom * 0.36, 2.4, 3.6);
        const scale = width / 8.3;
        this.orientGroundModel(context, vehicle.heading, scale);
        if (kind === 'fire') context.scale(1, 1.32);
        else context.scale(0.8, 0.94);
      } else {
        this.orientGroundModel(context, vehicle.heading, maintenanceVehicleScale);
      }
      context.lineJoin = 'round';
      const panel = (left, top, width, height, color, radius = 0.48) => {
        context.beginPath();
        context.roundRect(left, top, width, height, radius);
        context.fillStyle = color;
        context.fill();
      };
      context.save();
      context.translate(1.8 * Math.cos(angle) + Math.sin(angle), Math.cos(angle) - 1.8 * Math.sin(angle));
      panel(-4, -6, 8, 13, '#121e3254', 1.3);
      context.restore();
      for (const axle of [front + 0.7, 3]) panel(-4.15, axle, 8.3, 2.7, '#192839');
      panel(-3.5, front, 7, 6.5 - front, ink);
      if (kind === 'plow') {
        context.save();
        context.translate(0, -7.6);
        context.rotate(-0.2);
        panel(-6, -1.1, 12, 3.2, ink);
        panel(-5.8, -0.9, 11.6, 2.1, '#c1d3db');
        panel(-5.6, -0.9, 11.2, 0.55, '#f2fafe');
        context.restore();
      } else if (kind === 'roller') {
        panel(-4.4, -6.9, 8.8, 4.3, ink);
        panel(-4.1, -6, 8.2, 1.9, '#647a84');
        panel(-4.1, -6, 8.2, 0.48, '#c3d6da');
      }
      context.translate(riseX, riseY);
      panel(-3.6, front, 7.2, 6.5 - front, body);
      context.strokeStyle = '#122539b8';
      context.lineWidth = 0.42;
      context.stroke();
      for (const side of [-1, 1]) {
        panel(side * 2.35 - 0.62, front, 1.24, 0.7, '#fff3c4');
        panel(side * 2.4 - 0.5, 5.9, 1, 0.6, '#ba2536');
      }
      const cab = front + 0.92;
      panel(-3, cab, 6, 4.4, ink);
      panel(-2.65, cab + 0.24, 5.3, 0.71, '#759fb2');
      context.translate(riseX, riseY);
      panel(-2.9, cab + 1.48, 5.8, 2.8, body);
      panel(-2.65, cab + 1.49, 5.3, 0.3, '#ffffffa3');
      if (lights) {
        panel(-3.1, 0.6, 6.2, 5.35, kind === 'fire' ? '#a52236' : '#ffffff');
        panel(-2.1, 2.6, 4.2, 1.35, kind === 'fire' ? '#fff1d9' : '#c42539', 0);
        if (kind === 'ambulance') panel(-0.7, 1.1, 1.4, 4.2, '#c42539', 0);
        panel(-2.75, -2.15, 5.5, 1.6, ink);
        panel(-2.5, -2, 2.4, 1.25, lights === 'blue' ? '#903748' : '#ff6a70');
        panel(0.1, -2, 2.4, 1.25, lights === 'red' ? '#2e558e' : '#73caff');
        if (lights !== 'steady') {
          // Keep the flashing light bar visible when the vehicle is only a few pixels wide.
          const radius = 9 / this.zoom ** 0.68;
          const red = lights === 'red';
          context.drawImage(signalGlow(red ? '#ff3447' : '#429bff'),
            (red ? -1.3 : 1.3) - radius, -1.38 - radius, 2 * radius, 2 * radius);
        }
      } else {
        const bed = cab + 4.8;
        panel(-2.85, bed, 5.7, 5.8 - bed, kind === 'cleanup' ? '#995126' : '#b4602a');
        for (let row = bed + 0.62; row < 5.6; row += 1.1) panel(-2.5, row, 5, 0.36, '#ffce7e');
        panel(-1.45, cab + 2.15, 2.9, 1.2, ink);
        panel(-1.15, cab + 2.35, 2.3, 0.75, '#ffdf73');
      }
      context.restore();
    }

    paintSnowPlow(context, vehicle) {
      this.paintServiceVehicle(context, vehicle, 'plow');
    }

    paintRunwayMaintenanceVehicle(context, vehicle) {
      this.paintServiceVehicle(context, vehicle, 'roller');
    }

    paintDebrisMarker(context, debris) {
      const { x, y } = this.project(debris);
      context.save();
      context.translate(x, y);
      context.strokeStyle = this.colors.debrisClosure;
      context.fillStyle = this.colors.badge;
      context.lineWidth = 1.5;
      context.beginPath();
      context.moveTo(0, -9);
      context.lineTo(9, 0);
      context.lineTo(0, 9);
      context.lineTo(-9, 0);
      context.closePath();
      context.fill();
      context.stroke();
      context.lineCap = 'round';
      context.beginPath();
      context.moveTo(0, -3.5);
      context.lineTo(0, 0.5);
      context.moveTo(0, 3.5);
      context.lineTo(0, 3.6);
      context.stroke();
      context.restore();
    }

    paintDebrisCleanupVehicle(context, vehicle) {
      this.paintServiceVehicle(context, vehicle, 'cleanup');
    }

    paintAirportIncident(context, incident, elapsed) {
      const location = hasPosition(incident) ? incident : incident.vehicle;
      if (!hasPosition(location)) return null;
      const site = this.project(location);
      const { left, top, right, bottom } = this.usableArea;
      const radius = 20;
      const inset = Math.min(radius + 2, (right - left) / 2, (bottom - top) / 2);
      const x = clamp(site.x, left + inset, right - inset);
      const y = clamp(site.y, top + inset, bottom - inset);
      const offscreen = x !== site.x || y !== site.y;

      context.save();
      context.translate(x, y);
      context.strokeStyle = this.colors.waiting;
      context.lineWidth = 1.5;
      context.fillStyle = this.colors.waitingBadge;
      context.beginPath();
      if (offscreen) {
        context.arc(0, 0, 9, 0, Math.PI * 2);
        context.fill();
        context.stroke();
        context.rotate(Math.atan2(site.y - y, site.x - x));
        context.beginPath();
        context.moveTo(-2, -4);
        context.lineTo(3, 0);
        context.lineTo(-2, 4);
        context.stroke();
      } else {
        context.setLineDash([4, 3]);
        context.arc(0, 0, radius, 0, Math.PI * 2);
        context.stroke();
        context.setLineDash([]);
        if (incident.id === 'birds') this.paintBirdFlock(context, elapsed);
        else if (incident.id === 'drone') this.paintDrone(context, elapsed);
      }
      context.restore();
      if (!offscreen && incident.vehicle) this.paintDebrisCleanupVehicle(context, incident.vehicle);
      return { x, y, title: incident.title, radius: offscreen ? 9 : radius };
    }

    paintBirdFlock(context, elapsed) {
      context.lineCap = 'round';
      context.lineJoin = 'round';
      context.beginPath();
      for (const [x, y] of [[0, -10], [-9, -2], [9, 0], [-3, 4], [5, 11]]) {
        const lift = 2 + 2 * Math.sin(elapsed * 7 + x);
        context.moveTo(x - 4.5, y - lift);
        context.quadraticCurveTo(x - 1.6, y - lift, x, y + 1);
        context.quadraticCurveTo(x + 1.6, y - lift, x + 4.5, y - lift);
      }
      context.strokeStyle = this.colors.badge;
      context.lineWidth = 4;
      context.stroke();
      context.strokeStyle = this.colors.waiting;
      context.lineWidth = 1.6;
      context.stroke();
    }

    paintDrone(context, elapsed) {
      context.rotate(Math.sin(elapsed * 1.4) * 0.12);
      context.beginPath();
      context.moveTo(-6, -6);
      context.lineTo(6, 6);
      context.moveTo(-6, 6);
      context.lineTo(6, -6);
      context.lineWidth = 3;
      context.stroke();
      context.beginPath();
      for (const x of [-7, 7]) {
        for (const y of [-7, 7]) {
          context.moveTo(x + 3.7, y);
          context.arc(x, y, 3.7, 0, Math.PI * 2);
        }
      }
      context.roundRect(-3, -4, 6, 8, 1.5);
      context.lineWidth = 1.5;
      context.fill();
      context.stroke();
    }

    labelAirportIncident(context, { x, y, title, radius }, labels) {
      const { left, top, right, bottom } = this.usableArea;
      context.save();
      context.font = `600 11px ${MONO}`;
      const width = Math.min(context.measureText(title).width + 12, right - left - 6);
      const height = 19;
      const labelX = clamp(x - width / 2, left + 3, right - width - 3);
      for (const labelY of [y + radius + 4, y - radius - height - 4]) {
        if (width <= 12 || labelY < top + 3 || labelY + height > bottom - 3) continue;
        const bounds = { left: labelX, top: labelY, right: labelX + width, bottom: labelY + height };
        if (labels.some(label => overlaps(bounds, label, 3))) continue;
        if (this.surfaceLabels.some(label => overlaps(bounds, label, 3))) continue;
        context.fillStyle = this.colors.waitingBadge;
        context.strokeStyle = this.colors.waiting;
        context.lineWidth = 1;
        context.fillRect(labelX, labelY, width, height);
        context.strokeRect(labelX, labelY, width, height);
        context.fillStyle = this.colors.waiting;
        context.textAlign = 'center';
        context.textBaseline = 'middle';
        context.fillText(title, labelX + width / 2, labelY + height / 2, width - 12);
        labels.push(bounds);
        break;
      }
      context.restore();
    }

    paintTaxiwayLine(context, path, width) {
      const line = clamp(width * 0.067, 0.95, 2.7);
      context.strokeStyle = '#25313a94';
      context.lineWidth = line + clamp(width * 0.047, 0.7, 2.5);
      context.stroke(path);
      context.strokeStyle = this.colors.taxiwayLine;
      context.lineWidth = line;
      context.stroke(path);
    }

    paintRunway(context, runway, active, { cover = 0, wear = 0, closure = '', cleared = 0, pavingOnly = false } = {}) {
      const { colors } = this;
      if (runway.ends.length !== 2) return [];
      const first = this.project(runway.ends[0]);
      const second = this.project(runway.ends[1]);
      const length = distance(first, second);
      if (length < 3) return [];
      const runwayRole = id => {
        const arrival = runwayIds(active.arrival).includes(id);
        const departure = runwayIds(active.departure).includes(id);
        if (arrival && departure) return 'sharedRunway';
        if (arrival) return 'arrival';
        if (departure) return 'departure';
        return null;
      };
      const firstRole = runwayRole(runway.ends[0].id);
      const secondRole = runwayRole(runway.ends[1].id);
      const inUse = firstRole || secondRole;
      const width = this.runwayWidth(runway, length);
      const angle = Math.atan2(second.y - first.y, second.x - first.x);
      const shoulder = clamp(width * 0.095, 0.8, 8);
      const fieldTransform = !pavingOnly && context.getTransform();
      context.save();
      context.translate(first.x, first.y);
      const { cos, sin, skew } = orientRunway(context, angle);
      context.lineWidth = 1;
      context.lineJoin = 'miter';

      if (pavingOnly) {
        const depth = clamp(width * 0.036, 0.5, 2.2);
        const pavedWidth = width + shoulder * 2;
        const pavedLength = length + shoulder * 2;
        if (inUse && !this.chartStyle) {
          context.fillStyle = `${colors[inUse]}28`;
          context.fillRect(-shoulder - 2, -pavedWidth / 2 - 2, pavedLength + 4, pavedWidth + 4);
        }
        context.fillStyle = colors.pavementDepth;
        context.fillRect((sin + cos * 0.55) * depth - shoulder, (cos - sin * 0.55) * depth - pavedWidth / 2, pavedLength, pavedWidth);
        context.fillStyle = colors.runwayShoulder;
        context.fillRect(-shoulder, -pavedWidth / 2, pavedLength, pavedWidth);
        if (width > 12) {
          const panels = Math.round(length / (width * 0.58));
          for (const side of [-1, 1]) {
            context.fillStyle = side * (cos - sin * 0.55) < 0 ? '#ffffff29' : '#0e1a282a';
            context.fillRect(-shoulder, side * pavedWidth / 2, pavedLength, -side * shoulder * 0.38);
            context.fillStyle = '#101a243f';
            for (let index = 1; index < panels; index++) {
              context.fillRect(length * index / panels, side * pavedWidth / 2, 0.85, -side * shoulder);
            }
          }
        }
        context.restore();
        return [];
      }
      const openings = this.runwayOpenings(runway, first, cos, sin, skew, length, width);
      this.paintRunwayEntries(context, openings, length, width, shoulder);
      context.fillStyle = inUse ? colors.runwayActive : colors.runway;
      context.fillRect(0, -width / 2, length, width);
      this.paintRunwayAsphalt(context, length, width);
      if (wear) this.paintRunwayWear(context, runway.ends[0].id, length, width, wear);
      // Continue the same curved taxiway paths across the strip, beneath the white runway paint.
      if (width >= 8 && this.taxiwayCenterlines && openings.some(entry => entry.taxiway)) {
        const reach = shoulder + width * 0.35;
        context.save();
        context.beginPath();
        context.rect(-reach, -width / 2 - reach, length + reach * 2, width + reach * 2);
        const turns = new Path2D();
        for (const { x, side, slope, turn } of openings) {
          if (!turn) continue;
          const end = x < length / 2 ? 0 : length;
          const direction = end ? -1 : 1;
          // Threshold entries turn onto the centreline. Crossings keep their original path.
          const y = side * width * 0.34;
          context.rect(end - width * 0.09, 0, width * 0.18, y);
          turns.moveTo(end + slope * y, y);
          turns.quadraticCurveTo(end, 0, end + direction * width * 0.37, 0);
          turns.lineTo(end + direction * width * 0.72, 0);
        }
        context.clip('evenodd');
        context.setTransform(fieldTransform);
        this.paintTaxiwayLine(context, this.taxiwayCenterlines, this.taxiwayWidth());
        context.restore();
        this.paintTaxiwayLine(context, turns, this.taxiwayWidth());
      }
      const displacements = runway.ends.map(end => end.landingThreshold
        ? length * distance(end, end.landingThreshold) / distance(...runway.ends) : 0);
      this.paintRunwayMarkings(context, runway, length, width, displacements);
      if (cover && cleared < 1) {
        const snowStart = length * cleared;
        context.fillStyle = `rgba(${colors.runwaySnow}, ${cover * 0.82})`;
        context.fillRect(snowStart, -width / 2, length - snowStart, width);
      }
      context.save();
      // Break the raised rim, edge paint and fixtures wherever another paved surface joins.
      if (openings.length) {
        context.beginPath();
        context.rect(-width, -width, length + width * 2, width * 2);
        for (const { side, x, gap, turn } of openings) {
          context.rect(x - gap, side * width * (turn ? 0.17 : 0.36), gap * 2, side * width * 0.62);
        }
        context.clip('evenodd');
      }
      if (width >= 8) {
        const stripe = clamp(width * 0.025, 0.66, 3);
        context.fillStyle = colors.runwayLine;
        for (const side of [-1, 1]) {
          context.fillRect(width * 0.085, side * width * 0.443 - stripe / 2, length - width * 0.17, stripe);
        }
      }
      context.strokeStyle = closure || (inUse ? colors[inUse] : colors.runwayEdge);
      context.lineWidth = clamp(width * 0.04, 0.8, 2.25);
      if (closure) context.setLineDash([4, 3]);
      context.strokeRect(0, -width / 2, length, width);
      if (!closure) this.paintRunwayLights(context, length, width, firstRole, secondRole, displacements);
      context.restore();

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
      if (this.nightLighting && !closure && width > 10) {
        for (const [index, role] of [firstRole, secondRole].entries()) {
          if (role !== 'arrival' && role !== 'sharedRunway') continue;
          const radius = clamp(width * 0.025, 0.72, 1.38);
          for (let row = 1; row <= 6; row++) {
            const x = index * length + (index ? 1 : -1) * extensions * row / 7;
            const lamps = row === 4 ? 2 : 0;
            for (let i = -lamps; i <= lamps; i++) {
              this.paintAirfieldLamp(context, x, i * width * 0.175, radius, airfieldLights.runway);
            }
          }
        }
      }
      if (closure && width >= 8) {
        context.setLineDash([]);
        context.beginPath();
        for (const x of [width * 0.43, length - width * 0.43]) {
          const radius = width * 0.245;
          context.moveTo(x - radius, -radius);
          context.lineTo(x + radius, radius);
          context.moveTo(x - radius, radius);
          context.lineTo(x + radius, -radius);
        }
        context.strokeStyle = colors.badge;
        context.lineWidth = width * 0.16;
        context.stroke();
        context.strokeStyle = closure;
        context.lineWidth = width * 0.095;
        context.stroke();
      }
      context.restore();

      if (length < 25) return [];
      return [
        { label: runway.ends[0].id, point: first, world: runway.ends[0], outward: angle + Math.PI, role: firstRole, closure },
        { label: runway.ends[1].id, point: second, world: runway.ends[1], outward: angle, role: secondRole, closure }
      ];
    }

    runwayOpenings(runway, first, cos, sin, skew, length, width) {
      const openings = [];
      const local = point => {
        const p = this.project(point);
        const y = (p.y - first.y) * cos - (p.x - first.x) * sin;
        return { x: (p.x - first.x) * cos + (p.y - first.y) * sin - skew * y, y };
      };
      const intersect = (a, b, across, taxiway) => {
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        if (Math.abs(dy) < 0.0001 || (taxiway && Math.abs(dy) < Math.abs(dx) * 0.22)) return;
        const gap = across / 2 * Math.hypot(1, dx / dy + skew);
        const slope = dx / dy;
        const intercept = a.x - a.y * slope;
        const turn = taxiway && Math.abs(slope) <= 0.2 && Math.min(Math.abs(intercept), Math.abs(length - intercept)) <= 0.01;
        for (const side of [-1, 1]) {
          const t = (side * width / 2 - a.y) / dy;
          if (t < 0 || t > 1) continue;
          const x = a.x + t * dx;
          if (x < -gap || x > length + gap) continue;
          openings.push({ x, side, gap, slope, taxiway, turn });
        }
      };
      for (const other of this.airport.runways) {
        if (other === runway || other.ends.length !== 2) continue;
        const [a, b] = other.ends.map(local);
        const span = Math.hypot(b.x - a.x + (b.y - a.y) * skew, b.y - a.y);
        intersect(a, b, this.runwayWidth(other, span), false);
      }
      const taxiwayWidth = this.taxiwayWidth();
      for (const { points } of this.airport.taxiways || []) {
        if (!points?.length) continue;
        let start = local(points[0]);
        for (let i = 1; i < points.length; i++) {
          const end = local(points[i]);
          intersect(start, end, taxiwayWidth, true);
          start = end;
        }
      }
      return openings;
    }

    paintRunwayEntries(context, openings, length, width, shoulder) {
      for (const { x, side, gap, slope, taxiway } of openings) {
        if (!taxiway) continue;
        const depth = Math.min(gap, width * 0.22);
        const y = side * width / 2;
        const reach = side * (shoulder + depth);
        const start = x + reach * slope;
        // A junction at the threshold only flares on its inside. Preserve the outside bend.
        const left = clamp(x, 0, gap);
        const right = clamp(length - x, 0, gap);
        context.beginPath();
        context.moveTo(start - left, y + reach);
        context.quadraticCurveTo(x - left, y, Math.max(0, x - left - depth), y);
        context.lineTo(Math.min(length, x + right + depth), y);
        context.quadraticCurveTo(x + right, y, start + right, y + reach);
        context.fillStyle = this.colors.taxiway;
        context.fill();
      }
    }

    paintRunwayAsphalt(context, length, width) {
      if (width < 8) return;
      // Paving passes run the full length. Keep the worn-in landing lanes separate from actual damage.
      const surface = context.createLinearGradient(0, -width / 2, 0, width / 2);
      for (const [position, tint] of [[0, '#0b131c40'], [0.1, '#ffffff0b'], [0.23, '#ffffff02'],
        [0.39, '#080e192e'], [0.5, '#080e190e'], [0.61, '#080e192e'], [0.77, '#ffffff02'],
        [0.9, '#ffffff0b'], [1, '#0b131c40']]) surface.addColorStop(position, tint);
      context.fillStyle = surface;
      context.fillRect(0, -width / 2, length, width);
      if (width > 22) {
        context.fillStyle = '#11192243';
        for (let lane = -3; lane <= 3; lane++) context.fillRect(0, lane * width / 8, length, 0.7);
      }
      for (const end of [0, 1]) {
        const start = end * length;
        const reach = (end ? -1 : 1) * length * 0.34;
        const rubber = context.createLinearGradient(start, 0, start + reach, 0);
        rubber.addColorStop(0, '#060c1400');
        rubber.addColorStop(0.34, '#060c143b');
        rubber.addColorStop(1, '#060c1400');
        context.fillStyle = rubber;
        for (const side of [-1, 1]) {
          context.fillRect(start, side * width * 0.06, reach, side * width * 0.115);
          if (width < 18) continue;
          for (let i = 0; i < 9; i++) {
            const y = side * width * (0.055 + i * 0.015);
            context.fillRect(start + reach * ((i * 0.235 + side * 0.1 + end * 0.35) % 0.36 + 0.1), y,
              reach * (0.28 + i * 0.046), width * (i % 2 ? 0.009 : 0.015));
          }
        }
      }
    }

    paintRunwayWear(context, runwayId, length, width, wear) {
      if (length < 26 || width < 4) return;
      const { runwayRubber, runwayAggregate } = this.colors;
      // Fixed offsets keep the same marks in place as wear deepens or the camera moves.
      const phase = Array.from(runwayId).reduce((sum, char) => sum + char.charCodeAt(0), 0) * 0.017;
      const offset = (index, spacing) => (phase + (index + 1) * spacing) % 1;
      context.save();
      context.beginPath();
      context.rect(0, -width / 2, length, width);
      context.clip();
      context.lineCap = 'round';

      const surfaceDamage = clamp((wear - 0.25) / 0.75, 0, 1);
      const cracking = clamp((wear - 0.45) / 0.55, 0, 1);
      if (cracking) {
        context.fillStyle = `rgba(${runwayAggregate}, ${0.28 * cracking})`;
        context.fillRect(0, -width / 2, length, width);
        context.fillStyle = `rgba(${runwayAggregate}, ${0.54 * cracking})`;
        context.beginPath();
        for (const side of [-1, 1]) {
          const edge = side * width / 2;
          for (let index = 0; index < Math.ceil(cracking * 16); index++) {
            const x = length * (0.025 + offset(index + side, 0.613) * 0.89);
            const span = length * (0.017 + offset(index, 0.247) * 0.054);
            const depth = width * (0.07 + offset(index + side, 0.398) * 0.19) * side;
            context.moveTo(x, edge);
            context.lineTo(x + span * 0.16, edge - depth * 0.66);
            context.lineTo(x + span * 0.53, edge - depth);
            context.lineTo(x + span * 0.73, edge - depth * 0.81);
            context.lineTo(x + span, edge);
            context.closePath();
          }
        }
        context.fill();
      }
      context.fillStyle = `rgba(${runwayAggregate}, ${0.31 * surfaceDamage})`;
      for (let index = 0; index < Math.ceil(surfaceDamage * 14); index++) {
        const x = length * (0.06 + offset(index, 0.618) * 0.88);
        const y = width * (offset(index, 0.379) - 0.5) * 0.74;
        const patchLength = Math.min(length * 0.08, width * (1 + offset(index, 0.234) * 2.1));
        const patchWidth = width * (0.11 + offset(index, 0.584) * 0.21);
        context.beginPath();
        context.moveTo(x, y);
        context.lineTo(x + patchLength * 0.68, y - patchWidth * 0.18);
        context.lineTo(x + patchLength, y + patchWidth * 0.13);
        context.lineTo(x + patchLength * 0.89, y + patchWidth);
        context.lineTo(x + patchLength * 0.07, y + patchWidth * 0.75);
        context.closePath();
        context.fill();
      }

      context.strokeStyle = `rgba(${runwayRubber}, ${0.09 + wear * 0.53})`;
      for (const end of [0, 1]) {
        for (let stripe = 0; stripe < 4 + Math.floor(wear * 6); stripe++) {
          const start = length * (0.095 + offset(stripe + end, 0.365) * 0.11);
          const stop = start + length * (0.024 + offset(stripe + end, 0.187) * 0.074);
          const y = width * (stripe % 2 ? -1 : 1) * (0.095 + offset(stripe + end, 0.433) * 0.19);
          context.lineWidth = clamp(width * (0.03 + offset(stripe, 0.547) * 0.055), 0.7, 2.8);
          context.beginPath();
          context.moveTo(end ? length - start : start, y);
          context.lineTo(end ? length - stop : stop, y + width * 0.018);
          context.stroke();
        }
      }

      context.strokeStyle = `rgba(${runwayRubber}, ${0.74 * cracking})`;
      context.lineWidth = clamp(width * 0.042, 0.75, 1.5);
      context.beginPath();
      for (let index = 0; index < Math.ceil(cracking * 16); index++) {
        const x = length * (0.05 + offset(index, 0.527) * 0.9);
        const side = index % 2 ? -1 : 1;
        const depth = (0.18 + offset(index, 0.214) * 0.33) * width;
        context.moveTo(x, side * width * 0.49);
        context.lineTo(x + depth * 0.28, side * (width * 0.49 - depth * 0.32));
        context.lineTo(x - depth * 0.12, side * (width * 0.49 - depth * 0.71));
        context.lineTo(x + depth * 0.42, side * (width * 0.49 - depth));
      }
      context.stroke();
      context.restore();
    }

    paintRunwayLights(context, length, width, firstRole, secondRole, displacements) {
      if (length < 16 || (!this.nightLighting && width < 16)) return;
      const edge = width / 2 + clamp(width * 0.052, 1, 4);
      const radius = clamp(width * 0.052, 0.9, 1.9);
      const spacing = Math.max(14, this.worldSpan * this.scale * 0.023);
      const lengthSteps = Math.max(2, Math.ceil(length / spacing));
      context.save();
      context.setLineDash([]);
      context.globalAlpha *= firstRole || secondRole ? 1 : 0.65;
      for (let index = 1; index < lengthSteps; index++) {
        const x = index * length / lengthSteps;
        const caution = (firstRole && index > lengthSteps * 0.83) || (secondRole && index < lengthSteps * 0.17);
        for (const y of [-edge, edge]) {
          if (width > 15) {
            context.fillStyle = '#13212c9c';
            context.fillRect(x - radius, y - radius, radius * 2.5, radius * 2);
            context.fillStyle = '#ead6a7';
            context.fillRect(x - radius, y - radius, radius * 1.6, radius * 1.3);
          }
          if (this.nightLighting) this.paintAirfieldLamp(context, x, y, radius, caution ? '#ffcc73' : airfieldLights.runway);
        }
      }
      const thresholdSteps = this.nightLighting ? clamp(Math.floor(width / 4.8), 2, 8) : 0;
      for (let index = 0; index < thresholdSteps; index++) {
        const y = width * 0.75 * (index / (thresholdSteps - 1) - 0.5);
        if (firstRole) {
          this.paintAirfieldLamp(context, displacements[0] + 1, y, radius, airfieldLights.threshold);
          this.paintAirfieldLamp(context, length + 2, y, radius, airfieldLights.runwayEnd);
        }
        if (secondRole) {
          this.paintAirfieldLamp(context, length - displacements[1] - 1, y, radius, airfieldLights.threshold);
          this.paintAirfieldLamp(context, -2, y, radius, airfieldLights.runwayEnd);
        }
      }
      context.restore();
    }

    paintRunwayMarkings(context, runway, length, width, displacements) {
      if (width < 4) return;
      const ink = this.colors.runwayLine;
      const lineWidth = clamp(width * 0.052, 0.78, 3.8);
      const thresholdOffset = width * 0.17;
      const thresholdLength = Math.min(width * 0.66, length * 0.085);
      const thresholdEnd = thresholdOffset + thresholdLength;
      const showDesignator = width >= 13 && length >= width * 6;
      const stackSuffix = width >= 18 && runway.ends.some(end => /^\d{2}[LCR]$/.test(end.id));
      const centerStart = thresholdEnd + width * (showDesignator ? (stackSuffix ? 1.2 : 0.83) : 0.16);
      const stripeCount = clamp(Math.floor(width / 5), 1, 6);
      const stripePitch = width * 0.348 / stripeCount;
      const stripeWidth = stripePitch * 0.59;
      const zoneStep = length * 500 / runway.length;
      const aimingOffset = Math.max(centerStart + width * 0.25, zoneStep * 2);
      const aimingLength = Math.min(width * 0.87, zoneStep * 0.76);

      context.save();
      context.fillStyle = ink;

      const available = length - displacements[0] - displacements[1] - 2 * centerStart;
      if (available > 0) {
        const count = Math.max(1, Math.round(available / Math.max(10, width * 1.24)));
        const pitch = available / (count - 0.42);
        for (let i = 0; i < count; i++) {
          context.fillRect(displacements[0] + centerStart + i * pitch, -lineWidth / 2, pitch * 0.58, lineWidth);
        }
      }

      for (const [index, end] of runway.ends.entries()) {
        context.save();
        if (index) {
          context.translate(length, 0);
          context.rotate(Math.PI);
        }
        // White arrows lead from the physical runway end to a displaced landing threshold.
        const offset = displacements[index];
        if (offset) {
          const count = Math.max(1, Math.round(offset / width));
          const step = offset / count;
          const head = Math.min(width * 0.19, step * 0.24);
          context.strokeStyle = ink;
          context.lineWidth = lineWidth;
          context.beginPath();
          for (let i = 0; i < count; i++) {
            const tip = (i + 0.82) * step;
            context.moveTo(tip - step * 0.62, 0);
            context.lineTo(tip, 0);
            context.moveTo(tip - head, -head * 0.55);
            context.lineTo(tip, 0);
            context.lineTo(tip - head, head * 0.55);
          }
          context.stroke();
          context.translate(offset, 0);
        }
        if (width >= 11) context.fillRect(width * 0.07, -width * 0.45, lineWidth * 0.73, width * 0.9);
        for (const side of [-1, 1]) {
          for (let stripe = 0; stripe < stripeCount; stripe++) {
            const y = side * (width * 0.054 + (stripe + 0.5) * stripePitch);
            context.fillRect(thresholdOffset, y - stripeWidth / 2, thresholdLength, stripeWidth);
          }
          if (width >= 9 && aimingOffset + aimingLength < length * 0.46) {
            context.fillRect(aimingOffset, width * 0.17 * side, aimingLength, width * 0.137 * side);
            // Space touchdown bars in feet but leave room for legible designators on short strips.
            if (width < 15 || runway.length < 4500) continue;
            for (const zone of [1, 3, 4, 5, 6]) {
              const x = zoneStep * zone;
              const span = Math.min(width * 0.51, zoneStep * 0.45);
              if (x < centerStart || x + span > length * 0.47 ||
                (x + span + width * 0.15 > aimingOffset && x < aimingOffset + aimingLength + width * 0.15)) continue;
              const count = zone === 1 ? 3 : zone > 4 ? 1 : 2;
              for (let i = 0; i < count; i++) {
                context.fillRect(x, width * side * (0.19 + i * 0.078), span, width * side * 0.042);
              }
            }
          }
        }
        if (showDesignator) {
          const threshold = this.project(end.landingThreshold ?? end);
          if (!this.inAirfieldView(threshold.x, threshold.y, thresholdEnd + width * 2)) {
            context.restore();
            continue;
          }
          context.translate(thresholdEnd, 0);
          context.rotate(Math.PI / 2);
          // Keep the same two fonts as the camera moves instead of asking
          // the browser to shape and rasterize a new font at every zoom.
          context.scale(width / 100, width / 100);
          context.font = '900 71.5px Roboto, sans-serif';
          context.textAlign = 'center';
          context.textBaseline = 'alphabetic';
          const parts = stackSuffix && /^(\d{2})([LCR])$/.exec(end.id);
          context.fillText(parts ? parts[1] : end.id, 0, parts ? -53.5 : -14, 60.6);
          if (parts) {
            context.font = '900 46.8px Roboto, sans-serif';
            context.fillText(parts[2], 0, -11.3, 23);
          }
        }
        context.restore();
      }
      context.restore();
    }

    paintRunwayEnds(context, ends, obstacles) {
      const { colors } = this;
      const placed = [];
      const scale = this.labelScales.runway;
      const height = 16 * scale;
      const radius = (this.chartStyle ? 1 : 4) * scale;
      const offsets = [12, 29, 46, 63].map(offset => offset * scale);
      const activeArea = { ...this.usableArea, bottom: this.runwayLabelBottom };
      const canvasArea = { left: 2, top: 2, right: this.width - 2, bottom: this.height - 2 };
      const priority = [...ends].sort((a, b) => Number(Boolean(b.role || b.closure)) - Number(Boolean(a.role || a.closure)));
      for (const end of priority) {
        const { label, point, outward, role, closure } = end;
        const text = closure ? `${label} ×` : label;
        const font = `600 ${(role || closure ? 11 : 10) * scale}px ${MONO}`;
        const width = this.chartTextWidth(context, font, text) + 9 * scale;
        const dx = Math.cos(outward);
        const dy = Math.sin(outward);
        const area = role ? activeArea : canvasArea;
        let fallback, position;
        const tryPosition = (x, y, offset) => {
          const bounds = { x, y, offset, left: x - width / 2, top: y - height / 2,
            right: x + width / 2, bottom: y + height / 2 };
          if (bounds.left < area.left || bounds.top < area.top || bounds.right > area.right ||
              bounds.bottom > area.bottom || placed.some(badge => overlaps(bounds, badge, 2))) return;
          fallback ??= bounds;
          for (const item of obstacles) if (overlaps(bounds, item, 2)) return;
          return bounds;
        };
        for (const offset of offsets) {
          position = tryPosition(point.x + dx * offset, point.y + dy * offset, offset);
          if (position) break;
        }
        // Keep the active clearance target accessible when a threshold is beyond the usable radar area.
        if (role && !position) {
          const x = clamp(point.x + dx * offsets[0], area.left + width / 2, area.right - width / 2);
          const y = clamp(point.y + dy * offsets[0], area.top + height / 2, area.bottom - height / 2);
          position = tryPosition(x, y) ?? tryPosition(x - width - 3, y) ?? tryPosition(x + width + 3, y)
            ?? tryPosition(x, y - height - 3) ?? tryPosition(x, y + height + 3);
        }
        position ??= fallback;
        if (position) placed.push({ ...end, ...position, text, font, width });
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
      let lastFont;
      for (const { text, role, closure, font, width, x, y, left, top } of placed) {
        const color = closure || colors[role] || colors.ground;
        if (lastFont !== font) {
          context.font = font;
          lastFont = font;
        }
        context.fillStyle = colors.badge;
        context.strokeStyle = role || closure ? color : colors.badgeEdge;
        context.beginPath();
        context.roundRect(left, top, width, height, radius);
        context.fill();
        context.stroke();
        context.fillStyle = color;
        context.fillText(text, x, y + 0.5 * scale);
      }
      return placed.map(({ left, top, right, bottom, x, y, font, label, text, world }) => ({
        left, top, right, bottom, x, y, font, text, radius, textOffset: 0.5 * scale,
        destination: { kind: 'runway', id: label, x: world.x, y: world.y }
      }));
    }

    paintDestinationLabels(context, previewEntry) {
      const { colors } = this;
      context.save();
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.strokeStyle = colors.taxiChoice;
      let entryLabel, lastFont;
      for (const { destination, left, top, right, bottom, x, y, font, text, radius, textOffset, waypoint } of this.destinationTargets) {
        const hovered = sameDestination(destination, this.hoveredTaxiDestination);
        if (destination.entryId) {
          const highlight = destination.entryId === previewEntry || hovered;
          const size = highlight ? 9 : 7;
          // Leave the red or green bar visible inside the target.
          context.beginPath();
          context.moveTo(x, y - size);
          context.lineTo(x + size, y);
          context.lineTo(x, y + size);
          context.lineTo(x - size, y);
          context.closePath();
          context.strokeStyle = colors.badge;
          context.lineWidth = 4;
          context.stroke();
          context.strokeStyle = colors.taxiChoice;
          context.lineWidth = highlight ? 3 : 2;
          context.stroke();
          if (highlight) entryLabel = { x, y, destination };
          continue;
        }
        if (waypoint) {
          context.beginPath();
          context.arc(x, y, hovered ? 4.8 : 3.5, 0, 2 * Math.PI);
          context.fillStyle = colors.taxiChoice;
          context.fill();
          context.strokeStyle = colors.badge;
          context.lineWidth = 1.25;
          context.stroke();
          continue;
        }
        context.strokeStyle = colors.taxiChoice;
        context.lineWidth = hovered || destination.kind === 'runway' ? 1.7 : 1.2;
        context.fillStyle = hovered ? colors.taxiChoice : colors.selectedBadge;
        context.beginPath();
        context.roundRect(left, top, right - left, bottom - top, radius);
        context.fill();
        context.stroke();
        if (font !== lastFont) context.font = lastFont = font;
        context.fillStyle = hovered ? colors.badge : colors.taxiChoice;
        context.fillText(text ?? destination.id, x, y + textOffset);
      }
      if (entryLabel) {
        const { x, y, destination } = entryLabel;
        const { left, right, top } = this.usableArea;
        const text = `${destination.id} at ${destination.taxiway} · ${runwayFeet.format(destination.remainingFeet)} ft`;
        context.font = `600 11px ${MONO}`;
        const width = context.measureText(text).width + 12;
        const center = clamp(x, left + width / 2, right - width / 2);
        const middle = y > top + 36 ? y - 22 : y + 22;
        context.fillStyle = colors.taxiChoice;
        context.fillRect(center - width / 2, middle - 10, width, 20);
        context.fillStyle = colors.badge;
        context.fillText(text, center, middle);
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

    paintSurfaceRoutes(context, flights, taxiPreview, replay) {
      const points = [];
      for (const flight of flights) {
        if (isAirborne(flight)) continue;
        const preview = !replay && taxiPreview?.flightId === flight.id && taxiPreview.points?.length;
        if (!preview && !flight.route?.length) continue;
        points.push(flight);
        if (preview) {
          this.paintTaxiPreview(context, flight, taxiPreview);
          points.push(...taxiPreview.points);
        }
        if (flight.route?.length) {
          this.paintRoute(context, flight, !replay);
          points.push(...flight.route);
        }
      }
      if (!points.length) return;
      // Put the solid parts of the cached scenery back over the pavement.
      // Bound the clip to the route, including its 6.5 px destination ring.
      const { left, top, right, bottom } = footprintBounds(points.map(point => this.project(point)));
      context.save();
      context.beginPath();
      context.rect(left - 8, top - 8, right - left + 16, bottom - top + 16);
      context.clip();
      context.clip(this.surfaceForeground);
      if (this.layered) context.clearRect(left - 8, top - 8, right - left + 16, bottom - top + 16);
      else context.drawImage(this.terrain, 0, 0, this.width, this.height);
      context.restore();
    }

    paintRoute(context, flight, highlightTaxi = true) {
      if (highlightTaxi && flight.route?.length && (flight.runwayHold || taxiRouteStatuses.has(flight.taxiHeldFrom ?? flight.status))) {
        this.paintAssignedTaxiRoute(context, flight);
        return;
      }
      if ((flight.approachMode === 'vector' || flight.status === 'diverting') && Number.isFinite(flight.heading)) {
        const origin = this.project(flight);
        const length = clamp((flight.speed || 125) * 1.25, 110, 220);
        const color = flight.status === 'diverting' ? this.colors.goAround : this.colors.arrival;
        const heading = flight.targetHeading ?? flight.heading;
        const turn = flight.turnPreview?.map(point => this.project(point)) ?? [];
        const end = extendHeading(turn.at(-1) ?? origin, this.projectedHeading(heading) / radians, length);
        this.paintHeadingLine(context, origin, end, heading, false, color, turn);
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
        if (next.turnRadius) continue;
        const point = this.project(next);
        context.strokeRect(point.x - 2, point.y - 2, 4, 4);
      }
      if (flight.direction === 'arrival' && flight.status === 'approaching') {
        this.paintRouteArrows(context, points);
        this.paintFinalContinuation(context, flight);
      }
      context.restore();
    }

    paintAssignedTaxiRoute(context, flight) {
      const { aircraftOutline, arrival, departure, waiting } = this.colors;
      const destination = this.project(flight.route.at(-1));
      const hold = flight.runwayHold;
      const split = hold && hold.leg - flight.leg;
      context.save();
      context.lineCap = 'round';
      context.lineJoin = 'round';
      // The original destination stays visible beyond the limit of clearance.
      if (hold) {
        context.setLineDash([5, 5]);
        this.path(context, [hold.point, ...flight.route.slice(split)]);
        context.strokeStyle = aircraftOutline;
        context.lineWidth = 4.5;
        context.stroke();
        context.strokeStyle = waiting;
        context.lineWidth = 2;
        context.stroke();
      }
      context.setLineDash([]);
      this.path(context, hold ? [flight, ...flight.route.slice(0, split), hold.point] : [flight, ...flight.route]);
      context.strokeStyle = aircraftOutline;
      context.lineWidth = 6.5;
      context.stroke();
      context.strokeStyle = flight.direction === 'arrival' ? arrival : departure;
      context.lineWidth = 3.2;
      context.stroke();

      context.beginPath();
      context.arc(destination.x, destination.y, 5.5, 0, 2 * Math.PI);
      context.fillStyle = aircraftOutline;
      context.fill();
      if (hold) context.strokeStyle = waiting;
      context.lineWidth = 2;
      context.stroke();
      context.restore();
    }

    paintVectorPreview(context) {
      const { flight, target, waitingForCamera } = this.vectorAim;
      const origin = waitingForCamera ? null : this.vectorOrigin(flight);
      if (origin && target && distance(origin, target) >= vectorMinimumLength) {
        this.paintHeadingLine(context, origin, target, headingTo(flight, this.unproject(target)), true);
      }
    }

    paintHeadingLine(context, origin, end, heading, preview, color = this.colors.arrival, turn = []) {
      const last = turn.at(-1) ?? origin;
      const length = distance(last, end);
      if (!length) return;
      const dx = (end.x - last.x) / length;
      const dy = (end.y - last.y) / length;
      const { left, top, right, bottom } = this.flightAreaAt(end);
      const points = [origin, ...turn, end];
      const areas = this.flightAreas ?? [this.usableArea];
      if (areas.every(area => points.every(point => point.x < area.left) || points.every(point => point.x > area.right)
        || points.every(point => point.y < area.top) || points.every(point => point.y > area.bottom))) return;
      const { aircraftOutline, selectedBadge } = this.colors;
      context.save();
      context.beginPath();
      for (const area of areas) context.rect(area.left, area.top, area.right - area.left, area.bottom - area.top);
      context.clip();
      context.lineCap = 'round';
      context.lineJoin = 'round';
      context.beginPath();
      context.moveTo(origin.x, origin.y);
      for (const point of turn) context.lineTo(point.x, point.y);
      context.lineTo(end.x, end.y);
      context.strokeStyle = aircraftOutline;
      context.lineWidth = 4;
      context.globalAlpha = 0.7;
      if (!preview) context.setLineDash([6, 5]);
      context.stroke();
      context.strokeStyle = color;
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
      context.fillStyle = color;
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

      const final = [join, threshold.landingThreshold ?? threshold];
      context.globalAlpha = flight.landingCleared ? 0.67 : 0.42;
      context.setLineDash(flight.landingCleared ? [5, 5] : [2, 5]);
      this.path(context, final);
      context.stroke();
      if (flight.landingCleared) this.paintRouteArrows(context, final);
    }

    paintTaxiPreview(context, flight, { points }) {
      if (!points?.length) return;
      context.save();
      context.strokeStyle = this.colors.taxiChoice;
      context.setLineDash([5, 4]);
      context.lineCap = 'round';
      context.lineJoin = 'round';
      context.lineWidth = 2;
      this.path(context, [flight, ...points]);
      context.stroke();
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

    paintPassingTraffic(context, flights, reducedMotion) {
      const visible = [];
      const color = this.colors.ground;
      for (const flight of flights) {
        const point = this.project(flight);
        if (!contains(this.flightAreaAt(point), point, -10)) continue;
        const fade = flight.fromHandoff ? 1 - flight.progress : Math.min(flight.progress, 1 - flight.progress);
        const opacity = reducedMotion ? 1 : clamp(fade * 4, 0, 1);
        if (!opacity) continue;
        context.save();
        context.globalAlpha = opacity * 0.65;
        context.translate(point.x, point.y);
        const aircraftShape = this.paintAircraft(context, color, flight);
        context.restore();
        visible.push({ point: { ...point, flight, color, aircraftShape, airborne: true, passing: true }, opacity: opacity * 0.9 });
      }
      return visible;
    }

    paintMilitaryExercise(context, exercise) {
      const { x, y } = this.project(exercise);
      const radius = exercise.radius * this.scale;
      if (x + radius < 0 || x - radius > this.width || y + radius < 0 || y - radius > this.height) return;
      context.save();
      context.fillStyle = this.colors.emergency;
      context.strokeStyle = this.colors.emergency;
      context.beginPath();
      context.ellipse(x, y, radius, radius * groundDepth, 0, 0, Math.PI * 2);
      context.globalAlpha = 0.1;
      context.fill();
      context.globalAlpha = 0.85;
      context.setLineDash([5, 4]);
      context.lineWidth = 1.5;
      context.stroke();
      if (radius >= 42 && contains(this.usableArea, { x, y })) {
        context.globalAlpha = 1;
        context.textAlign = 'center';
        context.textBaseline = 'middle';
        context.font = `600 11px ${MONO}`;
        context.fillText('MILITARY EXERCISE', x, y, 1.7 * radius);
        context.font = `500 10px ${MONO}`;
        context.fillText('RESTRICTED AIRSPACE', x, y + 15, 1.7 * radius);
      }
      context.restore();
    }

    flightTargetPosition(actual) {
      const area = this.flightAreaAt(actual);
      const { left, top, right, bottom } = area;
      if (this.flightAreas) {
        // On compact screens reserve space for the tap target only once the
        // aircraft has actually left the exposed part of the radar.
        if (contains(area, actual)) return actual;
        const inset = Math.min(aircraftRingRadius, (right - left) / 2, (bottom - top) / 2);
        return { x: clamp(actual.x, left + inset, right - inset), y: clamp(actual.y, top + inset, bottom - inset) };
      }
      const padding = Math.min(this.width < 500 ? 27 : 41, (right - left) * 0.25, (bottom - top) * 0.25);
      const rightPadding = actual.y < 116 && right === this.width ? Math.max(padding, 53) : padding;
      const point = {
        x: clamp(actual.x, left + padding, Math.max(left + padding, right - rightPadding)),
        y: clamp(actual.y, top + padding + 11, Math.max(top + padding + 11, bottom - padding - 16))
      };
      return distance(actual, point) > 9 ? point : actual;
    }

    clipGroundAircraft(context, flight, point) {
      // The terrain already contains the buildings. Remove their silhouettes
      // from the aircraft draw only, leaving the radar overlays interactive.
      const beam = this.nightLighting ? groundBeamReach(flight) : 0;
      const radius = Math.ceil((aircraftSpriteExtent / 2 + beam) * aircraftModel(flight).size * this.zoom) + 1;
      let masks;
      for (const building of this.buildingMasks) {
        if (!contains(building.bounds, point, radius) || !behindBuilding(flight, building.footprint)) continue;
        for (const part of building.parts) {
          if (!contains(part.bounds, point, radius)) continue;
          if (!masks) {
            // Bound the inverse clips to the sprite, not the entire radar.
            context.beginPath();
            context.rect(Math.floor(point.x) - radius, Math.floor(point.y) - radius, radius * 2, radius * 2);
            context.clip();
            masks = [];
          }
          // Intersect the cutouts individually so overlapping tiers stay opaque.
          // Most buildings never meet an aircraft. Transform only the faces
          // that actually need a clip in this camera frame.
          if (!part.path) {
            part.path = new Path2D();
            part.path.addPath(part.original, part.transform);
          }
          context.clip(part.path, 'evenodd');
          masks.push(part);
        }
      }
      return masks;
    }

    paintFlight(context, flight, selected, showRoutes, warning, opacity = 1) {
      const actual = this.project(flight);
      const point = this.flightTargetPosition(actual);
      const offscreen = point !== actual;
      const ringRadius = offscreen ? aircraftRingRadius : Math.max(9, aircraftRingRadius * this.zoom);
      const markerOffset = Math.max(13, ringRadius - 6);
      const emergency = Boolean(flight.response || flight.emergency);
      const disruption = warning || emergency ? null : flightDisruption(flight);
      const color = warning ? this.colors.collisionWarning : emergency ? this.colors.emergency
        : disruption ? this.colors[disruption.color] : this.flightColor(flight);
      const airborne = isAirborne(flight);
      const alpha = (warning ? 0.64 + warning * 0.36 : 1) * opacity;

      context.save();
      if (!offscreen && airborne && showRoutes) {
        const showHeading = !selected || (!this.vectorAim && flight.approachMode !== 'vector' && flight.status !== 'diverting');
        this.paintVector(context, flight, actual, color, showHeading);
      }
      context.translate(point.x, point.y);
      if (warning) {
        context.strokeStyle = color;
        context.lineWidth = 2.5;
        context.globalAlpha = warning * opacity;
        context.beginPath();
        context.arc(0, 0, ringRadius, 0, Math.PI * 2);
        context.stroke();
      } else if (selected) {
        context.strokeStyle = this.colors.arrival;
        context.lineWidth = 1;
        context.globalAlpha = 0.72 * opacity;
        context.setLineDash([3, 3]);
        context.beginPath();
        context.arc(0, 0, ringRadius, 0, Math.PI * 2);
        context.stroke();
        context.setLineDash([]);
      }
      if (emergency) this.paintEmergencyMarker(context, opacity, markerOffset);
      if (disruption) this.paintDisruptionMarker(context, disruption, opacity, markerOffset);
      let aircraftShape;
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
      }
      context.restore();
      if (!offscreen) {
        context.save();
        const maskedBy = airborne ? undefined : this.clipGroundAircraft(context, flight, point);
        context.translate(point.x, point.y);
        context.globalAlpha = alpha;
        const bank = airborne && Number.isFinite(flight.bank) ? flight.bank : 0;
        aircraftShape = this.paintAircraft(context, color, flight, bank, Boolean(warning));
        if (maskedBy) aircraftShape.maskedBy = maskedBy;
        context.restore();
      }

      return { id: flight.id, flight, color, airborne, warning, emergency, disruption, aircraftShape, ...point };
    }

    paintEmergencyMarker(context, opacity, x) {
      const y = -x;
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

    paintDisruptionMarker(context, disruption, opacity, x) {
      const y = -x;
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
      if (disruption === disruptions.wake) {
        context.moveTo(x - 4, y + 1.5);
        context.lineTo(x - 1.5, y - 1.5);
        context.lineTo(x + 1, y + 1.5);
        context.lineTo(x + 4, y - 1.5);
      } else if (disruption === disruptions.rejectedTakeoff) {
        context.moveTo(x - 3.7, y);
        context.lineTo(x + 3.7, y);
      } else if (disruption === disruptions.minimumFuel || disruption === disruptions.standReturn || disruption === disruptions.runwayExcursion) {
        context.moveTo(x, y - 3.5);
        context.lineTo(x, y + 0.5);
        context.moveTo(x, y + 3);
        context.lineTo(x, y + 3.5);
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
        const heading = this.projectedHeading(flight.heading) / radians;
        const gap = 17 * Math.max(1, this.zoom);
        const start = extendHeading(point, heading, gap);
        const end = extendHeading(point, heading, gap + clamp((flight.speed || 125) * 0.35 - 17, 12, 73));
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

    paintAircraft(context, color, flight, bank = 0, warning = false) {
      const model = aircraftModel(flight);
      const frame = aircraftFrame(this.aircraftFrames, flight, model, bank);
      const livery = warning ? undefined : aircraftLivery(flight);
      const shades = livery?.shades.hull ?? aircraftShades(color);
      const size = model.size * this.zoom;

      // Cache the airframe independently of its propellers and blinking lights.
      const density = Math.max(2, Math.ceil(size * (this.pixelRatio || 1)));
      const sprite = frame.sprite ??= document.createElement('canvas');
      const extent = aircraftSpriteExtent;
      // The body is painted in model space. During a pinch or wheel gesture
      // reuse it at full pixel density until the gear, titles or windows change.
      // The exact outline width is restored on the camera's settle frame.
      const showGear = !frame.lift && this.zoom >= 1.6;
      const title = this.zoom >= 2 ? livery?.title : undefined;
      const showWindows = Boolean(title && this.zoom >= 3);
      const outline = clamp(1.05 / size, 0.26, 1.15);
      const tolerance = this.cameraTimer === undefined ? 0 : gestureScaleTolerance;
      if (frame.shades !== shades || frame.showGear !== showGear || frame.title !== title || frame.showWindows !== showWindows ||
          sprite.width !== extent * density || Math.abs(frame.outline - outline) > tolerance * outline) {
        if (sprite.width !== extent * density) sprite.width = sprite.height = extent * density;
        const paint = sprite.getContext('2d');
        paint.setTransform(density, 0, 0, density, sprite.width / 2, sprite.height / 2);
        paint.clearRect(-extent / 2, -extent / 2, extent, extent);
        Object.assign(frame, { shades, showGear, title, showWindows, outline });
        this.paintAircraftBody(paint, frame, livery);
      }
      context.save();
      context.scale(size, size);
      const reach = this.nightLighting && !frame.lift ? groundBeamReach(flight) : 0;
      if (reach) {
        // Paint the pavement first so the fuselage hides the source from above.
        const spread = reach * 0.38;
        const noseGearY = frame.mesh.gear[0][1];
        context.save();
        context.scale(1, groundDepth);
        context.rotate(frame.heading);
        context.drawImage(taxiLightBeam(), -spread, noseGearY - reach, 2 * spread, reach);
        context.restore();
      }
      // The cowling hides the far side of a propeller when viewed from behind.
      const behind = frame.mesh.rotors.length && Math.cos(frame.heading) > 0;
      if (behind) this.paintPropellers(context, flight, frame);
      context.drawImage(sprite, -extent / 2, -extent / 2, extent, extent);
      if (frame.mesh.rotors.length && !behind) this.paintPropellers(context, flight, frame);
      if (this.nightLighting) this.paintAircraftLights(context, flight, frame.mesh.lights, frame.project, usesRunwayLights(flight));
      context.restore();
      return { silhouette: frame.silhouette, size };
    }

    paintAircraftBody(context, frame, livery) {
      const { mesh, lift, shadow, silhouette, visible, project, shades, showGear, title, showWindows, outline } = frame;
      const { titleDeck, gear } = mesh;
      context.fillStyle = lift ? '#101e3217' : '#101e3239';
      context.fill(shadow);
      context.lineCap = 'round';
      if (showGear) {
        for (const [x, y, z] of gear) {
          const strut = project([x, y, z]);
          const axle = project([x, y, 0.28]);
          context.strokeStyle = '#4d6270';
          context.lineWidth = 0.28;
          context.beginPath();
          context.moveTo(strut.x, strut.y);
          context.lineTo(axle.x, axle.y);
          context.stroke();
          const tyre = project([x, y + (x ? 0.46 : 0.34), 0.28]);
          context.strokeStyle = '#1e2b36';
          context.lineWidth = x ? 0.7 : 0.53;
          context.beginPath();
          context.moveTo(axle.x, axle.y);
          context.lineTo(tyre.x, tyre.y);
          context.stroke();
        }
      }
      context.strokeStyle = '#12263da6';
      context.lineWidth = outline;
      context.lineJoin = 'round';
      context.stroke(silhouette);
      context.fillStyle = shades[4];
      context.fill(silhouette);
      for (const { face, material, shade } of visible) {
        const palette = metalShades[material] ?? livery?.shades[material] ?? shades;
        context.fillStyle = palette[shade];
        context.fill(face);
      }
      if (title) this.paintAircraftTitle(context, title, titleDeck, project, showWindows);
    }

    paintPropellers(context, flight, frame) {
      const time = this.aircraftAnimationTime;
      const running = time != null && flight.status !== 'at-gate' && flight.status !== 'parked'
        && flight.status !== 'emergency-stopped' && flight.status !== 'runway-excursion';
      const power = frame.lift || flight.status === 'taking-off' ? 1 : clamp((flight.speed || 0) / 65, 0, 1);
      // Limit blade travel between frames to keep the spin readable at fast simulation rates.
      const step = 2 * Math.PI / frame.mesh.rotors[0].count;
      const rate = step * (4.8 + power * 4.5);
      const spin = frame.spin ??= { time, angle: ((time ?? 0) * rate) % step };
      if (running) spin.angle = (spin.angle + clamp(time - spin.time, 0, 0.04) * rate) % step;
      spin.time = time;

      context.lineCap = 'round';
      for (const { x, y, z, radius, count } of frame.mesh.rotors) {
        const hub = frame.project([x, y, z]);
        const phase = (running ? spin.angle : 0.37) + (x > 0 ? step * 0.4 : 0);
        // Spin in the engine's local X/Z plane so heading and bank foreshorten
        // the disc correctly, including when it is almost edge-on to the camera.
        const tip = angle => frame.project([x + radius * Math.cos(angle), y, z + radius * Math.sin(angle)]);
        if (running) {
          context.fillStyle = power > 0.5 ? '#3a546a57' : '#3a546a38';
          context.beginPath();
          for (let i = 0; i < count; i++) {
            const angle = phase + i * step;
            const a = tip(angle);
            const b = tip(angle - step * (0.2 + 0.16 * power));
            context.moveTo(hub.x, hub.y);
            context.lineTo(a.x, a.y);
            context.lineTo(b.x, b.y);
          }
          context.fill();
        }
        for (let i = 0; i < count; i++) {
          const end = tip(phase + i * step);
          context.beginPath();
          context.moveTo(hub.x, hub.y);
          context.lineTo(end.x, end.y);
          context.strokeStyle = !running ? '#293b4c' : power > 0.5 ? '#23394e88' : '#23394ebe';
          context.lineWidth = running ? 0.39 : 0.48;
          context.stroke();
          context.beginPath();
          context.moveTo(end.x + (hub.x - end.x) * 0.14, end.y + (hub.y - end.y) * 0.14);
          context.lineTo(end.x, end.y);
          context.strokeStyle = running ? '#fff0bea8' : '#ffe5a1';
          context.lineWidth = 0.32;
          context.stroke();
        }
        context.beginPath();
        context.arc(hub.x, hub.y, 0.47, 0, Math.PI * 2);
        context.fillStyle = '#a8b4bf';
        context.fill();
        context.strokeStyle = '#37495e';
        context.lineWidth = 0.16;
        context.stroke();
      }
    }

    paintAircraftTitle(context, [title, color], { start, end, ridge, flank, width }, project, showWindows) {
      const length = end - start;
      const front = project([0, start, ridge]);
      const back = project([0, end, ridge]);
      for (const side of [-1, 1]) {
        const edge = project([width * side, start, flank]);
        const dx = back.x - front.x;
        const dy = back.y - front.y;
        const crossX = edge.x - front.x;
        const crossY = edge.y - front.y;
        if ((dx * crossY - dy * crossX) * side >= -length * width * 0.9) continue;
        const { x, y } = side > 0 ? back : front;
        const direction = -side / length;
        context.save();
        context.transform(dx * direction, dy * direction, crossX, crossY, x, y);
        context.font = '800 0.8px Roboto, sans-serif';
        context.fillStyle = color;
        context.textAlign = 'center';
        context.textBaseline = 'middle';
        context.fillText(title, length / 2, 0.42, length);
        if (showWindows) {
          context.fillStyle = '#223f59c0';
          for (let i = 0.25; i < length; i += 0.65) context.fillRect(i, 0.92, 0.27, 0.2);
        }
        context.restore();
      }
    }

    paintAircraftLights(context, flight, { wingtip, tail, tailHeight, beaconHeight }, project, runwayLights) {
      const airborne = isAirborne(flight);
      const moving = flight.speed > 0;
      const scale = clamp(1 / this.zoom ** 0.6, 0.35, 1.4);
      const lamp = (point, color, radius, intensity = 1) => {
        const { x, y } = project(point);
        const r = radius * scale;
        const opacity = context.globalAlpha;
        context.globalAlpha = opacity * intensity;
        context.drawImage(signalGlow(color), x - r, y - r, r * 2, r * 2);
        context.globalAlpha = opacity;
      };
      const [wingX, wingY, wingZ] = wingtip;
      const port = [-wingX, wingY, wingZ];
      lamp(port, '#ff2636', 4.1);
      lamp(wingtip, '#18fc86', 4.1);
      lamp([0, tail, tailHeight], '#edf6ff', 3.1);

      const offset = (flight.callsign?.charCodeAt(flight.callsign.length - 1) || 0) * 0.07;
      const phase = (this.aircraftAnimationTime + offset) % 1.8;
      const beaconOn = airborne || moving || (flight.status && flight.status !== 'at-gate' && flight.status !== 'parked');
      if (beaconOn && (this.aircraftAnimationTime === null || phase < 0.22)) {
        const pulse = this.aircraftAnimationTime === null ? 0.75 : Math.sin(Math.PI * phase / 0.22);
        lamp([0, -2.4, beaconHeight], '#ff3724', 5, pulse);
      }
      if ((airborne || runwayLights) && this.aircraftAnimationTime !== null && phase >= 0.62 && phase < 0.76) {
        const flash = 1 - (phase - 0.62) / 0.14;
        lamp(port, '#f4fbff', 6, flash);
        lamp(wingtip, '#f4fbff', 6, flash);
      }
    }

    labelTarget(context, point, labels, selected = false, opacity = 1) {
      const { flight, color, airborne, warning, emergency, disruption } = point;
      const name = point.passing ? `${flight.callsign} → ${flight.destination}` : flight.callsign;
      const highlighted = warning || emergency || disruption;
      const hasDetail = airborne || selected || highlighted;
      const scale = this.labelScales.aircraft;
      const padding = 13 * scale;
      const { left, top, right, bottom } = this.flightAreaAt(point);
      const maxWidth = right - left - 6;
      const maxHeight = bottom - top - 6;
      if (maxWidth <= padding || maxHeight < 19 * scale) return;
      context.save();
      let measurement = this.aircraftLabelMeasurements.get(flight);
      if (!measurement || measurement.scale !== scale || measurement.name !== name) {
        const callFont = `600 ${11 * scale}px ${MONO}`;
        const detailFont = `500 ${10 * scale}px ${MONO}`;
        context.font = callFont;
        measurement = { scale, name, callFont, detailFont, width: context.measureText(name).width };
        this.aircraftLabelMeasurements.set(flight, measurement);
      }
      const { callFont, detailFont } = measurement;
      let details;
      let detailWidth = 0;
      if (hasDetail && 33 * scale <= maxHeight) {
        if (highlighted) details = flightAlertLabel(point);
        if (!details && airborne) {
          const altitude = Math.round(flight.altitude || 0);
          const speed = Math.round(flight.speed || 0);
          if (measurement.altitude !== altitude || measurement.speed !== speed) {
            measurement.altitude = altitude;
            measurement.speed = speed;
            measurement.readout = `${altitudeFeet.format(altitude)} FT  ·  ${speed} KT`;
          }
          details = measurement.readout;
        }
        details ||= flight.type;
        if (details && measurement.details !== details) {
          context.font = detailFont;
          measurement.details = details;
          measurement.detailWidth = context.measureText(details).width;
        }
        if (details) detailWidth = measurement.detailWidth;
      }
      const showDetail = detailWidth > 0 && detailWidth + padding <= maxWidth;
      const width = Math.min(Math.max(measurement.width, showDetail ? detailWidth : 0) + padding, maxWidth);
      const height = (showDetail ? 33 : 19) * scale;
      const modelGap = point.aircraftShape ? aircraftRingRadius * Math.max(0, this.zoom - 1) : 0;
      const sideGap = 15 + modelGap * 0.75;
      const above = point.y - height - 5 - modelGap * 0.75;
      const below = point.y + 6 + modelGap * 0.75;
      const positions = [
        { x: point.x + sideGap, y: above, above: true, right: true },
        { x: point.x - width - sideGap, y: above, above: true, right: false },
        { x: point.x + sideGap, y: below, above: false, right: true },
        { x: point.x - width - sideGap, y: below, above: false, right: false },
        { x: point.x + sideGap, y: above - height - 4, above: true, right: true },
        { x: point.x - width - sideGap, y: above - height - 4, above: true, right: false },
        { x: point.x + sideGap, y: below + height + 4, above: false, right: true },
        { x: point.x - width - sideGap, y: below + height + 4, above: false, right: false }
      ];
      if (point.passing || modelGap) {
        const x = clamp(point.x - width / 2, left + 3, right - width - 3);
        positions.push(
          { x, y: point.y - height - 13 - modelGap, above: true, centered: true },
          { x, y: point.y + 13 + modelGap, above: false, centered: true },
          { x, y: point.y - height * 2 - 12 - modelGap, above: true, centered: true },
          { x, y: point.y + height + 12 + modelGap, above: false, centered: true }
        );
      }
      const within = positions.filter(position => position.x >= left + 3 && position.x + width <= right - 3 &&
        position.y >= top + 3 && position.y + height <= bottom - 3);
      let fallback;
      const available = within.find(position => {
        const { x, y } = position;
        const bounds = { left: x, top: y, right: x + width, bottom: y + height };
        if (labels.some(label => overlaps(bounds, label, 3))) return false;
        fallback ??= position;
        return !this.surfaceLabels.some(label => overlaps(bounds, label, 3));
      }) || (!point.passing && fallback);
      if (!available && !selected) {
        context.restore();
        return;
      }
      const position = available || within[0] || positions[0];
      const x = clamp(position.x, left + 3, Math.max(left + 3, right - width - 3));
      const y = clamp(position.y, top + 3, Math.max(top + 3, bottom - height - 3));
      const leaderX = position.centered ? clamp(point.x, x + 5, x + width - 5) : position.right ? x : x + width;
      const leaderY = position.above ? y + height - 3 : y + 3;
      context.strokeStyle = color;
      context.globalAlpha = (selected ? 0.68 : 0.34) * opacity;
      context.lineWidth = 1;
      context.beginPath();
      context.moveTo(point.x + (position.centered ? 0 : position.right ? 5 : -5), point.y + (position.above ? -5 : 5));
      context.lineTo(leaderX, leaderY);
      context.stroke();
      context.globalAlpha = opacity;
      context.fillStyle = warning ? this.colors.collisionBadge : emergency ? this.colors.emergencyBadge
        : disruption ? this.colors[disruption.fill] : selected ? this.colors.selectedBadge : this.colors.badge;
      context.strokeStyle = highlighted ? color : selected ? this.colors.arrival : this.colors.badgeEdge;
      context.beginPath();
      context.roundRect(x, y, width, height, (this.chartStyle ? 1 : 4) * scale);
      context.fill();
      context.stroke();
      context.fillStyle = color;
      context.font = callFont;
      context.textAlign = 'left';
      context.textBaseline = 'alphabetic';
      context.fillText(name, x + 6 * scale, y + 13 * scale, width - padding);
      if (showDetail) {
        context.fillStyle = highlighted ? color : this.colors.ground;
        context.font = detailFont;
        context.fillText(details, x + 6 * scale, y + 26 * scale);
      }
      context.restore();
      point.label = { left: x, top: y, right: x + width, bottom: y + height };
      labels.push(point.label);
    }
  }

  global.AirstryMap = AirstryMap;
  if (typeof module !== 'undefined') module.exports = AirstryMap;
})(typeof window === 'undefined' ? globalThis : window);
