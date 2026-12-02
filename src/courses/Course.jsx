// src/courses/Course.jsx
import Obstacle from "../obstacles/Obstacle";

export default function Course({ course }) {
  return (
    <group>
      {course.obstacles.map((obstacle) => (
        <Obstacle key={obstacle.id} {...obstacle} />
      ))}

      <group position={course.finish}>
        <mesh position={[0, 1.5, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 3, 8]} />
          <meshStandardMaterial color="#bcbcbc" />
        </mesh>

        <mesh position={[0.55, 2.6, 0]}>
          <boxGeometry args={[1.1, 0.65, 0.08]} />
          <meshStandardMaterial color="#e5e5e5" />
        </mesh>
      </group>
    </group>
  );
}