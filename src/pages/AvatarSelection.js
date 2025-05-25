import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/styleLayout.css";
import startBackground from "../components/background/start.jpeg";
import dudu from "../components/avatar/duduu.png";
import bubu from "../components/avatar/bubu.png";
import quby from "../components/avatar/quby.png";

const avatars = [
  { preview: dudu, character: dudu, name: "dudu" },
  { preview: bubu, character: bubu, name: "bubu" },
  { preview: quby, character: quby, name: "quby" },
];

const AvatarSelection = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const selectedCharacter = avatars[selectedIndex].character;
  const selectedName = avatars[selectedIndex].name;

  const handleAvatarClick = (index) => {
    setSelectedIndex(index);
  };

  const handleSubmit = () => {
    if (name.trim()) {
      localStorage.setItem("playerName", name);
      localStorage.setItem("playerCharacter", selectedName);
      localStorage.setItem("newGame", "true");
      navigate("/LayoutGame");
    } else {
      alert("Nama Tidak Boleh Kosong!");
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) => (prev + 1) % avatars.length);
      } else if (e.key === "ArrowLeft") {
        setSelectedIndex(
          (prev) => (prev - 1 + avatars.length) % avatars.length
        );
      } else if (e.key === "Enter") {
        handleSubmit();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [name, selectedIndex]);

  localStorage.setItem("newGame", "true");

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
            onClick={() => handleAvatarClick(index)}
            style={{
              width: "130px",
              height: "130px",
              borderRadius: "12px",
              cursor: "pointer",
              border:
                selectedIndex === index ? "4px solid #fff" : "2px solid #aaa",
              boxShadow: selectedIndex === index ? "0 0 10px #fff" : "none",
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
