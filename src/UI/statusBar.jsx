import React from "react";
import { useGameStatus } from "../utils/GameStatusProvider";
import "../styles/styleLayout.css";

const StatusBar = () => {
  const { status } = useGameStatus();
  const playerName = localStorage.getItem("playerName") || "Player";

  return (
    <>
      <div id="greetingContainer">
        <h1 id="greetingText">Selamat {playerName}!</h1>
      </div>
      <div id="dayDisplay">
        <h1>{status.day}</h1>
      </div>
      <div id="timeDisplay">{status.time}</div>

      <div className="status-container">
        <div className="status-bar">
          <div
            className="progress"
            style={{ width: status.hunger + "%" }}
          ></div>
          <span className="status-bar-text">Kenyang: {status.hunger}%</span>
        </div>
        <div className="status-bar">
          <div
            className="progress"
            style={{ width: status.happiness + "%" }}
          ></div>
          <span className="status-bar-text">Bahagia: {status.happiness}%</span>
        </div>
        <div className="status-bar">
          <div
            className="progress"
            style={{ width: status.energy + "%" }}
          ></div>
          <span className="status-bar-text">Energi: {status.energy}%</span>
        </div>
        <div className="status-bar">
          <div
            className="progress"
            style={{ width: status.hygiene + "%" }}
          ></div>
          <span className="status-bar-text">Kebersihan: {status.hygiene}%</span>
        </div>
        <div className="status-bar money-bar">
          <span className="status-bar-text">
            Uang: Rp{status.money.toLocaleString()},-
          </span>
        </div>
      </div>
    </>
  );
};

export default StatusBar;
