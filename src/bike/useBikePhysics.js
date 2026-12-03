// src/bike/useBikePhysics.js
import { useRef } from "react";
import { useBeforePhysicsStep, useAfterPhysicsStep } from "@react-three/rapier";
import { getBalanceConfig } from "../vehicles/configs/balanceConfigs";
import { updateRiderBalance } from "../vehicles/balance/riderBalance";
import { controls } from "../controls/controls";
import { PHYSICS_STEP } from "../vehicles/configs/physics";

import useGameStore, { GAME_STATUS } from "../store/useGameStore";
import useLabStore from "../store/useLabStore";

import { getDrivetrainConfig } from "../vehicles/drivetrain/drivetrainConfigs";

import {
  createEngineState,
  updateEngine,
} from "../vehicles/drivetrain/engineDrivetrain";

import {
  createPedalState,
  updatePedal,
} from "../vehicles/drivetrain/pedalDrivetrain";

import {
  clamp,
  damp,
  applyTorque,
  brakeWheel,
} from "../vehicles/drivetrain/drivetrainUtils";

function applyDriveTorque(chassis, front, rear, torque, frontBias, dt, reactionMultiplier = 1) {
  const frontTorque = torque * frontBias;
  const rearTorque = torque * (1 - frontBias);

  applyTorque(front, -frontTorque, dt);
  applyTorque(rear, -rearTorque, dt);

  applyTorque(chassis, torque * reactionMultiplier, dt);
}

export default function useBikePhysics({
  chassisRef,
  frontWheelRef,
  rearWheelRef,
  drivetrainRef,
  rearJointRef,
  frontJointRef,
  position,
  riderColliderRef,
  balanceRef,
  config,
  isLab,
}) {
  const drivetrainConfig = getDrivetrainConfig(config.id);
  const balanceConfig = getBalanceConfig(config.id);
  const pedalPowered = config.driveType === "pedal";

  const initialized = useRef(false);
  const reported = useRef(false);
  const steps = useRef(0);
  const brakeRef = useRef(0);
  const rearBrakeRef = useRef(0);

  if (!drivetrainRef.current) {
    drivetrainRef.current = pedalPowered
      ? createPedalState()
      : createEngineState(drivetrainConfig);
  }

  useBeforePhysicsStep(() => {
    const chassis = chassisRef.current;
    const frontWheel = frontWheelRef.current;
    const rearWheel = rearWheelRef.current;

    if (!chassis || !frontWheel || !rearWheel) return;

    if (!initialized.current) {
      if (!frontJointRef.current || !rearJointRef.current) return;

      // Make the first simulation step independent of React mount order.
      const [x, y, z] = position;
      const half = config.wheelbase / 2;
      const zero = { x: 0, y: 0, z: 0 };
      const rotation = { ...zero, w: 1 };
      for (const [body, px, py] of [[chassis, x, y], [rearWheel, x - half, y + config.axleY], [frontWheel, x + half, y + config.axleY]]) {
        body.setTranslation({ x: px, y: py, z }, true);
        body.setRotation(rotation, true);
        body.setLinvel(zero, true);
        body.setAngvel(zero, true);
        body.recomputeMassPropertiesFromColliders();
      }
      rearJointRef.current.setContactsEnabled(false);
      frontJointRef.current.setContactsEnabled(false);
      initialized.current = true;
      if (import.meta.env.DEV) console.info("[Bike physics] Initialized", config.id, snapshot(chassis, frontWheel, rearWheel));
    }

    const game = useGameStore.getState();

    if (game.status !== GAME_STATUS.PLAYING) return;

    const dt = PHYSICS_STEP;
    const state = drivetrainRef.current;

    const lab = useLabStore.getState();

    const torqueMultiplier = isLab ? lab.torqueMultiplier : 1;
    const leanMultiplier = isLab ? lab.leanMultiplier : 1;
    const brakeMultiplier = isLab ? lab.brakeMultiplier : 1;
    const reactionMultiplier = isLab ? useLabStore.getState().reactionTorqueMultiplier : 1;
    const velocity = chassis.linvel();
    const angularVelocity = chassis.angvel();

    const rearAngularSpeed = rearWheel.angvel().z - angularVelocity.z;
    const frontAngularSpeed = frontWheel.angvel().z - angularVelocity.z;

    const frontBias = drivetrainConfig.frontDriveBias ?? 0;

    const wheelAngularSpeed = rearAngularSpeed * (1 - frontBias) +
      frontAngularSpeed * frontBias;

    const reversing = controls.brake &&
      !controls.accelerate &&
      !controls.rearBrake &&
      velocity.x <= 0.15 &&
      !pedalPowered;

    const input = {
      accelerate: controls.accelerate && !controls.rearBrake,
      brake: controls.brake || controls.rearBrake,
      speed: velocity.x,
      wheelAngularSpeed,
    };

    /* -------------------- DRIVETRAIN -------------------- */

    let torque = pedalPowered
      ? updatePedal(state, drivetrainConfig, config, input, dt)
      : updateEngine(state, drivetrainConfig, config, input, dt);

    torque *= torqueMultiplier;

    if (controls.brake || controls.rearBrake) {
      torque = 0;
    }

    if (reversing) {
      const reverseRatio = Math.max(
        Math.abs(Math.min(velocity.x, 0)),
        Math.max(0, rearAngularSpeed * config.rearWheelRadius)
      ) / config.maxReverseSpeed;

      torque = -config.reverseTorque *
        torqueMultiplier *
        clamp(1 - reverseRatio, 0, 1);
    }

    if (torque !== 0) {
      applyDriveTorque(
        chassis,
        frontWheel,
        rearWheel,
        torque,
        frontBias,
        dt,
        reactionMultiplier
      );
    }

    /* -------------------- PROGRESSIVE BRAKING -------------------- */

    const brakeTarget = controls.brake && !reversing ? 1 : 0;

    brakeRef.current = damp(brakeRef.current, brakeTarget, 12, dt);
    rearBrakeRef.current = damp(rearBrakeRef.current, controls.rearBrake ? 1 : 0, 16, dt);

    const braking = brakeRef.current * config.brakeTorque * brakeMultiplier;
    const rearBraking = rearBrakeRef.current * config.rearBrakeTorque * brakeMultiplier;

    const frontBrakeBias = drivetrainConfig.frontBrakeBias;

    if (braking > 0.01) {
      brakeWheel(frontWheel, chassis, braking * frontBrakeBias, dt);
    }

    const combinedRearBrake = braking * (1 - frontBrakeBias) + rearBraking;

    if (combinedRearBrake > 0.01) {
      brakeWheel(rearWheel, chassis, combinedRearBrake, dt);
    }

    /* -------------------- ENGINE BRAKING -------------------- */

    if (!pedalPowered && !controls.accelerate && !reversing && !controls.brake) {
      const dragTorque = config.driveTorque *
        drivetrainConfig.engineBraking *
        (1 - state.throttle) *
        state.clutch;

      brakeWheel(rearWheel, chassis, dragTorque * (1 - frontBias), dt);

      if (frontBias > 0) {
        brakeWheel(frontWheel, chassis, dragTorque * frontBias, dt);
      }
    }

    /* -------------------- RIDER BALANCING -------------------- */

    updateRiderBalance({
      state: balanceRef.current,
      balance: balanceConfig,
      config,
      chassis,
      riderCollider: riderColliderRef.current,
      controls,
      multiplier: leanMultiplier,
      dt,
    });
  });

  useAfterPhysicsStep(() => {
    if (!import.meta.env.DEV || !initialized.current || reported.current) return;
    const chassis = chassisRef.current, front = frontWheelRef.current, rear = rearWheelRef.current;
    if (!chassis || !front || !rear) return;
    steps.current++;
    const bodies = snapshot(chassis, front, rear);
    const invalid = bodies.some(({ position, velocity, angularVelocity, mass }) =>
      ![...Object.values(position), ...Object.values(velocity), ...Object.values(angularVelocity), mass].every(Number.isFinite) ||
      mass <= 0 || Math.hypot(velocity.x, velocity.y, velocity.z) > 80 || Math.abs(position.z) > 2);
    if (invalid) {
      reported.current = true;
      console.error("[Bike physics] Unstable body at step", steps.current, config.id, bodies);
      useGameStore.setState({ status: GAME_STATUS.PAUSED });
    } else if (steps.current === 1 || steps.current === 120) {
      console.info("[Bike physics] Step", steps.current, config.id, bodies);
    }
  });
}

function snapshot(chassis, front, rear) {
  return [["chassis", chassis], ["front", front], ["rear", rear]].map(([name, body]) => ({
    name, position: body.translation(), velocity: body.linvel(), angularVelocity: body.angvel(), mass: body.mass(), colliders: body.numColliders(),
  }));
}