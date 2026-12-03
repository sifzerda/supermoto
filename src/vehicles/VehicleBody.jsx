// VehicleBody.jsx
import { memo } from "react";
import DirtBikeBody from "./bodies/DirtBikeBody";
import TrialsBikeBody from "./bodies/TrialsBikeBody";
import QuadATVBody from "./bodies/QuadATVBody";
import MountainBikeBody from "./bodies/MountainBikeBody";
import SportsBikeBody from "./bodies/SportsBikeBody";
import CruiserBody from "./bodies/CruiserBody";
import StreetFighterBody from "./bodies/StreetFighterBody";

const VEHICLE_BODIES = {
  dirt: DirtBikeBody,
  trials: TrialsBikeBody,
  quad: QuadATVBody,
  bicycle: MountainBikeBody,
  sports: SportsBikeBody,
  cruiser: CruiserBody,
  street: StreetFighterBody,
};

export default memo(function VehicleBody({ config, drivetrainRef }) {
  const Body = VEHICLE_BODIES[config.bodyType] ?? TrialsBikeBody;
  return <Body config={config} drivetrainRef={drivetrainRef} />;
});
