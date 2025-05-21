import React from "react";
import { useGameStatus } from "./GameStatusProvider";

const ActivityBackground: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { status } = useGameStatus();
  const { activity = "idle", avatar } = status;

  if (activity === "idle" || !avatar) {
    return <>{children}</>;
  }

  const backgroundImage = `/animation/${avatar}-${activity}.gif`;

  console.log("Avatar:", avatar);
  console.log("Activity:", activity);
  console.log("Expected image path:", `/animation/${avatar}-${activity}.gif`);

  return (
    <div style={{ position: "relative", zIndex: 0 }}>
      {backgroundImage && (
        <img
          src={backgroundImage}
          alt={`${avatar} ${activity}`}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            objectFit: "cover",
            zIndex: -1,
            pointerEvents: "none",
          }}
        />
      )}
      {children}
    </div>
  );
};

export default ActivityBackground;
