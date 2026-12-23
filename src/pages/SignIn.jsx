import { useState } from 'react';
import { ArrowRight, LockKeyhole, Mail } from 'lucide-react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import AuthShell from '../components/AuthShell.jsx';
import { authApi } from '../lib/api.js';

export default function SignIn({ user, checking }) {
  const navigate = useNavigate();
  const destination = useLocation().state?.destination || '/dashboard';
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    if (loading) return;

    setError('');
    setLoading(true);

    const normalizedEmail = email.trim().toLowerCase();
    try {
      await authApi.requestOtp(normalizedEmail);
      sessionStorage.setItem('paeko_pending_email', normalizedEmail);
      navigate('/verify', { state: { email: normalizedEmail, destination } });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  if (!checking && user) {
    return <Navigate to={destination} replace />;
  }

  return (
    <AuthShell>
      <section className="auth-form-container">
        <span className="eyebrow">
          <span className="eyebrow-dot" /> WELCOME TO PAEKO
        </span>

        <h2>
          Welcome back<span className="title-dot">.</span>
        </h2>
        <p className="form-lead">
          Sign in to your Paeko account. We're glad to see you again.
        </p>

        <form className="form-stack" onSubmit={handleSubmit}>
          <label htmlFor="signin-email" className="field-label">
            Email address
          </label>

          <div className="input-wrap">
            <Mail size={19} aria-hidden="true" />
            <input
              id="signin-email"
              type="email"
              autoComplete="email"
              inputMode="email"
              placeholder="you@business.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              disabled={loading}
              required
            />
          </div>

          {error && <div className="form-error" role="alert">{error}</div>}

          <button
            className="primary-btn"
            type="submit"
            disabled={loading || !email.trim()}
          >
            {loading ? 'Sending your code…' : 'Continue with email'}
            {!loading && <ArrowRight size={19} aria-hidden="true" />}
          </button>

          <div className="form-hint">
            <LockKeyhole size={16} aria-hidden="true" />
            No password needed. We'll send you a secure sign-in code.
          </div>
        </form>

        <div className="auth-bottom-note">
          New to Paeko? <span>Enter your email to get started.</span>
        </div>
      </section>
    </AuthShell>
  );
}
