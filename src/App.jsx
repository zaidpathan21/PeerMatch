import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import Profile from './components/Profile';
import Match from './components/Match';
import Dashboard from './components/Dashboard';

export default function App() {
  const [user, setUser] = useState(() => {
    // Tries to load user from browser storage (so you don't re-login on refresh)
    const raw = localStorage.getItem('pm_user');
    return raw ? JSON.parse(raw) : null;
  });
  const [page, setPage] = useState('profile');

  // Saves user data to browser storage whenever it changes
  useEffect(() => {
    if (user) localStorage.setItem('pm_user', JSON.stringify(user));
    else localStorage.removeItem('pm_user');
  }, [user]);

  // If no user is logged in, show the Login screen
  if (!user) return <Login setUser={setUser} />;

  // If logged in, show the navigation bar and the current page content
  return (
    <>
      <nav className="navbar navbar-light bg-light">
        <div className="container">
          <span className="navbar-brand">PeerMatch</span>
          <div>
            <button className="btn btn-link" onClick={() => setPage('profile')}>Profile</button>
            <button className="btn btn-link" onClick={() => setPage('match')}>Match</button>
            <button className="btn btn-link" onClick={() => setPage('dashboard')}>Dashboard</button>
            {/* Logout clears the user data */}
            <button className="btn btn-outline-danger ms-2" onClick={() => { setUser(null); localStorage.removeItem('pm_user'); }}>Logout</button>
          </div>
        </div>
      </nav>

      {/* Renders the selected component based on the 'page' state */}
      {page === 'profile' && <Profile user={user} setUser={setUser} />}
      {page === 'match' && <Match user={user} />}
      {page === 'dashboard' && <Dashboard user={user} />}
    </>
  );
}
