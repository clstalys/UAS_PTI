import React from "react";
import StatusBar from "../UI/statusBar";
import { useGameStatus } from "../contexts/GameStatusContext";
import { getGameActivities } from "../utils/script";
import "../styles/styleLayout.css";

const HomePage = () => {
  const { status, changeStatus } = useGameStatus();
  const activities = getGameActivities((changes) => changeStatus(changes));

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
        backgroundImage: 'url("https://i.imgur.com/l1fDnl2.jpeg")',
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
        <div className="area" id="kamar">
          <h3>Kamar Tidur</h3>
          <button onClick={activities.sleepInBedroom}>Tidur</button>
          <button onClick={activities.meTime}>"Me Time"</button>
        </div>

        <div className="area" id="ruang-tamu">
          <h3>Ruang Tamu</h3>
          <button onClick={activities.wacthTV}>Nonton TV</button>
          <button onClick={activities.playGames}>Main Game</button>
          <button onClick={activities.workOut}>Olahraga</button>
        </div>

        <div className="area" id="kamar-mandi">
          <h3>Kamar Mandi</h3>
          <button onClick={activities.shower}>Mandi</button>
          <button onClick={activities.makeUp}>Dandan</button>
          <button onClick={activities.brushTeeth}>Sikat Gigi</button>
        </div>

        <div className="area" id="dapur">
          <h3>Dapur</h3>
          <button onClick={activities.cook}>Masak dan Makan</button>
          <button onClick={activities.cleanKitchen}>Bersih-bersih dapur</button>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
