const BASE_JUMP = {
  height: 0.50,
  cooldown: 0.35,
};

export const JUMP_CONFIGS = {
  trialsBike: { ...BASE_JUMP, height: 0.85 },
  mountainBike: { ...BASE_JUMP, height: 0.75 },
  dirtBike: { ...BASE_JUMP, height: 0.65 },
  streetFighter: { ...BASE_JUMP, height: 0.40 },
  quadATV: { ...BASE_JUMP, height: 0.30 },
  sportsBike: { ...BASE_JUMP, height: 0.25 },
  cruiser: { ...BASE_JUMP, height: 0.15 },
};

export function getJumpConfig(id) {
  return JUMP_CONFIGS[id] ?? BASE_JUMP;
}