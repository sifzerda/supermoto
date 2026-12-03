// src/bike/useBikePhysics.js
import { useBeforePhysicsStep } from "@react-three/rapier";
import { controls } from "../controls/controls";
import { PHYSICS_STEP } from "../config/physics";
import useGameStore, { GAME_STATUS } from "../store/useGameStore";
import useLabStore from "../store/useLabStore";

function applyTorque(body, torque) {
    if (!body || torque === 0) return;

    body.applyTorqueImpulse({ x: 0, y: 0, z: torque * PHYSICS_STEP }, true);
}

function brakeWheel(wheel, chassis, torque) {
    const relativeSpeed = wheel.angvel().z - chassis.angvel().z;

    if (Math.abs(relativeSpeed) < 0.001) return;

    const wheelInertia = wheel.principalInertia().z;
    const chassisInertia = chassis.principalInertia().z;

    if (wheelInertia <= 0 || chassisInertia <= 0) return;

    const effectiveInertia = 1 / (1 / wheelInertia + 1 / chassisInertia);
    const maxImpulse = effectiveInertia * Math.abs(relativeSpeed);

    const impulse = -Math.sign(relativeSpeed) * Math.min(
        torque * PHYSICS_STEP,
        maxImpulse
    );

    wheel.applyTorqueImpulse({ x: 0, y: 0, z: impulse }, true);
    chassis.applyTorqueImpulse({ x: 0, y: 0, z: -impulse }, true);
}

export default function useBikePhysics({
    chassisRef,
    frontWheelRef,
    rearWheelRef,
    config,
    isLab,
}) {
    useBeforePhysicsStep(() => {
        const chassis = chassisRef.current;
        const frontWheel = frontWheelRef.current;
        const rearWheel = rearWheelRef.current;

        if (!chassis || !frontWheel || !rearWheel) return;

        const { status } = useGameStore.getState();

        if (status !== GAME_STATUS.PLAYING) return;

        const lab = useLabStore.getState();

        const torqueMultiplier = isLab ? lab.torqueMultiplier : 1;
        const leanMultiplier = isLab ? lab.leanMultiplier : 1;
        const brakeMultiplier = isLab ? lab.brakeMultiplier : 1;

        const velocity = chassis.linvel();
        const angularVelocity = chassis.angvel();

        let driveTorque = 0;

        const rearBrake = controls.rearBrake;
        const braking = controls.brake;

        /* -------------------- ACCELERATION -------------------- */

        if (controls.accelerate && !braking && !rearBrake) {
            const rearSurfaceSpeed = Math.max(
                0,
                -(rearWheel.angvel().z - angularVelocity.z) * config.rearWheelRadius
            );

            const speed = Math.max(0, velocity.x, rearSurfaceSpeed);
            const speedRatio = Math.min(speed / config.maxSpeed, 1);
            const torqueFactor = Math.max(0, 1 - speedRatio);

            driveTorque = -config.driveTorque * torqueMultiplier * torqueFactor;
        }

        /* -------------------- BRAKE / REVERSE -------------------- */

        if (braking) {
            if (velocity.x > 0.25) {
                brakeWheel(frontWheel, chassis, config.brakeTorque * brakeMultiplier);
                brakeWheel(rearWheel, chassis, config.brakeTorque * brakeMultiplier);
            } else if (velocity.x > -config.maxReverseSpeed && !rearBrake) {
                const reverseSpeed = Math.max(
                    0,
                    (rearWheel.angvel().z - angularVelocity.z) * config.rearWheelRadius
                );

                const reverseFactor = Math.max(0, 1 - reverseSpeed / config.maxReverseSpeed);

                driveTorque = config.reverseTorque * torqueMultiplier * reverseFactor;
            }
        }

        /* -------------------- REAR BRAKE -------------------- */

        if (rearBrake) {
            brakeWheel(rearWheel, chassis, config.rearBrakeTorque * brakeMultiplier);
            driveTorque = 0;
        }

        /* -------------------- DRIVETRAIN -------------------- */

        if (driveTorque !== 0) {
            if (config.driveType === "all") {
                const frontTorque = driveTorque * 0.4;
                const rearTorque = driveTorque * 0.6;

                applyTorque(frontWheel, frontTorque);
                applyTorque(rearWheel, rearTorque);
                applyTorque(chassis, -driveTorque);
            } else {
                applyTorque(rearWheel, driveTorque);
                applyTorque(chassis, -driveTorque);
            }
        }

        /* -------------------- RIDER LEAN -------------------- */

        const leanDirection = Number(controls.leanBack) - Number(controls.leanForward);

        if (leanDirection !== 0) {
            const leanSpeed = angularVelocity.z * leanDirection;

            if (leanSpeed < config.maxLeanSpeed) {
                applyTorque(chassis, leanDirection * config.leanTorque * leanMultiplier);
            }
        }
    });
}