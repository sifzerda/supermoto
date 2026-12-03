// src/vehicles/traction/tractionConfigs.js

export const TRACTION_CONFIG = {
  startAngle: 10,
  fullGripAngle: 60,
  gripResponse: 16,
  releaseResponse: 12,
  flatMultiplier: 0.30,
  climbingMultiplier: 0.90,
};

export function getTractionMultiplier(angle, base, climbing, config = TRACTION_CONFIG) {
  const t = Math.max(0, Math.min(1, (angle - config.startAngle) / (config.fullGripAngle - config.startAngle)));
  return base + (Math.max(base, climbing) - base) * t;
}
