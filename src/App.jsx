
import { useEffect, useState } from 'react';
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom';

import HomePage from './pages/HomePage.jsx';
import SignIn from './pages/SignIn.jsx';
import Verify from './pages/Verify.jsx';
import Dashboard from './pages/Dashboard.jsx';

import { authApi } from './lib/api.js';

export default function App() {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);
  const navigate = useNavigate();

  async function refreshUser() {
    const data = await authApi.me();
    const resolved = data?.user ?? data;

    if (!resolved || typeof resolved !== 'object') {
      throw new Error('Could not load account profile.');
    }

    setUser(resolved);
    return resolved;
  }

  useEffect(() => {
    let active = true;

    authApi.me()
      .then((data) => {
        if (active) {
          setUser(data?.user ?? null);
        }
      })
      .catch(() => {
        if (active) setUser(null);
      })
      .finally(() => {
        if (active) setChecking(false);
      });

    return () => {
      active = false;
    };
  }, []);

  async function logout() {
    await authApi.logout();
    setUser(null);
    navigate('/signin', { replace: true });
  }

  return (
    <Routes>
      {/* Existing Paeko landing page */}
      <Route path="/" element={<HomePage />} />

      {/* Authentication */}
      <Route
        path="/signin"
        element={<SignIn user={user} checking={checking} />}
      />

      <Route
        path="/verify"
        element={
          <Verify
            user={user}
            checking={checking}
            refreshUser={refreshUser}
          />
        }
      />

      {/* Protected wallet dashboard */}
      <Route
        path="/dashboard"
        element={
          checking ? (
            <div className="app-loading">
              Loading Paeko...
            </div>
          ) : user ? (
            <Dashboard user={user} logout={logout} />
          ) : (
            <Navigate to="/signin" replace />
          )
        }
      />
      {/* Unknown routes */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
