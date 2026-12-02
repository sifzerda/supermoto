// src/components/GameCanvas.jsx
import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Physics } from "@react-three/rapier";

import GameScene from "./GameScene";
import useGameStore, { GAME_STATUS } from "../store/useGameStore";

export default function GameCanvas() {
  const debug = useGameStore((state) => state.debug);
  const status = useGameStore((state) => state.status);
  const restartId = useGameStore((state) => state.restartId);

  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      camera={{
        position: [-12.5, 5.6, 13],
        fov: 42,
        near: 0.1,
        far: 150,
      }}
      gl={{
        antialias: true,
        powerPreference: "high-performance",
      }}
    >
      <Suspense fallback={null}>
        <Physics
          key={restartId}
          gravity={[0, -9.81, 0]}
          timeStep={1 / 60}
          debug={debug}
          paused={status === GAME_STATUS.PAUSED}
        >
          <GameScene />
        </Physics>
      </Suspense>
    </Canvas>
  );
}