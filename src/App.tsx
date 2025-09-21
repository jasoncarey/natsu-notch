import { Routes, Route, Link } from "react-router-dom";
import PomodoroTimer from "./components/v0";
import PomodoroApp from "./PomodoroApp";

export default function App() {
  return (
    <div
  className="relative min-h-screen flex flex-col items-center justify-start pt-8 p-4 overflow-hidden film-grain
  bg-[url('/src/assets/test-wallpaper.jpg')] bg-cover bg-center"
>
      <nav className="p-4 flex gap-6 bg-gray-100 shadow-sm">
        <Link to="/" className="text-blue-600 hover:underline">
          V0 Mock
        </Link>
        <Link to="/pomodoro" className="text-blue-600 hover:underline">
          Pomodoro
        </Link>
      </nav>

      <Routes>
        <Route path="/" element={<PomodoroTimer />} />
        <Route path="/pomodoro" element={<PomodoroApp />} />
      </Routes>
    </div>
  );
}