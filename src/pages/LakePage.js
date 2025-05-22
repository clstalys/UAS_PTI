import React, { useEffect } from "react";
import StatusBar from "../UI/statusBar";
import { useGameStatus } from "../utils/GameStatusProvider";
import { getGameActivities } from "../utils/script";
import "../styles/styleLayout.css";
import { useNavigate } from "react-router-dom";
import lake from "../components/background/lake.jpeg";

const LakePage = () => {
  const { status, changeStatus, updateActivity, inventory, addItem, useItem } = useGameStatus();
  const activities = getGameActivities(changeStatus, status, updateActivity, addItem, useItem, inventory);
  
  const getTimeClass = (timeStr) => {
    const [hours] = timeStr.split(":").map(Number);
    if (hours >= 6 && hours < 12) return "morning";
    if (hours >= 12 && hours < 16) return "afternoon";
    if (hours >= 16 && hours < 18) return "evening";
    return "night";
  };

  const navigate = useNavigate();

  useEffect(() => {
    changeStatus(prev => {
      const today = new Set(prev.placesToday || []);
      if (today.has("beach")) return prev; 

      return {
        ...prev,
        placesToday: [...today, "beach"], 
        placesLog: [...(prev.placesLog || []), { day: prev.day, place: "lake" }], 
      };
    });
  }, []);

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
      style={{ position: "relative", minHeight: "100vh", padding: "20px" }}
    >
      <div
        style={{
          backgroundImage: `url(${lake})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: -2,
        }}
      ></div>

      <StatusBar />

      <div className="inventory-bar">
        <h3>Inventory</h3>
        {Object.entries(inventory).filter(([item, count]) => count > 0 && item !== "already_drawn").length === 0 ? (
          <p>Kamu belum punya item</p>
        ) : (
          <ul>
            {Object.entries(inventory)
              .filter(([item, count]) => count > 0)
              .map(([item]) => (
                <li className="inventory-item" key={item}>
                  <img src={`/components/item/${item}.png`} alt={item} />
                  <span>{item}</span>
                </li>
              ))}
          </ul>
        )}
      </div>

      <div className="container">
        <div className="area" id="tepi-danau">
          <h3>Tepi Danau</h3>
          <button onClick={activities.takePhoto}>Foto</button>
          <button onClick={activities.picnic}>Piknik</button>
          <button onClick={activities.collectFlora2}>Kumpul Flora</button>
        </div>

        <div className="area" id="dermaga">
          <h3>Dermaga</h3>
          <button onClick={activities.boatRide}>Naik Perahu</button>
          <button onClick={activities.duckRide}>Main bersama Bebek</button>
        </div>

        <div className="area" id="kabin">
          <h3>Kabin</h3>
          <button onClick={activities.readBook}>Baca Buku</button>
          <button onClick={activities.sleep}>Tidur</button>
        </div>
      </div>

      <div className="nav-buttons" id="back">
        <button onClick={() => navigate("/LayoutGame")}>Keluar</button>
      </div>
    </div>
  );
};

export default LakePage;
