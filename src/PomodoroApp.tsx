import { useEffect, useMemo, useState } from "react";
import "./styles.css";
import Background from "./components/Background";
import GrainOverlay from "./components/GrainOverlay";
import NotchBar from "./components/NotchBar";
import DropPanel from "./components/DropPanel";
import {
  createState,
  type PomodoroState,
  start,
  pause,
  reset,
  setPhase,
  tick,
  progress,
} from "./lib/pomodoro";

function format(s: number): string {
  const m = Math.floor(s / 60);
  const ss = s % 60;
  return `${m.toString().padStart(2, "0")}:${ss.toString().padStart(2, "0")}`;
}

export default function PomodoroApp() {
  const [state, setState] = useState<PomodoroState>(() => createState());
  const [expanded, setExpanded] = useState(false);

  // ticker
  useEffect(() => {
    const id = setInterval(() => setState((s) => tick(s)), 1000);
    return () => clearInterval(id);
  }, []);

  const pct = useMemo(() => progress(state), [state]);
  const remainingText = format(state.remaining);

  return (
    <div className="min-h-screen py-16">
      {/* Collapsed strip */}
      <NotchBar
        phase={state.phase}
        remainingText={remainingText}
        pct={pct}
        onPhaseChange={(p) => setState((s) => setPhase(s, p))}
        onToggleExpand={() => setExpanded((e) => !e)}
      />

      {/* Expanded panel */}
      <DropPanel
        expanded={expanded}
        phase={state.phase}
        remainingText={remainingText}
        onStartPause={() => setState((s) => (s.running ? pause(s) : start(s)))}
        running={state.running}
        onReset={() => setState((s) => reset(s))}
        completedToday={state.completedToday}
        background={
          <Background
            // replace with your own loop (mp4/gif). If omitted, it will show only the pastel overlay.
            videoSrc="/src/assets/sample.mp4"
          />
        }
        grain={<GrainOverlay />}
      />
    </div>
  );
}