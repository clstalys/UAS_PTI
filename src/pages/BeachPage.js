import React, { useEffect } from "react";
import StatusBar from "../UI/statusBar";
import { useGameStatus } from "../utils/GameStatusProvider";
import { getGameActivities } from "../utils/script";
import { useNavigate } from "react-router-dom";
import "../styles/styleLayout.css";
import beach from "../components/background/beach.jpeg";

const BeachPage = () => {
  const { status, changeStatus, updateActivity, inventory, addItem, useItem} = useGameStatus();
  const activities = getGameActivities(changeStatus, status, updateActivity, addItem, useItem, inventory);
  const navigate = useNavigate();

  const getTimeClass = (timeStr) => {
    const [hours] = timeStr.split(":").map(Number);
    if (hours >= 6 && hours < 12) return "morning";
    if (hours >= 12 && hours < 16) return "afternoon";
    if (hours >= 16 && hours < 18) return "evening";
    return "night";
  };

  useEffect(() => {
    changeStatus(prev => {
      const today = new Set(prev.placesToday || []);
      if (today.has("beach")) return prev; 

      return {
        ...prev,
        placesToday: [...today, "beach"], 
        placesLog: [...(prev.placesLog || []), { day: prev.day, place: "beach" }], 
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
          backgroundImage: `url(${beach})`,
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
        <div className="area" id="pasir">
          <h3>Area Pasir</h3>
          <button onClick={activities.playSand}>Bermain Pasir</button>
          <button onClick={activities.sunbathe}>Berjemur</button>
          <button onClick={activities.sightseeing}>Berwisata</button>
        </div>

        <div className="area" id="vending-machine">
          <h3>Vending Machine</h3>
          <button onClick={activities.buyDrink}>Beli Minuman</button>
          <button onClick={activities.buyFood}>Beli Makanan</button>
        </div>

        <div className="area" id="laut">
          <h3>Area Laut</h3>
          <button onClick={activities.swim}>Berenang</button>
        </div>

        <div className="area" id="hotel">
          <h3>Hotel</h3>
          <button onClick={activities.buyTicket}>Beli Tiket Hotel</button>
          <button onClick={activities.sleepHotel}>Tidur</button>
          <button onClick={activities.bathHotel}>Mandi</button>
        </div>
      </div>

      <div className="nav-buttons" id="back">
        <button onClick={() => navigate("/LayoutGame")}>Keluar</button>
      </div>
    </div>
  );
};

export default BeachPage;
