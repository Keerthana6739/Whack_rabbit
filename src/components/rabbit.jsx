import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Rabbit() {
  const navigate = useNavigate();

  const [score, setScore] = useState(0);

  const [highScore, setHighScore] = useState(
    parseInt(localStorage.getItem("highScore")) || 0
  );

  const [randomIndex, setRandomIndex] = useState(
    Math.floor(Math.random() * 9)
  );

  const [time, setTime] = useState(60);

  // Redirect after Game Over
  useEffect(() => {
    if (time === 0) {
      const timeout = setTimeout(() => {
        navigate("/");
      }, 3000);

      return () => clearTimeout(timeout);
    }
  }, [time, navigate]);

  // Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTime((prev) => {
        if (prev === 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Rabbit moves every second
  useEffect(() => {
    if (time === 0) return;

    const rabbitTimer = setInterval(() => {
      setRandomIndex((prev) => {
        let newIndex;
        do {
          newIndex = Math.floor(Math.random() * 9);
        } while (newIndex === prev);

        return newIndex;
      });
    }, 1000);

    return () => clearInterval(rabbitTimer);
  }, [time]);

  // Update High Score
  useEffect(() => {
    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem("highScore", score);
    }
  }, [score, highScore]);

  // Click Rabbit
  const handleClick = (index) => {
    if (time === 0) return;

    if (index === randomIndex) {
      const newScore = score + 100;
      setScore(newScore);

      let newIndex;
      do {
        newIndex = Math.floor(Math.random() * 9);
      } while (newIndex === randomIndex);

      setRandomIndex(newIndex);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-black p-6">
      {/* Header */}
      <div className="flex justify-between items-center max-w-5xl mx-auto mb-10">
        <div>
          <h1 className="text-3xl font-bold text-white">
            Score: {score}
          </h1>

          <h2 className="text-xl font-semibold text-yellow-400">
            High Score: {highScore}
          </h2>
        </div>

        <h1 className="text-3xl font-bold text-white">
          Time: {time}s
        </h1>
      </div>

      {/* Game Over */}
      {time === 0 ? (
        <div className="text-center mt-20">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
            Game Over!
          </h1>

          <p className="text-white text-2xl mt-4">
            Final Score: {score}
          </p>

          
        </div>
      ) : (
        <div className="flex justify-center">
          <div className="grid grid-cols-3 gap-6">
            {Array.from({ length: 9 }).map((_, index) => (
              <div
                key={index}
                onClick={() => handleClick(index)}
                className="w-28 h-28 rounded-full bg-black border-2 border-gray-700 flex items-center justify-center text-5xl cursor-pointer hover:bg-gray-800 transition-all duration-200"
              >
                {index === randomIndex ? "🐰" : ""}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Rabbit;