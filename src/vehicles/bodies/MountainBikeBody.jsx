import { FrameBeam, Fork, ShockAbsorber, Handlebar, Seat, Pedals, MATERIALS } from "../parts";

export default function MountainBikeBody({ config, drivetrainRef }) {
  const { color, wheelbase, axleY } = config;
  const secondary = config.secondaryColor ?? color;
  const half = wheelbase / 2, rear = [-half, axleY], front = [half, axleY];
  const head = [0.30,0.27], crank = [-0.12,-0.18], seatTube = [-0.23,0.29], seat = [-0.29,0.49];
  return <group>
    <FrameBeam start={head} end={crank} color={color} thickness={0.035} />
    <FrameBeam start={head} end={seatTube} color={color} thickness={0.028} />
    <FrameBeam start={seatTube} end={crank} color={color} thickness={0.025} />
    {[-0.045,0.045].map(z => <group key={z}>
      <FrameBeam start={rear} end={crank} color={secondary} thickness={0.018} z={z} />
      <FrameBeam start={rear} end={seatTube} color={secondary} thickness={0.018} z={z} />
    </group>)}
    <ShockAbsorber start={[-0.35,0.04,0]} end={[0.06,0.21,0]} radius={0.023} color="#b9bfca" turns={5} />
    <Fork axle={front} head={head} width={0.115} thickness={0.023} inverted />
    <FrameBeam start={seatTube} end={seat} thickness={0.016} material={MATERIALS.chrome} />
    <Seat position={[...seat,0]} size={[0.29,0.065,0.14]} />
    <FrameBeam start={head} end={[0.34,0.56]} thickness={0.02} />
    <Handlebar position={[0.34,0.56,0]} width={0.72} rise={0.04} />
    <Pedals position={[...crank,0]} drivetrainRef={drivetrainRef} />
    <FrameBeam start={[rear[0],rear[1]+0.05,0.09]} end={[crank[0],crank[1]+0.10,0.09]} thickness={0.008} />
    <FrameBeam start={[rear[0],rear[1]-0.05,0.09]} end={[crank[0],crank[1]-0.10,0.09]} thickness={0.008} />
    {[0.045,0.058,0.072].map((radius,i) => <mesh key={radius} position={[rear[0],rear[1],0.07+i*0.012]} rotation={[Math.PI/2,0,0]} material={MATERIALS.steel}><cylinderGeometry args={[radius,radius,0.012,16]} /></mesh>)}
  </group>;
}
