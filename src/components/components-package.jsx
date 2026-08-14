// Storylines.jsx
export function Storylines({ stories }) {
  return (
    <div className="storylines">
      {stories.length === 0 ? (
        <p>No storylines yet this week.</p>
      ) : (
        stories.map((story, index) => (
          <div key={index} className={`storyline ${story.type}`}>
            <div className="storyline-icon">
              {story.type === 'upset' && '🔥'}
              {story.type === 'streak' && '🚀'}
              {story.type === 'milestone' && '⭐'}
              {story.type === 'trade' && '🔄'}
              {story.type === 'projection' && '📈'}
            </div>
            <div className="storyline-content">
              <h4>{story.title}</h4>
              <p>{story.description}</p>
              {story.teams && <span className="teams">{story.teams.join(' vs ')}</span>}
            </div>
          </div>
        ))
      )}
    </div>
  );
}

// AwardTracker.jsx
export function AwardTracker({ awards }) {
  return (
    <div className="award-tracker">
      <div className="awards-grid">
        {awards.map((award, index) => (
          <div key={index} className="award-card">
            <div className="award-icon">{award.icon}</div>
            <h4>{award.name}</h4>
            <p className="award-winner">{award.winner}</p>
            {award.value && <span className="award-value">{award.value}</span>}
          </div>
        ))}
      </div>
    </div>
  );
}

// ChampionshipHistory.jsx
export function ChampionshipHistory({ champions }) {
  return (
    <div className="championship-history">
      <div className="history-timeline">
        {champions.map((entry, index) => (
          <div key={index} className="history-entry">
            <div className="year-badge">{entry.year}</div>
            <div className="champion-info">
              <div className="champion">
                <span className="trophy">🏆</span>
                <strong>{entry.champion}</strong>
              </div>
              <div className="runner-up">
                <span>2nd:</span>
                <span>{entry.runnerUp}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Navbar.jsx
export function Navbar({ user, onLogout, darkMode, onToggleDarkMode }) {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-brand">
          <h1>🏈 Fantasy League</h1>
        </div>
        <div className="nav-links">
          <a href="/">League</a>
          {user && <a href="/my-team">My Team</a>}
        </div>
        <div className="nav-actions">
          <button className="theme-toggle" onClick={onToggleDarkMode}>
            {darkMode ? '☀️' : '🌙'}
          </button>
          {user ? (
            <div className="user-menu">
              <span>{user.name}</span>
              <button onClick={onLogout}>Logout</button>
            </div>
          ) : (
            <button className="login-btn">Login</button>
          )}
        </div>
      </div>
    </nav>
  );
}
