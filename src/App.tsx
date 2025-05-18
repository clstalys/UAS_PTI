import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { GameStatusProvider, useGameStatus } from "./utils/GameStatusProvider";

import UcupMenjelajahNusantara from "./pages/UcupMenjelajahNusantara";
import AvatarSelection from "./pages/AvatarSelection";
import LayoutGame from "./pages/LayoutGame";
import HomePage from "./pages/HomePage";
import BeachPage from "./pages/BeachPage";
import LakePage from "./pages/LakePage";
import MountainPage from "./pages/MountainPage";
import TemplePage from "./pages/TemplePage";
import GameoverPage from "./pages/GameoverPage";

function App() {
  return (
    <GameStatusProvider>
      <Router>
        <Routes>
          <Route path="/" element={<UcupMenjelajahNusantara />} />
          <Route path="/AvatarSelection" element={<AvatarSelection />} />
          <Route path="/LayoutGame" element={<LayoutGame />} />
          <Route path="/HomePage" element={<HomePage />} />
          <Route path="/BeachPage" element={<BeachPage />} />
          <Route path="/LakePage" element={<LakePage />} />
          <Route path="/MountainPage" element={<MountainPage />} />
          <Route path="/TemplePage" element={<TemplePage />} />
          <Route path="/GameoverPage" element={<GameoverPage />} />
        </Routes>
      </Router>
    </GameStatusProvider>
  );
}

export default App;
