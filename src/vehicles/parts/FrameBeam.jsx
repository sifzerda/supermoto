import { memo, useMemo } from "react";
import { Vector3, Quaternion } from "three";
import { MATERIALS, getPaintMaterial } from "./materials";
const UP = new Vector3(0, 1, 0);
export default memo(function FrameBeam({ start, end, thickness = 0.035, material = MATERIALS.steel, color, segments = 8, z = 0 }) {
  const { position, quaternion, length } = useMemo(() => {
    const a = new Vector3(start[0], start[1], start[2] ?? z), b = new Vector3(end[0], end[1], end[2] ?? z);
    const direction = b.clone().sub(a), length = direction.length();
    return { position: a.clone().add(b).multiplyScalar(0.5), quaternion: length ? new Quaternion().setFromUnitVectors(UP, direction.normalize()) : new Quaternion(), length };
  }, [start, end, z]);
  if (!length) return null;
  return <mesh position={position} quaternion={quaternion} material={color ? getPaintMaterial(color) : material} castShadow><cylinderGeometry args={[thickness, thickness, length, segments]} /></mesh>;
});
