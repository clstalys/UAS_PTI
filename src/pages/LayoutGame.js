import React from "react";
import StatusBar from "../UI/StatusBar";
import { useGameStatus } from "../utils/script";
import "../styles/styleLayout.css";

const LayoutGame = () => {
  const { status } = useGameStatus();

  const moveAvatar = (dir) => {
    console.log("Pindahkan avatar ke:", dir);
  };

  return (
    <div className={getTimeClass(status.time)}>
      <StatusBar />

      <div id="greetingContainer">
        <h1 id="greetingText">Selamat {status.day}!</h1>
      </div>

      <div id="dayDisplay">
        <h1>{status.day}</h1>
      </div>

      <div className="gameBody" id="timeDisplay">
        {status.time}
      </div>

      <div id="joystick">
        <button onClick={() => moveAvatar("up")} className="arrow-btn up">
          ▲
        </button>
        <div className="horiz-row">
          <button onClick={() => moveAvatar("left")} className="arrow-btn">
            ◀
          </button>
          <button onClick={() => moveAvatar("down")} className="arrow-btn">
            ▼
          </button>
          <button onClick={() => moveAvatar("right")} className="arrow-btn">
            ▶
          </button>
        </div>
      </div>

      <div>
        <button id="home" onClick={() => console.log("ke Rumah")}>
          Rumah
        </button>
        <button id="beach" onClick={() => console.log("ke Pantai")}>
          Pantai
        </button>
        <button id="mountain" onClick={() => console.log("ke Gunung")}>
          Gunung
        </button>
        <button id="temple" onClick={() => console.log("ke Kuil")}>
          Kuil
        </button>
        <button id="lake" onClick={() => console.log("ke Danau")}>
          Danau
        </button>
      </div>
    </div>
  );
};

export default LayoutGame;
