import React from "react";
import StatusBar from "../UI/statusBar";
import { useGameStatus } from "../utils/script";
import { getGameActivities } from "../utils/script";
import "../styles/styleLayout.css";

const BeachPage = () => {
  const { status, setStatus } = useGameStatus();
  const activities = getGameActivities((changes) =>
    setStatus((prev) => ({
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
      }}
    >
      <StatusBar />

      <section>
        <h3>Area Pasir</h3>
        <button onClick={activities.playSand}>Bermain Pasir</button>
        <button onClick={activities.sunbathe}>Berjemur</button>
        <button onClick={activities.sightseeing}>Berwisata</button>
      </section>

      <section>
        <h3 className="section-vm">Vending Machine</h3>
        <button onClick={activities.buyDrink}>Beli Minuman</button>
        <button onClick={activities.buyFood}>Beli Makanan</button>
      </section>

      <section>
        <h3 className="section-laut">Area Laut</h3>
        <button onClick={activities.swim}>Berenang</button>
      </section>

      <section>
        <h3 className="section-hotel">Hotel</h3>
        <button onClick={activities.sleep}>Tidur</button>
        <button onClick={activities.bath}>Mandi</button>
      </section>
    </div>
  );
};

export default BeachPage;
