// src/App.jsx
import GameCanvas from "./components/GameCanvas";
import HUD from "./ui/HUD";
import useKeyboardControls from "./controls/useKeyboardControls";

export default function App() {
  useKeyboardControls();

  return (
    <main className="relative h-full w-full overflow-hidden bg-zinc-950">
      <GameCanvas />
      <HUD />
    </main>
  );
}