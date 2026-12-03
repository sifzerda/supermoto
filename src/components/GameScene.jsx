// src/components/GameScene.jsx
import { useMemo, useRef, lazy, Suspense } from "react";
import { useFrame } from "@react-three/fiber";

import Bike from "../bike/Bike";
import Arena from "../environment/Arena";
import Course from "../courses/Course";
import SideCamera from "../camera/SideCamera";

import { getCourse } from "../courses";
import { getVehicleConfig } from "../vehicles/configs";
import { getVehicleSpawnPosition } from "../vehicles/configs/vehicleGeometry";

import useGameStore, { GAME_STATUS, GAME_MODE } from "../store/useGameStore";
import useLabStore from "../store/useLabStore";

import LabCourse from "../lab/LabCourse";

const LabDiagnostics = import.meta.env.DEV
  ? lazy(() => import("../lab/LabDiagnostics"))
  : null;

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

function PlayerBike({ bikeRef, position, config, isLab }) {
  const frictionMultiplier = useLabStore((s) => isLab ? s.frictionMultiplier : 1);

  return (
    <Bike
      ref={bikeRef}
      position={position}
      config={config}
      isLab={isLab}
      frictionMultiplier={frictionMultiplier}
    />
  );
}

export default function GameScene() {
  const bikeRef = useRef(null);

  const mode = useGameStore((s) => s.mode);
  const selectedBikeId = useGameStore((s) => s.selectedBikeId);
  const currentCourse = useGameStore((s) => s.currentCourse);

  const isLab = import.meta.env.DEV && mode === GAME_MODE.LAB;
  const course = isLab ? LabCourse : getCourse(currentCourse);

  const config = getVehicleConfig(selectedBikeId);

  const spawnPosition = useMemo(() => getVehicleSpawnPosition(course.start, config, course.startGroundY ?? 0), [course, config]);

  return (
    <>
      <color attach="background" args={["#10131d"]} />
      <fog attach="fog" args={["#10131d", 28, 65]} />

      <Arena />

      <Course course={course} />

      <PlayerBike
        bikeRef={bikeRef}
        position={spawnPosition}
        config={config}
        isLab={isLab}
      />

      <SideCamera bikeRef={bikeRef} />

      {isLab ? (
        LabDiagnostics && (
          <Suspense fallback={null}>
            <LabDiagnostics bikeRef={bikeRef} />
          </Suspense>
        )
      ) : (
        <GameTimer />
      )}
    </>
  );
}