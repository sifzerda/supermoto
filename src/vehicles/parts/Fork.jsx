import { memo } from "react";
import FrameBeam from "./FrameBeam";
import { MATERIALS } from "./materials";
export default memo(function Fork({ axle, head, width = 0.16, thickness = 0.035, inverted = false }) {
  const midpoint = [axle[0] + (head[0] - axle[0]) * 0.55, axle[1] + (head[1] - axle[1]) * 0.55];
  return <group>
    {[-width / 2, width / 2].map(z => <group key={z}>
      <FrameBeam start={axle} end={midpoint} thickness={inverted ? thickness * 0.72 : thickness} material={MATERIALS.chrome} z={z} />
      <FrameBeam start={midpoint} end={head} thickness={inverted ? thickness : thickness * 0.72} material={MATERIALS.steel} z={z} />
    </group>)}
    <FrameBeam start={[head[0], head[1], -width / 2]} end={[head[0], head[1], width / 2]} />
  </group>;
});
