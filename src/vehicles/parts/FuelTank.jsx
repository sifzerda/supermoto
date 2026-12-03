import { memo } from "react";
import BodyPanel from "./BodyPanel";
import { MATERIALS } from "./materials";
const PROFILES = {
  trials: [[-.23,-.04],[-.17,.055],[.16,.07],[.24,.015],[.13,-.07],[-.19,-.07]],
  dirt: [[-.25,-.07],[-.13,.13],[.13,.12],[.25,.02],[.16,-.11],[-.18,-.11]],
  sports: [[-.27,-.08],[-.17,.13],[.12,.17],[.29,.07],[.22,-.12],[-.19,-.12]],
  cruiser: [[-.28,-.04],[-.14,.09],[.07,.15],[.23,.11],[.29,.015],[.17,-.10],[-.13,-.08]],
  street: [[-.28,-.10],[-.15,.08],[.08,.16],[.28,.06],[.19,-.12]],
};
export default memo(function FuelTank({ type = "trials", position, width = 0.25, color }) {
  return <group position={position}>
    <BodyPanel points={PROFILES[type] ?? PROFILES.trials} depth={width} color={color} />
    <mesh position={[0.02, type === "trials" ? 0.09 : 0.16, 0]} material={MATERIALS.chrome}><cylinderGeometry args={[0.035, 0.035, 0.015, 12]} /></mesh>
  </group>;
});
