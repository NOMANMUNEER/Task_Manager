import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Navbar from "./components/layout/Navbar";
import Board from "./components/board/Board";

// A Layout component to ensure Navbar only shows on the Board page
const BoardLayout = () => (
  <div style={{ display: "flex", flexDirection: "column", height: "100vh", backgroundColor: "#F4F7FE" }}>
    <Navbar />
    <div style={{ flexGrow: 1, overflow: "hidden" }}>
      <Board />
    </div>
  </div>
);

function App() {
  return (
    <Router>
      <Routes>
        {/* Default route redirects to login */}
        <Route path="/" element={<Navigate to="/login" />} />
        
        {/* Auth Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Board Route (Protected) */}
        <Route path="/board" element={<BoardLayout />} />
      </Routes>
    </Router>
  );
}

export default App;