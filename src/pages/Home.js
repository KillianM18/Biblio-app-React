import React, { useState } from 'react';
import BookCard from '../components/BookCard';
import Filters from '../components/Filters';

function Home({ books, onLike, onToggleFavorite }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("");

  const filteredBooks = books.filter((book) => {
    const matchesSearch = book.nom.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGenre = selectedGenre === "" || book.genre === selectedGenre;
    return matchesSearch && matchesGenre;
  });

  return (
    <main>
      <div className="page-header">
        <h1>La <span>Bibliothèque</span></h1>
        <p>{books.length} œuvres à découvrir</p>
      </div>

      <Filters searchTerm={searchTerm} onSearchChange={setSearchTerm} selectedGenre={selectedGenre} onGenreChange={setSelectedGenre} placeholder="Rechercher un titre…"/>

      <div className="results-meta">
        {filteredBooks.length} résultat{filteredBooks.length !== 1 ? "s" : ""}
        {selectedGenre ? ` — ${selectedGenre}` : ""}
        {searchTerm ? ` pour « ${searchTerm} »` : ""}
      </div>

      <div className="books-list">
        {filteredBooks.length > 0 ? (
          filteredBooks.map((book, i) => (
            <div key={book.id} style={{ animationDelay: `${i * 0.06}s` }}>
              <BookCard book={book} onLike={onLike} onToggleFavorite={onToggleFavorite} />
            </div>
          ))
        ) : (
          <div className="empty-state">
            <div className="empty-icon">📚</div>
            <p>Aucun livre ne correspond à votre recherche.</p>
          </div>
        )}
      </div>
    </main>
  );
}

export default Home;