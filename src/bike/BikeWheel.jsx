// src/bike/BikeWheel.jsx
import { memo } from "react";

const SPOKE_COUNT = 12;

const SPOKE_ANGLES = Array.from(
  { length: SPOKE_COUNT },
  (_, index) => index * Math.PI * 2 / SPOKE_COUNT
);

function BikeWheel({ radius, width }) {
  const rimRadius = radius * 0.75;
  const tyreThickness = radius * 0.15;

  return (
    <group>
      {/* Tyre */}
      <mesh castShadow receiveShadow>
        <torusGeometry args={[radius - tyreThickness, tyreThickness, 8, 24]} />
        <meshStandardMaterial color="#1b1b1b" roughness={1} />
      </mesh>

      {/* Rim */}
      <mesh>
        <torusGeometry args={[rimRadius, 0.018, 6, 24]} />
        <meshStandardMaterial color="#bcc2c7" metalness={0.65} roughness={0.35} />
      </mesh>

      {/* Hub */}
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.06, 0.06, width + 0.025, 12]} />
        <meshStandardMaterial color="#747a80" metalness={0.7} />
      </mesh>

      {/* Spokes */}
      {SPOKE_ANGLES.map((angle, index) => (
        <mesh
          key={index}
          position={[Math.cos(angle) * rimRadius / 2, Math.sin(angle) * rimRadius / 2, 0]}
          rotation={[0, 0, angle - Math.PI / 2]}
        >
          <cylinderGeometry args={[0.005, 0.005, rimRadius, 4]} />
          <meshStandardMaterial color="#a7acb1" metalness={0.6} />
        </mesh>
      ))}

      {/* Brake disc */}
      <mesh position={[0, 0, width / 2]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[radius * 0.38, radius * 0.38, 0.012, 16]} />
        <meshStandardMaterial color="#777d83" metalness={0.8} />
      </mesh>
    </group>
  );
}

export default memo(BikeWheel);