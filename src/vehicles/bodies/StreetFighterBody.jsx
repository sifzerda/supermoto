import { FrameBeam, BodyPanel, Engine, FuelTank, Fork, Swingarm, ShockAbsorber, Mudguard, Handlebar, Seat, Headlight, Exhaust, PartBox, MATERIALS } from "../parts";

export default function StreetFighterBody({ config }) {
  const { color, wheelbase, axleY, frontWheelRadius } = config;
  const secondary = config.secondaryColor ?? color;
  const half = wheelbase / 2, rear = [-half, axleY], front = [half, axleY];
  const head = [0.40,0.26], bottom = [-0.08,-0.24], tail = [-0.46,0.22];
  return <group>
    {[-0.12,0.12].map(z => <group key={z}>
      <FrameBeam start={tail} end={head} thickness={0.045} color={color} z={z} />
      <FrameBeam start={head} end={bottom} thickness={0.045} color={color} z={z} />
      <FrameBeam start={bottom} end={tail} thickness={0.045} color={color} z={z} />
      <FrameBeam start={[-0.15,0.25]} end={[0.16,-0.12]} thickness={0.025} color={color} z={z} />
    </group>)}
    <Engine type="inline" position={[-0.04,-0.13,0]} scale={1.15} />
    <FuelTank type="street" position={[0.06,0.34,0]} width={0.34} color={color} />
    <Fork axle={front} head={head} width={0.22} thickness={0.04} inverted />
    <Swingarm axle={rear} pivot={bottom} width={0.26} thickness={0.045} />
    <ShockAbsorber start={[-0.39,-0.17,0]} end={[-0.08,0.25,0]} />
    <BodyPanel points={[[-0.33,0.13],[-0.08,0.04],[0.30,0],[0.26,-0.07],[-0.12,-0.05],[-0.30,0.07]]} position={[-0.45,0.34,0]} depth={0.27} color={secondary} />
    <Seat position={[-0.36,0.37,0]} size={[0.48,0.09,0.27]} />
    <Handlebar position={[0.38,0.58,0]} width={0.74} />
    <FrameBeam start={head} end={[0.38,0.58]} />
    <BodyPanel points={[[-0.09,0.13],[0.13,0.08],[0.16,-0.04],[0.02,-0.12],[-0.13,-0.02]]} position={[0.46,0.42,0]} depth={0.25} color={config.secondaryColor ?? "#303236"} />
    <Headlight position={[0.61,0.42,0]} radius={0.085} type="square" />
    <Mudguard position={[half,axleY,0]} radius={frontWheelRadius} width={0.10} color={color} />
    <Exhaust points={[[0.17,-0.12,0.21],[0.02,-0.24,0.24],[-0.24,-0.17,0.24],[-0.51,0.04,0.24]]} mufflerThickness={0.065} />
    <PartBox position={[-0.22,-0.21,0]} size={[0.12,0.04,0.52]} />
    <PartBox position={[-0.75,0.40,0]} size={[0.025,0.06,0.19]} material={MATERIALS.tailLight} />
  </group>;
}
