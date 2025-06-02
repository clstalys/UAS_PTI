import React, { useEffect, useState, useRef } from "react";
import StatusBar from "../UI/statusBar";
import { useGameStatus } from "../utils/GameStatusProvider";
import { getGameActivities } from "../utils/script";
import { useNavigate } from "react-router-dom";
import "../styles/styleLayout.css";
import beach from "../components/background/beach.jpeg";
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

const avatarImages = { dudu, bubu, quby };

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

const BeachPage = () => {
  const {
    status,
    changeStatus,
    updateActivity,
    inventory,
    addItem,
    useItem,
    visitPlace,
    recordActivity,
    collectItem,
  } = useGameStatus();
  const activities = getGameActivities(
    changeStatus,
    status,
    updateActivity,
    addItem,
    useItem,
    inventory
  );

  const pasirRef = useRef(null);
  const lautRef = useRef(null);
  const vendingRef = useRef(null);
  const hotelRef = useRef(null);
  const avatarRef = useRef(null);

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

  const getTimeClass = (timeStr) => {
    const [hours] = timeStr.split(":").map(Number);
    if (hours >= 6 && hours < 12) return "morning";
    if (hours >= 12 && hours < 16) return "afternoon";
    if (hours >= 16 && hours < 18) return "evening";
    return "night";
  };

  const [position, setPosition] = useState({ top: 50, left: 50 });
  const [showPasir, setShowPasir] = useState(false);
  const [showLaut, setShowLaut] = useState(false);
  const [showVending, setShowVending] = useState(false);
  const [showHotel, setShowHotel] = useState(false);

  const moveAvatar = (direction) => {
    const moveAmount = 0.5;
    setPosition((prev) => {
      let newTop = prev.top;
      let newLeft = prev.left;
      switch (direction) {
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
    visitPlace("beach");
  }, []);

  useEffect(() => {
    const avatarRect = avatarRef.current?.getBoundingClientRect();
    if (!avatarRect) return;

    const checkNear = (targetRef) => {
      const targetRect = targetRef.current?.getBoundingClientRect();
      if (!targetRect) return false;
      return (
        Math.abs(avatarRect.left - targetRect.left) < 80 &&
        Math.abs(avatarRect.top - targetRect.top) < 80
      );
    };

    setShowPasir(checkNear(pasirRef));
    setShowLaut(checkNear(lautRef));
    setShowVending(checkNear(vendingRef));
    setShowHotel(checkNear(hotelRef));
  }, [position]);

  useEffect(() => {
    const { hunger, happiness, energy, hygiene } = status;
    if (hunger <= 0 || happiness <= 0 || energy <= 0 || hygiene <= 0) {
      alert("Karakter kamu telah mati!");
      navigate("/gameover");
    }
  }, [status, navigate]);

  useEffect(() => {
    const isNearExit =
      position.top >= 85 && position.left >= 40 && position.left <= 60;

    if (isNearExit) {
      navigate("/LayoutGame");
    }
  }, [position, navigate]);

  const [canClickBack, setCanClickBack] = useState(false);

  useEffect(() => {
    const { top, left } = position;

    const nearBack = Math.abs(top - 85) < 10 && Math.abs(left - 40) < 10;

    setCanClickBack(nearBack);
  }, [position]);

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

      <div className="inventory-bar">
        <h3>Penyimpanan</h3>
        {Object.entries(inventory).filter(
          ([item, count]) => count > 0 && item !== "already_drawn"
        ).length === 0 ? (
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

      <div className="container">
        <div className="area" id="pasir" ref={pasirRef}>
          {showPasir && (
            <>
              <h3>Area Pasir</h3>
              <div
                style={{ display: "flex", flexDirection: "column", gap: "8px" }}
              >
                <button
                  onClick={() => {
                    activities.playSand();
                    recordActivity("playsand");
                    collectItem("sandcastle");
                  }}
                >
                  Bermain Pasir
                </button>

                <button
                  onClick={() => {
                    activities.sunbathe();
                    recordActivity("sunbathe");
                  }}
                >
                  Berjemur
                </button>

                <button
                  onClick={() => {
                    activities.sightseeing();
                    recordActivity("sightseeing");
                  }}
                >
                  Berwisata
                </button>
              </div>
            </>
          )}
        </div>

        <div className="area" id="vending-machine" ref={vendingRef}>
          {showVending && (
            <>
              <h3>Vending</h3>
              <h3>Machine</h3>
              <div
                style={{ display: "flex", flexDirection: "column", gap: "8px" }}
              >
                <button
                  onClick={() => {
                    activities.buyDrink();
                    recordActivity("drink");
                  }}
                >
                  Beli Minuman
                </button>

                <button
                  onClick={() => {
                    activities.buyFood();
                    recordActivity("eat");
                    collectItem("bento");
                  }}
                >
                  Beli Makanan
                </button>
              </div>
            </>
          )}
        </div>

        <div className="area" id="laut" ref={lautRef}>
          {showLaut && (
            <>
              <h3>Area Laut</h3>
              <button
                onClick={() => {
                  activities.swim();
                  recordActivity("swim");
                }}
              >
                Berenang
              </button>
            </>
          )}
        </div>

        <div className="area" id="hotel" ref={hotelRef}>
          {showHotel && (
            <>
              <h3>Hotel</h3>
              <div
                style={{ display: "flex", flexDirection: "column", gap: "8px" }}
              >
                <button
                  onClick={() => {
                    activities.buyTicket();
                    recordActivity("buyticket");
                    collectItem("hotel_ticket");
                  }}
                >
                  Beli Tiket Hotel
                </button>

                <button
                  onClick={() => {
                    activities.sleepHotel();
                    recordActivity("sleephotel");
                  }}
                >
                  Tidur
                </button>

                <button
                  onClick={() => {
                    activities.bathHotel();
                    recordActivity("bathhotel");
                  }}
                >
                  Mandi
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="nav-buttons" id="back">
        <button
          onClick={() => navigate("/LayoutGame")}
          disabled={!canClickBack}
        >
          Keluar
        </button>
      </div>
    </div>
  );
};

export default BeachPage;
