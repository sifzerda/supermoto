import { memo } from "react";
import FrameBeam from "./FrameBeam";
import { MATERIALS } from "./materials";
export default memo(function Handlebar({ position, width = 0.65, rise = 0.06, sweep = -0.05 }) {
  return <group position={position}>{[-1, 1].map(side => <group key={side}>
    <FrameBeam start={[0, 0, 0]} end={[0, 0, side * width * 0.25]} thickness={0.018} material={MATERIALS.chrome} />
    <FrameBeam start={[0, 0, side * width * 0.25]} end={[sweep, rise, side * width * 0.36]} thickness={0.018} material={MATERIALS.chrome} />
    <FrameBeam start={[sweep, rise, side * width * 0.36]} end={[sweep, rise, side * width * 0.5]} thickness={0.024} material={MATERIALS.rubber} />
  </group>)}</group>;
});
