// src/vehicles/configs/baseConfig.js
export const BASE_CONFIG = {
  riderMass: 75,

  bikeMass: 70,
  wheelbase: 1.32,

  frontWheelMass: 5,
  rearWheelMass: 6,

  frontWheelRadius: 0.35,
  rearWheelRadius: 0.33,

  frontWheelWidth: 0.09,
  rearWheelWidth: 0.12,

  chassisSize: [0.95, 0.35, 0.26],
  chassisOffset: [0, 0, 0],

  axleY: -0.32,
  axleWidth: 0,

  wheelFriction: 1.5,
  chassisFriction: 0.45,

  wheelAngularDamping: 0.08,
  chassisAngularDamping: 0.8,
  linearDamping: 0.05,

  driveType: "rear",
  driveTorque: 200,

  brakeTorque: 220,
  rearBrakeTorque: 300,
  reverseTorque: 70,

  maxSpeed: 30 / 3.6,
  maxReverseSpeed: 2,

  leanTorque: 140,
  maxLeanSpeed: 4,

  riderPosition: [0, 0.25, 0],
  riderMassPosition: [0.02, 0.65, 0],
  riderPose: "standing",

  suspension: {
    frontTravel: 0.18,
    rearTravel: 0.16,
    frontStiffness: 14000,
    rearStiffness: 16000,
    frontDamping: 1200,
    rearDamping: 1400,
  },

  parts: {
    engine: true,
    fuelTank: true,
    exhaust: true,
    seat: true,
    fairing: false,
    pedals: false,
    mudguards: true,
    handlebars: true,
  },
};

export function createVehicleConfig(overrides) {
  return {
    ...BASE_CONFIG,
    ...overrides,

    suspension: { ...BASE_CONFIG.suspension, ...overrides.suspension },
    parts: { ...BASE_CONFIG.parts, ...overrides.parts },
  };
}