// src/ui/HUD.jsx
import { RotateCcw, Pause, Play, Bug } from "lucide-react";
import useGameStore, { GAME_STATUS } from "../store/useGameStore";

function formatTime(value) {
  const minutes = Math.floor(value / 60);
  const seconds = Math.floor(value % 60);
  const tenths = Math.floor((value * 10) % 10);

  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}.${tenths}`;
}

function Timer() {
  const elapsedTime = useGameStore((state) => state.elapsedTime);

  return (
    <div className="text-center">
      <div className="text-xs tracking-widest text-zinc-400">TIME</div>

      <div className="font-mono text-2xl font-bold tabular-nums">
        {formatTime(elapsedTime)}
      </div>
    </div>
  );
}

function FaultCounter() {
  const faults = useGameStore((state) => state.faults);

  return (
    <div className="text-center">
      <div className="text-xs tracking-widest text-zinc-400">FAULTS</div>

      <div className="font-mono text-2xl font-bold text-yellow-400">
        {String(faults).padStart(2, "0")}
      </div>
    </div>
  );
}

function ActionButtons() {
  const status = useGameStore((state) => state.status);
  const debug = useGameStore((state) => state.debug);

  const restartCourse = useGameStore((state) => state.restartCourse);
  const pauseGame = useGameStore((state) => state.pauseGame);
  const resumeGame = useGameStore((state) => state.resumeGame);
  const toggleDebug = useGameStore((state) => state.toggleDebug);

  const paused = status === GAME_STATUS.PAUSED;

  const buttonClass = "rounded bg-white/10 p-2 hover:bg-white/20 transition";

  return (
    <div className="pointer-events-auto flex gap-2">
      <button
        className={buttonClass}
        onClick={paused ? resumeGame : pauseGame}
        disabled={status === GAME_STATUS.READY}
        title="Pause / Resume"
        aria-label="Pause or resume"
      >
        {paused ? <Play size={20} /> : <Pause size={20} />}
      </button>

      <button
        className={buttonClass}
        onClick={restartCourse}
        title="Restart (R)"
        aria-label="Restart course"
      >
        <RotateCcw size={20} />
      </button>

      <button
        className={`${buttonClass} ${debug ? "text-yellow-400" : ""}`}
        onClick={toggleDebug}
        title="Physics debug (F)"
        aria-label="Toggle physics debugging"
      >
        <Bug size={20} />
      </button>
    </div>
  );
}

function StatusMessage() {
  const status = useGameStore((state) => state.status);

  if (status === GAME_STATUS.READY) {
    return (
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 rounded bg-black/60 px-6 py-3 text-center">
        Press W or ↑ to start
      </div>
    );
  }

  if (status === GAME_STATUS.PAUSED) {
    return (
      <div className="absolute inset-0 grid place-items-center bg-black/40">
        <div className="text-4xl font-bold tracking-widest">
          PAUSED
        </div>
      </div>
    );
  }

  return null;
}

export default function HUD() {
  return (
    <div className="pointer-events-none absolute inset-0">
      <StatusMessage />

      <header className="absolute inset-x-0 top-0 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 bg-black/70 px-6 py-4">
        <div>
          <div className="text-xs tracking-widest text-zinc-400">
            COURSE 01
          </div>

          <div className="text-lg font-bold tracking-wide">
            TRAINING ARENA
          </div>
        </div>

        <div className="flex items-center gap-10">
          <Timer />
          <FaultCounter />
        </div>

        <ActionButtons />
      </header>

      <footer className="absolute inset-x-0 bottom-0 flex flex-wrap justify-center gap-x-6 gap-y-2 bg-black/60 px-4 py-3 text-xs text-zinc-300">
        <span>W / ↑ Accelerate</span>
        <span>S / ↓ Brake</span>
        <span>A / ← Lean back</span>
        <span>D / → Lean forward</span>
        <span>Space Rear brake</span>
        <span>R Restart</span>
        <span>F Debug</span>
      </footer>
    </div>
  );
}