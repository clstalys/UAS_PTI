import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import UcupMenjelajahNusantara from "./pages/UcupMenjelajahNusantara";
import AvatarSelection from "./pages/AvatarSelection";
import LayoutGame from "./pages/LayoutGame";
import Homepage from "./pages/HomePage";
import Beachpage from "./pages/BeachPage";
import Lakepage from "./pages/LakePage";
import Mountainpage from "./pages/MountainPage";
import Templepage from "./pages/TemplePage";
import Gameoverpage from "./pages/GameoverPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<UcupMenjelajahNusantara />} />
        <Route path="/ucup" element={<UcupMenjelajahNusantara />} />
        <Route path="/avatar" element={<AvatarSelection />} />
        <Route path="/layout" element={<LayoutGame />} />
        <Route path="/home" element={<Homepage />} />
        <Route path="/beach" element={<Beachpage />} />
        <Route path="/lake" element={<Lakepage />} />
        <Route path="/mountain" element={<Mountainpage />} />
        <Route path="/temple" element={<Templepage />} />
        <Route path="/gameover" element={<Gameoverpage />} />
      </Routes>
    </Router>
  );
}

export default App;
