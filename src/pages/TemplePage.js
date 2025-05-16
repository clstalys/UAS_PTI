import React, { useEffect } from 'react';
import "../styles/styleLayout.css";

const TemplePage = () => {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'script.js';
    script.async = true;
    document.body.appendChild(script);

    const avatarScript = document.createElement('script');
    avatarScript.src = 'avatarDisplay.js';
    avatarScript.async = true;
    document.body.appendChild(avatarScript);
  }, []);

  return (
    <div>
      <div className="status-container">
        <div className="status-bar">
          <div className="progress" id="hunger-bar"></div>
          <span className="status-bar-text" id="hunger-text">Kenyang: 50%</span>
        </div>
        <div className="status-bar">
          <div className="progress" id="happiness-bar"></div>
          <span className="status-bar-text" id="happiness-text">Bahagia: 50%</span>
        </div>
        <div className="status-bar">
          <div className="progress" id="energy-bar"></div>
          <span className="status-bar-text" id="energy-text">Energi: 50%</span>
        </div>
        <div className="status-bar">
          <div className="progress" id="hygiene-bar"></div>
          <span className="status-bar-text" id="hygiene-text">Kebersihan: 50%</span>
        </div>
        <div className="status-bar money-bar">
          <span className="status-bar-text" id="money-text">Uang: Rp150.000,-</span>
        </div>
      </div>

      <button id="takePhoto" onClick={() => window.takePhoto()}>Foto</button>

      <button id="explore" onClick={() => window.explore()}>Explore</button>

      <button
        id="buySouvenir"
        onClick={() => window.buySouvenir()}
        onMouseOver={() => window.showTooltip('buySouvenir', 'Souvenir Kuil seharga Rp25.000,-')}
        onMouseOut={() => window.hideTooltip('buySouvenir')}
      >
        ⓘ Beli Souvenir <span className="tooltip" id="tooltip-buySouvenir"></span>
      </button>

      <button id="exit">
        <a href="layout game.html" onClick={() => window.saveBeforeExit()}>Keluar</a>
      </button>

      <div className="gameBody" id="timeDisplay"></div>

      <div id="gameBody">
        <div id="greetingContainer">
          <h1 id="greetingText">Selamat Pagi!</h1>
        </div>
      </div>

      <div id="dayDisplay">
        <h1 id="dayDisplayFix">Senin</h1>
      </div>
    </div>
  );
};

export default TemplePage;
