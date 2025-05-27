import React, { useEffect, useState } from "react";
import { useGameStatus } from "./GameStatusProvider";
import { useLocation } from "react-router-dom";

const ActivityBackground: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { status, fastForwardActivity } = useGameStatus();
  const { activity = "idle", avatar, weather } = status;
  const location = useLocation();

  const [showFastForward, setShowFastForward] = useState(false);

  const hideGif = ["/gameover", "/finalscore"].includes(location.pathname);

  const activityGif =
    !hideGif &&
    activity !== "idle" &&
    avatar &&
    !(activity === "rain" && weather === "bad")
      ? `/animation/${avatar}-${activity}.gif`
      : null;

  const weatherGif =
    !hideGif && weather === "bad" && avatar
      ? `/animation/${avatar}-rain.gif`
      : null;

  useEffect(() => {
    if (activity !== "idle" && avatar && weather !== "bad") {
      const timeout = setTimeout(() => setShowFastForward(true), 500);
      return () => clearTimeout(timeout);
    } else {
      setShowFastForward(false);
    }
  }, [activity, avatar, weather]);

  return (
    <div style={{ position: "relative", zIndex: 0 }}>
      {activityGif && (
        <img
          src={activityGif}
          alt={`${avatar} ${activity}`}
          style={{
            position: "fixed",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "auto",
            height: "70%",
            objectFit: "contain",
            zIndex: 5,
            pointerEvents: "none",
          }}
        />
      )}

      {weatherGif && (
        <img
          src={weatherGif}
          alt="Rain"
          style={{
            position: "fixed",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            height: "70vh",
            width: "70vw",
            objectFit: "contain",
            zIndex: 6,
            pointerEvents: "none",
          }}
        />
      )}

      <div style={{ position: "relative", zIndex: 1 }}>{children}</div>

      {showFastForward && (
        <button
          onClick={fastForwardActivity}
          style={{
            position: "fixed",
            bottom: "60px",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 10,
            padding: "10px 20px",
            backgroundColor: "#FFD700",
            border: "none",
            borderRadius: "10px",
            fontWeight: "bold",
            fontSize: "16px",
            cursor: "pointer",
            boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
          }}
        >
          Fast Forward
        </button>
      )}
    </div>
  );
};

export default ActivityBackground;
