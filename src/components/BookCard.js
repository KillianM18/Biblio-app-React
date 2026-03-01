import React from "react";

function BookCard({ book, onLike, onToggleFavorite }) {
  return (
    <div className="book-card">
      <div className="book-card-genre">{book.genre}</div>
      <h2>{book.nom}</h2>
      <p className="book-description">{book.description}</p>

      <div className="book-card-footer">
        <div className="like-count">
          <span className="like-number">{book.like}</span> lecteurs
        </div>

        <div className="card-actions">
          <button
            className={`btn-like${book.hasLiked ? " liked" : ""}`}
            onClick={() => onLike(book.id)}
            title={book.hasLiked ? "Retirer mon like" : "J'aime"}
          >
            {book.hasLiked ? "♥ Aimé" : "♡ Like"}
          </button>
          <button
            className={`btn-fav${book.favorite ? " favorited" : ""}`}
            onClick={() => onToggleFavorite(book.id)}
            title={
              book.favorite ? "Retirer des favoris" : "Ajouter aux favoris"
            }
          >
            {book.favorite ? "★ Favoris" : "☆ Favoris"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default BookCard;
