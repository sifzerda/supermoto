// src/obstacles/Obstacle.jsx
import { RigidBody, CuboidCollider, CylinderCollider, interactionGroups } from "@react-three/rapier";

import { COLLISION_GROUP } from "../vehicles/configs/physics";

const WORLD_GROUPS = interactionGroups(COLLISION_GROUP.WORLD);
const DEFAULT_POSITION = [0, 0, 0];
const DEFAULT_ROTATION = [0, 0, 0];

function BoxObstacle({ size = [1, 1, 1], color = "#777777" }) {
  return (
    <>
      <CuboidCollider args={size.map((value) => value / 2)} collisionGroups={WORLD_GROUPS} friction={1.1} restitution={0} />

      <mesh castShadow receiveShadow>
        <boxGeometry args={size} />
        <meshStandardMaterial color={color} roughness={0.9} />
      </mesh>
    </>
  );
}

function CylinderObstacle({ radius = 0.5, height = 1, color = "#777777" }) {
  return (
    <>
      <CylinderCollider args={[height / 2, radius]} collisionGroups={WORLD_GROUPS} friction={1.1} restitution={0} />

      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[radius, radius, height, 16]} />
        <meshStandardMaterial color={color} roughness={0.8} />
      </mesh>

      {[-0.3, 0.3].map((offset) => (
        <mesh key={offset} position={[0, height * offset, 0]}>
          <cylinderGeometry args={[radius + 0.025, radius + 0.025, 0.07, 16]} />
          <meshStandardMaterial color="#c1a340" />
        </mesh>
      ))}
    </>
  );
}

function TyreObstacle({ radius = 1, width = 1 }) {
  return (
    <>
      <CylinderCollider
        args={[width / 2, radius]}
        rotation={[Math.PI / 2, 0, 0]}
        collisionGroups={WORLD_GROUPS}
        friction={1.1}
        restitution={0}
      />

      <mesh castShadow receiveShadow>
        <torusGeometry args={[radius * 0.72, radius * 0.28, 8, 24]} />
        <meshStandardMaterial color="#202020" roughness={1} />
      </mesh>

      <mesh position={[0, 0, -width / 2 + 0.05]} castShadow>
        <torusGeometry args={[radius * 0.72, radius * 0.28, 8, 24]} />
        <meshStandardMaterial color="#292929" roughness={1} />
      </mesh>
    </>
  );
}

const OBSTACLE_TYPES = {
  box: BoxObstacle,
  cylinder: CylinderObstacle,
  tyre: TyreObstacle,
};

export default function Obstacle({
  type,
  position = DEFAULT_POSITION,
  rotation = DEFAULT_ROTATION,
  ...props
}) {
  const Component = OBSTACLE_TYPES[type];

  if (!Component) return null;

  return (
    <RigidBody
      type="fixed"
      position={position}
      rotation={rotation}
      colliders={false}
      friction={1.1}
      restitution={0}
    >
      <Component {...props} />
    </RigidBody>
  );
}