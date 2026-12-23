import { Link, NavLink, useLocation } from 'react-router-dom';
import { Bell, Landmark, Repeat2 } from 'lucide-react';
import Trade from './Trade.jsx';
import { Profile, Setup, Notifications } from './Account.jsx';
import SignOut from '../components/SignOut.jsx';
import Activity from './Activity.jsx';
import { useCallback, useEffect, useState } from 'react';
import {

  ArrowLeftRight,
  ChevronDown,

  HelpCircle,
  Home as HomeIcon,
  LogOut,
  Menu,
  RefreshCw,
  ShieldCheck,
  UserRound,
  Wallet,
  X,
} from 'lucide-react';
import Brand from '../components/Brand.jsx';
import { walletApi } from '../lib/api.js';

function money(value, currency = 'NGN') {
  if (value == null || !Number.isFinite(Number(value))) return '—';

  try {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency,
      maximumFractionDigits: 2,
    }).format(Number(value));
  } catch {
    return `${currency} ${Number(value).toLocaleString('en-NG')}`;
  }
}

export default function Dashboard({ user, logout }) {
  const [wallet, setWallet] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [walletError, setWalletError] = useState('');
  const [transactionError, setTransactionError] = useState('');
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  const [confirm, setConfirm] = useState(false);
  const { pathname } = useLocation();
  const page = pathname.split('/')[1];
  const preference = 'paeko.hideBalance.' + user.id;
  const [hidden, setHidden] = useState(() => localStorage.getItem(preference) === 'true');
  function toggle() {
    localStorage.setItem(preference, String(!hidden));
    setHidden(!hidden);
  }
  function signOut() {
    setMenuOpen(false);
    setConfirm(true);
  }
  const links = [
    ['dashboard','Overview',HomeIcon], ['trade','Exchange',Repeat2],
    ['transactions','Transactions',ArrowLeftRight], ['banks','Bank accounts',Landmark],
    ['notifications','Notifications',Bell], ['profile','My profile',UserRound],
  ];
  const title = links.find(([key])=>key === page)?.[1] || 'Identity verification';

  const email = user?.email || 'Paeko member';
  const displayName = user?.name || user?.fullName || email.split('@')[0];
  const currency = wallet?.currency || 'NGN';
  const balance = wallet?.balance ?? wallet?.availableBalance;

  const load = useCallback(async (signal) => {
    setLoading(true);
    setWalletError('');
    setTransactionError('');

    // Wallet routes are not yet available in the uploaded Express backend.
    // Show accurate empty/unavailable states until these endpoints exist.
    const [walletResult, transactionsResult] = await Promise.allSettled([
      walletApi.summary(signal),
      walletApi.transactions(signal),
    ]);

    if (signal?.aborted) return;

    if (walletResult.status === 'fulfilled') {
      const response = walletResult.value;
      setWallet(response?.wallet || response || null);
    } else {
      setWallet(null);
      setWalletError(
        walletResult.reason?.status === 404
          ? 'Wallet data is not available yet.'
          : walletResult.reason?.message || 'Unable to load your wallet.',
      );
    }

    if (transactionsResult.status === 'fulfilled') {
      const response = transactionsResult.value;
      const list = Array.isArray(response)
        ? response
        : Array.isArray(response?.transactions)
          ? response.transactions
          : Array.isArray(response?.items)
            ? response.items
            : [];
      setTransactions(list);
    } else {
      setTransactions([]);
      setTransactionError(
        transactionsResult.reason?.status === 404
          ? 'Transaction history is not available yet.'
          : transactionsResult.reason?.message || 'Unable to load transactions.',
      );
    }

    setLoading(false);
  }, []);

  useEffect(() => {
    if (!['dashboard', 'transactions'].includes(page)) return;
    const controller = new AbortController();
    load(controller.signal);
    return () => controller.abort();
  }, [load,page]);

  return (
    <div className="dashboard">
      <aside className={`sidebar ${menuOpen ? 'sidebar-visible' : ''}`}>
        <div className="sidebar-top">
          <Brand />
          <button
            type="button"
            className="mobile-close"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <X size={22} />
          </button>
        </div>

        <p className="sidebar-caption">YOUR SPACE</p>
        <nav className="side-nav" aria-label="Dashboard navigation">
          {links.map(([key,label,Icon])=><NavLink key={key} to={'/'+key} className="nav-item" onClick={()=>setMenuOpen(false)}><Icon size={19}/>{label}</NavLink>)}
        </nav>

        <div className="sidebar-bottom">
          <Link to="/support" className="sidebar-help">
            <HelpCircle size={18} />
            <div>
              <strong>Need a hand?</strong>
              <small>Visit the help centre.</small>
            </div>
          </Link>
          <button type="button" className="nav-item logout-item" onClick={signOut}>
            <LogOut size={19} /> Sign out
          </button>
        </div>
      </aside>

      {menuOpen && (
        <button
          type="button"
          className="mobile-scrim"
          aria-label="Close navigation"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <main className="dashboard-main" id="overview">
        <header className="dash-header">
          <div className="dash-heading-row">
            <button
              type="button"
              className="menu-toggle"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={23} />
            </button>
            <div>
              <span className="dash-small-label">MY DASHBOARD</span>
              <h1>{title}<span className="title-dot">.</span></h1>
            </div>
          </div>
          <Link to="/profile" className="top-profile">
            <span className="avatar">{String(displayName).charAt(0).toUpperCase()}</span>
            <div className="top-profile-info">
              <strong>{displayName}</strong>
              <small>{email}</small>
            </div>
            <ChevronDown size={17} />
          </Link>
        </header>

        <div className="dashboard-content">
          {confirm && <SignOut logout={logout} close={()=>setConfirm(false)}/>}
          {page === 'profile' && <Profile {...{user, signOut, hidden, toggle}}/>}
          {page === 'trade' && <Trade/>}
          {page === 'notifications' && <Notifications/>}
          {page === 'banks' && <Setup bank/>}
          {page === 'verification' && <Setup/>}
          {page === 'dashboard' && <>
          <div className="greeting">
            <h2>Hello, {displayName.split(' ')[0]} <span>👋</span></h2>
            <p>Here's what's happening with your Paeko account.</p>
          </div>

          <div className="dashboard-grid">
            <section className="wallet-card" aria-label="Wallet overview">
              <div className="wallet-card-top">
                <div className="wallet-card-label"><Wallet size={19} /> My wallet</div>
                <span className="wallet-status">
                  <span /> {walletError ? 'Unavailable' : wallet ? 'Account overview' : 'Coming soon'}
                </span>
              </div>
              <div className="balance-label">Available balance</div>
              <div className="balance-value">{hidden ? '••••' : loading ? 'Loading…' : money(balance, currency)}</div>
              <div className="balance-foot"><span>Currency</span><strong>{currency}</strong></div>
              <div className="wallet-bg-circle circle-a" />
              <div className="wallet-bg-circle circle-b" />
            </section>

            <section className="account-card" id="profile">
              <div className="section-title account-section-title">
                <h3>Account details</h3>
                <UserRound size={19} />
              </div>
              <div className="account-details">
                <div><small>Profile</small><strong><Link to="/profile">View settings →</Link></strong></div>
                <div><small>Email address</small><strong className="break-email">{email}</strong></div>
                <div>
                  <small>Account access</small>
                  <strong className="verified"><ShieldCheck size={15} /> Email OTP sign-in</strong>
                </div>
              </div>
            </section>
          </div>

          {walletError && (
            <div className="inline-notice" role="status">
              <span>{walletError}</span>
              <button type="button" onClick={() => load()}>
                <RefreshCw size={15} /> Retry
              </button>
            </div>
          )}

          <div className="pk-actions">
            <Link className="pk-button" to="/trade">Explore exchange</Link>
            <Link className="pk-soft" to="/verification">Verification</Link>
          </div>
          </>}
          {['dashboard','transactions'].includes(page) &&
            <Activity {...{transactions, loading, transactionError, load}} compact={page === 'dashboard'}/>}
          <footer className="dash-footer">
            <span>Paeko © {new Date().getFullYear()}</span>
            <span>Simplified Payments Beyond Borders.</span>
          </footer>
        </div>
      </main>
    </div>
  );
}
