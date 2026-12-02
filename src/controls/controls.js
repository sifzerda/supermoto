// Controls state and key mapping for the game
export const controls = {
  accelerate: false,
  brake: false,
  leanBack: false,
  leanForward: false,
  rearBrake: false,
};

export const KEY_MAP = {
  KeyW: "accelerate",
  ArrowUp: "accelerate",

  KeyS: "brake",
  ArrowDown: "brake",

  KeyA: "leanBack",
  ArrowLeft: "leanBack",

  KeyD: "leanForward",
  ArrowRight: "leanForward",

  Space: "rearBrake",
};

export function resetControls() {
  Object.keys(controls).forEach((key) => {
    controls[key] = false;
  });
}