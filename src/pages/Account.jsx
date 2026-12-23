import Soon from '../components/Soon.jsx';
import { Link } from 'react-router-dom';
import { ArrowRight, Bell, Landmark, ShieldCheck, UserRound } from 'lucide-react';

export function Profile({ user, signOut, hidden, toggle }) {
  return <div className="pk-grid">
    <section className="pk-panel">
      <UserRound/><h2>Personal details</h2>
      <label>Sign-in email<input readOnly value={user.email}/></label>
      {user.createdAt && <p>Member since {new Date(user.createdAt).toLocaleDateString('en-GB',{dateStyle:'long'})}</p>}
      <Link className="pk-row" to="/verification"><ShieldCheck/>Identity verification <Soon/> <ArrowRight/></Link>
      <Link className="pk-row" to="/banks"><Landmark/>Bank accounts <Soon/> <ArrowRight/></Link>
      <Link className="pk-row" to="/notifications"><Bell/>Notifications <Soon/> <ArrowRight/></Link>
    </section>
    <section className="pk-panel">
      <h2>Settings</h2>
      <label className="pk-row">Hide wallet balance on this device<input type="checkbox" checked={hidden} onChange={toggle}/></label>
      <h3>Sign-in and security</h3>
      <p>You sign in with a six-digit code sent to your email. Never share a sign-in code with anyone.</p>
      <button className="pk-soft" onClick={signOut}>Sign out of this device</button>
    </section>
  </div>;
}

export function Setup({ bank }) {
  return <div className="pk-grid">
    <section className="pk-panel">
      <Soon/>
      <h2>{bank ? 'Add a payout account' : 'Verify your identity'}</h2>
      <p>{bank ? 'Use an account in your own name to receive naira.' : 'Your email sign-in is set up. Identity checks are a separate step.'}</p>
      <fieldset disabled>
        {bank ? <>
          <label>Bank<select><option>Select a bank</option></select></label>
          <label>Account number<input placeholder="10 digits"/></label>
          <label>Account holder<input placeholder="Resolved by your bank"/></label>
        </> : <>
          <label>Legal name<input placeholder="As shown on your ID"/></label>
          <label>Date of birth<input type="date"/></label>
          <label>Identity document<select><option>Select document type</option></select></label>
        </>}
        <button className="pk-button">{bank ? 'Verify account' : 'Continue to verification'}</button>
      </fieldset>
    </section>
    <aside className="pk-panel">{bank ? <Landmark/> : <ShieldCheck/>}
      <h2>{bank ? 'Payout accounts' : 'Verification status'}</h2>
      <p>{bank ? 'Bank linking is coming soon. Verified accounts will appear here.' : 'Identity verification is unavailable. No documents are being collected.'}</p>
      <Link className="pk-soft" to="/profile">Back to profile</Link>
    </aside>
  </div>;
}

export function Notifications() {
  return <section className="pk-panel"><Bell/><h2>Notification centre <Soon/></h2>
    <p>Deposit confirmations, payout updates and account alerts will appear here once notifications are available.</p>
    <Link className="pk-soft" to="/transactions">View activity <Soon/></Link>
  </section>;
}
