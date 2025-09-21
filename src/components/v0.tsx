import { useState, useEffect, useCallback } from "react"
import {
  Play,
  Pause,
  RotateCcw,
  Sun,
  Cloud,
  ChevronDown,
  ChevronUp,
} from "lucide-react"

type TimerMode = "work" | "shortBreak" | "longBreak"
type TimerState = "idle" | "running" | "paused"

const TIMER_DURATIONS = {
  work: 25 * 60,
  shortBreak: 5 * 60,
  longBreak: 15 * 60,
}

export default function PomodoroTimer() {
  const [mode, setMode] = useState<TimerMode>("work")
  const [state, setState] = useState<TimerState>("idle")
  const [timeLeft, setTimeLeft] = useState(TIMER_DURATIONS.work)
  const [completedPomodoros, setCompletedPomodoros] = useState(0)
  const [isExpanded, setIsExpanded] = useState(false)

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`
  }

  const handleStart = () => setState("running")
  const handlePause = () => setState("paused")
  const handleReset = () => {
    setState("idle")
    setTimeLeft(TIMER_DURATIONS[mode])
  }

  const switchMode = (newMode: TimerMode) => {
    setMode(newMode)
    setState("idle")
    setTimeLeft(TIMER_DURATIONS[newMode])
  }

  const handleTimerComplete = useCallback(() => {
    setState("idle")

    if (mode === "work") {
      const newCount = completedPomodoros + 1
      setCompletedPomodoros(newCount)

      if (newCount % 4 === 0) {
        switchMode("longBreak")
      } else {
        switchMode("shortBreak")
      }
    } else {
      switchMode("work")
    }
  }, [mode, completedPomodoros])

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>

    if (state === "running" && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            handleTimerComplete()
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }

    return () => clearInterval(interval)
  }, [state, timeLeft, handleTimerComplete])

  const progress =
    ((TIMER_DURATIONS[mode] - timeLeft) / TIMER_DURATIONS[mode]) * 100

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-start pt-8 p-4 overflow-hidden film-grain">
      {/* Content */}
      <div className="relative z-10">
        <div className="relative">
          {/* Collapsed Bar (glass) */}
          <div
  className={`
    relative w-96 h-16 rounded-full overflow-hidden cursor-pointer
    bg-white/10 backdrop-blur-xl border border-white/20
    shadow-[inset_0_1px_0_rgba(255,255,255,0.45),inset_0_-6px_14px_rgba(0,0,0,0.08)]
    transition-all duration-500 ease-out
    ${isExpanded ? "opacity-90" : "hover:shadow-xl"}
  `}
  onClick={() => setIsExpanded(!isExpanded)}
>
  {/* Reflection sheen */}
  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/35 to-transparent opacity-40 pointer-events-none" />

  {/* Drifting Icon */}
  <div className="absolute inset-0 flex items-center">
    <div className="absolute flex items-center justify-center w-6 h-6 ml-4 transition-all duration-300">
      {mode === "work" ? (
        <Sun className="w-5 h-5 text-yellow-300/90 sun-drift" />
      ) : (
        <Cloud className="w-5 h-5 text-white/90 cloud-drift" />
      )}
    </div>
  </div>

  {/* Collapsed Content */}
  <div className="absolute inset-0 flex items-center justify-center">
  <div className="flex items-center gap-4 text-sm font-medium text-white/90 drop-shadow-[0_1px_1px_rgba(0,0,0,0.4)]">
                {/* Mode Tabs */}
                <div className="flex gap-1">
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      switchMode("work")
                    }}
                    className={`px-2 py-1 rounded-full text-xs transition-all duration-200 ${
                      mode === "work"
                        ? "bg-white/50 text-gray-800 shadow-sm"
                        : "text-gray-600/80 hover:text-gray-800"
                    }`}
                  >
                    Focus
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      switchMode("shortBreak")
                    }}
                    className={`px-2 py-1 rounded-full text-xs transition-all duration-200 ${
                      mode === "shortBreak"
                        ? "bg-white/50 text-gray-800 shadow-sm"
                        : "text-gray-600/80 hover:text-gray-800"
                    }`}
                  >
                    Break
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      switchMode("longBreak")
                    }}
                    className={`px-2 py-1 rounded-full text-xs transition-all duration-200 ${
                      mode === "longBreak"
                        ? "bg-white/50 text-gray-800 shadow-sm"
                        : "text-gray-600/80 hover:text-gray-800"
                    }`}
                  >
                    Long Break
                  </button>
                </div>

                {/* Timer Display */}
                <div className="font-mono text-base tracking-wider text-gray-800/90">
                  {formatTime(timeLeft)}
                </div>

                {/* Expand Indicator */}
                <div className="text-gray-600/60">
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Expanded Panel (anime webp + scrims) */}
          <div
            className={`
              absolute top-20 left-1/2 transform -translate-x-1/2
              w-80 rounded-3xl shadow-2xl overflow-hidden
              bg-white/8 backdrop-blur-2xl border border-white/15
              transition-all duration-500 ease-out origin-top
              ${isExpanded ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 -translate-y-4 pointer-events-none"}
            `}
          >
            {/* Background anime webp
            <img
              src="/src/assets/my-goddess.webp"
              alt="panel background"
              className="absolute inset-0 h-full w-full object-cover"
            /> */}
            {/* Collection row */}
<div className="flex justify-center gap-2 mt-6">
  {Array.from({ length: completedPomodoros }).map((_, i) => (
    <img
      key={i}
      src="/src/assets/fiji-bottle.png"
      alt="Fiji bottle"
      className="w-6 h-10 object-contain animate-pop"
    />
  ))}
</div>

{/* Daily goal progress */}
<div className="text-center mt-4 text-sm text-white/80">
  {completedPomodoros}/{8} bottles collected today
</div>

{/* Optional: reward gif */}
{completedPomodoros >= 8 && (
  <img
    src="/src/assets/reward.gif"
    alt="reward"
    className="mt-6 rounded-lg shadow-lg"
  />
)}
            {/* Global neutral wash for legibility */}
            <div className="absolute inset-0 bg-black/10" />
            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.14),transparent_70%)]" />
            <div className="absolute top-0 left-0 right-0 h-20 pointer-events-none bg-gradient-to-b from-white/10 to-transparent" />
            {/* Vignette to quiet edges */}
            <div
              className="absolute inset-0 pointer-events-none
              bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.18),transparent_70%)]"
            />
            {/* Local scrim behind the text block */}
            <div
              className="absolute left-0 right-0 top-16 h-40 pointer-events-none
              bg-gradient-to-b from-black/40 via-black/10 to-transparent"
            />

            <div className="relative z-10 p-8 space-y-8 text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)]">
              <div className="absolute top-4 right-6 opacity-20">
                {/* Telephone wire motif */}
                <svg width="40" height="20" viewBox="0 0 40 20" className="text-white">
                  <path d="M0 10 Q10 5 20 10 T40 10" stroke="currentColor" strokeWidth="1" fill="none" />
                  <circle cx="8" cy="8" r="1" fill="currentColor" />
                  <circle cx="32" cy="12" r="1" fill="currentColor" />
                </svg>
              </div>

              {/* Large Timer Display */}
              <div className="text-center space-y-4">
                <div className="flex items-center justify-center mb-4">
                  {mode === "work" ? (
                    <Sun className="w-8 h-8 text-yellow-300/90 mr-3" />
                  ) : (
                    <Cloud className="w-8 h-8 text-white/90 mr-3" />
                  )}
                  <h2 className="text-lg font-medium text-white/95 drop-shadow-[0_1px_1px_rgba(0,0,0,0.55)] capitalize">
                    {mode === "work"
                      ? "Focus Time"
                      : mode === "shortBreak"
                      ? "Short Break"
                      : "Long Break"}
                  </h2>
                </div>

                <div className="font-mono text-5xl tracking-wider text-white font-light drop-shadow-[0_1px_1px_rgba(0,0,0,0.6)]">
                  {formatTime(timeLeft)}
                </div>

                {/* Progress bar */}
                <div className="w-32 h-[6px] bg-white/25 rounded-full mx-auto overflow-hidden">
                <div className="h-full bg-white/85 rounded-full transition-all duration-1000 ease-out" style={{ width: `${progress}%` }} />
                  <div
                    className="h-full bg-white/80 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              {/* Controls in frosted footer */}
              <div className="mx-6 rounded-2xl border border-white/20 bg-white/8 backdrop-blur-md">
              <div className="flex items-center justify-center gap-4 p-3">
                  {state === "running" ? (
                    <button
                      onClick={handlePause}
                      className="h-12 w-12 rounded-full hover:bg-white/20 text-white transition-all duration-200"
                    >
                      <Pause className="w-6 h-6" />
                    </button>
                  ) : (
                    <button
                      onClick={handleStart}
                      className="h-12 w-12 rounded-full hover:bg-white/20 text-white transition-all duration-200"
                    >
                      <Play className="w-6 h-6" />
                    </button>
                  )}

                  <button
                    onClick={handleReset}
                    className="h-12 w-12 rounded-full hover:bg-white/20 text-white transition-all duration-200"
                  >
                    <RotateCcw className="w-6 h-6" />
                  </button>
                </div>
              </div>

              {/* Stats */}
              <div className="text-center">
                <div className="text-sm text-white/80">
                  {completedPomodoros} pomodoros completed today
                </div>
              </div>
            </div>
          </div>
          {/* /Expanded Panel */}
        </div>
      </div>
    </div>
  )
}