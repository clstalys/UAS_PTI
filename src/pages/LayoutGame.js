import React, { useEffect, useState, useRef } from "react";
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

const LayoutGame = () => {
  const { status, inventory } = useGameStatus();
  const navigate = useNavigate();

  // ✅ Pindahkan pengambilan data ke dalam state React
  const [playerData, setPlayerData] = useState({
    name: "",
    character: ""
  });

  // ✅ Ambil data player saat komponen mount
  useEffect(() => {
    const name = localStorage.getItem("playerName") || "";
    const character = localStorage.getItem("playerCharacter") || "";
    setPlayerData({ name, character });
  }, []);

  const [position, setPosition] = useState({ top: 18, left: 10 });
  const [hasMoved, setHasMoved] = useState(false);

  const avatarRef = useRef(null);
  const homeRef = useRef(null);
  const beachRef = useRef(null);
  const lakeRef = useRef(null);
  const mountainRef = useRef(null);
  const templeRef = useRef(null);

  useEffect(() => {
    const { hunger, happiness, energy, hygiene } = status;
    if (hunger <= 0 || happiness <= 0 || energy <= 0 || hygiene <= 0) {
      alert("Karakter kamu telah mati!");
      navigate("/gameover");
    }
  }, [status, navigate]);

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
    const checkProximity = () => {
      const avatarRect = avatarRef.current?.getBoundingClientRect();
      if (!avatarRect) return;

      const locations = [
        { ref: homeRef, url: "/HomePage" },
        { ref: beachRef, url: "/BeachPage" },
        { ref: lakeRef, url: "/LakePage" },
        { ref: mountainRef, url: "/MountainPage" },
        { ref: templeRef, url: "/TemplePage" },
      ];

      for (const loc of locations) {
        const elRect = loc.ref.current?.getBoundingClientRect();
        if (!elRect) continue;

        const isNear =
          Math.abs(avatarRect.left - elRect.left) < 50 &&
          Math.abs(avatarRect.top - elRect.top) < 50;

        if (isNear) {
          // Simulasikan animasi avatar masuk dulu baru navigate
          setTimeout(() => {
            navigate(loc.url);
          }, 200);
          break;
        }
      }
    };

    checkProximity();
  }, [position]);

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

      {/* ✅ Gunakan state playerData yang sudah diperbaiki */}
      {playerData.name && playerData.character && (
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
          <div id="player-name">{playerData.name}</div>
          <img
            ref={avatarRef}
            id="player-avatar"
            src={avatarImages[playerData.character] || ""}
            alt="Avatar"
            style={{ width: "100px" }}
          />
        </div>
      )}

      <div
        id="joystick"
        style={{
          position: "absolute",
          bottom: "80px", // Naik ke atas agar tidak kena pinggir browser
          right: "40px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "7px",
          zIndex: 1000,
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
        <button
          id="btn-home"
          ref={homeRef}
          onClick={() => navigate("/HomePage")}
        >
          Rumah
        </button>
        <button
          id="btn-beach"
          ref={beachRef}
          onClick={() => navigate("/BeachPage")}
        >
          Pantai
        </button>
        <button
          id="btn-mountain"
          ref={mountainRef}
          onClick={() => navigate("/MountainPage")}
        >
          Gunung
        </button>
        <button
          id="btn-temple"
          ref={templeRef}
          onClick={() => navigate("/TemplePage")}
        >
          Kuil
        </button>
        <button
          id="btn-lake"
          ref={lakeRef}
          onClick={() => navigate("/LakePage")}
        >
          Danau
        </button>
      </div>
    </div>
  );
};

export default LayoutGame;