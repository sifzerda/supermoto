// src/vehicles/drivetrain/pedalDrivetrain.js
import { clamp, damp, sampleCurve, RAD_TO_RPM, RPM_TO_RAD } from "./drivetrainUtils";

export function createPedalState() {
  return {
    throttle: 0,
    cadence: 0,
    crankAngle: 0,

    gear: 0,
    shiftCooldown: 0,

    torque: 0,
    freewheeling: true,
  };
}

export function updatePedal(state, config, vehicle, input, dt) {
  const target = input.accelerate && !input.brake ? 1 : 0;

  state.throttle = damp(state.throttle, target, target > state.throttle ? config.throttleRise : config.throttleFall, dt);
  state.shiftCooldown = Math.max(0, state.shiftCooldown - dt);

  const wheelRPM = Math.max(0, -input.wheelAngularSpeed) * RAD_TO_RPM;

  let ratio = config.gearRatios[state.gear];
  let coupledCadence = wheelRPM / ratio;

  if (state.throttle > 0.1 && state.shiftCooldown === 0) {
    if (coupledCadence > config.preferredCadence + 20 &&
        state.gear < config.gearRatios.length - 1) {
      state.gear++;
      state.shiftCooldown = 0.4;
    } else if (coupledCadence < config.preferredCadence - 30 &&
               state.gear > 0) {
      state.gear--;
      state.shiftCooldown = 0.4;
    }
  }

  ratio = config.gearRatios[state.gear];
  coupledCadence = wheelRPM / ratio;

  const desiredCadence = state.throttle > 0.01
    ? Math.min(config.maxCadence, Math.max(25, coupledCadence))
    : 0;

  state.cadence = damp(
    state.cadence,
    desiredCadence,
    config.cadenceResponse,
    dt
  );

  state.crankAngle -= state.cadence * RPM_TO_RAD * dt;

  const cadenceRatio = state.cadence / config.maxCadence;
  const curveMultiplier = sampleCurve(config.torqueCurve, cadenceRatio);

  state.freewheeling = state.throttle < 0.01 ||
    coupledCadence > config.maxCadence;

  const pedalPulse = 0.65 + Math.abs(Math.sin(state.crankAngle)) * 0.35;

  const speedLimiter = clamp(
    (1 - Math.abs(input.speed) / vehicle.maxSpeed) * 4,
    0,
    1
  );

  state.torque = state.freewheeling
    ? 0
    : vehicle.driveTorque *
      curveMultiplier *
      state.throttle *
      pedalPulse *
      (config.gearRatios[0] / ratio) *
      config.efficiency *
      speedLimiter;

  return state.torque;
}