import { useBeforePhysicsStep } from "@react-three/rapier";
import useLabStore from "../../store/useLabStore";
import { PHYSICS_STEP } from "../configs/physics";
import { TRACTION_CONFIG, getTractionMultiplier } from "./tractionConfigs";
import { getContactIncline } from "./groundDetection";

export default function useWheelTraction({ frontWheelRef, rearWheelRef, config, isLab }) {
  useBeforePhysicsStep((world) => {
    // Leave production courses unchanged while tuning in the lab.
    if (!isLab) return;
    const { frictionMultiplier: base, climbingFrictionMultiplier: climbing, adaptiveTraction } = useLabStore.getState();
    for (const ref of [frontWheelRef, rearWheelRef]) {
      const body = ref.current;
      if (!body) continue;
      for (let i = 0; i < body.numColliders(); i++) {
        const tyre = body.collider(i);
        const angle = adaptiveTraction ? getContactIncline(world, tyre) : 0;
        const target = config.wheelFriction * getTractionMultiplier(angle, base, climbing);
        const current = tyre.friction();
        const response = target > current ? TRACTION_CONFIG.gripResponse : TRACTION_CONFIG.releaseResponse;
        const next = adaptiveTraction ? target + (current - target) * Math.exp(-response * PHYSICS_STEP) : target;
        if (Math.abs(target - current) > 0.0001) tyre.setFriction(Math.abs(target - next) < 0.0001 ? target : next);
      }
    }
  });
}
