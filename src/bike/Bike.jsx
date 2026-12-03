// src/bike/Bike.jsx
import { forwardRef, useImperativeHandle, useRef } from "react";
import {
    RigidBody,
    CuboidCollider,
    CylinderCollider,
    useRevoluteJoint,
    interactionGroups,
} from "@react-three/rapier";

import BikeFrame from "./BikeFrame";
import VehicleWheel from "../vehicles/VehicleWheel";
import BikeRider from "./BikeRider";

import useBikePhysics from "./useBikePhysics";
import { getChassisMass } from "./bikeConfigs";

import {
    PLANAR_TRANSLATIONS,
    PLANAR_ROTATIONS,
    COLLISION_GROUP,
} from "../config/physics";

const CHASSIS_GROUPS = interactionGroups(
    COLLISION_GROUP.CHASSIS,
    [COLLISION_GROUP.WORLD]
);

const WHEEL_GROUPS = interactionGroups(
    COLLISION_GROUP.WHEEL,
    [COLLISION_GROUP.WORLD]
);

const WHEEL_ROTATION = [Math.PI / 2, 0, 0];
const JOINT_AXIS = [0, 0, 1];
const ZERO_ANCHOR = [0, 0, 0];

const Bike = forwardRef(function Bike({
    position,
    config,
    isLab = false,
    frictionMultiplier = 1,
}, ref) {
    const chassisRef = useRef(null);
    const frontWheelRef = useRef(null);
    const rearWheelRef = useRef(null);

    const halfWheelbase = config.wheelbase / 2;

    const rearAnchor = [-halfWheelbase, config.axleY, 0];
    const frontAnchor = [halfWheelbase, config.axleY, 0];

    useRevoluteJoint(chassisRef, rearWheelRef, [
        rearAnchor,
        ZERO_ANCHOR,
        JOINT_AXIS,
    ]);

    useRevoluteJoint(chassisRef, frontWheelRef, [
        frontAnchor,
        ZERO_ANCHOR,
        JOINT_AXIS,
    ]);

    useImperativeHandle(ref, () => ({
        translation: () => chassisRef.current?.translation() ?? {
            x: position[0],
            y: position[1],
            z: position[2],
        },

        rotation: () => chassisRef.current?.rotation(),
        linvel: () => chassisRef.current?.linvel(),
        angvel: () => chassisRef.current?.angvel(),

        getBodies: () => ({
            chassis: chassisRef.current,
            frontWheel: frontWheelRef.current,
            rearWheel: rearWheelRef.current,
        }),
    }), [position]);

    useBikePhysics({
        chassisRef,
        frontWheelRef,
        rearWheelRef,
        config,
        isLab,
    });

    const [x, y, z] = position;
    const chassisMass = getChassisMass(config);

    const commonProps = {
        colliders: false,
        enabledTranslations: PLANAR_TRANSLATIONS,
        enabledRotations: PLANAR_ROTATIONS,
        restitution: 0,
        linearDamping: config.linearDamping,
        ccd: true,
        canSleep: false,
        additionalSolverIterations: 4,
    };

    return (
        <>
            {/* -------------------- CHASSIS -------------------- */}

            <RigidBody
                {...commonProps}
                ref={chassisRef}
                position={position}
                angularDamping={config.chassisAngularDamping}
            >
                {/* Motorbike frame mass */}
                <CuboidCollider
                    args={config.chassisSize.map((size) => size / 2)}
                    position={config.chassisOffset}
                    mass={chassisMass}
                    friction={config.chassisFriction}
                    collisionGroups={CHASSIS_GROUPS}
                />

                {/* Fixed rider mass above the frame */}
                <CuboidCollider
                    args={[0.16, 0.34, 0.16]}
                    position={config.riderMassPosition}
                    mass={config.riderMass}
                    friction={0.4}
                    collisionGroups={CHASSIS_GROUPS}
                />

                {/* Skid plate */}
                <CuboidCollider
                    args={[config.chassisSize[0] * 0.25, 0.025, config.chassisSize[2] * 0.55]}
                    position={[0, -config.chassisSize[1] / 2 - 0.025, 0]}
                    density={0}
                    friction={0.3}
                    collisionGroups={CHASSIS_GROUPS}
                />

                <BikeFrame config={config} />
                <BikeRider config={config} />
            </RigidBody>

            {/* -------------------- REAR WHEEL -------------------- */}

            <RigidBody
                {...commonProps}
                ref={rearWheelRef}
                position={[x + rearAnchor[0], y + rearAnchor[1], z]}
                angularDamping={config.wheelAngularDamping}
            >
                <VehicleWheel
                    radius={config.rearWheelRadius}
                    width={config.rearWheelWidth}
                    mass={config.rearWheelMass}
                    axleWidth={config.axleWidth}
                    friction={config.wheelFriction * frictionMultiplier}
                    collisionGroups={WHEEL_GROUPS}
                />
            </RigidBody>

            {/* -------------------- FRONT WHEEL -------------------- */}

            <RigidBody
                {...commonProps}
                ref={frontWheelRef}
                position={[x + frontAnchor[0], y + frontAnchor[1], z]}
                angularDamping={config.wheelAngularDamping}
            >
                <VehicleWheel
                    radius={config.frontWheelRadius}
                    width={config.frontWheelWidth}
                    mass={config.frontWheelMass}
                    axleWidth={config.axleWidth}
                    friction={config.wheelFriction * frictionMultiplier}
                    collisionGroups={WHEEL_GROUPS}
                />
            </RigidBody>
        </>
    );
});

export default Bike;