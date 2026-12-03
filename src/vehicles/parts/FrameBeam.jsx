// src/vehicles/parts/FrameBeam.jsx
import { memo } from "react";

function FrameBeam({ start, end, thickness = 0.035, color = "#969ca3", z = 0 }) {
  const dx = end[0] - start[0];
  const dy = end[1] - start[1];

  const length = Math.hypot(dx, dy);
  const angle = Math.atan2(dy, dx) - Math.PI / 2;

  return (
    <mesh position={[(start[0] + end[0]) / 2, (start[1] + end[1]) / 2, z]} rotation={[0, 0, angle]} castShadow>
      <cylinderGeometry args={[thickness, thickness, length, 8]} />
      <meshStandardMaterial color={color} metalness={0.45} roughness={0.55} />
    </mesh>
  );
}

export default memo(FrameBeam);