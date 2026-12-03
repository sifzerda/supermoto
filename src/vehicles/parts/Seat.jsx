import { memo } from "react";
import BodyPanel from "./BodyPanel";
const PROFILE = [[-.5,-.25],[-.48,.2],[-.2,.4],[.3,.3],[.5,.05],[.46,-.25]];
export default memo(function Seat({ position, size = [0.45, 0.1, 0.25] }) {
  return <group position={position} scale={size}><BodyPanel points={PROFILE} depth={1} bevel={0.04} color="#242528" /></group>;
});
