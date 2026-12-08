import { useCallback, useEffect, useState } from 'react';
import {
  ArrowDownLeft,
  ArrowLeftRight,
  ChevronDown,
  Clock3,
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

const INCOMING_TYPES = ['credit', 'received', 'deposit', 'incoming'];
const OUTGOING_TYPES = ['debit', 'sent', 'withdrawal', 'outgoing'];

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

function readableDate(value) {
  if (!value) return 'Date unavailable';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Date unavailable';

  return new Intl.DateTimeFormat('en-NG', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

function transactionDirection(transaction) {
  const type = String(transaction.type || transaction.direction || '').toLowerCase();
  if (INCOMING_TYPES.includes(type)) return 'incoming';
  if (OUTGOING_TYPES.includes(type)) return 'outgoing';
  return 'unknown';
}

export default function Dashboard({ user, logout }) {
  const [wallet, setWallet] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [walletError, setWalletError] = useState('');
  const [transactionError, setTransactionError] = useState('');
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [tab, setTab] = useState('all');
  const [logoutError, setLogoutError] = useState('');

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
    const controller = new AbortController();
    load(controller.signal);
    return () => controller.abort();
  }, [load]);

  const filteredTransactions = transactions.filter((transaction) => (
    tab === 'all' || transactionDirection(transaction) === tab
  ));

  async function handleLogout() {
    setLogoutError('');
    try {
      await logout();
    } catch (error) {
      setLogoutError(error.message);
    }
  }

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
          <a href="#overview" className="nav-item active" onClick={() => setMenuOpen(false)}>
            <HomeIcon size={19} /> Overview
          </a>
          <a href="#transactions" className="nav-item" onClick={() => setMenuOpen(false)}>
            <ArrowLeftRight size={19} /> Transactions
          </a>
          <a href="#profile" className="nav-item" onClick={() => setMenuOpen(false)}>
            <UserRound size={19} /> My profile
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-help">
            <HelpCircle size={18} />
            <div>
              <strong>Need a hand?</strong>
              <small>We're here to help.</small>
            </div>
          </div>
          {logoutError && <p className="form-error" role="alert">{logoutError}</p>}
          <button type="button" className="nav-item logout-item" onClick={handleLogout}>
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
              <h1>Overview<span className="title-dot">.</span></h1>
            </div>
          </div>
          <div className="top-profile">
            <span className="avatar">{String(displayName).charAt(0).toUpperCase()}</span>
            <div className="top-profile-info">
              <strong>{displayName}</strong>
              <small>{email}</small>
            </div>
            <ChevronDown size={17} />
          </div>
        </header>

        <div className="dashboard-content">
          <div className="greeting">
            <h2>Hello, {displayName.split(' ')[0]} <span>👋</span></h2>
            <p>Here's what's happening with your Paeko account.</p>
          </div>

          <div className="dashboard-grid">
            <section className="wallet-card" aria-label="Wallet overview">
              <div className="wallet-card-top">
                <div className="wallet-card-label"><Wallet size={19} /> My wallet</div>
                <span className="wallet-status">
                  <span /> {walletError ? 'Unavailable' : 'Account overview'}
                </span>
              </div>
              <div className="balance-label">Available balance</div>
              <div className="balance-value">{loading ? 'Loading…' : money(balance, currency)}</div>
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
                <div><small>Account name</small><strong>{displayName}</strong></div>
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

          <section className="activity-section" id="transactions">
            <div className="activity-head">
              <div>
                <span className="dash-small-label">YOUR ACTIVITY</span>
                <h3>Transaction history</h3>
                <p>Keep track of payments in one place.</p>
              </div>
              <button type="button" className="outline-btn" onClick={() => load()} disabled={loading}>
                <RefreshCw size={16} /> Refresh
              </button>
            </div>

            <div className="activity-panel">
              <div className="activity-tabs" role="tablist" aria-label="Filter transactions">
                {[
                  ['all', 'All transactions'],
                  ['incoming', 'Money in'],
                  ['outgoing', 'Money out'],
                ].map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={tab === id}
                    className={`activity-tab ${tab === id ? 'selected' : ''}`}
                    onClick={() => setTab(id)}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {loading ? (
                <div className="empty-history"><Clock3 size={26} /><strong>Loading activity…</strong></div>
              ) : transactionError ? (
                <div className="empty-history">
                  <Clock3 size={27} />
                  <strong>Transaction history isn't available yet</strong>
                  <p>{transactionError}</p>
                  <button className="outline-btn" type="button" onClick={() => load()}>
                    Try again
                  </button>
                </div>
              ) : filteredTransactions.length === 0 ? (
                <div className="empty-history">
                  <div className="empty-icon"><ArrowLeftRight size={25} /></div>
                  <strong>No transactions yet</strong>
                  <p>When you start receiving payments, your activity will appear here.</p>
                </div>
              ) : (
                <div className="transaction-list">
                  {filteredTransactions.map((transaction, index) => {
                    const incoming = transactionDirection(transaction) === 'incoming';
                    const transactionAmount = Number(transaction.amount);
                    return (
                      <div className="transaction-row" key={transaction.id || transaction.reference || index}>
                        <div className={`tx-icon ${incoming ? 'incoming' : ''}`}>
                          <ArrowDownLeft size={20} />
                        </div>
                        <div className="tx-details">
                          <strong>
                            {transaction.description || transaction.title || (incoming ? 'Payment received' : 'Payment')}
                          </strong>
                          <small>
                            {readableDate(transaction.createdAt || transaction.date || transaction.timestamp)}
                            {' · '}{transaction.status || 'Transaction'}
                          </small>
                        </div>
                        <strong className={`tx-amount ${incoming ? 'incoming' : ''}`}>
                          {incoming ? '+' : '−'}
                          {money(Number.isFinite(transactionAmount) ? Math.abs(transactionAmount) : null, transaction.currency || currency)}
                        </strong>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </section>

          <footer className="dash-footer">
            <span>Paeko © {new Date().getFullYear()}</span>
            <span>Simplified Payments Beyond Borders.</span>
          </footer>
        </div>
      </main>
    </div>
  );
}
