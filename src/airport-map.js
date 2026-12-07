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
    water: '#e2eaeb',
    diagram: '#f4f2ea',
    land: '#f4f2ea',
    shore: '#aab7b6',
    gridMajor: '#606b7226',
    gridMinor: '#606b7215',
    bayLabel: '#526b71',
    taxiwayEdge: '#a09f96',
    taxiway: '#ddddd4',
    pavementDepth: '#95978e',
    taxiwayLine: '#956c20',
    taxiwayLabel: '#5e5542',
    taxiwayLabelFill: '#f6f3e9',
    taxiwayLabelEdge: '#bfb6a0',
    taxiChoice: '#1c59a7',
    terminalRoofLight: '#cbd1ce',
    terminalRoofShade: '#b7c2be',
    terminalEdge: '#899792',
    gate: '#737a72',
    runwayActive: '#414e51',
    runway: '#606360',
    runwayEdge: '#4f5754',
    runwayShoulder: '#858a83',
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
    taxiwayEdge: '#535d67',
    taxiway: '#333940',
    pavementDepth: '#22262b',
    taxiwayLine: '#dfb454',
    taxiwayLabel: '#ddd2b5',
    taxiwayLabelFill: '#23262b',
    taxiwayLabelEdge: '#5b6067',
    taxiChoice: '#8ab8f4',
    terminalRoofLight: '#555d66',
    terminalRoofShade: '#424951',
    terminalEdge: '#86929e',
    gate: '#aeb7c0',
    runwayActive: '#434d58',
    runway: '#3c4249',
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
  // Outline points trace the right side of the aircraft, from nose to tail.
  // Nacelles are paired across the fuselage. Each propeller is [x, y, half span].
  const aircraftModels = {
    highWingPiston: {
      types: ['C172'], size: 0.82, highWing: true,
      outline: [[0, -9.5], [1.5, -8.2], [1.7, -4], [8.1, -4], [8.5, -3.4], [8.3, -1.4],
        [1.5, -1.1], [1.2, 5.6], [3.8, 6.5], [3.8, 8.1], [0, 7.5]],
      propellers: [[0, -9.9, 3.2]]
    },
    lowWingPiston: {
      types: ['PA28', 'SR22', 'BE36', 'DA40'], size: 0.82,
      outline: [[0, -9.5], [1.5, -8.3], [1.8, -3.3], [8.5, -2], [8.8, -1], [8.4, 0.7],
        [1.7, 0.6], [1.1, 5.5], [3.8, 6.7], [3.8, 8.2], [0, 7.4]],
      propellers: [[0, -9.9, 3.2]]
    },
    singleTurboprop: {
      types: ['C208'], size: 0.95, highWing: true,
      outline: [[0, -10.1], [1.7, -9], [2.2, -4.1], [9.1, -4], [9.5, -3.2], [9.1, -0.4],
        [2.1, 0.2], [1.4, 5.4], [4.7, 6.2], [4.6, 8.3], [0, 7.5]],
      propellers: [[0, -10.5, 3.7]]
    },
    twinPiston: {
      types: ['BE58'], size: 0.87,
      outline: [[0, -9.5], [1.6, -8.4], [1.8, -2.8], [8.9, -2.3], [9.3, -1.2], [8.9, 0.6],
        [1.7, 0.4], [1.1, 5.6], [4, 6.8], [3.9, 8.3], [0, 7.5]],
      nacelles: [[3.8, -5.5, 2.4, 7]],
      propellers: [[3.8, -5.9, 2.4]]
    },
    longWingTwinPiston: {
      types: ['DA42'], size: 0.87,
      outline: [[0, -9.6], [1.45, -8.2], [1.65, -3.5], [10.5, -2.8], [10.8, -1.9], [10.5, -0.45],
        [1.5, 0], [1.1, 6.4], [3.2, 7.1], [3.2, 8.6], [0, 8.25]],
      nacelles: [[4, -5.6, 2.2, 7.6]],
      propellers: [[4, -6, 2.5]]
    },
    regionalTurboprop: {
      types: ['SF34'], size: 0.94,
      outline: [[0, -10.6], [1.8, -9.4], [2.1, -3.2], [10.6, -2.8], [11, -1.8], [10.6, 0.4],
        [2, 1.2], [1.5, 6.3], [4.6, 7.5], [4.5, 9.6], [0, 8.7]],
      nacelles: [[4.9, -6.2, 3, 8.4]],
      propellers: [[4.9, -6.6, 3.1]]
    },
    highWingTurboprop: {
      types: ['DH8D'], size: 1, highWing: true, highTail: true,
      outline: [[0, -11.9], [1.7, -10.8], [2, -4], [11.2, -4.1], [11.5, -3.2], [11.2, -1.3],
        [1.9, -0.3], [1.3, 7.8], [4.3, 9.2], [4.3, 10.8], [0, 10.2]],
      nacelles: [[5, -7, 2.9, 8.5]],
      propellers: [[5, -7.4, 3.1]]
    },
    regionalJet: {
      types: ['E175', 'A220'], size: 0.93,
      outline: [[0, -11], [1.7, -9.8], [2, -3.5], [8.7, 0.6], [8.9, 2.6], [1.9, 1.3],
        [1.6, 6.3], [4.6, 8], [4.5, 9.6], [0, 8.7]],
      nacelles: [[4, -3.5, 2.5, 5.7]]
    },
    rearEngineJet: {
      types: ['CRJ7'], size: 0.94, highTail: true,
      outline: [[0, -11.3], [1.55, -10], [1.75, -2.65], [8.6, 0.65], [8.7, 2.7], [1.75, 1.65],
        [1.55, 7.1], [4.1, 8.1], [4.1, 10], [0, 9.4]],
      nacelles: [[2.65, 3.5, 2.3, 4.8]]
    },
    narrowbody: {
      types: ['A320'], size: 1,
      outline: [[0, -10.8], [1.8, -9.5], [2.2, -3.1], [9.1, 0.8], [9.1, 2.8], [2.1, 1.6],
        [1.8, 6.1], [4.8, 8.1], [4.6, 9.6], [0, 8.5]],
      nacelles: [[4.4, -4.5, 2.8, 6]]
    },
    nextGeneration737: {
      types: ['B738'], size: 1,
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
      ...model, winglet,
      outline: model.outline.map(([x, y]) => [x, y * length])
    });
  }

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
  const aircraftFrames = new WeakMap();
  const aircraftPaintColors = new Map();
  const aircraftPaintByFlight = new WeakMap();
  const aircraftPaintPalettes = new WeakMap();
  const airStatuses = new Set(['approaching', 'climbing', 'handoff-ready', 'going-around', 'diverting']);
  const groundStatuses = new Set(['at-gate', 'pushing-back', 'ready-to-taxi', 'taxiing-in', 'taxiing-out', 'taxiing-to-point', 'returning-to-hold']);
  const taxiRouteStatuses = new Set([
    'taxiing-in', 'taxiing-out', 'taxiing-to-point', 'holding-short', 'returning-to-hold', 'vacating-runway', 'emergency-escort'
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
  const cinematicZoom = 1.4;
  const incidentZoom = 2.3;
  const vectorMinimumLength = 12;
  const buildingLean = 0.12;
  const modelScale = 1.5;
  const aircraftModelScale = 1.36;
  const aircraftRingRadius = 19;
  const vehicleModelScale = 1.8;
  const airfieldLights = {
    runway: '#fff6df',
    threshold: '#74ef9e',
    runwayEnd: '#ff7169',
    taxiway: '#68b4ff',
    apron: '#ffda9a'
  };
  const airfieldLampGlows = new Map();
  const radians = Math.PI / 180;
  const viewRotation = -15 * radians;
  const groundDepth = 0.84;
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
    a.kind === b.kind && a.id === b.id && a.x === b.x && a.y === b.y);
  const taxiTargetKey = ({ kind, id }) => `${kind}:${id}`;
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
    const stripeAngle = Math.PI / 15;
    const cabinAngles = [0, stripeAngle, ...roundAngles.slice(1, 4), Math.PI - stripeAngle, ...roundAngles.slice(4)];
    const ring = (x, y, z, width, height, angles = roundAngles) => angles.map(angle =>
      [x + width * Math.cos(angle), y, z + height * Math.sin(angle)]);

    const nose = outline[0][1];
    const tail = outline.at(-1)[1];
    const radius = outline[2][0];
    const wingRootIndex = outline.findIndex(([x], index) => index > 3 && x <= radius * 1.65);
    const wingRoot = outline[wingRootIndex];
    const tailRoot = outline[wingRootIndex + 1];
    const cabinHeight = radius * 0.94;
    const fuselage = (y, width, height) => ring(0, y, cabinHeight + 0.65, width, height, cabinAngles);
    const windshieldEnd = outline[1][1] + 1.7;
    loft([
      fuselage(nose, 0.18, 0.2),
      fuselage(outline[1][1], outline[1][0] * 0.74, cabinHeight * 0.73),
      fuselage(windshieldEnd, radius, cabinHeight),
      fuselage((windshieldEnd + wingRoot[1]) / 2, radius, cabinHeight),
      fuselage(wingRoot[1], radius, cabinHeight),
      fuselage(tailRoot[1], tailRoot[0], cabinHeight * 0.78),
      fuselage(tail, 0.32, 0.34)
    ], (section, edge) => {
      if (section === 1 && edge < 6) return 'glass';
      if (edge >= 6) return 'belly';
      if (edge === 0 || edge === 5) return 'stripe';
      return section < 3 ? 'nose' : section >= 4 ? 'rear' : 'hull';
    }, 'nose', 'rear');

    const wingHeight = model.highWing ? cabinHeight * 1.85 : cabinHeight * 0.65 + 0.55;
    const finHeight = cabinHeight * 1.45 + 2;
    const tailHeight = model.highTail ? finHeight - 0.25 : cabinHeight * 1.05;
    const wing = (plan, height, rise, thickness, material) => {
      for (const sign of [-1, 1]) {
        const deck = plan.map(([x, y]) => [x * sign, y, height + x * rise]);
        if (sign > 0) deck.reverse();
        loft([deck, deck.map(([x, y, z]) => [x, y, z + thickness])], () => material, material, material);
      }
    };
    wing([[0, outline[2][1]], ...outline.slice(3, wingRootIndex), [0, wingRoot[1]]], wingHeight, 0.11, 0.42, 'wing');
    wing([[0, tailRoot[1]], ...outline.slice(wingRootIndex + 2, -1), [0, tail]], tailHeight, 0.08, 0.34, 'stabilizer');
    const paintFin = (deck, width, material) => {
      loft([deck, deck.map(([x, y, z]) => [x + width, y, z])], () => material, material, material);
    };
    const finEdge = (fromY, toY, toZ, height) =>
      [-0.32, fromY + (toY - fromY) * height, cabinHeight + (toZ - cabinHeight) * height];
    const leading = height => finEdge(tailRoot[1] - 1.6, tail - 1.9, finHeight, height);
    const trailing = height => finEdge(tail + 0.55, tail + 0.65, finHeight - 0.35, height);
    for (const [low, high, material] of [[0, 0.44, 'tail'], [0.44, 0.65, 'tailBand'], [0.65, 1, 'tailTop']]) {
      paintFin([leading(low), leading(high), trailing(high), trailing(low)], 0.64, material);
    }
    const wingtip = outline.reduce((furthest, point) => point[0] > furthest[0] ? point : furthest);
    const tipHeight = wingHeight + wingtip[0] * 0.11 + 0.42;
    if (model.winglet) {
      for (const side of [-1, 1]) {
        const x = wingtip[0] * side - 0.14;
        const y = wingtip[1];
        paintFin([[x, y - 0.8, tipHeight - 0.22], [x, y + 0.15, tipHeight + model.winglet],
          [x, y + 0.65, tipHeight + model.winglet], [x, y + 0.55, tipHeight - 0.22]], 0.28, 'winglet');
      }
    }

    const engineHeight = model.highWing ? wingHeight - 0.28 : Math.max(1.05, wingHeight - 0.6);
    for (const [x, y, width, length] of nacelles) {
      for (const side of [-x, x]) {
        loft([
          ring(side, y, engineHeight, width * 0.47, width * 0.36),
          ring(side, y + 0.9, engineHeight, width * 0.55, width * 0.47),
          ring(side, y + length, engineHeight + 0.16, width * 0.27, width * 0.25)
        ], () => 'engine', 'intake', 'engine');
      }
    }
    const blades = propellers.flatMap(([x, y, span]) => (x ? [-x, x] : [0]).map(center => {
      const z = x ? engineHeight : cabinHeight + 0.65;
      return [[center - span, y, z - span * 0.37], [center + span, y, z + span * 0.37]];
    }));
    const lights = {
      wingtip: [...wingtip, tipHeight],
      nose, tail, tailHeight: finHeight - 0.35, beaconHeight: cabinHeight * 2 + 0.65
    };
    const titleDeck = { start: windshieldEnd + 0.18, end: Math.min(wingRoot[1], windshieldEnd + 8.5),
      ridge: cabinHeight * 2 + 0.66, flank: cabinHeight * 1.71 + 0.66, width: radius * 0.71 };
    const mesh = { points, faces, blades, lights, titleDeck };
    aircraftMeshes.set(model, mesh);
    return mesh;
  }

  function aircraftShades(color) {
    if (!aircraftPaintColors.has(color)) {
      const rgb = Number.parseInt(color.slice(1), 16);
      const channels = [rgb >> 16, (rgb >> 8) & 255, rgb & 255];
      aircraftPaintColors.set(color, [-0.48, -0.28, -0.08, 0.13, 0.32, 0.5].map(tone => {
        const target = tone < 0 ? 0 : 255;
        return `rgb(${channels.map(channel => Math.round(channel + (target - channel) * Math.abs(tone))).join(',')})`;
      }));
    }
    return aircraftPaintColors.get(color);
  }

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
      const { hull = '#eef0ef', wing = '#b9c1c6', tail = hull } = colors;
      const regions = {
        hull, wing, tail, belly: hull, stripe: hull, nose: hull, rear: hull,
        engine: hull, stabilizer: wing, winglet: paint.tailTop ?? tail,
        tailBand: tail, tailTop: tail, ...colors
      };
      aircraftPaintPalettes.set(paint, { title, shades: Object.fromEntries(Object.entries(regions)
        .map(([material, color]) => [material, aircraftShades(color)])) });
    }
    const palette = aircraftPaintPalettes.get(paint);
    aircraftPaintByFlight.set(flight, palette);
    return palette;
  }

  function aircraftFrame(flight, model, bank) {
    const roll = clamp(bank, -45, 45) * radians;
    const heading = (flight.heading || 0) * radians + viewRotation;
    const lift = isAirborne(flight) ? 1.5 : 0;
    const cached = aircraftFrames.get(flight);
    if (cached?.heading === heading && cached.roll === roll && cached.lift === lift && cached.model === model) return cached;

    const { points, faces } = aircraftMesh(model);
    const cosRoll = Math.cos(roll);
    const sinRoll = Math.sin(roll);
    const cosHeading = Math.cos(heading);
    const sinHeading = Math.sin(heading);
    const project = ([x, y, z]) => {
      const across = x * cosRoll + z * sinRoll;
      const up = z * cosRoll - x * sinRoll;
      const away = across * sinHeading + y * cosHeading;
      return {
        x: across * cosHeading - y * sinHeading,
        y: away * groundDepth - (up + lift) * heightDepth,
        depth: away * heightDepth + up * groundDepth
      };
    };
    // Transform the sun direction into model space once for all face shading.
    const lightAcross = -0.43 * cosHeading - 0.32 * sinHeading;
    const lightX = lightAcross * cosRoll - 0.84 * sinRoll;
    const lightY = 0.43 * sinHeading - 0.32 * cosHeading;
    const lightZ = lightAcross * sinRoll + 0.84 * cosRoll;
    const projected = points.map(project);
    const silhouette = new Path2D();
    const visible = [];
    for (const { indices, normal, material } of faces) {
      const vertices = indices.map(index => projected[index]);
      if (polygonWinding(vertices) <= 0) continue;
      const face = new Path2D();
      face.moveTo(vertices[0].x, vertices[0].y);
      let depth = vertices[0].depth;
      for (let index = 1; index < vertices.length; index++) {
        const point = vertices[index];
        face.lineTo(point.x, point.y);
        depth += point.depth;
      }
      face.closePath();
      silhouette.addPath(face);
      const diffuse = normal[0] * lightX + normal[1] * lightY + normal[2] * lightZ;
      visible.push({ face, depth: depth / vertices.length, material, shade: clamp(Math.round((diffuse + 0.42) * 4), 0, 5) });
    }
    visible.sort((a, b) => a.depth - b.depth);
    const frame = { heading, roll, lift, model, project, silhouette, visible };
    aircraftFrames.set(flight, frame);
    return frame;
  }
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
    if (flight.groundIncident) return flight.groundIncident.kind === 'stand-return' ? disruptions.standReturn : disruptions.runwayExcursion;
    if (flight.diversion) return disruptions.diversion;
    if (flight.fuelWarning && flight.altitude > 0) return disruptions.minimumFuel;
    if (flight.wakeEncounter) return disruptions.wake;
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

  function footprintBounds(points) {
    return {
      left: Math.min(...points.map(point => point.x)),
      right: Math.max(...points.map(point => point.x)),
      top: Math.min(...points.map(point => point.y)),
      bottom: Math.max(...points.map(point => point.y))
    };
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

  const isElevatedLink = type => type === 'jet-bridge' || type === 'walkway-suspended';

  class AirstryMap {
    constructor(canvas, options = {}) {
      this.canvas = canvas;
      this.context = canvas.getContext('2d');
      this.terrain = document.createElement('canvas');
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
      this.getRunwayCondition = options.getRunwayCondition;
      this.zoom = 1;
      this.offset = { x: 0, y: 0 };
      this.targets = [];
      this.destinationTargets = [];
      this.trails = new Map();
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
        this.invalidateView();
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

    visibleFlightPosition(flight, margin) {
      if (!hasPosition(flight) || !this.usableArea || !this.scale) return null;
      const { left, top, right, bottom } = this.usableArea;
      const point = this.project(flight);
      const padding = Math.min(margin, (right - left) / 4, (bottom - top) / 4);
      return contains(this.usableArea, point, -padding) ? point : null;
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
      this.invalidateView();
    }

    panBy(x, y) {
      if (this.vectorAim) return;
      this.clearCameraFocus();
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
      this.onRedraw?.();
    }

    setConstruction(input) {
      if (this.constructionInput === input) return;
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
      const bounds = this.canvas.getBoundingClientRect();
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
      const bounds = this.canvas.getBoundingClientRect();
      const width = Math.round(bounds.width);
      const height = Math.round(bounds.height);
      if (!width || !height) return false;
      const pixelRatio = Math.min(global.devicePixelRatio || 1, 2.5);
      if (width === this.width && height === this.height && pixelRatio === this.pixelRatio) return true;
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
      this.canvas.width = this.canvas.height = 0;
      this.terrain.width = this.terrain.height = 0;
      this.pixelRatio = undefined;
      this.terrainKey = null;
    }

    updateUsableArea() {
      const aiming = this.vectorAim;
      if (aiming?.viewport?.width === this.width && aiming.viewport.height === this.height) return;
      const insets = this.getInsets?.(this.width, this.height) || {};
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
        centerX: center.x, centerY: center.y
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
      return waypoints.flatMap(destination => {
        const { x, y } = this.project(destination);
        const area = this.usableArea;
        const radius = 7;
        if (x < area.left + radius || x > area.right - radius || y < area.top + radius || y > area.bottom - radius) return [];
        return [{ waypoint: true, destination, x, y, left: x - radius, right: x + radius, top: y - radius, bottom: y + radius }];
      });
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
        this.paintTerrain(active, snow, runwaySurfaces);
        this.terrainKey = terrainKey;
      }
      this.taxiOptions = taxiDestinations;
      const landingDestinations = runwayIds(landingRunways ?? landingRunway);
      const waypoints = taxiDestinations?.waypoints;
      const waypointByName = waypoints && new Map(waypoints.map(waypoint => [waypoint.id, waypoint]));
      this.destinationTargets = !this.constructionInput && (taxiDestinations || landingDestinations.length) ? this.surfaceLabels.flatMap(label => {
        const destination = label.destination;
        if (selectedFlightId && destination?.kind === 'runway' && landingDestinations.includes(destination.id)) {
          return [{ ...label, landingFlightId: selectedFlightId }];
        }
        if (!taxiDestinationEligible(destination, taxiDestinations)) return [];
        const waypoint = destination.kind === 'taxiway' && waypointByName?.get(destination.id);
        return [waypoint ? { ...label, destination: waypoint } : label];
      }) : [];
      if (!this.constructionInput && waypoints) this.destinationTargets.push(...this.taxiWaypointTargets(waypoints));
      if (this.focusedTaxiTargetKey) {
        const destination = this.focusedTaxiDestination();
        if (destination) this.setHoveredTaxiDestination(destination);
        else this.clearTaxiTargetFocus();
      }
      const context = this.context;
      context.setTransform(this.pixelRatio, 0, 0, this.pixelRatio, 0, 0);
      if (basemap !== 'diagram') context.clearRect(0, 0, this.width, this.height);
      context.drawImage(this.terrain, 0, 0, this.width, this.height);
      if (this.nightLighting && this.airportBeacon) {
        this.paintAirportBeacon(context, reducedMotion || replay ? null : state.elapsed ?? 0);
      }
      if (!construction && state.militaryExercise) this.paintMilitaryExercise(context, state.militaryExercise);
      if (!construction && state.weather) this.paintWindsocks(context, state.weather, state.elapsed ?? 0, reducedMotion);
      this.aircraftLightTime = reducedMotion || replay ? null : state.elapsed ?? 0;
      const passingTraffic = this.paintPassingTraffic(context, state.passingTraffic ?? [], reducedMotion);
      const now = freezeEffects ? this.lastEffectTime ?? frameTime : frameTime;
      this.lastEffectTime = now;
      this.paintEmergencyResponse(context, flights, now, reducedMotion);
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
      } else if (replay && showRoutes) {
        for (const flight of flights) {
          if (replay.flightIds.includes(flight.id)) this.paintRoute(context, flight, false);
        }
      } else if (selected && showRoutes) {
        if (taxiPreview?.flightId === selected.id) this.paintTaxiPreview(context, selected, taxiPreview);
        this.paintRoute(context, selected);
      }
      if (!construction && state.runwayStopBars?.length) {
        this.paintRunwayStopBars(context, state.runwayStopBars, state.elapsed, reducedMotion);
      }
      if (this.destinationTargets.length) this.paintDestinationLabels(context);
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
      context.rotate(Math.atan2(target.y - point.y, target.x - point.x));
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

    paintTerrain(active, snow, runwaySurfaces = []) {
      const context = this.terrain.getContext('2d');
      const { width, height, pixelRatio, airport } = this;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      if (this.basemap === 'diagram') this.paintDiagramBackground(context, airport, snow);
      else {
        context.clearRect(0, 0, width, height);
        if (this.constructionInput && airport.custom) {
          const { minX, minY, maxX, maxY } = airport.bounds;
          context.save();
          this.path(context, [{ x: minX, y: minY }, { x: maxX, y: minY }, { x: maxX, y: maxY }, { x: minX, y: maxY }], true);
          context.clip();
          this.paintGrid(context);
          context.restore();
        }
      }
      if (snow) this.paintGroundSnow(context, airport, snow);
      const terminals = airport.terminals || [];
      this.airportBeacon = null;
      this.paintGates(context, airport.gates || []);
      this.paintTaxiways(context, airport.taxiways || []);
      // Lay shoulders underneath all runway faces so intersecting pavement reads as one level.
      for (const runway of airport.runways) this.paintRunway(context, runway, active, { pavingOnly: true });
      const runwayEnds = airport.runways.flatMap((runway, index) => this.paintRunway(context, runway, active, runwaySurfaces[index]));
      if (airport.links?.length) this.paintAirportLinks(context, airport.links);
      if (this.nightLighting) this.paintApronLights(context, airport.gates || []);
      this.paintTerminals(context, terminals);
      if (airport.links?.length) this.paintElevatedAirportLinks(context, airport.links);
      const towerBounds = [];
      // The elevated cab can project across pavement even when its foundation is clear.
      for (const { points, type } of terminals) {
        if (type !== 'tower' || !points || points.length < 3) continue;
        const bounds = this.paintControlTower(context, points);
        if (bounds) towerBounds.push(bounds);
      }
      if (this.nightLighting && !this.airportBeacon) this.placeTerminalBeacon(context, terminals);
      const labels = this.paintRunwayEnds(context, runwayEnds, towerBounds);
      this.paintTaxiwayLabels(context, labels, towerBounds);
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
        context.lineWidth = this.chartStyle ? 0.85 : 1.25;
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

    paintGrid(context) {
      const gap = (this.chartStyle ? 92 : 27) * clamp(this.zoom, 0.85, 1.4) / this.scale;
      const corners = [{ x: 0, y: 0 }, { x: this.width, y: 0 }, { x: this.width, y: this.height }, { x: 0, y: this.height }];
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

    paintTaxiways(context, taxiways) {
      const width = this.taxiwayWidth();
      const shoulder = clamp(width * 0.12, 0.8, 2.4);
      const pavedWidth = width + shoulder * 2;
      const { colors } = this;
      context.save();
      context.lineCap = 'round';
      context.lineJoin = 'round';
      const available = taxiways.filter(taxiway => taxiway.points?.length >= 2);
      const layers = [
        { size: pavedWidth, color: colors.pavementDepth, depth: clamp(width * 0.14, 1, 2.8) },
        { size: pavedWidth, color: colors.taxiwayEdge },
        { size: width, color: colors.taxiway },
        { size: clamp(width * 0.12, 0.8, 1.65), color: colors.taxiwayLine }
      ];
      for (const { size, color, depth } of layers) {
        context.save();
        if (depth) context.translate(0, depth);
        context.lineWidth = size;
        context.strokeStyle = color;
        for (const taxiway of available) {
          this.path(context, taxiway.points);
          context.stroke();
        }
        context.restore();
      }
      context.restore();
      if (this.nightLighting) this.paintTaxiwayLights(context, available, width);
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
            this.paintAirfieldLamp(context, x - dy * edge, y + dx * edge, lamp, airfieldLights.taxiway);
            this.paintAirfieldLamp(context, x + dy * edge, y - dx * edge, lamp, airfieldLights.taxiway);
          }
          remaining -= length;
          start = end;
        }
      }
      context.restore();
    }

    paintApronLights(context, gates) {
      const spacing = Math.max(23, this.worldSpan * this.scale * 0.036);
      const offset = clamp(spacing * 0.32, 6, 15);
      const lamps = [];
      context.save();
      for (const gate of gates) {
        const anchor = this.project(gate);
        const bearing = (gate.heading ?? 0) * radians;
        const point = { x: anchor.x + Math.cos(bearing) * offset, y: anchor.y + Math.sin(bearing) * offset };
        if (lamps.some(lamp => distance(lamp, point) < spacing)) continue;
        lamps.push(point);
        this.paintAirfieldLamp(context, point.x, point.y, 1.55, airfieldLights.apron, offset * 1.7);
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
        context.fillStyle = this.colors.terminalEdge;
        context.beginPath();
        context.ellipse(0, 0, size * 0.15, size * 0.085, 0, 0, Math.PI * 2);
        context.fill();
        context.strokeStyle = this.colors.ground;
        context.lineWidth = 1.2;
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
      const brightSide = Math.floor(elapsed / 0.625) % 2;
      context.save();
      for (const bar of bars) {
        const point = this.project(bar);
        if (point.x < -edgeMargin || point.x > this.width + edgeMargin ||
          point.y < -edgeMargin || point.y > this.height + edgeMargin) continue;
        const angle = bar.heading * radians;
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        const across = projectDirection(cos, sin);
        const along = projectDirection(-sin, cos);
        const alongLength = Math.hypot(along.x, along.y);
        // Project the actual crossbar direction, then match the taxiway's screen-space stroke width.
        const acrossScale = alongLength / groundDepth;
        context.save();
        context.transform(across.x * acrossScale, across.y * acrossScale,
          along.x / alongLength, along.y / alongLength, point.x, point.y);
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
          context.fillRect(-taxiwayHalfWidth, -0.5, taxiwayHalfWidth * 2, 1);
        }
        context.fillStyle = bar.open ? this.colors.departure : this.colors.collisionWarning;
        for (let lamp = 0; lamp < 3; lamp++) {
          const x = bar.open ? 0 : (lamp - 1) * taxiwayHalfWidth * 0.78;
          const y = bar.open ? -4 * (lamp + 1) : 0;
          context.beginPath();
          context.arc(x, y, Math.min(1.35, taxiwayHalfWidth / 3), 0, Math.PI * 2);
          context.fill();
        }
        for (const side of [0, 1]) {
          context.fillStyle = reducedMotion || side === brightSide ? '#f8b437' : '#a0783299';
          context.beginPath();
          context.arc((side ? 1 : -1) * (taxiwayHalfWidth + 2.5), 0, 1.55, 0, Math.PI * 2);
          context.fill();
        }
        context.restore();
      }
      context.restore();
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

    clipLinkToTerminalRoofs(context, ends) {
      // Cover the facade at the joint and stop flush with the roof.
      for (const { footprint, lift } of ends) {
        if (!footprint?.length) continue;
        context.beginPath();
        context.rect(0, 0, this.width, this.height);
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
      const cross = end.x - start.x - (end.y - start.y) * 0.55;
      const reverse = cross < 0 || (cross === 0 && end.y < start.y);
      if (reverse) [start, end] = [end, start];
      const length = distance(start, end);
      if (!length) return;
      const half = size / 2;
      const drop = clamp(size * 0.3, 1, 5);
      context.save();
      context.translate(start.x, start.y);
      context.rotate(Math.atan2(end.y - start.y, end.x - start.x));
      context.fillStyle = colors.terminalWallShade;
      context.fillRect(0, half, length, drop);
      if (size >= 5) {
        const windows = clamp(Math.ceil(length / 5), 1, 64);
        const pitch = length / windows;
        context.fillStyle = colors.terminalGlassLight;
        for (let index = 0; index < windows; index++) {
          context.fillRect(index * pitch + 0.6, half + drop * 0.45, Math.max(0, pitch - 1.2), drop * 0.38);
        }
      }
      context.fillStyle = colors.terminalRoofShade;
      context.fillRect(0, -half, length, size);
      context.strokeStyle = colors.terminalEdge;
      context.lineWidth = 0.8;
      context.strokeRect(0, -half, length, size);
      if (size >= 4 && length >= 8) {
        if (type === 'jet-bridge') {
          context.fillStyle = colors.terminalRoofLight;
          context.fillRect(1, -half + 1, length - 2, 0.8);
          const collar = length * (reverse ? 0.2 : 0.8);
          context.fillRect(collar, -half, 1.4, size);
        } else {
          this.paintGlazedCrown(context, 0, -size * 0.25, length, size * 0.5,
            clamp(Math.round(length / 8), 1, 48));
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
      context.fillStyle = this.colors.terminalRoofShade;
      context.strokeStyle = this.colors.terminalEdge;
      context.lineWidth = 0.8;
      context.fill();
      context.stroke();
      if (rowDepth >= 11) {
        context.transform((along.x - origin.x) / length, (along.y - origin.y) / length,
          (across.x - origin.x) / rowDepth, (across.y - origin.y) / rowDepth, origin.x, origin.y);
        const slots = clamp(Math.floor(length / 5), 3, 28);
        const spacing = (length - 6) / slots;
        context.strokeStyle = this.colors.terminalRoofLight;
        context.lineWidth = 0.85;
        context.beginPath();
        for (let index = 0; index <= slots; index++) {
          const x = 3 + spacing * index;
          context.moveTo(x, 2);
          context.lineTo(x, rowDepth * 0.36);
          context.moveTo(x, rowDepth * 0.64);
          context.lineTo(x, rowDepth - 2);
        }
        context.stroke();
      }
      context.restore();
    }

    paintTaxiwayLabels(context, occupied, towerBounds) {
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
      const radius = (this.chartStyle ? 1 : 3) * scale;
      const obstacles = [...occupied, ...towerBounds];
      for (const { id, segments } of taxiwayLabels) {
        if (names.has(id)) continue;
        const width = Math.max(15 * scale, context.measureText(id).width + 7 * scale);
        const label = this.placeTaxiwayLabel(segments, width, height, bounds, obstacles, runways);
        if (!label) continue;
        context.beginPath();
        context.roundRect(label.left, label.top, width, height, radius);
        context.fillStyle = colors.taxiwayLabelFill;
        context.strokeStyle = colors.taxiwayLabelEdge;
        context.fill();
        context.stroke();
        context.fillStyle = colors.taxiwayLabel;
        context.fillText(id, label.x, label.y + 0.5 * scale);
        occupied.push({ ...label, font, radius, textOffset: 0.5 * scale,
          destination: { kind: 'taxiway', id, ...label.anchor } });
        obstacles.push(label);
        names.add(id);
      }
      context.restore();
    }

    placeTaxiwayLabel(segments, width, height, bounds, occupied, runways) {
      const radius = Math.hypot(width, height) / 2;
      // Try either side of longer taxiway legs to keep badges clear of runway markings.
      const offset = this.taxiwayWidth() / 2 + height / 2 + 1.5;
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

    controlTowerRise(width, depth) {
      return Math.min(Math.min(width, depth) * 1.95, 83 * modelScale / this.scale);
    }

    paintControlTower(context, footprint) {
      const { left, right, top, bottom } = footprintBounds(footprint);
      const width = right - left;
      const depth = bottom - top;
      const rise = this.controlTowerRise(width, depth);
      if (rise <= 0) return;

      const corners = [[-0.68, -1], [0.68, -1], [1, -0.68], [1, 0.68],
        [0.68, 1], [-0.68, 1], [-1, 0.68], [-1, -0.68]];
      const center = { x: (left + right) / 2, y: (top + bottom) / 2 };
      const level = (size, elevation) => corners.map(([x, y]) => raisedPoint({
        x: center.x + x * width * size / 2,
        y: center.y + y * depth * size / 2
      }, elevation * rise));
      const { terminalShadow, terminalWall, terminalWallShade, terminalEdge, terminalRoofLight,
        terminalRoofShade, towerGlass, towerGlassShade } = this.colors;
      context.save();
      const base = level(0.88, 0);
      const shadow = base.map(point => ({ x: point.x + rise * 0.36, y: point.y + rise * 0.2 }));
      this.path(context, shadow, true);
      context.fillStyle = terminalShadow;
      context.fill();

      const foundation = level(0.84, 0.1);
      const shaft = level(0.39, 0.64);
      const collar = level(0.99, 0.73);
      const cab = level(1.06, 0.94);
      const cap = level(1.12, 1);
      this.paintTowerSection(context, base, foundation, terminalWall, terminalWallShade, terminalRoofShade);
      this.paintTowerSection(context, level(0.4, 0.1), shaft, terminalWall, terminalWallShade, terminalRoofShade);
      this.paintTowerSection(context, shaft, collar, terminalWall, terminalWallShade, terminalEdge);
      this.paintTowerSection(context, collar, cab, towerGlass, towerGlassShade, terminalRoofShade, true);
      this.paintTowerSection(context, level(1.12, 0.94), cap, terminalWall, terminalWallShade, terminalRoofLight);
      context.strokeStyle = terminalEdge;
      context.lineWidth = 0.75;
      context.stroke();
      if (Math.min(width, depth) * this.scale >= 13) {
        this.path(context, level(0.8, 1), true);
        context.fillStyle = terminalRoofShade;
        context.fill();
      }

      const screenBounds = footprintBounds([...base, ...cap].map(point => this.project(point)));
      const hasAirfieldBeacon = this.nightLighting && !this.airportBeacon;
      if (hasAirfieldBeacon || rise * this.scale >= 14) {
        const roof = this.project(raisedPoint(center, rise));
        const beacon = this.paintBeaconFixture(context, roof, clamp(rise * this.scale * 0.24, 4, 7));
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
      context.beginPath();
      context.moveTo(roof.x, roof.y);
      context.lineTo(beacon.x, beacon.y);
      context.strokeStyle = this.colors.terminalEdge;
      context.lineWidth = 1.2;
      context.stroke();
      context.beginPath();
      context.arc(beacon.x, beacon.y, 1.25, 0, Math.PI * 2);
      context.fillStyle = this.colors.towerBeacon;
      context.fill();
      context.restore();
      return beacon;
    }

    placeTerminalBeacon(context, terminals) {
      for (const { points, type, roofSections } of terminals) {
        if ((type && type !== 'terminal') || !points || points.length < 3) continue;
        const section = roofSections?.[0] || points;
        const { left, right, top, bottom } = footprintBounds(section);
        const center = { x: (left + right) / 2, y: (top + bottom) / 2 };
        if (!insidePolygon(center, points)) continue;
        const lift = this.terminalLift(footprintBounds(points), true);
        const roof = this.project({ x: center.x + lift.x, y: center.y + lift.y });
        this.airportBeacon = this.paintBeaconFixture(context, roof, 5);
        return;
      }
    }

    paintTowerSection(context, base, roof, front, side, top, glazed = false) {
      for (const [index, start] of base.entries()) {
        const next = (index + 1) % base.length;
        const end = base[next];
        const dx = end.x - start.x;
        const dy = end.y - start.y;
        if (dx + buildingLean * dy >= 0) continue;
        this.path(context, [start, end, roof[next], roof[index]], true);
        context.fillStyle = Math.abs(dx) >= Math.abs(dy) ? front : side;
        context.fill();

        if (!glazed) continue;
        const panes = Math.min(4, Math.floor(distance(roof[index], roof[next]) * this.scale / 3.5));
        if (panes < 2) continue;
        context.beginPath();
        for (let pane = 1; pane < panes; pane++) {
          const progress = pane / panes;
          const foot = this.project({ x: start.x + dx * progress, y: start.y + dy * progress });
          const rim = this.project({
            x: roof[index].x + (roof[next].x - roof[index].x) * progress,
            y: roof[index].y + (roof[next].y - roof[index].y) * progress
          });
          context.moveTo(foot.x, foot.y);
          context.lineTo(rim.x, rim.y);
        }
        context.strokeStyle = this.colors.towerMullion;
        context.lineWidth = 0.7;
        context.stroke();
      }
      this.path(context, roof, true);
      context.fillStyle = top;
      context.fill();
    }

    terminalLift(bounds, passengerTerminal = true) {
      const width = bounds ? bounds.right - bounds.left : Infinity;
      const depth = bounds ? bounds.bottom - bounds.top : Infinity;
      const rise = passengerTerminal
        ? Math.min(this.worldSpan * 0.016, width * 0.42, depth * 0.42, 15 * modelScale / this.scale)
        : Math.min(this.worldSpan * 0.012, width * 0.34, depth * 0.34, 11 * modelScale / this.scale);
      return rise * this.scale >= 1 ? raisedPoint({ x: 0, y: 0 }, rise) : { x: 0, y: 0 };
    }

    paintTerminals(context, terminals) {
      const colors = this.colors;
      for (const { points, type, parkingSpaces, roofSections } of terminals) {
        if (type === 'tower' || !points || points.length < 3) continue;
        if (parkingSpaces) {
          this.paintParkingLot(context, points);
          continue;
        }
        const bounds = footprintBounds(points);
        const { left, right, top, bottom } = bounds;
        const passengerTerminal = !type || type === 'terminal';
        const lift = this.terminalLift(bounds, passengerTerminal);
        const toRoof = point => ({ x: point.x + lift.x, y: point.y + lift.y });
        const roof = lift.y ? points.map(toRoof) : points;
        if (lift.y) {
          const rise = -lift.y;
          const shadow = points.map(point => ({ x: point.x + rise * 0.4, y: point.y + rise * 0.3 }));
          this.path(context, shadow, true);
          context.fillStyle = colors.terminalShadow;
          context.fill();
          this.paintTerminalWalls(context, points, roof, lift, type);
        }

        const start = this.project({ x: left + lift.x, y: top + lift.y });
        const height = (bottom - top) * this.scale;
        const end = { x: start.x + Math.min((right - left) * this.scale * 0.2, height), y: start.y + height };
        const roofLight = context.createLinearGradient(start.x, start.y, end.x, end.y);
        roofLight.addColorStop(0, colors.terminalRoofLight);
        roofLight.addColorStop(1, colors.terminalRoofShade);
        this.path(context, roof, true);
        context.fillStyle = roofLight;
        context.fill();
        context.strokeStyle = colors.terminalEdge;
        context.lineWidth = 0.8;
        context.stroke();
        if (roofSections) {
          context.save();
          context.clip();
          for (const section of roofSections) {
            this.paintTerminalRoofDetails(context, lift.y ? section.map(toRoof) : section);
          }
          context.restore();
        } else if (passengerTerminal) {
          this.paintTerminalRoofDetails(context, roof);
        }
      }
    }

    paintTerminalWalls(context, footprint, roof, lift, type) {
      const winding = polygonWinding(footprint);
      for (const [index, start] of footprint.entries()) {
        const next = (index + 1) % footprint.length;
        const end = footprint[next];
        const dx = end.x - start.x;
        const dy = end.y - start.y;
        // The visible walls face away from the roof offset, in either polygon winding.
        if (winding * (dx * lift.y - dy * lift.x) <= 0) continue;
        this.path(context, [start, end, roof[next], roof[index]], true);
        context.fillStyle = Math.abs(dx) >= Math.abs(dy) ? this.colors.terminalWall : this.colors.terminalWallShade;
        context.fill();
        this.paintTerminalFacade(context, start, end, roof[index], type);
      }
    }

    paintTerminalFacade(context, start, end, raised, type) {
      const base = this.project(start);
      const corner = this.project(end);
      const roof = this.project(raised);
      const span = distance(base, corner);
      if (span < 13) return;
      const edge = { x: (corner.x - base.x) / span, y: (corner.y - base.y) / span };
      const rise = { x: roof.x - base.x, y: roof.y - base.y };
      if (Math.abs(edge.x * rise.y - edge.y * rise.x) < 2.5) return;

      const { terminalGlass, terminalGlassLight } = this.colors;
      const inset = Math.min(3, span * 0.12);
      const passengerTerminal = !type || type === 'terminal';
      const count = passengerTerminal ? clamp(Math.floor((span - inset * 2) / 7), 2, 20)
        : clamp(Math.floor((span - inset * 2) / 9), 1, 4);
      const spacing = (span - inset * 2) / count;
      context.save();
      context.transform(edge.x, edge.y, rise.x, rise.y, base.x, base.y);
      context.fillStyle = terminalGlass;
      if (passengerTerminal) {
        context.fillRect(inset, 0.22, span - inset * 2, 0.57);
      } else {
        const doorHeight = type === 'hangar' ? 0.76 : 0.67;
        for (let index = 0; index < count; index++) {
          context.fillRect(inset + index * spacing + 0.7, 0.05, spacing - 1.4, doorHeight);
        }
      }
      context.fillStyle = this.nightLighting ? airfieldLights.apron : terminalGlassLight;
      for (let index = 0; index < count; index++) {
        context.fillRect(inset + index * spacing + 1, 0.55, spacing - 2, passengerTerminal ? 0.19 : 0.12);
      }
      context.restore();
    }

    paintTerminalRoofDetails(context, roof) {
      const outline = roof.map(point => this.project(point));
      let axis = { x: 0, y: 0 };
      let longest = 0;
      for (const [index, start] of outline.entries()) {
        const end = outline[(index + 1) % outline.length];
        const length = distance(start, end);
        if (length <= longest) continue;
        axis = { x: (end.x - start.x) / length, y: (end.y - start.y) / length };
        longest = length;
      }
      if (longest < 24) return;
      // Use a consistent direction so equivalent, reversed outlines keep the same lighting.
      if (axis.x < 0 || (axis.x === 0 && axis.y < 0)) axis = { x: -axis.x, y: -axis.y };
      const along = outline.map(point => point.x * axis.x + point.y * axis.y);
      const across = outline.map(point => -point.x * axis.y + point.y * axis.x);
      const left = Math.min(...along);
      const top = Math.min(...across);
      const width = Math.max(...along) - left;
      const depth = Math.max(...across) - top;
      if (depth < 7) return;

      const { terminalEdge, terminalGlass, terminalGlassLight, terminalRoofLight } = this.colors;
      const inset = clamp(width * 0.11, 3, 12);
      const bandHeight = this.airport.custom ? clamp(depth * 0.4, 2.5, 19) : clamp(depth * 0.31, 2.5, 13);
      const bandTop = top + (depth - bandHeight) * 0.47;
      const sections = clamp(Math.round((width - inset * 2) / 13), 2, 18);
      const spacing = (width - inset * 2) / sections;
      context.save();
      this.path(context, roof, true);
      context.clip();
      context.transform(axis.x, axis.y, -axis.y, axis.x, 0, 0);
      context.strokeStyle = `${terminalEdge}75`;
      context.lineWidth = 0.65;
      context.beginPath();
      for (let index = 1; index < sections; index++) {
        const x = left + inset + index * spacing;
        context.moveTo(x, top);
        context.lineTo(x, top + depth);
      }
      context.stroke();

      const bandWidth = width - inset * 2;
      if (this.airport.custom) {
        this.paintGlazedCrown(context, left + inset, bandTop, bandWidth, bandHeight, sections);
        context.restore();
        return;
      }
      context.fillStyle = `${terminalEdge}95`;
      context.fillRect(left + inset, bandTop + 1, bandWidth, bandHeight);
      const glass = context.createLinearGradient(0, bandTop, 0, bandTop + bandHeight);
      glass.addColorStop(0, terminalGlassLight);
      glass.addColorStop(1, terminalGlass);
      context.fillStyle = glass;
      context.fillRect(left + inset, bandTop, bandWidth, bandHeight);
      context.fillStyle = terminalRoofLight;
      context.fillRect(left + inset, bandTop - 0.65, bandWidth, 0.8);
      for (let index = 1; index < sections; index++) {
        context.fillRect(left + inset + index * spacing - 0.45, bandTop, 0.9, bandHeight);
      }
      context.restore();
    }

    paintGlazedCrown(context, x, y, width, depth, sections) {
      const { terminalWallShade, terminalGlass, terminalGlassLight, terminalRoofLight } = this.colors;
      const pitch = width / sections;
      const frame = Math.min(1, depth * 0.24);
      context.fillStyle = terminalWallShade;
      context.fillRect(x, y + frame, width, depth);
      context.fillStyle = terminalGlass;
      context.fillRect(x, y, width, depth);
      context.fillStyle = terminalGlassLight;
      context.fillRect(x, y, width, depth * 0.38);
      context.fillStyle = terminalRoofLight;
      for (let index = 0; index <= sections; index++) {
        const mullion = clamp(index * pitch - frame / 2, 0, width - frame);
        context.fillRect(x + mullion, y, frame, depth);
      }
    }

    paintGates(context, gates) {
      for (const gate of gates) {
        const point = this.project(gate);
        const size = gate.kind === 'ga' ? 0.72 : 1;
        context.save();
        context.translate(point.x, point.y);
        this.orientGroundModel(context, gate.heading, size);
        context.fillStyle = this.colors.taxiway;
        context.fillRect(-9, -10, 18, 21);
        context.strokeStyle = this.colors.gate;
        context.lineWidth = 1;
        context.beginPath();
        context.moveTo(-8, 8);
        context.lineTo(-8, -8);
        context.lineTo(8, -8);
        context.lineTo(8, 8);
        context.stroke();
        context.strokeStyle = this.colors.taxiwayLine;
        context.beginPath();
        context.moveTo(0, 11);
        context.lineTo(0, 0);
        context.moveTo(-3, 0);
        context.lineTo(3, 0);
        context.stroke();
        context.restore();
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
        const x = point.x + 11 * this.zoom;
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
      const worldLength = runway.ends?.length === 2 ? distance(...runway.ends) : 0;
      const acrossScale = worldLength && length ? groundDepth * this.scale ** 2 * worldLength / length : this.scale;
      // Stop bars are seven simulation units beyond the runway edge. Leave a small gap on either side.
      const clearanceWidth = (worldWidth + this.worldSpan * 0.013) * acrossScale;
      return Math.min(length * 0.2, clearanceWidth,
        clamp(worldWidth * this.scale * 1.9, 8 * modelScale * this.zoom, 33 * modelScale * this.zoom));
    }

    paintEmergencyResponse(context, flights, now, reducedMotion) {
      const responding = flights.filter(flight => flight.response);
      if (!responding.length) return;
      const occupiedEnds = new Set(responding.filter(flight => flight.response.runwayOccupied).map(flight => flight.runway));
      for (const runway of this.airport.runways) {
        if (runway.ends.length !== 2 || !runway.ends.some(end => occupiedEnds.has(end.id))) continue;
        const [start, end] = runway.ends.map(point => this.project(point));
        const length = distance(start, end);
        const width = this.runwayWidth(runway, length) + 5;
        context.save();
        context.translate(start.x, start.y);
        context.rotate(Math.atan2(end.y - start.y, end.x - start.x));
        context.strokeStyle = this.colors.emergency;
        context.lineWidth = 1.5;
        context.setLineDash([5, 4]);
        context.strokeRect(0, -width / 2, length, width);
        context.restore();
      }

      const redActive = Math.floor(now / 240) % 2 === 0;
      for (const flight of responding) {
        for (const vehicle of flight.response.vehicles) {
          const { x, y } = this.project(vehicle);
          const fireEngine = vehicle.kind === 'fire';
          const halfLength = fireEngine ? 6.5 : 5.5;
          context.save();
          context.translate(x, y);
          this.orientGroundModel(context, vehicle.heading, vehicleModelScale);
          context.beginPath();
          context.roundRect(-3.5, -halfLength, 7, halfLength * 2, 1.6);
          context.strokeStyle = this.colors.aircraftOutline;
          context.lineWidth = 1.5;
          context.stroke();
          context.fillStyle = fireEngine ? '#b72b41' : '#f1f5f9';
          context.fill();
          context.fillStyle = '#172532';
          context.fillRect(-2.35, -halfLength + 1.5, 4.7, 2.1);
          context.fillStyle = fireEngine ? '#fff5de' : '#b72b41';
          context.fillRect(-1.8, 1.5, 3.6, 1.2);
          if (!fireEngine) context.fillRect(-0.6, 0.3, 1.2, 3.6);
          context.fillStyle = reducedMotion || redActive ? '#ff6a70' : '#ff6a7066';
          context.fillRect(-2.5, -1.5, 2.35, 1.6);
          context.fillStyle = reducedMotion || !redActive ? '#73caff' : '#73caff66';
          context.fillRect(0.15, -1.5, 2.35, 1.6);
          context.restore();
        }
      }
    }

    paintSnowPlow(context, vehicle) {
      const { x, y } = this.project(vehicle);
      context.save();
      context.translate(x, y);
      this.orientGroundModel(context, vehicle.heading, vehicleModelScale);
      context.lineWidth = 1.4;
      context.strokeStyle = '#28394b';
      context.fillStyle = '#f2b942';
      context.beginPath();
      context.roundRect(-4, -6, 8, 12, 1.6);
      context.fill();
      context.stroke();

      context.fillStyle = '#28394b';
      context.fillRect(-2.5, -4.2, 5, 2.6);

      context.fillStyle = '#dbeaf4';
      context.beginPath();
      context.moveTo(-6, -7);
      context.lineTo(6, -9.5);
      context.lineTo(5, -6);
      context.lineTo(-5, -4.8);
      context.closePath();
      context.fill();
      context.stroke();
      context.restore();
    }

    paintRunwayMaintenanceVehicle(context, vehicle) {
      const { x, y } = this.project(vehicle);
      context.save();
      context.translate(x, y);
      this.orientGroundModel(context, vehicle.heading, vehicleModelScale);

      context.lineWidth = 1.25;
      context.strokeStyle = this.colors.aircraftOutline;
      context.fillStyle = '#b85b27';
      context.beginPath();
      context.roundRect(-4.2, -6.8, 8.4, 14, 1.5);
      context.fill();
      context.stroke();
      // The front roller and glazed cab make the repair crew distinct from plows and trucks.
      context.fillStyle = '#303942';
      context.fillRect(-4.4, -6.3, 8.8, 3);
      context.fillRect(-2.7, -1.8, 5.4, 3.5);
      context.fillStyle = '#c6dfeb';
      context.fillRect(-2.2, -1.6, 4.4, 1.2);
      context.fillStyle = '#ffe29b';
      context.fillRect(-3, 4.7, 6, 1.4);
      context.restore();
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
      const { x, y } = this.project(vehicle);
      context.save();
      context.translate(x, y);
      this.orientGroundModel(context, vehicle.heading, vehicleModelScale);
      context.lineWidth = 1.35;
      context.strokeStyle = '#28394b';
      context.fillStyle = '#28394b';
      context.fillRect(-5, -4.7, 10, 2.5);
      context.fillRect(-5, 3.2, 10, 2.5);
      context.fillStyle = '#ffc957';
      context.beginPath();
      context.roundRect(-3.9, -7, 7.8, 14, 1.6);
      context.fill();
      context.stroke();
      context.fillStyle = '#28394b';
      context.fillRect(-2.6, -5.2, 5.2, 2.4);
      context.fillStyle = '#a35b1b';
      context.fillRect(-2.6, 0, 5.2, 5.5);
      context.fillStyle = '#fff4d6';
      context.fillRect(-1.3, -2, 2.6, 1.1);
      context.restore();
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
      context.save();
      context.translate(first.x, first.y);
      context.rotate(angle);
      context.lineWidth = 1;
      context.lineJoin = 'miter';

      if (pavingOnly) {
        const shoulder = clamp(width * 0.09, 1, 3.5);
        const depth = clamp(width * 0.08, 1, 3);
        const pavedWidth = width + shoulder * 2;
        const pavedLength = length + shoulder * 2;
        if (inUse && !this.chartStyle) {
          context.fillStyle = `${colors[inUse]}28`;
          context.fillRect(-shoulder - 2, -pavedWidth / 2 - 2, pavedLength + 4, pavedWidth + 4);
        }
        context.fillStyle = colors.pavementDepth;
        context.fillRect(Math.sin(angle) * depth - shoulder, Math.cos(angle) * depth - pavedWidth / 2, pavedLength, pavedWidth);
        context.fillStyle = colors.runwayShoulder;
        context.fillRect(-shoulder, -pavedWidth / 2, pavedLength, pavedWidth);
        context.restore();
        return [];
      }
      context.fillStyle = inUse ? colors.runwayActive : colors.runway;
      context.fillRect(0, -width / 2, length, width);
      if (wear) this.paintRunwayWear(context, runway.ends[0].id, length, width, wear);
      this.paintRunwayMarkings(context, runway, length, width);
      if (cover && cleared < 1) {
        const snowStart = length * cleared;
        context.fillStyle = `rgba(${colors.runwaySnow}, ${cover * 0.82})`;
        context.fillRect(snowStart, -width / 2, length - snowStart, width);
      }
      context.strokeStyle = closure || (inUse ? colors[inUse] : colors.runwayEdge);
      if (closure) context.setLineDash([4, 3]);
      context.strokeRect(0, -width / 2, length, width);
      if (closure) context.setLineDash([]);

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
      if (this.nightLighting && !closure) this.paintRunwayLights(context, length, width, firstRole, secondRole);
      context.restore();

      if (length < 25) return [];
      return [
        { label: runway.ends[0].id, point: first, world: runway.ends[0], outward: angle + Math.PI, role: firstRole, closure },
        { label: runway.ends[1].id, point: second, world: runway.ends[1], outward: angle, role: secondRole, closure }
      ];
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

    paintRunwayLights(context, length, width, firstRole, secondRole) {
      if (length < 16) return;
      const edge = width / 2 + 1.2;
      const radius = clamp(width * 0.075, 0.95, 1.4);
      const spacing = Math.max(14, this.worldSpan * this.scale * 0.034);
      const lengthSteps = Math.max(2, Math.ceil(length / spacing));
      context.save();
      context.setLineDash([]);
      context.globalAlpha *= firstRole || secondRole ? 1 : 0.65;
      for (let index = 1; index < lengthSteps; index++) {
        const x = index * length / lengthSteps;
        this.paintAirfieldLamp(context, x, -edge, radius, airfieldLights.runway);
        this.paintAirfieldLamp(context, x, edge, radius, airfieldLights.runway);
      }
      const thresholdSteps = clamp(Math.floor(width / 4.8), 2, 5);
      for (let index = 0; index < thresholdSteps; index++) {
        const y = width * 0.75 * (index / (thresholdSteps - 1) - 0.5);
        if (firstRole) {
          this.paintAirfieldLamp(context, 1, y, radius, airfieldLights.threshold);
          this.paintAirfieldLamp(context, length + 2, y, radius, airfieldLights.runwayEnd);
        }
        if (secondRole) {
          this.paintAirfieldLamp(context, length - 1, y, radius, airfieldLights.threshold);
          this.paintAirfieldLamp(context, -2, y, radius, airfieldLights.runwayEnd);
        }
      }
      context.restore();
    }

    paintRunwayMarkings(context, runway, length, width) {
      if (width < 4) return;
      const ink = this.colors.runwayLine;
      const lineWidth = clamp(width * 0.07, 0.75, 1.65);
      const thresholdOffset = Math.min(width * 0.21, length * 0.035);
      const thresholdLength = Math.min(width * 0.83, length * 0.09);
      const showDesignator = width >= 14 && length >= width * 6;
      const designatorSize = width * 0.52;
      const centerStart = thresholdOffset + thresholdLength + (showDesignator ? designatorSize + 4 : 1.5);
      const stripeCount = clamp(Math.floor(width / 4), 1, 5);
      const stripePitch = width * 0.31 / stripeCount;
      const stripeWidth = stripePitch * 0.62;
      const aimingOffset = length * 1000 / runway.length;
      const aimingLength = width * 0.82;
      const showAiming = width >= 10 && aimingOffset > centerStart + 2 && aimingOffset + aimingLength < length / 2;

      context.save();
      context.fillStyle = ink;
      context.strokeStyle = ink;
      if (width >= 8) {
        for (const side of [-1, 1]) {
          context.fillRect(thresholdOffset, width * 0.43 * side - lineWidth / 4,
            length - thresholdOffset * 2, lineWidth / 2);
        }
      }

      if (centerStart * 2 < length) {
        context.lineWidth = lineWidth;
        context.setLineDash([Math.max(6, width * 0.84), Math.max(5, width * 0.56)]);
        context.beginPath();
        context.moveTo(centerStart, 0);
        context.lineTo(length - centerStart, 0);
        context.stroke();
      }

      for (const [index, end] of runway.ends.entries()) {
        context.save();
        if (index) {
          context.translate(length, 0);
          context.rotate(Math.PI);
        }
        for (const side of [-1, 1]) {
          for (let stripe = 0; stripe < stripeCount; stripe++) {
            const y = side * (width * 0.09 + (stripe + 0.5) * stripePitch);
            context.fillRect(thresholdOffset, y - stripeWidth / 2, thresholdLength, stripeWidth);
          }
          if (showAiming) {
            const thickness = width * 0.15;
            context.fillRect(aimingOffset, width * 0.24 * side - thickness / 2, aimingLength, thickness);
          }
        }
        if (showDesignator) {
          context.translate(thresholdOffset + thresholdLength + designatorSize / 2 + 2, 0);
          context.rotate(Math.PI / 2);
          context.font = `750 ${designatorSize}px ${MONO}`;
          context.textAlign = 'center';
          context.textBaseline = 'middle';
          context.fillText(end.id, 0, 0, width * 0.68);
        }
        context.restore();
      }
      context.restore();
    }

    paintRunwayEnds(context, ends, towerBounds) {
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
        context.font = font;
        const width = context.measureText(text).width + 9 * scale;
        const dx = Math.cos(outward);
        const dy = Math.sin(outward);
        const area = role ? activeArea : canvasArea;
        const labelAt = (x, y, offset) => ({ x, y, offset, left: x - width / 2, top: y - height / 2,
          right: x + width / 2, bottom: y + height / 2 });
        const fits = bounds => bounds.left >= area.left && bounds.top >= area.top && bounds.right <= area.right &&
          bounds.bottom <= area.bottom && !placed.some(badge => overlaps(bounds, badge, 2));
        const options = offsets.map(offset => labelAt(point.x + dx * offset, point.y + dy * offset, offset));
        // Keep the active clearance target accessible when a threshold is beyond the usable radar area.
        if (role) {
          const x = clamp(options[0].x, area.left + width / 2, area.right - width / 2);
          const y = clamp(options[0].y, area.top + height / 2, area.bottom - height / 2);
          options.push(labelAt(x, y), labelAt(x - width - 3, y), labelAt(x + width + 3, y),
            labelAt(x, y - height - 3), labelAt(x, y + height + 3));
        }
        const candidates = options.filter(fits);
        const position = candidates.find(bounds => towerBounds.every(tower => !overlaps(bounds, tower, 2))) ?? candidates[0];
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
      for (const { text, role, closure, font, width, x, y, left, top } of placed) {
        const color = closure || colors[role] || colors.ground;
        context.font = font;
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

    paintDestinationLabels(context) {
      const { colors } = this;
      context.save();
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.strokeStyle = colors.taxiChoice;
      for (const { destination, left, top, right, bottom, x, y, font, text, radius, textOffset, waypoint } of this.destinationTargets) {
        const hovered = sameDestination(destination, this.hoveredTaxiDestination);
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
        context.font = font;
        context.fillStyle = hovered ? colors.badge : colors.taxiChoice;
        context.fillText(text ?? destination.id, x, y + textOffset);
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

    paintRoute(context, flight, highlightTaxi = true) {
      if (highlightTaxi && flight.route?.length && taxiRouteStatuses.has(flight.taxiHeldFrom ?? flight.status)) {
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
      const { aircraftOutline, arrival, departure } = this.colors;
      const destination = this.project(flight.route.at(-1));
      context.save();
      context.lineCap = 'round';
      context.lineJoin = 'round';
      context.setLineDash([]);
      this.path(context, [flight, ...flight.route]);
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
      const { left, top, right, bottom } = this.usableArea;
      const points = [origin, ...turn, end];
      if (points.every(point => point.x < left) || points.every(point => point.x > right)
        || points.every(point => point.y < top) || points.every(point => point.y > bottom)) return;
      const { aircraftOutline, selectedBadge } = this.colors;
      context.save();
      context.beginPath();
      context.rect(left, top, right - left, bottom - top);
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

      const final = [join, threshold];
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
        if (!contains(this.usableArea, point, -10)) continue;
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
      const ringRadius = offscreen ? aircraftRingRadius : Math.max(9, aircraftRingRadius * this.zoom);
      const markerOffset = Math.max(13, ringRadius - 6);
      const emergency = Boolean(flight.response || flight.emergency);
      const disruption = warning || emergency ? null : flightDisruption(flight);
      const color = warning ? this.colors.collisionWarning : emergency ? this.colors.emergency
        : disruption ? this.colors[disruption.color] : this.flightColor(flight);
      const airborne = isAirborne(flight);
      const alpha = (warning ? 0.64 + warning * 0.36 : flight.status === 'at-gate' && !selected ? 0.85 : 1) * opacity;

      context.save();
      if (!offscreen && airborne && showRoutes) {
        const showHeading = !selected || (!this.vectorAim && flight.approachMode !== 'vector' && flight.status !== 'diverting');
        this.paintVector(context, flight, actual, color, showHeading);
      }
      context.translate(offscreen ? point.x : actual.x, offscreen ? point.y : actual.y);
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
      } else {
        context.globalAlpha = alpha;
        const bank = airborne && Number.isFinite(flight.bank) ? flight.bank : 0;
        aircraftShape = this.paintAircraft(context, color, flight, bank, Boolean(warning));
      }
      context.restore();

      return { id: flight.id, flight, color, airborne, warning, emergency, disruption, aircraftShape, ...(offscreen ? point : actual) };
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
      const model = aircraftModelByType.get(flight.type)
        ?? (flight.kind === 'ga' ? aircraftModels.highWingPiston : aircraftModels.narrowbody);
      const { blades, lights, titleDeck } = aircraftMesh(model);
      const { project, silhouette, visible } = aircraftFrame(flight, model, bank);
      const livery = warning ? undefined : aircraftLivery(flight);
      const shades = livery?.shades.hull ?? aircraftShades(color);

      context.save();
      const size = model.size * aircraftModelScale * this.zoom;
      context.scale(size, size);
      context.save();
      context.translate(0.65, 1.6);
      context.fillStyle = '#0c172849';
      context.fill(silhouette);
      context.restore();
      context.strokeStyle = this.colors.aircraftOutline;
      context.lineWidth = 1.15;
      context.lineJoin = 'round';
      context.stroke(silhouette);
      context.fillStyle = shades[2];
      context.fill(silhouette);
      for (const { face, material, shade } of visible) {
        context.fillStyle = material === 'glass' ? '#3a5265' : material === 'intake' ? '#293741' : (livery?.shades[material] ?? shades)[shade];
        context.fill(face);
      }
      if (livery?.title && this.zoom >= 2) this.paintAircraftTitle(context, livery.title, titleDeck, project);
      if (blades.length) {
        context.strokeStyle = '#38454dda';
        context.lineWidth = 0.95;
        context.lineCap = 'round';
        context.beginPath();
        for (const [from, to] of blades) {
          const a = project(from);
          const b = project(to);
          context.moveTo(a.x, a.y);
          context.lineTo(b.x, b.y);
        }
        context.stroke();
      }
      if (this.nightLighting) this.paintAircraftLights(context, flight, lights, project);
      context.restore();
      return { silhouette, size };
    }

    paintAircraftTitle(context, [title, color], { start, end, ridge, flank, width }, project) {
      const length = end - start;
      const front = project([0, start, ridge]);
      const back = project([0, end, ridge]);
      for (const side of [-1, 1]) {
        const edge = project([width * side, start, flank]);
        const dx = back.x - front.x;
        const dy = back.y - front.y;
        const crossX = edge.x - front.x;
        const crossY = edge.y - front.y;
        if ((dx * crossY - dy * crossX) * side >= -0.35) continue;
        const { x, y } = side > 0 ? back : front;
        const direction = -side / length;
        context.save();
        context.transform(dx * direction, dy * direction, crossX, crossY, x, y);
        context.font = '800 0.7px Roboto, sans-serif';
        context.fillStyle = color;
        context.textAlign = 'center';
        context.textBaseline = 'middle';
        context.fillText(title, length / 2, 0.54, length);
        context.restore();
      }
    }

    paintAircraftLights(context, flight, { wingtip, nose, tail, tailHeight, beaconHeight }, project) {
      const airborne = isAirborne(flight);
      const moving = flight.speed > 0;
      const runwayLights = flight.status === 'taking-off' || flight.status === 'landing';
      const lamp = (point, radius, color, glow) => {
        const { x, y } = project(point);
        this.paintAirfieldLamp(context, x, y, radius, color, glow);
      };
      if (runwayLights || (moving && !airborne && flight.status !== 'pushing-back')) {
        const y = nose - 1;
        const reach = runwayLights ? 29 : 19;
        const spread = reach * 0.28;
        const start = project([0, y, 1]);
        const end = project([0, y - reach, 0]);
        const beam = context.createLinearGradient(start.x, start.y, end.x, end.y);
        beam.addColorStop(0, '#fff2bdbb');
        beam.addColorStop(0.27, '#ffe09e58');
        beam.addColorStop(1, '#ffe09e00');
        context.fillStyle = beam;
        context.beginPath();
        context.moveTo(start.x, start.y);
        for (const point of [[1, y, 1], [spread, y - reach, 0], [-spread, y - reach, 0], [-1, y, 1]]) {
          const { x, y } = project(point);
          context.lineTo(x, y);
        }
        context.closePath();
        context.fill();
        lamp([0, y, 1], 1.55, '#fff2bd', 5);
      }
      const [wingX, wingY, wingZ] = wingtip;
      lamp([-wingX, wingY, wingZ], 1.45, '#ff646d', 5);
      lamp(wingtip, 1.45, '#64ed93', 5);
      lamp([0, tail, tailHeight], 1.2, '#f7fbff', 4.2);

      const offset = (flight.callsign?.charCodeAt(flight.callsign.length - 1) || 0) * 0.07;
      const phase = (this.aircraftLightTime + offset) % 1.8;
      const beaconOn = airborne || moving || (flight.status && flight.status !== 'at-gate' && flight.status !== 'parked');
      if (beaconOn && (this.aircraftLightTime === null || phase < 0.22)) {
        lamp([0, -2.4, beaconHeight], 1.35, '#ff836d', 5.5);
      }
      if ((airborne || runwayLights) && this.aircraftLightTime !== null && phase >= 0.62 && phase < 0.76) {
        lamp([-wingX, wingY - 0.8, wingZ], 1.25, '#ffffff', 5.5);
        lamp([wingX, wingY - 0.8, wingZ], 1.25, '#ffffff', 5.5);
      }
    }

    labelTarget(context, point, labels, selected = false, opacity = 1) {
      const { flight, color, airborne, warning, emergency, disruption } = point;
      const name = point.passing ? `${flight.callsign} → ${flight.destination}` : flight.callsign;
      const highlighted = warning || emergency || disruption;
      const hasDetail = airborne || selected || highlighted;
      const flightDetails = airborne ? `${Math.round(flight.altitude || 0).toLocaleString('en-US')} FT  ·  ${Math.round(flight.speed || 0)} KT` : flight.type;
      const diversionLabel = flight.diversion?.icao ? `DIVERT ${flight.diversion.icao}` : disruptions.diversion.label;
      const responseLabel = flight.response?.phase === 'stopped' ? 'EMERGENCY STOP'
        : flight.response?.phase === 'escorting' ? 'UNDER ESCORT' : 'WAITING FOR STAND';
      const emergencyLabel = flight.emergency?.status === 'expired' ? 'EMERGENCY OVERDUE'
        : flight.diversion ? 'EMERGENCY DIVERSION' : 'EMERGENCY';
      const excursionLabel = flight.groundIncident?.kind !== 'stand-return' ? flight.groundIncident?.title?.toUpperCase() : '';
      const details = warning ? 'COLLISION ALERT' : disruption === disruptions.diversion ? diversionLabel
        : excursionLabel || (flight.response ? responseLabel : emergency ? emergencyLabel : disruption?.label || flightDetails);
      const scale = this.labelScales.aircraft;
      const callFont = `600 ${11 * scale}px ${MONO}`;
      const detailFont = `500 ${10 * scale}px ${MONO}`;
      const padding = 13 * scale;
      const { left, top, right, bottom } = this.usableArea;
      const maxWidth = right - left - 6;
      const maxHeight = bottom - top - 6;
      if (maxWidth <= padding || maxHeight < 19 * scale) return;
      context.save();
      let measurement = this.aircraftLabelMeasurements.get(flight);
      if (!measurement || measurement.scale !== scale || measurement.name !== name) {
        context.font = callFont;
        measurement = { scale, name, width: context.measureText(name).width };
        this.aircraftLabelMeasurements.set(flight, measurement);
      }
      let detailWidth = 0;
      if (hasDetail && details && 33 * scale <= maxHeight) {
        if (measurement.details !== details) {
          context.font = detailFont;
          measurement.details = details;
          measurement.detailWidth = context.measureText(details).width;
        }
        detailWidth = measurement.detailWidth;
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
