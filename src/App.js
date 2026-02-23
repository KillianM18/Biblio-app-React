import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { livresInitiaux } from './data/livres';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Profile from './pages/Profile';
import Settings from './pages/Settings';

function App() {
  const [livres, setLivres] = useState(livresInitiaux);

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home livres={livres} setLivres={setLivres} />} />
        <Route path="/profile" element={<Profile livres={livres} setLivres={setLivres} />} />
        <Route path="/parametres" element={<Settings />} />
      </Routes>
    </Router>
  );
}

export default App;