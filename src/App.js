import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Citizen from "./pages/Citizen";
import Politician from "./pages/Politician";
import Admin from "./pages/Admin";
import Moderator from "./pages/Moderator";
import Navbar from "./components/Navbar";

import "./styles.css";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/citizen" element={<Citizen />} />
        <Route path="/politician" element={<Politician />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/moderator" element={<Moderator />} />
      </Routes>
    </Router>
  );
}

export default App;