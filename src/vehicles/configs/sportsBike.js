// src/vehicles/configs/sportsBike.js
import { createVehicleConfig } from "./baseConfig";

export default createVehicleConfig({
  id: "sportsBike",
  name: "Sports / Touring Bike",
  description: "High power, aerodynamic bodywork and road-oriented handling",
  difficulty: "Advanced",

  bodyType: "sports",
  color: "#d73d41",

  bikeMass: 220,
  wheelbase: 1.47,

  frontWheelMass: 10,
  rearWheelMass: 14,

  frontWheelRadius: 0.30,
  rearWheelRadius: 0.31,
  frontWheelWidth: 0.12,
  rearWheelWidth: 0.19,

  chassisSize: [1.25, 0.5, 0.42],
  axleY: -0.22,

  wheelFriction: 1.15,
  chassisAngularDamping: 1.1,

  driveTorque: 500,
  brakeTorque: 650,
  rearBrakeTorque: 500,

  leanTorque: 220,
  maxLeanSpeed: 3.2,
  maxSpeed: 100 / 3.6,

  riderPose: "tucked",
  riderPosition: [-0.12, 0.24, 0],
  riderMassPosition: [0.10, 0.52, 0],

  suspension: {
    frontTravel: 0.12,
    rearTravel: 0.13,
    frontStiffness: 30000,
    rearStiffness: 35000,
    frontDamping: 2400,
    rearDamping: 2800,
  },

  parts: {
    fairing: true,
  },
});