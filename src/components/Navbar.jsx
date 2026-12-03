import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useAppContext } from "../context/AppContext";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false); // Local State
  const { darkMode, toggleTheme, favorites } = useAppContext();

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <strong>TokoKita</strong>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </button>
      </div>
      <div className={`nav-links ${menuOpen ? "open" : ""}`}>
        <NavLink to="/" end onClick={() => setMenuOpen(false)}>Beranda</NavLink>
        <NavLink to="/katalog" onClick={() => setMenuOpen(false)}>Katalog</NavLink>
        <NavLink to="/tambah" onClick={() => setMenuOpen(false)}>+ Tambah Produk</NavLink>
        <span>Favorit: {favorites.length}</span>
        <button onClick={toggleTheme}>
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>
      </div>
    </nav>
  );
}