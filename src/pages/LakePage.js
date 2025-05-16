import React, { useEffect } from "react";
import "../styles/styleLayout.css";

const LakePage = () => {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "script.js";
    script.async = true;
    document.body.appendChild(script);

    const avatarScript = document.createElement("script");
    avatarScript.src = "avatarDisplay.js";
    avatarScript.async = true;
    document.body.appendChild(avatarScript);
  }, []);

  return (
    <div>
      <div className="status-container">
        <div className="status-bar">
          <div className="progress" id="hunger-bar"></div>
          <span className="status-bar-text" id="hunger-text">
            Kenyang: 50%
          </span>
        </div>
        <div className="status-bar">
          <div className="progress" id="happiness-bar"></div>
          <span className="status-bar-text" id="happiness-text">
            Bahagia: 50%
          </span>
        </div>
        <div className="status-bar">
          <div className="progress" id="energy-bar"></div>
          <span className="status-bar-text" id="energy-text">
            Energi: 50%
          </span>
        </div>
        <div className="status-bar">
          <div className="progress" id="hygiene-bar"></div>
          <span className="status-bar-text" id="hygiene-text">
            Kebersihan: 50%
          </span>
        </div>
        <div className="status-bar money-bar">
          <span className="status-bar-text" id="money-text">
            Uang: Rp150.000,-
          </span>
        </div>
      </div>

      <button id="takePhoto" onClick={() => window.takePhoto()}>
        Foto
      </button>
      <button id="explore" onClick={() => window.explore()}>
        Explore
      </button>
      <button
        id="localResto"
        onClick={() => window.localResto()}
        onMouseOver={() =>
          window.showTooltip(
            "localResto",
            "Makan di Restoran Lokal seharga Rp20.000,-"
          )
        }
        onMouseOut={() => window.hideTooltip("localResto")}
      >
        ⓘ Makan di Restoran Lokal{" "}
        <span className="tooltip" id="tooltip-localResto"></span>
      </button>

      <button id="exit">
        <a href="layout game.html" onClick={() => window.saveBeforeExit()}>
          Keluar
        </a>
      </button>

      <div id="gameBody">
        <div id="greetingContainer">
          <h1 id="greetingText">Selamat Pagi!</h1>
        </div>
      </div>

      <div id="dayDisplay">
        <h1 id="dayDisplayFix">Senin</h1>
      </div>

      <div className="gameBody" id="timeDisplay"></div>
    </div>
  );
};

export default LakePage;
