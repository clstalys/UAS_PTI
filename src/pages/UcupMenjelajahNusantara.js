import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/styleLayout.css";
import startBackground from "../components/background/start.jpeg";

const UcupMenjelajahNusantara = () => {
  const navigate = useNavigate();

  const handleStartClick = () => {
    navigate("/AvatarSelection");
  };

  return (
    <div
      id="game-container"
      style={{
        backgroundImage: `url(${startBackground})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Press Start 2P', cursive",
        textAlign: "center",
      }}
    >
      <h1
        style={{
          fontSize: "40px",
          color: "yellow",
          textShadow: "2px 2px 4px #292421",
          marginBottom: "30px",
          lineHeight: 1.5,
        }}
      >
        Ucup Menjelajah <br />
        Nusantara
      </h1>
      <button
        onClick={handleStartClick}
        style={{
          padding: "12px 24px",
          fontSize: "16px",
          fontFamily: "'Press Start 2P', cursive",
          backgroundColor: "#9272ec",
          color: "#fff",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer",
          boxShadow: "2px 2px 0 #4a3c7a",
        }}
      >
        Start Exploring
      </button>
    </div>
  );
};

export default UcupMenjelajahNusantara;
