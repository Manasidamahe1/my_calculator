import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import SimpleCalculator from "./pages/SimpleCalculator";
import ScientificCalculator from "./pages/ScientificCalculator";
import About from "./pages/About";
import "./styles/calculator.css";

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/simple" element={<SimpleCalculator />} />
        <Route path="/scientific" element={<ScientificCalculator />} />
        <Route path="/about" element={<About />} />
      </Routes>

    </Router>
  );
}

export default App;