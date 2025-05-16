import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/styleLayout.css";
const UcupMenjelajahNusantara = () => {
  const navigate = useNavigate();

  const handleStartClick = () => {
    navigate("/AvatarSelection");
  };

  return (

    <div id="game-container">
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
