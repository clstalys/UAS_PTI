import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { GameStatusProvider } from "./utils/GameStatusProvider";
import ActivityBackground from "./utils/ActivityBackground";
import { BrowserRouter } from "react-router-dom";

const rootElement = document.getElementById("root");
//tes nanti hapus
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <BrowserRouter>
        <GameStatusProvider>
          <ActivityBackground>
            <App />
          </ActivityBackground>
        </GameStatusProvider>
      </BrowserRouter>
    </React.StrictMode>
  );
}
