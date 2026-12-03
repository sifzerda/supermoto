import { memo } from "react";
import { MATERIALS, getPaintMaterial } from "./materials";
export default memo(function PartBox({ position = [0, 0, 0], rotation = [0, 0, 0], size = [1, 1, 1], material = MATERIALS.steel, color, castShadow = true }) {
  return <mesh position={position} rotation={rotation} material={color ? getPaintMaterial(color) : material} castShadow={castShadow} receiveShadow><boxGeometry args={size} /></mesh>;
});
