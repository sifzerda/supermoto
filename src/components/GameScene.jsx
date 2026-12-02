// src/components/GameScene.jsx
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useBeforePhysicsStep } from "@react-three/rapier";

import Bike from "../bike/Bike";
import Arena from "../environment/Arena";
import Course from "../courses/Course";
import SideCamera from "../camera/SideCamera";
import course01 from "../courses/course01";

import { controls } from "../controls/controls";
import useGameStore, { GAME_STATUS } from "../store/useGameStore";

const PHYSICS_STEP = 1 / 60;

const TEMP_MOVEMENT = {
  acceleration: 8,
  braking: 10,
  leanStrength: 5,
  maxSpeed: 7,
};

function TemporaryBikeController({ bikeRef }) {
  useBeforePhysicsStep(() => {
    const bike = bikeRef.current;
    const { status } = useGameStore.getState();

    if (!bike || status !== GAME_STATUS.PLAYING) return;

    const velocity = bike.linvel();
    const mass = bike.mass();

    const acceleration = TEMP_MOVEMENT.acceleration;
    const braking = TEMP_MOVEMENT.braking;
    const leanStrength = TEMP_MOVEMENT.leanStrength;

    if (controls.accelerate && velocity.x < TEMP_MOVEMENT.maxSpeed) {
      bike.applyImpulse({
        x: acceleration * mass * PHYSICS_STEP,
        y: 0,
        z: 0,
      }, true);
    }

    if (controls.brake && velocity.x > -2) {
      bike.applyImpulse({
        x: -braking * mass * PHYSICS_STEP,
        y: 0,
        z: 0,
      }, true);
    }

    if (controls.leanBack) {
      bike.applyTorqueImpulse({
        x: 0,
        y: 0,
        z: leanStrength * PHYSICS_STEP,
      }, true);
    }

    if (controls.leanForward) {
      bike.applyTorqueImpulse({
        x: 0,
        y: 0,
        z: -leanStrength * PHYSICS_STEP,
      }, true);
    }

    if (controls.rearBrake) {
      bike.setLinvel({
        x: velocity.x * 0.85,
        y: velocity.y,
        z: 0,
      }, true);
    }
  });

  return null;
}

function GameTimer() {
  const elapsed = useRef(0);

  useFrame((_, delta) => {
    const state = useGameStore.getState();

    if (state.status !== GAME_STATUS.PLAYING) return;

    elapsed.current += delta;

    const seconds = Math.floor(elapsed.current * 10) / 10;

    if (seconds !== state.elapsedTime) {
      state.setElapsedTime(seconds);
    }
  });

  return null;
}

export default function GameScene() {
  const bikeRef = useRef(null);

  return (
    <>
      <color attach="background" args={["#10131d"]} />

      <fog attach="fog" args={["#10131d", 28, 65]} />

      <Arena />
      <Course course={course01} />

      <Bike ref={bikeRef} position={course01.start} />

      <TemporaryBikeController bikeRef={bikeRef} />
      <SideCamera bikeRef={bikeRef} />
      <GameTimer />
    </>
  );
}