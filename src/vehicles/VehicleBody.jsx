// src/vehicles/VehicleBody.jsx
import { memo } from "react";
import FrameBeam from "./parts/FrameBeam";
import { BODY_LAYOUTS } from "./configs/bodyLayouts";

function PartBox({ position, size, color, metalness = 0.2, rotation = [0, 0, 0] }) {
  return (
    <mesh position={position} rotation={rotation} castShadow receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} metalness={metalness} roughness={0.65} />
    </mesh>
  );
}

function Engine({ config, layout }) {
  return (
    <group>
      <PartBox position={[-0.05, -0.08, 0]} size={layout.engineSize} color="#555b60" metalness={0.65} />

      {Array.from({ length: 5 }, (_, index) => (
        <PartBox
          key={index}
          position={[-0.05, -0.05 + index * 0.035, 0]}
          size={[layout.engineSize[0] * 0.85, 0.018, layout.engineSize[2] + 0.035]}
          color="#858b90"
          metalness={0.7}
        />
      ))}
    </group>
  );
}

function Exhaust({ config }) {
  const cruiser = config.bodyType === "cruiser";
  const z = config.chassisSize[2] / 2 + 0.04;

  return (
    <group>
      <FrameBeam start={[0.12, -0.04]} end={[-0.15, -0.23]} thickness={0.035} color="#a4aab0" z={z} />

      <FrameBeam
        start={[-0.15, -0.23]}
        end={[-config.wheelbase * 0.46, cruiser ? -0.23 : 0.04]}
        thickness={cruiser ? 0.065 : 0.05}
        color="#92989e"
        z={z}
      />
    </group>
  );
}

function Pedals({ layout }) {
  return (
    <group position={[layout.bottom[0], layout.bottom[1], 0]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.10, 0.10, 0.025, 20]} />
        <meshStandardMaterial color="#8c9296" metalness={0.7} />
      </mesh>

      {[-1, 1].map((side) => (
        <group key={side}>
          <FrameBeam start={[0, 0]} end={[0, side * 0.15]} thickness={0.016} color="#777d83" z={side * 0.09} />
          <PartBox position={[0, side * 0.15, side * 0.15]} size={[0.10, 0.025, 0.11]} color="#292929" />
        </group>
      ))}
    </group>
  );
}

function QuadBodywork({ config }) {
  const half = config.wheelbase / 2;

  return (
    <group>
      <PartBox position={[0, 0.09, 0]} size={[1.32, 0.20, 0.73]} color={config.color} />

      {[-half, half].map((x) => (
        <PartBox key={x} position={[x, 0.19, 0]} size={[0.58, 0.12, 1.23]} color={config.color} />
      ))}

      <PartBox position={[0.65, 0.10, 0]} size={[0.08, 0.13, 0.58]} color="#33383d" />
    </group>
  );
}

function SportsFairing({ config }) {
  return (
    <group>
      <PartBox position={[0.29, 0.13, 0]} size={[0.70, 0.42, 0.46]} rotation={[0, 0, -0.15]} color={config.color} />

      <PartBox position={[0.48, 0.39, 0]} size={[0.25, 0.24, 0.34]} rotation={[0, 0, 0.45]} color={config.color} />

      <PartBox position={[0.41, 0.56, 0]} size={[0.24, 0.04, 0.30]} rotation={[0, 0, 0.65]} color="#353c48" />
    </group>
  );
}

function VehicleBody({ config }) {
  const layout = BODY_LAYOUTS[config.bodyType] ?? BODY_LAYOUTS.trials;
  const { parts, color, wheelbase, axleY } = config;

  const half = wheelbase / 2;
  const rearAxle = [-half, axleY];
  const frontAxle = [half, axleY];

  const bicycle = config.bodyType === "bicycle";
  const cruiser = config.bodyType === "cruiser";
  const quad = config.bodyType === "quad";

  const thickness = bicycle ? 0.022 : 0.045;

  return (
    <group>
      <FrameBeam start={layout.rear} end={layout.head} thickness={thickness} color={color} />
      <FrameBeam start={layout.head} end={layout.bottom} thickness={thickness} color={color} />
      <FrameBeam start={layout.bottom} end={layout.rear} thickness={thickness} color={color} />

      <FrameBeam start={rearAxle} end={layout.bottom} thickness={thickness} color="#92989e" />
      <FrameBeam start={rearAxle} end={layout.rear} thickness={thickness * 0.7} color={color} />

      {/* Front forks */}
      {[-0.055, 0.055].map((z) => (
        <FrameBeam key={z} start={frontAxle} end={layout.head} thickness={bicycle ? 0.025 : 0.038} color="#b4b9be" z={z} />
      ))}

      <FrameBeam start={layout.head} end={layout.handlebar} thickness={0.035} color="#989da3" />

      {parts.handlebars && (
        <PartBox
          position={[...layout.handlebar, 0]}
          size={[0.045, 0.045, cruiser ? 0.82 : quad ? 0.75 : 0.65]}
          color="#35393d"
        />
      )}

      {parts.engine && <Engine config={config} layout={layout} />}

      {parts.fuelTank && (
        <PartBox position={layout.tank} size={layout.tankSize} color={color} />
      )}

      {parts.seat && (
        <PartBox position={layout.seat} size={layout.seatSize} color="#242629" />
      )}

      {bicycle && (
        <FrameBeam start={layout.rear} end={layout.seat} thickness={0.018} color="#a0a5aa" />
      )}

      {parts.exhaust && <Exhaust config={config} />}

      {parts.pedals ? (
        <Pedals layout={layout} />
      ) : (
        <PartBox position={layout.pegs} size={[0.13, 0.045, quad ? 0.83 : 0.48]} color="#73787d" />
      )}

      {parts.mudguards && !quad && (
        <>
          <PartBox
            position={[-half, axleY + config.rearWheelRadius + 0.07, 0]}
            size={[0.43, 0.045, config.rearWheelWidth + 0.08]}
            color={color}
          />

          <PartBox
            position={[half, axleY + config.frontWheelRadius + 0.07, 0]}
            size={[0.43, 0.045, config.frontWheelWidth + 0.08]}
            color={color}
          />
        </>
      )}

      {quad && <QuadBodywork config={config} />}

      {parts.fairing && <SportsFairing config={config} />}
    </group>
  );
}

export default memo(VehicleBody);