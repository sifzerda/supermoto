// src/vehicles/drivetrain/engineDrivetrain.js
import { clamp, damp, sampleCurve, RAD_TO_RPM } from "./drivetrainUtils";

export function createEngineState(config) {
  return {
    rpm: config.idleRPM,
    throttle: 0,
    clutch: 0,

    gear: 0,
    shiftTimer: 0,
    shiftCooldown: 0,

    torque: 0,
  };
}

function updateTransmission(state, config, wheelRPM, dt) {
  state.shiftTimer = Math.max(0, state.shiftTimer - dt);
  state.shiftCooldown = Math.max(0, state.shiftCooldown - dt);

  if (state.shiftTimer > 0 || state.shiftCooldown > 0) return;

  const previousGear = state.gear;
  const currentRatio = config.gearRatios[state.gear] * config.finalDrive;
  const coupledRPM = wheelRPM * currentRatio;

  if (state.rpm >= config.shiftUpRPM &&
      coupledRPM >= config.shiftUpRPM * 0.85 &&
      state.throttle > 0.4 &&
      state.gear < config.gearRatios.length - 1) {
    state.gear++;
  } else if (coupledRPM <= config.shiftDownRPM &&
             state.gear > 0) {
    state.gear--;
  }

  if (state.gear !== previousGear) {
    state.shiftTimer = config.shiftDuration;
    state.shiftCooldown = config.shiftCooldown + config.shiftDuration;
  }
}

export function updateEngine(state, config, vehicle, input, dt) {
  const throttleTarget = input.accelerate && !input.brake ? 1 : 0;

  state.throttle = damp(
    state.throttle,
    throttleTarget,
    throttleTarget > state.throttle ? config.throttleRise : config.throttleFall,
    dt
  );

  const wheelRPM = Math.abs(input.wheelAngularSpeed) * RAD_TO_RPM;

  updateTransmission(state, config, wheelRPM, dt);

  const gearRatio = config.gearRatios[state.gear];
  const totalRatio = gearRatio * config.finalDrive;

  const wheelCoupledRPM = wheelRPM * totalRatio;

  const freeRPM = config.idleRPM +
    state.throttle * (config.maxRPM - config.idleRPM);

  const shifting = state.shiftTimer > 0;

  const targetClutch = shifting ? 0 : clamp(
    (state.rpm - config.clutchEngageRPM) /
    (config.clutchFullRPM - config.clutchEngageRPM),
    0,
    1
  );

  state.clutch = damp(state.clutch, targetClutch, config.clutchResponse, dt);

  const coupledTarget = Math.max(
    config.idleRPM,
    wheelCoupledRPM,
    config.clutchEngageRPM + state.throttle * 600
  );

  const targetRPM = freeRPM * (1 - state.clutch) +
    coupledTarget * state.clutch;

  state.rpm = damp(
    state.rpm,
    clamp(targetRPM, config.idleRPM, config.maxRPM),
    config.engineResponse,
    dt
  );

  const rpmRatio = state.rpm / config.maxRPM;
  const curveMultiplier = sampleCurve(config.torqueCurve, rpmRatio);

  const gearMultiplier = gearRatio / config.gearRatios[0];

  const speedRatio = Math.abs(input.speed) / vehicle.maxSpeed;
  const speedLimiter = clamp((1 - speedRatio) * 4, 0, 1);

  const rpmLimiter = clamp((1 - rpmRatio) * 12, 0, 1);

  const launchAssist = state.throttle * 0.15;

  const engagement = shifting
    ? state.clutch * 0.25
    : Math.max(state.clutch, launchAssist);

  state.torque = vehicle.driveTorque *
    curveMultiplier *
    state.throttle *
    gearMultiplier *
    engagement *
    config.efficiency *
    speedLimiter *
    rpmLimiter;

  return state.torque;
}