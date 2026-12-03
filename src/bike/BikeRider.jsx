// src/bike/BikeRider.jsx
import { memo } from "react";
import { RIDER_POSES } from "../vehicles/configs/riderPoses";

function BikeRider({ config }) {
    const pose = RIDER_POSES[config.riderPose] ?? RIDER_POSES.standing;
    const color = config.color;
    return (
        <group position={config.riderPosition}>
            {/* Torso */}
            <mesh position={pose.torsoPosition} rotation={[0, 0, pose.torsoAngle]} castShadow>
                <boxGeometry args={[0.24, 0.48, 0.34]} />
                <meshStandardMaterial color={color} />
            </mesh>

            {/* Helmet */}
            <mesh position={pose.headPosition} castShadow>
                <sphereGeometry args={[0.15, 12, 8]} />
                <meshStandardMaterial color={color} />
            </mesh>

            {/* Visor */}
            <mesh position={[pose.headPosition[0] + 0.12, pose.headPosition[1] + 0.03, 0]}>
                <boxGeometry args={[0.1, 0.065, 0.22]} />
                <meshStandardMaterial color="#191d22" />
            </mesh>

            {[-0.17, 0.17].map((z) => (
                <group key={z}>
                    {/* Upper leg */}
                    <mesh position={[-0.07, 0.35, z]} rotation={[0, 0, -0.65]} castShadow>
                        <boxGeometry args={[0.13, 0.42, 0.13]} />
                        <meshStandardMaterial color="#34373d" />
                    </mesh>

                    {/* Lower leg */}
                    <mesh position={[0.03, -0.02, z]} rotation={[0, 0, 0.25]} castShadow>
                        <boxGeometry args={[0.11, 0.39, 0.11]} />
                        <meshStandardMaterial color="#44484d" />
                    </mesh>

                    {/* Upper arm */}
                    <mesh position={[0.3, 0.71, z]} rotation={[0, 0, 0.9]}>
                        <boxGeometry args={[0.1, 0.29, 0.1]} />
                        <meshStandardMaterial color={color} />
                    </mesh>

                    {/* Forearm */}
                    <mesh position={[0.4, 0.46, z]} rotation={[0, 0, -0.3]}>
                        <boxGeometry args={[0.09, 0.27, 0.09]} />
                        <meshStandardMaterial color="#b7babf" />
                    </mesh>

                    {/* Boot */}
                    <mesh position={[0.04, -0.25, z]}>
                        <boxGeometry args={[0.22, 0.09, 0.13]} />
                        <meshStandardMaterial color="#222529" />
                    </mesh>
                </group>
            ))}
        </group>
    );
}

export default memo(BikeRider);