import { memo } from "react";
import PartBox from "./PartBox";
import { MATERIALS } from "./materials";
function CylinderBlock({ position, rotation = 0, size }) {
  return <group position={position} rotation={[0, 0, rotation]}>
    <PartBox size={size} material={MATERIALS.engine} />
    {Array.from({ length: 6 }, (_, i) => <PartBox key={i} position={[0, -size[1] / 2 + (i + 0.5) * size[1] / 6, 0]} size={[size[0] + 0.025, 0.015, size[2] + 0.035]} material={MATERIALS.steel} />)}
    <PartBox position={[0, size[1] / 2, 0]} size={[size[0], 0.04, size[2]]} material={MATERIALS.chrome} />
  </group>;
}
export default memo(function Engine({ type = "single", position = [0, -0.08, 0], scale = 1 }) {
  return <group position={position} scale={scale}>
    <PartBox size={[0.34, 0.22, 0.28]} material={MATERIALS.engine} />
    <mesh position={[0, 0, 0.15]} rotation={[Math.PI / 2, 0, 0]} material={MATERIALS.steel}><cylinderGeometry args={[0.105, 0.105, 0.035, 12]} /></mesh>
    {type === "single" && <CylinderBlock position={[0.035, 0.16, 0]} rotation={-0.15} size={[0.17, 0.24, 0.22]} />}
    {type === "vtwin" && [-1, 1].map(side => <CylinderBlock key={side} position={[side * 0.095, 0.18, 0]} rotation={-side * 0.4} size={[0.15, 0.28, 0.26]} />)}
    {type === "inline" && [-1, 1].map(side => <CylinderBlock key={side} position={[0, 0.17, side * 0.085]} rotation={-0.15} size={[0.26, 0.24, 0.16]} />)}
  </group>;
});
