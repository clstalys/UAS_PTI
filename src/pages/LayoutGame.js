import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import StatusBar from "../UI/statusBar";
import { getTimeClass } from "../utils/script";
import { useGameStatus } from "../utils/GameStatusProvider";
import "../styles/styleLayout.css";
import gamelayout from "../components/background/gamelayout.jpg";

const LayoutGame = () => {
  const { status } = useGameStatus();
  const playerName = localStorage.getItem("playerName");
  const playerCharacter = localStorage.getItem("playerCharacter");

  const navigate = useNavigate();

  useEffect(() => {
    const { hunger, happiness, energy, hygiene } = status;
    if (hunger <= 0 || happiness <= 0 || energy <= 0 || hygiene <= 0) {
      alert("Karakter kamu telah mati!");
      navigate("/gameover");
    }
  }, [status, navigate]);

  const moveAvatar = (dir) => {
    console.log("Pindahkan avatar ke:", dir);
  };

  return (
    <div
      className={`layout-container ${getTimeClass(status.time)}`}
      style={{
        backgroundImage: `url(${gamelayout})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        minHeight: "100vh",
        width: "100vw",
        overflow: "hidden",
        position: "relative",
      }}
    >
      <StatusBar />

      {playerName && playerCharacter && (
        <div
          style={{
            position: "absolute",
            top: "46%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            textAlign: "center",
            zIndex: 1000,
          }}
        >
          <div id="player-name">{playerName}</div>
          <img id="player-avatar" src={playerCharacter} alt="Avatar" />
        </div>
      )}

      <div id="joystick">
        <button onClick={() => moveAvatar("up")} className="arrow-btn up">
          ▲
        </button>
        <div className="horiz-row">
          <button onClick={() => moveAvatar("left")} className="arrow-btn">
            ◀
          </button>
          <button onClick={() => moveAvatar("down")} className="arrow-btn">
            ▼
          </button>
          <button onClick={() => moveAvatar("right")} className="arrow-btn">
            ▶
          </button>
        </div>
      </div>

      <div className="nav-buttons">
        <button id="btn-home" onClick={() => navigate("/HomePage")}>Rumah</button>
        <button id="btn-beach" onClick={() => navigate("/BeachPage")}>Pantai</button>
        <button id="btn-mountain" onClick={() => navigate("/MountainPage")}>Gunung</button>
        <button id="btn-temple" onClick={() => navigate("/TemplePage")}>Kuil</button>
        <button id="btn-lake" onClick={() => navigate("/LakePage")}>Danau</button>
      </div>
    </div>
  );
};

export default LayoutGame;
