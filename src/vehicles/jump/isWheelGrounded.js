import { COLLISION_GROUP } from "../configs/physics";

const WORLD_MASK = (1 << COLLISION_GROUP.WORLD) << 16;

export default function isWheelGrounded(world, body) {
  if (!body) return false;

  let grounded = false;

  for (let i = 0; i < body.numColliders(); i++) {
    const tyre = body.collider(i);

    world.contactPairsWith(tyre, (other) => {
      if (other.isSensor() || !(other.collisionGroups() & WORLD_MASK)) return;

      world.contactPair(tyre, other, (manifold, flipped) => {
        if (manifold.numSolverContacts() === 0) return;

        const normal = manifold.normal();
        const normalY = normal.y * (flipped ? 1 : -1);

        if (normalY > 0.15 && Math.abs(normal.z) < 0.5) {
          grounded = true;
        }
      });
    });

    if (grounded) break;
  }

  return grounded;
}