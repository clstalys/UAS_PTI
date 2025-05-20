import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/styleLayout.css";
import startBackground from "../components/background/start.jpeg";
import bubu from "../components/avatar/bubu.png";
import dudu from "../components/avatar/dudu.png";
import quby from "../components/avatar/quby.png";

const avatars = [
  {
    preview: bubu,
    character: bubu,
  },
  {
    preview: dudu,
    character: dudu,
  },
  {
    preview: quby,
    character: quby,
  },
];

const AvatarSelection = () => {
  const [selectedCharacter, setSelectedCharacter] = useState(
    avatars[0].character
  );
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const handleAvatarClick = (character) => {
    setSelectedCharacter(character);
  };

  const handleSubmit = () => {
    if (name.trim()) {
      localStorage.setItem("playerName", name);
      localStorage.setItem("playerCharacter", selectedCharacter);
      navigate("/LayoutGame");
    } else {
      alert("Nama tidak boleh kosong!");
    }
  };

  return (
    <div
      style={{
        backgroundImage: `url(${startBackground})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        fontFamily: "'Press Start 2P', cursive",
        paddingTop: "40px",
      }}
    >
      <h1
        style={{
          fontSize: "32px",
          color: "yellow",
          textShadow: "2px 2px 4px #292421",
          marginBottom: "30px",
        }}
      >
        Choose Avatar
      </h1>

      <div
        style={{
          display: "flex",
          flexDirection: "row",
          gap: "40px",
          marginBottom: "30px",
        }}
      >
        {avatars.map((avatar, index) => (
          <img
            key={index}
            src={avatar.preview}
            alt={`Avatar ${index + 1}`}
            onClick={() => handleAvatarClick(avatar.character)}
            style={{
              width: "130px",
              height: "130px",
              borderRadius: "12px",
              cursor: "pointer",
              border:
                selectedCharacter === avatar.character
                  ? "4px solid #fff"
                  : "2px solid #aaa",
              boxShadow:
                selectedCharacter === avatar.character
                  ? "0 0 10px #fff"
                  : "none",
              transition: "all 0.2s ease",
            }}
          />
        ))}
      </div>

      <img
        src={selectedCharacter}
        alt="Selected Character"
        style={{
          width: "120px",
          height: "120px",
          marginBottom: "20px",
        }}
      />

      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <input
          type="text"
          placeholder="masukkan nama"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          style={{
            padding: "10px",
            borderRadius: "10px",
            border: "2px solid red",
            width: "250px",
            textAlign: "center",
            fontFamily: "'Press Start 2P', cursive",
            fontSize: "12px",
          }}
        />
        <button
          onClick={handleSubmit}
          style={{
            backgroundColor: "lightblue",
            border: "none",
            borderRadius: "10px",
            padding: "10px 20px",
            cursor: "pointer",
            fontFamily: "'Press Start 2P', cursive",
          }}
        >
          enter
        </button>
      </div>
    </div>
  );
};

export default AvatarSelection;
