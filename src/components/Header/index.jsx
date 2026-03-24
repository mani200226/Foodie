import { useState } from "react";
import "./index.css";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header className="header">
      <div className="nav-container">
        
        <h1 className="logo">Foodie</h1>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#menu">Menu</a>
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href="#book"><button className="cta-btn">Book a Table</button></a>

        <div className="menu-icon" onClick={toggleMenu}>
          ☰
        </div>
      </div>

      {isOpen && (
        <div className="mobile-menu">
          <a href="#home" onClick={toggleMenu}>Home</a>
          <a href="#menu" onClick={toggleMenu}>Menu</a>
          <a href="#about" onClick={toggleMenu}>About</a>
          <a href="#experience" onClick={toggleMenu}>Experience</a>
          <a href="#contact" onClick={toggleMenu}>Contact</a>
          <button className="cta-btn mobile">Book a Table</button>
        </div>
      )}
    </header>
  );
};

export default Header;