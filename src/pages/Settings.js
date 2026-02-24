import React from 'react';

function Settings({ darkMode, onToggleTheme }) {
  return (
    <main>
      <h1>Paramètres</h1>
      <div style={{ marginTop: '20px' }}>
        <p>Thème actuel : <strong>{darkMode ? "Sombre" : "Clair"}</strong></p>
        <button onClick={onToggleTheme}>
          Passer au mode {darkMode ? "Clair" : "Sombre"}
        </button>
      </div>
    </main>
  );
}

export default Settings;