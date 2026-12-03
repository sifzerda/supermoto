import { memo } from "react";
import PartBox from "./PartBox";
import { MATERIALS } from "./materials";
export default memo(function Headlight({ position, radius = 0.09, type = "round" }) {
  return <group position={position}>{type === "round" ? <>
    <mesh rotation={[0, 0, Math.PI / 2]} material={MATERIALS.chrome}><cylinderGeometry args={[radius, radius, 0.09, 12]} /></mesh>
    <mesh position={[0.05, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={MATERIALS.headlight}><cylinderGeometry args={[radius * 0.82, radius * 0.82, 0.015, 12]} /></mesh>
  </> : <>
    <PartBox size={[0.08, radius * 1.4, radius * 2.4]} material={MATERIALS.plastic} />
    <PartBox position={[0.045, 0, 0]} size={[0.015, radius, radius * 2]} material={MATERIALS.headlight} />
  </>}</group>;
});
