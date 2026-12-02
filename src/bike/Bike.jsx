// src/bike/Bike.jsx
import { forwardRef } from "react";
import { RigidBody, CuboidCollider, CylinderCollider } from "@react-three/rapier";

const WHEEL_RADIUS = 0.38;
const WHEEL_WIDTH = 0.2;
const WHEEL_OFFSET = 0.72;
const WHEEL_Y = -0.3;

function Wheel({ position }) {
  return (
    <group position={position}>
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[WHEEL_RADIUS, WHEEL_RADIUS, WHEEL_WIDTH, 24]} />
        <meshStandardMaterial color="#191919" roughness={1} />
      </mesh>

      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.26, 0.26, WHEEL_WIDTH + 0.015, 16]} />
        <meshStandardMaterial color="#a5a8ad" metalness={0.7} roughness={0.4} />
      </mesh>

      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.07, 0.07, WHEEL_WIDTH + 0.04, 12]} />
        <meshStandardMaterial color="#42464b" />
      </mesh>
    </group>
  );
}

function BikeFrame() {
  return (
    <group>
      <mesh position={[0, 0.04, 0]} castShadow>
        <boxGeometry args={[1.05, 0.28, 0.27]} />
        <meshStandardMaterial color="#99b936" />
      </mesh>

      <mesh position={[-0.05, -0.17, 0]} castShadow>
        <boxGeometry args={[0.38, 0.28, 0.32]} />
        <meshStandardMaterial color="#64686d" metalness={0.5} />
      </mesh>

      <mesh position={[0.53, 0.15, 0]} rotation={[0, 0, 0.28]} castShadow>
        <boxGeometry args={[0.1, 0.96, 0.16]} />
        <meshStandardMaterial color="#aeb4ba" metalness={0.6} />
      </mesh>

      <mesh position={[0.39, 0.63, 0]}>
        <boxGeometry args={[0.27, 0.07, 0.55]} />
        <meshStandardMaterial color="#303030" />
      </mesh>

      <mesh position={[-0.48, 0.27, 0]} castShadow>
        <boxGeometry args={[0.65, 0.1, 0.24]} />
        <meshStandardMaterial color="#252525" />
      </mesh>
    </group>
  );
}

function Rider() {
  return (
    <group position={[-0.12, 0.45, 0]}>
      <mesh position={[0.06, 0.38, 0]} rotation={[0, 0, -0.28]} castShadow>
        <boxGeometry args={[0.25, 0.55, 0.35]} />
        <meshStandardMaterial color="#acc83f" />
      </mesh>

      <mesh position={[0.17, 0.79, 0]} castShadow>
        <sphereGeometry args={[0.17, 12, 8]} />
        <meshStandardMaterial color="#cadf67" />
      </mesh>

      <mesh position={[0.28, 0.81, 0]}>
        <boxGeometry args={[0.15, 0.1, 0.23]} />
        <meshStandardMaterial color="#20242a" />
      </mesh>

      {[-0.19, 0.19].map((z) => (
        <group key={z}>
          <mesh position={[-0.06, -0.08, z]} rotation={[0, 0, 0.45]}>
            <boxGeometry args={[0.12, 0.45, 0.12]} />
            <meshStandardMaterial color="#303339" />
          </mesh>

          <mesh position={[0.27, 0.29, z]} rotation={[0, 0, 0.8]}>
            <boxGeometry args={[0.09, 0.38, 0.09]} />
            <meshStandardMaterial color="#c1c5bf" />
          </mesh>
        </group>
      ))}
    </group>
  );
}

const Bike = forwardRef(function Bike({ position }, ref) {
  return (
    <RigidBody
      ref={ref}
      position={position}
      colliders={false}
      enabledTranslations={[true, true, false]}
      enabledRotations={[false, false, true]}
      linearDamping={0.2}
      angularDamping={0.6}
      friction={1}
      restitution={0}
      ccd
    >
      <CuboidCollider args={[0.52, 0.2, 0.17]} />

      {[-WHEEL_OFFSET, WHEEL_OFFSET].map((x) => (
        <CylinderCollider
          key={x}
          args={[WHEEL_WIDTH / 2, WHEEL_RADIUS]}
          position={[x, WHEEL_Y, 0]}
          rotation={[Math.PI / 2, 0, 0]}
        />
      ))}

      <Wheel position={[-WHEEL_OFFSET, WHEEL_Y, 0]} />
      <Wheel position={[WHEEL_OFFSET, WHEEL_Y, 0]} />

      <BikeFrame />
      <Rider />
    </RigidBody>
  );
});

export default Bike;