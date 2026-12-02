// src/store/useGameStore.js
import { create } from "zustand";

export const GAME_STATUS = {
  READY: "ready",
  PLAYING: "playing",
  PAUSED: "paused",
  CRASHED: "crashed",
  COMPLETED: "completed",
};

const initialState = {
  status: GAME_STATUS.READY,
  currentCourse: 1,
  elapsedTime: 0,
  faults: 0,
  debug: false,
  restartId: 0,
};

const useGameStore = create((set) => ({
  ...initialState,

  startGame: () => set({
    status: GAME_STATUS.PLAYING,
  }),

  pauseGame: () => set((state) => ({
    status: state.status === GAME_STATUS.PLAYING
      ? GAME_STATUS.PAUSED
      : state.status,
  })),

  resumeGame: () => set((state) => ({
    status: state.status === GAME_STATUS.PAUSED
      ? GAME_STATUS.PLAYING
      : state.status,
  })),

  setElapsedTime: (elapsedTime) => set({ elapsedTime }),

  addFault: () => set((state) => ({
    faults: state.faults + 1,
  })),

  toggleDebug: () => set((state) => ({
    debug: !state.debug,
  })),

  crash: () => set((state) => ({
    status: GAME_STATUS.CRASHED,
    faults: state.faults + 1,
  })),

  completeCourse: () => set({
    status: GAME_STATUS.COMPLETED,
  }),

  restartCourse: () => set((state) => ({
    status: GAME_STATUS.READY,
    elapsedTime: 0,
    faults: 0,
    restartId: state.restartId + 1,
  })),
}));

export default useGameStore;