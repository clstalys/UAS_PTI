import React from "react";
import StatusBar from "./StatusBar";
import { useGameStatus } from "../utils/script";
import "./statusbar.css";

const BeachPage = () => {
  const { status, setStatus } = useGameStatus();
  const activities = getBeachActivities((changes) =>
    setStatus((prev) => ({
      ...prev,
      ...Object.keys(changes).reduce((acc, key) => {
        acc[key] = Math.max(0, prev[key] + changes[key]);
        return acc;
      }, {}),
    }))
  );

  return (
    <div className="beach-container">
      <StatusBar />

      <section>
        <h3>Pasir</h3>
        <button onClick={activities.playSand}>Bermain Pasir</button>
        <button onClick={activities.sunbathe}>Berjemur</button>
        <button onClick={activities.sightseeing}>Berwisata</button>
      </section>

      <section>
        <h3>Toko</h3>
        <button onClick={activities.buyDrink}>Beli Minuman</button>
        <button onClick={activities.buyFood}>Beli Makanan</button>
      </section>

      <section>
        <h3>Laut</h3>
        <button onClick={activities.swim}>Berenang</button>
      </section>

      <section>
        <h3>Hotel</h3>
        <button onClick={activities.sleep}>Tidur</button>
        <button onClick={activities.bath}>Mandi</button>
      </section>
    </div>
  );
};

export default BeachPage;
