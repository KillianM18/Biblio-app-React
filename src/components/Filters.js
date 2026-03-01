import React from 'react';

const GENRES = ["Fantasy", "Science-Fiction", "Romance", "Policier", "Conte"];

function Filters({ searchTerm, onSearchChange, selectedGenre, onGenreChange, placeholder = "Rechercher un titre…" }) {
  return (
    <div className="filter-container">
      <input type="text" placeholder={placeholder} value={searchTerm} onChange={(e) => onSearchChange(e.target.value)}/>
      <select value={selectedGenre} onChange={(e) => onGenreChange(e.target.value)}>
        <option value="">Tous les genres</option>
        {GENRES.map((g) => (
          <option key={g} value={g}>{g}</option>
        ))}
      </select>
    </div>
  );
}

export default Filters;