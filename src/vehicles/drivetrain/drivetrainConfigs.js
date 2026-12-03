// src/vehicles/drivetrain/drivetrainConfigs.js
const BASE_ENGINE = {
  idleRPM: 1200,
  maxRPM: 9000,

  throttleRise: 5,
  throttleFall: 8,
  engineResponse: 7,
  engineBraking: 0.06,

  clutchEngageRPM: 1800,
  clutchFullRPM: 3000,
  clutchResponse: 8,

  shiftUpRPM: 7500,
  shiftDownRPM: 3000,
  shiftDuration: 0.18,
  shiftCooldown: 0.35,

  gearRatios: [2.8, 1.9, 1.4, 1.0, 0.8],
  finalDrive: 3.5,
  efficiency: 0.88,

  frontBrakeBias: 0.65,
  frontDriveBias: 0,

  torqueCurve: [
    [0, 0.35],
    [0.2, 0.65],
    [0.5, 1],
    [0.8, 0.95],
    [1, 0.5],
  ],
};

function engine(overrides) {
  return { ...BASE_ENGINE, ...overrides };
}

export const DRIVETRAIN_CONFIGS = {
  dirtBike: engine({
    idleRPM: 1500,
    maxRPM: 10000,

    throttleRise: 6,
    throttleFall: 9,
    engineResponse: 9,

    clutchEngageRPM: 2000,
    clutchFullRPM: 3400,

    gearRatios: [3.0, 2.1, 1.55, 1.18, 0.95],
    finalDrive: 4.5,

    shiftUpRPM: 8500,
    shiftDownRPM: 3800,

    torqueCurve: [
      [0, 0.25],
      [0.2, 0.55],
      [0.4, 0.85],
      [0.6, 1],
      [0.8, 0.87],
      [1, 0.45],
    ],
  }),

  trialsBike: engine({
    idleRPM: 1000,
    maxRPM: 6500,

    throttleRise: 9,
    throttleFall: 12,
    engineResponse: 11,

    clutchEngageRPM: 1200,
    clutchFullRPM: 2100,
    clutchResponse: 12,

    gearRatios: [3.8, 2.6, 1.7, 1.1],
    finalDrive: 4.8,

    shiftUpRPM: 5700,
    shiftDownRPM: 2100,

    engineBraking: 0.09,

    torqueCurve: [
      [0, 0.65],
      [0.2, 0.95],
      [0.4, 1],
      [0.6, 0.92],
      [0.8, 0.70],
      [1, 0.35],
    ],
  }),

  quadATV: engine({
    idleRPM: 1300,
    maxRPM: 7500,

    throttleRise: 4,
    throttleFall: 6,
    engineResponse: 5,

    clutchEngageRPM: 1600,
    clutchFullRPM: 2600,

    gearRatios: [3.4, 2.3, 1.65, 1.2, 0.95],
    finalDrive: 4.4,

    shiftUpRPM: 6500,
    shiftDownRPM: 2500,

    frontDriveBias: 0.4,
    frontBrakeBias: 0.55,

    torqueCurve: [
      [0, 0.45],
      [0.2, 0.8],
      [0.4, 1],
      [0.65, 0.98],
      [0.85, 0.8],
      [1, 0.5],
    ],
  }),

  mountainBike: {
    type: "pedal",

    maxCadence: 120,
    preferredCadence: 75,
    cadenceResponse: 5,

    gearRatios: [0.55, 0.75, 1, 1.3, 1.65, 2.1],
    efficiency: 0.92,

    throttleRise: 4,
    throttleFall: 8,

    frontBrakeBias: 0.65,

    torqueCurve: [
      [0, 0.8],
      [0.25, 1],
      [0.5, 0.95],
      [0.75, 0.7],
      [1, 0],
    ],
  },

  sportsBike: engine({
    idleRPM: 1500,
    maxRPM: 14000,

    throttleRise: 7,
    throttleFall: 10,
    engineResponse: 10,

    clutchEngageRPM: 2200,
    clutchFullRPM: 3800,

    gearRatios: [2.8, 2.05, 1.65, 1.35, 1.15, 1],
    finalDrive: 3.2,

    shiftUpRPM: 12500,
    shiftDownRPM: 4500,

    frontBrakeBias: 0.78,

    torqueCurve: [
      [0, 0.15],
      [0.2, 0.35],
      [0.4, 0.6],
      [0.6, 0.88],
      [0.8, 1],
      [1, 0.75],
    ],
  }),

  cruiser: engine({
    idleRPM: 850,
    maxRPM: 6000,

    throttleRise: 3,
    throttleFall: 5,
    engineResponse: 4,

    clutchEngageRPM: 1100,
    clutchFullRPM: 1900,

    gearRatios: [2.9, 1.95, 1.4, 1.05, 0.85],
    finalDrive: 3.1,

    shiftUpRPM: 5100,
    shiftDownRPM: 1700,

    frontBrakeBias: 0.55,
    engineBraking: 0.1,

    torqueCurve: [
      [0, 0.65],
      [0.2, 0.95],
      [0.4, 1],
      [0.6, 0.85],
      [0.8, 0.6],
      [1, 0.25],
    ],
  }),

  streetFighter: engine({
    idleRPM: 1300,
    maxRPM: 12000,

    throttleRise: 10,
    throttleFall: 12,
    engineResponse: 12,

    clutchEngageRPM: 1600,
    clutchFullRPM: 2800,

    gearRatios: [3.0, 2.2, 1.65, 1.3, 1.1, 0.95],
    finalDrive: 3.8,

    shiftUpRPM: 10500,
    shiftDownRPM: 3800,

    frontBrakeBias: 0.72,

    torqueCurve: [
      [0, 0.35],
      [0.2, 0.7],
      [0.4, 0.95],
      [0.6, 1],
      [0.8, 0.95],
      [1, 0.6],
    ],
  }),
};

export function getDrivetrainConfig(id) {
  return DRIVETRAIN_CONFIGS[id] ?? DRIVETRAIN_CONFIGS.trialsBike;
}