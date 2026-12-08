import { ArrowUpRight, CheckCircle2, Globe2, ShieldCheck } from 'lucide-react';
import Brand from './Brand.jsx';

/** Shared layout for email sign-in and OTP verification. */
export default function AuthShell({ children }) {
  return (
    <div className="auth-shell">
      <aside className="auth-side">
        <Brand />

        <div className="auth-illustration" aria-hidden="true">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />

          <div className="float-pill pill-top">
            <Globe2 size={18} /> Beyond borders
          </div>

          <div className="showcase-card">
            <div className="showcase-emblem">P</div>
            <span>BUILT FOR WHAT'S NEXT</span>
            <strong>A simpler way to get paid.</strong>
            <div className="showcase-line" />
            <small>Made for ambitious businesses.</small>
          </div>

          <div className="float-pill pill-bottom">
            <CheckCircle2 size={19} /> Simple. Secure. Seamless.
          </div>
        </div>

        <div className="auth-side-copy">
          <h1>Big opportunities. <em>Fewer borders.</em></h1>
          <p>Simplified Payments Beyond Borders.</p>
          <div className="auth-trust">
            <ShieldCheck size={16} />
            Your account is verified with a one-time code
            <ArrowUpRight size={15} />
          </div>
        </div>
      </aside>

      <main className="auth-main">
        <div className="auth-mobile-brand">
          <Brand />
        </div>
        {children}
        <footer className="auth-footer">
          © {new Date().getFullYear()} Paeko. Simplified Payments Beyond Borders.
        </footer>
      </main>
    </div>
  );
}
