// src/environment/Arena.jsx
import { RigidBody, CuboidCollider, interactionGroups } from "@react-three/rapier";
import { COLLISION_GROUP } from "../vehicles/configs/physics";

function Ground() {
  return (
    <RigidBody
      type="fixed"
      colliders={false}
      friction={1.2}
      collisionGroups={interactionGroups(COLLISION_GROUP.WORLD)}
    >
      <CuboidCollider args={[50, 0.25, 9]} position={[0, -0.25, 0]} friction={1.2} restitution={0} collisionGroups={interactionGroups(COLLISION_GROUP.WORLD)} />
      <mesh position={[0, -0.25, 0]} receiveShadow>
        <boxGeometry args={[100, 0.5, 18]} />
        <meshStandardMaterial color="#777b80" roughness={0.85} />
      </mesh>
    </RigidBody>
  );
}

function ArenaWalls() {
  return (
    <group>
      <mesh position={[0, 7, -9]} receiveShadow>
        <boxGeometry args={[100, 14, 0.5]} />
        <meshStandardMaterial color="#101522" roughness={1} />
      </mesh>

      <mesh position={[0, 0.5, -7]}>
        <boxGeometry args={[100, 1, 0.3]} />
        <meshStandardMaterial color="#30343a" />
      </mesh>

      <mesh position={[0, 11, -8.7]}>
        <boxGeometry args={[100, 0.25, 0.2]} />

        <meshStandardMaterial
          color="#ffe4ae"
          emissive="#ffc36c"
          emissiveIntensity={2}
        />
      </mesh>
    </group>
  );
}

function Grandstand() {
  return (
    <group position={[0, 0, -6.5]}>
      {Array.from({ length: 6 }, (_, index) => (
        <mesh key={index} position={[0, 1.5 + index * 0.65, -index * 0.35]}>
          <boxGeometry args={[100, 0.45, 0.7]} />

          <meshStandardMaterial
            color={index % 2 === 0 ? "#252c39" : "#1d2330"}
            roughness={1}
          />
        </mesh>
      ))}
    </group>
  );
}

function ArenaLighting() {
  return (
    <>
      <ambientLight intensity={0.75} />

      <hemisphereLight
        args={["#c1d4ff", "#514432", 1.2]}
      />

      <directionalLight
        position={[-5, 12, 8]}
        intensity={2.5}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-25}
        shadow-camera-right={25}
        shadow-camera-top={12}
        shadow-camera-bottom={-12}
        shadow-bias={-0.0001}
      />

      <pointLight
        position={[-12, 5, -5]}
        color="#285bff"
        intensity={60}
        distance={15}
      />

      <pointLight
        position={[12, 5, -5]}
        color="#285bff"
        intensity={60}
        distance={15}
      />
    </>
  );
}

export default function Arena() {
  return (
    <group>
      <Ground />
      <ArenaWalls />
      <Grandstand />
      <ArenaLighting />
    </group>
  );
}