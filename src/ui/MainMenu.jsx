// src/ui/MainMenu.jsx
import { ChevronLeft, ChevronRight, Play, FlaskConical, Weight, Zap } from "lucide-react";

import { VEHICLE_CONFIGS } from "../vehicles/configs";
import { COURSES, getCourse } from "../courses";

import useGameStore, { GAME_MODE } from "../store/useGameStore";

const VEHICLES = Object.values(VEHICLE_CONFIGS);

const ARROW_CLASS = "rounded-md border border-white/10 bg-white/5 p-3 hover:bg-white/10";

function VehicleSelection() {
  const selectedBikeId = useGameStore((s) => s.selectedBikeId);
  const selectBike = useGameStore((s) => s.selectBike);

  const index = Math.max(0, VEHICLES.findIndex((vehicle) => vehicle.id === selectedBikeId));
  const vehicle = VEHICLES[index];

  function changeVehicle(direction) {
    const next = (index + direction + VEHICLES.length) % VEHICLES.length;
    selectBike(VEHICLES[next].id);
  }

  return (
    <section>
      <h2 className="mb-2 text-xs font-bold tracking-widest text-zinc-400">
        SELECT VEHICLE
      </h2>

      <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 p-3">
        <button className={ARROW_CLASS} onClick={() => changeVehicle(-1)} aria-label="Previous vehicle">
          <ChevronLeft size={20} />
        </button>

        <div className="min-w-0 flex-1 text-center">
          <div className="mb-2 flex justify-center">
            <div className="h-3 w-3 rounded-full" style={{ backgroundColor: vehicle.color }} />
          </div>

          <h3 className="font-bold">{vehicle.name}</h3>

          <div className="mt-2 flex justify-center gap-4 text-xs text-zinc-400">
            <span className="flex items-center gap-1">
              <Weight size={13} />
              {vehicle.bikeMass} kg
            </span>

            <span className="flex items-center gap-1">
              <Zap size={13} />
              {vehicle.driveTorque} Nm
            </span>
          </div>

          <div className="mt-2 text-xs text-zinc-500">
            {index + 1} / {VEHICLES.length}
          </div>
        </div>

        <button className={ARROW_CLASS} onClick={() => changeVehicle(1)} aria-label="Next vehicle">
          <ChevronRight size={20} />
        </button>
      </div>
    </section>
  );
}

function CourseSelection() {
  const currentCourse = useGameStore((s) => s.currentCourse);
  const selectCourse = useGameStore((s) => s.selectCourse);

  return (
    <section>
      <label htmlFor="course-select" className="mb-2 block text-xs font-bold tracking-widest text-zinc-400">
        SELECT COURSE
      </label>

      <select
        id="course-select"
        value={currentCourse}
        onChange={(event) => selectCourse(Number(event.target.value))}
        className="w-full rounded-md border border-white/10 bg-zinc-800 p-3 text-sm"
      >
        {COURSES.map((course) => (
          <option key={course.id} value={course.id}>
            {String(course.id).padStart(2, "0")} — {course.name}
          </option>
        ))}
      </select>
    </section>
  );
}

function BestResult() {
  const courseId = useGameStore((s) => s.currentCourse);
  const vehicleId = useGameStore((s) => s.selectedBikeId);
  const result = useGameStore((s) => s.bestResults[`${courseId}:${vehicleId}`]);

  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-zinc-400">Best result</span>

      <span className="font-mono">
        {result ? `${result.time.toFixed(1)}s / ${result.faults} faults` : "—"}
      </span>
    </div>
  );
}

export default function MainMenu() {
  const setMode = useGameStore((s) => s.setMode);

  return (
    <main className="flex h-full items-center justify-center overflow-y-auto bg-zinc-950 p-5">
      <div className="flex w-full max-w-md flex-col gap-6">

        <header className="text-center">
          <h1 className="text-5xl font-black tracking-widest text-yellow-400">
            TRIAL BIKE
          </h1>

          <p className="mt-2 text-sm text-zinc-500">
            Motorcycle obstacle trials
          </p>
        </header>

        <VehicleSelection />
        <CourseSelection />
        <BestResult />

        <button
          onClick={() => setMode(GAME_MODE.COURSE)}
          className="flex items-center justify-center gap-2 rounded-md bg-yellow-400 p-4 font-bold text-black hover:bg-yellow-300"
        >
          <Play size={20} />
          PLAY
        </button>

        {import.meta.env.DEV && (
          <button
            onClick={() => setMode(GAME_MODE.LAB)}
            className="flex items-center justify-center gap-2 rounded-md bg-white/5 p-3 text-xs text-zinc-400 hover:bg-white/10"
          >
            <FlaskConical size={15} />
            Testing Lab
          </button>
        )}

        <footer className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs text-zinc-500">
          <span>W / S Accelerate / Brake</span>
          <span>A / D Balance</span>
          <span>Space Rear brake</span>
          <span>R Restart</span>
        </footer>

      </div>
    </main>
  );
}