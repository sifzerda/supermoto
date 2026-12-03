// src/vehicles/configs/index.js
import dirtBike from "./dirtBike";
import trialsBike from "./trialsBike";
import quadATV from "./quadATV";
import mountainBike from "./mountainBike";
import sportsBike from "./sportsBike";
import cruiser from "./cruiser";
import streetFighter from "./streetFighter";

export const VEHICLE_CONFIGS = {
  dirtBike,
  trialsBike,
  quadATV,
  mountainBike,
  sportsBike,
  cruiser,
  streetFighter,
};

export const DEFAULT_VEHICLE_ID = "trialsBike";

export function getVehicleConfig(id) {
  return VEHICLE_CONFIGS[id] ?? VEHICLE_CONFIGS[DEFAULT_VEHICLE_ID];
}

export function getChassisMass(config) {
  return config.bikeMass - config.frontWheelMass - config.rearWheelMass;
}

export function getTotalMass(config) {
  return config.bikeMass + config.riderMass;
}