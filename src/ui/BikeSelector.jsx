// src/ui/BikeSelector.jsx
import { Bike, Gauge, Weight } from "lucide-react";

import { BIKE_CONFIGS } from "../bike/bikeConfigs";
import useGameStore from "../store/useGameStore";

const bikes = Object.values(BIKE_CONFIGS);

export default function BikeSelector() {
  const selectedBikeId = useGameStore((state) => state.selectedBikeId);
  const selectBike = useGameStore((state) => state.selectBike);

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-zinc-400">
        <Bike size={15} />
        SELECT MOTORBIKE
      </div>

      {bikes.map((bike) => {
        const selected = selectedBikeId === bike.id;

        return (
          <button
            key={bike.id}
            onClick={() => selectBike(bike.id)}
            className={`rounded border p-3 text-left transition ${
              selected
                ? "border-yellow-400 bg-yellow-400/10"
                : "border-white/10 bg-white/5 hover:bg-white/10"
            }`}
          >
            <div className="flex items-center gap-2">
              <div
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: bike.color }}
              />

              <span className="text-sm font-bold">
                {bike.name}
              </span>
            </div>

            <div className="mt-1 text-xs text-zinc-400">
              {bike.description}
            </div>

            <div className="mt-2 flex gap-4 text-xs text-zinc-300">
              <span className="flex items-center gap-1">
                <Weight size={13} />
                {bike.bikeMass} kg
              </span>

              <span className="flex items-center gap-1">
                <Gauge size={13} />
                {Math.round(bike.maxSpeed * 3.6)} km/h
              </span>
            </div>
          </button>
        );
      })}
    </div>
  );
}