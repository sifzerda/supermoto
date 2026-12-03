// src/App.jsx
import { lazy, Suspense } from "react";
import { ArrowLeft } from "lucide-react";

import MainMenu from "./ui/MainMenu";
import GameCanvas from "./components/GameCanvas";
import HUD from "./ui/HUD";

import useKeyboardControls from "./controls/useKeyboardControls";
import useGameStore, { GAME_MODE } from "./store/useGameStore";

const BikeLab = import.meta.env.DEV
  ? lazy(() => import("./lab/BikeLab"))
  : null;

function Gameplay({ isLab }) {
  const setMode = useGameStore((s) => s.setMode);

  return (
    <div className="flex h-full w-full overflow-hidden">
      <div
        className="relative min-w-0 flex-1"
        onPointerDown={(event) => {
          if (event.target instanceof HTMLCanvasElement) {
            document.activeElement?.blur();
          }
        }}
      >
        <GameCanvas />

        {!isLab && <HUD />}

        {isLab && (
          <button
            onClick={() => setMode(GAME_MODE.MENU)}
            className="absolute left-4 top-4 flex items-center gap-2 rounded bg-black/70 p-3 text-sm"
          >
            <ArrowLeft size={16} />
            Menu
          </button>
        )}
      </div>

      {isLab && BikeLab && (
        <Suspense fallback={null}>
          <BikeLab />
        </Suspense>
      )}
    </div>
  );
}

export default function App() {
  const mode = useGameStore((s) => s.mode);

  useKeyboardControls();

  return (
    <div className="h-full w-full overflow-hidden bg-zinc-950 text-white">
      {mode === GAME_MODE.MENU
        ? <MainMenu />
        : <Gameplay isLab={mode === GAME_MODE.LAB} />
      }
    </div>
  );
}