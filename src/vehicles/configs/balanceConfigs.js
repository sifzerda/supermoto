// src/vehicles/configs/balanceConfigs.js
const BASE_BALANCE = {
  backwardShift: 0.25,
  forwardShift: 0.25,

  backwardLift: 0.04,
  forwardDrop: 0.08,

  leanResponse: 8,
  returnResponse: 6,

  torsoRotation: 0.35,
  hipMovement: 0.65,

  torqueAssist: 0.65,
  maxAngularSpeed: 4,
  angularBraking: 0.12,
};

function balance(overrides) {
  return { ...BASE_BALANCE, ...overrides };
}

export const BALANCE_CONFIGS = {
  dirtBike: balance({
    backwardShift: 0.28,
    forwardShift: 0.30,
    forwardDrop: 0.10,

    leanResponse: 9,
    returnResponse: 7,

    torsoRotation: 0.45,
    torqueAssist: 0.75,
    maxAngularSpeed: 4.5,
  }),

  trialsBike: balance({
    backwardShift: 0.40,
    forwardShift: 0.38,
    backwardLift: 0.06,
    forwardDrop: 0.12,

    leanResponse: 12,
    returnResponse: 9,

    torsoRotation: 0.55,
    torqueAssist: 0.85,
    maxAngularSpeed: 5,
  }),

  quadATV: balance({
    backwardShift: 0.18,
    forwardShift: 0.22,

    leanResponse: 5,
    returnResponse: 4,

    torsoRotation: 0.25,
    torqueAssist: 0.45,
    maxAngularSpeed: 2.5,
    angularBraking: 0.20,
  }),

  mountainBike: balance({
    backwardShift: 0.36,
    forwardShift: 0.40,
    forwardDrop: 0.13,

    leanResponse: 13,
    returnResponse: 10,

    torsoRotation: 0.55,
    torqueAssist: 0.85,
    maxAngularSpeed: 5.5,
  }),

  sportsBike: balance({
    backwardShift: 0.14,
    forwardShift: 0.22,

    leanResponse: 7,
    returnResponse: 5,

    torsoRotation: 0.30,
    hipMovement: 0.35,

    torqueAssist: 0.50,
    maxAngularSpeed: 3,
  }),

  cruiser: balance({
    backwardShift: 0.12,
    forwardShift: 0.15,
    backwardLift: 0.015,
    forwardDrop: 0.025,

    leanResponse: 4,
    returnResponse: 4,

    torsoRotation: 0.22,
    hipMovement: 0.25,

    torqueAssist: 0.35,
    maxAngularSpeed: 2,
    angularBraking: 0.22,
  }),

  streetFighter: balance({
    backwardShift: 0.22,
    forwardShift: 0.28,

    leanResponse: 10,
    returnResponse: 8,

    torsoRotation: 0.40,
    torqueAssist: 0.80,
    maxAngularSpeed: 4.2,
  }),
};

export function getBalanceConfig(id) {
  return BALANCE_CONFIGS[id] ?? BALANCE_CONFIGS.trialsBike;
}