import { FrameBeam, BodyPanel, Engine, FuelTank, Fork, Swingarm, Mudguard, Handlebar, Seat, Headlight, Exhaust, PartBox, MATERIALS } from "../parts";

export default function SportsBikeBody({ config }) {
  const { color, wheelbase, axleY, frontWheelRadius } = config;
  const secondary = config.secondaryColor ?? color;
  const half = wheelbase / 2, rear = [-half, axleY], front = [half, axleY];
  const head = [0.42,0.22], bottom = [-0.05,-0.25];
  return <group>
    <FrameBeam start={[-0.5,0.25]} end={head} thickness={0.06} />
    <FrameBeam start={head} end={bottom} thickness={0.055} />
    <Fork axle={front} head={head} width={0.23} thickness={0.045} inverted />
    <Swingarm axle={rear} pivot={bottom} width={0.27} thickness={0.05} />
    <Engine type="inline" position={[-0.04,-0.14,0]} scale={1.25} />
    <BodyPanel points={[[-0.40,0.15],[-0.08,0.32],[0.30,0.45],[0.56,0.34],[0.52,0.18],[0.36,0.10],[0.20,-0.31],[-0.24,-0.29],[-0.34,-0.10]]} position={[0.05,0.02,0]} depth={0.44} color={color} />
    <FuelTank type="sports" position={[0.02,0.37,0]} width={0.37} color={color} />
    <BodyPanel points={[[-0.37,0.14],[0.23,0.04],[0.30,-0.07],[-0.13,-0.08],[-0.33,0.03]]} position={[-0.48,0.32,0]} depth={0.28} color={secondary} />
    <Seat position={[-0.37,0.38,0]} size={[0.46,0.09,0.29]} />
    <Handlebar position={[0.42,0.43,0]} width={0.55} rise={0.015} />
    <PartBox position={[0.42,0.57,0]} rotation={[0,0,0.65]} size={[0.29,0.025,0.32]} material={MATERIALS.glass} />
    {[-0.105,0.105].map(z => <Headlight key={z} position={[0.61,0.29,z]} type="square" radius={0.07} />)}
    <Mudguard position={[half,axleY,0]} radius={frontWheelRadius} width={0.10} color={secondary} />
    <Exhaust points={[[0.15,-0.15,0.23],[-0.05,-0.23,0.26],[-0.40,-0.07,0.26],[-0.74,0.02,0.26]]} mufflerThickness={0.075} />
    <PartBox position={[-0.35,-0.19,0]} size={[0.13,0.04,0.55]} />
  </group>;
}
