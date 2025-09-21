import React from "react";
import { type Phase } from "../lib/pomodoro";

type Props = {
  expanded: boolean;
  phase: Phase;
  remainingText: string;
  onStartPause: () => void;
  running: boolean;
  onReset: () => void;
  completedToday: number;
  background?: React.ReactNode;
  grain?: React.ReactNode;
};

export default function DropPanel({
  expanded,
  phase,
  remainingText,
  onStartPause,
  running,
  onReset,
  completedToday,
  background,
  grain
}: Props) {
  return (
    <div
      className={`relative mx-auto mt-6 w-[560px] max-w-[92vw] transition-all duration-300 ${
        expanded ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2 pointer-events-none"
      }`}
    >
      <div className="relative overflow-hidden rounded-[24px] shadow-soft">
        {background}
        {grain}
        <div className="relative z-10 p-8 text-asphalt/90">
          <div className="mb-2 text-lg font-semibold">
            {phase === "focus" ? "Focus Time" : phase === "break" ? "Break" : "Long Break"}
          </div>
          <div className="mb-6 text-center text-6xl font-semibold tabular-nums tracking-wide">
            {remainingText}
          </div>
          <div className="flex items-center justify-center gap-6">
            <button
              onClick={onStartPause}
              className="rounded-full bg-white/80 px-4 py-2 font-medium text-asphalt hover:bg-white"
            >
              {running ? "Pause" : "Start"}
            </button>
            <button
              onClick={onReset}
              className="rounded-full bg-white/50 px-4 py-2 text-asphalt/80 hover:bg-white/70"
            >
              Reset
            </button>
          </div>
          <div className="mt-8 text-center text-sm text-asphalt/60">
            {completedToday} pomodoros completed today
          </div>
        </div>
      </div>
    </div>
  );
}