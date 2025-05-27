import React from "react";
import { useGameStatus } from "../utils/GameStatusProvider";
import "../styles/styleLayout.css";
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

const getGreeting = (timeStr) => {
  const [hours] = timeStr.split(":").map(Number);
  if (hours >= 6 && hours < 12) return "pagi";
  if (hours >= 12 && hours < 16) return "siang";
  if (hours >= 16 && hours < 18) return "sore";
  return "malam";
};

const StatusBar = () => {
  const { status, inventory } = useGameStatus();
  const playerName = localStorage.getItem("playerName") || "Player";
  const greeting = getGreeting(status.time);

const ownedItems = Object.entries(inventory || {}).filter(([_, count]) => count > 0);

  return (
    <>
      <div id="greetingContainer">
        <h1 id="greetingText">Selamat {greeting}, {playerName}!</h1>
      </div>
      <div id="dayDisplay">
        <h1>{status.day}</h1>
      </div>
      <div id="timeDisplay">{status.time}</div>

      <div className="status-container">
        <div className="status-bar">
          <div
            className="progress"
            style={{ width: status.hunger + "%" }}
          ></div>
          <span className="status-bar-text">Kenyang: {status.hunger}%</span>
        </div>
        <div className="status-bar">
          <div
            className="progress"
            style={{ width: status.happiness + "%" }}
          ></div>
          <span className="status-bar-text">Bahagia: {status.happiness}%</span>
        </div>
        <div className="status-bar">
          <div
            className="progress"
            style={{ width: status.energy + "%" }}
          ></div>
          <span className="status-bar-text">Energi: {status.energy}%</span>
        </div>
        <div className="status-bar">
          <div
            className="progress"
            style={{ width: status.hygiene + "%" }}
          ></div>
          <span className="status-bar-text">Kebersihan: {status.hygiene}%</span>
        </div>
        <div className="status-bar money-bar">
          <span className="status-bar-text">
            Uang: Rp{status.money.toLocaleString()},-
          </span>
        </div>
      </div>

      <div className="inventory-bar">
        {Object.entries(inventory).map(([key, item], index) => (
          <div key={index} className="inventory-item">
            <img src={item.image} alt="" />
            {item.count > 1 && <span className="item-count">x{item.count}</span>}
          </div>
        ))}
      </div>
    </>
  );
};

export default StatusBar;
