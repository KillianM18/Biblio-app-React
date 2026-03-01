import React from 'react';

function Settings({ darkMode, onToggleTheme }) {
  return (
    <main>
      <div className="page-header">
        <h1><span>Paramètres</span></h1>
        <p>Personnalisez votre expérience de lecture</p>
      </div>

      <div className="settings-container">
        <div className="settings-card">
          <div>
            <div className="settings-label">Thème actuel</div>
            <div className="settings-value">{darkMode ? "Sombre" : "Clair"}</div>
          </div>
          <button className="btn-theme" onClick={onToggleTheme}>
            {darkMode ? "☀ Mode Clair" : "☽ Mode Sombre"}
          </button>
        </div>
      </div>
    </main>
  );
}

export default Settings;