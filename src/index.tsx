import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { GameStatusProvider } from "./utils/GameStatusProvider";
import ActivityBackground from "./utils/ActivityBackground";

const rootElement = document.getElementById("root");
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <GameStatusProvider>
        <ActivityBackground>
          <App />
        </ActivityBackground>
      </GameStatusProvider>
    </React.StrictMode>
  );
}
