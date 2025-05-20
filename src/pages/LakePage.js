import React, { useEffect } from "react";
import StatusBar from "../UI/statusBar";
import { useGameStatus } from "../utils/GameStatusProvider";
import { getGameActivities } from "../utils/script";
import "../styles/styleLayout.css";
import { useNavigate } from "react-router-dom";
import lake from "../components/background/lake.jpeg";

const LakePage = () => {
  const { status, changeStatus } = useGameStatus();
  const activities = getGameActivities((changes) => changeStatus(changes));

  const getTimeClass = (timeStr) => {
    const [hours] = timeStr.split(":").map(Number);
    if (hours >= 6 && hours < 12) return "morning";
    if (hours >= 12 && hours < 16) return "afternoon";
    if (hours >= 16 && hours < 18) return "evening";
    return "night";
  };

  const navigate = useNavigate();

  useEffect(() => {
    const { hunger, happiness, energy, hygiene } = status;
    if (hunger <= 0 || happiness <= 0 || energy <= 0 || hygiene <= 0) {
      alert("Karakter kamu telah mati!");
      navigate("/gameover");
    }
  }, [status, navigate]);

  return (
    <div
      className={getTimeClass(status.time)}
      style={{
        backgroundImage: `url(${lake})`,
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
        <div className="area" id="tepi-danau">
          <h3>Tepi Danau</h3>
          <button onClick={activities.takePhoto}>Foto</button>
          <button onClick={activities.picnic}>Piknik</button>
          <button onClick={activities.collectFlora}>Kumpul Flora</button>
        </div>

        <div className="area" id="dermaga">
          <h3>Dermaga</h3>
          <button onClick={activities.boatRide}>Naik Perahu</button>
          <button onClick={activities.duckRide}>Main bersama Bebek</button>
        </div>

        <div className="area" id="kabin">
          <h3>Kabin</h3>
          <button onClick={activities.readBook}>Baca Buku</button>
          <button onClick={activities.sleepCabin}>Tidur</button>
        </div>
      </div>

      <div className="nav-buttons" id="back">
        <button onClick={() => navigate("/LayoutGame")}>Keluar</button>
      </div>
    </div>
  );
};

export default LakePage;
