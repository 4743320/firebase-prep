// src/components/KaplanSAT/BreakScreen.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const BreakTimer = () => {
  const navigate = useNavigate();
  const [timeLeft, setTimeLeft] = useState(10 * 60); // 10 minutes in seconds

  useEffect(() => {
    if (timeLeft <= 0) {
      navigate("/math-module-1"); // auto redirect when time up
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, navigate]);

  // format mm:ss
  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <h1 className="text-2xl font-bold mb-4">Break Time</h1>
      <p className="text-lg mb-6">
        Your next module will begin in <span className="font-mono">{formatTime(timeLeft)}</span>
      </p>
      <button
        onClick={() => navigate("/math-module-1")}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
      >
        End Break →
      </button>
    </div>
  );
};

export default BreakTimer;
