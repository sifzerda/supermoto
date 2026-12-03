// src/bike/BikeRider.jsx
import { memo, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Vector3, Quaternion } from "three";

import { RIDER_POSES } from "../vehicles/configs/riderPoses";
import { getBalanceConfig } from "../vehicles/configs/balanceConfigs";
import { solveLimb } from "../vehicles/balance/limbSolver";

const UP = new Vector3(0, 1, 0);

function RiderSegment({ meshRef, thickness, depth, color }) {
  return (
    <mesh ref={meshRef} castShadow>
      <boxGeometry args={[thickness, 1, depth]} />
      <meshStandardMaterial color={color} roughness={0.9} />
    </mesh>
  );
}

function createLimbRefs() {
  return {
    upper: { current: null },
    lower: { current: null },
  };
}

function updateSegment(mesh, start, end, zStart, zEnd, scratch) {
  if (!mesh) return;

  const { a, b, direction, rotation } = scratch;

  a.set(start[0], start[1], zStart);
  b.set(end[0], end[1], zEnd);

  direction.subVectors(b, a);

  const length = Math.max(0.001, direction.length());

  rotation.setFromUnitVectors(UP, direction.normalize());

  mesh.position.copy(a).add(b).multiplyScalar(0.5);
  mesh.quaternion.copy(rotation);
  mesh.scale.y = length;
}

function BikeRider({ config, balanceRef, drivetrainRef }) {
  const pose = RIDER_POSES[config.riderPose] ?? RIDER_POSES.standing;
  const balance = getBalanceConfig(config.id);

  const torsoRef = useRef(null);
  const helmetRef = useRef(null);

  const arms = useMemo(() => [createLimbRefs(), createLimbRefs()], []);
  const legs = useMemo(() => [createLimbRefs(), createLimbRefs()], []);

  const scratch = useMemo(() => ({
    a: new Vector3(),
    b: new Vector3(),
    direction: new Vector3(),
    rotation: new Quaternion(),
  }), []);

  const jerseyColor = config.color;
  const pantsColor = "#343941";
  const bootColor = "#24272b";

  useFrame(() => {
    const state = balanceRef?.current;

    const lean = state?.lean ?? 0;
    const offsetX = state?.offsetX ?? 0;
    const offsetY = state?.offsetY ?? 0;

    const hip = [
      pose.hip[0] + offsetX * balance.hipMovement,
      pose.hip[1] + offsetY,
    ];

    const torsoDX = pose.shoulder[0] - pose.hip[0];
    const torsoDY = pose.shoulder[1] - pose.hip[1];

    const torsoLength = Math.hypot(torsoDX, torsoDY);

    const baseAngle = Math.atan2(torsoDX, torsoDY);
    const torsoAngle = baseAngle + lean * balance.torsoRotation;

    const shoulder = [
      hip[0] + Math.sin(torsoAngle) * torsoLength,
      hip[1] + Math.cos(torsoAngle) * torsoLength,
    ];

    /* -------------------- TORSO -------------------- */

    updateSegment(torsoRef.current, hip, shoulder, 0, 0, scratch);

    /* -------------------- HELMET -------------------- */

    if (helmetRef.current) {
      helmetRef.current.position.set(
        shoulder[0] + Math.sin(torsoAngle) * 0.19,
        shoulder[1] + Math.cos(torsoAngle) * 0.19,
        0
      );

      helmetRef.current.rotation.z = -torsoAngle * 0.45;
    }

    /* -------------------- LIMBS -------------------- */

    [-1, 1].forEach((side, index) => {
      const shoulderZ = side * 0.18;
      const handZ = side * pose.handWidth / 2;
      const hipZ = side * 0.12;
      const footZ = side * pose.footWidth / 2;

      const hand = pose.hand;

      let foot = pose.foot;

      // Match the rotating crank arms on the mountain bike.
      if (config.driveType === "pedal") {
        const crankAngle = drivetrainRef?.current?.crankAngle ?? 0;

        foot = [
          pose.foot[0] - Math.sin(crankAngle) * side * 0.17,
          pose.foot[1] + Math.cos(crankAngle) * side * 0.17,
        ];
      }

      const elbow = solveLimb(shoulder, hand, 0.34, 0.34, -1);
      const knee = solveLimb(hip, foot, 0.46, 0.46, 1);

      const elbowZ = (shoulderZ + handZ) / 2;
      const kneeZ = (hipZ + footZ) / 2;

      updateSegment(arms[index].upper.current, shoulder, elbow, shoulderZ, elbowZ, scratch);
      updateSegment(arms[index].lower.current, elbow, hand, elbowZ, handZ, scratch);

      updateSegment(legs[index].upper.current, hip, knee, hipZ, kneeZ, scratch);
      updateSegment(legs[index].lower.current, knee, foot, kneeZ, footZ, scratch);
    });
  });

  return (
    <group>
      {/* Torso */}
      <RiderSegment
        meshRef={torsoRef}
        thickness={0.24}
        depth={0.34}
        color={jerseyColor}
      />

      {/* Helmet */}
      <group ref={helmetRef}>
        <mesh castShadow>
          <sphereGeometry args={[0.145, 12, 10]} />
          <meshStandardMaterial color={jerseyColor} roughness={0.55} />
        </mesh>

        <mesh position={[0.10, -0.035, 0]}>
          <boxGeometry args={[0.13, 0.12, 0.22]} />
          <meshStandardMaterial color={jerseyColor} />
        </mesh>

        <mesh position={[0.12, 0.025, 0]}>
          <boxGeometry args={[0.08, 0.06, 0.24]} />
          <meshStandardMaterial color="#171b20" roughness={0.3} />
        </mesh>
      </group>

      {/* Arms */}
      {arms.map((arm, index) => (
        <group key={index}>
          <RiderSegment
            meshRef={arm.upper}
            thickness={0.105}
            depth={0.10}
            color={jerseyColor}
          />

          <RiderSegment
            meshRef={arm.lower}
            thickness={0.09}
            depth={0.085}
            color="#a9adb2"
          />
        </group>
      ))}

      {/* Legs */}
      {legs.map((leg, index) => (
        <group key={index}>
          <RiderSegment
            meshRef={leg.upper}
            thickness={0.14}
            depth={0.14}
            color={pantsColor}
          />

          <RiderSegment
            meshRef={leg.lower}
            thickness={0.115}
            depth={0.12}
            color={bootColor}
          />
        </group>
      ))}
    </group>
  );
}

export default memo(BikeRider);