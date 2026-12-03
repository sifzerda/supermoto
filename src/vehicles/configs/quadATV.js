// src/vehicles/configs/quadATV.js
import { createVehicleConfig } from "./baseConfig";

export default createVehicleConfig({
  id: "quadATV",
  name: "Quad ATV",
  description: "Four-wheel traction and a heavy, stable chassis",
  difficulty: "Beginner",

  bodyType: "quad",
  color: "#d9b536",

  bikeMass: 185,
  wheelbase: 1.28,

  frontWheelMass: 18,
  rearWheelMass: 22,

  frontWheelRadius: 0.30,
  rearWheelRadius: 0.32,

  frontWheelWidth: 0.18,
  rearWheelWidth: 0.23,

  axleWidth: 0.95,
  axleY: -0.28,

  chassisSize: [1.35, 0.45, 0.76],

  wheelFriction: 1.75,
  chassisAngularDamping: 1.5,

  driveType: "all",
  driveTorque: 450,

  brakeTorque: 500,
  rearBrakeTorque: 550,

  leanTorque: 250,
  maxLeanSpeed: 2.5,
  maxSpeed: 50 / 3.6,

  riderPose: "quad",
  riderPosition: [-0.16, 0.38, 0],
  riderMassPosition: [-0.12, 0.65, 0],

  suspension: {
    frontTravel: 0.21,
    rearTravel: 0.24,
    frontStiffness: 28000,
    rearStiffness: 32000,
    frontDamping: 2200,
    rearDamping: 2400,
  },
});