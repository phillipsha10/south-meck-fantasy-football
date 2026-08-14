import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import LeagueDashboard from './pages/LeagueDashboard';
import PersonalDashboard from './pages/PersonalDashboard';
import Navbar from './components/Navbar';

function App() {
  const [user, setUser] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    // Check if user is logged in (from localStorage)
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <Router>
      <div className={`app ${darkMode ? 'dark' : 'light'}`}>
        <Navbar
          user={user}
          onLogout={handleLogout}
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode(!darkMode)}
        />

        <Routes>
          <Route path="/" element={<LeagueDashboard user={user} />} />
          <Route path="/league" element={<LeagueDashboard user={user} />} />
          <Route
            path="/my-team"
            element={user ? <PersonalDashboard user={user} /> : <LeagueDashboard user={user} />}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
