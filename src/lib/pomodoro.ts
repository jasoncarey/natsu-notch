export type Phase = "focus" | "break" | "long";
export type PomodoroState = {
  phase: Phase;
  running: boolean;
  // seconds remaining in current phase
  remaining: number;
  // configured lengths in seconds
  cfg: { focus: number; break: number; long: number; cyclesBeforeLong: number };
  completedToday: number;
  cycleCount: number; // number of completed focus phases in current set
};

export function createState(): PomodoroState {
  return {
    phase: "focus",
    running: false,
    remaining: 25 * 60,
    cfg: { focus: 25 * 60, break: 5 * 60, long: 15 * 60, cyclesBeforeLong: 4 },
    completedToday: 0,
    cycleCount: 0
  };
}

export function start(s: PomodoroState): PomodoroState {
  return { ...s, running: true };
}
export function pause(s: PomodoroState): PomodoroState {
  return { ...s, running: false };
}
export function reset(s: PomodoroState): PomodoroState {
  const t = s.cfg[s.phase];
  return { ...s, running: false, remaining: t };
}

export function tick(s: PomodoroState): PomodoroState {
  if (!s.running) return s;
  if (s.remaining > 0) return { ...s, remaining: s.remaining - 1 };

  // phase transition
  if (s.phase === "focus") {
    const nextCycle = s.cycleCount + 1;
    const longNow = nextCycle >= s.cfg.cyclesBeforeLong;
    return {
      ...s,
      phase: longNow ? "long" : "break",
      remaining: longNow ? s.cfg.long : s.cfg.break,
      running: false,
      completedToday: s.completedToday + 1,
      cycleCount: longNow ? 0 : nextCycle
    };
  } else {
    return {
      ...s,
      phase: "focus",
      remaining: s.cfg.focus,
      running: false
    };
  }
}

export function setPhase(s: PomodoroState, p: Phase): PomodoroState {
  return { ...s, phase: p, remaining: s.cfg[p], running: false };
}

export function progress(s: PomodoroState): number {
  const total = s.cfg[s.phase];
  return 1 - s.remaining / total;
}