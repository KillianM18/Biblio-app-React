import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function Navbar() {
  const location = useLocation();

  return (
    <nav>
      <Link to="/" className="nav-logo">Bibliothèque</Link>
      <ul>
        <li>
          <Link to="/" className={location.pathname === '/' ? 'active' : ''}>
            Accueil
          </Link>
        </li>
        <li>
          <Link to="/profile" className={location.pathname === '/profile' ? 'active' : ''}>
            Favoris
          </Link>
        </li>
        <li>
          <Link to="/parametres" className={location.pathname === '/parametres' ? 'active' : ''}>
            Paramètres
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;