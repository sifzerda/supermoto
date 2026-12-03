import { memo } from "react";
import FrameBeam from "./FrameBeam";
export default memo(function Swingarm({ axle, pivot, width = 0.22, thickness = 0.035 }) {
  return <group>
    {[-width / 2, width / 2].map(z => <FrameBeam key={z} start={axle} end={pivot} thickness={thickness} z={z} />)}
    <FrameBeam start={[pivot[0], pivot[1], -width / 2]} end={[pivot[0], pivot[1], width / 2]} thickness={thickness} />
  </group>;
});
