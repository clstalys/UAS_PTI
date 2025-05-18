import React from "react";
import { useNavigate } from "react-router-dom";
import StatusBar from "../UI/statusBar";
import { useGameStatus } from "../utils/GameStatusProvider";
import "../styles/styleLayout.css";

const GameOverPage = () => {
  const { status } = useGameStatus();
  const navigate = useNavigate();

  const restartGame = () => {
    navigate("/game");
  };

  const exitGame = () => {
    navigate("/");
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
        backgroundImage: 'url("https://i.imgur.com/4XcFXA5.png")',
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        minHeight: "100vh",
        padding: "20px",
        position: "relative",
      }}
    >
      <StatusBar />

      <div className="container">
        <div className="area" id="game-over">
          <h1 style={{ fontSize: "3rem", color: "red" }}>GAME OVER</h1>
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
    </div>
  );
};

export default GameOverPage;
