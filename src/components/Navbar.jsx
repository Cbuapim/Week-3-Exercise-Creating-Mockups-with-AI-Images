import { useState } from 'react';
import './Navbar.css';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="logo">
          <span className="logo-icon">&#9881;</span>
          <span className="logo-text">ORBITAL FORGE</span>
          <span className="logo-subtitle">VOID REPAIR STATION</span>
        </div>

        <button
          className={`hamburger ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>

        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <li><a href="#home" onClick={() => setMenuOpen(false)}>HOME</a></li>
          <li><a href="#services" onClick={() => setMenuOpen(false)}>SERVICES</a></li>
          <li><a href="#bay" onClick={() => setMenuOpen(false)}>DOCKING BAY</a></li>
          <li><a href="#contact" onClick={() => setMenuOpen(false)}>VOXLINK</a></li>
        </ul>

        <div className="nav-warning">
          <span className="blink">&#9888;</span> STATION OPERATIONAL
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
