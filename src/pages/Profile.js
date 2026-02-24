import React, { useState } from 'react';
import BookCard from '../components/BookCard';

function Profile({ books, onLike, onToggleFavorite }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("");

  const favoriteBooks = books.filter((book) => {
    const isFav = book.favorite === true;
    const matchesSearch = book.nom.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGenre = selectedGenre === "" || book.genre === selectedGenre;
    
    return isFav && matchesSearch && matchesGenre;
  });

  const genres = ["Fantasy", "Science-Fiction", "Romance", "Policier", "Conte"];

  return (
    <main>
      <h1>Mon Profil - Mes Favoris</h1>

      <div className="search-filter">
        <input 
          type="text" 
          placeholder="Chercher dans mes favoris..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select value={selectedGenre} onChange={(e) => setSelectedGenre(e.target.value)}>
          <option value="">Tous les genres</option>
          {genres.map(g => <option key={g} value={g}>{g}</option>)}
        </select>
      </div>

      <div className="books-list">
        {favoriteBooks.length > 0 ? (
          favoriteBooks.map((book) => (
            <BookCard 
              key={book.id} 
              book={book} 
              onLike={onLike} 
              onToggleFavorite={onToggleFavorite}
            />
          ))
        ) : (
          <p>Aucun livre favori trouvé.</p>
        )}
      </div>
    </main>
  );
}

export default Profile;