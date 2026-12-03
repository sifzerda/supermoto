// src/vehicles/configs/mountainBike.js
import { createVehicleConfig } from "./baseConfig";

export default createVehicleConfig({
  id: "mountainBike",
  name: "Mountain Bike",
  description: "Pedal-powered, lightweight and highly manoeuvrable",
  difficulty: "Advanced",

  bodyType: "bicycle",
  color: "#36a8b5",

  bikeMass: 14,
  wheelbase: 1.17,

  frontWheelMass: 2.2,
  rearWheelMass: 2.8,

  frontWheelRadius: 0.365,
  rearWheelRadius: 0.365,
  frontWheelWidth: 0.06,
  rearWheelWidth: 0.06,

  chassisSize: [0.82, 0.32, 0.11],
  axleY: -0.23,

  wheelFriction: 1.3,
  chassisAngularDamping: 0.45,

  driveType: "pedal",
  driveTorque: 90,

  brakeTorque: 100,
  rearBrakeTorque: 130,
  reverseTorque: 0,

  leanTorque: 100,
  maxLeanSpeed: 5,
  maxSpeed: 35 / 3.6,

  riderPose: "cycling",
  riderPosition: [-0.08, 0.38, 0],
  riderMassPosition: [-0.02, 0.75, 0],

  suspension: {
    frontTravel: 0.15,
    rearTravel: 0.14,
    frontStiffness: 8500,
    rearStiffness: 10000,
    frontDamping: 650,
    rearDamping: 750,
  },

  parts: {
    engine: false,
    fuelTank: false,
    exhaust: false,
    pedals: true,
    mudguards: false,
  },
});