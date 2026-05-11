import { useEffect, useState } from "react";
import "./style.css";
import alarmSound from "./alarm.mp3";


function App() {
  // DIGITAL CLOCK
  const [time, setTime] = useState(new Date());
  const [activeTab, setActiveTab] = useState("clock");

  // TIMER STATES
  const [minutes, setMinutes] = useState("");
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [message, setMessage] = useState("");

  // LIVE CLOCK
  useEffect(() => {
    const clockInterval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(clockInterval);
  }, []);

  // COUNTDOWN TIMER
  useEffect(() => {
    let timerInterval;

    if (isRunning && secondsLeft > 0) {
      timerInterval = setInterval(() => {
        setSecondsLeft((prev) => prev - 1);
      }, 1000);
    }

    if (secondsLeft === 0 && isRunning) {
      setIsRunning(false);
      setMessage("Time's up!");
      // Play alarm sound
      const audio = new Audio(alarmSound);
      audio.play();
    }

    return () => clearInterval(timerInterval);
  }, [isRunning, secondsLeft]);

  // START TIMER
  const startTimer = () => {
    if (!minutes || minutes <= 0) {
      setMessage("Please enter a valid number");
      return;
    }

    if (secondsLeft === 0) {
      setSecondsLeft(Number(minutes) * 60);
    }

    setMessage("");
    setIsRunning(true);
  };

  // PAUSE TIMER
  const pauseTimer = () => {
    setIsRunning(false);
  };

  // RESET TIMER
  const resetTimer = () => {
    setIsRunning(false);
    setSecondsLeft(0);
    setMinutes("");
    setMessage("");
  };

  // FORMAT TIME
  const formatTime = () => {
    const mins = Math.floor(secondsLeft / 60);
    const secs = secondsLeft % 60;

    return `${String(mins).padStart(2, "0")}:${String(
      secs
    ).padStart(2, "0")}`;
  };

 return (
  <div className="container">

    <div className="tabs">
      <button onClick={() => setActiveTab("clock")}>
        Clock
      </button>

      <button onClick={() => setActiveTab("timer")}>
        Timer
      </button>
    </div>

    {/* DIGITAL CLOCK */}
    {activeTab === "clock" && (
      <div className="card">
        <h1>Digital Clock</h1>

        <div className="time">
          {time.toLocaleTimeString()}
        </div>
      </div>
    )}

    {/* COUNTDOWN TIMER */}
    {activeTab === "timer" && (
      <div className="card">
        <h1>Countdown Timer</h1>

        <input
          type="number"
          min="1"
          placeholder="Enter minutes"
          value={minutes}
          onChange={(e) => setMinutes(e.target.value)}
          className="input"
        />

        <div className="time">
          {formatTime()}
        </div>

        <div className="buttons">
          <button onClick={startTimer}>
            Start
          </button>

          <button onClick={pauseTimer}>
            Pause
          </button>

          <button onClick={resetTimer}>
            Reset
          </button>
        </div>

        <p className="message">{message}</p>
      </div>
    )}
  </div>
);
}

export default App;
        