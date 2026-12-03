// BikeLab.jsx
import { Bug, FlaskConical, RotateCcw, Pause, Play } from "lucide-react";
import BikeSelector from "../ui/BikeSelector";
import LabControls from "./LabControls";
import useLabStore from "../store/useLabStore";
import useGameStore, { GAME_STATUS } from "../store/useGameStore";

const BUTTON_CLASS = "flex flex-1 items-center justify-center gap-2 rounded bg-white/10 p-2 hover:bg-white/20";

function LabActions() {
    const status = useGameStore((s) => s.status);
    const debug = useGameStore((s) => s.debug);
    const restart = useGameStore((s) => s.restartCourse);
    const pause = useGameStore((s) => s.pauseGame);
    const resume = useGameStore((s) => s.resumeGame);
    const toggleDebug = useGameStore((s) => s.toggleDebug);

    const paused = status === GAME_STATUS.PAUSED;

    return (
        <div className="flex gap-2">
            <button onClick={restart} className={BUTTON_CLASS} aria-label="Restart">
                <RotateCcw size={16} />
            </button>

            <button onClick={paused ? resume : pause} className={BUTTON_CLASS} aria-label={paused ? "Resume" : "Pause"}>
                {paused ? <Play size={16} /> : <Pause size={16} />}
            </button>

            <button onClick={toggleDebug} className={`${BUTTON_CLASS} ${debug ? "text-yellow-400" : ""}`} aria-label="Toggle colliders">
                <Bug size={16} />
            </button>
        </div>
    );
}

function DiagnosticRow({ label, value, unit = "" }) {
    return (
        <div className="flex justify-between gap-3 text-xs">
            <span className="text-zinc-400">{label}</span>

            <span className="font-mono tabular-nums">
                {value} <span className="text-zinc-500">{unit}</span>
            </span>
        </div>
    );
}

function DiagnosticSection({ title, rows }) {
    return (
        <section className="flex flex-col gap-2 border-t border-white/10 pt-4">
            <h3 className="mb-1 text-xs font-bold tracking-widest text-zinc-400">
                {title}
            </h3>

            {rows.map(([label, value, unit]) => (
                <DiagnosticRow key={label} label={label} value={value} unit={unit} />
            ))}
        </section>
    );
}

function Diagnostics() {
    const data = useLabStore((s) => s.diagnostics);

    const format = (value, decimals = 1) => Number(value ?? 0).toFixed(decimals);

    const motion = [
        ["Speed", format(data.speed), "km/h"],
        ["Vertical speed", format(data.verticalSpeed, 2), "m/s"],
        ["Angle", format(data.angle), "deg"],
        ["Angular speed", format(data.angularSpeed), "deg/s"],
        ["Front wheel", format(data.frontWheelRPM, 0), "RPM"],
        ["Rear wheel", format(data.rearWheelRPM, 0), "RPM"],
    ];

    const mass = [
        ["Chassis + rider", format(data.chassisMass), "kg"],
        ["Front axle", format(data.frontWheelMass), "kg"],
        ["Rear axle", format(data.rearWheelMass), "kg"],
        ["Total mass", format(data.totalMass), "kg"],
    ];

    const drivetrain = [
        ["Engine RPM", format(data.engineRPM, 0), "RPM"],
        ["Throttle", format((data.throttle ?? 0) * 100, 0), "%"],
        ["Clutch", format((data.clutch ?? 0) * 100, 0), "%"],
        ["Gear", data.gear ?? 1, ""],
        ["Drive torque", format(data.driveTorque), "Nm"],
        ["Pedal cadence", format(data.cadence, 0), "RPM"],
        ["Freewheeling", data.freewheeling ? "Yes" : "No", ""],
    ];

    const position = [
        ["X", format(data.x, 2), "m"],
        ["Y", format(data.y, 2), "m"],
        ["Z", format(data.z, 2), "m"],
    ];

    const balance = [
        ["Rider lean", format((data.riderLean ?? 0) * 100, 0), "%"],
        ["Rider shift X", format(data.riderOffsetX, 3), "m"],
        ["Rider shift Y", format(data.riderOffsetY, 3), "m"],
        ["Chassis COM X", format(data.centreOfMassX, 3), "m"],
        ["Chassis COM Y", format(data.centreOfMassY, 3), "m"],
    ];

    return (
        <>
            <DiagnosticSection title="MOTION" rows={motion} />
            <DiagnosticSection title="MASS" rows={mass} />
            <DiagnosticSection title="DRIVETRAIN" rows={drivetrain} />
            <DiagnosticSection title="POSITION" rows={position} />
            <DiagnosticSection title="BALANCE" rows={balance} />
        </>
    );
}

export default function BikeLab() {
    return (
        <aside className="flex h-full w-72 shrink-0 flex-col gap-5 overflow-y-auto border-l border-white/10 bg-zinc-950 p-4">
            <header>
                <div className="flex items-center gap-2 font-bold">
                    <FlaskConical size={19} className="text-yellow-400" />
                    Bike Testing Lab
                </div>

                <p className="mt-1 text-xs text-zinc-500">
                    Physics simulation: 120 Hz
                </p>
            </header>

            <LabActions />
            <BikeSelector />
            <LabControls />
            <Diagnostics />
        </aside>
    );
}