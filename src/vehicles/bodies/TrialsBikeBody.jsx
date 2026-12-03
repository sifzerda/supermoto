import { FrameBeam, Engine, FuelTank, Fork, Swingarm, ShockAbsorber, Mudguard, Exhaust, Handlebar, PartBox } from "../parts";

export default function TrialsBikeBody({ config }) {
  const { color, wheelbase, axleY, frontWheelRadius, rearWheelRadius } = config;
  const secondary = config.secondaryColor ?? color;
  const half = wheelbase / 2, rear = [-half, axleY], front = [half, axleY];
  const head = [0.31,0.22], bottom = [-0.12,-0.24], tail = [-0.38,0.17];
  return <group>
    {[-0.09,0.09].map(z => <group key={z}>
      <FrameBeam start={tail} end={head} color={color} z={z} />
      <FrameBeam start={head} end={bottom} color={color} z={z} />
      <FrameBeam start={bottom} end={tail} color={color} z={z} />
    </group>)}
    <Swingarm axle={rear} pivot={bottom} width={0.22} />
    <Fork axle={front} head={head} width={0.16} />
    <ShockAbsorber start={[-0.48,axleY,0]} end={[-0.15,0.21,0]} radius={0.035} />
    <Engine type="single" position={[-0.04,-0.17,0]} scale={0.85} />
    <FuelTank type="trials" position={[0.06,0.19,0]} width={0.20} color={color} />
    <Handlebar position={[0.32,0.55,0]} width={0.65} />
    <FrameBeam start={head} end={[0.32,0.55]} />
    <Mudguard position={[half,axleY,0]} radius={frontWheelRadius} width={0.07} color={secondary} />
    <Mudguard position={[-half,axleY,0]} radius={rearWheelRadius} width={0.08} color={secondary} />
    <Exhaust points={[[0.12,0,0.15],[0.02,-0.15,0.17],[-0.38,0.08,0.17],[-0.56,0.15,0.17]]} mufflerThickness={0.035} />
    <PartBox position={[-0.14,-0.22,0]} size={[0.13,0.04,0.47]} />
    <PartBox position={[-0.04,-0.27,0]} size={[0.48,0.045,0.33]} />
  </group>;
}
