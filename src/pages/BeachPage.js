import React from "react";
import StatusBar from "../UI/statusBar";
import { useGameStatus } from "../utils/GameStatusProvider";
import { getGameActivities } from "../utils/script";
import "../styles/styleLayout.css";

const BeachPage = () => {
  const { status, changeStatus } = useGameStatus();
  const activities = getGameActivities((changes) =>
    changeStatus((prev) => ({
      ...prev,
      ...Object.keys(changes).reduce((acc, key) => {
        acc[key] = Math.max(0, prev[key] + changes[key]);
        return acc;
      }, {}),
    }))
  );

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
        backgroundImage: 'url("https://i.imgur.com/gC5vOxn.jpeg")',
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
          <button onClick={activities.sleep}>Tidur</button>
          <button onClick={activities.bath}>Mandi</button>
        </div>
      </div>
    </div>
  );
};

export default BeachPage;
