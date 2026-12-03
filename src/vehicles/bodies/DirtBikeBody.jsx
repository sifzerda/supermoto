import { FrameBeam, BodyPanel, Engine, FuelTank, Fork, Swingarm, ShockAbsorber, Handlebar, Seat, Exhaust, PartBox } from "../parts";

export default function DirtBikeBody({ config }) {
  const { color, wheelbase, axleY } = config;
  const secondary = config.secondaryColor ?? color;
  const half = wheelbase / 2, rear = [-half, axleY], front = [half, axleY];
  const head = [0.38, 0.30], bottom = [-0.10, -0.28], tail = [-0.48, 0.30];
  return <group>
    <FrameBeam start={head} end={bottom} color={color} thickness={0.05} />
    <FrameBeam start={bottom} end={tail} color={color} />
    <FrameBeam start={tail} end={head} color={color} />
    <Swingarm axle={rear} pivot={bottom} width={0.24} />
    <Fork axle={front} head={head} width={0.19} inverted />
    <ShockAbsorber start={[-0.48, axleY, 0]} end={[-0.20, 0.32, 0]} />
    <Engine type="single" position={[-0.02, -0.16, 0]} scale={1.12} />
    <FuelTank type="dirt" position={[0.08, 0.35, 0]} width={0.27} color={color} />
    <Seat position={[-0.32, 0.49, 0]} size={[0.76, 0.11, 0.25]} />
    <Handlebar position={[0.32, 0.72, 0]} width={0.76} rise={0.08} />
    <FrameBeam start={head} end={[0.32, 0.72]} />
    <BodyPanel points={[[-0.38,0.04],[-0.18,0.16],[0.20,0.12],[0.30,-0.08],[-0.14,-0.10]]} position={[-0.29,0.20,0]} depth={0.30} color={secondary} />
    <BodyPanel points={[[-0.30,0],[-0.10,0.065],[0.20,0.04],[0.36,-0.04],[0.34,-0.07],[-0.28,-0.025]]} position={[half-0.04,0.19,0]} depth={0.17} color={secondary} bevel={0.008} />
    <BodyPanel points={[[-0.34,0.06],[0.10,0.01],[0.25,-0.08],[-0.12,-0.02],[-0.34,0.025]]} position={[-half+0.10,0.43,0]} depth={0.19} color={secondary} bevel={0.008} />
    <Exhaust points={[[0.18,0.02,0.17],[0.10,-0.14,0.20],[-0.38,0.12,0.20],[-0.76,0.25,0.20]]} />
    <PartBox position={[-0.15,-0.25,0]} size={[0.13,0.04,0.48]} />
  </group>;
}
