import { Link } from 'react-router-dom';
import Brand from '../components/Brand.jsx';

const pages = {
  support: ['Help centre','If your code hasn’t arrived, check spam and confirm your email address. Wait one minute before requesting another code.','Trading is unavailable. Do not send funds or share a sign-in code. A direct support channel is coming soon.'],
  terms: ['Terms of use','Paeko is in preview. The calculator uses example prices and cannot place orders.','Full terms will be published before trading opens.'],
  privacy: ['Privacy','Paeko uses your email for sign-in and a session cookie to keep you signed in. Balance visibility is stored on this device.','The full privacy policy is pending publication.'],
  missing: ['Page not found','This link doesn’t lead to a Paeko page.']
};
export default function Info({ page }) {
  const [title,...paragraphs] = pages[page];
  return <main className="pk-info"><section className="pk-panel"><Brand/><h1>{title}</h1>
    {paragraphs.map(p=><p key={p}>{p}</p>)}
    <div className="pk-actions"><Link className="pk-button" to="/">Home</Link><Link className="pk-soft" to="/dashboard">My account</Link></div>
  </section></main>;
}
