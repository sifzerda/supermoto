// src/bike/Bike.jsx
import { forwardRef, useImperativeHandle, useRef } from "react";
import {
    RigidBody,
    CuboidCollider,
    useRevoluteJoint,
    interactionGroups,
} from "@react-three/rapier";
import { createBalanceState } from "../vehicles/balance/riderBalance";
import BikeFrame from "./BikeFrame";
import VehicleWheel from "../vehicles/VehicleWheel";
import BikeRider from "./BikeRider";
import useWheelTraction from "../vehicles/traction/useWheelTraction";
import useBikePhysics from "./useBikePhysics";
import { getChassisMass } from "./bikeConfigs";
import useBikeJump from "../vehicles/jump/useBikeJump";
import {
    PLANAR_TRANSLATIONS,
    PLANAR_ROTATIONS,
    COLLISION_GROUP,
} from "../vehicles/configs/physics";

const CHASSIS_GROUPS = interactionGroups(
    COLLISION_GROUP.CHASSIS,
    [COLLISION_GROUP.WORLD]
);

const WHEEL_GROUPS = interactionGroups(
    COLLISION_GROUP.WHEEL,
    [COLLISION_GROUP.WORLD]
);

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
    const drivetrainRef = useRef(null);
    const riderColliderRef = useRef(null);
    const balanceRef = useRef(null);

    if (!balanceRef.current) {
        balanceRef.current = createBalanceState(config);
    }
    const halfWheelbase = config.wheelbase / 2;

    const rearAnchor = [-halfWheelbase, config.axleY, 0];
    const frontAnchor = [halfWheelbase, config.axleY, 0];

    const rearJointRef = useRevoluteJoint(chassisRef, rearWheelRef, [
        rearAnchor,
        ZERO_ANCHOR,
        JOINT_AXIS,
    ]);

    const frontJointRef = useRevoluteJoint(chassisRef, frontWheelRef, [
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
        getBalance: () => balanceRef.current,
        getBodies: () => ({
            chassis: chassisRef.current,
            frontWheel: frontWheelRef.current,
            rearWheel: rearWheelRef.current,
        }),

        getDrivetrain: () => drivetrainRef.current,
    }), [position]);

    useBikePhysics({
        chassisRef,
        frontWheelRef,
        rearWheelRef,
        drivetrainRef,
        rearJointRef,
        frontJointRef,
        position,
        riderColliderRef,
        balanceRef,
        config,
        isLab,
    });

    useWheelTraction({
        frontWheelRef,
        rearWheelRef,
        config,
        isLab,
    });

    useBikeJump({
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
        restitution: 0,
        linearDamping: config.linearDamping,
        ccd: true,
        canSleep: false,
        additionalSolverIterations: 8,
    };

    return (
        <>
            {/* -------------------- CHASSIS -------------------- */}

            <RigidBody
                {...commonProps}
                ref={chassisRef}
                enabledTranslations={PLANAR_TRANSLATIONS}
                enabledRotations={PLANAR_ROTATIONS}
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
                    ref={riderColliderRef}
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

                <BikeFrame config={config} drivetrainRef={drivetrainRef} />
                <BikeRider
                    config={config}
                    balanceRef={balanceRef}
                    drivetrainRef={drivetrainRef}
                />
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