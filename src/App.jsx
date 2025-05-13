import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import TemplePage from "./pages/TemplePage";
import LakePage from "./pages/LakePage";
import MountainPage from "./pages/MountainPage";
import BeachPage from "./pages/BeachPage";
import LayoutGame from "./pages/LayoutGame";
import GameoverPage from "./pages/GameoverPage";
import UcupMenjelajahNusantara from "./pages/UcupMenjelajahNusantara";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<UcupMenjelajahNusantara />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/temple" element={<TemplePage />} />
        <Route path="/lake" element={<LakePage />} />
        <Route path="/mountain" element={<MountainPage />} />
        <Route path="/beach" element={<BeachPage />} />
        <Route path="/layout" element={<LayoutGame />} />
        <Route path="/gameover" element={<GameoverPage />} />
      </Routes>
    </Router>
  );
};

export default App;
