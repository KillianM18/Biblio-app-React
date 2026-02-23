import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav>
      <Link to="/">Accueil</Link> | <Link to="/profile">Profil</Link>
    </nav>
  );
}

export default Navbar;