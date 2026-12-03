import { memo } from "react";
import { DoubleSide } from "three";
export default memo(function Mudguard({ position, radius, width, color, arc = Math.PI * 0.7, angle = Math.PI / 2, clearance = 0.055 }) {
  return <group position={position} rotation={[0, 0, angle - arc / 2]}>
    <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
      <meshStandardMaterial color={color ?? "#777777"} side={DoubleSide} roughness={0.45} metalness={0.25} />
      <cylinderGeometry args={[radius + clearance + 0.015, radius + clearance + 0.015, width, 24, 1, true, Math.PI / 2, arc]} />
    </mesh>
  </group>;
});
