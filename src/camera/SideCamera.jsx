// src/camera/SideCamera.jsx
import { useFrame, useThree } from "@react-three/fiber";
import { Vector3, MathUtils } from "three";

const targetPosition = new Vector3();
const lookPosition = new Vector3();

const CAMERA_DISTANCE = 13;
const CAMERA_HEIGHT = 3.8;
const LOOK_AHEAD = 2.5;
const FOLLOW_SPEED = 4;

export default function SideCamera({ bikeRef }) {
  const camera = useThree((state) => state.camera);

  useFrame((_, delta) => {
    const bike = bikeRef.current;

    if (!bike) return;

    const { x, y } = bike.translation();

    const targetY = Math.max(1.8, y);

    targetPosition.set(
      x + LOOK_AHEAD,
      targetY + CAMERA_HEIGHT,
      CAMERA_DISTANCE
    );

    const smoothing = 1 - Math.exp(-FOLLOW_SPEED * delta);

    camera.position.lerp(targetPosition, smoothing);

    lookPosition.set(
      camera.position.x,
      MathUtils.clamp(camera.position.y - CAMERA_HEIGHT, 1.8, 20),
      0
    );

    camera.lookAt(lookPosition);
  });

  return null;
}