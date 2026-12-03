// src/ui/HUD.jsx
import { ArrowLeft, RotateCcw, Pause, Play, Bug } from "lucide-react";

import { getCourse } from "../courses";
import useGameStore, { GAME_MODE, GAME_STATUS } from "../store/useGameStore";

const BUTTON_CLASS = "rounded bg-white/10 p-2 hover:bg-white/20";

function Timer() {
  const time = useGameStore((s) => s.elapsedTime);

  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60);
  const tenths = Math.floor(time * 10) % 10;

  const formatted = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}.${tenths}`;

  return (
    <div className="text-center">
      <div className="text-xs text-zinc-400">TIME</div>
      <div className="font-mono text-xl font-bold tabular-nums">{formatted}</div>
    </div>
  );
}

function Faults() {
  const faults = useGameStore((s) => s.faults);

  return (
    <div className="text-center">
      <div className="text-xs text-zinc-400">FAULTS</div>
      <div className="font-mono text-xl font-bold text-yellow-400">
        {String(faults).padStart(2, "0")}
      </div>
    </div>
  );
}

function CourseInfo() {
  const currentCourse = useGameStore((s) => s.currentCourse);
  const course = getCourse(currentCourse);

  return (
    <div>
      <div className="text-xs text-zinc-400">
        COURSE {String(course.id).padStart(2, "0")}
      </div>

      <div className="font-bold">{course.name}</div>
    </div>
  );
}

function GameActions() {
  const status = useGameStore((s) => s.status);

  const restart = useGameStore((s) => s.restartCourse);
  const pause = useGameStore((s) => s.pauseGame);
  const resume = useGameStore((s) => s.resumeGame);
  const toggleDebug = useGameStore((s) => s.toggleDebug);

  const paused = status === GAME_STATUS.PAUSED;

  return (
    <div className="pointer-events-auto flex gap-2">
      <button onClick={restart} className={BUTTON_CLASS} aria-label="Restart course">
        <RotateCcw size={18} />
      </button>

      <button onClick={paused ? resume : pause} className={BUTTON_CLASS} aria-label={paused ? "Resume" : "Pause"}>
        {paused ? <Play size={18} /> : <Pause size={18} />}
      </button>

      {import.meta.env.DEV && (
        <button onClick={toggleDebug} className={BUTTON_CLASS} aria-label="Toggle physics debugging">
          <Bug size={18} />
        </button>
      )}
    </div>
  );
}

function GameOverlay() {
  const status = useGameStore((s) => s.status);
  const resume = useGameStore((s) => s.resumeGame);
  const restart = useGameStore((s) => s.restartCourse);
  const setMode = useGameStore((s) => s.setMode);

  if (status === GAME_STATUS.READY) {
    return (
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 rounded bg-black/60 px-5 py-3 text-sm">
        Press W or ↑ to start
      </div>
    );
  }

  const paused = status === GAME_STATUS.PAUSED;
  const crashed = status === GAME_STATUS.CRASHED;
  const completed = status === GAME_STATUS.COMPLETED;

  if (!paused && !crashed && !completed) return null;

  return (
    <div className="pointer-events-auto absolute inset-0 flex items-center justify-center bg-black/60">
      <div className="flex w-64 flex-col gap-3 rounded-lg bg-zinc-900 p-6 text-center">
        <h2 className="mb-2 text-2xl font-bold">
          {paused ? "PAUSED" : crashed ? "CRASHED" : "COURSE COMPLETE"}
        </h2>

        {completed && (
          <div className="flex justify-around">
            <Timer />
            <Faults />
          </div>
        )}

        {paused && (
          <button onClick={resume} className="rounded bg-yellow-400 p-3 font-bold text-black">
            Resume
          </button>
        )}

        <button onClick={restart} className="rounded bg-white/10 p-3 hover:bg-white/20">
          Restart
        </button>

        <button onClick={() => setMode(GAME_MODE.MENU)} className="rounded bg-white/10 p-3 hover:bg-white/20">
          Main Menu
        </button>
      </div>
    </div>
  );
}

export default function HUD() {
  const setMode = useGameStore((s) => s.setMode);

  return (
    <div className="pointer-events-none absolute inset-0">

      <header className="absolute inset-x-0 top-0 flex flex-wrap items-center justify-between gap-4 bg-black/60 px-4 py-3">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMode(GAME_MODE.MENU)}
            className={`pointer-events-auto ${BUTTON_CLASS}`}
            aria-label="Main menu"
          >
            <ArrowLeft size={18} />
          </button>

          <CourseInfo />
        </div>

        <div className="flex gap-6">
          <Timer />
          <Faults />
        </div>

        <GameActions />
      </header>

      <GameOverlay />
    </div>
  );
}