// src/vehicles/balance/limbSolver.js
import { clamp } from "../drivetrain/drivetrainUtils";

export function solveLimb(start, end, upperLength, lowerLength, bend = 1) {
  const dx = end[0] - start[0];
  const dy = end[1] - start[1];

  const rawDistance = Math.hypot(dx, dy);

  if (rawDistance < 0.0001) {
    return [start[0], start[1] + upperLength * bend];
  }

  const minDistance = Math.abs(upperLength - lowerLength) + 0.0001;
  const maxDistance = upperLength + lowerLength - 0.0001;

  const distance = clamp(rawDistance, minDistance, maxDistance);

  const directionX = dx / rawDistance;
  const directionY = dy / rawDistance;

  const along = (
    upperLength * upperLength -
    lowerLength * lowerLength +
    distance * distance
  ) / (2 * distance);

  const height = Math.sqrt(Math.max(0, upperLength * upperLength - along * along));

  return [
    start[0] + directionX * along - directionY * height * bend,
    start[1] + directionY * along + directionX * height * bend,
  ];
}