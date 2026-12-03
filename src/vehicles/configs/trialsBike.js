// src/vehicles/configs/trialsBike.js
import { createVehicleConfig } from "./baseConfig";

export default createVehicleConfig({
  id: "trialsBike",
  name: "Trials Bike",
  description: "Lightweight and agile for technical obstacles",
  difficulty: "Beginner",

  bodyType: "trials",
  color: "#a1c43a",

  bikeMass: 70,
  wheelbase: 1.32,

  driveTorque: 200,
  leanTorque: 140,

  wheelFriction: 1.65,
  maxSpeed: 30 / 3.6,

  riderPose: "standing",

  parts: {
    seat: false,
  },
});