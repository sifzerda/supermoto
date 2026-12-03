import { memo } from "react";
import FrameBeam from "./FrameBeam";
import { MATERIALS } from "./materials";
export default memo(function Exhaust({ points, thickness = 0.025, mufflerThickness = 0.06, chrome = false }) {
  return <group>{points.slice(1).map((point, i) => <FrameBeam key={i} start={points[i]} end={point} thickness={i === points.length - 2 ? mufflerThickness : thickness} material={chrome ? MATERIALS.chrome : MATERIALS.steel} />)}</group>;
});
