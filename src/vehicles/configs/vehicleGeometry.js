// src/vehicles/configs/vehicleGeometry.js
export function getVehicleGroundClearance(config) {
  const wheelBottom = config.axleY - Math.max(config.frontWheelRadius, config.rearWheelRadius);
  const chassisBottom = (config.chassisOffset?.[1] ?? 0) - config.chassisSize[1] / 2 - 0.05;

  return chassisBottom - wheelBottom;
}

export function getVehicleSpawnHeight(config, groundY = 0) {
  const radius = Math.max(config.frontWheelRadius, config.rearWheelRadius);

  return groundY + Math.max(radius - config.axleY, config.chassisSize[1] / 2 + 0.05, config.chassisSize[1] / 2 - (config.chassisOffset?.[1] ?? 0)) + 0.06;
}

export function getVehicleSpawnPosition(position, config, groundY = 0) {
  return [
    position[0],
    getVehicleSpawnHeight(config, groundY),
    position[2],
  ];
}