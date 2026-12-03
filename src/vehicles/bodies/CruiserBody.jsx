import { FrameBeam, Engine, FuelTank, Fork, Swingarm, Mudguard, Handlebar, Seat, Exhaust, Headlight, PartBox, MATERIALS } from "../parts";

export default function CruiserBody({ config }) {
  const { color, wheelbase, axleY, frontWheelRadius, rearWheelRadius } = config;
  const secondary = config.secondaryColor ?? color;
  const half = wheelbase / 2, rear = [-half, axleY], front = [half, axleY];
  const head = [0.30,0.23], bottom = [-0.10,-0.22], tail = [-0.65,0.04];
  return <group>
    {[-0.13,0.13].map(z => <group key={z}>
      <FrameBeam start={tail} end={head} color={color} thickness={0.045} z={z} />
      <FrameBeam start={head} end={bottom} color={color} thickness={0.045} z={z} />
      <FrameBeam start={bottom} end={tail} color={color} thickness={0.045} z={z} />
    </group>)}
    <Fork axle={front} head={head} width={0.22} thickness={0.045} />
    <Swingarm axle={rear} pivot={bottom} width={0.32} thickness={0.045} />
    <Engine type="vtwin" position={[-0.03,-0.12,0]} scale={1.25} />
    <FuelTank type="cruiser" position={[0.12,0.27,0]} width={0.37} color={color} />
    <Seat position={[-0.49,0.18,0]} size={[0.48,0.12,0.34]} />
    <FrameBeam start={head} end={[0.20,0.76]} thickness={0.028} material={MATERIALS.chrome} />
    <Handlebar position={[0.20,0.76,0]} width={0.83} rise={0.13} sweep={-0.10} />
    <Headlight position={[0.43,0.36,0]} radius={0.11} />
    <Mudguard position={[half,axleY,0]} radius={frontWheelRadius} width={0.09} color={secondary} arc={Math.PI*0.55} />
    <Mudguard position={[-half,axleY,0]} radius={rearWheelRadius} width={0.22} color={secondary} arc={Math.PI*0.95} />
    {[-0.055,0.055].map(o => <Exhaust key={o} points={[[0.14,0.07+o,0.23],[0.10,-0.19+o,0.26],[-0.35,-0.19+o,0.26],[-0.91,-0.19+o,0.26]]} thickness={0.026} mufflerThickness={0.045} chrome />)}
    <PartBox position={[0.40,-0.15,0]} size={[0.15,0.045,0.58]} material={MATERIALS.chrome} />
    <FrameBeam start={[-0.69,0.15]} end={[-0.74,0.44]} material={MATERIALS.chrome} thickness={0.022} />
    <PartBox position={[-0.74,0.42,0]} size={[0.08,0.14,0.24]} material={MATERIALS.seat} />
  </group>;
}
