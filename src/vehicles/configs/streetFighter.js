// src/vehicles/configs/streetFighter.js
import { createVehicleConfig } from "./baseConfig";

export default createVehicleConfig({
  id: "streetFighter",
  name: "Street Fighter",
  description: "Aggressive acceleration and responsive road handling",
  difficulty: "Advanced",

  bodyType: "street",
  color: "#8253bd",

  bikeMass: 190,
  wheelbase: 1.43,

  frontWheelMass: 9,
  rearWheelMass: 13,

  frontWheelRadius: 0.30,
  rearWheelRadius: 0.31,
  frontWheelWidth: 0.12,
  rearWheelWidth: 0.18,

  chassisSize: [1.08, 0.45, 0.38],
  axleY: -0.27,

  wheelFriction: 1.25,
  chassisAngularDamping: 0.75,

  driveTorque: 550,
  brakeTorque: 600,
  rearBrakeTorque: 500,

  leanTorque: 240,
  maxLeanSpeed: 4,
  maxSpeed: 90 / 3.6,

  riderPose: "upright",
  riderPosition: [-0.15, 0.30, 0],
  riderMassPosition: [-0.05, 0.65, 0],

  suspension: {
    frontTravel: 0.13,
    rearTravel: 0.14,
    frontStiffness: 26000,
    rearStiffness: 30000,
    frontDamping: 2100,
    rearDamping: 2400,
  },
});