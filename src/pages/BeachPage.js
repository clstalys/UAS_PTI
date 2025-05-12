import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/styleLayout.css";

const BeachPage = () => {
  const navigate = useNavigate();

  const handleExit = () => {
    saveBeforeExit();
    navigate("/layout");
  };

  useEffect(() => {
    window.addMoney = () => console.log("Add Money");
  }, []);

  return (
    <div className="morning">
      {" "}
      <div className="status-container">
        <div className="status-bar">
          <div className="progress" id="hunger-bar"></div>
          <span className="status-bar-text" id="hunger-text">
            Kenyang: 50%
          </span>
        </div>
        {/* Status bar lainnya... */}

        <button id="collectTrash" onClick={() => window.addMoney()}>
          ⓘ Membersihkan Sampah
        </button>

        <button id="exit" onClick={handleExit}>
          Kembali
        </button>
      </div>
    </div>
  );
};

export default BeachPage;
