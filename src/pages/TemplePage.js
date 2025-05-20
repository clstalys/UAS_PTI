import React, { useEffect } from "react";
import StatusBar from "../UI/statusBar";
import { useGameStatus } from "../utils/GameStatusProvider";
import { getGameActivities } from "../utils/script";
import "../styles/styleLayout.css";
import { useNavigate } from "react-router-dom";
import kuil from "../components/background/kuil.jpg";

const TemplePage = () => {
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
        backgroundImage: `url(${kuil})`,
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
        <div className="area" id="halaman-depan">
          <h3>Halaman Depan</h3>
          <button onClick={activities.cleanTemple}>Bersihin Kuil</button>
          <button onClick={activities.ringBell}>Bunyiin Bel</button>
        </div>

        <div className="area" id="ruang-utama">
          <h3>Ruang Utama</h3>
          <button onClick={activities.pray}>Berdoa</button>
        </div>

        <div className="area" id="taman">
          <h3>Taman</h3>
          <button onClick={activities.draw}>Gambar</button>
          <button onClick={activities.enjoyScenery}>Pemandangan</button>
        </div>
      </div>

      <div className="nav-buttons" id="back">
        <button onClick={() => navigate("/LayoutGame")}>Keluar</button>
      </div>
    </div>
  );
};

export default TemplePage;
