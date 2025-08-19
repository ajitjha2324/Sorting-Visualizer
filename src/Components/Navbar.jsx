import React, { useState } from "react";
import "./Navbar.css";

const Navbar = () => {
  const [active, setActive] = useState("home");

  const navItems = ["home", "about", "algorithms", "contact"];

  return (
    <nav className="navbar">
      <h2 className="logo">Sorting Visualizer</h2>
      <ul className="nav-links">
        {navItems.map((item) => (
          <li
            key={item}
            className={active === item ? "active" : ""}
            onClick={() => setActive(item)}
          >
            {item.toUpperCase()}
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
