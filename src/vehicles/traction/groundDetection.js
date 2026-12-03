import { COLLISION_GROUP } from "../configs/physics";

export function getContactIncline(world, tyre) {
  let incline = 0;
  world.contactPairsWith(tyre, (other) => {
    if (other.isSensor() || !(other.collisionGroups() & ((1 << COLLISION_GROUP.WORLD) << 16))) return;
    world.contactPair(tyre, other, (manifold, flipped) => {
      if (manifold.numSolverContacts() === 0) return;
      const normal = manifold.normal();
      // Orient the normal from the surface toward the tyre.
      const sign = flipped ? 1 : -1;
      const x = normal.x * sign, y = normal.y * sign;
      // Ignore ceilings and lateral contacts outside the gameplay plane.
      if (y < -0.05 || Math.abs(normal.z) > 0.5 || Math.hypot(x, y) < 0.5) return;
      const angle = Math.atan2(Math.abs(x), Math.max(0, y)) * 180 / Math.PI;
      incline = Math.max(incline, angle);
    });
  });
  return incline;
}
