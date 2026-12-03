import { FrameBeam, BodyPanel, Engine, ShockAbsorber, Handlebar, Seat, Headlight, PartBox, Exhaust, MATERIALS } from "../parts";

export default function QuadATVBody({ config }) {
  const { color, wheelbase, axleY } = config;
  const secondary = config.secondaryColor ?? color;
  const half = wheelbase / 2;
  const track = config.axleWidth / 2;
  return <group>
    <BodyPanel points={[[-0.76,-0.05],[-0.61,0.19],[-0.22,0.26],[0.33,0.26],[0.72,0.10],[0.62,-0.18],[-0.58,-0.18]]} depth={0.62} color={color} />
    <Engine type="single" position={[0,-0.12,0]} scale={1.3} />
    {[-1,1].map(side => <group key={side}>
      {[-half,half].map(x => <group key={x}>
        <FrameBeam start={[x*0.6,-0.16,side*0.23]} end={[x,axleY,side*track]} thickness={0.035} />
        <FrameBeam start={[x*0.6,0.08,side*0.23]} end={[x,axleY,side*track]} thickness={0.028} />
        <ShockAbsorber start={[x,axleY+0.03,side*track*0.85]} end={[x*0.65,0.30,side*0.23]} radius={0.035} />
        <BodyPanel points={[[-0.32,-0.02],[-0.22,0.09],[0.19,0.09],[0.33,-0.02],[0.27,-0.05],[-0.25,-0.05]]} position={[x,0.17,side*track]} depth={0.33} color={secondary} />
      </group>)}
      <PartBox position={[-0.12,-0.20,side*0.41]} size={[0.50,0.06,0.22]} material={MATERIALS.plastic} />
      <Headlight position={[0.66,0.17,side*0.21]} radius={0.065} type="square" />
      <FrameBeam start={[0.77,0.02,side*0.35]} end={[0.62,-0.21,side*0.25]} thickness={0.035} />
    </group>)}
    <Seat position={[-0.31,0.38,0]} size={[0.75,0.12,0.36]} />
    <Handlebar position={[0.40,0.65,0]} width={0.78} rise={0.06} />
    <FrameBeam start={[0.46,0.15]} end={[0.40,0.65]} thickness={0.05} />
    <FrameBeam start={[0.77,0.02,-0.35]} end={[0.77,0.02,0.35]} thickness={0.045} />
    <Exhaust points={[[0.10,-0.04,0.23],[-0.25,-0.08,0.28],[-0.65,0.08,0.28]]} />
  </group>;
}
