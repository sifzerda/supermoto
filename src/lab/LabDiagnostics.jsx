// src/lab/LabDiagnostics.jsx
import { useFrame } from "@react-three/fiber";
import { useEffect, useRef } from "react";

import useLabStore from "../store/useLabStore";

const RAD_TO_DEG = 180 / Math.PI;
const RAD_TO_RPM = 60 / (Math.PI * 2);
const UPDATE_INTERVAL = 0.1;

export default function LabDiagnostics({ bikeRef }) {
  const accumulator = useRef(0);

  useEffect(() => {
    return () => useLabStore.getState().resetDiagnostics();
  }, []);

  useFrame((_, delta) => {
    accumulator.current += delta;

    if (accumulator.current < UPDATE_INTERVAL) return;

    accumulator.current %= UPDATE_INTERVAL;

    const bodies = bikeRef.current?.getBodies();
    const drivetrain = bikeRef.current?.getDrivetrain();
    const balance = bikeRef.current?.getBalance();

    if (!bodies) return;

    const { chassis, frontWheel, rearWheel } = bodies;

    if (!chassis || !frontWheel || !rearWheel) return;

    const position = chassis.translation();
    const velocity = chassis.linvel();
    const angularVelocity = chassis.angvel();
    const rotation = chassis.rotation();

    const angle = Math.atan2(
      2 * (rotation.w * rotation.z + rotation.x * rotation.y),
      1 - 2 * (rotation.y * rotation.y + rotation.z * rotation.z)
    );

    const chassisMass = chassis.mass();
    const frontWheelMass = frontWheel.mass();
    const rearWheelMass = rearWheel.mass();

    useLabStore.getState().setDiagnostics({
      speed: velocity.x * 3.6,
      verticalSpeed: velocity.y,

      angle: angle * RAD_TO_DEG,
      angularSpeed: angularVelocity.z * RAD_TO_DEG,

      frontWheelRPM: -frontWheel.angvel().z * RAD_TO_RPM,
      rearWheelRPM: -rearWheel.angvel().z * RAD_TO_RPM,

      chassisMass,
      frontWheelMass,
      rearWheelMass,
      totalMass: chassisMass + frontWheelMass + rearWheelMass,

      engineRPM: drivetrain?.rpm ?? 0,
      throttle: drivetrain?.throttle ?? 0,
      clutch: drivetrain?.clutch ?? 0,
      gear: (drivetrain?.gear ?? 0) + 1,
      driveTorque: drivetrain?.torque ?? 0,
      cadence: drivetrain?.cadence ?? 0,
      freewheeling: drivetrain?.freewheeling ?? false,

      riderLean: balance?.lean ?? 0,
      riderOffsetX: balance?.offsetX ?? 0,
      riderOffsetY: balance?.offsetY ?? 0,
      centreOfMassX: balance?.centreOfMassX ?? 0,
      centreOfMassY: balance?.centreOfMassY ?? 0,

      x: position.x,
      y: position.y,
      z: position.z,
    });
  });

  return null;
}