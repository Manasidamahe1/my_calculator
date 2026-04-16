import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2>React Calculator</h2>

      <div>
        <Link to="/">Home</Link>
        <Link to="/simple">Simple</Link>
        <Link to="/scientific">Scientific</Link>
        <Link to="/about">About</Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px",
    background: "#222",
    color: "white"
  }
};

export default Navbar;