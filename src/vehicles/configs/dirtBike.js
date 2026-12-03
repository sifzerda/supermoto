// src/vehicles/configs/dirtBike.js
import { createVehicleConfig } from "./baseConfig";

export default createVehicleConfig({
  id: "dirtBike",
  name: "Dirt Bike",
  description: "Long suspension travel and excellent off-road performance",
  difficulty: "Intermediate",

  bodyType: "dirt",
  color: "#e87528",

  bikeMass: 105,
  wheelbase: 1.48,

  frontWheelMass: 7,
  rearWheelMass: 8,

  frontWheelRadius: 0.37,
  rearWheelRadius: 0.34,
  frontWheelWidth: 0.10,
  rearWheelWidth: 0.13,

  chassisSize: [1.02, 0.42, 0.29],
  axleY: -0.43,

  wheelFriction: 1.4,

  driveTorque: 320,
  brakeTorque: 340,
  rearBrakeTorque: 400,

  leanTorque: 190,
  maxSpeed: 65 / 3.6,

  riderPose: "motocross",
  riderPosition: [-0.10, 0.35, 0],
  riderMassPosition: [-0.05, 0.75, 0],

  suspension: {
    frontTravel: 0.30,
    rearTravel: 0.29,
    frontStiffness: 18000,
    rearStiffness: 20000,
    frontDamping: 1500,
    rearDamping: 1700,
  },
});