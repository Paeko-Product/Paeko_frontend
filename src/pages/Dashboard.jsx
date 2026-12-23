import Soon from '../components/Soon.jsx';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Bell, Landmark, Repeat2 } from 'lucide-react';
import Trade from './Trade.jsx';
import { Profile, Setup, Notifications } from './Account.jsx';
import SignOut from '../components/SignOut.jsx';
import Activity from './Activity.jsx';
import { useCallback, useEffect, useRef, useState } from 'react';
import {

  ArrowLeftRight,

  HelpCircle,
  Home as HomeIcon,
  LogOut,
  Menu,
  RefreshCw,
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
  const opener = useRef(null);
  const dismiss = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;
    const desktop = window.matchMedia('(min-width: 801px)');
    const trigger = opener.current;
    function close() { setMenuOpen(false); }
    function onKey(event) {
      if (event.key === 'Escape') close();
    }
    const frame = requestAnimationFrame(() => {
      dismiss.current?.focus({ preventScroll: true });
    });
    desktop.addEventListener('change', close);
    document.addEventListener('keydown', onKey);
    return () => {
      cancelAnimationFrame(frame);
      desktop.removeEventListener('change', close);
      document.removeEventListener('keydown', onKey);
      trigger?.focus({ preventScroll: true });
    };
  }, [menuOpen]);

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
  const upcoming = ['trade', 'banks', 'notifications', 'verification'];
  if (!walletApi.hasTransactions) upcoming.push('transactions');
  const title = links.find(([key])=>key === page)?.[1] || 'Identity verification';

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
      <aside id="account-menu" role={menuOpen ? 'dialog' : undefined}
        aria-modal={menuOpen || undefined} aria-label="Account menu" className={`sidebar ${menuOpen ? 'sidebar-visible' : ''}`}>
        <div className="sidebar-top">
          <Brand />
          <button
            type="button"
            ref={dismiss}
            className="mobile-close"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <X size={22} />
          </button>
        </div>

        <p className="sidebar-caption">YOUR SPACE</p>
        <nav className="side-nav" aria-label="Dashboard navigation">
          {links.map(([key,label,Icon])=><NavLink key={key} to={'/'+key} className="nav-item" onClick={()=>setMenuOpen(false)}><Icon size={19}/>{label}{upcoming.includes(key) && <Soon/>}</NavLink>)}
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

      <div className="mobile-scrim" aria-hidden="true" onClick={() => setMenuOpen(false)} />

      <nav className="account-tabs" aria-label="Quick navigation" inert={menuOpen ? '' : undefined}>
        {links.slice(0, 3).map(([key, label, Icon]) => (
          <NavLink key={key} to={'/' + key}>
            <Icon size={22} aria-hidden="true" />
            {key === 'dashboard' ? 'Home' : label}
          </NavLink>
        ))}
        <button type="button" ref={opener} aria-expanded={menuOpen}
          aria-haspopup="dialog" aria-controls="account-menu"
          className={links.slice(0, 3).some(([key]) => key === page) ? '' : 'active'}
          onClick={() => setMenuOpen(true)}>
          <Menu size={22} aria-hidden="true" />
          More
        </button>
      </nav>
      <main inert={menuOpen ? '' : undefined} className="dashboard-main" id="overview">
        <header className="dash-header">
          <div className="dash-heading-row">
            <div>
              <span className="dash-small-label">MY DASHBOARD</span>
              <h1>{title}<span className="title-dot">.</span> {upcoming.includes(page) && <Soon/>}</h1>
            </div>
          </div>
          <Link to="/profile" className="avatar" aria-label="Open my profile">
            <UserRound size={20} aria-hidden="true" />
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
          <div className="dashboard-grid">
            <section className="wallet-card" aria-label="Wallet overview">
              <div className="wallet-card-top">
                <div className="wallet-card-label"><Wallet size={19} /> My wallet</div>
                {!walletApi.hasSummary ? <Soon/> : <span className="wallet-status">
                  <span /> {walletError ? 'Unavailable' : loading ? 'Loading' : 'Account overview'}
                </span>}
              </div>
              <div className="balance-label">Available balance</div>
              <div className="balance-value">{hidden ? '••••' : loading ? 'Loading…' : money(balance, currency)}</div>
              <div className="balance-foot"><span>Currency</span><strong>{currency}</strong></div>
              <div className="wallet-bg-circle circle-a" />
              <div className="wallet-bg-circle circle-b" />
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
            <Link className="pk-button" to="/trade">Exchange <Soon/></Link>
            <Link className="pk-soft" to="/verification">Verification <Soon/></Link>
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
