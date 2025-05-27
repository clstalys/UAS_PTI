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
import bento from "../components/item/bento.png";
import book from "../components/item/book.png";
import bracelet from "../components/item/bracelet.png";
import camera from "../components/item/camera.png";
import cosmetics from "../components/item/cosmetics.png";
import hotel_ticket from "../components/item/hotel_ticket.png";
import magnifier from "../components/item/magnifier.png";
import pencil from "../components/item/pencil.png";
import picture from "../components/item/picture.png";
import rose from "../components/item/rose.png";
import sandcastle from "../components/item/sandcastle.png";
import semanggi from "../components/item/semanggi.png";
import swimsuit from "../components/item/swimsuit.png";
import toothbrush from "../components/item/toothbrush.png";

const avatarImages = {
  dudu,
  bubu,
  quby,
};

const itemImages = {
  bento,
  book,
  bracelet,
  camera,
  cosmetics,
  hotel_ticket,
  magnifier,
  pencil,
  picture,
  rose,
  sandcastle,
  semanggi,
  swimsuit,
  toothbrush,
};

const LayoutGame = () => {
  const { status, inventory } = useGameStatus();
  const navigate = useNavigate();

  const [playerData, setPlayerData] = useState({
    name: "",
    character: "",
  });

  useEffect(() => {
    const name = localStorage.getItem("playerName") || "";
    const character = localStorage.getItem("playerCharacter") || "";
    setPlayerData({ name, character });
  }, []);

  const [position, setPosition] = useState({ top: 18, left: 10 });
  const [hasMoved, setHasMoved] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  const avatarRef = useRef(null);
  const homeRef = useRef(null);
  const beachRef = useRef(null);
  const lakeRef = useRef(null);
  const mountainRef = useRef(null);
  const templeRef = useRef(null);

  const { resetStatus } = useGameStatus();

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
          setTimeout(() => {
            navigate(loc.url);
          }, 200);
          break;
        }
      }
    };

    checkProximity();
  }, [position]);

  const [canClickPantai, setCanClickPantai] = useState(false);
  const [canClickGunung, setCanClickGunung] = useState(false);
  const [canClickKuil, setCanClickKuil] = useState(false);
  const [canClickRumah, setCanClickRumah] = useState(false);
  const [canClickDanau, setCanClickDanau] = useState(false);

  useEffect(() => {
    const { top, left } = position;

    const nearPantai = Math.abs(top - 18) < 10 && Math.abs(left - 24) < 10;
    const nearGunung = Math.abs(top - 28) < 10 && Math.abs(left - 80) < 10;
    const nearRumah = Math.abs(top - 75) < 10 && Math.abs(left - 18) < 10;
    const nearDanau = Math.abs(top - 65) < 10 && Math.abs(left - 45) < 10;
    const nearKuil = Math.abs(top - 80) < 10 && Math.abs(left - 75) < 10;

    setCanClickPantai(nearPantai);
    setCanClickGunung(nearGunung);
    setCanClickRumah(nearRumah);
    setCanClickDanau(nearDanau);
    setCanClickKuil(nearKuil);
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
              .map(([item, count]) => (
                <li className="inventory-item" key={item}>
                  <img
                    src={itemImages[item]}
                    alt={item}
                    style={{ width: "30px", marginRight: "8px" }}
                    onError={(e) => (e.target.style.display = "none")}
                  />
                  <span>
                    {item} x{count}
                  </span>
                </li>
              ))}
          </ul>
        )}
      </div>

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
          bottom: "50px",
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
          disabled={!canClickRumah}
        >
          Rumah
        </button>

        <button
          id="btn-beach"
          ref={beachRef}
          onClick={() => navigate("/BeachPage")}
          disabled={!canClickPantai}
        >
          Pantai
        </button>

        <button
          id="btn-mountain"
          ref={mountainRef}
          onClick={() => navigate("/MountainPage")}
          disabled={!canClickGunung}
        >
          Gunung
        </button>

        <button
          id="btn-temple"
          ref={templeRef}
          onClick={() => navigate("/TemplePage")}
          disabled={!canClickKuil}
        >
          Kuil
        </button>

        <button
          id="btn-lake"
          ref={lakeRef}
          onClick={() => navigate("/LakePage")}
          disabled={!canClickDanau}
        >
          Danau
        </button>
      </div>
    </div>
  );
};

export default LayoutGame;
