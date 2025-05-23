import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useGameStatus } from "../utils/GameStatusProvider";
import { getTimeClass } from "../utils/script";
import "../styles/gameover.css";
import gameover from "../components/background/gameover.png";

const GameOverPage = () => {
  const { status, changeStatus } = useGameStatus(); // ✅ tambahkan status
  const navigate = useNavigate();

  useEffect(() => {
    changeStatus({ weather: "clear", activity: "idle" });
  }, [changeStatus]);

  const restartGame = () => {
    navigate("/");
  };

  const exitGame = () => {
    alert("Terima kasih telah bermain!");
  };

  return (
    <div
      className={getTimeClass(status?.time)}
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
