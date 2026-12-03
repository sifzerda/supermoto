import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Vector3 } from "three";

const CAMERA_DISTANCE = 13;
const CAMERA_HEIGHT = 3.8;
const LOOK_AHEAD = 2.5;
const FOLLOW_SPEED = 4;

export default function SideCamera({ bikeRef }) {
  const camera = useThree((state) => state.camera);
  const target = useRef(new Vector3());
  const initialized = useRef(false);

  useFrame((_, delta) => {
    const position = bikeRef.current?.translation();
    if (!position || ![position.x, position.y, position.z].every(Number.isFinite)) return;

    const { x, y } = position;
    const targetY = Math.max(1.8, y);
    target.current.set(x + LOOK_AHEAD, targetY + CAMERA_HEIGHT, CAMERA_DISTANCE);

    if (!initialized.current) {
      camera.position.copy(target.current);
      initialized.current = true;
    } else {
      camera.position.lerp(target.current, 1 - Math.exp(-FOLLOW_SPEED * delta));
    }

    camera.lookAt(camera.position.x, camera.position.y - CAMERA_HEIGHT, 0);
  });

  return null;
}
