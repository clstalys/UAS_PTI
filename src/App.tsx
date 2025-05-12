import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import LayoutGame from "./pages/LayoutGame";
import UcupMenjelajahNusantara from "./pages/UcupMenjelajahNusantara";
import Homepage from "./pages/HomePage";
import Avatar from "./utils/avatar";
import Beachpage from "./pages/BeachPage";
import Lakepage from "./pages/LakePage";
import Mountainpage from "./pages/MountainPage";
import Templepage from "./pages/TemplePage";
import Gameoverpage from "./pages/GameoverPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/layout" element={<LayoutGame />} />
        <Route path="/home" element={<Homepage />} />
        <Route path="/avatar" element={<Avatar />} />
        <Route path="/beach" element={<Beachpage />} />
        <Route path="/lake" element={<Lakepage />} />
        <Route path="/mountain" element={<Mountainpage />} />
        <Route path="/temple" element={<Templepage />} />
        <Route path="/gameover" element={<Gameoverpage />} />
        <Route path="/ucup" element={<UcupMenjelajahNusantara />} />
      </Routes>
    </Router>
  );
}

export default App;
