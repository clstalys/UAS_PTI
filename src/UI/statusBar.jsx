import React from "react";
import { useGameStatus } from "../utils/script";
import "../styles/styleLayout.css";

const StatusBar = () => {
  const { status } = useGameStatus();

  return (
    <div className="status-container">
      <div className="status-bar">
        <div className="progress" style={{ width: status.hunger + "%" }}></div>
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
        <div className="progress" style={{ width: status.energy + "%" }}></div>
        <span className="status-bar-text">Energi: {status.energy}%</span>
      </div>
      <div className="status-bar">
        <div className="progress" style={{ width: status.hygiene + "%" }}></div>
        <span className="status-bar-text">Kebersihan: {status.hygiene}%</span>
      </div>
      <div className="status-bar money-bar">
        <span className="status-bar-text">
          Uang: Rp{status.money.toLocaleString()},-
        </span>
      </div>
      <div className="status-bar time-bar">
        <span className="status-bar-text">
          {status.day} - {status.time}
        </span>
      </div>
    </div>
  );
};

export default StatusBar;
