// src/vehicles/VehicleWheel.jsx
import { memo } from "react";
import { CylinderCollider } from "@react-three/rapier";
import BikeWheel from "../bike/BikeWheel";

const WHEEL_ROTATION = [Math.PI / 2, 0, 0];

function VehicleWheel({ radius, width, mass, axleWidth = 0, friction, collisionGroups }) {
  const offsets = axleWidth > 0 ? [-axleWidth / 2, axleWidth / 2] : [0];

  const wheelMass = mass / offsets.length;

  return (
    <>
      {offsets.map((z) => (
        <group key={z}>
          <CylinderCollider
            args={[width / 2, radius]}
            position={[0, 0, z]}
            rotation={WHEEL_ROTATION}
            mass={wheelMass}
            friction={friction}
            collisionGroups={collisionGroups}
          />

          <group position={[0, 0, z]}>
            <BikeWheel radius={radius} width={width} />
          </group>
        </group>
      ))}

      {axleWidth > 0 && (
        <mesh rotation={WHEEL_ROTATION}>
          <cylinderGeometry args={[0.035, 0.035, axleWidth, 8]} />
          <meshStandardMaterial color="#777d83" metalness={0.6} />
        </mesh>
      )}
    </>
  );
}

export default memo(VehicleWheel);