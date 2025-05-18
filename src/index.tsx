import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { GameStatusProvider } from "./utils/GameStatusProvider";

const rootElement = document.getElementById("root");
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <GameStatusProvider>
        <App />
      </GameStatusProvider>
    </React.StrictMode>
  );
}
