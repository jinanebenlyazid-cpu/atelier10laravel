import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Fonction pour fermer le menu après un clic sur un lien
  const handleLinkClick = () => setMenuOpen(false);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">Gluten Free</Link>

        {/* Bouton toggle */}
        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-controls="navbarNav"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu */}
        <div className={`collapse navbar-collapse ${menuOpen ? "show" : ""}`} id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/" onClick={handleLinkClick}>Liste Produits</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/recherche" onClick={handleLinkClick}>Recherche</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/ajouter" onClick={handleLinkClick}>Ajouter Produit</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
