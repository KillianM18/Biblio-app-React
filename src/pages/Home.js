import React from 'react';
import BookCard from '../components/BookCard';

function Home({ books, onLike, onToggleFavorite }) {
    console.log("Mes livres dans Home :", books);
  return (
    <main>
      <h1>Liste des livres</h1>
      <div>
        {books.map((book) => (
          <BookCard key={book.id} book={book} onLike={onLike} onToggleFavorite={onToggleFavorite}/>
        ))}
      </div>
    </main>
  );
}

export default Home;