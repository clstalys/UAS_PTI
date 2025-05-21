import React from "react";
import { useGameStatus } from "./GameStatusProvider";

const ActivityBackground: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { status } = useGameStatus();
  const { activity = "idle", avatar } = status;

  const backgroundImage =
    activity !== "idle" && avatar
      ? `/animation/${avatar}-${activity}.gif`
      : "none";

  return (
    <div
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: -1,
        pointerEvents: "none",
      }}
    >
      {children}
    </div>
  );
};

export default ActivityBackground;
