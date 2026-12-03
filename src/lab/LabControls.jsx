// src/lab/LabControls.jsx
import { RotateCcw, SlidersHorizontal } from "lucide-react";
import useLabStore from "../store/useLabStore";

function ParameterSlider({ name, label, min = 0.25, max = 2, step = 0.05 }) {
  const value = useLabStore((state) => state[name]);
  const setParameter = useLabStore((state) => state.setParameter);

  return (
    <label className="flex flex-col gap-1">
      <div className="flex justify-between text-xs">
        <span className="text-zinc-300">{label}</span>
        <span className="font-mono text-yellow-400">
          {value.toFixed(2)}x
        </span>
      </div>

      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => setParameter(name, Number(event.target.value))}
        className="w-full accent-yellow-400"
      />
    </label>
  );
}

export default function LabControls() {
  const adaptiveTraction = useLabStore((state) => state.adaptiveTraction);
  const setAdaptiveTraction = useLabStore((state) => state.setAdaptiveTraction);
  const resetSettings = useLabStore((state) => state.resetSettings);

  return (
    <section className="flex flex-col gap-4 border-t border-white/10 pt-4">
      <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-zinc-400">
        <SlidersHorizontal size={15} />
        PHYSICS TUNING
      </div>

      <ParameterSlider name="torqueMultiplier" label="Engine torque" />

      <ParameterSlider name="reactionTorqueMultiplier" label="Chassis reaction torque" min={0} max={1} />

      <ParameterSlider name="frictionMultiplier" label="Tyre friction" min={0.05} />

      <label className="flex items-center justify-between text-xs text-zinc-300">
        Adaptive climbing traction
        <input
          type="checkbox"
          checked={adaptiveTraction}
          onChange={(event) => setAdaptiveTraction(event.target.checked)}
          className="accent-yellow-400"
        />
      </label>

      {adaptiveTraction && (
        <ParameterSlider name="climbingFrictionMultiplier" label="Climbing grip" />
      )}
      <ParameterSlider name="jumpMultiplier" label="Jump strength" min={0} max={3} />
      <ParameterSlider name="leanMultiplier" label="Lean strength" min={0} />
      <ParameterSlider name="brakeMultiplier" label="Brake strength" />

      <button
        onClick={resetSettings}
        className="flex items-center justify-center gap-2 rounded bg-white/10 p-2 text-xs hover:bg-white/20"
      >
        <RotateCcw size={14} />
        Reset physics settings
      </button>
    </section>
  );
}