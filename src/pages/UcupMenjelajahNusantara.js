import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/styleLayout.css";

const UcupMenjelajahNusantara = () => {
  const navigate = useNavigate();

  const handleStartClick = () => {
    navigate("/AvatarSelection");
  };

  return (
    <div
      id="game-container"
      style={{
        backgroundImage: `url("https://imgur.com/a/58XVW5g")`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        minHeight: "100vh",
      }}
    >
      <h1 id="title">
        Ucup Menjelajah <span>Nusantara</span>
      </h1>
      <button id="start-btn" onClick={handleStartClick}>
        Start Exploring
      </button>
      <div id="ball-container"></div>
    </div>
  );
};

export default UcupMenjelajahNusantara;
