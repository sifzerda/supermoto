// src/vehicles/configs/physics.js
export const PHYSICS_STEP = 1 / 120;
export const GRAVITY = [0, -9.81, 0];

export const PLANAR_TRANSLATIONS = [true, true, false];
export const PLANAR_ROTATIONS = [false, false, true];

export const COLLISION_GROUP = {
  WORLD: 0,
  CHASSIS: 1,
  WHEEL: 2,
  RIDER: 3,
};