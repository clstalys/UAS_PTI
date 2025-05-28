import React from "react";
import { Routes, Route } from "react-router-dom";

import UcupMenjelajahNusantara from "./pages/UcupMenjelajahNusantara";
import AvatarSelection from "./pages/AvatarSelection";
import LayoutGame from "./pages/LayoutGame";
import HomePage from "./pages/HomePage";
import BeachPage from "./pages/BeachPage";
import LakePage from "./pages/LakePage";
import MountainPage from "./pages/MountainPage";
import TemplePage from "./pages/TemplePage";
import GameoverPage from "./pages/GameoverPage";
import ScorePage from "./pages/ScorePage";
import LoginPage from "./pages/LoginPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/welcome" element={<UcupMenjelajahNusantara />} />
      <Route path="/AvatarSelection" element={<AvatarSelection />} />
      <Route path="/LayoutGame" element={<LayoutGame />} />
      <Route path="/HomePage" element={<HomePage />} />
      <Route path="/BeachPage" element={<BeachPage />} />
      <Route path="/LakePage" element={<LakePage />} />
      <Route path="/MountainPage" element={<MountainPage />} />
      <Route path="/TemplePage" element={<TemplePage />} />
      <Route path="/gameover" element={<GameoverPage />} />
      <Route path="/score" element={<ScorePage />} />
      <Route path="/login" element={<LoginPage />} />
    </Routes>
  );
}

export default App;