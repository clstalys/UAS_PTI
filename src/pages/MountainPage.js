import React from "react";
import StatusBar from "./StatusBar";
import { useGameStatus } from "../utils/script";
import "./statusbar.css";

const MountainPage = () => {
  const { status, setStatus } = useGameStatus();
  const activities = getMountainActivities((changes) =>
    setStatus((prev) => ({
      ...prev,
      ...Object.keys(changes).reduce((acc, key) => {
        acc[key] = Math.max(0, prev[key] + changes[key]);
        return acc;
      }, {}),
    }))
  );

  return (
    <div className="morning">
      <StatusBar />
      <h2>Gunung - Area Aktivitas</h2>

      <section>
        <h3>Pendakian</h3>
        <button onClick={activities.camping}>Camping</button>
        <button onClick={activities.climbMountain}>Panjat Gunung</button>
        <button onClick={activities.collectFlora}>Kumpul Flora</button>
      </section>

      <section>
        <h3>Puncak</h3>
        <button onClick={activities.enjoyNature}>Menikmati Alam</button>
        <button onClick={activities.meditate}>Meditasi</button>
      </section>
    </div>
  );
};

export default MountainPage;
