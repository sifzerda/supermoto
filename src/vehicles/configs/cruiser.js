// src/vehicles/configs/cruiser.js
import { createVehicleConfig } from "./baseConfig";

export default createVehicleConfig({
  id: "cruiser",
  name: "Cruiser / Chopper",
  description: "Extended forks, low centre of gravity and heavy construction",
  difficulty: "Expert",

  bodyType: "cruiser",
  color: "#42464d",

  bikeMass: 260,
  wheelbase: 1.85,

  frontWheelMass: 10,
  rearWheelMass: 18,

  frontWheelRadius: 0.35,
  rearWheelRadius: 0.32,
  frontWheelWidth: 0.10,
  rearWheelWidth: 0.24,

  chassisSize: [1.35, 0.42, 0.43],
  axleY: -0.20,

  wheelFriction: 1.1,
  chassisAngularDamping: 1.6,

  driveTorque: 420,
  brakeTorque: 500,
  rearBrakeTorque: 550,

  leanTorque: 180,
  maxLeanSpeed: 2.2,
  maxSpeed: 70 / 3.6,

  riderPose: "relaxed",
  riderPosition: [-0.35, 0.1, 0],
  riderMassPosition: [-0.25, 0.40, 0],

  suspension: {
    frontTravel: 0.13,
    rearTravel: 0.08,
    frontStiffness: 34000,
    rearStiffness: 38000,
    frontDamping: 2600,
    rearDamping: 3000,
  },
});