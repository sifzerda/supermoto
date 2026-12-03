// src/controls/useKeyboardControls.js
import { useEffect } from "react";
import { controls, KEY_MAP, resetControls } from "./controls";
import useGameStore, { GAME_STATUS, GAME_MODE } from "../store/useGameStore";

function isInteractiveTarget(target) {
  return target instanceof HTMLElement && Boolean(target.closest("input, textarea, select, [contenteditable=true]"));
}

export default function useKeyboardControls() {
  useEffect(() => {
    const pressed = new Set();

    function clearInput() {
      pressed.clear();
      resetControls();
    }

    function updateControls() {
      resetControls();

      for (const code of pressed) {
        const action = KEY_MAP[code];

        if (action) controls[action] = true;
      }
    }

    function handleKeyDown(event) {
      const { code } = event;
      const state = useGameStore.getState();

      if (state.mode === GAME_MODE.MENU) return;

      if (isInteractiveTarget(event.target) && code !== "Escape") {
        return;
      }

      if (KEY_MAP[code]) {
        event.preventDefault();

        pressed.add(code);
        updateControls();

        if (state.status === GAME_STATUS.READY) {
          state.startGame();
        }
      }

      if (event.repeat) return;

      if (code === "KeyR") {
        clearInput();
        state.restartCourse();
      }

      if (code === "KeyF" && import.meta.env.DEV) {
        state.toggleDebug();
      }

      if (code === "Escape") {
        clearInput();

        if (state.status === GAME_STATUS.PAUSED) {
          state.resumeGame();
        } else {
          state.pauseGame();
        }
      }
    }

    function handleKeyUp(event) {
      pressed.delete(event.code);
      updateControls();
    }

    function handleBlur() {
      clearInput();
      useGameStore.getState().pauseGame();
    }

    function handleFocus(event) {
      if (isInteractiveTarget(event.target)) clearInput();
    }

    const unsubscribe = useGameStore.subscribe((state, previous) => {
      if (
        state.mode !== previous.mode ||
        state.restartId !== previous.restartId ||
        state.status === GAME_STATUS.PAUSED ||
        state.status === GAME_STATUS.CRASHED ||
        state.status === GAME_STATUS.COMPLETED
      ) {
        clearInput();
      }
    });

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    window.addEventListener("blur", handleBlur);
    window.addEventListener("focusin", handleFocus);

    return () => {
      unsubscribe();

      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      window.removeEventListener("blur", handleBlur);
      window.removeEventListener("focusin", handleFocus);

      clearInput();
    };
  }, []);
}