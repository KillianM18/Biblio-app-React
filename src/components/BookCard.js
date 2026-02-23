import React from 'react';

function BookCard({ book, onLike, onToggleFavorite }) {
    return (
        <div className="book-card">
            <h2>{book.nom}</h2>
            <p>{book.description}</p>
            <p><strong>Genre:</strong> {book.genre}</p>
            <p><strong>Likes:</strong> {book.like}</p>
            <button onClick={() => onLike(book.id)}>Like</button>
            <button onClick={() => onToggleFavorite(book.id)}>
                {book.favorite ? 'Retirer des Favoris' : 'Ajouter aux Favoris'}
            </button>
        </div>
    );
}

export default BookCard;