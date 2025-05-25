import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import StatusBar from "../UI/statusBar";
import { getTimeClass } from "../utils/script";
import { useGameStatus } from "../utils/GameStatusProvider";
import "../styles/styleLayout.css";
import gamelayout from "../components/background/gamelayout.jpg";
import dudu from "../components/avatar/duduu.png";
import bubu from "../components/avatar/bubu.png";
import quby from "../components/avatar/quby.png";

const avatarImages = {
  dudu,
  bubu,
  quby,
};

const buttonZones = {
  HomePage: { top: 45, left: 10 },
  BeachPage: { top: 25, left: 10 },
  MountainPage: { top: 20, left: 90 },
  TemplePage: { top: 80, left: 90 },
  LakePage: { top: 50, left: 50 },
};

const isNear = (a, b, threshold = 5) => {
  return (
    Math.abs(a.top - b.top) < threshold && Math.abs(a.left - b.left) < threshold
  );
};

const LayoutGame = () => {
  const { status, inventory, resetStatus } = useGameStatus();
  const playerName = localStorage.getItem("playerName");
  const playerCharacter = localStorage.getItem("playerCharacter");
  const [isInitialized, setIsInitialized] = useState(false);
  const navigate = useNavigate();

  const [position, setPosition] = useState({ top: 10, left: 10 });
  const [hasMoved, setHasMoved] = useState(false);

  useEffect(() => {
    if (localStorage.getItem("newGame") === "true") {
      resetStatus();
      localStorage.setItem("newGame", "false");
      setIsInitialized(true);
    } else {
      setIsInitialized(true);
    }
  }, []);

  useEffect(() => {
  if (!isInitialized) return;

const { hunger, happiness, energy, hygiene } = status;
  if (hunger <= 0 || happiness <= 0 || energy <= 0 || hygiene <= 0) {
    alert("Karakter kamu telah mati!");
    navigate("/gameover");
  }
}, [status, navigate, isInitialized]);

  const moveAvatar = (dir) => {
    setHasMoved(true);

    setPosition((prev) => {
      const moveAmount = 0.5;
      let newTop = prev.top;
      let newLeft = prev.left;

      switch (dir) {
        case "up":
          newTop = Math.max(0, prev.top - moveAmount);
          break;
        case "down":
          newTop = Math.min(90, prev.top + moveAmount);
          break;
        case "left":
          newLeft = Math.max(0, prev.left - moveAmount);
          break;
        case "right":
          newLeft = Math.min(90, prev.left + moveAmount);
          break;
        default:
          break;
      }

      return { top: newTop, left: newLeft };
    });
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowUp") moveAvatar("up");
      else if (e.key === "ArrowDown") moveAvatar("down");
      else if (e.key === "ArrowLeft") moveAvatar("left");
      else if (e.key === "ArrowRight") moveAvatar("right");
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (!hasMoved) return;
    for (const [page, coords] of Object.entries(buttonZones)) {
      if (isNear(position, coords)) {
        navigate(`/${page}`);
        break;
      }
    }
  }, [position, navigate, hasMoved]);

  return (
    <div
      className={getTimeClass(status.time)}
      style={{ position: "relative", minHeight: "100vh", padding: "20px" }}
    >
      <div
        style={{
          backgroundImage: `url(${gamelayout})`,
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
        {Object.keys(inventory).length === 0 ? (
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

      {playerName && playerCharacter && (
        <div
          style={{
            position: "absolute",
            top: `${position.top}%`,
            left: `${position.left}%`,
            transform: "translate(-50%, -50%)",
            textAlign: "center",
            zIndex: 1000,
            transition: "top 0.1s, left 0.1s",
          }}
        >
          <div id="player-name">{playerName}</div>
          <img
            id="player-avatar"
            src={avatarImages[playerCharacter] || ""}
            alt="Avatar"
            style={{ width: "100px" }}
          />
        </div>
      )}

      <div
        id="joystick"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "7px",
          marginTop: "20px",
        }}
      >
        <div>
          <button onClick={() => moveAvatar("up")} className="arrow-btn">
            ▲
          </button>
        </div>
        <div style={{ display: "flex", gap: "30px" }}>
          <button onClick={() => moveAvatar("left")} className="arrow-btn">
            ◀
          </button>
          <button onClick={() => moveAvatar("right")} className="arrow-btn">
            ▶
          </button>
        </div>
        <div>
          <button onClick={() => moveAvatar("down")} className="arrow-btn">
            ▼
          </button>
        </div>
      </div>

      <div className="nav-buttons">
        <button id="btn-home" onClick={() => navigate("/HomePage")}>
          Rumah
        </button>
        <button id="btn-beach" onClick={() => navigate("/BeachPage")}>
          Pantai
        </button>
        <button id="btn-mountain" onClick={() => navigate("/MountainPage")}>
          Gunung
        </button>
        <button id="btn-temple" onClick={() => navigate("/TemplePage")}>
          Kuil
        </button>
        <button id="btn-lake" onClick={() => navigate("/LakePage")}>
          Danau
        </button>
      </div>
    </div>
  );
};

export default LayoutGame;
