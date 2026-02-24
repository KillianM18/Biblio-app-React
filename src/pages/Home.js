import React, { useState } from 'react';
import BookCard from '../components/BookCard';

function Home({ books, onLike, onToggleFavorite }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("");

  const filteredBooks = books.filter((book) => {
    const matchesSearch = book.nom.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGenre = selectedGenre === "" || book.genre === selectedGenre;
    return matchesSearch && matchesGenre;
  });

  const genres = ["Fantasy", "Science-Fiction", "Romance", "Policier", "Conte"];

  return (
    <main>
      <h1>Bibliothèque</h1>

      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <input 
          type="text" 
          placeholder="Rechercher par titre..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select value={selectedGenre} onChange={(e) => setSelectedGenre(e.target.value)}>
          <option value="">Tous les genres</option>
          {genres.map(g => <option key={g} value={g}>{g}</option>)}
        </select>
      </div>

      <div>
        {filteredBooks.map((book) => (
          <BookCard 
            key={book.id} 
            book={book} 
            onLike={onLike} 
            onToggleFavorite={onToggleFavorite}
          />
        ))}
      </div>
    </main>
  );
}

export default Home;