import { useRef } from "react";
import { useBeforePhysicsStep } from "@react-three/rapier";

import { controls } from "../../controls/controls";
import { PHYSICS_STEP } from "../configs/physics";
import { getJumpConfig } from "../configs/jumpConfigs";

import useGameStore, { GAME_STATUS } from "../../store/useGameStore";
import useLabStore from "../../store/useLabStore";

import isWheelGrounded from "./isWheelGrounded";

export default function useBikeJump({
  chassisRef,
  frontWheelRef,
  rearWheelRef,
  config,
  isLab,
}) {
  const jumpConfig = getJumpConfig(config.id);

  const wasPressed = useRef(false);
  const cooldown = useRef(0);

  useBeforePhysicsStep((world) => {
    const pressed = controls.jump;
    const justPressed = pressed && !wasPressed.current;

    wasPressed.current = pressed;

    if (useGameStore.getState().status !== GAME_STATUS.PLAYING) return;

    cooldown.current = Math.max(0, cooldown.current - PHYSICS_STEP);

    if (!justPressed || cooldown.current > 0) return;

    const chassis = chassisRef.current;
    const frontWheel = frontWheelRef.current;
    const rearWheel = rearWheelRef.current;

    if (!chassis || !frontWheel || !rearWheel) return;

    /* -------------------- GROUND CONTACT -------------------- */

    const grounded = isWheelGrounded(world, frontWheel) ||
      isWheelGrounded(world, rearWheel);

    if (!grounded) return;

    /* -------------------- JUMP STRENGTH -------------------- */

    const multiplier = isLab ? useLabStore.getState().jumpMultiplier : 1;

    const height = jumpConfig.height * multiplier;

    if (!Number.isFinite(height) || height <= 0) return;

    const jumpVelocity = Math.sqrt(2 * 9.81 * height);

    /* -------------------- APPLY IMPULSE -------------------- */

    const currentVelocity = chassis.linvel().y;
    const velocityChange = Math.max(0, jumpVelocity - currentVelocity);

    if (velocityChange === 0) return;

    for (const body of [chassis, frontWheel, rearWheel]) {
      body.applyImpulse({
        x: 0,
        y: body.mass() * velocityChange,
        z: 0,
      }, true);
    }

    cooldown.current = jumpConfig.cooldown;
  });
}