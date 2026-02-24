import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { initialBooks } from "./data/books";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";

function App() {
  const [books, setBooks] = useState(initialBooks);

  const handleLike = (id) => {
    setBooks(
      books.map((book) => {
        if (book.id === id) {
          if (book.hasLiked) {
            return { ...book, like: book.like - 1, hasLiked: false };
          } else {
            return { ...book, like: book.like + 1, hasLiked: true };
          }
        }
        return book;
      }),
    );
  };

  const handleToggleFavorite = (id) => {
    setBooks(
      books.map((book) =>
        book.id === id ? { ...book, favorite: !book.favorite } : book,
      ),
    );
  };

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <Home
              books={books}
              onLike={handleLike}
              onToggleFavorite={handleToggleFavorite}
            />
          }
        />
        <Route
          path="/profile"
          element={
            <Profile
              books={books}
              onLike={handleLike}
              onToggleFavorite={handleToggleFavorite}
            />
          }
        />
        <Route path="/parametres" element={<Settings />} />
      </Routes>
    </Router>
  );
}

export default App;
