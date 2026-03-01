import React, { useState } from 'react';
import BookCard from '../components/BookCard';
import Filters from '../components/Filters';

function Profile({ books, onLike, onToggleFavorite }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("");

  const favoriteBooks = books.filter((book) => {
    const isFav = book.favorite === true;
    const matchesSearch = book.nom.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGenre = selectedGenre === "" || book.genre === selectedGenre;
    return isFav && matchesSearch && matchesGenre;
  });

  const totalFavs = books.filter((b) => b.favorite).length;

  return (
    <main>
      <div className="page-header">
        <h1>Mes <span>Favoris</span></h1>
        <p>{totalFavs} livre{totalFavs !== 1 ? 's' : ''} dans votre collection</p>
      </div>

      <Filters searchTerm={searchTerm} onSearchChange={setSearchTerm} selectedGenre={selectedGenre} onGenreChange={setSelectedGenre} placeholder="Rechercher dans mes favoris…"/>

      <div className="books-list">
        {favoriteBooks.length > 0 ? (
          favoriteBooks.map((book, i) => (
            <div key={book.id} style={{ animationDelay: `${i * 0.06}s` }}>
              <BookCard book={book} onLike={onLike} onToggleFavorite={onToggleFavorite} />
            </div>
          ))
        ) : (
          <div className="empty-state">
            <div className="empty-icon">☆</div>
            <p>
              {totalFavs === 0 ? "Vous n'avez pas encore de favoris. Explorez la bibliothèque !" : "Aucun favori ne correspond à votre recherche."}
            </p>
          </div>
        )}
      </div>
    </main>
  );
}

export default Profile;