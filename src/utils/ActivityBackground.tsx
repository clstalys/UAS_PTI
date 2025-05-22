import React, { useEffect, useState } from "react";
import { useGameStatus } from "./GameStatusProvider";

const ActivityBackground: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { status, fastForwardActivity } = useGameStatus();
  const { activity = "idle", avatar, weather } = status;

  const [showFastForward, setShowFastForward] = useState(false);

  useEffect(() => {
    if (activity !== "idle" && avatar) {
      const timeout = setTimeout(() => setShowFastForward(true), 500);
      return () => clearTimeout(timeout);
    } else {
      setShowFastForward(false);
    }
  }, [activity, avatar]);

  const backgroundImage =
    activity !== "idle" && avatar
      ? `/animation/${avatar}-${activity}.gif`
      : null;

  return (
    <div style={{ position: "relative", zIndex: 0 }}>
      {/* Activity GIF */}
      {backgroundImage && (
        <img
          src={backgroundImage}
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

      {status.weather === "bad" && status.avatar && (
        <img
          src={`/animation/${status.avatar}-rain.gif`}
          alt="Rain"
          style={{
            position: "fixed",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            height: "100vh",
            width: "100vw",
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
            padding: "8px 16px",
            backgroundColor: "#FFD700",
            border: "none",
            borderRadius: "8px",
            fontWeight: "bold",
            cursor: "pointer",
            boxShadow: "0 2px 4px rgba(0,0,0,0.3)",
          }}
        >
          Fast Forward
        </button>
      )}
    </div>
  );
};

export default ActivityBackground;
