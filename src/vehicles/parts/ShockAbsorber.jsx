import { memo, useMemo } from "react";
import { Vector3, Quaternion, CatmullRomCurve3 } from "three";
import FrameBeam from "./FrameBeam";
import { MATERIALS, getPaintMaterial } from "./materials";
export default memo(function ShockAbsorber({ start, end, radius = 0.045, color = "#d6b23e", turns = 7 }) {
  const { position, quaternion, length, spring } = useMemo(() => {
    const a = new Vector3(...start), b = new Vector3(...end), direction = b.clone().sub(a), length = direction.length();
    const points = Array.from({ length: turns * 12 + 1 }, (_, i) => {
      const t = i / (turns * 12), angle = t * turns * Math.PI * 2;
      return new Vector3(Math.cos(angle) * radius, (t - 0.5) * length * 0.8, Math.sin(angle) * radius);
    });
    return { position: a.clone().add(b).multiplyScalar(0.5), quaternion: length ? new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), direction.normalize()) : new Quaternion(), length, spring: new CatmullRomCurve3(points) };
  }, [start, end, radius, turns]);
  if (!length) return null;
  return <group position={position} quaternion={quaternion}>
    <FrameBeam start={[0, -length / 2, 0]} end={[0, length / 2, 0]} thickness={radius * 0.4} material={MATERIALS.chrome} />
    <mesh material={getPaintMaterial(color)} castShadow><tubeGeometry args={[spring, turns * 12, radius * 0.15, 5, false]} /></mesh>
  </group>;
});
