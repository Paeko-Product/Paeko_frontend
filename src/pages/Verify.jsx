import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, MailCheck, RefreshCw } from 'lucide-react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import AuthShell from '../components/AuthShell.jsx';
import { authApi } from '../lib/api.js';

const CODE_LENGTH = 6;
const RESEND_COOLDOWN_SECONDS = 60;

export default function Verify({ user, checking, refreshUser }) {
  const location = useLocation();
  const navigate = useNavigate();
  const destination = location.state?.destination || '/dashboard';
  const email = location.state?.email || sessionStorage.getItem('paeko_pending_email');

  const [digits, setDigits] = useState(Array(CODE_LENGTH).fill(''));
  const [busy, setBusy] = useState(false);
  const [resending, setResending] = useState(false);
  const [cooldown, setCooldown] = useState(RESEND_COOLDOWN_SECONDS);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const inputs = useRef([]);

  useEffect(() => {
    if (cooldown <= 0) return undefined;
    const timer = setTimeout(() => setCooldown((seconds) => seconds - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  function enterDigits(index, rawValue) {
    const entered = rawValue.replace(/\D/g, '');
    if (!entered) {
      setDigits((current) => current.map((digit, i) => (i === index ? '' : digit)));
      return;
    }

    setDigits((current) => {
      const updated = [...current];
      for (let offset = 0; offset < entered.length && index + offset < CODE_LENGTH; offset += 1) {
        updated[index + offset] = entered[offset];
      }
      return updated;
    });

    inputs.current[Math.min(index + entered.length, CODE_LENGTH - 1)]?.focus();
  }

  function handleKeyDown(index, event) {
    if (event.key === 'Backspace' && !digits[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
    if (event.key === 'ArrowLeft' && index > 0) inputs.current[index - 1]?.focus();
    if (event.key === 'ArrowRight' && index < CODE_LENGTH - 1) {
      inputs.current[index + 1]?.focus();
    }
  }

  function handlePaste(event) {
    event.preventDefault();
    enterDigits(0, event.clipboardData.getData('text'));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const code = digits.join('');
    if (busy || code.length !== CODE_LENGTH) return;

    setBusy(true);
    setError('');
    setMessage('');

    try {
      await authApi.verifyOtp(email, code);
      await refreshUser();
      sessionStorage.removeItem('paeko_pending_email');
      navigate(destination, { replace: true });
    } catch (verifyError) {
      setError(verifyError.message);
      setDigits(Array(CODE_LENGTH).fill(''));
      inputs.current[0]?.focus();
    } finally {
      setBusy(false);
    }
  }

  async function handleResend() {
    if (busy || resending || cooldown > 0) return;
    setResending(true);
    setError('');
    setMessage('');

    try {
      await authApi.requestOtp(email);
      setMessage('If the email is valid, a sign-in code will arrive shortly.');
      setDigits(Array(CODE_LENGTH).fill(''));
      setCooldown(RESEND_COOLDOWN_SECONDS);
      inputs.current[0]?.focus();
    } catch (resendError) {
      setError(resendError.message);
    } finally {
      setResending(false);
    }
  }

  if (!email) return <Navigate to="/signin" replace />;
  if (!checking && user) return <Navigate to={destination} replace />;

  return (
    <AuthShell>
      <section className="auth-form-container">
        <span className="eyebrow">
          <span className="eyebrow-dot" /> ONE MORE STEP
        </span>
        <div className="verify-icon"><MailCheck size={28} aria-hidden="true" /></div>
        <h2>Check your inbox<span className="title-dot">.</span></h2>
        <p className="form-lead">
          Enter the six-digit verification code sent to{' '}
          <strong className="email-emphasis">{email}</strong>
        </p>

        <form className="form-stack" onSubmit={handleSubmit}>
          <label className="field-label" id="otp-label">Verification code</label>
          <div className="otp-grid" role="group" aria-labelledby="otp-label">
            {digits.map((digit, index) => (
              <input
                key={index}
                ref={(element) => { inputs.current[index] = element; }}
                className="otp-input"
                type="text"
                inputMode="numeric"
                autoComplete={index === 0 ? 'one-time-code' : 'off'}
                maxLength={CODE_LENGTH}
                value={digit}
                onChange={(event) => enterDigits(index, event.target.value)}
                onKeyDown={(event) => handleKeyDown(index, event)}
                onPaste={handlePaste}
                aria-label={`Digit ${index + 1}`}
                disabled={busy}
              />
            ))}
          </div>

          {error && <div className="form-error" role="alert">{error}</div>}
          {message && <div className="form-success" role="status">{message}</div>}

          <button
            className="primary-btn"
            type="submit"
            disabled={busy || digits.some((digit) => !digit)}
          >
            {busy ? 'Verifying…' : 'Verify & continue'}
            {!busy && <ArrowRight size={19} aria-hidden="true" />}
          </button>

          <div className="resend-row">
            Didn't get the email?{' '}
            <button
              className="text-button"
              type="button"
              onClick={handleResend}
              disabled={busy || resending || cooldown > 0}
            >
              <RefreshCw size={14} aria-hidden="true" />
              {resending ? 'Sending…' : cooldown > 0 ? `Resend in ${cooldown}s` : 'Resend code'}
            </button>
          </div>
        </form>
        <Link to="/signin" className="back-link">
          <ArrowLeft size={16} aria-hidden="true" /> Use a different email
        </Link>
      </section>
    </AuthShell>
  );
}
