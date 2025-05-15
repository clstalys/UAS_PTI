import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./styleLayout.css";

const avatars = [
  {
    preview: "Gambar Pendukung/gambar7.png",
    character: "Gambar Pendukung/karakter7.png",
  },
  {
    preview: "Gambar Pendukung/gambar8.png",
    character: "Gambar Pendukung/karakter8.png",
  },
  {
    preview: "Gambar Pendukung/gambar9.png",
    character: "Gambar Pendukung/karakter9.png",
  },
  {
    preview: "Gambar Pendukung/gambar10.png",
    character: "Gambar Pendukung/karakter10.png",
  },
  {
    preview: "Gambar Pendukung/gambar11.png",
    character: "Gambar Pendukung/karakter11.png",
  },
  {
    preview: "Gambar Pendukung/gambar12.png",
    character: "Gambar Pendukung/karakter12.png",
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
    <div>
      <div className="page-title">Choose Avatar</div>
      <div className="container">
        <div className="left-panel">
          <img
            id="selected-character"
            src={selectedCharacter}
            alt="Selected Character"
          />
          <div className="input-wrapper">
            <input
              type="text"
              id="name-input"
              className="input-name-button"
              placeholder="masukkan nama"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            />
            <button className="submit-btn" onClick={handleSubmit}>
              enter
            </button>
          </div>
        </div>

        <div className="right-panel">
          {avatars.map((avatar, index) => (
            <img
              key={index}
              src={avatar.preview}
              data-character={avatar.character}
              onClick={() => handleAvatarClick(avatar.character)}
              className={
                avatar.character === selectedCharacter ? "keyboard-hover" : ""
              }
              alt={`Avatar ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default AvatarSelection;
