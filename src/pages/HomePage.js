import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/styleLayout.css";

const days = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"];

const HomePage = () => {
  const navigate = useNavigate();

  const [energy, setEnergy] = useState(50);
  const [hygiene, setHygiene] = useState(50);
  const [hunger, setHunger] = useState(50);
  const [money, setMoney] = useState(150000);
  const [gameHours, setGameHours] = useState(() =>
    parseInt(localStorage.getItem("gameHours") || "6")
  );
  const [currentDayIndex, setCurrentDayIndex] = useState(() =>
    parseInt(localStorage.getItem("currentDayIndex") || "1")
  );

  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

  const handleExit = () => {
    saveBeforeExit();
    navigate("/layout");
  };

  const sleep = () => {
    setEnergy((prev) => clamp(prev + 10, 0, 100));
    let hours = gameHours + 2;
    let dayIndex = currentDayIndex;

    if (hours >= 24) {
      hours -= 24;
      dayIndex = (dayIndex + 1) % 7;
    }

    setGameHours(hours);
    setCurrentDayIndex(dayIndex);
  };

  const bath = () => setHygiene((prev) => clamp(prev + 10, 0, 100));
  const eat = () => setHunger((prev) => clamp(prev + 5, 0, 100));
  const addMoney = () => setMoney((prev) => prev + 20000);

  useEffect(() => {
    localStorage.setItem("gameHours", gameHours);
    localStorage.setItem("currentDayIndex", currentDayIndex);
    window.addMoney = addMoney;
  }, [gameHours, currentDayIndex]);

  return (
    <div className="morning">
      <div className="status-container">
        <div className="status-bar">
          <div className="progress" style={{ width: `${hunger}%` }}></div>
          <span className="status-bar-text">Kenyang: {hunger}%</span>
        </div>
        <div className="status-bar">
          <div className="progress" style={{ width: `50%` }}></div>
          <span className="status-bar-text">Bahagia: 50%</span>
        </div>
        <div className="status-bar">
          <div className="progress" style={{ width: `${energy}%` }}></div>
          <span className="status-bar-text">Energi: {energy}%</span>
        </div>
        <div className="status-bar">
          <div className="progress" style={{ width: `${hygiene}%` }}></div>
          <span className="status-bar-text">Kebersihan: {hygiene}%</span>
        </div>
        <div className="status-bar money-bar">
          <span className="status-bar-text">
            Uang: Rp{money.toLocaleString("id-ID")},-
          </span>
        </div>
      </div>

      <button id="cleanUp" onClick={addMoney}>
        ⓘ Beres-beres Rumah
      </button>
      <button id="sleep" onClick={sleep}>
        Tidur
      </button>
      <button id="bath" onClick={bath}>
        Mandi
      </button>
      <button id="eat" onClick={eat}>
        Makan
      </button>
      <button id="exit" onClick={handleExit}>
        Kembali
      </button>

      <div id="greetingContainer">
        <h1 id="greetingText">Selamat Pagi!</h1>
      </div>

      <div id="dayDisplay">
        <h1 id="dayDisplayFix">{days[currentDayIndex]}</h1>
      </div>

      <div className="gameBody" id="timeDisplay">
        {gameHours.toString().padStart(2, "0")}:00
      </div>
    </div>
  );
};

export default HomePage;
