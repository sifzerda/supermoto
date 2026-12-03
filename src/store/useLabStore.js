// src/store/useLabStore.js
import { create } from "zustand";

const DEFAULT_SETTINGS = {
  torqueMultiplier: 1,
  frictionMultiplier: 0.30,
  leanMultiplier: 1.30,
  brakeMultiplier: 1,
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

const useLabStore = create((set) => ({
  ...DEFAULT_SETTINGS,

  diagnostics: DEFAULT_DIAGNOSTICS,

  setParameter: (name, value) => {
    if (!Object.hasOwn(DEFAULT_SETTINGS, name) || !Number.isFinite(value)) return;

    set({
      [name]: Math.max(name === "leanMultiplier" ? 0 : 0.25, Math.min(value, 2)),
    });
  },

  setDiagnostics: (diagnostics) => set({ diagnostics }),

  resetDiagnostics: () => set({
    diagnostics: DEFAULT_DIAGNOSTICS,
  }),

  resetSettings: () => set({
    ...DEFAULT_SETTINGS,
  }),
}));

export default useLabStore;