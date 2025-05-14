import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/gameover.css";

const GameOverPage = () => {
  const navigate = useNavigate();

  const restartGame = () => {
    // Reset logic bisa kamu tambahkan di sini
    navigate("/game"); // ganti dengan route halaman game utama
  };

  const exitGame = () => {
    navigate("/"); // misalnya balik ke halaman utama
  };

  return (
    <div id="gameOverContainer">
      <h1 id="gameOverText">GAME OVER</h1>
      <div className="button-container">
        <button className="btn" onClick={restartGame}>
          Main Lagi
        </button>
        <button className="btn" onClick={exitGame}>
          Keluar
        </button>
      </div>
    </div>
  );
};

export default GameOverPage;
