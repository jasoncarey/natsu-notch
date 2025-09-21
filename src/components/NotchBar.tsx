import React from "react";
import { type Phase, setPhase, progress } from "../lib/pomodoro";
import { FaSun as Sun, FaCloud as Cloud } from "react-icons/fa";
import clsx from "clsx";

type Props = {
  phase: Phase;
  remainingText: string;
  pct: number;
  onPhaseChange: (p: Phase) => void;
  onToggleExpand: () => void;
};

export default function NotchBar(props: Props) {
  const { phase, remainingText, pct, onPhaseChange, onToggleExpand } = props;

  return (
    <div className="relative mx-auto w-[760px] max-w-[92vw]">
      {/* progress halo */}
      <div
        className="absolute inset-0 rounded-pill"
        style={{
          background:
            "linear-gradient(90deg, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0) 100%)",
          mask:
            `linear-gradient(90deg, #000 ${pct * 100}%, transparent ${pct * 100}%)`,
          WebkitMask:
            `linear-gradient(90deg, #000 ${pct * 100}%, transparent ${pct * 100}%)`,
          filter: "blur(6px)"
        }}
      />
      <div className="relative flex items-center gap-4 rounded-pill bg-gradient-to-r from-[var(--grad-a)] via-[var(--grad-b)] to-[var(--grad-c)] px-5 py-3 shadow-soft">
        <span className="text-asphalt/80">
          {phase === "focus" ? <Sun className="h-5 w-5" /> : <Cloud className="h-5 w-5" />}
        </span>
        <div className="flex items-center gap-2 text-asphalt/80">
          {(["focus", "break", "long"] as Phase[]).map((p) => (
            <button
              key={p}
              onClick={() => onPhaseChange(p)}
              className={clsx(
                "px-3 py-1 rounded-full text-sm",
                phase === p
                  ? "bg-white/70 text-asphalt shadow"
                  : "hover:bg-white/30"
              )}
            >
              {p === "focus" ? "Focus" : p === "break" ? "Break" : "Long Break"}
            </button>
          ))}
        </div>
        <div className="ml-auto font-medium tracking-wide text-asphalt/80 tabular-nums">
          {remainingText}
        </div>
        <button
          onClick={onToggleExpand}
          className="text-asphalt/60 hover:text-asphalt"
          aria-label="Expand"
        >
          ⌄
        </button>
      </div>
    </div>
  );
}