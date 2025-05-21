import React from "react";
import "../styles/ActivityBackground.css";
import { useGameStatus } from "./GameStatusProvider";

const ActivityBackground: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { status } = useGameStatus();
  const { activity = "idle", avatar } = status;

  let backgroundImage: string | undefined = undefined;

  if (activity !== "idle" && avatar) {
    try {
      backgroundImage = require(`../components/animation/${avatar}-${activity}.gif`);
    } catch (e) {
      console.warn(
        `GIF tidak ditemukan untuk kombinasi: ${avatar}-${activity}`
      );
    }
  }

  return (
    <div
      className="activity-background"
      style={{
        backgroundImage: backgroundImage ? `url(${backgroundImage})` : "none",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
    >
      {children}
    </div>
  );
};

export default ActivityBackground;
