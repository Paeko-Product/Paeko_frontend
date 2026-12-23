import Info from './pages/Info.jsx';

import { useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';

import HomePage from './pages/HomePage.jsx';
import SignIn from './pages/SignIn.jsx';
import Verify from './pages/Verify.jsx';
import Dashboard from './pages/Dashboard.jsx';

import { authApi } from './lib/api.js';

export default function App() {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);
  const navigate = useNavigate();

  const [failed,setFailed] = useState(false);
  const [attempt,setAttempt] = useState(0);
  const { pathname, search } = useLocation();
  useEffect(()=>{ window.scrollTo(0,0); },[pathname]);
  useEffect(()=>{
    function expire() { setUser(null); }
    window.addEventListener('paeko:expired',expire);
    return ()=>window.removeEventListener('paeko:expired',expire);
  },[]);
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
       .catch((error) => {
        if (active) { setUser(null); setFailed(error.status !== 401 && error.status !== 403); }
      })
      .finally(() => {
        if (active) setChecking(false);
      });

    return () => {
      active = false;
    };
  }, [attempt]);

  async function logout() {
    try {
      await authApi.logout();
    } catch (err) {
      if (err.status !== 401) throw err;
    }
    sessionStorage.removeItem('paeko_pending_email');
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

      {['dashboard','trade','profile','verification','banks','transactions','notifications'].map(page =>
        <Route key={page} path={'/'+page} element={
          checking ? <div className="app-loading">Loading Paeko…</div> :
          user ? <Dashboard key={user.id} user={user} logout={logout}/> :
          failed ? <main className="pk-info"><section className="pk-panel">
            <h2>Couldn’t check your session</h2>
            <button className="pk-button" onClick={()=>{setChecking(true);setFailed(false);setAttempt(n=>n+1);}}>Retry</button>
          </section></main> :
          <Navigate to="/signin" state={{ destination: pathname + search }} replace />
        }/>
      )}
      {['support','terms','privacy'].map(page=><Route key={page} path={'/'+page} element={<Info page={page}/>}/>)}
      <Route path="*" element={<Info page="missing"/>}/>
    </Routes>
  );
}
