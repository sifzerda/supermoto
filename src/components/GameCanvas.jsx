// src/components/GameCanvas.jsx
import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Physics } from "@react-three/rapier";
import GameScene from "./GameScene";
import { getCourse } from "../courses";
import { PHYSICS_STEP, GRAVITY } from "../vehicles/configs/physics.js";
import useGameStore, { GAME_STATUS, GAME_MODE } from "../store/useGameStore";

export default function GameCanvas() {
  const debug = useGameStore((s) => s.debug);
  const status = useGameStore((s) => s.status);
  const mode = useGameStore((s) => s.mode);
  const restartId = useGameStore((s) => s.restartId);
  const currentCourse = useGameStore((s) => s.currentCourse);
  const course = getCourse(currentCourse);
  const startX = mode === GAME_MODE.LAB ? -20 : course.start[0];

  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      camera={{ position: [startX + 2.5, 5.6, 13], fov: 42, near: 0.1, far: 150 }}
      onCreated={({ camera }) => camera.lookAt(startX + 2.5, 1.8, 0)}
      gl={{ antialias: true, powerPreference: "high-performance" }}
    >
      <Suspense fallback={null}>
        <Physics
          key={restartId}
          gravity={GRAVITY}
          timeStep={PHYSICS_STEP}
          debug={import.meta.env.DEV && debug}
          paused={status === GAME_STATUS.PAUSED}
          interpolate
        >
          <GameScene />
        </Physics>
      </Suspense>
    </Canvas>
  );
}