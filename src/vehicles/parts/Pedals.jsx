import { memo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import PartBox from "./PartBox";
import FrameBeam from "./FrameBeam";
import { MATERIALS } from "./materials";
export default memo(function Pedals({ position, crankLength = 0.17, drivetrainRef }) {
  const crankRef = useRef(null), leftRef = useRef(null), rightRef = useRef(null);
  useFrame(() => {
    const angle = drivetrainRef?.current?.crankAngle ?? 0;
    if (crankRef.current) crankRef.current.rotation.z = angle;
    if (leftRef.current) leftRef.current.rotation.z = -angle;
    if (rightRef.current) rightRef.current.rotation.z = -angle;
  });
  return <group position={position}><group ref={crankRef}>
    <mesh position={[0, 0, 0.09]} rotation={[Math.PI / 2, 0, 0]} material={MATERIALS.steel}><cylinderGeometry args={[0.105, 0.105, 0.025, 24]} /></mesh>
    {Array.from({ length: 24 }, (_, i) => { const angle = i * Math.PI * 2 / 24; return <PartBox key={i} position={[Math.cos(angle) * 0.11, Math.sin(angle) * 0.11, 0.09]} rotation={[0, 0, angle]} size={[0.018, 0.012, 0.025]} material={MATERIALS.steel} />; })}
    <FrameBeam start={[0, 0, -0.12]} end={[0, -crankLength, -0.12]} thickness={0.015} />
    <FrameBeam start={[0, 0, 0.12]} end={[0, crankLength, 0.12]} thickness={0.015} />
    <group ref={leftRef} position={[0, -crankLength, -0.16]}><PartBox size={[0.11, 0.025, 0.10]} material={MATERIALS.plastic} /></group>
    <group ref={rightRef} position={[0, crankLength, 0.16]}><PartBox size={[0.11, 0.025, 0.10]} material={MATERIALS.plastic} /></group>
  </group></group>;
});
