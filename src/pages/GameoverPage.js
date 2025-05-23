import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useGameStatus } from "../utils/GameStatusProvider";
import "../styles/gameover.css";
import gameover from "../components/background/gameover.png";

const GameOverPage = () => {
  const { changeStatus } = useGameStatus();

  useEffect(() => {
    changeStatus({ weather: "clear", activity: "idle" });
  }, []);

  const navigate = useNavigate();

  const restartGame = () => {
    navigate("/");
  };

  const exitGame = () => {
    alert("Terima kasih telah bermain!");
  };

  const getTimeClass = (timeStr) => {
    const [hours] = timeStr.split(":").map(Number);
    if (hours >= 6 && hours < 12) return "morning";
    if (hours >= 12 && hours < 16) return "afternoon";
    if (hours >= 16 && hours < 18) return "evening";
    return "night";
  };

  return (
    <div
      className={getTimeClass(status.time)}
      style={{
        backgroundImage: `url(${gameover})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        minHeight: "100vh",
        padding: "20px",
        position: "relative",
      }}
    >
      <div id="Container">
        <div id="game-over">GAME OVER</div>
        <div className="button-container">
          <button className="btn" onClick={restartGame}>
            Main Lagi
          </button>
          <button className="btn" onClick={exitGame}>
            Keluar
          </button>
        </div>
      </div>
    </div>
  );
};

export default GameOverPage;
