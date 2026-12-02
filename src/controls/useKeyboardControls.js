// src/controls/useKeyboardControls.js
import { useEffect } from "react";
import { controls, KEY_MAP, resetControls } from "./controls";
import useGameStore, { GAME_STATUS } from "../store/useGameStore";

export default function useKeyboardControls() {
  useEffect(() => {
    const pressed = new Set();

    function updateControls() {
      resetControls();

      for (const code of pressed) {
        const action = KEY_MAP[code];

        if (action) {
          controls[action] = true;
        }
      }
    }

    function handleKeyDown(event) {
      const { code } = event;
      const state = useGameStore.getState();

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
        resetControls();
        pressed.clear();
        state.restartCourse();
      }

      if (code === "KeyF") {
        state.toggleDebug();
      }

      if (code === "Escape") {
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
      pressed.clear();
      resetControls();
      useGameStore.getState().pauseGame();
    }

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    window.addEventListener("blur", handleBlur);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      window.removeEventListener("blur", handleBlur);

      resetControls();
    };
  }, []);
}