import { useState } from "react";
import logoImg from "../../assets/logo.png";
import "./Navbar.css";
import OrderButton from "../OrderButton/OrderButton";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function openMenu() {
    setMenuOpen(true);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      <div id="nav-bar">
        <div id="logo">
          <img src={logoImg} alt="Brew bliss logo" />
          <h2>Brew Bliss</h2>
        </div>

        <div id="nav-links">
          <a href="#top">Home</a>
          <a href="#menu">Menu</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <OrderButton>Order Now</OrderButton>
        </div>

        {!menuOpen && (
          <button id="hamburger" onClick={openMenu}>
            ☰
          </button>
        )}
      </div>

      {menuOpen && <div className="overlay" onClick={closeMenu}></div>}

      <div className={`mobile-menu ${menuOpen ? "show" : ""}`}>
        <button className="close-btn" onClick={closeMenu}>
          ✕
        </button>

        <a href="#top" onClick={closeMenu}>
          Home
        </a>

        <a href="#menu" onClick={closeMenu}>
          Menu
        </a>

        <a href="#about" onClick={closeMenu}>
          About
        </a>

        <a href="#contact" onClick={closeMenu}>
          Contact
        </a>

        <OrderButton>Order Now</OrderButton>
      </div>
    </>
  );
}
