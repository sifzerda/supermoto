// src/store/useLabStore.js
import { create } from "zustand";

const DEFAULT_SETTINGS = {
  torqueMultiplier: 1.40,
  reactionTorqueMultiplier: 0.60,
  frictionMultiplier: 0.30,
  climbingFrictionMultiplier: 0.90,
  leanMultiplier: 1.30,
  brakeMultiplier: 1,
  jumpMultiplier: 1,
  adaptiveTraction: true,
};

const DEFAULT_DIAGNOSTICS = {
  speed: 0,
  verticalSpeed: 0,
  angle: 0,
  angularSpeed: 0,

  frontWheelRPM: 0,
  rearWheelRPM: 0,

  chassisMass: 0,
  frontWheelMass: 0,
  rearWheelMass: 0,
  totalMass: 0,

  riderLean: 0,
  riderOffsetX: 0,
  riderOffsetY: 0,
  centreOfMassX: 0,
  centreOfMassY: 0,

  x: 0,
  y: 0,
  z: 0,

  engineRPM: 0,
  throttle: 0,
  clutch: 0,
  gear: 1,
  driveTorque: 0,
  cadence: 0,
  freewheeling: false,
};

const PARAMETER_LIMITS = {
  torqueMultiplier: [0.25, 2],
  reactionTorqueMultiplier: [0, 1],
  frictionMultiplier: [0.05, 2],
  climbingFrictionMultiplier: [0.25, 2],
  leanMultiplier: [0, 2],
  brakeMultiplier: [0.25, 2],
  jumpMultiplier: [0, 3],
};

const useLabStore = create((set) => ({
  ...DEFAULT_SETTINGS,

  diagnostics: { ...DEFAULT_DIAGNOSTICS },

  setAdaptiveTraction: (enabled) => set({
    adaptiveTraction: Boolean(enabled),
  }),

  setParameter: (name, value) => {
    if (!Object.hasOwn(PARAMETER_LIMITS, name) || !Number.isFinite(value)) return;

    const [min, max] = PARAMETER_LIMITS[name];

    set({
      [name]: Math.max(min, Math.min(value, max)),
    });
  },

  setDiagnostics: (diagnostics) => set({ diagnostics }),

  resetDiagnostics: () => set({
    diagnostics: { ...DEFAULT_DIAGNOSTICS },
  }),

  resetSettings: () => set({
    ...DEFAULT_SETTINGS,
  }),
}));

export default useLabStore;