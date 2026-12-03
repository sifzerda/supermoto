// src/vehicles/balance/riderBalance.js
import { clamp, damp, applyTorque } from "../drivetrain/drivetrainUtils";

export function createBalanceState(config) {
  const [x, y, z] = config.riderMassPosition;

  return {
    lean: 0,
    targetLean: 0,

    offsetX: 0,
    offsetY: 0,

    massPosition: { x, y, z },

    centreOfMassX: 0,
    centreOfMassY: 0,
  };
}

export function updateRiderBalance({
  state,
  balance,
  config,
  chassis,
  riderCollider,
  controls,
  multiplier = 1,
  dt,
}) {
  /* -------------------- LEAN INPUT -------------------- */

  const target = Number(controls.leanForward) - Number(controls.leanBack);

  state.targetLean = target;

  const response = target === 0 ? balance.returnResponse : balance.leanResponse;

  state.lean = damp(state.lean, target, response, dt);

  if (Math.abs(state.lean) < 0.0001) {
    state.lean = 0;
  }

  /* -------------------- WEIGHT SHIFT -------------------- */

  const forward = Math.max(0, state.lean);
  const backward = Math.max(0, -state.lean);

  state.offsetX = forward * balance.forwardShift - backward * balance.backwardShift;

  state.offsetY = backward * balance.backwardLift - forward * balance.forwardDrop;

  const [baseX, baseY, baseZ] = config.riderMassPosition;

  const x = baseX + state.offsetX;
  const y = baseY + state.offsetY;

  /* -------------------- UPDATE RIDER MASS -------------------- */

  if (
    Math.abs(x - state.massPosition.x) > 0.0005 ||
    Math.abs(y - state.massPosition.y) > 0.0005
  ) {
    state.massPosition.x = x;
    state.massPosition.y = y;
    state.massPosition.z = baseZ;

    if (riderCollider) {
      riderCollider.setTranslationWrtParent(state.massPosition);
      chassis.recomputeMassPropertiesFromColliders();
      chassis.wakeUp();
    }
  }

  /* -------------------- ROTATION ASSISTANCE -------------------- */

  const angularSpeed = chassis.angvel().z;

  // Positive Z rotation raises the front wheel.
  const direction = -state.lean;

  if (Math.abs(direction) > 0.01) {
    const directionalSpeed = angularSpeed * Math.sign(direction);

    const speedFactor = clamp(
      1 - directionalSpeed / balance.maxAngularSpeed,
      0,
      1
    );

    // Estimate the gravity moment around the wheel that remains on the ground.
    // Positive torque lifts the front; negative torque lifts the rear.
    const half = config.wheelbase / 2;
    const chassisMass = chassis.mass();
    const totalMass = chassisMass + config.frontWheelMass + config.rearWheelMass;
    const comX = (chassis.localCom().x * chassisMass +
      half * (config.frontWheelMass - config.rearWheelMass)) / totalMass;
    const lever = Math.max(0.1, half + Math.sign(direction) * comX);
    const gravityMoment = totalMass * 9.81 * lever;

    // Weight-scaled arcade assistance, with vehicle-specific responsiveness.
    const liftTorque = gravityMoment * (1.05 + 0.55 * balance.torqueAssist);
    const torque = direction * liftTorque * speedFactor * multiplier;

    applyTorque(chassis, torque, dt);
  } else {
    const dampingTorque = -angularSpeed *
      config.leanTorque *
      balance.angularBraking;

    applyTorque(chassis, dampingTorque, dt);
  }

  /* -------------------- DIAGNOSTICS -------------------- */

  const centreOfMass = chassis.localCom();

  state.centreOfMassX = centreOfMass.x;
  state.centreOfMassY = centreOfMass.y;
}