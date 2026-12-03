// src/store/useGameStore.js
import { create } from "zustand";
import { persist } from "zustand/middleware";

import { VEHICLE_CONFIGS, DEFAULT_VEHICLE_ID } from "../vehicles/configs";
import { COURSES, DEFAULT_COURSE_ID } from "../courses";

export const GAME_STATUS = {
  READY: "ready",
  PLAYING: "playing",
  PAUSED: "paused",
  CRASHED: "crashed",
  COMPLETED: "completed",
};

export const GAME_MODE = {
  MENU: "menu",
  COURSE: "course",
  LAB: "lab",
};

function resetRun(state) {
  return {
    status: GAME_STATUS.READY,
    elapsedTime: 0,
    faults: 0,
    restartId: state.restartId + 1,
  };
}

const useGameStore = create(
  persist(
    (set) => ({
      mode: GAME_MODE.MENU,
      status: GAME_STATUS.READY,

      selectedBikeId: DEFAULT_VEHICLE_ID,
      currentCourse: DEFAULT_COURSE_ID,

      elapsedTime: 0,
      faults: 0,
      restartId: 0,
      debug: false,

      bestResults: {},

      selectBike: (selectedBikeId) => set((state) => {
        if (!Object.hasOwn(VEHICLE_CONFIGS, selectedBikeId) || state.selectedBikeId === selectedBikeId) return state;

        return { ...resetRun(state), selectedBikeId };
      }),

      selectCourse: (currentCourse) => set((state) => {
        if (!COURSES.some((course) => course.id === currentCourse)) return state;

        return { ...resetRun(state), currentCourse };
      }),

      setMode: (mode) => set((state) => {
        if (!Object.values(GAME_MODE).includes(mode) || mode === state.mode) return state;
        if (mode === GAME_MODE.LAB && !import.meta.env.DEV) return state;

        return { ...resetRun(state), mode };
      }),

      startGame: () => set((state) => ({
        status: state.mode !== GAME_MODE.MENU && state.status === GAME_STATUS.READY
          ? GAME_STATUS.PLAYING
          : state.status,
      })),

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

      restartCourse: () => set(resetRun),

      setElapsedTime: (elapsedTime) => set({ elapsedTime }),

      addFault: () => set((state) => ({
        faults: state.faults + 1,
      })),

      toggleDebug: () => {
        if (import.meta.env.DEV) {
          set((state) => ({ debug: !state.debug }));
        }
      },

      crash: () => set((state) => {
        if (state.status !== GAME_STATUS.PLAYING) return state;

        return {
          status: GAME_STATUS.CRASHED,
          faults: state.faults + 1,
        };
      }),

      completeCourse: () => set((state) => {
        if (state.mode !== GAME_MODE.COURSE || state.status !== GAME_STATUS.PLAYING) return state;

        const key = `${state.currentCourse}:${state.selectedBikeId}`;
        const previous = state.bestResults[key];

        const result = {
          time: state.elapsedTime,
          faults: state.faults,
        };

        const improved = !previous ||
          result.faults < previous.faults ||
          (result.faults === previous.faults && result.time < previous.time);

        return {
          status: GAME_STATUS.COMPLETED,
          bestResults: improved
            ? { ...state.bestResults, [key]: result }
            : state.bestResults,
        };
      }),
    }),

    {
      name: "trial-bike",

      partialize: (state) => ({
        selectedBikeId: state.selectedBikeId,
        currentCourse: state.currentCourse,
        bestResults: state.bestResults,
      }),
    }
  )
);

export default useGameStore;